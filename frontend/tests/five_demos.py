"""Keyboard regressions for five public demos. These tests do not assess speech."""
from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[2]
DEMOS = {
    "rotaponte-mobility": ("Total de 124 reais", "Total 124 B R L", "总计124巴西雷亚尔。"),
    "circularlink": ("Recuperação de 75 por cento", "Recovery 75 percent", "回收率为百分之75。"),
    "pontecomex": ("Fatura confere.", "Invoice matches.", "发票金额一致。"),
    "computebridge": ("Custo de 6 reais em 80 minutos.", "Cost 6 B R L in 80 minutes.", "费用6巴西雷亚尔，用时80分钟。"),
    "trustbridge": ("Credencial aceita na simulação.", "Credential accepted in this demo.", "模拟凭证通过核验。"),
}


def check_demo(page, base, slug, messages):
    page.goto(f"{base}/demos/{slug}/?lang=pt-BR")
    run = page.locator("#workflow button[type=submit]")
    live = page.locator("#scenario-status")
    repeat = page.locator("#repeat-result")
    confirm = page.locator("#confirm")
    manual = page.locator("#read-result-text")
    heading = manual.locator("summary")
    passage = manual.locator("#result-passage")
    expect(manual).to_have_count(1)
    expect(manual).to_be_hidden()
    expect(passage).to_be_empty()
    expect(manual).to_have_attribute("translate", "no")
    assert manual.get_attribute("aria-live") is None
    assert passage.get_attribute("role") is None
    reset = page.locator("#reset")
    rows = page.locator("#history .trail-row")
    expect(page.locator("#mode")).to_contain_text("Modo estático")
    expect(run).to_be_enabled()
    expect(live).to_have_attribute("role", "status")
    expect(live).to_have_attribute("aria-atomic", "true")
    expect(live).to_have_attribute("translate", "no")
    expect(repeat).to_have_attribute("aria-controls", "scenario-status")
    expect(repeat).to_be_hidden()
    expect(rows).to_have_count(0)
    rejected = {
        "pontecomex": [("invoice", "140001", "Fatura divergente.")],
        "computebridge": [("budget", "1", "Sem oferta.")],
        "trustbridge": [("case", "revoked", "Credencial revogada."),
                        ("case", "tampered", "Credencial alterada.")],
    }
    for field, value, prefix in rejected.get(slug, []):
        control = page.locator("#f-" + field)
        edit = control.select_option if field == "case" else control.fill
        original = control.input_value()
        edit(value)
        run.press("Enter")
        expect(live).to_contain_text(prefix)
        expect(confirm).to_be_disabled()
        expect(rows).to_have_count(0)
        edit(original)
        expect(live).to_be_empty()
        expect(repeat).to_be_hidden()
    if slug in ("computebridge", "circularlink"):
        values, expected = {
            "computebridge": ({"tasks": "181"}, "费用6点零四巴西雷亚尔，用时81分钟。"),
            "circularlink": ({"received": "10000", "recovered": "1"}, "回收率为百分之0点零一。"),
        }[slug]
        prior = {}
        for field, value in values.items():
            element = page.locator("#f-" + field)
            prior[field] = element.input_value()
            element.fill(value)
        run.press("Enter")
        expect(repeat).to_be_visible()
        if slug == "circularlink":
            expect(live).to_have_text("Recuperação de 0,01 por cento")
            expect(page.locator("#result")).to_contain_text("0,01%")
            page.locator("#language").select_option("en")
            repeat.press("Space")
            expect(live).to_have_text("Recovery 0.01 percent")
        page.locator("#language").select_option("zh-Hans")
        expect(live).to_be_empty()
        repeat.press("Enter")
        expect(live).to_have_text(expected)
        expect(passage).to_have_text(expected)
        expect(passage).to_have_attribute("lang", "cmn-Hans")
        heading.press("Enter")
        expect(passage).to_be_visible()
        expect(heading).to_be_focused()
        expect(live).to_have_text(expected)
        expect(page.locator("html")).to_have_attribute("lang", "zh-Hans")
        expect(rows).to_have_count(0)
        if slug == "computebridge":
            table = page.get_by_role("table", name="算力配置对比", exact=True)
            for label in ("本地", "区域", "批处理", "81分钟"):
                expect(table).to_contain_text(label)
                expect(page.locator("#brand-figure")).to_contain_text(label)
            expect(table.locator("thead th[scope=col]")).to_have_count(3)
            expect(table.locator("tr.chosen")).to_contain_text("区域")
        else:
            expect(page.locator("#result")).to_contain_text("0.01%")
        page.locator("#language").select_option("pt-BR")
        for field, value in prior.items():
            page.locator("#f-" + field).fill(value)
        expect(live).to_be_empty()
        expect(repeat).to_be_hidden()
    if slug == "circularlink":
        mass = page.locator("#f-recovered")
        mass.fill("121")
        run.press("Enter")
        expect(live).to_contain_text("supera o peso recebido")
        expect(confirm).to_be_disabled()
        expect(repeat).to_be_hidden()
        mass.fill("90")
        expect(live).to_be_empty()
    if slug == "rotaponte-mobility":
        people = page.locator("#f-people")
        people.fill("9")
        expect(people).to_have_attribute("aria-invalid", "true")
        run.press("Enter")
        expect(people).to_be_focused()
        expect(confirm).to_be_disabled()
        people.fill("8")
        run.press("Enter")
        expect(live).to_have_text("Total de 514 reais")
        people.fill("2")
        expect(live).to_be_empty()
        expect(confirm).to_be_disabled()
        expect(repeat).to_be_hidden()
    run.press("Enter")
    expect(live).to_have_text(messages[0])
    expect(run).to_be_focused()
    expect(page.locator('#result [data-state="review"]')).to_be_visible()
    for lang, message in zip(("en", "zh-Hans", "pt-BR"), (*messages[1:], messages[0])):
        page.locator("#language").select_option(lang)
        expect(page.locator("html")).to_have_attribute("lang", lang)
        expect(live).to_have_attribute("lang", lang)
        reading_lang = "cmn-Hans" if lang == "zh-Hans" else lang
        expect(heading).to_be_visible()
        expect(manual).to_have_attribute("lang", reading_lang)
        expect(passage).to_have_attribute("lang", reading_lang)
        expect(passage).to_be_hidden()
        heading.press("Enter")
        expect(heading).to_be_focused()
        expect(passage).to_be_visible()
        expect(passage).to_have_text(message)
        expect(live).to_be_empty()
        expect(rows).to_have_count(0)
        assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"), (slug, lang)
        heading.press("Space")
        expect(passage).to_be_hidden()
        expect(heading).to_be_focused()
        expect(live).to_be_empty()
        repeat.press("Enter")
        expect(live).to_have_text(message)
        repeat.press("Space")
        expect(repeat).to_be_focused()
        again = live.text_content()
        assert again and again != message and again.endswith(message), (slug, lang, again)
        assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"), (slug, lang)
        expect(rows).to_have_count(0)
    confirm.press("Enter")
    expect(live).to_have_text("Simulação confirmada.")
    expect(passage).to_have_text(messages[0])
    expect(page.locator('#result [data-state="confirmed"]')).to_be_visible()
    expect(confirm).to_be_focused()
    expect(confirm).to_have_attribute("aria-disabled", "true")
    page.keyboard.press("Space")
    expect(rows).to_have_count(1)
    repeat.press("Enter")
    expect(live).to_have_text(messages[0])
    expect(rows).to_have_count(1)
    reset.press("Enter")
    expect(reset).to_be_focused()
    expect(live).to_have_text("Sessão reiniciada.")
    expect(manual).to_be_hidden()
    expect(passage).to_be_empty()
    expect(rows).to_have_count(0)
    expect(repeat).to_be_hidden()
    expect(confirm).to_be_disabled()


