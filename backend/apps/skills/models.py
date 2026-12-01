from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.files.storage import FileSystemStorage
from django.core.validators import FileExtensionValidator
from django.db import models
from django.utils import timezone

from apps.core.markdown import render_markdown
from apps.sites.models import LANGUAGE_CHOICES, Site

from .validation import inspect_skill_archive


def private_storage():
    # Archives are NOT under MEDIA_ROOT: Nginx never serves them directly, every download
    # goes through the API (counted, rate limited, forced as attachment).
    return FileSystemStorage(location=settings.PRIVATE_MEDIA_ROOT)


class SkillQuerySet(models.QuerySet):
    def live(self):
        return self.filter(status=Skill.Status.PUBLISHED, published_at__lte=timezone.now())


class Skill(models.Model):
    """A downloadable Claude Agent Skill (.zip), checked on upload."""

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        PUBLISHED = "published", "Published"

    class Category(models.TextChoices):
        DOCUMENTS = "documents", "Documents & files"
        DEVELOPMENT = "development", "Development"
        DATA = "data", "Data & analysis"
        WRITING = "writing", "Writing & content"
        DESIGN = "design", "Design"
        PRODUCTIVITY = "productivity", "Productivity"
        MARKETING = "marketing", "Marketing & SEO"
        OTHER = "other", "Other"

    site = models.ForeignKey(Site, on_delete=models.CASCADE, related_name="skills")
    archive = models.FileField(
        upload_to="skills/",
        storage=private_storage,
        validators=[FileExtensionValidator(["zip"])],
        help_text="The skill as a .zip (SKILL.md at the root or in one top-level folder). Checked on save.",
    )
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.OTHER)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAFT, db_index=True)
    published_at = models.DateTimeField(null=True, blank=True, db_index=True)
    author = models.CharField(max_length=100, default="Hanif Djanfarou")
    source_url = models.URLField(blank=True, help_text="Optional: repository or original source.")

    # Filled from the archive on save (read-only in the admin).
    slug = models.SlugField(max_length=64, unique=True, editable=False)
    name = models.CharField(max_length=64, editable=False)
    description = models.TextField(editable=False)
    license = models.CharField(max_length=120, blank=True, editable=False)
    frontmatter = models.JSONField(default=dict, editable=False)
    skill_md = models.TextField(editable=False)
    skill_md_html = models.TextField(editable=False, blank=True)
    files = models.JSONField(default=list, editable=False)
    findings = models.JSONField(default=list, editable=False)
    archive_size = models.PositiveIntegerField(default=0, editable=False)
    uncompressed_size = models.PositiveIntegerField(default=0, editable=False)
    sha256 = models.CharField(max_length=64, editable=False)
    has_scripts = models.BooleanField(default=False, editable=False)
    network_access = models.BooleanField(default=False, editable=False)
    downloads = models.PositiveIntegerField(default=0, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = SkillQuerySet.as_manager()

    class Meta:
        ordering = ["-published_at", "name"]

    def __str__(self) -> str:
        return self.name or "New skill"

    def clean(self):
        super().clean()
        if not self.archive:
            return
        report = inspect_skill_archive(self.archive.file)
        if not report.ok:
            raise ValidationError({"archive": [f"{f.message}" for f in report.errors]})
        duplicate = Skill.objects.filter(slug=report.name).exclude(pk=self.pk).exists()
        if duplicate:
            raise ValidationError({"archive": [f"A skill named `{report.name}` already exists."]})
        self._report = report

    def save(self, *args, **kwargs):
        report = getattr(self, "_report", None)
        if report is None and self.archive and not self.pk:
            self.clean()  # read-only fields are filled from the archive, so clean() rather than full_clean()
            report = self._report
        if report is not None:
            license_value = report.frontmatter.get("license", "")
            self.slug = report.name
            self.name = report.name
            self.description = report.description
            self.license = str(license_value)[:120] if license_value else ""
            self.frontmatter = report.frontmatter
            self.skill_md = report.skill_md
            self.skill_md_html = render_markdown(report.body)
            self.files = report.files
            self.findings = [f.as_dict() for f in report.warnings]
            self.archive_size = report.archive_size
            self.uncompressed_size = report.uncompressed_size
            self.sha256 = report.sha256
            self.has_scripts = report.has_scripts
            self.network_access = report.network_access
            self._report = None
        if self.status == self.Status.PUBLISHED and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)


class SkillTranslation(models.Model):
    """Editorial page of a skill, per language (what it does, when to use it)."""

    skill = models.ForeignKey(Skill, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES)
    title = models.CharField(max_length=120)
    summary = models.TextField(max_length=300, help_text="1-2 sentences for listings.")
    body_markdown = models.TextField(help_text="Markdown: what it does, examples, tips. Use ## for sections.")
    body_html = models.TextField(editable=False, blank=True)
    meta_title = models.CharField(max_length=70, blank=True)
    meta_description = models.CharField(max_length=170, blank=True)

    class Meta:
        ordering = ["language"]
        constraints = [models.UniqueConstraint(fields=["skill", "language"], name="unique_skill_language")]

    def __str__(self) -> str:
        return f"[{self.language}] {self.title}"

    def save(self, *args, **kwargs):
        self.body_html = render_markdown(self.body_markdown)
        super().save(*args, **kwargs)
