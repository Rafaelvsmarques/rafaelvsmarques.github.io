"""Generate independent, bilingual portfolio views from the single build catalog."""
from html import escape
from pathlib import Path
import hashlib

ROOT = Path(__file__).resolve().parent
SITE = "https://rafaelvsmarques.github.io/"
ROUTES = {
    "pt": {"home": "index.html", "projects": "projetos.html", "labs": "laboratorios.html", "skills": "competencias.html", "forensics": "forense.html"},
    "en": {"home": "en.html", "projects": "projects.html", "labs": "labs.html", "skills": "skills.html", "forensics": "forensics.html"},
}
LABELS = {
    "pt": {"home": "Início", "projects": "Projetos", "labs": "Laboratórios", "skills": "Competências", "forensics": "Forense"},
    "en": {"home": "Home", "projects": "Projects", "labs": "Labs", "skills": "Skills", "forensics": "Forensics"},
}
ICONS = {"ai": "✳", "dev": "⌘", "sec": "◇", "infra": "▤", "data": "▦"}
def icon_links():
    return '<link rel="icon" href="assets/favicon.png" type="image/png" sizes="32x32"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png" sizes="180x180">'

def quick_links(lang, catalog, demos):
    pt = lang == "pt"
    entries = [
        ("projects", "dev", "⌘", f"{catalog} " + ("projetos" if pt else "projects"), "Código, documentação e testes" if pt else "Code, documentation and tests"),
        ("labs", "ai", "✳", f"{demos} " + ("demos web" if pt else "web demos"), "Explore e experimente" if pt else "Explore and experiment"),
        ("skills", "infra", "▤", LABELS[lang]["skills"], "Experiência e estudos" if pt else "Experience and learning"),
        ("forensics", "sec", "◇", LABELS[lang]["forensics"], "Perícia digital e método" if pt else "Digital forensics and method"),
    ]
    return '<div class="shell launch-grid" aria-label="' + ("Explorar portfólio" if pt else "Explore portfolio") + '">' + "".join(
        f'<a class="launch-card launch-{tone}" href="{ROUTES[lang][key]}"><span class="launch-symbol" aria-hidden="true">{icon}</span><span><strong>{title}</strong><small>{detail}</small></span><span class="launch-arrow" aria-hidden="true">↗</span></a>'
        for key,tone,icon,title,detail in entries) + '</div>'

