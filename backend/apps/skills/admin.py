from django.conf import settings
from django.contrib import admin
from django.utils.html import format_html, format_html_join

from .models import Skill, SkillTranslation

LEVEL_STYLE = {"warning": "#7a5300", "info": "#555", "error": "#a3161a"}


class SkillTranslationInline(admin.StackedInline):
    model = SkillTranslation
    extra = 2
    max_num = 2
    fields = ["language", "title", "summary", "body_markdown", "meta_title", "meta_description"]


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ["name", "category", "status", "published_at", "downloads", "size_kb", "public_link"]
    list_filter = ["status", "category"]
    search_fields = ["name", "description"]
    readonly_fields = ["name", "description", "license", "report", "files_list", "archive_size", "uncompressed_size",
                       "sha256", "has_scripts", "network_access", "downloads"]
    fieldsets = [
        (None, {"fields": ["site", "archive", "category", "status", "published_at", "author", "source_url"]}),
        ("Read from the archive (automatic)", {
            "fields": ["name", "description", "license", "report", "has_scripts", "network_access", "files_list",
                       "archive_size", "uncompressed_size", "sha256", "downloads"],
        }),
    ]
    inlines = [SkillTranslationInline]

    @admin.display(description="Size")
    def size_kb(self, obj):
        return f"{obj.archive_size / 1024:.0f} KB"

    @admin.display(description="Validation report")
    def report(self, obj):
        if not obj.findings:
            return format_html('<span style="color:#1d6b3a">{}</span>', "✓ No warnings (errors block the upload).")
        return format_html_join(
            "", '<div style="color:{}">• [{}] {}</div>',
            ((LEVEL_STYLE.get(f["level"], "#111"), f["level"], f["message"]) for f in obj.findings),
        )

    @admin.display(description="Files")
    def files_list(self, obj):
        return format_html_join("", "<div><code>{}</code> — {} B</div>", ((f["path"], f["size"]) for f in obj.files))

    @admin.display(description="Public page")
    def public_link(self, obj):
        base = getattr(settings, "PUBLIC_SITE_URL", "https://toolvance.tech")
        return format_html('<a href="{}/en/claude-skills/{}" target="_blank" rel="noopener">open</a>', base, obj.slug)

    def get_changeform_initial_data(self, request):
        from apps.sites.models import Site

        site = Site.objects.filter(slug=settings.DEFAULT_SITE_SLUG).first()
        return {"site": site.pk} if site else {}
