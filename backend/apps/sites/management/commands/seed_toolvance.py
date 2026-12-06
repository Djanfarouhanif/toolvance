"""Create (or update) the toolvance.tech site and its tools.

Idempotent: safe to run on every deployment.
"""

from django.core.management.base import BaseCommand
from django.db import transaction

from apps.advertising.models import AdSettings
from apps.configurations.models import SiteConfiguration
from apps.domains.models import Domain
from apps.sites.models import Site, Tool

PILOT_TOOLS = [
    {
        "slug": "word-counter",
        "name": "Word Counter",
        "description": "Count words, characters, sentences and reading time instantly.",
        "category": Tool.Category.TEXT,
        "configuration": {"reading_wpm": 230, "speaking_wpm": 150},
        "fr": {"name": "Compteur de mots", "slug": "compteur-de-mots",
               "description": "Comptez mots, caractères, phrases et temps de lecture instantanément."},
    },
    {
        "slug": "password-generator",
        "name": "Password Generator",
        "description": "Generate strong random passwords locally with the Web Crypto API.",
        "category": Tool.Category.GENERATORS,
        "configuration": {"min_length": 4, "max_length": 128, "default_length": 16, "max_count": 20},
        "fr": {"name": "Générateur de mots de passe", "slug": "generateur-mot-de-passe",
               "description": "Générez localement des mots de passe aléatoires et robustes."},
    },
    {
        "slug": "json-formatter",
        "name": "JSON Formatter",
        "description": "Format, validate and minify JSON in your browser.",
        "category": Tool.Category.DEVELOPER,
        "configuration": {"recommended_max_mb": 10},
        "fr": {"name": "Formateur JSON", "slug": "formateur-json",
               "description": "Formatez, validez et minifiez du JSON dans votre navigateur."},
    },
    {
        "slug": "qr-code-generator",
        "name": "QR Code Generator",
        "description": "Create QR codes for URLs, text, Wi-Fi and contacts. PNG and SVG export.",
        "category": Tool.Category.GENERATORS,
        "configuration": {"min_size": 128, "max_size": 1024},
        "fr": {"name": "Générateur de QR code", "slug": "generateur-qr-code",
               "description": "Créez des QR codes pour URL, texte, Wi-Fi et contacts. Export PNG et SVG."},
    },
    {
        "slug": "image-compressor",
        "name": "Image Compressor",
        "description": "Compress JPG, PNG and WebP images in your browser.",
        "category": Tool.Category.IMAGES,
        "configuration": {"max_file_mb": 20, "accepted": ["image/jpeg", "image/png", "image/webp"]},
        "fr": {"name": "Compresseur d'images", "slug": "compresseur-image",
               "description": "Compressez des images JPG, PNG et WebP dans votre navigateur."},
    },
    {
        "slug": "skill-validator",
        "name": "Claude Skill Validator",
        "description": "Check a Claude skill (.zip or SKILL.md) against the official rules, in your browser.",
        "category": Tool.Category.DEVELOPER,
        "configuration": {"max_archive_mb": 10, "max_uncompressed_mb": 30, "max_files": 500},
        "fr": {"name": "Validateur de skill Claude", "slug": "validateur-skill-claude",
               "description": "Vérifiez un skill Claude (.zip ou SKILL.md) selon les règles officielles, dans votre navigateur."},
    },
    {
        "slug": "invoice-generator",
        "name": "Invoice Generator",
        "description": "Create invoices, quotes and receipts as PDF, with tax and totals calculated in your browser.",
        "category": Tool.Category.GENERATORS,
        "configuration": {"max_logo_mb": 1},
        "fr": {"name": "Générateur de factures", "slug": "generateur-facture",
               "description": "Créez factures, devis et reçus en PDF, avec TVA et totaux calculés dans votre navigateur."},
    },
    {
        "slug": "merge-pdf",
        "name": "Merge PDF",
        "description": "Combine several PDF files into one, in your browser.",
        "category": Tool.Category.PDF,
        "configuration": {"max_file_mb": 100, "max_files": 30},
        "fr": {"name": "Fusionner des PDF", "slug": "fusionner-pdf",
               "description": "Assemblez plusieurs PDF en un seul, dans votre navigateur."},
    },
    {
        "slug": "split-pdf",
        "name": "Split PDF",
        "description": "Extract pages or split a PDF into several files, in your browser.",
        "category": Tool.Category.PDF,
        "configuration": {"max_file_mb": 100},
        "fr": {"name": "Diviser un PDF", "slug": "diviser-pdf",
               "description": "Extrayez des pages ou découpez un PDF en plusieurs fichiers, dans votre navigateur."},
    },
    {
        "slug": "rotate-pdf",
        "name": "Rotate PDF",
        "description": "Rotate all or some pages of a PDF, in your browser.",
        "category": Tool.Category.PDF,
        "configuration": {"max_file_mb": 100},
        "fr": {"name": "Faire pivoter un PDF", "slug": "pivoter-pdf",
               "description": "Faites pivoter tout ou partie des pages d'un PDF, dans votre navigateur."},
    },
    {
        "slug": "image-to-pdf",
        "name": "Image to PDF",
        "description": "Turn JPG, PNG and WebP images into one PDF, in your browser.",
        "category": Tool.Category.PDF,
        "configuration": {"max_image_mb": 25, "max_images": 60},
        "fr": {"name": "Image en PDF", "slug": "image-en-pdf",
               "description": "Transformez des images JPG, PNG et WebP en un seul PDF, dans votre navigateur."},
    },
    {
        "slug": "video-cutter",
        "name": "Video Cutter",
        "description": "Cut a passage out of a video, in your browser.",
        "category": Tool.Category.MEDIA,
        "configuration": {"max_file_mb": 1024},
        "fr": {"name": "Couper une vidéo", "slug": "couper-video",
               "description": "Gardez seulement un passage d'une vidéo, dans votre navigateur."},
    },
    {
        "slug": "video-compressor",
        "name": "Video Compressor",
        "description": "Reduce the size of a video, in your browser.",
        "category": Tool.Category.MEDIA,
        "configuration": {"max_file_mb": 1024},
        "fr": {"name": "Compresser une vidéo", "slug": "compresser-video",
               "description": "Réduisez le poids d'une vidéo, dans votre navigateur."},
    },
    {
        "slug": "video-to-gif",
        "name": "Video to GIF",
        "description": "Turn a passage of a video into an animated GIF, in your browser.",
        "category": Tool.Category.MEDIA,
        "configuration": {"max_file_mb": 1024, "max_gif_seconds": 20},
        "fr": {"name": "Vidéo en GIF", "slug": "video-en-gif",
               "description": "Transformez un passage de vidéo en GIF animé, dans votre navigateur."},
    },
    {
        "slug": "mute-video",
        "name": "Remove Audio from Video",
        "description": "Remove the sound from a video, in your browser.",
        "category": Tool.Category.MEDIA,
        "configuration": {"max_file_mb": 1024},
        "fr": {"name": "Supprimer le son d'une vidéo", "slug": "supprimer-son-video",
               "description": "Retirez le son d'une vidéo, dans votre navigateur."},
    },
    {
        "slug": "extract-audio",
        "name": "Extract Audio from Video",
        "description": "Save the sound of a video as MP3, WAV or the original audio, in your browser.",
        "category": Tool.Category.MEDIA,
        "configuration": {"max_file_mb": 1024},
        "fr": {"name": "Extraire l'audio d'une vidéo", "slug": "extraire-audio-video",
               "description": "Enregistrez le son d'une vidéo en MP3, en WAV ou dans son format d'origine, dans votre navigateur."},
    },
    {
        "slug": "claude-skills",
        "name": "Claude Skills library",
        "description": "Free, validated Claude Agent Skills to download as .zip files.",
        "category": Tool.Category.DEVELOPER,
        "configuration": {"max_archive_mb": 10},
        "fr": {"name": "Bibliothèque de skills Claude", "slug": "skills-claude",
               "description": "Des skills Claude gratuits et vérifiés à télécharger au format .zip."},
    },
]

