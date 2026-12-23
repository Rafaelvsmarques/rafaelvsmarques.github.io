"""Verify all independent views are generated, linkable and complete."""
import json
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import unittest
import build
from explore_pages import ROUTES, render_explore

ROOT=Path(__file__).resolve().parents[1]
class Parser(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]; self.cards=0; self.active=[]
    def handle_starttag(self, tag, attrs):
        data=dict(attrs)
        if tag=="a" and data.get("aria-current")=="page": self.active.append(data.get("href"))
        if tag=="article" and "explore-card" in data.get("class","").split(): self.cards+=1
        for k in ("href","src"):
            if k in data: self.refs.append(data[k])

class ExploreTests(unittest.TestCase):
    def test_views(self):
        catalog=json.loads((ROOT/"frontend/src/catalog.json").read_text())
        for lang,routes in ROUTES.items():
            for tab in ("projects","labs","skills"):
                with self.subTest(lang=lang,tab=tab):
                    name=routes[tab]; source=(ROOT/name).read_text()
                    self.assertEqual(source, render_explore(lang,tab,catalog,build.COPY[lang]))
                    parser=Parser();parser.feed(source)
                    self.assertEqual(parser.active,[name])
                    self.assertIn("assets/favicon.png",parser.refs)
                    for ref in parser.refs:
                        u=urlparse(ref)
                        if not u.scheme and u.path: self.assertTrue((ROOT/u.path).exists(),ref)
                    if tab=="projects": self.assertEqual(parser.cards,len(catalog["projects"]))
                    if tab=="labs": self.assertEqual(parser.cards,sum(bool(p["demo"]) for p in catalog["projects"]))
                    self.assertIn(f'href="{name}"',(ROOT/routes["home"]).read_text())
