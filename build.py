"""Generate the bilingual static portfolio from one verified project catalog."""
from pathlib import Path
from html import escape
import json
from asset_versions import asset_version
from forensic_pages import render_forensics
ROOT=Path(__file__).resolve().parent

def legacy_version():
    return asset_version(ROOT / "styles.css")

def app_version():
    # O identificador muda junto com o código para evitar cache antigo na implantação.
    return asset_version(ROOT / "app.js", ROOT / "site-model.mjs")

OWNER="https://github.com/Rafaelvsmarques/"
LINKEDIN="https://www.linkedin.com/in/rafaelvsmarques33/"
CATEGORIES={"ai":("IA e automação","AI & automation"),"dev":("Desenvolvimento","Software development"),"sec":("Segurança e forense","Security & forensics"),"infra":("Infraestrutura e suporte","Infrastructure & support"),"data":("Dados e processos","Data & operations")}
projects=[
("trilha-mg","Trilha MG","ai","Quando um chamado precisa de revisão humana? Teste a triagem, confira os custos e acompanhe cada decisão.","See when a request needs human review, check costs and trace each decision.", "Python · FastAPI · SQLite"),
("supportops-ai","SupportOps AI","ai","Triagem de chamados, recomendações fundamentadas em base de conhecimento e SLA.","Ticket triage, knowledge-grounded recommendations and SLA tracking.", "Python · SQLite · HTML/CSS/JS"),
("evidence-ledger","Evidence Ledger","sec","Registro de evidências com verificação de integridade e trilha de custódia simulada.","Evidence registration, integrity verification and simulated chain of custody.", "Python · SHA-256"),
("api-incident-lab","API Incident Lab","dev","Laboratório de diagnóstico de incidentes e falhas de integração.","API incident and integration troubleshooting lab.", "Python · HTTP · JavaScript"),
("docflow","DocFlow","data","Organização de fluxos e análise de documentos de demonstração.","Demonstration document processing and workflow organization.", "Python · Documentos"),
("infrawatch","InfraWatch","infra","Monitoramento local de serviços e alertas simulados.","Local service monitoring and simulated alerts.", "Python · HTTP"),
("restoreproof","RestoreProof","infra","Validação de backups e verificação de integridade de restauração.","Backup and restoration integrity validation.", "Python · SHA-256"),
("grounded-kb","Grounded KB","ai","Consulta a uma base de conhecimento local com fontes explícitas.","Local knowledge retrieval with explicit source references.", "Python · Recuperação"),
("webhook-reliable","Webhook Reliable","dev","Tratamento de entregas de webhooks e falhas previsíveis.","Webhook delivery handling and predictable failure scenarios.", "Python · Webhooks"),
("soc-triage","SOC Triage","sec","Classificação de alertas de segurança usando dados sintéticos.","Security alert triage using synthetic data.", "Python · Logs"),
("patch-priority","Patch Priority","sec","Priorização reproduzível de correções de segurança.","Reproducible prioritization of security patches.", "Python · Segurança"),
("artifact-timeline","Artifact Timeline","sec","Correlação cronológica de artefatos de demonstração.","Timeline correlation of demonstration artifacts.", "Python · Artefatos"),
("media-integrity","Media Integrity","sec","Inspeção de integridade de arquivos de mídia.","Media file integrity inspection.", "Python · Hashes"),
("agent-guardrails","Agent Guardrails","ai","Regras de proteção, decisões rastreáveis e revisão humana para automação.","Guardrails, traceable decisions and human review for automation.", "Python · Regras"),
("service-analytics","Service Analytics","data","Indicadores e análise de atendimento com dados fictícios.","Service indicators and analytics with synthetic data.", "Python · Análise"),
("requirements-trace","Requirements Trace","dev","Rastreabilidade entre requisitos e critérios de aceitação.","Traceability between requirements and acceptance criteria.", "Python · Requisitos"),
("reconcile-desk","Reconcile Desk","data","Conciliação de registros de demonstração e tratamento de divergências.","Reconciliation of sample records and discrepancies.", "Python · Dados"),
("datajud-insights","DataJud Insights","data","Exploração de dados judiciais simulados, sem dados pessoais reais.","Exploration of simulated judicial data without real personal data.", "Python · Dados"),
("signature-inspector","Signature Inspector","sec","Inspeção técnica de assinaturas e integridade, sem conclusão jurídica.","Technical signature and integrity inspection, not a legal determination.", "Python · Documentos"),
("helpdesk-academy","Helpdesk Academy","infra","Laboratório educacional para treinamento de suporte técnico.","Educational lab for technical support training.", "Python · Ensino"),
("crm-signal","CRM Signal","data","Análise de sinais fictícios para acompanhamento de relacionamento.","Analysis of synthetic signals for relationship tracking.", "Python · Dados")
]
projects.extend([
("workflow-dag-lab","Workflow DAG Lab","ai","Planejador de fluxos: dependências, ciclos e caminho crítico.","Workflow planning: dependencies, cycles and critical path.","JavaScript · DAG"),
("access-review-desk","Access Review Desk","sec","Revisão de permissões e prazos com regras de menor privilégio.","Permission and expiry review using least-privilege rules.","JavaScript · IAM"),
("slo-budget","SLO Budget","infra","Simulador de orçamento de erros por requisições e taxa de consumo.","Request-based error budget and burn-rate simulator.","JavaScript · SRE"),
("data-quality-studio","Data Quality Studio","data","Validação de registros JSON, duplicidades e qualidade de dados.","JSON record validation, duplicate detection and quality checks.","JavaScript · JSON")
])

