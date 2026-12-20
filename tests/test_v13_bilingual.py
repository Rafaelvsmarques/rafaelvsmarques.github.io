"""Regression checks for bilingual static fallback (no external services)."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import build


class StaticFallbackRegression(unittest.TestCase):
    def test_generated_pages_match_source(self):
        for key, filename in (("pt", "index.html"), ("en", "en.html")):
            with self.subTest(language=key):
                self.assertEqual((ROOT / filename).read_text(encoding="utf-8"),
                                 build.render(key))

    def test_skill_navigation(self):
        for key, label in (("pt", "Competências"), ("en", "Skills")):
            with self.subTest(language=key):
                html = build.render(key)
                self.assertIn(f'<a href="#competencias">{label}</a>', html)
                self.assertIn('id="competencias"', html)

    def test_english_stack_preserves_iam_and_translates_ai(self):
        html = build.render("en")
        self.assertIn('JavaScript · IAM</div>', html)
        self.assertNotIn('JavaScript · AIM', html)
        self.assertIn('JavaScript · AI</div>', html)
        self.assertIn('JavaScript · JSON · AI</div>', html)

    def test_all_demo_links_identify_project(self):
        for key in ("pt", "en"):
            with self.subTest(language=key):
                html = build.render(key)
                self.assertEqual(html.count('class="project"'), len(build.projects))
                self.assertEqual(html.count('class="demo-link"'), len(build.interactive))
                for slug, name, *_ in build.projects:
                    if slug not in build.interactive:
                        continue
                    demo = html.split(f'class="demo-link" href="labs/{slug}/"', 1)[1].split("</a>", 1)[0]
                    self.assertIn(f'<span class="sr-only">: {name}</span>', demo)


if __name__ == "__main__":
    unittest.main()