def render_explore(lang, tab, catalog, copy):
    pt = lang == "pt"
    ix = 0 if pt else 1
    other = "en" if pt else "pt"
    routes, labels = ROUTES[lang], LABELS[lang]
    filename = routes[tab]
    nav = "".join(f'<a href="{file}"' + (' aria-current="page"' if key == tab else '') + f'>{labels[key]}</a>'
                  for key,file in routes.items())
    categories = catalog["categories"]
    projects = catalog["projects"]
    selected = [p for p in projects if p["demo"]] if tab == "labs" else projects
    subtitle = {
        "projects": ("Projetos para examinar, com código e documentação. Dados de demonstração, não produtos em produção.",
                     "Explore projects with source code and documentation. Demonstration data, not production products."),
        "labs": ("Abra os laboratórios no navegador sem instalar nada. Os cenários são educacionais e usam dados sintéticos.",
                 "Open the labs in your browser without installation. Educational scenarios use synthetic data."),
        "skills": ("Trajetória profissional, conhecimentos utilizados e temas em aprendizagem — sem percentuais de domínio.",
                   "Professional experience, applied knowledge and learning topics — no proficiency percentages."),
    }[tab][ix]
    version=hashlib.sha256((ROOT/"explore.css").read_bytes()+(ROOT/"explore.mjs").read_bytes()).hexdigest()[:12]
    headline=labels[tab]
    if tab == "skills":
        groups = [
            ("ai","IA aplicada e automação","Applied AI & automation","Python · FastAPI · RAG · LLMs · Ollama", "Foco de aprendizagem","Learning focus"),
            ("dev","Desenvolvimento web","Web development","React · TypeScript · JavaScript · HTML · CSS · Vite · Git", "Projetos e estudos","Learning projects"),
            ("data","Dados e integração","Data & integration","Python · SQLite · PostgreSQL · Docker · APIs", "Prática e estudos","Practice and study"),
            ("infra","TI e infraestrutura","IT & infrastructure","Windows · Linux · PJe · eproc · SEI", "Experiência profissional","Professional experience"),
            ("sec","Computação forense","Digital forensics","SHA-256 · FFmpeg · ffprobe · Poppler · Guymager · Autopsy", "Experiência profissional","Professional experience"),
        ]
        body = '<section class="card-grid" aria-label="'+headline+'">' + ''.join(
            f'<article class="explore-card tone-{tone}"><span class="card-icon" aria-hidden="true">{ICONS[tone]}</span><p class="category-label">{level if pt else level_en}</p><h2>{title if pt else title_en}</h2><p>{stack}</p></article>'
            for tone,title,title_en,stack,level,level_en in groups) + '</section>'
        body += f'<section class="learning-panel"><h2>{"Formação acadêmica" if pt else "Education"}</h2><p>{escape(copy["education"])}</p><h2>{"Cursos registrados" if pt else "Recorded courses"} ({len(catalog["courses"])})</h2><p>{"A relação de cursos e atividades não equivale a certificações profissionais independentes." if pt else "This list of learning activities is not a list of independent professional certifications."}</p><ul class="course-grid">' + "".join(f'<li>{escape(c[ix])}</li>' for c in catalog["courses"])+"</ul></section>"
        body += f'<p><a href="{routes["home"]}#competencias">{"Ver competências no portfólio" if pt else "See skills on the main portfolio"} →</a></p>'
    else:
        opts = '<option value="all">'+("Todas as áreas" if pt else "All categories")+'</option>' + "".join(f'<option value="{key}">{escape(title[ix])}</option>' for key,title in categories.items())
        body=f'<div class="explore-controls" hidden><label>{"Pesquisar por nome ou tecnologia" if pt else "Search by name or technology"}<input id="explore-search" type="search" placeholder="Python, API, Trilha..." aria-controls="explore-results"></label><label>{"Área" if pt else "Category"}<select id="explore-category" aria-controls="explore-results">{opts}</select></label><button id="explore-reset" type="button">{"Limpar" if pt else "Reset"}</button></div>'
        body+=f'<p id="explore-count" role="status" aria-live="polite">{len(selected)} {"resultados" if pt else "results"}</p><div class="card-grid" id="explore-results">'
        for p in selected:
            search = " ".join([p["slug"],p["name"],p["pt"],p["en"],p["stack"],*categories[p["category"]]])
            description= p[lang]
            demo = f'<a class="card-primary" href="{p["demo"]}">{"Experimentar" if pt else "Try demo"} <span aria-hidden="true">→</span><span class="sr-only">: {escape(p["name"])}</span></a>' if p["demo"] else ""
            body += f'<article class="explore-card tone-{p["category"]}" data-category="{p["category"]}" data-search="{escape(search,quote=True)}"><div class="card-top"><span class="card-icon" aria-hidden="true">{ICONS[p["category"]]}</span><span class="category-label">{escape(categories[p["category"]][ix])}</span></div><h2>{escape(p["name"])}</h2><p>{escape(description)}</p><div class="stack-list">{escape(p["stack"])}</div><div class="card-actions">{demo}<a href="{escape(p["source"],quote=True)}">{"Código e documentação" if pt else "Code and docs"} <span aria-hidden="true">↗</span><span class="sr-only">: {escape(p["name"])}</span></a></div></article>'
        body+='</div><p id="explore-empty" hidden>'+("Nenhum resultado. Experimente outro termo." if pt else "No results. Try another search.")+'</p>'
        if tab=="labs":
            body+=f'<p><a href="{routes["home"]}#avaliacao-ia">{"Avaliação de respostas de IA e outros simuladores" if pt else "AI response evaluation and other simulators"} →</a></p>'
    return f'''<!doctype html>
<html lang="{"pt-BR" if pt else "en"}" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="{escape(subtitle,quote=True)}"><title>{headline} | Rafael Marques</title><link rel="canonical" href="{SITE}{filename}"><link rel="alternate" hreflang="pt-BR" href="{SITE}{ROUTES["pt"][tab]}"><link rel="alternate" hreflang="en" href="{SITE}{ROUTES["en"][tab]}">{icon_links()}<meta name="color-scheme" content="light dark"><script>try{{document.documentElement.dataset.theme=localStorage.getItem("rm-theme")==="dark"?"dark":"light"}}catch{{}}</script><link rel="stylesheet" href="explore.css?v={version}"><script type="module" src="explore.mjs?v={version}"></script></head>
<body><a class="skip" href="#main">{"Ir para conteúdo" if pt else "Skip to content"}</a><header><div class="shell masthead"><a class="brand" href="{routes["home"]}"><img src="assets/logo.webp" alt="" width="36" height="36">Rafael Marques</a><div class="header-actions"><a class="language" href="{ROUTES[other][tab]}" lang="{"en" if pt else "pt-BR"}">{"EN" if pt else "PT"}</a><button id="explore-theme" aria-pressed="false" aria-label="{"Alternar tema" if pt else "Toggle theme"}" hidden>◐</button></div><nav aria-label="{"Páginas do portfólio" if pt else "Portfolio pages"}">{nav}</nav></div></header>
<main class="shell" id="main"><section class="explore-hero"><div><p class="eyebrow">{"Portfólio" if pt else "Portfolio"}</p><h1>{headline}</h1><p>{subtitle}</p></div><img src="assets/rafael.webp" alt="Rafael Marques" width="120" height="120"></section>{body}</main><footer class="shell"><a href="{routes["home"]}">← {"Início" if pt else "Home"}</a><span>Rafael Marques · {"Projetos de aprendizagem" if pt else "Learning projects"}</span><a href="https://github.com/Rafaelvsmarques">GitHub ↗</a></footer></body></html>'''