projects.extend([
("api-contract-watch","API Contract Watch","dev","Compara versões de contratos OpenAPI e identifica possíveis mudanças incompatíveis.","Compare OpenAPI contract versions and flag potentially breaking changes.","Python · FastAPI · OpenAPI"),
("durable-task-queue","Durable Task Queue","infra","Fila persistente com entregas simuladas, retentativas e exclusão mútua.","Persistent queue with simulated delivery, retries and atomic claims.","Python · SQLite · FastAPI"),
("retrieval-eval-bench","Retrieval Eval Bench","ai","Mede ranking, precisão, cobertura e referências de recuperação para estudos de RAG.","Measure retrieval ranking, precision, recall and citations for RAG experiments.","Python · FastAPI · RAG"),
("subnet-plan","Subnet Plan","infra","Planejamento de sub-redes IPv4, cálculo de máscara e limites.","IPv4 subnet planning, subnet masks and address ranges.","JavaScript · IPv4 · CIDR"),
("csv-release-guard","CSV Release Guard","sec","Validação estrita de exportação de chamados sintéticos em CSV.","Strict release validation for synthetic ticket CSV files.","JavaScript · CSV · OWASP"),
("retention-calendar","Retention Calendar","data","Simula prazos de retenção e bloqueios de preservação de documentos.","Simulate retention periods and preservation holds.","JavaScript · Governança"),
("accessible-service-form","Accessible Service Form","dev","Formulário de suporte com mensagens de validação e foco acessíveis.","Service form with accessible validation messages and focus.","HTML · CSS · JavaScript · WCAG"),
])

projects.extend([
("model-router-lab","Model Router Lab","ai","Roteamento de modelos fictícios com limites de custo, latência, qualidade e privacidade.","Route simulated models by cost, latency, quality and privacy constraints.","JavaScript · IA"),
("prompt-contract-lab","Prompt Contract Lab","ai","Regressão de respostas estruturadas com contratos de saída e fontes autorizadas.","Structured response regression testing with output contracts and allowlisted sources.","JavaScript · JSON · IA"),
("rag-chunk-planner","RAG Chunk Planner","ai","Planejamento de segmentos e sobreposição com orçamento de palavras.","Plan chunks and overlap within a word budget.","JavaScript · RAG"),
])

