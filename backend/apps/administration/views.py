from django.db.models import Sum
from django.shortcuts import get_object_or_404
from rest_framework import mixins, serializers, viewsets
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.analytics.services import summarize
from apps.contact.models import ContactMessage
from apps.core.throttles import LoginThrottle
from apps.sites.models import Site, Tool
from apps.sites.serializers import AdminSiteSerializer, AdminToolSerializer
from apps.skills.models import Skill


class AdminTokenView(ObtainAuthToken):
    """POST /api/v1/admin/auth/token/ {username, password} -> {token}. Staff only."""

    throttle_classes = [LoginThrottle]

    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        if not user.is_staff:
            return Response({"detail": "Staff access required."}, status=403)
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "username": user.get_username()})


class AdminLogoutView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request):
        if isinstance(request.auth, Token):
            request.auth.delete()
        return Response(status=204)


class AdminAnalyticsView(APIView):
    """GET /api/v1/admin/analytics/?site=<slug>&days=30"""

    permission_classes = [IsAdminUser]

    def get(self, request):
        try:
            days = min(max(int(request.query_params.get("days", 30)), 1), 365)
        except ValueError:
            days = 30
        site_slug = request.query_params.get("site")
        site = get_object_or_404(Site, slug=site_slug) if site_slug else None
        data = summarize(site=site, days=days)
        skills = Skill.objects.all() if site is None else Skill.objects.filter(site=site)
        messages = ContactMessage.objects.filter(handled=False)
        if site is not None:
            messages = messages.filter(site=site)
        # Skill downloads are an all-time counter on Skill (no per-day history), unlike the events above.
        data["skills"] = {
            "published": skills.filter(status=Skill.Status.PUBLISHED).count(),
            "downloads": skills.aggregate(n=Sum("downloads"))["n"] or 0,
            "top": list(skills.filter(downloads__gt=0).order_by("-downloads", "slug").values("slug", "name", "downloads")[:5]),
        }
        data["unhandled_messages"] = messages.count()
        return Response(data)


class AdminSiteViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """GET/POST /api/v1/admin/sites/  ·  GET/PATCH /api/v1/admin/sites/{id}/"""

    permission_classes = [IsAdminUser]
    serializer_class = AdminSiteSerializer
    queryset = Site.objects.all()
    http_method_names = ["get", "post", "patch", "head", "options"]


class AdminToolViewSet(
    mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.UpdateModelMixin, viewsets.GenericViewSet
):
    """GET /api/v1/admin/tools/?site=<slug>  ·  PATCH /api/v1/admin/tools/{id}/"""

    permission_classes = [IsAdminUser]
    serializer_class = AdminToolSerializer
    http_method_names = ["get", "patch", "head", "options"]

    def get_queryset(self):
        qs = Tool.objects.select_related("site")
        site = self.request.query_params.get("site")
        return qs.filter(site__slug=site) if site else qs


class AdminContactMessageSerializer(serializers.ModelSerializer):
    site = serializers.SlugRelatedField(slug_field="slug", read_only=True)

    class Meta:
        model = ContactMessage
        fields = ["id", "site", "name", "email", "topic", "message", "language", "handled", "created_at"]
        read_only_fields = ["id", "site", "name", "email", "topic", "message", "language", "created_at"]


class AdminContactMessageViewSet(mixins.ListModelMixin, mixins.UpdateModelMixin, viewsets.GenericViewSet):
    """GET /api/v1/admin/contact-messages/?handled=false  ·  PATCH {handled: true}"""

    permission_classes = [IsAdminUser]
    serializer_class = AdminContactMessageSerializer
    http_method_names = ["get", "patch", "head", "options"]

    def get_queryset(self):
        qs = ContactMessage.objects.select_related("site")
        handled = self.request.query_params.get("handled")
        if handled in {"true", "false"}:
            qs = qs.filter(handled=handled == "true")
        return qs
