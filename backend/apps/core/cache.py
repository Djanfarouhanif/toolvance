"""Versioned cache for public, read-only API responses.

Any admin change to sites/tools/config/ads bumps a version number, which
invalidates every cached public response at once without flushing the whole
cache (throttling counters live there too).
"""

from functools import wraps

from django.conf import settings
from django.core.cache import cache
from django.db.models.signals import post_delete, post_save
from rest_framework.response import Response

VERSION_KEY = "public-api-version"


def current_version() -> int:
    version = cache.get(VERSION_KEY)
    if version is None:
        cache.add(VERSION_KEY, 1, timeout=None)
        version = cache.get(VERSION_KEY, 1)
    return version


def bump_version(*_args, **_kwargs) -> None:
    try:
        cache.incr(VERSION_KEY)
    except ValueError:
        cache.set(VERSION_KEY, 2, timeout=None)


def cached_public_response(view_method):
    """Cache a DRF GET handler's JSON payload, keyed by path + query + version."""

    @wraps(view_method)
    def wrapper(self, request, *args, **kwargs):
        key = f"public:{current_version()}:{request.get_full_path()}"
        data = cache.get(key)
        if data is None:
            response = view_method(self, request, *args, **kwargs)
            if response.status_code != 200:
                return response
            data = response.data
            cache.set(key, data, settings.PUBLIC_CACHE_SECONDS)
        response = Response(data)
        response["Cache-Control"] = f"public, max-age={settings.PUBLIC_CACHE_SECONDS}"
        return response

    return wrapper


def _connect():
    from apps.advertising.models import AdPlacement, AdSettings
    from apps.configurations.models import SiteConfiguration
    from apps.domains.models import Domain
    from apps.blog.models import Post, PostTranslation
    from apps.offers.models import Offer, OfferTranslation
    from apps.sites.models import Site, Tool
    from apps.skills.models import Skill, SkillTranslation

    for model in (Site, Tool, Domain, SiteConfiguration, AdSettings, AdPlacement, Post, PostTranslation, Skill,
                  SkillTranslation, Offer, OfferTranslation):
        post_save.connect(bump_version, sender=model, dispatch_uid=f"bump-{model.__name__}-save")
        post_delete.connect(bump_version, sender=model, dispatch_uid=f"bump-{model.__name__}-delete")


_connect()
