from django.db import models

from apps.sites.models import LANGUAGE_CHOICES, Site


class SiteConfiguration(models.Model):
    """Per-site, per-language configuration consumed by the Angular apps.

    ``adsense_settings`` holds per-language overrides merged over the site's
    :class:`apps.advertising.models.AdSettings` (e.g. ``{"enabled": false}`` to
    keep ads off a language until its translations have been reviewed).
    """

    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="configurations")
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES)
    theme = models.JSONField(default=dict, blank=True)
    seo_settings = models.JSONField(default=dict, blank=True)
    adsense_settings = models.JSONField(default=dict, blank=True)
    feature_flags = models.JSONField(default=dict, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["site", "language"]
        constraints = [models.UniqueConstraint(fields=["site", "language"], name="unique_site_language_config")]

    def __str__(self) -> str:
        return f"{self.site.slug} [{self.language}]"
