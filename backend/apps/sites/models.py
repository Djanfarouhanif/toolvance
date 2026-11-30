from django.core.validators import RegexValidator
from django.db import models

LANGUAGE_CHOICES = [("en", "English"), ("fr", "Français")]

hostname_validator = RegexValidator(
    r"^(?=.{1,253}$)(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))*$",
    "Enter a valid lowercase hostname (e.g. toolvance.tech).",
)


class Site(models.Model):
    """A public Toolvance website (one domain, many tools)."""

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        ACTIVE = "active", "Active"
        PAUSED = "paused", "Paused"
        ARCHIVED = "archived", "Archived"

    name = models.CharField(max_length=120)
    slug = models.SlugField(max_length=80, unique=True)
    domain = models.CharField(
        max_length=253,
        validators=[hostname_validator],
        help_text="Primary hostname (kept in sync with the primary Domain).",
    )
    description = models.TextField(blank=True)
    category = models.CharField(max_length=60, blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAFT, db_index=True)
    default_language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES, default="en")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name


class Tool(models.Model):
    """A single tool hosted by a site. Most tools run fully in the browser."""

    class Category(models.TextChoices):
        GENERATORS = "generators", "QR codes & generators"
        TEXT = "text", "Text & productivity"
        DEVELOPER = "developer", "Developers"
        IMAGES = "images", "Images"
        PDF = "pdf", "PDF & documents"
        CALCULATORS = "calculators", "Calculators"
        DATETIME = "datetime", "Date, time & conversions"
        NETWORK = "network", "Network & security"
        MEDIA = "media", "Audio & video"
        SEO = "seo", "SEO & marketing"

    class Processing(models.TextChoices):
        CLIENT = "client", "Browser only"
        SERVER = "server", "Server side"

    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="tools")
    name = models.CharField(max_length=120)
    slug = models.SlugField(max_length=80, unique=True, help_text="Stable identifier (English).")
    description = models.TextField(blank=True)
    category = models.CharField(max_length=20, choices=Category.choices)
    enabled = models.BooleanField(default=True, db_index=True)
    processing = models.CharField(max_length=10, choices=Processing.choices, default=Processing.CLIENT)
    position = models.PositiveIntegerField(default=0)
    configuration = models.JSONField(default=dict, blank=True, help_text="Tool-specific limits & options.")
    translations = models.JSONField(
        default=dict,
        blank=True,
        help_text='Per-language overrides, e.g. {"fr": {"name": "...", "slug": "...", "description": "..."}}',
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["position", "name"]

    def __str__(self) -> str:
        return self.name

    def localized(self, language: str) -> dict:
        data = {"name": self.name, "slug": self.slug, "description": self.description}
        override = (self.translations or {}).get(language) or {}
        data.update({k: v for k, v in override.items() if k in data and v})
        return data
