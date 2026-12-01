"""Load launch content: blog posts (apps/blog/seed/*.json) and starter skills
(apps/skills/seed/<name>/ + <name>.json). Idempotent: existing slugs are left untouched,
so edits made in the admin are never overwritten.
"""

import io
import json
import zipfile
from pathlib import Path

from django.conf import settings
from django.core.exceptions import ValidationError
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
        parser.add_argument("--draft", action="store_true", help="Create posts and skills as drafts.")
        parser.add_argument("--posts-draft", action="store_true", help="Create new blog posts as drafts (review first).")
        parser.add_argument("--skills-draft", action="store_true", help="Create new skills as drafts.")

    def handle(self, *args, **options):
        site = Site.objects.get(slug=settings.DEFAULT_SITE_SLUG)
        draft_posts = options["draft"] or options["posts_draft"]
        draft_skills = options["draft"] or options["skills_draft"]
        status_post = Post.Status.DRAFT if draft_posts else Post.Status.PUBLISHED
        status_skill = Skill.Status.DRAFT if draft_skills else Skill.Status.PUBLISHED
        created = failed = 0

        for path in sorted((APPS / "blog" / "seed").glob("*.json")):
            try:
                data = json.loads(path.read_text(encoding="utf-8"))
                en_slug = data["translations"]["en"]["slug"]
                if PostTranslation.objects.filter(language="en", slug=en_slug).exists():
                    self.stdout.write(f"post {en_slug}: exists, skipped")
                    continue
                with transaction.atomic():  # one post = one transaction: a bad file does not block the others
                    post = Post.objects.create(site=site, status=status_post, tags=data.get("tags", []))
                    for lang, tr in data["translations"].items():
                        PostTranslation(post=post, language=lang, **tr).full_clean(exclude=["post"])
                        PostTranslation.objects.create(post=post, language=lang, **tr)
                created += 1
                self.stdout.write(self.style.SUCCESS(f"post {en_slug}: created ({post.status})"))
            except (ValidationError, KeyError, TypeError, ValueError) as exc:
                failed += 1
                self.stderr.write(f"post {path.name}: FAILED {exc}")

        seed_dir = APPS / "skills" / "seed"
        for meta_path in sorted(seed_dir.glob("*.json")):
            folder = seed_dir / meta_path.stem
            if not (folder / "SKILL.md").is_file():
                self.stderr.write(f"skill {meta_path.stem}: no SKILL.md, skipped")
                continue
            if Skill.objects.filter(slug=meta_path.stem).exists():
                self.stdout.write(f"skill {meta_path.stem}: exists, skipped")
                continue
            try:
                meta = json.loads(meta_path.read_text(encoding="utf-8"))
                with transaction.atomic():
                    skill = Skill(
                        site=site,
                        status=status_skill,
                        category=meta.get("category", Skill.Category.OTHER),
                        # Third-party skills keep their original author and source (license attribution).
                        author=meta.get("author", "Hanif Djanfarou")[:100],
                        source_url=meta.get("source_url", ""),
                    )
                    skill.archive.save(f"{meta_path.stem}.zip", ContentFile(zip_folder(folder)), save=False)
                    skill.clean()  # same archive validation as an upload in the admin
                    skill.save()
                    for lang, tr in meta["translations"].items():
                        SkillTranslation(skill=skill, language=lang, **tr).full_clean(exclude=["skill"])
                        SkillTranslation.objects.create(skill=skill, language=lang, **tr)
                created += 1
                self.stdout.write(self.style.SUCCESS(f"skill {skill.slug}: created ({len(skill.files)} files, {skill.status})"))
            except (ValidationError, KeyError, TypeError, ValueError) as exc:
                failed += 1
                self.stderr.write(f"skill {meta_path.stem}: FAILED {exc}")

        self.stdout.write(f"{created} created, {failed} failed")
