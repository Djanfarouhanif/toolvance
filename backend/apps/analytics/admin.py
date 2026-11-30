from django.contrib import admin

from .models import AnalyticsEvent, DailyStat


@admin.register(DailyStat)
class DailyStatAdmin(admin.ModelAdmin):
    list_display = ["date", "site", "tool", "event_type", "page", "language", "country", "count"]
    list_filter = ["site", "event_type", "language", "date"]
    date_hierarchy = "date"

    def has_add_permission(self, request):
        return False


@admin.register(AnalyticsEvent)
class AnalyticsEventAdmin(admin.ModelAdmin):
    list_display = ["created_at", "site", "tool", "event_type", "page", "language", "country"]
    list_filter = ["site", "event_type", "language"]

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False