projects.extend([
("dependency-review-desk","Dependency Review Desk","sec","Revisão de versões fixadas e licenças declaradas em dependências fictícias.","Review pinned versions and declared licenses in a synthetic dependency inventory.","JavaScript · Governança · Segurança"),
("capacity-planner","Capacity Planner","infra","Simulação de capacidade de atendimento e estoque de chamados.","Simulate support capacity and ticket backlog.","JavaScript · Service Desk"),
("change-risk-register","Change Risk Register","data","Avaliação de mudanças de TI, controles de backup, testes e reversão.","Review IT changes, backup controls, tests and rollback plans.","JavaScript · Governança"),
])
# Projects deployed under Pages have independent code, tests and README.
interactive={"workflow-dag-lab","access-review-desk","slo-budget","data-quality-studio","subnet-plan","csv-release-guard","retention-calendar","accessible-service-form","model-router-lab","prompt-contract-lab","rag-chunk-planner","dependency-review-desk","capacity-planner","change-risk-register"}
# Independent project demos are hosted here, but their source and tests live in their own repositories.
demo_projects=interactive|{"trilha-mg"}
courses=[
    ('Fundamentos da IA generativa', 'Generative AI fundamentals'),
    ('Benefícios da Computação em Nuvem', 'Benefits of cloud computing'),
    ('Identidade, Acesso e Segurança', 'Identity, access and security'),
    ('Conceitos fundamentais de IA', 'Fundamental AI concepts'),
    ('Fundamentos de Modelos de Linguagem de Grande Escala', 'Large language model fundamentals'),
    ('Escrevendo Prompts Eficazes', 'Writing effective prompts'),
    ('Introdução à Engenharia de Prompts', 'Introduction to prompt engineering'),
    ('Criando Máquinas Virtuais no Azure', 'Creating virtual machines in Azure'),
    ('A Era da IA: Machine Learning, LLMs, IA Generativa e Agentes', 'The AI era: machine learning, LLMs, generative AI and agents'),
    ('O que são IAs Generativas', 'What is generative AI?'),
    ('Técnicas de Engenharia de Prompts', 'Prompt engineering techniques'),
    ('Algoritmos e Aprendizado de Máquina', 'Machine learning algorithms'),
    ("Aplicações Práticas da Inteligência Artificial", "Practical applications of artificial intelligence"),
    ("Ferramentas e Plataformas da Microsoft Essenciais para a Engenharia de Prompts", "Microsoft tools and platforms for prompt engineering"),
    ("Como Funcionam os Serviços de IA em Nuvem", "How cloud AI services work"),
    ("Conceitos de Visão Computacional", "Computer vision concepts"),
    ("Processamento de Linguagem Natural", "Natural language processing"),
    ("Introdução a Computação em Nuvem", "Introduction to cloud computing"),
    ("Tipos de Serviço de Nuvem", "Cloud service types"),
    ("Como a Computação em Nuvem Funciona", "How cloud computing works"),
    ("Configurando uma instância de Banco de Dados na Azure", "Configuring an Azure database instance"),
    ("Desafios de Código: Aperfeiçoe Sua Lógica e Pensamento Computacional", "Coding challenges: logic and computational thinking"),
    ('Formação de Peritos Judiciais', 'Judicial expert training'),
    ('O Passo a Passo da Perícia Judicial', 'Judicial expertise procedures'),
    ('Formação em Perícia Digital — Computação Forense', 'Digital forensic examination'),
    ('Assistentes Técnicos Judiciais', 'Technical judicial assistance training'),
    ('Marketing Digital', 'Digital marketing'),
    ('Desafios de Projetos: Crie um Portfólio Vencedor', 'Project challenges: build a winning portfolio'),
    ('Versionamento de Código com Git e GitHub', 'Code versioning with Git and GitHub'),
    ('Entendendo Conceitos de Blockchain', 'Understanding blockchain concepts'),
    ('Entendendo Conceitos de Web3', 'Understanding Web3 concepts'),
    ('Introdução à Experiência Blockchain e Web3', 'Introduction to blockchain and Web3'),
    ('Git e GitHub', 'Git and GitHub'),
    ('JavaScript e suas Frameworks', 'JavaScript and its frameworks'),
    ('HTML5 e CSS3', 'HTML5 and CSS3'),
    ('Redes de Computadores e Cabeamento Estruturado', 'Computer networks and structured cabling'),
    ('Montagem e Manutenção de Computadores e Redes', 'Computer and network assembly and maintenance'),
]
projects.extend([('web-development-labs', 'Web Development Labs', 'dev', 'Sete laboratórios independentes de frontend e backend, com exercícios documentados e testes.', 'Seven independent frontend and backend labs with documented exercises and tests.', 'JavaScript · React · Angular · Vue · Django'), ('Javascrpit', 'JavaScript — 2024', 'dev', 'Exercícios de JavaScript preservados desde 2024, com laboratório de Service Desk acrescentado posteriormente.', 'JavaScript exercises preserved since 2024, with a Service Desk lab added later.', 'JavaScript · HTML/CSS'), ('CRUDemPHPeMysql', 'CRUD PHP/MySQL — 2025', 'dev', 'Projeto acadêmico legado de 2025, modernizado com consultas parametrizadas, validação e testes.', 'Legacy 2025 learning project, modernized with parameterized queries, validation and tests.', 'PHP · MySQL · SQL')])
featured={'web-development-labs', 'infrawatch', 'CRUDemPHPeMysql', 'trilha-mg', 'Javascrpit', 'evidence-ledger'}
COPY={
"pt":{"lang":"pt-BR","other":"English","otherlink":"en.html","nav":["Sobre","Projetos","Competências","Laboratórios","Contato"],"eyebrow":"TECNOLOGIA DA INFORMAÇÃO · BELO HORIZONTE, MG","headline":"Tecnologia que resolve<br>problemas reais.","lead":"Da investigação digital ao desenvolvimento de software: aplico experiência em TI e estudo soluções de inteligência artificial, automação e segurança para transformar necessidades em resultados.","cta":"Explorar projetos","cv":"Currículo público (PDF)","about":"Experiência prática. Evolução contínua.","aboutdesc":"Minha trajetória reúne suporte técnico N1/N2, infraestrutura, consultoria, ensino de informática e perícia judicial de informática. Hoje desenvolvo projetos de aprendizagem que conectam esse repertório a IA aplicada, desenvolvimento Full Stack e cibersegurança.","formation":"Formação e aprendizagem","education":"Graduação concluída em Análise e Desenvolvimento de Sistemas (ADS). Estudos de pós-graduação em Gestão e Governança de TI. Curso de Inteligência Artificial, módulo 1, em andamento. Interesse em especialização em IA.","experience":"Experiência aplicada","experiencebody":"Suporte remoto N1/N2, documentação técnica, investigação de evidências digitais, integridade de arquivos, análise de registros e ensino de informática.","current":"Tecnologias de experiência e estudo","applied":"Utilizadas em atividades técnicas","learning":"Em desenvolvimento por meio de estudos e projetos","catalog":"Projetos de portfólio","catalogdesc":"Protótipos educacionais reproduzíveis com dados sintéticos, documentação e testes. Não são produtos em produção nem comprovação de experiência comercial.","all":"Todos","search":"Pesquisar projetos","view":"Ver repositório","feature":"Destaque","resultOne":"projeto encontrado","results":"projetos encontrados","no":"Nenhum projeto encontrado. Tente outro termo ou filtro.","labs":"Laboratórios interativos","labsdesc":"Experimente duas ferramentas simples que traduzem conceitos técnicos em situações práticas.","contrast":"Verificador de contraste","contrastdesc":"Compare duas cores e verifique a relação de contraste para textos segundo WCAG AA. Uma análise de contraste não garante acessibilidade integral.","fg":"Texto","bg":"Fundo","sample":"Exemplo de texto legível","normal":"Texto comum (4,5:1)","large":"Texto grande (3:1)","pass":"Atende","fail":"Não atende","farol":"Método FAROL","faroldesc":"Projeto editorial para pequenos negócios: Foco, Atenção, Relevância, Originalidade e Leitura de dados. Simule métricas de campanha com valores fictícios. Não é promessa de receita.","spend":"Investimento (R$)","revenue":"Receita atribuída (R$)","clicks":"Cliques","sales":"Conversões","roas":"Retorno sobre gasto (ROAS)","rate":"Taxa de conversão","undefined":"Não calculável","contact":"Vamos conversar?","contactbody":"Interesse em IA aplicada, desenvolvimento, cibersegurança e outras áreas de TI. Disponibilidade presencial, híbrida e remota em Belo Horizonte e região metropolitana; nas demais localidades, exclusivamente remota.","foot":"Projetos de aprendizagem com assistência de IA documentada. Conteúdo profissional sem dados pessoais privados.","theme":"Alternar tema","skip":"Ir para o conteúdo","repo":"GitHub","linkedin":"LinkedIn","banner":"Banner profissional de Rafael Marques com suas áreas de tecnologia."},
"en":{"lang":"en","other":"Português","otherlink":"index.html","nav":["About","Projects","Skills","Labs","Contact"],"eyebrow":"INFORMATION TECHNOLOGY · BELO HORIZONTE, BRAZIL","headline":"Technology that solves<br>real problems.","lead":"From digital investigation to software development: I build on hands-on IT experience and study applied artificial intelligence, automation and security to turn needs into useful solutions.","cta":"Explore projects","cv":"Public résumé (PDF, Portuguese)","about":"Practical experience. Continuous learning.","aboutdesc":"My background spans Level 1/2 technical support, infrastructure, consulting, IT education and judicial computer forensics. I now build learning projects connecting that experience to applied AI, full-stack development and cybersecurity.","formation":"Education and learning","education":"Degree in Systems Analysis and Development (ADS). Postgraduate studies in IT Management and Governance. Artificial Intelligence course, module 1, in progress. Interested in AI specialization.","experience":"Applied experience","experiencebody":"Remote L1/L2 support, technical documentation, digital evidence examination, file integrity, log analysis and IT education.","current":"Applied and learning technologies","applied":"Used in technical work","learning":"Developing through study and projects","catalog":"Portfolio projects","catalogdesc":"Reproducible educational prototypes with synthetic data, documentation and tests. They are not production products or evidence of commercial experience.","all":"All","search":"Search projects","view":"View repository","feature":"Featured","resultOne":"project found","results":"projects found","no":"No projects found. Try another search or filter.","labs":"Interactive labs","labsdesc":"Try two small tools connecting technical concepts with practical scenarios.","contrast":"Contrast checker","contrastdesc":"Compare two colors and check their text contrast ratio against WCAG AA. Contrast testing alone cannot guarantee full accessibility.","fg":"Text","bg":"Background","sample":"A sample of readable text","normal":"Normal text (4.5:1)","large":"Large text (3:1)","pass":"Pass","fail":"Fail","farol":"FAROL Method","faroldesc":"An editorial project for small businesses: Focus, Attention, Relevance, Originality and Data Reading. Simulate campaign metrics with fictional values. No revenue is promised.","spend":"Ad spend (R$)","revenue":"Attributed revenue (R$)","clicks":"Clicks","sales":"Conversions","roas":"Return on ad spend (ROAS)","rate":"Conversion rate","undefined":"Not calculable","contact":"Let's connect","contactbody":"Interested in applied AI, development, cybersecurity and related IT roles. Available for on-site, hybrid and remote work in Belo Horizonte and its metropolitan area; remote only elsewhere.","foot":"Learning projects with documented AI assistance. Professional content without private personal data.","theme":"Toggle theme","skip":"Skip to content","repo":"GitHub","linkedin":"LinkedIn","banner":"Rafael Marques professional technology banner."}}
product_demos=[
    ('rotaponte-mobility', 'RotaPonte Mobility', 'dev', 'Simule uma reserva de passeio. Veja como o número de viajantes, a lotação e o saldo de descontos alteram o total.', 'Simulate a tour booking. See how party size, capacity and available credit affect the total.', 'JavaScript · HTML · CSS'),
    ('circularlink', 'CircularLink', 'data', 'Calcule a taxa de recuperação de um lote de resíduos, o peso restante e o valor estimado do material recuperado.', 'Calculate the recovery rate for a batch of waste, its residual weight and the estimated value of recovered material.', 'JavaScript · HTML · CSS'),
    ('pontecomex', 'PonteComex', 'data', 'Confira uma fatura contra o pedido e o frete. Uma diferença de R$ 1 bloqueia a aprovação simulada.', 'Check an invoice against the order and shipping cost. A difference of one Brazilian real blocks approval in the simulation.', 'JavaScript · HTML · CSS'),
    ('computebridge', 'ComputeBridge', 'infra', 'Compare ofertas simuladas de processamento e encontre a de menor custo que respeita o orçamento e o prazo.', 'Compare simulated computing offers and find the lowest cost within a given budget and deadline.', 'JavaScript · HTML · CSS'),
    ('trustbridge', 'TrustBridge', 'sec', 'Confira uma credencial de teste. Veja por que a revogação impede a aprovação mesmo com uma assinatura válida.', 'Check a sample credential. See why revocation prevents approval even when the signature is valid.', 'JavaScript · Web Crypto'),
]
product_slugs={p[0] for p in product_demos}
projects.extend(product_demos)
demo_projects.update(product_slugs)

