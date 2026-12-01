"""Load launch content: blog posts (apps/blog/seed/*.json) and starter skills
(apps/skills/seed/<name>/ + <name>.json). Idempotent: existing slugs are left untouched,
so edits made in the admin are never overwritten.
"""

import io
import json
import zipfile
from pathlib import Path

from django.conf import settings
from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.blog.models import Post, PostTranslation
from apps.sites.models import Site
from apps.skills.models import Skill, SkillTranslation

APPS = Path(settings.BASE_DIR) / "apps"


def zip_folder(folder: Path) -> bytes:
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(folder.rglob("*")):
            if path.is_file():
                archive.write(path, f"{folder.name}/{path.relative_to(folder).as_posix()}")
    return buffer.getvalue()


class Command(BaseCommand):
    help = "Create the launch blog posts and starter skills if they do not exist yet."

    def add_arguments(self, parser):
        parser.add_argument("--draft", action="store_true", help="Create content as drafts instead of published.")

    @transaction.atomic
    def handle(self, *args, **options):
        site = Site.objects.get(slug=settings.DEFAULT_SITE_SLUG)
        status_post = Post.Status.DRAFT if options["draft"] else Post.Status.PUBLISHED
        status_skill = Skill.Status.DRAFT if options["draft"] else Skill.Status.PUBLISHED

        for path in sorted((APPS / "blog" / "seed").glob("*.json")):
            data = json.loads(path.read_text(encoding="utf-8"))
            en_slug = data["translations"]["en"]["slug"]
            if PostTranslation.objects.filter(language="en", slug=en_slug).exists():
                self.stdout.write(f"post {en_slug}: exists, skipped")
                continue
            post = Post.objects.create(site=site, status=status_post, tags=data.get("tags", []))
            for lang, tr in data["translations"].items():
                PostTranslation.objects.create(post=post, language=lang, **tr)
            self.stdout.write(self.style.SUCCESS(f"post {en_slug}: created"))

        seed_dir = APPS / "skills" / "seed"
        for meta_path in sorted(seed_dir.glob("*.json")):
            folder = seed_dir / meta_path.stem
            if not (folder / "SKILL.md").is_file():
                self.stderr.write(f"skill {meta_path.stem}: no SKILL.md, skipped")
                continue
            if Skill.objects.filter(slug=meta_path.stem).exists():
                self.stdout.write(f"skill {meta_path.stem}: exists, skipped")
                continue
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            skill = Skill(site=site, status=status_skill, category=meta.get("category", Skill.Category.OTHER))
            skill.archive.save(f"{meta_path.stem}.zip", ContentFile(zip_folder(folder)), save=False)
            skill.clean()  # same archive validation as an upload in the admin
            skill.save()
            for lang, tr in meta["translations"].items():
                SkillTranslation.objects.create(skill=skill, language=lang, **tr)
            self.stdout.write(self.style.SUCCESS(f"skill {skill.slug}: created ({len(skill.files)} files)"))
