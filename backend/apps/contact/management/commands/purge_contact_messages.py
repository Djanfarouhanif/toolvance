from datetime import timedelta

from django.conf import settings
from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.contact.models import ContactMessage


class Command(BaseCommand):
    help = "Delete contact messages older than CONTACT_RETENTION_DAYS (privacy policy: 12 months max)."

    def handle(self, *args, **options):
        limit = timezone.now() - timedelta(days=settings.CONTACT_RETENTION_DAYS)
        deleted, _ = ContactMessage.objects.filter(created_at__lt=limit).delete()
        self.stdout.write(self.style.SUCCESS(f"Deleted {deleted} contact messages."))