def project_source(slug):
    if slug in product_slugs:
        return OWNER+"rafaelvsmarques.github.io/tree/main/demos/"+slug
    if slug in interactive:
        return OWNER+"rafaelvsmarques.github.io/tree/main/labs/"+slug
    return OWNER+slug

def demo_href(slug, key=None):
    if slug in product_slugs:
        path=f"demos/{slug}/"
        return path if key is None else path+"?lang="+{"pt":"pt-BR","en":"en"}[key]
    return f"labs/{slug}/" if slug in demo_projects else None

# React consumes the same catalog as the static fallback; no duplicate manual data.
def export_catalog():
    dist=ROOT/"frontend"/"src"/"catalog.json"
    if not dist.parent.exists(): return
    catalog={"categories":CATEGORIES,"courses":courses,"projects":[
        {"slug":slug,"name":name,"category":category,"pt":pt,"en":en,"stack":tech,
         "source":project_source(slug),
         "demo":demo_href(slug)}
        for slug,name,category,pt,en,tech in projects]}
    dist.write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+"\n",encoding="utf-8",newline="\n")

def interaction_tags():
    # One cache key for the small standalone layer, loaded after both layouts.
    version=asset_version(ROOT/"interaction.css", ROOT/"interaction.mjs")
    return f'<link rel="stylesheet" href="interaction.css?v={version}"><script type="module" src="interaction.mjs?v={version}"></script>'

