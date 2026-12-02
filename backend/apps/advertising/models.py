from django.core.validators import RegexValidator
from django.db import models

from apps.sites.models import Site

publisher_id_validator = RegexValidator(r"^ca-pub-\d{10,20}$", "Expected an AdSense publisher id like ca-pub-1234567890123456.")
slot_id_validator = RegexValidator(r"^\d{6,20}$", "Expected a numeric AdSense ad unit (slot) id.")


class AdSettings(models.Model):
    """AdSense settings for one site. Ads stay off until explicitly enabled."""

    site = models.OneToOneField(Site, on_delete=models.CASCADE, related_name="ad_settings")
    enabled = models.BooleanField(
        default=False,
        help_text="Only enable once the site's domain has been approved in AdSense.",
    )
    publisher_id = models.CharField(max_length=32, blank=True, validators=[publisher_id_validator])
    class ConsentMode(models.TextChoices):
        BUILTIN = "builtin", "Toolvance banner (all visitors)"
        GOOGLE = "google", "Google Privacy & messaging (certified CMP)"

    require_consent = models.BooleanField(
        default=True, help_text="Toolvance banner only: load the AdSense script only after the visitor's consent."
    )
    consent_mode = models.CharField(
        max_length=10,
        choices=ConsentMode.choices,
        default=ConsentMode.BUILTIN,
        help_text=(
            "Google: hides the Toolvance banner and lets the AdSense script show Google's consent message "
            "(EEA, UK, Switzerland). Switch only after publishing a European regulations message in "
            "AdSense > Privacy & messaging."
        ),
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "AdSense settings"
        verbose_name_plural = "AdSense settings"

    def __str__(self) -> str:
        return f"AdSense — {self.site}"

    @property
    def is_active(self) -> bool:
        return self.enabled and bool(self.publisher_id)


class AdPlacement(models.Model):
    """A named ad location. The frontend renders only placements listed here.

    Placements are positioned away from tool controls (never next to
    Generate / Download / Copy buttons) to avoid accidental clicks.
    """

    class Format(models.TextChoices):
        AUTO = "auto", "Responsive (auto)"
        RECTANGLE = "rectangle", "Rectangle"
        HORIZONTAL = "horizontal", "Horizontal"
        IN_ARTICLE = "fluid", "In-article (fluid)"

    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="ad_placements")
    key = models.SlugField(max_length=60, help_text="Identifier used by the frontend, e.g. below-tool-content.")
    slot_id = models.CharField(max_length=20, validators=[slot_id_validator])
    format = models.CharField(max_length=12, choices=Format.choices, default=Format.AUTO)
    enabled = models.BooleanField(default=True)

    class Meta:
        ordering = ["site", "key"]
        constraints = [models.UniqueConstraint(fields=["site", "key"], name="unique_site_placement_key")]

    def __str__(self) -> str:
        return f"{self.site.slug}:{self.key}"
