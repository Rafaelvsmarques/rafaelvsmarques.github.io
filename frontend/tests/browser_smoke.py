import os
import json
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[2]
catalog = json.loads((ROOT / "frontend/src/catalog.json").read_text())
projects = catalog["projects"]
demos = [project for project in projects if project["demo"]]
handler=partial(SimpleHTTPRequestHandler,directory=str(ROOT))
srv=ThreadingHTTPServer(("127.0.0.1",0),handler)
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{srv.server_port}/"
with sync_playwright() as p:
    # Use o Chromium instalado pelo Playwright no CI; permita um binário local opcional.
    binary = os.environ.get("CHROMIUM_EXECUTABLE")
    browser = p.chromium.launch(headless=True, **({"executable_path": binary} if binary else {}))
    page=browser.new_page(viewport={"width":1440,"height":1000},device_scale_factor=1)
    errors=[]
    page.on("pageerror",lambda err:errors.append(str(err)))
    page.goto(url)
    page.get_by_role("heading",name="Olá, eu sou Rafael. TI, IA e automação.").wait_for()
    def assert_project_accessibility(page, en=False):
        code = "Code & docs" if en else "Código e documentação"
        demo = "Open demo" if en else "Abrir demo"
        for card in page.locator(".project-card").all():
            name = card.get_by_role("heading").inner_text()
            assert card.get_by_role("link", name=f"{code}: {name}", exact=True).count() == 1, name
            demo_link = card.locator(".card-actions a").nth(1)
            if demo_link.count():
                assert card.get_by_role("link", name=f"{demo}: {name}", exact=True).count() == 1, name
        assert page.locator("#avaliacao-ia .eval-panes p[lang=en]").count() == 2
        assert page.locator("#avaliacao-ia pre[lang=en]").count() == 1
    assert_project_accessibility(page)
    def check_search_feedback(locale):
        search = page.locator("#react-root #search")
        status = page.locator("#react-root .search-feedback[role=status]")
        assert status.get_attribute("aria-atomic") == "true"
        assert status.get_attribute("translate") == "no"
        assert status.get_attribute("lang") == locale
        search.fill("   ")
        assert page.locator("#project-results .project-card").count() == 9
        expect(status).to_contain_text("9")
        expect(status).to_contain_text(str(len(projects)))
        for term, names in (("Ponte", ("RotaPonte Mobility","PonteComex")), ("Bridge", ("ComputeBridge","TrustBridge"))):
            search.fill(term)
            expect(page.locator("#project-results .project-card")).to_have_count(2)
            for name in names:
                expect(status).to_contain_text(name)
            expect(status).to_have_text(page.locator("#react-root .results[aria-hidden=true]").inner_text())
            expect(search).to_be_focused()
        search.fill("Ponte")
        search.fill("Bridge")
        search.fill("zz-no-public-result")
        expect(status).to_have_text("0 projetos encontrados" if locale=="pt-BR" else "0 projects found")
        expect(page.locator("#project-results .project-card")).to_have_count(0)
        for entry in projects:
            if (entry.get("demo") or "").startswith("demos/"):
                search.fill(entry["name"])
                assert page.locator("#project-results .project-card").count() == 1
                expect(status).to_contain_text(entry["name"])
                assert page.locator("#search:focus").count() == 1
        search.fill("")
    check_search_feedback("pt-BR")
    page.locator("#react-root .farol-info a").first.wait_for(state="visible")
    assert "hotmart.com/en/club/" in page.locator("#react-root .farol-info a").first.get_attribute("href")
    assert page.locator("#react-root .farol-info").count()==1
    zh = page.locator('#react-root details.farol-zh[lang="zh-Hans"]')
    assert zh.count()==1
    zh.locator("summary").press("Enter")
    assert zh.get_attribute("open") is not None
    assert zh.locator("p").first.is_visible()
    assert "未经联合国认证" in zh.inner_text()
    zh.locator("summary").press("Space")
    assert zh.get_attribute("open") is None
    page.locator(".courses-details summary").click()
    assert page.locator(".courses-details li").count() == len(catalog["courses"]) == 37
    assert page.get_by_text("Processamento de Linguagem Natural", exact=True).is_visible()
    page.locator(".courses-details summary").click()
    assert page.get_by_text("Sou formado em Análise e Desenvolvimento de Sistemas, com estudos de pós-graduação em Gestão e Governança de TI.", exact=False).is_visible()
    page.wait_for_function("() => { const image = document.querySelector('img[alt=\"Rafael Marques\"]'); return image && image.complete && image.naturalWidth > 0; }")
    assert page.locator(".project-grid .project-card").count()==9
    control = page.get_by_role('button',name='Mostrar todos os projetos',exact=True)
    control.focus()
    control.press('Enter')
    first_new = page.locator('#first-new-project:focus')
    first_new.wait_for(state='visible')
    assert first_new.inner_text().strip()==projects[9]['name']
    page.keyboard.press('Tab')
    assert page.locator('#project-results a:focus').get_attribute('href')==projects[9]['source']
    toggle=page.locator('#project-results ~ button.show-more')
    assert toggle.get_attribute('aria-expanded')=='true'
    toggle.press('Space')
    assert toggle.get_attribute('aria-expanded')=='false'
    assert page.locator('button.show-more:focus').count()==1
    assert page.locator('#project-results .project-card').count()==9
    toggle.press('Enter')
    assert page.locator(".project-grid .project-card").count()==len(projects)
    assert_project_accessibility(page)
    page.locator("#search").fill("SupportOps")
    assert page.locator(".project-grid .project-card").count()==1
    page.get_by_role("button",name="Segurança e forense").click()
    assert page.get_by_text("Não encontrei projetos com esses filtros.").is_visible()
    page.get_by_role("button",name="Limpar filtros").click()
    assert page.locator("#search").input_value()==""
    assert page.locator(".project-grid .project-card").count()==9
    assert page.locator('.featured-grid a[href="https://github.com/Rafaelvsmarques/trilha-mg"]').count()==1
    assert page.locator(".featured-grid .project-card").count()==6
    for repo in ['trilha-mg', 'web-development-labs', 'evidence-ledger', 'infrawatch', 'Javascrpit', 'CRUDemPHPeMysql']:
        assert page.locator(f'.featured-grid a[href="https://github.com/Rafaelvsmarques/{repo}"]').count()==1
    page.get_by_role("button",name="Todos",exact=True).click()
    page.locator("#search").fill("")
    page.get_by_role("combobox", name="Impacto", exact=True).select_option("critical")
    assert page.get_by_text("Encaminhar para revisão humana").is_visible()
    page.get_by_role("button",name="Alternar tema").click()
    assert page.locator("html").get_attribute("data-theme")=="dark"
    page.get_by_role("button",name="Alternar tema").click()
    assert page.locator(".skill-tile").count()==6
    assert page.get_by_text("Passou no caso",exact=True).is_visible()
    page.get_by_role("combobox", name="Resposta simulada").select_option("hallucinated")
    assert page.get_by_text("Revisão necessária",exact=True).is_visible()
    page.get_by_role("combobox", name="Resposta simulada").select_option("invalid")
    assert page.get_by_text("Formato rejeitado",exact=True).is_visible()
    page.get_by_role("combobox", name="Resposta simulada").select_option("grounded")
    page.get_by_role("combobox", name="Caso sintético").select_option("2")
    assert page.get_by_text("Abstenção correta",exact=True).is_visible()
    # A calculadora FAROL não pode transformar valor inválido em resultado numérico.
    clicks = page.get_by_role("spinbutton", name="Cliques", exact=True)
    conversions = page.get_by_role("spinbutton", name="Conversões", exact=True)
    spend = page.get_by_role("spinbutton", name="Investimento", exact=True)
    roas, rate = page.locator(".metric-results output").all()
    clicks.fill("15.5")
    assert rate.inner_text() == "—"
    clicks.fill("200")
    conversions.fill("")
    assert conversions.input_value() == "" and rate.inner_text() == "—"
    conversions.fill("-1")
    assert rate.inner_text() == "—"
    conversions.fill("0")
    assert rate.inner_text() == "0.0%"
    spend.fill("100.50")
    assert spend.evaluate("(element) => element.validity.valid")
    assert roas.inner_text() == "3.48×"
    spend.fill("")
    assert spend.input_value() == "" and roas.inner_text() == "—"
    page.evaluate("window.scrollTo(0,0)")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.locator("a.language").click()
    page.get_by_role("heading",name="Hi, I’m Rafael. IT, AI and automation.").wait_for()
    assert page.locator("html").get_attribute("lang")=="en"
    page.locator("#react-root #search").wait_for(state="visible")
    check_search_feedback("en")
    control = page.get_by_role('button',name='Show all projects',exact=True)
    control.focus()
    control.press('Enter')
    first_new = page.locator('#first-new-project:focus')
    first_new.wait_for(state='visible')
    assert first_new.inner_text().strip()==projects[9]['name']
    page.keyboard.press('Tab')
    assert page.locator('#project-results a:focus').get_attribute('href')==projects[9]['source']
    toggle=page.locator('#project-results ~ button.show-more')
    assert toggle.get_attribute('aria-expanded')=='true'
    toggle.press('Space')
    assert toggle.get_attribute('aria-expanded')=='false'
    assert page.locator('button.show-more:focus').count()==1
    assert page.locator('#project-results .project-card').count()==9
    toggle.press('Enter')
    assert_project_accessibility(page, en=True)
    page.locator(".courses-details summary").click()
    assert page.locator(".courses-details li").count() == len(catalog["courses"]) == 37
    assert page.get_by_text("Natural language processing", exact=True).is_visible()
    page.locator(".courses-details summary").click()
    assert page.get_by_text("I hold a degree in Systems Analysis and Development and pursue postgraduate studies in IT Management and Governance.", exact=False).is_visible()
    print("Accessibility: project-specific accessible link names and English fixture language in both locales passed.")
    assert not errors,errors
    print("Desktop: search, expand, category, empty state, triage, theme, English, image, no page error, no overflow passed.")
    mobile=browser.new_page(viewport={"width":390,"height":844},device_scale_factor=1,is_mobile=True,has_touch=True)
    mobile.goto(url)
    mobile.get_by_role("heading",name="Olá, eu sou Rafael. TI, IA e automação.").wait_for()
    assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth")
    mobile.get_by_role("button",name="IA e automação").click()
    assert mobile.locator(".project-grid .project-card").count()==sum(p["category"] == "ai" for p in projects)
    assert mobile.locator(".project-grid").get_by_role("heading",name="Agent Guardrails").count()==1
    assert mobile.locator(".featured-grid").get_by_role("heading",name="Trilha MG").count()==1
    print("Mobile: viewport 390x844, no overflow, AI category passed.")
    assert page.locator("#legacy-shell").count()==0
    assert page.locator("#labs .lab-links a").count()==len(demos)
    fallback=browser.new_page(java_script_enabled=False)
    fallback.goto(url)
    assert fallback.locator("#legacy-shell .project").count()==len(projects)
    assert fallback.locator('a[href^="historico/"]').count()==3
    assert fallback.locator("#project-controls").is_hidden()
    assert fallback.locator("#spend").is_disabled()
    assert fallback.locator("#lab-unavailable").is_visible()
    # Simula somente a indisponibilidade do bundle React, mantendo o fallback funcional.
    static = browser.new_page()
    static.route("**/frontend-dist/portfolio.js*", lambda route: route.abort())
    static.goto(url)
    static.locator("#project-controls").wait_for(state="visible")
    # V15.1: the static fallback must also participate in the saved theme.
    static_theme = static.locator("#theme")
    static_hero = static.locator("#legacy-shell .hero")
    static_light = static_hero.evaluate("(e) => [getComputedStyle(e).backgroundImage,getComputedStyle(e.querySelector('h1')).color,getComputedStyle(e.querySelector('.primary')).backgroundColor]")
    static_theme.click()
    static.wait_for_function("document.documentElement.dataset.theme === 'dark'")
    # The fallback CTA has a real 180 ms color transition. Require its final dark color.
    static.wait_for_function("""() => getComputedStyle(document.querySelector('#legacy-shell .hero .primary')).backgroundColor === 'rgb(164, 234, 219)'""")
    static_dark = static_hero.evaluate("(e) => [getComputedStyle(e).backgroundImage,getComputedStyle(e.querySelector('h1')).color,getComputedStyle(e.querySelector('.primary')).backgroundColor]")
    assert all(a != b for a,b in zip(static_light,static_dark)), (static_light,static_dark)
    static_theme.click()
    static.wait_for_function("document.documentElement.dataset.theme === 'light'")
    static.locator("#search").fill("Ticket triage")
    assert static.get_by_role("heading", name="SupportOps AI", exact=True).is_visible()
    static.locator("#spend").fill("100.50")
    assert static.locator("#roas").inner_text() == "3.48×"
    static.locator("#clicks").fill("15.5")
    assert static.locator("#rate").inner_text() == "Não calculável"
    assert static.locator("#lab-unavailable").is_hidden()
    print(f"Static fallback: {len(projects)} projects, bilingual search and validated inputs; inert controls hidden without JS.")

    # Abra cada demo do catálogo e confira se os recursos carregam, sem dados reais.
    lab = browser.new_page()
    for project in demos:
        lab_errors = []
        def on_error(error):
            lab_errors.append(str(error))
        lab.on("pageerror", on_error)
        if project["demo"].startswith("demos/"):
            for home,lang in [("index.html","pt-BR"),("en.html","en")]:
                lab.goto(url+home)
                href=project["demo"]+"?lang="+lang
                lab.locator(f'#react-root #labs a[href="{href}"]').wait_for(state="visible")
                lab.locator('#react-root #search').fill(project["slug"])
                lab.locator(f'#react-root .card-actions a[href="{href}"]').first.click()
                lab.wait_for_url(url+href)
                lab.locator(f'html[lang="{lang}"] #workflow button[type="submit"]:enabled').wait_for()
                assert lab.locator('#language').input_value()==lang
                assert lab.locator('#name').inner_text()==project["name"]
                assert lab.locator('#workflow button[type="submit"]').count()==1
            assert not lab_errors,(project["slug"],lab_errors)
            lab.remove_listener("pageerror", on_error)
            continue
        response = lab.goto(url + project["demo"])
        assert response and response.ok, project["slug"]
        if project["slug"] == "trilha-mg":
            # Independent governance dashboard has its own heading and role-specific forms.
            assert lab.get_by_role("heading", name="Central de governança de IA", exact=True).is_visible()
            lab.locator("#query button[type=submit]").click()
            lab.locator("#history h4").first.wait_for(state="visible")
            assert "Escolha um exemplo" not in lab.locator("#result").inner_text()
            enter = lab.get_by_role("link", name="Explorar a versão corporativa da Trilha MG",exact=True)
            enter.focus()
            enter.press("Enter")
            lab.get_by_role("heading", name="Interoperabilidade e governança de IA", exact=True).wait_for(state="visible")
            assert lab.url.endswith("/labs/trilha-mg/enterprise.html")
            lab.get_by_role("link",name="Demonstração original",exact=True).press("Enter")
            lab.get_by_role("heading", name="Central de governança de IA", exact=True).wait_for(state="visible")
            assert lab.url.endswith("/labs/trilha-mg/index.html")
        else:
            assert lab.get_by_role("heading", name=project["name"], exact=True).is_visible(), project["slug"]
            assert lab.locator("form button[type=submit]").count() == 1, project["slug"]
        assert not lab_errors, (project["slug"], lab_errors)
        lab.remove_listener("pageerror", on_error)
    print(f"{len(demos)} web labs loaded successfully.")
    # V14.1: both themes, both languages, seven viewport widths, palette and keyboard.
    def assert_palette(visual):
        result=visual.evaluate("""() => {
          const css=getComputedStyle(document.documentElement);
          const read=name=>css.getPropertyValue('--'+name).trim();
          const lum=value=>{
            let hex=value.replace('#','');
            if(hex.length===3) hex=hex.split('').map(x=>x+x).join('');
            if(!/^[0-9a-f]{6}$/i.test(hex)) throw Error(value);
            const channels=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)/255)
                .map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
            return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;
          };
          const pairs=[['ink','bg',4.5],['muted','bg',4.5],['muted','page-glow',4.5],
            ['muted','surface',4.5],['muted','soft',4.5],['accent','bg',4.5],
            ['accent','surface',4.5],['accent','accent-bg',4.5],['white','accent',4.5],
            ['control-line','surface',3],['control-line','bg',3],['focus','bg',3],
            ['hero-ink','hero-worst',4.5],['hero-sub','hero-worst',4.5],['hero-accent','hero-worst',4.5],
            ['hero-status','hero-worst',4.5],['hero-primary-ink','hero-primary',4.5],
            ['hero-secondary-ink','hero-secondary',4.5],['hero-focus','hero-worst',3]];
          for(const tone of ['ai','dev','data','infra','sec','edu'])
            pairs.push(['tone-'+tone+'-ink','tone-'+tone+'-bg',4.5]);
          return pairs.map(([fg,bg,min])=> {
            const a=lum(read(fg)),b=lum(read(bg));
            return {fg,bg,min,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
          });
        }""")
        assert all(r["ratio"] >= r["min"] for r in result), result
    for locale in ("index.html", "en.html"):
        for width in (320, 390, 680, 768, 820, 1024, 1440):
            visual = browser.new_page(viewport={"width":width,"height":900},reduced_motion="reduce")
            visual.goto(url + locale)
            visual.locator("#react-root .hero").wait_for()
            theme = visual.locator(".icon-button")
            hero_styles = []
            for mode in ("light","dark"):
                if mode=="dark":
                    theme.click()
                assert visual.locator("html").get_attribute("data-theme")==mode, (locale,width,mode)
                assert visual.evaluate("document.documentElement.scrollWidth <= innerWidth"), (locale,width,mode)
                assert visual.locator(".hero").evaluate("(el) => getComputedStyle(el).backgroundImage.includes('portfolio-cover.webp')"), (locale,width,mode)
                assert_palette(visual)
                hero_styles.append(visual.locator(".hero").evaluate("""el => ({
                    image: getComputedStyle(el).backgroundImage,
                    title: getComputedStyle(el.querySelector("h1")).color,
                    accent: getComputedStyle(el.querySelector("h1 span")).color,
                    primary: getComputedStyle(el.querySelector(".primary")).backgroundColor,
                    secondary: getComputedStyle(el.querySelector(".secondary")).backgroundColor,
                    portrait: getComputedStyle(el.querySelector(".portrait")).borderColor
                })"""))
                nav = visual.locator(".navbar nav")
                assert nav.evaluate("(el) => el.scrollWidth <= el.clientWidth + 1"), (locale,width,mode)
                for link in visual.locator(".navbar nav a").all():
                    assert link.evaluate("(el) => {const r=el.getBoundingClientRect();return r.width>0 && r.left>=-1 && r.right<=innerWidth+1;}"), (locale,width,mode)
                # Real keyboard navigation and visible focus after tabbing from the theme control.
                theme.focus()
                visual.keyboard.press("Tab")
                assert visual.evaluate("() => {const e=document.activeElement,s=getComputedStyle(e);return e.matches(':focus-visible') && s.outlineStyle==='solid' && parseFloat(s.outlineWidth)>=3;}"), (locale,width,mode)
                assert theme.evaluate("(e)=>getComputedStyle(e).transitionDuration.split(',').every(t=>parseFloat(t)===0)"), (locale,width,mode)
            assert len(hero_styles)==2
            assert all(hero_styles[0][k]!=hero_styles[1][k] for k in hero_styles[0]), (locale,width,hero_styles)
            # V15.1: sticky navigation leaves content unobscured; locale switch keeps section.
            # Reduced-motion control above makes anchor jumps deterministic.
            visual.locator('header nav a[href="#projetos"]').click()
            visual.wait_for_function("""() => {
                const h=document.querySelector('#react-root header');
                const s=document.querySelector('#projetos');
                return h.querySelector('a[aria-current="location"]')?.hash==='#projetos' &&
                       s.getBoundingClientRect().top >= h.getBoundingClientRect().bottom-1;
            }""")
            assert visual.locator('header nav a[aria-current="location"]').count()==1
            assert visual.locator('header .language').get_attribute('href').endswith('#projetos')
            assert visual.locator('#search').get_attribute('aria-controls')=='project-results'
            assert visual.locator('.filters button').first.get_attribute('aria-controls')=='project-results'
            visual.close()
    print("V15: theme-aware hero, color contrast pairs, keyboard focus, reduced motion, cover and layout — 28 PT/EN/theme/width combinations passed.")
    # V15.2: actually follow the locale link, including during a smooth anchor transition.
    # Test each direction at a compact and wide width, both motion preferences.
    def project_anchor_visible():
        return """() => {
            const header = document.querySelector('#react-root header');
            const target = document.querySelector('#react-root #projetos');
            if (!header || !target) return false;
            const top=target.getBoundingClientRect().top;
            const bottom=header.getBoundingClientRect().bottom;
            return top >= bottom-2 && top <= Math.min(bottom+48, innerHeight/2) &&
                  header.querySelector('a[aria-current="location"]')?.hash === '#projetos';
        }"""
    for motion in ("no-preference","reduce"):
        for width in (390,1440):
            switch = browser.new_page(viewport={"width":width,"height":900},reduced_motion=motion)
            switch_errors=[]
            switch.on("pageerror",lambda error:switch_errors.append(str(error)))
            switch.goto(url+"index.html")
            switch.locator("#react-root header").wait_for(state="visible")
            switch.locator('#react-root header nav a[href="#projetos"]').click()
            switch.wait_for_url("**/index.html#projetos")
            switch.wait_for_function("document.querySelector('#react-root .language')?.hash==='#projetos'")
            # Deliberately click during the transition where possible: focus may scroll.
            switch.locator("#react-root .language").click()
            switch.wait_for_url("**/en.html#projetos")
            switch.wait_for_function(project_anchor_visible())
            assert switch.locator("html").get_attribute("lang")=="en"
            switch.locator("#react-root .language").click()
            switch.wait_for_url("**/index.html#projetos")
            switch.wait_for_function(project_anchor_visible())
            assert switch.locator("html").get_attribute("lang")=="pt-BR"
            # Let direct-anchor restoration finish before pressing a realistic scroll key.
            # A transient match during smooth scrolling is not evidence of a settled page.
            switch.wait_for_function("""() => new Promise(resolve => {
                let y=window.scrollY, frames=0, still=0;
                const tick=()=>{
                    const current=window.scrollY;
                    still=Math.abs(current-y)<.5 ? still+1 : 0;
                    y=current;
                    if(still>=10 || ++frames>=180) resolve(still>=10);
                    else requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            })""")
            assert switch.evaluate("window.scrollY>50"), (motion,width,"anchor not scrolled")
            switch.evaluate("""() => {
                window.__manualEvidence=[];
                for (const type of ['keydown','wheel','scroll']) {
                    window.addEventListener(type,e=>{
                        if (type!=='scroll' || window.__manualEvidence.length<12)
                            window.__manualEvidence.push({type,key:e.key||'',y:window.scrollY});
                    },{passive:true});
                }
                document.querySelector('#react-root .language').focus({preventScroll:true});
            }""")
            # Home on the focused header link is a real, keyboard-driven page scroll.
            # It must release the explicit destination and restore the natural scrollspy.
            switch.keyboard.press("Home")
            try:
                switch.wait_for_function("""() => window.scrollY<3 &&
                    document.querySelector('#react-root .language')?.hash==='' &&
                    !document.querySelector('#react-root header nav [aria-current="location"]')""", timeout=10000)
            except Exception as error:
                state=switch.evaluate("""() => ({
                    y:window.scrollY, url:location.href,
                    language:document.querySelector('#react-root .language')?.hash,
                    current:document.querySelector('#react-root header nav [aria-current="location"]')?.hash,
                    focus:document.activeElement?.outerHTML.slice(0,160),
                    events:window.__manualEvidence
                })""")
                raise AssertionError(("manual Home scroll",motion,width,state)) from error
            assert not switch_errors, (motion,width,switch_errors)
            switch.close()
    print("V15.2 actual PT→EN→PT section anchor, viewport clearance and manual scroll: both motion preferences and 390/1440 widths passed.")

    # V15.3: a keyboard user who tabs across sections can change language
    # without unexpectedly returning to the old, explicit anchor.
    for locale in ("index.html", "en.html"):
        keyboard = browser.new_page(viewport={"width":390,"height":844},reduced_motion="reduce")
        keyboard.goto(url+locale)
        keyboard.locator("#react-root header").wait_for()
        keyboard.locator('#react-root header nav a[href="#projetos"]').click()
        keyboard.wait_for_function(project_anchor_visible())
        for _ in range(160):
            keyboard.keyboard.press("Tab")
            if keyboard.evaluate("!!document.activeElement?.closest('#labs')"):
                break
        else:
            raise AssertionError(("Tab did not reach labs",locale))
        keyboard.wait_for_function("""() => document.querySelector('#react-root header nav a[aria-current="location"]')?.hash === '#labs' &&
             document.querySelector('#react-root .language')?.hash === '#labs'""")
        assert keyboard.evaluate("document.activeElement.matches(':focus-visible')")
        keyboard.locator("#react-root .language").click()
        keyboard.wait_for_url("**/" + ("en.html" if locale=="index.html" else "index.html") + "#labs")
        keyboard.close()
    print("V15.3: Tab from Projects into Labs retains the new section on the language link in both directions.")
    for locale, phrase in (("index.html","Disponibilidade presencial, híbrida e remota em Belo Horizonte e região metropolitana; nas demais localidades, exclusivamente remota."),
                           ("en.html","Available for on-site, hybrid and remote work in Belo Horizonte and its metropolitan area; remote only elsewhere.")):
        for js in (True,False):
            contact = browser.new_page(java_script_enabled=js)
            contact.goto(url+locale)
            root = "#react-root" if js else "#legacy-shell"
            contact.locator(root+" #contato").get_by_text(phrase,exact=False).wait_for(state="visible")
            contact.close()
    print("V15.3: contact geography in both locales and React/static shells passed.")


    # V16.1: standalone forensic routes, navigation in both renders,
    # actual language switching and persistent visual theme across pages.
    for width in (320,768,1440):
        for home,route,alternate,target_home in (("index.html","forense.html","forensics.html","en.html"),
                                                  ("en.html","forensics.html","forense.html","index.html")):
            practice=browser.new_page(viewport={"width":width,"height":900},reduced_motion="reduce")
            practice_errors=[]
            practice.on("pageerror",lambda error:practice_errors.append(str(error)))
            practice.goto(url+home)
            practice.locator("#react-root header").wait_for(state="visible")
            forensic_link=practice.locator('#react-root nav a[data-route="forensics"]')
            forensic_link.wait_for(state="visible")
            assert practice.locator('#react-root #sobre a.forensic-cta').get_attribute('href')==route
            assert practice.evaluate("document.documentElement.scrollWidth <= innerWidth")
            practice.locator("#react-root .icon-button").click()
            practice.wait_for_function("document.documentElement.dataset.theme==='dark'")
            forensic_link.click()
            practice.wait_for_url("**/"+route)
            practice.locator("#practice-title").wait_for(state="visible")
            assert practice.locator("nav a[aria-current=page]").get_attribute("href")==route
            assert practice.locator("html").get_attribute("data-theme")=="dark"
            practice.wait_for_function("""() => {
              const img=document.querySelector('.practice-profile img');
              return img?.complete && img.naturalWidth>0;
            }""")
            dark_bg=practice.locator("body").evaluate("e => getComputedStyle(e).backgroundColor")
            assert practice.evaluate("document.documentElement.scrollWidth <= innerWidth")
            practice.locator("#practice-theme").click()
            light_bg=practice.locator("body").evaluate("e => getComputedStyle(e).backgroundColor")
            assert dark_bg != light_bg
            assert practice.locator("html").get_attribute("data-theme")=="light"
            assert practice.locator("#practice-theme").get_attribute("aria-pressed")=="false"
            assert practice.evaluate("document.documentElement.scrollWidth <= innerWidth")
            for link in practice.locator("header nav a").all():
                assert link.evaluate("e=> {const r=e.getBoundingClientRect();return r.width>0 && r.left>=-1 && r.right<=innerWidth+1;}")
            practice.locator("header a.language").click()
            practice.wait_for_url("**/"+alternate)
            practice.locator("#practice-title").wait_for(state="visible")
            assert practice.locator("html").get_attribute("lang")==("en" if alternate=="forensics.html" else "pt-BR")
            assert practice.locator("html").get_attribute("data-theme")=="light"
            assert practice.locator("nav a[aria-current=page]").get_attribute("href")==alternate
            assert practice.evaluate("document.documentElement.scrollWidth <= innerWidth")
            practice.locator("header nav a[href='"+target_home+"#projetos']").click()
            practice.wait_for_url("**/"+target_home+"#projetos")
            practice.locator("#react-root #projetos").wait_for(state="visible")
            practice.wait_for_function(project_anchor_visible())
            assert practice.locator("html").get_attribute("data-theme")=="light"
            assert not practice_errors, (home,width,practice_errors)
            practice.close()
    # Without JS, the same real routes remain accessible from the original HTML shell.
    for home,route,alternate in (("index.html","forense.html","forensics.html"),("en.html","forensics.html","forense.html")):
        nojs=browser.new_page(java_script_enabled=False,viewport={"width":390,"height":844})
        nojs.goto(url+home)
        nojs.locator('#legacy-shell nav a[data-route="forensics"]').click()
        nojs.wait_for_url("**/"+route)
        assert nojs.locator("#practice-title").is_visible()
        nojs.locator("header a.language").click()
        nojs.wait_for_url("**/"+alternate)
        assert nojs.locator("#practice-title").is_visible()
        assert nojs.evaluate("document.documentElement.scrollWidth <= innerWidth")
        nojs.close()
    print("V16.1: six PT/EN route flows at 320/768/1440, both themes, photo, no overflow, locale navigation, home anchor return, fallback without JS passed.")
    # Tab transition: original anchors and content, motion only after explicit navigation.
    for locale in ("index.html", "en.html"):
        for motion in ("no-preference", "reduce"):
            tabs = browser.new_page(viewport={"width":390,"height":900},reduced_motion=motion)
            tabs.goto(url+locale)
            tabs.locator("#react-root header").wait_for()
            tabs.evaluate("""() => {
                window.tabAnimations=[];
                document.addEventListener('animationstart', event => {
                    if(event.animationName==='rm-tab-arrival') window.tabAnimations.push(event.target.id);
                });
            }""")
            tabs.locator('#react-root header nav a[href="#projetos"]').click()
            tabs.wait_for_function(project_anchor_visible())
            if motion=="no-preference":
                tabs.wait_for_function("window.tabAnimations.includes('projetos')")
                tabs.wait_for_function("!document.querySelector('.rm-tab-arrival')")
            else:
                assert tabs.evaluate("window.tabAnimations.length===0 && !document.querySelector('.rm-tab-arrival')")
            tabs.close()
    print("Tab transition: PT/EN explicit navigation with normal and reduced motion passed.")
    cover = page.request.get(url + "assets/portfolio-cover.webp")
    assert cover.ok and cover.headers.get("content-type","").startswith("image/"), "cover asset missing"
    print("V14/V15.1: PT/EN seven widths, active navigation, anchor clearance, language section, accessible filters and cover passed.")
    browser.close()
srv.shutdown()

