import io
import shutil
import tempfile
import zipfile
from datetime import timedelta
from io import StringIO

from django.core.cache import cache
from django.core.files.base import ContentFile
from django.core.management import call_command
from django.test import TestCase, override_settings
from django.utils import timezone
from rest_framework.test import APIClient

from apps.blog.models import Post, PostTranslation
from apps.core.markdown import render_markdown
from apps.sites.models import Site
from apps.skills.models import Skill, SkillTranslation
from apps.skills.validation import inspect_skill_archive

TMP = tempfile.mkdtemp(prefix="tv-test-media-")

GOOD_SKILL_MD = """---
name: writing-meta-descriptions
description: Writes SEO title tags and meta descriptions for web pages. Use when the user asks for a meta description or page title.
license: MIT
---

# Writing meta descriptions

1. Read the page.
2. Write a title under 60 characters.
"""


def make_zip(files: dict[str, str | bytes]) -> io.BytesIO:
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as archive:
        for path, content in files.items():
            archive.writestr(path, content)
    buffer.seek(0)
    return buffer


def codes(report, level=None):
    return {f.code for f in report.findings if level is None or f.level == level}


class MarkdownSanitizationTests(TestCase):
    def test_dangerous_html_is_removed(self):
        html = render_markdown(
            '# Title\n\nHello <script>alert(1)</script> <img src="x" onerror="alert(2)">'
            ' [click](javascript:alert(3)) <iframe src="https://evil.example"></iframe>'
        )
        self.assertNotIn("<script", html)
        self.assertNotIn("onerror", html)
        self.assertNotIn("javascript:", html)
        self.assertNotIn("<iframe", html)
        self.assertIn("<h2>Title</h2>", html)  # the page keeps a single <h1>

    def test_markdown_features_kept(self):
        html = render_markdown("## Part\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n```\ncode\n```\n\n[ok](https://toolvance.tech)")
        self.assertIn("<table>", html)
        self.assertIn("<pre><code>code", html)
        self.assertIn('rel="noopener noreferrer"', html)


class SkillValidationTests(TestCase):
    def test_valid_skill_in_folder(self):
        report = inspect_skill_archive(make_zip({
            "writing-meta-descriptions/SKILL.md": GOOD_SKILL_MD,
            "writing-meta-descriptions/references/checklist.md": "- unique per page",
        }))
        self.assertTrue(report.ok, report.findings)
        self.assertEqual(report.name, "writing-meta-descriptions")
        self.assertEqual(report.root_folder, "writing-meta-descriptions")
        self.assertEqual(len(report.files), 2)
        self.assertEqual(len(report.sha256), 64)

    def test_valid_skill_at_root(self):
        self.assertTrue(inspect_skill_archive(make_zip({"SKILL.md": GOOD_SKILL_MD})).ok)

    def test_structural_errors(self):
        self.assertIn("not-zip", codes(inspect_skill_archive(io.BytesIO(b"not a zip"))))
        self.assertIn("skill-md-missing", codes(inspect_skill_archive(make_zip({"README.md": "x"}))))
        self.assertIn("path-traversal", codes(inspect_skill_archive(make_zip({"../evil.sh": "x", "SKILL.md": GOOD_SKILL_MD}))))
        self.assertIn("frontmatter-missing", codes(inspect_skill_archive(make_zip({"SKILL.md": "# no frontmatter"}))))

    def test_frontmatter_rules(self):
        def check(fm: str):
            return codes(inspect_skill_archive(make_zip({"SKILL.md": f"---\n{fm}\n---\nbody"})), "error")

        self.assertIn("name-format", check("name: My Skill\ndescription: Does things. Use when needed."))
        self.assertIn("name-format", check("name: bad--name\ndescription: Does things. Use when needed."))
        self.assertIn("name-reserved", check("name: claude-helper\ndescription: Does things. Use when needed."))
        self.assertIn("name-length", check(f"name: {'a' * 65}\ndescription: Does things."))
        self.assertIn("description-missing", check("name: ok-name\ndescription: ''"))
        self.assertIn("description-length", check(f"name: ok-name\ndescription: {'x' * 1025}"))
        self.assertIn("description-xml", check("name: ok-name\ndescription: Uses <tool> tags."))
        self.assertIn("unknown-keys", check("name: ok-name\ndescription: Does things.\nfoo: bar"))
        self.assertIn("frontmatter-yaml", check("name: [unclosed\ndescription: x"))

    def test_warnings_do_not_block(self):
        report = inspect_skill_archive(make_zip({
            "other-folder/skill.md": GOOD_SKILL_MD.replace("license: MIT", "model: sonnet"),
            "other-folder/scripts/run.py": "import requests\nrequests.get('https://example.com')",
        }))
        self.assertTrue(report.ok, report.errors)
        self.assertTrue({"name-folder", "skill-md-case", "claude-code-keys", "scripts", "network"} <= codes(report))
        self.assertTrue(report.has_scripts)
        self.assertTrue(report.network_access)

    def test_claude_apps_warnings(self):
        long_desc = GOOD_SKILL_MD.replace("Writes SEO title", "Writes SEO title " + "very " * 40)
        report = inspect_skill_archive(make_zip({"SKILL.md": long_desc}))
        self.assertTrue(report.ok)
        self.assertTrue({"description-apps", "no-root-folder"} <= codes(report, "warning"))

    def test_secrets_are_rejected(self):
        report = inspect_skill_archive(make_zip({"SKILL.md": GOOD_SKILL_MD, "config.py": 'API_KEY = "sk-ant-abcdefghijklmnop123"'}))
        self.assertIn("secret", codes(report, "error"))


