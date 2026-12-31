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
                self.assertEqual(html.count('class="demo-link"'), len(build.demo_projects))
                for slug, name, *_ in build.projects:
                    if slug not in build.demo_projects:
                        continue
                    demo = html.split(f'class="demo-link" href="{build.demo_href(slug,key)}"', 1)[1].split("</a>", 1)[0]
                    self.assertIn(f'<span class="sr-only">: {name}</span>', demo)

class FallbackControlsRegression(unittest.TestCase):
    def test_search_index_is_bilingual(self):
        import re
        from html import unescape
        for key in ("pt", "en"):
            html = build.render(key)
            attrs = re.findall(r'data-search="([^"]+)"', html)
            search_text = next(unescape(x) for x in attrs if "SupportOps AI" in x)
            self.assertIn("Triagem de chamados", search_text)
            self.assertIn("Ticket triage", search_text)

    def test_money_inputs_allow_centavos_and_counts_are_integer(self):
        import re
        for key in ("pt", "en"):
            html = build.render(key)
            for name, step in (("spend", "0.01"), ("revenue", "0.01"), ("clicks", "1"), ("sales", "1")):
                tag = re.search(r'<input[^>]+id="'+name+r'"[^>]+>', html).group(0)
                self.assertIn(f'step="{step}"', tag)
                self.assertIn('disabled', tag)

    def test_inert_controls_stay_hidden_without_javascript(self):
        for key in ("pt", "en"):
            html = build.render(key)
            self.assertIn('id="project-controls" hidden', html)
            self.assertIn('id="lab-unavailable"', html)
            self.assertRegex(html,r'id="theme"[^>]+hidden')


if __name__ == "__main__":
    unittest.main()
