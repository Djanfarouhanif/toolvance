from django.contrib import admin
from django.urls import include, path

from apps.analytics.views import AnalyticsEventCreateView
from apps.configurations.views import SiteConfigurationView
from apps.contact.views import ContactMessageCreateView
from apps.sites import views as site_views

admin.site.site_header = "Toolvance administration"
admin.site.site_title = "Toolvance"

api_v1 = [
    path("health/", site_views.HealthView.as_view(), name="health"),
    path("sites/", site_views.SiteListView.as_view(), name="site-list"),
    path("sites/<slug:slug>/", site_views.SiteDetailView.as_view(), name="site-detail"),
    path("sites/<slug:slug>/configuration/", SiteConfigurationView.as_view(), name="site-configuration"),
    path("sites/<slug:slug>/tools/", site_views.SiteToolListView.as_view(), name="site-tools"),
    path("tools/<slug:slug>/", site_views.ToolDetailView.as_view(), name="tool-detail"),
    path("analytics/events/", AnalyticsEventCreateView.as_view(), name="analytics-events"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact"),
    path("admin/", include("apps.administration.urls")),
]

urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("api/v1/", include(api_v1)),
]
