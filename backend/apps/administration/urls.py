from django.urls import path
from rest_framework.routers import SimpleRouter

from . import views

router = SimpleRouter()
router.register("sites", views.AdminSiteViewSet, basename="admin-sites")
router.register("tools", views.AdminToolViewSet, basename="admin-tools")
router.register("contact-messages", views.AdminContactMessageViewSet, basename="admin-contact-messages")

urlpatterns = [
    path("auth/token/", views.AdminTokenView.as_view(), name="admin-token"),
    path("auth/logout/", views.AdminLogoutView.as_view(), name="admin-logout"),
    path("analytics/", views.AdminAnalyticsView.as_view(), name="admin-analytics"),
    *router.urls,
]
