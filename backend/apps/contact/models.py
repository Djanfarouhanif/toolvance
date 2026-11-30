from django.db import models

from apps.sites.models import LANGUAGE_CHOICES, Site


class ContactMessage(models.Model):
    class Topic(models.TextChoices):
        BUG = "bug", "Bug report"
        SUGGESTION = "suggestion", "Tool suggestion"
        TRANSLATION = "translation", "Translation error"
        PRIVACY = "privacy", "Privacy request"
        PARTNERSHIP = "partnership", "Partnership"
        OTHER = "other", "Other"

    site = models.ForeignKey(Site, on_delete=models.SET_NULL, null=True, blank=True, related_name="contact_messages")
    name = models.CharField(max_length=100)
    email = models.EmailField()
    topic = models.CharField(max_length=20, choices=Topic.choices, default=Topic.OTHER)
    message = models.TextField(max_length=5000)
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES, default="en")
    handled = models.BooleanField(default=False, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"[{self.topic}] {self.name} <{self.email}>"