def run_suite(engine, base, *, chrome=False):
    browser = engine.launch(channel="chrome", headless=False) if chrome else engine.launch()
    try:
        for width in (320, 1280):
            page = browser.new_page(viewport={"width": width, "height": 800}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            for slug, messages in DEMOS.items():
                print("Google Chrome" if chrome else engine.name, width, slug, flush=True)
                check_demo(page, base, slug, messages)
                assert not errors, errors
            page.close()
    finally:
        browser.close()


def listen_chrome(engine, base):
    """Paced playback for an already running NVDA. Audio requires independent verification."""
    print("Escuta no Chrome. O teste verifica o texto e o foco. A fala exige conferência separada.", flush=True)
    browser = engine.launch(channel="chrome", headless=False)
    try:
        page = browser.new_page(viewport={"width": 1280, "height": 800}, reduced_motion="reduce")
        for slug, messages in DEMOS.items():
            print(slug, "Mensagem esperada", messages[0], flush=True)
            page.goto(f"{base}/demos/{slug}/?lang=pt-BR")
            run = page.locator("#workflow button[type=submit]")
            expect(run).to_be_enabled()
            expect(page.locator("#mode")).to_contain_text("Modo estático")
            page.bring_to_front()
            run.focus()
            expect(run).to_be_focused()
            page.wait_for_timeout(5000)  # Let the page title and focus announcement finish.
            run.press("Enter")
            status = page.locator("#scenario-status")
            expect(status).to_have_text(messages[0])
            expect(run).to_be_focused()
            page.wait_for_timeout(9000)  # Time for speech, never used as a readiness check.
            expect(status).to_have_text(messages[0])
            expect(run).to_be_focused()
            expect(page.locator("#history .trail-row")).to_have_count(0)
        print("Fim dos cinco cenários. Nenhum áudio foi capturado ou aprovado automaticamente.", flush=True)
    finally:
        browser.close()


def run_selected(p, base, options):
    if options.listen:
        listen_chrome(p.chromium, base)
    elif options.chrome:
        run_suite(p.chromium, base, chrome=True)
    else:
        for browser_type in (p.firefox, p.chromium):
            run_suite(browser_type, base)


def parse_options(args=None):
    parser = ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--chrome", action="store_true", help="Run the full suite in installed Google Chrome.")
    mode.add_argument("--listen", action="store_true", help="Play five paced scenarios in Chrome with NVDA already running. No audio verdict.")
    return parser.parse_args(args)


if __name__ == "__main__":
    options = parse_options()
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            with sync_playwright() as p:
                run_selected(p, f"http://127.0.0.1:{server.server_port}", options)
        finally:
            server.shutdown()
            worker.join()
