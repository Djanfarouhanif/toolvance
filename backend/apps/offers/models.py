"""Partner offers shown on the "Recommended tools" page (referral and affiliate links).

Managed in the Django admin: an offer appears on the site while it is enabled and
inside its optional start/end dates, so time-limited promotions disappear on their own.
"""

from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q
from django.utils import timezone

from apps.sites.models import LANGUAGE_CHOICES, Site


def validate_https(value: str) -> None:
    if not value.startswith("https://"):
        raise ValidationError("Use an https:// link.")


class OfferQuerySet(models.QuerySet):
    def live(self):
        now = timezone.now()
        return self.filter(enabled=True).filter(
            Q(starts_at__isnull=True) | Q(starts_at__lte=now),
            Q(ends_at__isnull=True) | Q(ends_at__gt=now),
        )


class Offer(models.Model):
    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="offers")
    partner = models.CharField(max_length=80, help_text="Brand name, e.g. Hostinger.")
    slug = models.SlugField(
        max_length=60, unique=True, help_text="Used in the tracked link /api/v1/offers/<slug>/go/. Do not change it later."
    )
    url = models.URLField(
        max_length=500, validators=[validate_https], help_text="Your referral or affiliate link (default for all languages)."
    )
    code = models.CharField(
        max_length=40, blank=True, help_text="Optional promo code the visitor enters at checkout. Leave empty if there is none."
    )
    enabled = models.BooleanField(default=True)
    starts_at = models.DateTimeField(null=True, blank=True, help_text="Optional. Hidden before this date.")
    ends_at = models.DateTimeField(null=True, blank=True, help_text="Optional. Hidden from this date (end of a promotion).")
    position = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers are shown first.")
    clicks = models.PositiveIntegerField(default=0, editable=False, help_text="Clicks on the tracked link.")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = OfferQuerySet.as_manager()

    class Meta:
        ordering = ["position", "partner"]

    def __str__(self) -> str:
        return self.partner

    def clean(self):
        if self.starts_at and self.ends_at and self.ends_at <= self.starts_at:
            raise ValidationError({"ends_at": "The end must be after the start."})

    @property
    def is_live(self) -> bool:
        now = timezone.now()
        return (
            self.enabled
            and (self.starts_at is None or self.starts_at <= now)
            and (self.ends_at is None or self.ends_at > now)
        )


class OfferTranslation(models.Model):
    offer = models.ForeignKey(Offer, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES)
    title = models.CharField(max_length=120, help_text="What it is, e.g. Web hosting, VPS and domain names.")
    description = models.TextField(
        max_length=700, help_text="Plain text. Why you recommend it, from your own use. Blank lines separate paragraphs."
    )
    perk = models.CharField(
        max_length=160, blank=True,
        help_text="Optional. What the visitor gets with your link or code, exactly as the partner states it.",
    )
    cta = models.CharField(max_length=40, blank=True, help_text="Button label. Defaults to 'See the offer'.")
    url = models.URLField(
        max_length=500, blank=True, validators=[validate_https],
        help_text="Optional. Link for this language only (e.g. the partner's French site).",
    )

    class Meta:
        ordering = ["language"]
        constraints = [models.UniqueConstraint(fields=["offer", "language"], name="unique_offer_language")]

    def __str__(self) -> str:
        return f"[{self.language}] {self.title}"
