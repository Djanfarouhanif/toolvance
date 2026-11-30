from django.contrib import admin

from .models import Domain


@admin.register(Domain)
class DomainAdmin(admin.ModelAdmin):
    list_display = ["hostname", "site", "is_primary", "ssl_status", "verification_status", "adsense_status"]
    list_filter = ["is_primary", "ssl_status", "verification_status", "adsense_status"]
    search_fields = ["hostname"]
