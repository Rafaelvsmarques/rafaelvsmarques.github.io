"""Bilingual professional practice pages, kept separate from the project catalog."""
from pathlib import Path
from html import escape
import hashlib

ROOT = Path(__file__).resolve().parent
SITE = "https://rafaelvsmarques.github.io/"
GITHUB = "https://github.com/Rafaelvsmarques"
LINKEDIN = "https://www.linkedin.com/in/rafaelvsmarques33/"
PAGES = {
    "pt": {
        "lang":"pt-BR", "file":"forense.html", "home":"index.html", "other":"forensics.html", "other_lang":"en", "other_label":"EN",
        "skip":"Pular para conteúdo", "nav_label":"Navegação principal", "nav":["Início","Projetos","Competências","Forense","Contato"],
        "title":"Computação forense e perícia judicial em TI",
        "intro":"Atuação profissional autônoma em perícia judicial de informática, com análise técnica de sistemas, registros eletrônicos e arquivos digitais.",
        "location":"Belo Horizonte, MG · Brasil",
        "scope":"Atuação profissional",
        "scope_detail":"Justiça do Trabalho e Justiça Estadual (TRT-3, TJMG e TJSP). Diligências presenciais ou remotas, conforme o escopo de cada trabalho.",
        "photo_alt":"Retrato ilustrativo de Rafael Marques em ambiente de investigação digital",
        "training_title":"Formação complementar — Curso Beta",
        "training_note":"Certificados liberados entre janeiro e fevereiro de 2026. Cursos destinados a tecnólogos da informação.",
        "training":["Perícia Digital","Passo a passo da Perícia Judicial","Assistentes Técnicos Judiciais","Formação de Peritos Judiciais"],
        "method_title":"Como conduzo uma análise técnica",
        "method":[
            ("Escopo e quesitos","Delimitar o objeto da análise, as questões técnicas e o material disponibilizado."),
            ("Preservação e rastreabilidade","Adotar cuidados com integridade, cadeia de custódia, metadados e registro das verificações realizadas."),
            ("Exame técnico","Analisar sistemas, registros eletrônicos e arquivos digitais de acordo com o escopo definido."),
            ("Comunicação dos resultados","Documentar o método, os achados e as limitações em laudos, manifestações e respostas aos quesitos.")
        ],
        "career_title":"Experiência e atuação em tecnologia",
        "career":[
            ("Perícia judicial em informática","Atuação autônoma na Justiça do Trabalho e Estadual."),
            ("Suporte técnico","Atendimento a usuários do TRF6 pela Ilha Service, em ambiente com PJe, eproc e SEI."),
            ("Docência de informática","Ensino técnico no Grau Técnico, com prática de comunicação e formação em tecnologia."),
            ("Consultoria e implantação","Apoio à implantação de sistemas e atendimento técnico; experiência anterior com redes na UPNET.")
        ],
        "labs_title":"Projetos educacionais relacionados",
        "labs_intro":"Projetos de estudo independentes, com dados e cenários sintéticos. Não são casos judiciais reais nem constituem laudos ou ferramentas homologadas.",
        "labs":[
            ("Evidence Ledger","Registro de evidências e verificações de integridade em cadeia de custódia simulada.","evidence-ledger"),
            ("Artifact Timeline","Correlação cronológica de artefatos de demonstração.","artifact-timeline"),
            ("Media Integrity","Exame demonstrativo de integridade de arquivos de mídia.","media-integrity")
        ],
        "code":"Código e documentação", "all_projects":"Ver catálogo de projetos", "contact_title":"Contato profissional",
        "contact_intro":"Conheça minha trajetória completa e entre em contato pelo LinkedIn para oportunidades e assuntos profissionais.",
        "resume":"Currículo público (PDF)", "source":"Código do site", "back":"Voltar ao início",
        "mode":"Alternar tema", "footer":"Portfólio profissional de Rafael Marques."
    },
    "en": {
        "lang":"en", "file":"forensics.html", "home":"en.html", "other":"forense.html", "other_lang":"pt-BR", "other_label":"PT",
        "skip":"Skip to content", "nav_label":"Main navigation", "nav":["Home","Projects","Skills","Forensics","Contact"],
        "title":"Digital forensics and judicial IT examinations",
        "intro":"Independent professional work as a judicial IT expert, focused on the technical examination of systems, electronic records and digital files.",
        "location":"Belo Horizonte, Brazil",
        "scope":"Professional practice",
        "scope_detail":"Brazilian labour and state courts (TRT-3, TJMG and TJSP). On-site or remote examinations according to the scope of the assignment.",
        "photo_alt":"Illustrative portrait of Rafael Marques in a digital investigation setting",
        "training_title":"Additional training — Curso Beta",
        "training_note":"Course certificates released between January and February 2026. Training for information technology graduates.",
        "training":["Digital Forensics","Step-by-step Judicial Examination","Judicial Technical Assistants","Judicial Expert Training"],
        "method_title":"How I approach a technical examination",
        "method":[
            ("Scope and technical questions","Define the scope, technical questions and material available for examination."),
            ("Preservation and traceability","Address integrity, chain of custody, metadata and documentation of the checks performed."),
            ("Technical examination","Examine systems, electronic records and digital files according to the defined scope."),
            ("Reporting findings","Document the method, findings and limitations in technical reports, submissions and answers to technical questions.")
        ],
        "career_title":"IT experience and professional practice",
        "career":[
            ("Judicial IT examinations","Independent work in Brazilian labour and state courts."),
            ("Technical support","Provided user support for TRF6 through Ilha Service, in an environment using PJe, eproc and SEI."),
            ("IT education","Technical instruction at Grau Técnico, with practice in communication and technology education."),
            ("Consulting and implementation","System implementation and technical support; previous network experience at UPNET.")
        ],
        "labs_title":"Related educational projects",
        "labs_intro":"Independent learning projects using synthetic data and scenarios. They do not represent actual judicial cases, expert reports or certified forensic tools.",
        "labs":[
            ("Evidence Ledger","Evidence registration and integrity verification in a simulated chain of custody.","evidence-ledger"),
            ("Artifact Timeline","Chronological correlation of demonstration artifacts.","artifact-timeline"),
            ("Media Integrity","Demonstration of media file integrity checks.","media-integrity")
        ],
        "code":"Code and documentation","all_projects":"Browse the project catalog", "contact_title":"Professional contact",
        "contact_intro":"Explore my background and contact me on LinkedIn for career opportunities and professional enquiries.",
        "resume":"Public résumé (PT, PDF)", "source":"Website source", "back":"Return to homepage",
        "mode":"Toggle theme","footer":"Rafael Marques’s professional portfolio."
    }
}