def enhancement_tags():
    js=ROOT/"frontend-dist"/"portfolio.js"
    css=ROOT/"frontend-dist"/"portfolio.css"
    if not(js.is_file() and css.is_file()): return ""
    version=asset_version(js, css)
    return f'<link id="react-style" rel="stylesheet" media="not all" href="frontend-dist/portfolio.css?v={version}"><script type="module" src="frontend-dist/portfolio.js?v={version}"></script>'

COPY["pt"].update(headline="Olá, eu sou Rafael.<br>TI, IA e automação.",lead="Atuo com perícia digital e desenvolvo software. No Trilha MG, uni essas duas experiências para registrar como a IA é usada no atendimento público.",about="O caminho até aqui",aboutdesc="Minha trajetória reúne suporte técnico N1/N2, infraestrutura, consultoria, ensino de informática e perícia judicial. Hoje estudo IA aplicada, automação e desenvolvimento de software.",contactbody="Busco oportunidades júnior em IA aplicada, automação e desenvolvimento, no Brasil ou com equipes internacionais. Disponibilidade presencial, híbrida e remota em Belo Horizonte e região metropolitana; nas demais localidades, exclusivamente remota.")
COPY["en"].update(headline="Hi, I’m Rafael.<br>IT, AI and automation.",lead="I work in digital forensics and build software. My project Trilha MG brings both together to trace how AI is used in public services.",about="The journey so far",aboutdesc="My background includes L1/L2 technical support, infrastructure, consulting, IT education and digital forensic examinations. I now study applied AI, automation and software development.",contactbody="I’m open to junior opportunities in applied AI, automation and software development in Brazil and with international teams. Available for on-site, hybrid and remote work in Belo Horizonte and its metropolitan area; remote only elsewhere.")
def farol_info(key):
    en = key == "en"
    intro = ("FAROL helps small businesses review a campaign. Enter spend, attributed revenue, clicks and conversions to compare ad returns and conversion rates." if en else "O Método FAROL ajuda pequenos negócios a avaliar campanhas. Informe investimento, receita atribuída, cliques e conversões para comparar o retorno sobre o gasto e a taxa de conversão.")
    title = "Explore the FAROL Method" if en else "Conheça o Método FAROL"
    sdgs = "Related SDGs" if en else "ODS relacionados"
    note = ("Practising data analysis relates to education (SDG 4) and business decisions to entrepreneurship (SDG 8). A link to innovation (SDG 9) would depend on how the method is used. This independent project has no UN certification." if en else "A leitura de dados se relaciona com a educação (ODS 4) e a tomada de decisões com o empreendedorismo (ODS 8). A relação com inovação (ODS 9) depende da aplicação do método. O projeto é independente e não possui certificação da ONU.")
    chinese = ('<details lang="zh-Hans" class="farol-zh"><summary>简体中文 · FAROL 方法与计算示例</summary>'
               '<p>FAROL 方法帮助小微企业从五个方面评估营销活动：聚焦目标、吸引注意、贴合需求、保持原创、解读数据。</p>'
               '<p>示例：广告花费 100 雷亚尔，归因于广告的收入为 300 雷亚尔。广告支出回报率为 3 倍。若 200 次点击带来 10 次转化，转化率为 5%。以上均为模拟数据，不代表实际收益。</p>'
               '<p>本项目关注数据分析能力和创业实践，与可持续发展目标 4 和 8 相关。是否涉及目标 9 取决于实际应用。本项目独立开展，未经联合国认证。</p></details>')
    return f'<div class="farol-info"><p>{intro}</p><p><a href="https://hotmart.com/en/club/rafael-vitor-silva-marques/do-alcance-ao-caixa-metodo-farol-para-pequenos-negocios/B108666284G">{title} · Hotmart</a></p><details><summary>{sdgs}</summary><p>{note}</p><p><a href="https://brasil.un.org/pt-br/sdgs/4">ODS 4</a> · <a href="https://brasil.un.org/pt-br/sdgs/08">ODS 8</a> · <a href="https://brasil.un.org/pt-br/sdgs/9">ODS 9</a></p></details>{chinese}</div>'

