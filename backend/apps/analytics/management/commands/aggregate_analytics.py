from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.analytics.services import aggregate_events


class Command(BaseCommand):
    help = "Roll raw analytics events into daily aggregates and delete them (run hourly via cron)."

    def add_arguments(self, parser):
        parser.add_argument("--all", action="store_true", help="Aggregate every raw event, including today's.")

    def handle(self, *args, **options):
        before = timezone.now() if options["all"] else None
        count = aggregate_events(before=before)
        self.stdout.write(self.style.SUCCESS(f"Aggregated {count} raw events."))
