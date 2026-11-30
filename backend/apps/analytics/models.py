from django.db import models

from apps.sites.models import LANGUAGE_CHOICES, Site, Tool


class EventType(models.TextChoices):
    PAGE_VIEW = "page_view", "Page view"
    TOOL_USED = "tool_used", "Tool used"
    DOWNLOAD = "download", "Download"
    COPY = "copy", "Copy"
    TOOL_ERROR = "tool_error", "Tool error"


class AnalyticsEvent(models.Model):
    """A raw, anonymous usage event.

    Never stores IP addresses, user agents, tool inputs or files. Raw rows are
    short-lived: ``manage.py aggregate_analytics`` rolls them into
    :class:`DailyStat` and deletes them.
    """

    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="analytics_events")
    tool = models.ForeignKey(Tool, on_delete=models.SET_NULL, null=True, blank=True, related_name="+")
    event_type = models.CharField(max_length=20, choices=EventType.choices)
    page = models.CharField(max_length=200)
    country = models.CharField(max_length=2, blank=True)
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.event_type} {self.page}"


class DailyStat(models.Model):
    """Aggregated counters — what the dashboard reads."""

    date = models.DateField(db_index=True)
    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="daily_stats")
    tool = models.ForeignKey(Tool, on_delete=models.SET_NULL, null=True, blank=True, related_name="+")
    event_type = models.CharField(max_length=20, choices=EventType.choices)
    page = models.CharField(max_length=200)
    country = models.CharField(max_length=2, blank=True)
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES)
    count = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-date"]
        constraints = [
            models.UniqueConstraint(
                fields=["date", "site", "tool", "event_type", "page", "country", "language"],
                name="unique_daily_stat_bucket",
                nulls_distinct=False,
            )
        ]

    def __str__(self) -> str:
        return f"{self.date} {self.event_type} {self.page}: {self.count}"
