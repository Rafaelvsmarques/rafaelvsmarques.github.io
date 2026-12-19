import os
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
handler=partial(SimpleHTTPRequestHandler,directory=str(ROOT))
srv=ThreadingHTTPServer(("127.0.0.1",0),handler)
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{srv.server_port}/"
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE","/usr/bin/chromium"),headless=True,args=["--no-sandbox"])
    page=browser.new_page(viewport={"width":1440,"height":1000},device_scale_factor=1)
    errors=[]
    page.on("pageerror",lambda err:errors.append(str(err)))
    page.goto(url)
    page.get_by_role("heading",name="Olá, eu sou Rafael. TI, IA e automação.").wait_for()
    assert page.get_by_alt_text("Rafael Marques").evaluate("(el)=>el.complete && el.naturalWidth>0")
    assert page.locator(".project-grid .project-card").count()==9
    page.get_by_role("button",name="Ver os 37 projetos").click()
    assert page.locator(".project-grid .project-card").count()==37
    page.locator("#search").fill("SupportOps")
    assert page.locator(".project-grid .project-card").count()==1
    page.get_by_role("button",name="Segurança e forense").click()
    assert page.get_by_text("Nenhum projeto corresponde à busca. Tente outro termo.").is_visible()
    page.get_by_role("button",name="Todos",exact=True).click()
    page.locator("#search").fill("")
    page.get_by_label("Impacto").select_option("critical")
    assert page.get_by_text("Encaminhar para revisão humana").is_visible()
    page.get_by_role("button",name="Alternar tema").click()
    assert page.locator("html").get_attribute("data-theme")=="dark"
    page.get_by_role("button",name="Alternar tema").click()
    assert page.locator(".skill-tile").count()==6
    assert page.get_by_text("Passou no caso",exact=True).is_visible()
    page.get_by_label("Resposta simulada").select_option("hallucinated")
    assert page.get_by_text("Revisão necessária",exact=True).is_visible()
    page.get_by_label("Resposta simulada").select_option("invalid")
    assert page.get_by_text("Formato rejeitado",exact=True).is_visible()
    page.get_by_label("Resposta simulada").select_option("grounded")
    page.get_by_label("Caso sintético").select_option("2")
    assert page.get_by_text("Abstenção correta",exact=True).is_visible()
    page.evaluate("window.scrollTo(0,0)")
    page.screenshot(path=str(Path("/tmp/portfolio_v12_desktop.png")),full_page=True)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.locator("a.language").click()
    page.get_by_role("heading",name="Hi, I’m Rafael. IT, AI and automation.").wait_for()
    assert page.locator("html").get_attribute("lang")=="en"
    assert not errors,errors
    print("Desktop: search, expand, category, empty state, triage, theme, English, image, no page error, no overflow passed.")
    mobile=browser.new_page(viewport={"width":390,"height":844},device_scale_factor=1,is_mobile=True,has_touch=True)
    mobile.goto(url)
    mobile.get_by_role("heading",name="Olá, eu sou Rafael. TI, IA e automação.").wait_for()
    assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth")
    mobile.screenshot(path=str(Path("/tmp/portfolio_v12_mobile.png")),full_page=True)
    mobile.get_by_role("button",name="IA e automação").click()
    assert mobile.locator(".project-grid .project-card").count()==8
    assert mobile.get_by_role("heading",name="Agent Guardrails").count()==2
    print("Mobile: viewport 390x844, no overflow, AI category passed.")
    assert page.locator("#legacy-shell").count()==0
    assert page.locator("#labs .lab-links a").count()==14
    fallback=browser.new_page(java_script_enabled=False)
    fallback.goto(url)
    assert fallback.locator("#legacy-shell .project").count()==37
    assert fallback.locator('a[href^="historico/"]').count()==3
    print("Static fallback: 37 projects and historical exercises preserved.")
    browser.close()
srv.shutdown()
