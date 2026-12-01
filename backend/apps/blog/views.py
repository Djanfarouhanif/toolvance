from django.conf import settings
from django.db.models import Prefetch
from django.http import Http404
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.cache import cached_public_response

from .models import Post, PostTranslation


def requested_language(request) -> str:
    lang = request.query_params.get("lang", "en")
    return lang if lang in {"en", "fr"} else "en"


def media_url(file) -> str:
    return f"{settings.MEDIA_PUBLIC_URL}{file.name}" if file else ""


def live_posts(lang: str):
    return (
        Post.objects.live()
        .filter(site__slug=settings.DEFAULT_SITE_SLUG, translations__language=lang)
        .prefetch_related(Prefetch("translations", queryset=PostTranslation.objects.all()))
        .distinct()
    )


def summary(post: Post, tr: PostTranslation) -> dict:
    return {
        "slug": tr.slug,
        "title": tr.title,
        "excerpt": tr.excerpt,
        "published_at": post.published_at.isoformat() if post.published_at else None,
        "updated_at": post.updated_at.isoformat(),
        "reading_minutes": tr.reading_minutes,
        "cover_url": media_url(post.cover),
        "cover_alt": tr.cover_alt or tr.title,
        "tags": post.tags,
        "author": post.author,
    }


class PostListView(APIView):
    """GET /api/v1/blog/posts/?lang=en&limit=20&offset=0"""

    @cached_public_response
    def get(self, request):
        lang = requested_language(request)
        try:
            limit = min(max(int(request.query_params.get("limit", 20)), 1), 50)
            offset = max(int(request.query_params.get("offset", 0)), 0)
        except ValueError:
            limit, offset = 20, 0
        posts = live_posts(lang)
        total = posts.count()
        results = []
        for post in posts[offset : offset + limit]:
            tr = next(t for t in post.translations.all() if t.language == lang)
            results.append(summary(post, tr))
        return Response({"count": total, "results": results})


class PostDetailView(APIView):
    """GET /api/v1/blog/posts/{slug}/?lang=en -> post + alternates (slug per language)"""

    @cached_public_response
    def get(self, request, slug: str):
        lang = requested_language(request)
        tr = (
            PostTranslation.objects.select_related("post")
            .filter(language=lang, slug=slug, post__in=Post.objects.live(), post__site__slug=settings.DEFAULT_SITE_SLUG)
            .first()
        )
        if tr is None:
            raise Http404
        post = tr.post
        alternates = {t.language: t.slug for t in post.translations.all()}
        return Response(
            {
                **summary(post, tr),
                "language": lang,
                "body_html": tr.body_html,
                "meta_title": tr.meta_title or tr.title,
                "meta_description": tr.meta_description or tr.excerpt,
                "alternates": alternates,
            }
        )
