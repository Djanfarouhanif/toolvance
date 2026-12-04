from django.conf import settings
from django.db.models import F
from django.http import HttpResponseRedirect
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.cache import cached_public_response

from .models import Offer, OfferTranslation

RECOMMENDED_PATH = {"en": "/en/recommended-tools", "fr": "/fr/outils-recommandes"}


def requested_language(request) -> str:
    lang = request.query_params.get("lang", "en")
    return lang if lang in {"en", "fr"} else "en"


class OfferListView(APIView):
    """GET /api/v1/offers/?lang=fr -> live offers that have a translation in that language."""

    @cached_public_response
    def get(self, request):
        lang = requested_language(request)
        offers = (
            Offer.objects.live()
            .filter(site__slug=settings.DEFAULT_SITE_SLUG, translations__language=lang)
            .prefetch_related("translations")
            .distinct()
        )
        results = []
        for offer in offers:
            tr: OfferTranslation = next(t for t in offer.translations.all() if t.language == lang)
            results.append(
                {
                    "slug": offer.slug,
                    "partner": offer.partner,
                    "title": tr.title,
                    "description": tr.description,
                    "perk": tr.perk,
                    "code": offer.code,
                    "cta": tr.cta,
                    "ends_at": offer.ends_at.isoformat() if offer.ends_at else None,
                    "go_path": f"/offers/{offer.slug}/go/?lang={lang}",
                }
            )
        return Response(results)


class OfferGoView(APIView):
    """GET /api/v1/offers/<slug>/go/?lang=fr -> counts the click and redirects to the partner.

    Nothing about the visitor is stored: only the offer's click counter is incremented.
    """

    authentication_classes: list = []

    def get(self, request, slug: str):
        lang = requested_language(request)
        offer = Offer.objects.live().filter(slug=slug).prefetch_related("translations").first()
        if offer is None:
            target = f"{settings.PUBLIC_SITE_URL}{RECOMMENDED_PATH[lang]}"
        else:
            Offer.objects.filter(pk=offer.pk).update(clicks=F("clicks") + 1)
            tr = next((t for t in offer.translations.all() if t.language == lang), None)
            target = (tr.url if tr and tr.url else "") or offer.url
        response = HttpResponseRedirect(target)
        response["Cache-Control"] = "no-store"
        response["X-Robots-Tag"] = "noindex, nofollow"
        return response
