import re

from rest_framework import serializers

from apps.sites.models import Site, Tool

from .models import EventType

_PAGE_RE = re.compile(r"^/[A-Za-z0-9\-._~/%]*$")


class AnalyticsEventInputSerializer(serializers.Serializer):
    """Validates anonymous events. Only whitelisted, non-personal fields are accepted."""

    site = serializers.SlugField(max_length=80)
    event_type = serializers.ChoiceField(choices=EventType.choices)
    page = serializers.CharField(max_length=200)
    language = serializers.ChoiceField(choices=[("en", "en"), ("fr", "fr")])
    tool = serializers.SlugField(max_length=80, required=False, allow_blank=True)

    def validate_page(self, value: str) -> str:
        # Drop query string & fragment: they may contain personal data (UTM, emails, tokens…).
        value = value.split("?", 1)[0].split("#", 1)[0]
        if not _PAGE_RE.match(value):
            raise serializers.ValidationError("Invalid page path.")
        return value

    def validate(self, attrs):
        try:
            site = Site.objects.get(slug=attrs["site"], status=Site.Status.ACTIVE)
        except Site.DoesNotExist as exc:
            raise serializers.ValidationError({"site": "Unknown site."}) from exc
        attrs["site"] = site

        tool_slug = attrs.pop("tool", "") or ""
        attrs["tool"] = None
        if tool_slug:
            tool = Tool.objects.filter(site=site, slug=tool_slug, enabled=True).first()
            if tool is None:
                raise serializers.ValidationError({"tool": "Unknown tool for this site."})
            attrs["tool"] = tool
        if attrs["event_type"] != EventType.PAGE_VIEW and attrs["tool"] is None:
            raise serializers.ValidationError({"tool": "Required for tool events."})
        return attrs
