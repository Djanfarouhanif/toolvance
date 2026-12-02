from django.contrib import admin

from .models import AdPlacement, AdSettings


@admin.register(AdSettings)
class AdSettingsAdmin(admin.ModelAdmin):
    list_display = ["site", "enabled", "publisher_id", "consent_mode", "require_consent", "updated_at"]


@admin.register(AdPlacement)
class AdPlacementAdmin(admin.ModelAdmin):
    list_display = ["site", "key", "slot_id", "format", "enabled"]
    list_filter = ["site", "enabled"]