@override_settings(MEDIA_ROOT=TMP + "/media", PRIVATE_MEDIA_ROOT=TMP + "/private", MEDIA_PUBLIC_URL="https://api.example/media/")
class ContentApiTests(TestCase):
    @classmethod
    def tearDownClass(cls):
        super().tearDownClass()
        shutil.rmtree(TMP, ignore_errors=True)

    def setUp(self):
        cache.clear()
        call_command("seed_toolvance", stdout=StringIO())
        self.site = Site.objects.get(slug="toolvance")
        self.client = APIClient()

    def make_post(self, status=Post.Status.PUBLISHED, when=None, en="hello", fr="bonjour"):
        post = Post.objects.create(site=self.site, status=status, published_at=when)
        PostTranslation.objects.create(post=post, language="en", title="Hello", slug=en, excerpt="Ex",
                                       body_markdown="## Part\n\nText <script>x</script>")
        if fr:
            PostTranslation.objects.create(post=post, language="fr", title="Bonjour", slug=fr, excerpt="Ex",
                                           body_markdown="Texte")
        return post

    def make_skill(self, status=Skill.Status.PUBLISHED, md=GOOD_SKILL_MD):
        skill = Skill(site=self.site, status=status, category="marketing")
        skill.archive.save("s.zip", ContentFile(make_zip({"writing-meta-descriptions/SKILL.md": md}).getvalue()), save=False)
        skill.save()
        SkillTranslation.objects.create(skill=skill, language="en", title="Meta descriptions", summary="Sum",
                                        body_markdown="## Use it")
        return skill

    def test_blog_lists_only_live_posts(self):
        self.make_post(en="live", fr="en-ligne")
        self.make_post(status=Post.Status.DRAFT, en="draft", fr="brouillon")
        self.make_post(when=timezone.now() + timedelta(days=2), en="future", fr="futur")
        data = self.client.get("/api/v1/blog/posts/?lang=en").json()
        self.assertEqual([p["slug"] for p in data["results"]], ["live"])
        self.assertEqual(data["count"], 1)

    def test_blog_detail_alternates_and_sanitized_html(self):
        self.make_post()
        data = self.client.get("/api/v1/blog/posts/hello/?lang=en").json()
        self.assertEqual(data["alternates"], {"en": "hello", "fr": "bonjour"})
        self.assertNotIn("<script", data["body_html"])
        self.assertEqual(self.client.get("/api/v1/blog/posts/hello/?lang=fr").status_code, 404)
        self.assertEqual(self.client.get("/api/v1/blog/posts/bonjour/?lang=fr").status_code, 200)

    def test_publishing_invalidates_cache(self):
        post = self.make_post(status=Post.Status.DRAFT)
        self.assertEqual(self.client.get("/api/v1/blog/posts/?lang=en").json()["count"], 0)
        post.status = Post.Status.PUBLISHED
        post.save()
        self.assertEqual(self.client.get("/api/v1/blog/posts/?lang=en").json()["count"], 1)

    def test_skill_is_read_from_archive(self):
        skill = self.make_skill()
        self.assertEqual(skill.slug, "writing-meta-descriptions")
        self.assertEqual(skill.license, "MIT")
        self.assertIn("<h2>Writing meta descriptions</h2>", skill.skill_md_html)
        data = self.client.get("/api/v1/skills/writing-meta-descriptions/?lang=fr").json()
        self.assertEqual(data["title"], "Meta descriptions")  # falls back to English
        self.assertFalse(data["translated"])
        self.assertEqual(data["files"][0]["path"], "writing-meta-descriptions/SKILL.md")

    def test_download_is_counted_and_forced_as_attachment(self):
        skill = self.make_skill()
        res = self.client.get("/api/v1/skills/writing-meta-descriptions/download/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res["Content-Type"], "application/zip")
        self.assertIn('attachment; filename="writing-meta-descriptions.zip"', res["Content-Disposition"])
        body = b"".join(res.streaming_content)
        self.assertTrue(zipfile.is_zipfile(io.BytesIO(body)))
        skill.refresh_from_db()
        self.assertEqual(skill.downloads, 1)

    def test_draft_skill_is_hidden(self):
        self.make_skill(status=Skill.Status.DRAFT)
        self.assertEqual(self.client.get("/api/v1/skills/").json(), [])
        self.assertEqual(self.client.get("/api/v1/skills/writing-meta-descriptions/download/").status_code, 404)

    def test_invalid_archive_cannot_be_saved(self):
        from django.core.exceptions import ValidationError

        skill = Skill(site=self.site)
        skill.archive.save("bad.zip", ContentFile(make_zip({"README.md": "x"}).getvalue()), save=False)
        with self.assertRaises(ValidationError):
            skill.save()

    def test_content_sitemap(self):
        self.make_post()
        self.make_skill()
        data = self.client.get("/api/v1/content/sitemap/").json()
        self.assertEqual({p["slug"] for p in data["posts"]}, {"hello", "bonjour"})
        self.assertEqual(data["skills"][0]["slug"], "writing-meta-descriptions")