SEO = {
    "en": {"title_suffix": " | Toolvance", "default_description": "Free, private online tools that run in your browser."},
    "fr": {"title_suffix": " | Toolvance", "default_description": "Outils en ligne gratuits et privés qui fonctionnent dans votre navigateur."},
}


class Command(BaseCommand):
    help = "Seed the toolvance.tech site, its domains, configurations and its tools."

    @transaction.atomic
    def handle(self, *args, **options):
        site, _ = Site.objects.update_or_create(
            slug="toolvance",
            defaults={
                "name": "Toolvance",
                "domain": "toolvance.tech",
                "description": "Free, private web tools with guides — processing happens in the browser.",
                "category": "multi-tools",
                "status": Site.Status.ACTIVE,
                "default_language": "en",
            },
        )
        Domain.objects.get_or_create(hostname="toolvance.tech", defaults={"site": site, "is_primary": True})
        Domain.objects.get_or_create(hostname="www.toolvance.tech", defaults={"site": site})

        for lang in ("en", "fr"):
            SiteConfiguration.objects.get_or_create(
                site=site,
                language=lang,
                defaults={
                    "theme": {"primary": "#2f5bea"},
                    "seo_settings": SEO[lang],
                    "feature_flags": {"contact_form": True, "guides": True},
                },
            )
        # Ads stay disabled until the domain is approved in AdSense.
        AdSettings.objects.get_or_create(site=site, defaults={"enabled": False, "require_consent": True})

        for position, spec in enumerate(PILOT_TOOLS):
            spec = dict(spec)
            fr = spec.pop("fr")
            Tool.objects.update_or_create(
                slug=spec.pop("slug"),
                # `enabled` is deliberately not reset so an admin's choice survives re-seeding.
                defaults={**spec, "site": site, "position": position,
                          "processing": Tool.Processing.CLIENT, "translations": {"fr": fr}},
            )
        self.stdout.write(self.style.SUCCESS(f"Seeded site '{site.slug}' with {site.tools.count()} tools."))
