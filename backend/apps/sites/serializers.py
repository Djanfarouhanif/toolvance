from rest_framework import serializers

from .models import Site, Tool


def requested_language(context, site: Site | None = None) -> str:
    request = context.get("request")
    lang = (request.query_params.get("lang") if request else None) or ""
    if lang in {"en", "fr"}:
        return lang
    return site.default_language if site else "en"


class ToolSerializer(serializers.ModelSerializer):
    """Public representation of a tool, localized with ?lang=en|fr."""

    site = serializers.SlugRelatedField(slug_field="slug", read_only=True)
    localized = serializers.SerializerMethodField()

    class Meta:
        model = Tool
        fields = [
            "slug",
            "name",
            "description",
            "category",
            "processing",
            "position",
            "configuration",
            "site",
            "localized",
            "translations",
        ]

    def get_localized(self, obj: Tool) -> dict:
        return obj.localized(requested_language(self.context, obj.site))


class SiteSerializer(serializers.ModelSerializer):
    languages = serializers.SerializerMethodField()

    class Meta:
        model = Site
        fields = ["slug", "name", "domain", "description", "category", "default_language", "languages"]

    def get_languages(self, obj: Site) -> list[str]:
        langs = sorted({c.language for c in obj.configurations.all()})
        return langs or [obj.default_language]


class SiteDetailSerializer(SiteSerializer):
    tools = serializers.SerializerMethodField()

    class Meta(SiteSerializer.Meta):
        fields = SiteSerializer.Meta.fields + ["tools"]

    def get_tools(self, obj: Site) -> list[dict]:
        tools = [t for t in obj.tools.all() if t.enabled]
        return ToolSerializer(tools, many=True, context=self.context).data


# --- Admin ------------------------------------------------------------------


class AdminToolSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tool
        fields = [
            "id",
            "site",
            "name",
            "slug",
            "description",
            "category",
            "enabled",
            "processing",
            "position",
            "configuration",
            "translations",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def validate_translations(self, value):
        if not isinstance(value, dict):
            raise serializers.ValidationError("Must be an object keyed by language.")
        for lang, data in value.items():
            if lang not in {"en", "fr"} or not isinstance(data, dict):
                raise serializers.ValidationError(f"Invalid translation entry for '{lang}'.")
            unknown = set(data) - {"name", "slug", "description"}
            if unknown:
                raise serializers.ValidationError(f"Unknown keys for '{lang}': {sorted(unknown)}.")
        return value


class AdminSiteSerializer(serializers.ModelSerializer):
    tools_count = serializers.IntegerField(source="tools.count", read_only=True)

    class Meta:
        model = Site
        fields = [
            "id",
            "name",
            "slug",
            "domain",
            "description",
            "category",
            "status",
            "default_language",
            "tools_count",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "tools_count", "created_at", "updated_at"]
