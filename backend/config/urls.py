from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from apps.analytics.views import AnalyticsEventCreateView
from apps.blog import views as blog_views
from apps.blog.sitemap import ContentSitemapView
from apps.configurations.views import SiteConfigurationView
from apps.contact.views import ContactMessageCreateView
from apps.offers import views as offer_views
from apps.sites import views as site_views
from apps.skills import views as skill_views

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
    path("blog/posts/", blog_views.PostListView.as_view(), name="blog-posts"),
    path("blog/posts/<slug:slug>/", blog_views.PostDetailView.as_view(), name="blog-post"),
    path("skills/", skill_views.SkillListView.as_view(), name="skills"),
    path("skills/<slug:slug>/", skill_views.SkillDetailView.as_view(), name="skill-detail"),
    path("skills/<slug:slug>/download/", skill_views.SkillDownloadView.as_view(), name="skill-download"),
    path("offers/", offer_views.OfferListView.as_view(), name="offers"),
    path("offers/<slug:slug>/go/", offer_views.OfferGoView.as_view(), name="offer-go"),
    path("content/sitemap/", ContentSitemapView.as_view(), name="content-sitemap"),
    path("admin/", include("apps.administration.urls")),
]

urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("api/v1/", include(api_v1)),
]

if settings.DEBUG:  # In production Nginx serves /media/.
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
