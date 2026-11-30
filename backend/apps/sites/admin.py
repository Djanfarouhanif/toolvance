from django.contrib import admin

from apps.advertising.models import AdPlacement, AdSettings
from apps.configurations.models import SiteConfiguration
from apps.domains.models import Domain

from .models import Site, Tool


class DomainInline(admin.TabularInline):
    model = Domain
    extra = 0


class ToolInline(admin.TabularInline):
    model = Tool
    extra = 0
    fields = ["name", "slug", "category", "enabled", "processing", "position"]


class ConfigurationInline(admin.StackedInline):
    model = SiteConfiguration
    extra = 0


class AdSettingsInline(admin.StackedInline):
    model = AdSettings
    extra = 0


class AdPlacementInline(admin.TabularInline):
    model = AdPlacement
    extra = 0


@admin.register(Site)
class SiteAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "domain", "status", "default_language", "created_at"]
    list_filter = ["status", "default_language"]
    search_fields = ["name", "slug", "domain"]
    prepopulated_fields = {"slug": ["name"]}
    inlines = [DomainInline, ConfigurationInline, AdSettingsInline, AdPlacementInline, ToolInline]


@admin.register(Tool)
class ToolAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "site", "category", "enabled", "processing", "position"]
    list_filter = ["site", "category", "enabled", "processing"]
    list_editable = ["enabled", "position"]
    search_fields = ["name", "slug"]
