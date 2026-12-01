from django.conf import settings
from django.db.models import F
from django.http import FileResponse, Http404
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from apps.core.cache import cached_public_response

from .models import Skill, SkillTranslation


class DownloadThrottle(AnonRateThrottle):
    scope = "download"


def requested_language(request) -> str:
    lang = request.query_params.get("lang", "en")
    return lang if lang in {"en", "fr"} else "en"


def live_skills():
    return Skill.objects.live().filter(site__slug=settings.DEFAULT_SITE_SLUG).prefetch_related("translations")


def translation(skill: Skill, lang: str) -> SkillTranslation | None:
    trs = {t.language: t for t in skill.translations.all()}
    return trs.get(lang) or trs.get("en") or next(iter(trs.values()), None)


def summary(skill: Skill, lang: str) -> dict:
    tr = translation(skill, lang)
    return {
        "slug": skill.slug,
        "name": skill.name,
        "title": tr.title if tr else skill.name,
        "summary": tr.summary if tr else skill.description,
        "language": tr.language if tr else "en",
        "category": skill.category,
        "downloads": skill.downloads,
        "archive_size": skill.archive_size,
        "file_count": len(skill.files),
        "has_scripts": skill.has_scripts,
        "published_at": skill.published_at.isoformat() if skill.published_at else None,
        "updated_at": skill.updated_at.isoformat(),
    }


class SkillListView(APIView):
    """GET /api/v1/skills/?lang=en"""

    @cached_public_response
    def get(self, request):
        lang = requested_language(request)
        return Response([summary(s, lang) for s in live_skills()])


class SkillDetailView(APIView):
    """GET /api/v1/skills/{slug}/?lang=en"""

    @cached_public_response
    def get(self, request, slug: str):
        skill = live_skills().filter(slug=slug).first()
        if skill is None:
            raise Http404
        lang = requested_language(request)
        tr = translation(skill, lang)
        return Response(
            {
                **summary(skill, lang),
                "description": skill.description,
                "license": skill.license,
                "author": skill.author,
                "source_url": skill.source_url,
                "frontmatter": skill.frontmatter,
                "skill_md": skill.skill_md,
                "skill_md_html": skill.skill_md_html,
                "body_html": tr.body_html if tr else "",
                "meta_title": (tr.meta_title or tr.title) if tr else skill.name,
                "meta_description": (tr.meta_description or tr.summary) if tr else skill.description[:160],
                "files": skill.files,
                "uncompressed_size": skill.uncompressed_size,
                "sha256": skill.sha256,
                "network_access": skill.network_access,
                "findings": skill.findings,
                "translated": bool(tr and tr.language == lang),
            }
        )


class SkillDownloadView(APIView):
    """GET /api/v1/skills/{slug}/download/ -> the .zip as an attachment (counted)."""

    authentication_classes: list = []
    throttle_classes = [DownloadThrottle]

    def get(self, request, slug: str):
        skill = live_skills().filter(slug=slug).first()
        if skill is None or not skill.archive:
            raise Http404
        Skill.objects.filter(pk=skill.pk).update(downloads=F("downloads") + 1)
        response = FileResponse(skill.archive.open("rb"), as_attachment=True, filename=f"{skill.slug}.zip",
                                content_type="application/zip")
        response["X-Content-Type-Options"] = "nosniff"
        response["Cache-Control"] = "no-store"
        return response
