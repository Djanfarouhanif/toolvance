from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.advertising.models import AdSettings
from apps.core.cache import cached_public_response
from apps.domains.models import Domain
from apps.sites.models import Site

# Keys from per-language adsense overrides that may reach the browser.
_ALLOWED_AD_OVERRIDES = {"enabled", "excluded_paths"}


def build_ads_payload(site: Site, overrides: dict) -> dict:
    """Public AdSense settings. Ads are served only if every gate is open:
    site settings enabled + publisher id + primary domain approved + no language override."""
    settings_obj = AdSettings.objects.filter(site=site).first()
    primary = Domain.objects.filter(site=site, is_primary=True).first()
    domain_approved = bool(primary and primary.adsense_status == Domain.AdsenseStatus.APPROVED)

    enabled = bool(settings_obj and settings_obj.is_active and domain_approved)
    overrides = {k: v for k, v in (overrides or {}).items() if k in _ALLOWED_AD_OVERRIDES}
    if overrides.get("enabled") is False:
        enabled = False

    placements = []
    if enabled:
        placements = [
            {"key": p.key, "slot_id": p.slot_id, "format": p.format}
            for p in site.ad_placements.filter(enabled=True)
        ]
    return {
        "enabled": enabled,
        "publisher_id": settings_obj.publisher_id if enabled else "",
        "require_consent": settings_obj.require_consent if settings_obj else True,
        "consent_mode": settings_obj.consent_mode if settings_obj else AdSettings.ConsentMode.BUILTIN,
        "placements": placements,
        "excluded_paths": [p for p in overrides.get("excluded_paths", []) if isinstance(p, str)][:50],
    }


class SiteConfigurationView(APIView):
    """GET /api/v1/sites/{slug}/configuration/?lang=en|fr"""

    @cached_public_response
    def get(self, request, slug: str):
        site = get_object_or_404(Site, slug=slug, status=Site.Status.ACTIVE)
        lang = request.query_params.get("lang") or site.default_language
        configs = {c.language: c for c in site.configurations.all()}
        config = configs.get(lang) or configs.get(site.default_language)
        if config is None:
            return Response({"detail": "No configuration for this site."}, status=404)

        return Response(
            {
                "site": site.slug,
                "name": site.name,
                "domain": site.domain,
                "language": config.language,
                "available_languages": sorted(configs),
                "theme": config.theme,
                "seo": config.seo_settings,
                "feature_flags": config.feature_flags,
                "ads": build_ads_payload(site, config.adsense_settings),
            }
        )
