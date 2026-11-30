from django.db.models import Prefetch
from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.views import APIView

from apps.core.cache import cached_public_response

from .models import Site, Tool
from .serializers import SiteDetailSerializer, SiteSerializer, ToolSerializer


def public_sites():
    return Site.objects.filter(status=Site.Status.ACTIVE).prefetch_related("configurations")


def public_tools():
    return Tool.objects.filter(enabled=True, site__status=Site.Status.ACTIVE).select_related("site")


class SiteListView(generics.ListAPIView):
    """GET /api/v1/sites/"""

    serializer_class = SiteSerializer
    pagination_class = None

    def get_queryset(self):
        return public_sites()

    @cached_public_response
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)


class SiteDetailView(generics.RetrieveAPIView):
    """GET /api/v1/sites/{slug}/"""

    serializer_class = SiteDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return public_sites().prefetch_related(Prefetch("tools", queryset=Tool.objects.select_related("site")))

    @cached_public_response
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)


class SiteToolListView(generics.ListAPIView):
    """GET /api/v1/sites/{slug}/tools/"""

    serializer_class = ToolSerializer
    pagination_class = None

    def get_queryset(self):
        site = get_object_or_404(public_sites(), slug=self.kwargs["slug"])
        return public_tools().filter(site=site)

    @cached_public_response
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)


class ToolDetailView(generics.RetrieveAPIView):
    """GET /api/v1/tools/{slug}/"""

    serializer_class = ToolSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return public_tools()

    @cached_public_response
    def get(self, request, *args, **kwargs):
        return super().get(request, *args, **kwargs)


class HealthView(APIView):
    authentication_classes: list = []

    def get(self, request):
        from django.db import connection
        from rest_framework.response import Response

        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        return Response({"status": "ok"})