def render_forensics(key):
    c = PAGES[key]
    css = ROOT / "forensics.css"
    js = ROOT / "forensics.mjs"
    version = hashlib.sha256(css.read_bytes() + js.read_bytes()).hexdigest()[:12]
    base_version=hashlib.sha256((ROOT/"styles.css").read_bytes()).hexdigest()[:12]
    nav_urls=[c["home"],c["home"]+"#projetos",c["home"]+"#competencias",c["file"],c["home"]+"#contato"]
    current=' aria-current="page"'
    nav="".join(f'<a href="{url}"{current if url==c["file"] else ""}>{escape(label)}</a>' for url,label in zip(nav_urls,c["nav"]))
    methods="".join(f'<li><h3>{escape(h)}</h3><p>{escape(p)}</p></li>' for h,p in c["method"])
    careers="".join(f'<div><dt>{escape(h)}</dt><dd>{escape(p)}</dd></div>' for h,p in c["career"])
    labs="".join(f'<article class="practice-card"><h3>{escape(h)}</h3><p>{escape(p)}</p><a href="{GITHUB}/{slug}" aria-label="{escape(c["code"]+": "+h,quote=True)}">{escape(c["code"])} <span aria-hidden="true">↗</span></a></article>' for h,p,slug in c["labs"])
    training="".join(f'<li>{escape(course)}</li>' for course in c["training"])
    title=escape(c["title"])
    return f'''<!doctype html>
<html lang="{c["lang"]}" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Rafael Marques</title><meta name="description" content="{escape(c["intro"],quote=True)}">
<link rel="canonical" href="{SITE+c["file"]}"><link rel="alternate" hreflang="pt-BR" href="{SITE}forense.html"><link rel="alternate" hreflang="en" href="{SITE}forensics.html"><meta name="color-scheme" content="light dark">
<meta property="og:type" content="website"><meta property="og:title" content="{title} | Rafael Marques"><meta property="og:description" content="{escape(c["intro"],quote=True)}"><meta property="og:url" content="{SITE+c["file"]}"><meta property="og:image" content="{SITE}assets/rafael-forense.png">
<script>try{{document.documentElement.dataset.theme=localStorage.getItem("rm-theme")==="dark"?"dark":"light"}}catch{{}}</script>
<link rel="icon" href="assets/logo.webp"><link rel="stylesheet" href="styles.css?v={base_version}"><link rel="stylesheet" href="forensics.css?v={version}"><script type="module" src="forensics.mjs?v={version}"></script></head>
<body class="practice-page"><a class="skip" href="#main">{c["skip"]}</a>
<header class="site-header"><div class="shell header-inner"><a class="brand" href="{c["home"]}"><img src="assets/logo.webp" alt="" width="40" height="40"><span>Rafael Marques</span></a><nav aria-label="{c["nav_label"]}">{nav}</nav><div class="header-actions"><a class="language" href="{c["other"]}" lang="{c["other_lang"]}" hreflang="{c["other_lang"]}">{c["other_label"]}</a><button id="practice-theme" class="theme" type="button" hidden aria-label="{c["mode"]}" aria-pressed="false"><span aria-hidden="true">◐</span></button></div></div></header>
<main id="main" class="shell practice-main">
<section class="practice-intro" aria-labelledby="practice-title"><div><p class="practice-location">{c["location"]}</p><h1 id="practice-title">{title}</h1><p class="intro">{c["intro"]}</p><div class="actions"><a class="primary" href="{LINKEDIN}">LinkedIn <span aria-hidden="true">↗</span></a><a class="secondary" href="assets/Curriculo_Publico_Rafael_Marques.pdf">{c["resume"]}</a></div></div><aside class="practice-profile"><img src="assets/rafael-forense.png" alt="{escape(c["photo_alt"],quote=True)}" width="500" height="500"><div><h2>Rafael Marques</h2><p>{c["scope_detail"]}</p></div></aside></section>
<section class="practice-section" aria-labelledby="method"><h2 id="method">{c["method_title"]}</h2><ol class="practice-method">{methods}</ol></section>
<section class="practice-section" aria-labelledby="career"><h2 id="career">{c["career_title"]}</h2><dl class="practice-career">{careers}</dl></section>
<section class="practice-section" aria-labelledby="training"><h2 id="training">{c["training_title"]}</h2><p class="practice-note">{c["training_note"]}</p><ul class="chips">{training}</ul></section>
<section class="practice-section" aria-labelledby="labs"><h2 id="labs">{c["labs_title"]}</h2><p class="practice-note">{c["labs_intro"]}</p><div class="practice-grid">{labs}</div><a class="practice-more" href="{c["home"]}#projetos">{c["all_projects"]} <span aria-hidden="true">→</span></a></section>
<section class="practice-section practice-contact" aria-labelledby="contact"><div><h2 id="contact">{c["contact_title"]}</h2><p>{c["contact_intro"]}</p></div><div class="actions"><a class="secondary" href="{c["home"]}">{c["back"]}</a><a class="primary" href="{LINKEDIN}">LinkedIn <span aria-hidden="true">↗</span></a></div></section>
</main><footer class="shell footer"><span>© 2026 Rafael Marques</span><span>{c["footer"]}</span><a href="{GITHUB}/rafaelvsmarques.github.io">{c["source"]}</a></footer></body></html>'''
