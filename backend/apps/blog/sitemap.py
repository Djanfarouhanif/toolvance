from django.conf import settings
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.cache import cached_public_response
from apps.skills.models import Skill

from .models import Post, PostTranslation


class ContentSitemapView(APIView):
    """GET /api/v1/content/sitemap/ -> dynamic URLs (blog posts, skills) for the SSR sitemap.xml."""

    @cached_public_response
    def get(self, request):
        site = settings.DEFAULT_SITE_SLUG
        posts = []
        for tr in PostTranslation.objects.filter(post__in=Post.objects.live(), post__site__slug=site).select_related("post"):
            siblings = {t.language: t.slug for t in tr.post.translations.all()}
            posts.append({"language": tr.language, "slug": tr.slug, "updated_at": tr.post.updated_at.date().isoformat(),
                          "alternates": siblings})
        skills = [
            {"slug": s.slug, "updated_at": s.updated_at.date().isoformat()}
            for s in Skill.objects.live().filter(site__slug=site)
        ]
        return Response({"posts": posts, "skills": skills})
