import json
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from zh_page import render_zh

ROOT = Path(__file__).resolve().parents[1]

def read(name):
    return (ROOT/name).read_text(encoding="utf-8")

class Parser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids = [], []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src"):
            if key in attrs:
                self.refs.append(attrs[key])
        if "id" in attrs:
            self.ids.append(attrs["id"])

class TestChinese(unittest.TestCase):
    def test_generated_catalog(self):
        catalog = json.loads(read("frontend/src/catalog.json"))
        html = read("zh.html")
        self.assertEqual(render_zh(catalog), html)
        self.assertEqual(html.count("<article "), len(catalog["projects"]))
        self.assertEqual(html.count("<article "), 46)
        self.assertIn('<html lang="zh-Hans">', html)
        self.assertNotIn("@@", html)
        self.assertNotIn("unlisted-example", html)
        self.assertNotIn("gmail.com", html)

    def test_language_and_links(self):
        parser = Parser()
        parser.feed(read("zh.html"))
        self.assertEqual(len(parser.ids), len(set(parser.ids)))
        for page in ("index.html", "en.html"):
            self.assertIn(page, parser.refs)
            self.assertIn('href="zh.html"', read(page))
            self.assertIn('hreflang="zh-Hans"', read(page))
        self.assertIn('href="zh.html"', read("frontend/src/main.tsx"))
        expected = {p["demo"]+"?lang=zh-Hans" for p in json.loads(read("frontend/src/catalog.json"))["projects"] if p["slug"] in {"rotaponte-mobility","circularlink","pontecomex","computebridge","trustbridge"}}
        self.assertEqual(len(expected), 5)
        self.assertCountEqual([r for r in parser.refs if "lang=zh-Hans" in r], expected)
        for ref in parser.refs:
            u=urlsplit(ref)
            if u.scheme:
                self.assertEqual(u.scheme, "https")
            elif u.path:
                path = u.path + ("index.html" if u.path.endswith("/") else "")
                self.assertTrue((ROOT/path).exists(), ref)
            elif u.fragment:
                self.assertIn(u.fragment, parser.ids)

    def test_no_untranslated_or_private_item(self):
        catalog = json.loads(read("frontend/src/catalog.json"))
        with self.assertRaises(ValueError):
            render_zh(dict(catalog, projects=catalog["projects"][:-1]))
        catalog["projects"][0]["source"]="https://github.com/Rafaelvsmarques/unlisted-example"
        with self.assertRaises(ValueError):
            render_zh(catalog)
