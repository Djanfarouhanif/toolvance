from django.contrib import admin

from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ["created_at", "topic", "name", "email", "language", "handled"]
    list_filter = ["topic", "handled", "language"]
    list_editable = ["handled"]
    search_fields = ["name", "email", "message"]
    readonly_fields = ["site", "name", "email", "topic", "message", "language", "created_at"]
