from django.apps import AppConfig


class SitesConfig(AppConfig):
    name = "apps.sites"
    # "sites" would clash with django.contrib.sites if it is ever enabled.
    label = "tv_sites"
    verbose_name = "Sites & tools"
    default_auto_field = "django.db.models.BigAutoField"

    def ready(self):
        from apps.core import cache  # noqa: F401  (registers invalidation signals)
