from datetime import timedelta
from io import StringIO

from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.core.management import call_command
from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIClient

from apps.offers.models import Offer, OfferTranslation
from apps.sites.models import Site


class OfferApiTests(TestCase):
    def setUp(self):
        cache.clear()
        call_command("seed_toolvance", stdout=StringIO())
        self.site = Site.objects.get(slug="toolvance")
        self.client = APIClient()
        self.offer = Offer.objects.create(
            site=self.site, partner="Hostinger", slug="hostinger", url="https://www.hostinger.com/?REFERRALCODE=ABC"
        )
        OfferTranslation.objects.create(
            offer=self.offer, language="fr", title="Hébergement", description="Nous l'utilisons.",
            url="https://www.hostinger.com/fr?REFERRALCODE=ABC",
        )
        OfferTranslation.objects.create(offer=self.offer, language="en", title="Hosting", description="We use it.")

    def test_list_is_localized(self):
        res = self.client.get("/api/v1/offers/?lang=fr")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(len(res.json()), 1)
        item = res.json()[0]
        self.assertEqual(item["title"], "Hébergement")
        self.assertEqual(item["go_path"], "/offers/hostinger/go/?lang=fr")
        self.assertNotIn("url", item)  # the raw link only goes through the tracked redirect

    def test_hidden_when_disabled_or_outside_dates(self):
        now = timezone.now()
        for change in ({"enabled": False}, {"ends_at": now - timedelta(minutes=1)}, {"starts_at": now + timedelta(days=1)}):
            Offer.objects.filter(pk=self.offer.pk).update(**{"enabled": True, "starts_at": None, "ends_at": None, **change})
            cache.clear()
            self.assertEqual(self.client.get("/api/v1/offers/?lang=en").json(), [], change)

    def test_admin_change_invalidates_cache(self):
        self.assertEqual(len(self.client.get("/api/v1/offers/?lang=en").json()), 1)
        self.offer.enabled = False
        self.offer.save()
        self.assertEqual(self.client.get("/api/v1/offers/?lang=en").json(), [])

    def test_go_counts_and_redirects_per_language(self):
        res = self.client.get("/api/v1/offers/hostinger/go/?lang=fr")
        self.assertEqual(res.status_code, 302)
        self.assertEqual(res["Location"], "https://www.hostinger.com/fr?REFERRALCODE=ABC")
        self.assertEqual(res["X-Robots-Tag"], "noindex, nofollow")
        res = self.client.get("/api/v1/offers/hostinger/go/?lang=en")
        self.assertEqual(res["Location"], "https://www.hostinger.com/?REFERRALCODE=ABC")
        self.offer.refresh_from_db()
        self.assertEqual(self.offer.clicks, 2)

    def test_go_for_expired_offer_returns_to_the_page(self):
        Offer.objects.filter(pk=self.offer.pk).update(ends_at=timezone.now() - timedelta(minutes=1))
        res = self.client.get("/api/v1/offers/hostinger/go/?lang=fr")
        self.assertEqual(res.status_code, 302)
        self.assertTrue(res["Location"].endswith("/fr/outils-recommandes"))
        self.offer.refresh_from_db()
        self.assertEqual(self.offer.clicks, 0)

    def test_links_must_be_https_and_dates_ordered(self):
        bad = Offer(site=self.site, partner="X", slug="x", url="http://example.com")
        with self.assertRaises(ValidationError):
            bad.full_clean()
        now = timezone.now()
        bad = Offer(site=self.site, partner="Y", slug="y", url="https://example.com", starts_at=now, ends_at=now)
        with self.assertRaises(ValidationError):
            bad.full_clean()
