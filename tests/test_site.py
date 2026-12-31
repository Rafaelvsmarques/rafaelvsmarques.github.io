import unittest
import json
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import sys
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
import build
class Parser(HTMLParser):
    def __init__(self):super().__init__();self.ids=[];self.refs=[];self.projects=0;self.lang=None;self.images=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if a.get("id"):self.ids.append(a["id"])
        if tag=="html":self.lang=a.get("lang")
        if tag=="article" and a.get("class")=="project":self.projects+=1
        if tag=="img":self.images.append(a)
        for k in ("href","src"):
            if k in a:self.refs.append(a[k])
class SiteTests(unittest.TestCase):
    def test_catalog(self):self.assertEqual(len(build.projects),46);self.assertEqual(len({p[0] for p in build.projects}),46)
    def test_html_and_internal_links(self):
        for name,lang in (("index.html","pt-BR"),("en.html","en")):
            with self.subTest(name=name):
                parser=Parser();parser.feed((ROOT/name).read_text())
                self.assertEqual(parser.lang,lang);self.assertEqual(parser.projects,46)
                self.assertEqual(len(parser.ids),len(set(parser.ids)))
                self.assertTrue(all(i.get("alt") for i in parser.images))
                for ref in parser.refs:
                    u=urlparse(ref)
                    if u.scheme:continue
                    if u.path:self.assertTrue((ROOT/u.path).exists(),ref)
                    elif u.fragment:self.assertIn(u.fragment,parser.ids)
    def test_five_multilingual_demos(self):
        expected={'rotaponte-mobility','circularlink','pontecomex','computebridge','trustbridge'}
        self.assertEqual(expected,build.product_slugs)
        self.assertEqual(len(build.demo_projects),20)
        for slug in expected:
            self.assertTrue((ROOT/'demos'/slug/'index.html').is_file())
            for key,locale in [('en','en'),('pt','pt-BR')]:
                markup=build.render(key)
                self.assertEqual(markup.count(f'href="demos/{slug}/?lang={locale}"'),1)
                self.assertIn(f'href="https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/tree/main/demos/{slug}"',markup)
    def test_featured_projects(self):
        self.assertEqual(build.featured, {'web-development-labs', 'infrawatch', 'CRUDemPHPeMysql', 'trilha-mg', 'Javascrpit', 'evidence-ledger'})
        for key in ("pt","en"):
            self.assertEqual(build.render(key).count('class="featured"'),6)
    def test_generated_html(self):
        self.assertEqual((ROOT/"index.html").read_text(),build.render("pt"))
        self.assertEqual((ROOT/"en.html").read_text(),build.render("en"))
    def test_forensic_routes(self):
        from forensic_pages import render_forensics
        for key,name,lang,home,other in (("pt","forense.html","pt-BR","index.html","forensics.html"),
                                         ("en","forensics.html","en","en.html","forense.html")):
            with self.subTest(name=name):
                source=(ROOT/name).read_text()
                self.assertEqual(source,render_forensics(key))
                parser=Parser();parser.feed(source)
                self.assertEqual(parser.lang,lang)
                self.assertEqual(len(parser.ids),len(set(parser.ids)))
                self.assertIn(f'href="{name}" aria-current="page"',source)
                self.assertIn(other,parser.refs)
                self.assertIn(f'{home}#projetos',parser.refs)
                self.assertIn('assets/rafael-forense.png',parser.refs)
                self.assertNotIn('assets/rafael.webp',parser.refs)
                self.assertIn('Curso Beta',source)
                self.assertIn('assets/Curriculo_Publico_Rafael_Marques.pdf',parser.refs)
                self.assertIn('https://github.com/Rafaelvsmarques/evidence-ledger',parser.refs)
                self.assertIn(f'data-route="forensics" href="{name}"',(ROOT/home).read_text())
                for ref in parser.refs:
                    u=urlparse(ref)
                    if u.scheme:continue
                    target=ROOT/u.path if u.path else ROOT/name
                    self.assertTrue(target.exists(),ref)
                    if u.fragment:
                        target_parser=Parser()
                        target_parser.feed(target.read_text())
                        self.assertIn(u.fragment,target_parser.ids,ref)
    def test_asset_versions_ignore_crlf_but_track_content(self):
        from asset_versions import asset_version
        from unittest.mock import Mock
        a,b = Mock(),Mock()
        a.read_bytes.return_value=b'a\nb\n'
        b.read_bytes.return_value=b'a\r\nb\r\n'
        self.assertEqual(asset_version(a),asset_version(b))
        b.read_bytes.return_value=b'a\r\nc\r\n'
        self.assertNotEqual(asset_version(a),asset_version(b))
    def test_cache_version(self):
        for name in ("index.html", "en.html"):
            self.assertIn("app.js?v=" + build.app_version(), (ROOT / name).read_text())

    def test_react_catalog_parity(self):
        catalog=json.loads((ROOT/"frontend/src/catalog.json").read_text())
        self.assertEqual([p["slug"] for p in catalog["projects"]],[p[0] for p in build.projects])
        self.assertEqual({p["slug"] for p in catalog["projects"] if p["demo"]},build.demo_projects)
        self.assertEqual(catalog["courses"],[list(c) for c in build.courses])
        self.assertTrue((ROOT/"frontend-dist/portfolio.js").stat().st_size>0)
        self.assertTrue((ROOT/"frontend-dist/portfolio.css").stat().st_size>0)
        for name in ("index.html","en.html"):
            h=(ROOT/name).read_text()
            self.assertIn('id="react-root" hidden',h)
            self.assertIn('id="legacy-shell"',h)
            self.assertIn(build.enhancement_tags(),h)
    def test_independent_project_demo(self):
        catalog=json.loads((ROOT/"frontend/src/catalog.json").read_text())
        project=next(p for p in catalog["projects"] if p["slug"]=="trilha-mg")
        self.assertEqual(project["source"],"https://github.com/Rafaelvsmarques/trilha-mg")
        self.assertEqual(project["demo"],"labs/trilha-mg/")
        self.assertTrue((ROOT/project["demo"]/"index.html").exists())
        for key in ("pt","en"):
            self.assertIn('class="demo-link" href="labs/trilha-mg/"',build.render(key))
    def test_trilha_mg_two_way_navigation(self):
        from html.parser import HTMLParser
        class Links(HTMLParser):
            def __init__(self):
                super().__init__()
                self.urls = []
            def handle_starttag(self, tag, attrs):
                if tag == "a":
                    self.urls.append(dict(attrs).get("href"))
        base = ROOT/"labs/trilha-mg"
        for source, dest in (("index.html","enterprise.html"),("enterprise.html","index.html")):
            parsed = Links()
            parsed.feed((base/source).read_text(encoding="utf-8"))
            self.assertEqual(parsed.urls.count(dest), 1)
            self.assertTrue((base/dest).is_file())
        self.assertEqual(sum(p[0] == "trilha-mg" for p in build.projects),1)

    def test_farol_chinese_summary(self):
        for locale in ("pt","en"):
            info=build.farol_info(locale)
            self.assertEqual(info.count('lang="zh-Hans" class="farol-zh"'),1)
            self.assertIn("3 倍",info)
            self.assertIn("5%",info)
            self.assertIn("未经联合国认证",info)
            self.assertEqual(info.count("brasil.un.org/"),3)
            self.assertEqual(info.count("hotmart.com/"),1)
            self.assertEqual(build.render(locale).count(info),2)

    def test_course_list(self):
        self.assertEqual(len(build.courses),37)
        self.assertEqual(len({p[0] for p in build.courses}),37)
    def test_labs(self):
        for slug in build.interactive:
            base=ROOT/"labs"/slug
            self.assertTrue((base/"model.mjs").exists())
            self.assertTrue((base/"model.test.mjs").exists())
            self.assertTrue((base/"README.md").exists())
            parser=Parser();parser.feed((base/"index.html").read_text())
            self.assertEqual(len(parser.ids),len(set(parser.ids)))
            for ref in parser.refs:
                u=urlparse(ref)
                if not u.scheme and u.path:self.assertTrue((base/u.path).exists(), (slug,ref))
    def test_historical_demos(self):
        for slug in ("trilha-web", "interface-acessivel", "service-desk"):
            base = ROOT / "historico" / slug
            parser = Parser()
            parser.feed((base / "index.html").read_text())
            self.assertEqual(len(parser.ids), len(set(parser.ids)))
            for ref in parser.refs:
                url = urlparse(ref)
                if not url.scheme and url.path:
                    self.assertTrue((base / url.path).exists(), ref)

    def test_public_asset_list(self):
        self.assertEqual({p.name for p in (ROOT/"assets").iterdir()},{"logo.webp","rafael.webp","farol.webp","Curriculo_Publico_Rafael_Marques.pdf","portfolio-cover.webp","rafael-forense.png"})
    def test_visual_cover_metadata(self):
        cover=ROOT/"assets"/"portfolio-cover.webp"
        self.assertLess(cover.stat().st_size, 200000)
        self.assertEqual(cover.read_bytes()[:4], b"RIFF")
        for name in ("index.html", "en.html"):
            self.assertIn('property="og:image" content="https://rafaelvsmarques.github.io/assets/portfolio-cover.webp"', (ROOT/name).read_text())
if __name__=="__main__":unittest.main()
