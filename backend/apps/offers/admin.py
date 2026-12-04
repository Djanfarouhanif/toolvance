from django.conf import settings
from django.contrib import admin
from django.utils.html import format_html

from .models import Offer, OfferTranslation


class OfferTranslationInline(admin.StackedInline):
    model = OfferTranslation
    extra = 2
    max_num = 2
    fields = ["language", "title", "description", "perk", "cta", "url"]


@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = ["partner", "live", "enabled", "ends_at", "clicks", "position", "public_page"]
    list_filter = ["enabled"]
    search_fields = ["partner", "translations__title"]
    fields = ["site", "partner", "slug", "url", "code", "enabled", "starts_at", "ends_at", "position", "clicks"]
    readonly_fields = ["clicks"]
    prepopulated_fields = {"slug": ["partner"]}
    inlines = [OfferTranslationInline]

    @admin.display(description="Shown now", boolean=True)
    def live(self, obj):
        return obj.is_live

    @admin.display(description="Public page")
    def public_page(self, obj):
        base = getattr(settings, "PUBLIC_SITE_URL", "https://toolvance.tech")
        return format_html(
            '<a href="{}/fr/outils-recommandes" target="_blank" rel="noopener">fr</a> · '
            '<a href="{}/en/recommended-tools" target="_blank" rel="noopener">en</a>',
            base, base,
        )

    def get_changeform_initial_data(self, request):
        from apps.sites.models import Site

        site = Site.objects.filter(slug=settings.DEFAULT_SITE_SLUG).first()
        return {"site": site.pk} if site else {}
