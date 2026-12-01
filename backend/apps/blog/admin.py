from django.conf import settings
from django.contrib import admin
from django.utils.html import format_html, format_html_join
from django.utils.safestring import mark_safe

from .models import Post, PostTranslation


class PostTranslationInline(admin.StackedInline):
    model = PostTranslation
    extra = 2
    max_num = 2
    prepopulated_fields = {"slug": ["title"]}
    fields = ["language", "title", "slug", "excerpt", "body_markdown", "cover_alt", "meta_title", "meta_description",
              "preview"]
    readonly_fields = ["preview"]

    @admin.display(description="Preview (after save)")
    def preview(self, obj):
        if not obj or not obj.pk:
            return "Saved posts show a preview of the rendered article here."
        # body_html is sanitized with nh3 on save (apps.core.markdown).
        return format_html(
            '<div style="max-width:760px;max-height:480px;overflow:auto;border:1px solid #ddd;padding:12px;'
            'background:#fff;color:#111">{}</div><p>{} min read</p>',
            mark_safe(obj.body_html),  # noqa: S308 - sanitized HTML
            obj.reading_minutes,
        )


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ["__str__", "status", "published_at", "languages", "public_links"]
    list_filter = ["status", "site"]
    search_fields = ["translations__title", "translations__body_markdown"]
    date_hierarchy = "published_at"
    fields = ["site", "status", "published_at", "author", "cover", "tags"]
    inlines = [PostTranslationInline]

    @admin.display(description="Languages")
    def languages(self, obj):
        return ", ".join(t.language for t in obj.translations.all())

    @admin.display(description="Public page")
    def public_links(self, obj):
        base = getattr(settings, "PUBLIC_SITE_URL", "https://toolvance.tech")
        return format_html_join(
            " · ", '<a href="{}/{}/blog/{}" target="_blank" rel="noopener">{}</a>',
            ((base, t.language, t.slug, t.language) for t in obj.translations.all()),
        )

    def get_changeform_initial_data(self, request):
        from apps.sites.models import Site

        site = Site.objects.filter(slug=settings.DEFAULT_SITE_SLUG).first()
        return {"site": site.pk} if site else {}
