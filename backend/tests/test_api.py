from datetime import timedelta
from io import StringIO

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.core.management import call_command
from django.test import TestCase, override_settings
from django.utils import timezone
from rest_framework.test import APIClient

from apps.advertising.models import AdPlacement, AdSettings
from apps.analytics.models import AnalyticsEvent, DailyStat
from apps.analytics.services import aggregate_events
from apps.contact.models import ContactMessage
from apps.domains.models import Domain
from apps.sites.models import Site, Tool


class BaseAPITest(TestCase):
    def setUp(self):
        cache.clear()
        call_command("seed_toolvance", stdout=StringIO())
        self.client = APIClient()
        self.site = Site.objects.get(slug="toolvance")


class PublicApiTests(BaseAPITest):
    def test_site_list_only_active(self):
        Site.objects.create(name="Draft", slug="draft", domain="draft.example", status=Site.Status.DRAFT)
        res = self.client.get("/api/v1/sites/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual([s["slug"] for s in res.json()], ["toolvance"])
        self.assertEqual(res.json()[0]["languages"], ["en", "fr"])

    def test_site_detail_lists_enabled_tools(self):
        Tool.objects.filter(slug="json-formatter").update(enabled=False)
        res = self.client.get("/api/v1/sites/toolvance/")
        slugs = [t["slug"] for t in res.json()["tools"]]
        self.assertEqual(len(slugs), 16)
        self.assertNotIn("json-formatter", slugs)

    def test_tools_are_localized(self):
        res = self.client.get("/api/v1/sites/toolvance/tools/?lang=fr")
        wc = next(t for t in res.json() if t["slug"] == "word-counter")
        self.assertEqual(wc["localized"]["slug"], "compteur-de-mots")
        self.assertEqual(wc["localized"]["name"], "Compteur de mots")

    def test_tool_detail_and_404(self):
        self.assertEqual(self.client.get("/api/v1/tools/word-counter/").status_code, 200)
        self.assertEqual(self.client.get("/api/v1/tools/nope/").status_code, 404)

    def test_cache_is_invalidated_on_change(self):
        self.assertEqual(len(self.client.get("/api/v1/sites/toolvance/tools/").json()), 17)  # 16 tools + skills library
        tool = Tool.objects.get(slug="word-counter")
        tool.enabled = False
        tool.save()
        self.assertEqual(len(self.client.get("/api/v1/sites/toolvance/tools/").json()), 16)

    def test_health(self):
        self.assertEqual(self.client.get("/api/v1/health/").json(), {"status": "ok"})


class ConfigurationAndAdsTests(BaseAPITest):
    def configure_ads(self):
        settings_obj = AdSettings.objects.get(site=self.site)
        settings_obj.enabled = True
        settings_obj.publisher_id = "ca-pub-1234567890123456"
        settings_obj.save()
        AdPlacement.objects.create(site=self.site, key="below-tool-content", slot_id="1234567890")

    def test_configuration_defaults_ads_off(self):
        res = self.client.get("/api/v1/sites/toolvance/configuration/?lang=fr")
        data = res.json()
        self.assertEqual(data["language"], "fr")
        self.assertFalse(data["ads"]["enabled"])
        self.assertEqual(data["ads"]["publisher_id"], "")
        self.assertEqual(data["ads"]["consent_mode"], "builtin")

    def test_consent_mode_is_public_even_while_ads_are_off(self):
        AdSettings.objects.filter(site=self.site).update(consent_mode=AdSettings.ConsentMode.GOOGLE)
        cache.clear()
        ads = self.client.get("/api/v1/sites/toolvance/configuration/").json()["ads"]
        self.assertEqual(ads["consent_mode"], "google")
        self.assertFalse(ads["enabled"])

    def test_ads_require_domain_approval(self):
        self.configure_ads()
        self.assertFalse(self.client.get("/api/v1/sites/toolvance/configuration/").json()["ads"]["enabled"])
        Domain.objects.filter(hostname="toolvance.tech").update(adsense_status=Domain.AdsenseStatus.APPROVED)
        cache.clear()
        ads = self.client.get("/api/v1/sites/toolvance/configuration/").json()["ads"]
        self.assertTrue(ads["enabled"])
        self.assertEqual(ads["placements"][0]["key"], "below-tool-content")

    def test_language_override_disables_ads(self):
        self.configure_ads()
        Domain.objects.filter(hostname="toolvance.tech").update(adsense_status=Domain.AdsenseStatus.APPROVED)
        config = self.site.configurations.get(language="fr")
        config.adsense_settings = {"enabled": False, "secret": "x"}
        config.save()
        ads = self.client.get("/api/v1/sites/toolvance/configuration/?lang=fr").json()["ads"]
        self.assertFalse(ads["enabled"])
        self.assertNotIn("secret", ads)


class DomainTests(BaseAPITest):
    def test_single_primary_domain(self):
        www = Domain.objects.get(hostname="www.toolvance.tech")
        www.is_primary = True
        www.save()
        self.assertEqual(Domain.objects.filter(site=self.site, is_primary=True).count(), 1)
        self.site.refresh_from_db()
        self.assertEqual(self.site.domain, "www.toolvance.tech")


class AnalyticsTests(BaseAPITest):
    url = "/api/v1/analytics/events/"

    def test_valid_event_strips_query_and_reads_country(self):
        res = self.client.post(
            self.url,
            {"site": "toolvance", "event_type": "tool_used", "tool": "word-counter",
             "page": "/en/word-counter?email=a@b.c#x", "language": "en"},
            format="json",
            HTTP_CF_IPCOUNTRY="fr",
        )
        self.assertEqual(res.status_code, 202)
        event = AnalyticsEvent.objects.get()
        self.assertEqual(event.page, "/en/word-counter")
        self.assertEqual(event.country, "FR")

    def test_rejects_invalid_payloads(self):
        base = {"site": "toolvance", "event_type": "page_view", "page": "/en/", "language": "en"}
        for bad in [
            {"site": "unknown"},
            {"event_type": "purchase"},
            {"page": "https://evil.example/"},
            {"page": "/<script>"},
            {"language": "de"},
            {"event_type": "tool_used"},  # missing tool
            {"event_type": "download", "tool": "not-a-tool"},
        ]:
            res = self.client.post(self.url, {**base, **bad}, format="json")
            self.assertEqual(res.status_code, 400, bad)
        self.assertEqual(AnalyticsEvent.objects.count(), 0)

    def test_rate_limited(self):
        from unittest import mock

        from apps.core.throttles import AnalyticsThrottle

        payload = {"site": "toolvance", "event_type": "page_view", "page": "/en/", "language": "en"}
        with mock.patch.object(AnalyticsThrottle, "THROTTLE_RATES", {"analytics": "2/min"}):
            codes = [self.client.post(self.url, payload, format="json").status_code for _ in range(3)]
        self.assertEqual(codes, [202, 202, 429])

    def test_aggregation_rolls_up_and_deletes(self):
        tool = Tool.objects.get(slug="word-counter")
        for _ in range(3):
            AnalyticsEvent.objects.create(site=self.site, tool=tool, event_type="tool_used",
                                          page="/en/word-counter", language="en")
        AnalyticsEvent.objects.create(site=self.site, event_type="page_view", page="/en/", language="en")
        self.assertEqual(aggregate_events(before=timezone.now() + timedelta(seconds=1)), 4)
        self.assertEqual(AnalyticsEvent.objects.count(), 0)
        self.assertEqual(DailyStat.objects.get(tool=tool).count, 3)
        # Second run increments existing buckets.
        AnalyticsEvent.objects.create(site=self.site, tool=tool, event_type="tool_used",
                                      page="/en/word-counter", language="en")
        aggregate_events(before=timezone.now() + timedelta(seconds=1))
        self.assertEqual(DailyStat.objects.get(tool=tool).count, 4)

    def test_aggregation_in_batches(self):
        tool = Tool.objects.get(slug="json-formatter")
        for _ in range(7):
            AnalyticsEvent.objects.create(site=self.site, tool=tool, event_type="copy",
                                          page="/en/json-formatter", language="en")
        processed = aggregate_events(before=timezone.now() + timedelta(seconds=1), batch_size=3)
        self.assertEqual(processed, 7)
        self.assertEqual(AnalyticsEvent.objects.count(), 0)
        self.assertEqual(DailyStat.objects.get(tool=tool, event_type="copy").count, 7)


class ContactTests(BaseAPITest):
    url = "/api/v1/contact/"
    payload = {"site": "toolvance", "name": "Ada", "email": "ada@example.com", "topic": "bug",
               "message": "The JSON formatter shows a wrong line number.", "language": "en"}

    def test_creates_message(self):
        self.assertEqual(self.client.post(self.url, self.payload, format="json").status_code, 201)
        self.assertEqual(ContactMessage.objects.get().site, self.site)

    def test_honeypot_is_silently_dropped(self):
        res = self.client.post(self.url, {**self.payload, "website": "http://spam"}, format="json")
        self.assertEqual(res.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_validation(self):
        self.assertEqual(self.client.post(self.url, {**self.payload, "email": "nope"}, format="json").status_code, 400)
        self.assertEqual(self.client.post(self.url, {**self.payload, "message": "short"}, format="json").status_code, 400)


class AdminApiTests(BaseAPITest):
    def setUp(self):
        super().setUp()
        User = get_user_model()
        self.staff = User.objects.create_user("admin", password="a-very-long-password", is_staff=True)
        self.user = User.objects.create_user("bob", password="another-long-password")

    def login(self, username, password):
        return self.client.post("/api/v1/admin/auth/token/", {"username": username, "password": password}, format="json")

    def test_admin_endpoints_require_staff(self):
        for url in ["/api/v1/admin/analytics/", "/api/v1/admin/sites/", "/api/v1/admin/tools/",
                    "/api/v1/admin/contact-messages/"]:
            self.assertIn(self.client.get(url).status_code, (401, 403), url)
        self.assertEqual(self.login("bob", "another-long-password").status_code, 403)
        self.assertEqual(self.login("admin", "wrong").status_code, 400)

    def test_token_flow_and_site_crud(self):
        token = self.login("admin", "a-very-long-password").json()["token"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token}")

        res = self.client.post("/api/v1/admin/sites/", {"name": "Toolvance FR", "slug": "toolvance-fr",
                                                         "domain": "toolvance.fr"}, format="json")
        self.assertEqual(res.status_code, 201)
        site_id = res.json()["id"]
        res = self.client.patch(f"/api/v1/admin/sites/{site_id}/", {"status": "active"}, format="json")
        self.assertEqual(res.json()["status"], "active")
        self.assertEqual(self.client.delete(f"/api/v1/admin/sites/{site_id}/").status_code, 405)

        tool = Tool.objects.get(slug="qr-code-generator")
        res = self.client.patch(f"/api/v1/admin/tools/{tool.id}/", {"enabled": False}, format="json")
        self.assertFalse(res.json()["enabled"])
        bad = self.client.patch(f"/api/v1/admin/tools/{tool.id}/", {"translations": {"de": {}}}, format="json")
        self.assertEqual(bad.status_code, 400)

        AnalyticsEvent.objects.create(site=self.site, event_type="page_view", page="/en/", language="en")
        summary = self.client.get("/api/v1/admin/analytics/?site=toolvance&days=7").json()
        self.assertEqual(summary["totals"]["page_view"], 1)
        self.assertEqual(summary["top_pages"][0]["page"], "/en/")
        self.assertEqual(summary["skills"], {"published": 0, "downloads": 0, "top": []})
        self.assertEqual(summary["unhandled_messages"], 0)

        self.assertEqual(self.client.post("/api/v1/admin/auth/logout/").status_code, 204)
        self.assertIn(self.client.get("/api/v1/admin/sites/").status_code, (401, 403))


@override_settings(CORS_ALLOWED_ORIGINS=["https://toolvance.tech", "https://admin.toolvance.tech"])
class CorsTests(BaseAPITest):
    """The API is served from api.toolvance.tech, so browsers send cross-origin requests."""

    def preflight(self, origin, headers="content-type"):
        return self.client.options(
            "/api/v1/analytics/events/",
            HTTP_ORIGIN=origin,
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
            HTTP_ACCESS_CONTROL_REQUEST_HEADERS=headers,
        )

    def test_allowed_origins_get_cached_preflight(self):
        res = self.preflight("https://toolvance.tech")
        self.assertEqual(res["Access-Control-Allow-Origin"], "https://toolvance.tech")
        self.assertEqual(res["Access-Control-Max-Age"], "86400")
        res = self.preflight("https://admin.toolvance.tech", headers="authorization,content-type")
        self.assertIn("authorization", res["Access-Control-Allow-Headers"])

    def test_unknown_origin_is_not_allowed(self):
        self.assertNotIn("Access-Control-Allow-Origin", self.preflight("https://evil.example"))
