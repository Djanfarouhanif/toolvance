from datetime import date, timedelta

from django.conf import settings
from django.db import transaction
from django.db.models import Count, F, Sum
from django.db.models.functions import TruncDate
from django.utils import timezone

from .models import AnalyticsEvent, DailyStat

BUCKET_FIELDS = ["site_id", "tool_id", "event_type", "page", "country", "language"]


AGGREGATION_BATCH_SIZE = 5000


def aggregate_events(before=None, batch_size: int = AGGREGATION_BATCH_SIZE) -> int:
    """Roll raw events created before ``before`` into DailyStat, then delete them.

    Works in batches, each in its own transaction: the batch rows are locked first
    (SKIP LOCKED, so two concurrent runs never count the same event twice), then
    grouped in a separate query. PostgreSQL forbids FOR UPDATE together with GROUP BY.

    Returns the number of raw events processed. Safe to run repeatedly (cron/Celery beat).
    """
    if before is None:
        before = timezone.now() - timedelta(days=settings.ANALYTICS_RAW_RETENTION_DAYS)

    processed = 0
    while True:
        with transaction.atomic():
            ids = list(
                AnalyticsEvent.objects.select_for_update(skip_locked=True)
                .filter(created_at__lt=before)
                .order_by("id")
                .values_list("id", flat=True)[:batch_size]
            )
            if not ids:
                return processed
            batch = AnalyticsEvent.objects.filter(id__in=ids)
            groups = (
                batch.annotate(day=TruncDate("created_at"))
                .values("day", *BUCKET_FIELDS)
                .annotate(n=Count("id"))
                .order_by()
            )
            for g in groups:
                lookup = {"date": g["day"], **{k: g[k] for k in BUCKET_FIELDS}}
                stat, created = DailyStat.objects.get_or_create(**lookup, defaults={"count": g["n"]})
                if not created:
                    DailyStat.objects.filter(pk=stat.pk).update(count=F("count") + g["n"])
                processed += g["n"]
            batch.delete()


def summarize(site=None, days: int = 30) -> dict:
    """Dashboard numbers combining aggregated stats and not-yet-aggregated raw events."""
    since: date = timezone.now().date() - timedelta(days=days - 1)
    stats = DailyStat.objects.filter(date__gte=since)
    raw = AnalyticsEvent.objects.filter(created_at__date__gte=since)
    if site is not None:
        stats = stats.filter(site=site)
        raw = raw.filter(site=site)

    def merge(field: str, label: str | None = None, limit: int | None = None) -> list[dict]:
        totals: dict = {}
        for row in stats.values(field).annotate(n=Sum("count")):
            totals[row[field]] = totals.get(row[field], 0) + row["n"]
        raw_field = "day" if field == "date" else field
        raw_qs = raw.annotate(day=TruncDate("created_at")) if field == "date" else raw
        for row in raw_qs.values(raw_field).annotate(n=Count("id")):
            totals[row[raw_field]] = totals.get(row[raw_field], 0) + row["n"]
        items = [{label or field: key, "count": n} for key, n in totals.items()]
        if field == "date":
            items.sort(key=lambda i: i[label or field])
        else:
            items.sort(key=lambda i: -i["count"])
        return items[:limit] if limit else items

    by_type = {item["event_type"]: item["count"] for item in merge("event_type")}
    by_tool = merge("tool__slug", "tool")
    return {
        "since": since.isoformat(),
        "days": days,
        "totals": {t: by_type.get(t, 0) for t in ["page_view", "tool_used", "download", "copy", "tool_error"]},
        "by_day": [{"date": i["date"].isoformat(), "count": i["count"]} for i in merge("date")],
        "by_tool": [i for i in by_tool if i["tool"]],
        "by_language": merge("language"),
        "by_country": [i for i in merge("country", limit=20) if i["country"]],
        "top_pages": merge("page", limit=20),
    }