def render(key):
    c=COPY[key]; ix=0 if key=="pt" else 1
    url="https://rafaelvsmarques.github.io/"+("en.html" if key=="en" else "")
    title="Rafael Marques | "+("Applied AI, automation and IT" if key=="en" else "IA aplicada, automação e TI")
    schema=json.dumps({"@context":"https://schema.org","@type":"ProfilePage","url":url,"inLanguage":c["lang"],"mainEntity":{"@type":"Person","name":"Rafael Vitor Silva Marques","url":"https://rafaelvsmarques.github.io/","sameAs":[OWNER.rstrip("/"),LINKEDIN],"image":"https://rafaelvsmarques.github.io/assets/rafael.webp","jobTitle":"IT analyst" if key=="en" else "Analista de TI"}},ensure_ascii=False).replace("</","<\\/")
    metadata=f'<link rel="canonical" href="{url}"><link rel="alternate" hreflang="pt-BR" href="https://rafaelvsmarques.github.io/"><link rel="alternate" hreflang="en" href="https://rafaelvsmarques.github.io/en.html"><link rel="alternate" hreflang="zh-Hans" href="https://rafaelvsmarques.github.io/zh.html"><link rel="alternate" hreflang="x-default" href="https://rafaelvsmarques.github.io/"><meta property="og:type" content="profile"><meta property="og:title" content="{escape(title,quote=True)}"><meta property="og:description" content="{escape(c["lead"],quote=True)}"><meta property="og:url" content="{url}"><meta property="og:image" content="https://rafaelvsmarques.github.io/assets/portfolio-cover.webp"><meta property="og:image:width" content="1600"><meta property="og:image:height" content="533"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">{schema}</script>'
    nav="".join(f'<a href="#{id}">{label}</a>' for id,label in zip(["sobre","projetos","competencias","labs","contato"],c["nav"]))
    forensic_file="forense.html" if key=="pt" else "forensics.html"
    forensic_label="Forense" if key=="pt" else "Forensics"
    forensic_cta="Conheça minha atuação em computação forense" if key=="pt" else "Explore my digital forensics practice"
    nav=nav.replace('<a href="#projetos">', f'<a data-route="forensics" href="{forensic_file}">{forensic_label}</a><a href="#projetos">', 1)

    filters=f'<button type="button" class="filter active" data-filter="all" aria-pressed="true">{c["all"]}</button>'+''.join(f'<button type="button" class="filter" data-filter="{k}" aria-pressed="false">{v[ix]}</button>' for k,v in CATEGORIES.items())
    cards=[]
    for slug,name,category,pt,en,tech in projects:
        desc=pt if key=="pt" else en
        tag=CATEGORIES[category][ix]
        # Preserve acronyms and index both languages even in the static fallback.
        translations={"Documentos":"Documents","Recuperação":"Retrieval","Segurança":"Security","Artefatos":"Artifacts","Regras":"Rules","Análise":"Analytics","Requisitos":"Requirements","Dados":"Data","Ensino":"Training","Governança":"Governance","IA":"AI"}
        english_tech=" · ".join(translations.get(term,term) for term in tech.split(" · "))
        search_text=" ".join((slug,name,pt,en,tech,english_tech,*CATEGORIES[category]))
        if key=="en":
            tech=english_tech
        source=project_source(slug)
        demo=(f'<a class="demo-link" href="{demo_href(slug,key)}">{"Experimentar agora" if key=="pt" else "Try live demo"}<span aria-hidden="true"> →</span><span class="sr-only">: {escape(name)}</span></a>') if slug in demo_projects else ""
        cards.append(f'<article class="project" data-category="{category}" data-search="{escape(search_text,quote=True)}"><div class="project-top"><span class="type {category}">{tag}</span>'+ (f'<span class="featured">{c["feature"]}</span>' if slug in featured else '')+f'</div><h3>{name}</h3><p>{desc}</p><div class="stack">{escape(tech)}</div><a href="{source}">{c["view"]}<span aria-hidden="true"> ↗</span><span class="sr-only">: {name}</span></a>{demo}</article>')
    course_list="".join(f'<li>{escape(course[ix])}</li>' for course in courses)
    courses_title="Cursos e capacitações" if key=="pt" else "Courses and training"
    courses_note="37 nomes distintos de cursos e atividades registrados; dez itens adicionais têm confirmação de conclusão pela DIO. A lista não equivale a 37 certificações profissionais independentes." if key=="pt" else "37 distinct learning and activity titles; ten additional items have completion confirmation from DIO. This is not a list of 37 independent professional certifications."
    labels=json.dumps({k:c[k] for k in ["resultOne","results","no","pass","fail","undefined"]},ensure_ascii=False).replace("</","<\\/")
    return f'''<!doctype html>
<html lang="{c['lang']}" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rafael Marques | {"IA aplicada, automação e TI" if key=="pt" else "Applied AI, automation and IT"}</title><meta name="description" content="{escape(c['lead'],quote=True)}">
{metadata}<meta name="color-scheme" content="dark light"><script>try{{document.documentElement.dataset.theme=localStorage.getItem("rm-theme")==="dark"?"dark":"light"}}catch{{document.documentElement.dataset.theme="light"}}</script><link rel="icon" href="assets/logo.webp"><link id="legacy-style" rel="stylesheet" href="styles.css?v={legacy_version()}"><script type="application/json" id="labels">{labels}</script><script type="module" src="app.js?v={app_version()}"></script>{enhancement_tags()}{interaction_tags()}</head>
<body><div id="legacy-shell"><a class="skip" href="#main">{c['skip']}</a>
<header class="site-header"><div class="shell header-inner"><a class="brand" href="{'index.html' if key=='pt' else 'en.html'}"><img src="assets/logo.webp" width="48" height="48" alt="RM"><span>Rafael Marques<small>{'Tecnologia da informação' if key=='pt' else 'Information technology'}</small></span></a><nav aria-label="{'Navegação principal' if key=='pt' else 'Main navigation'}">{nav}</nav><div class="header-actions"><a class="language" href="{c['otherlink']}" lang="{'en' if key=='pt' else 'pt-BR'}">{c['other']}</a><a class="language-zh" lang="zh-Hans" hreflang="zh-Hans" href="zh.html" aria-label="简体中文">中文</a><button class="theme" id="theme" type="button" hidden aria-pressed="false" aria-label="{c['theme']}" title="{c['theme']}">◐</button></div></div></header>
<main id="main"><section class="hero shell" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow">{c['eyebrow']}</p><h1 id="hero-title">{c['headline']}</h1><p class="intro">{c['lead']}</p><div class="hero-tags"><span>{'IA aplicada' if key=='pt' else 'Applied AI'}</span><span>Python / APIs</span><span>{'React em estudo' if key=='pt' else 'Learning React'}</span><span>{'Computação forense' if key=='pt' else 'Digital forensics'}</span></div><div class="actions"><a class="primary" href="#projetos">{c['cta']} ↓</a><a class="secondary" href="assets/Curriculo_Publico_Rafael_Marques.pdf">{c['cv']}</a></div></div><div class="portrait-wrap"><img class="portrait" src="assets/rafael.webp" width="640" height="640" alt="Rafael Vitor Silva Marques"><div class="portrait-caption"><strong>Rafael Vitor Silva Marques</strong><span>{'Analista de TI' if key=='pt' else 'IT analyst'}</span></div></div></section>
<section id="sobre" class="shell section"><div class="section-head"><h2>{c['about']}</h2><p>{c['aboutdesc']}</p></div><div class="split"><article class="panel"><h3>{c['experience']}</h3><p>{c['experiencebody']}</p><a class="forensic-cta" href="{forensic_file}">{forensic_cta} <span aria-hidden="true">→</span></a></article><article class="panel"><h3>{c['formation']}</h3><p>{c['education']}</p></article></div><div class="skills" id="competencias"><h3>{c['current']}</h3><div class="split"><div><h4>{c['applied']}</h4><ul class="chips"><li>Python</li><li>SQLite</li><li>Windows / Linux</li><li>Git / GitHub</li><li>FFmpeg / ffprobe</li><li>Poppler</li><li>Guymager / Autopsy</li><li>SHA-256</li></ul><p>{'Formação complementar em perícia digital e judicial — Curso Beta (jan.–fev. 2026).' if key=='pt' else 'Additional digital and judicial forensics training — Curso Beta (Jan–Feb 2026).'}</p></div><div><h4>{c['learning']}</h4><ul class="chips"><li>HTML / CSS / JavaScript</li><li>TypeScript / React</li><li>FastAPI / Node.js</li><li>PostgreSQL</li><li>Ollama / RAG</li><li>Docker / CI</li><li>WCAG / OWASP</li></ul></div></div></div><article class="panel courses"><h3>{courses_title}</h3><p>{courses_note}</p><ul class="chips">{course_list}</ul></article></section>
<section id="projetos" class="shell section catalog"><div class="section-head"><h2>{c['catalog']} <span class="count">{len(projects)}</span></h2><p>{c['catalogdesc']}</p></div><div class="controls" id="project-controls" hidden><label for="search" class="sr-only">{c['search']}</label><input type="search" id="search" placeholder="{c['search']}" autocomplete="off"><div class="filters" role="group" aria-label="{c['catalog']}">{filters}</div></div><p id="results" class="results" role="status" aria-live="polite">{len(projects)} {c['results']}</p><div class="projects">{''.join(cards)}</div></section>
<section id="avaliacao-ia" class="shell section"><div class="section-head"><h2>{'Avaliação de respostas de IA' if key=='pt' else 'AI response evaluation'}</h2><p>{'Demonstração interativa quando JavaScript está disponível; avaliação opcional com modelo local conforme documentação.' if key=='pt' else 'Interactive demo when JavaScript is available; optional local-model evaluation is documented.'}</p><a href="https://github.com/Rafaelvsmarques/rafaelvsmarques.github.io/tree/main/tools">{'Ver código e instruções' if key=='pt' else 'View code and instructions'}</a></div></section>
<section id="labs" class="shell section"><div class="section-head"><h2>{c['labs']}</h2><p>{c['labsdesc']}</p></div><p id="lab-unavailable" class="results">{'Os cálculos interativos precisam de JavaScript.' if key=='pt' else 'Interactive calculations require JavaScript.'}</p><div class="split labs"><article class="panel lab"><h3>{c['contrast']}</h3><p>{c['contrastdesc']}</p><div class="form-grid"><label>{c['fg']} <input id="foreground" type="color" value="#ffffff" disabled></label><label>{c['bg']} <input id="background" type="color" value="#102c40" disabled></label></div><div id="sample" class="sample">{c['sample']}</div><div class="metrics"><div><strong id="ratio">—</strong><span>WCAG</span></div><div><strong id="normal">—</strong><span>{c['normal']}</span></div><div><strong id="large">—</strong><span>{c['large']}</span></div></div></article><article class="panel lab farol"><div class="farol-head"><img src="assets/farol.webp" alt="Do alcance ao caixa — Método FAROL" width="120" height="170" loading="lazy"><div><h3>{c['farol']}</h3><p>{c['faroldesc']}</p></div></div>{farol_info(key)}<div class="form-grid"><label>{c['spend']}<input type="number" id="spend" min="0" step="0.01" disabled value="100"></label><label>{c['revenue']}<input type="number" id="revenue" min="0" step="0.01" disabled value="350"></label><label>{c['clicks']}<input type="number" id="clicks" min="0" step="1" disabled value="200"></label><label>{c['sales']}<input type="number" id="sales" min="0" step="1" disabled value="12"></label></div><div class="metrics"><div><strong id="roas">—</strong><span>{c['roas']}</span></div><div><strong id="rate">—</strong><span>{c['rate']}</span></div></div></article></div></section>
<section class="shell section"><div class="section-head"><h2>{'Estudos históricos' if key=='pt' else 'Earlier study exercises'}</h2><p>{'Modernizações de exercícios preservados; não entram novamente na contagem de projetos.' if key=='pt' else 'Modernized exercises preserved as learning history; not counted again.'}</p></div><div class="projects"><article class="panel"><h3>Trilha Web</h3><p>{'Fundamentos de desenvolvimento web.' if key=='pt' else 'Web development fundamentals.'}</p><a href="historico/trilha-web/">{'Abrir demonstração' if key=='pt' else 'Open demo'}</a></article><article class="panel"><h3>{'Interface acessível' if key=='pt' else 'Accessible interface'}</h3><p>{'HTML semântico e validação local.' if key=='pt' else 'Semantic HTML and local validation.'}</p><a href="historico/interface-acessivel/">{'Abrir demonstração' if key=='pt' else 'Open demo'}</a></article><article class="panel"><h3>Service Desk</h3><p>{'Indicadores de chamados fictícios.' if key=='pt' else 'Synthetic ticket metrics.'}</p><a href="historico/service-desk/">{'Abrir demonstração' if key=='pt' else 'Open demo'}</a></article></div></section>
<section id="contato" class="shell section contact"><div><p class="eyebrow">Rafael Marques</p><h2>{c['contact']}</h2><p>{c['contactbody']}</p></div><div class="actions"><a class="primary" href="{LINKEDIN}">{c['linkedin']} ↗</a><a class="secondary" href="{OWNER.rstrip('/')}">{c['repo']} ↗</a></div></section>
</main><footer class="shell footer"><span>© 2026 Rafael Marques</span><span>{c['foot']}</span><a href="{OWNER}rafaelvsmarques.github.io">{c['repo']} · source</a></footer>
</div><template id="farol-info-template">{farol_info(key)}</template><div id="react-root" hidden></div></body></html>'''
if __name__=="__main__":
    export_catalog()
    from zh_page import render_zh
    import json as _json
    catalog_zh = _json.loads((ROOT/"frontend/src/catalog.json").read_text(encoding="utf-8"))
    (ROOT/"zh.html").write_text(render_zh(catalog_zh),encoding="utf-8",newline="\n")
    (ROOT/"index.html").write_text(render("pt"),encoding="utf-8",newline="\n")
    (ROOT/"en.html").write_text(render("en"),encoding="utf-8",newline="\n")

    (ROOT/"forense.html").write_text(render_forensics("pt"),encoding="utf-8",newline="\n")
    (ROOT/"forensics.html").write_text(render_forensics("en"),encoding="utf-8",newline="\n")
