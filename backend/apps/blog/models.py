from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from django.db import models
from django.utils import timezone

from apps.core.markdown import reading_minutes, render_markdown
from apps.sites.models import LANGUAGE_CHOICES, Site

MAX_COVER_BYTES = 3 * 1024 * 1024


def validate_cover_size(file):
    if file.size > MAX_COVER_BYTES:
        raise ValidationError("Cover images must be 3 MB or less.")


class PublishedQuerySet(models.QuerySet):
    def live(self):
        return self.filter(status=Post.Status.PUBLISHED, published_at__lte=timezone.now())


class Post(models.Model):
    """A blog post. Text lives in one PostTranslation per language."""

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        PUBLISHED = "published", "Published"

    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="posts")
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAFT, db_index=True)
    published_at = models.DateTimeField(
        null=True, blank=True, db_index=True, help_text="Leave empty to publish now; a future date schedules the post."
    )
    cover = models.ImageField(
        upload_to="blog/%Y/%m/",
        blank=True,
        validators=[FileExtensionValidator(["jpg", "jpeg", "png", "webp"]), validate_cover_size],
        help_text="Optional. JPG, PNG or WebP, 3 MB max, ideally 1200×630.",
    )
    author = models.CharField(max_length=100, default="Hanif Djanfarou")
    tags = models.JSONField(default=list, blank=True, help_text='e.g. ["claude", "seo"]')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = PublishedQuerySet.as_manager()

    class Meta:
        ordering = ["-published_at", "-created_at"]

    def __str__(self) -> str:
        first = self.translations.first()
        return first.title if first else f"Post #{self.pk}"

    def save(self, *args, **kwargs):
        if self.status == self.Status.PUBLISHED and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)


class PostTranslation(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES)
    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=120)
    excerpt = models.TextField(max_length=300, help_text="1-2 sentences shown in listings and as fallback description.")
    body_markdown = models.TextField(help_text="Markdown. Use ## for sections (the title is the page's only H1).")
    body_html = models.TextField(editable=False, blank=True)
    cover_alt = models.CharField(max_length=200, blank=True)
    meta_title = models.CharField(max_length=70, blank=True, help_text="Defaults to the title.")
    meta_description = models.CharField(max_length=170, blank=True, help_text="Defaults to the excerpt.")
    reading_minutes = models.PositiveSmallIntegerField(default=1, editable=False)

    class Meta:
        ordering = ["language"]
        constraints = [
            models.UniqueConstraint(fields=["post", "language"], name="unique_post_language"),
            models.UniqueConstraint(fields=["language", "slug"], name="unique_post_slug_per_language"),
        ]

    def __str__(self) -> str:
        return f"[{self.language}] {self.title}"

    def save(self, *args, **kwargs):
        self.body_html = render_markdown(self.body_markdown)
        self.reading_minutes = reading_minutes(self.body_markdown)
        super().save(*args, **kwargs)
