import React,{useMemo,useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import data from './catalog.json';
import {demoHref,filterProjects,triage,contrast,campaign,metricInput,type Lang,type Project} from './model';
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, ShieldCheck, Server, Database, Sun, Moon, MapPin, FolderCode, ExternalLink, BookOpen } from 'lucide-react';
import {Skills} from './skills';
import {EvaluationLab} from './EvaluationLab';
import './styles.css';
const GH='https://github.com/Rafaelvsmarques',LI='https://www.linkedin.com/in/rafaelvsmarques33/';
const lang:Lang=location.pathname.endsWith('en.html')?'en':'pt',en=lang==='en';
const t=(pt:string,english:string)=>en?english:pt;
const projects=data.projects as Project[];
const selectCategory=(cat:string)=>cat==='all'?t('Todos','All'):data.categories[cat as keyof typeof data.categories][en?1:0];
const englishStack:Record<string,string>={Documentos:'Documents',Recuperação:'Retrieval',Segurança:'Security',Artefatos:'Artifacts',Regras:'Rules',Análise:'Analytics',Requisitos:'Requirements',Dados:'Data',Ensino:'Training',Governança:'Governance',IA:'AI'};
const featuredIds=['trilha-mg', 'web-development-labs', 'evidence-ledger', 'infrawatch', 'Javascrpit', 'CRUDemPHPeMysql'];
const categoryIcons={ai:BrainCircuit,dev:Code2,sec:ShieldCheck,infra:Server,data:Database};
const projectNotes:Record<string,[string,string]>={
 'supportops-ai':['A prioridade segue regras de atendimento. Cada orientação aponta para a fonte consultada.','Deterministic triage, lexical retrieval and grounded guidance; not a production LLM.'],
 'grounded-kb':['Compara BM25 e TF-IDF em perguntas sintéticas. Não utiliza embeddings neurais.','Compares BM25 and TF-IDF on synthetic questions. No neural embeddings.'],
 'agent-guardrails':['Validação estrutural e aprovação humana em ferramentas simuladas, sem agente real ou acesso externo.','Structural validation and human approval for simulated tools; no real agent or external access.'],
 'workflow-dag-lab':['Demonstração de dependências e caminho crítico, sem executar fluxos reais.','Dependency and critical path demo without executing real workflows.']
};
function ProjectCard({project:p,featured=false,firstNew=false}:{project:Project;featured?:boolean;firstNew?:boolean}){
 const note=projectNotes[p.slug];const Icon=categoryIcons[p.category as keyof typeof categoryIcons]??FolderCode;
 return <article className={'project-card '+(featured?'featured-card':'')}><div className="card-meta"><span className={'project-icon tone-'+p.category}><Icon size={20} aria-hidden="true"/></span><span className={'category '+p.category}>{selectCategory(p.category)}</span>{p.demo&&<span className="live-marker">{t('Demo web','Web demo')}</span>}</div>
   <h3 id={firstNew?"first-new-project":undefined} tabIndex={firstNew?-1:undefined}>{p.name}</h3><p>{p[lang]}</p>{note&&<p className="note">{note[en?1:0]}</p>}
   <div className="tags">{p.stack.split(' · ').map(s=><span key={s}>{en?(englishStack[s]??s):s}</span>)}</div>
   <div className="card-actions"><a href={p.source} target="_blank" rel="noreferrer" aria-label={t('Código e documentação','Code & docs')+': '+p.name}>{t('Código e documentação','Code & docs')} <span aria-hidden="true"><ArrowUpRight size={16} aria-hidden="true"/></span></a>{p.demo&&<a href={demoHref(p.demo,lang)} aria-label={t('Abrir demo','Open demo')+': '+p.name}>{t('Abrir demo','Open demo')} <span aria-hidden="true"><ArrowRight size={16} aria-hidden="true"/></span></a>}</div>
 </article>
}
function ThemeToggle(){const [dark,setDark]=useState(()=>{try{return localStorage.getItem('rm-theme')==='dark'}catch{return false}});useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';try{localStorage.setItem('rm-theme',dark?'dark':'light')}catch{}},[dark]);return <button className="icon-button" onClick={()=>setDark(!dark)} aria-label={t('Alternar tema','Toggle theme')} aria-pressed={dark}>{dark?<Sun size={19} aria-hidden="true"/>:<Moon size={19} aria-hidden="true"/>}</button>}
function TriageDemo(){
 const [symptom,setSymptom]=useState<'api'|'access'|'network'>('api'),[impact,setImpact]=useState<'individual'|'team'|'critical'>('team');const result=triage(impact,symptom);
 const suggestions={api:t('Registre o código de resposta, confira limites e consulte a equipe responsável.','Record the response code, check limits and consult the responsible team.'),access:t('Confirme o escopo do acesso e encaminhe pelo canal autorizado.','Confirm the access scope and escalate through the authorized channel.'),network:t('Registre os sintomas, o alcance e os horários para diagnóstico.','Record symptoms, scope and times for troubleshooting.')};
 return <section className="demo-shell" aria-label={t('Demonstração de triagem','Triage demo')}><div className="demo-header"><div><div className="mini-label">{t('Laboratório interativo','Interactive lab')}</div><h2>{t('Da solicitação à prioridade','From request to priority')}</h2></div><span className="status-pill">{t('Dados fictícios','Synthetic data')}</span></div>
 <p>{t('Demonstração simplificada de regras de suporte, inspirada no SupportOps AI. Não executa ações, nem consulta um LLM.','A simplified support-rules demo inspired by SupportOps AI. No actions or LLM calls.')}</p>
 <div className="demo-grid"><div className="input-stack"><label>{t('Tipo de incidente','Incident type')}<select value={symptom} onChange={e=>setSymptom(e.target.value as typeof symptom)}><option value="api">{t('Falha em uma API','API error')}</option><option value="access">{t('Problema de acesso','Access issue')}</option><option value="network">{t('Conectividade','Connectivity')}</option></select></label><label>{t('Impacto','Impact')}<select value={impact} onChange={e=>setImpact(e.target.value as typeof impact)}><option value="individual">{t('Uma pessoa','One person')}</option><option value="team">{t('Uma equipe','One team')}</option><option value="critical">{t('Serviço crítico','Critical service')}</option></select></label></div>
 <div className="result" aria-live="polite"><div className="result-top"><strong className={'priority '+result.priority.toLowerCase()}>{result.priority}</strong><span>{t('Fonte fictícia','Mock source')} {result.source}</span></div><p>{suggestions[symptom]}</p><strong>{result.review?t('Encaminhar para revisão humana','Escalate for human review'):t('Registrar e acompanhar','Log and track')}</strong></div></div><a className="text-link" href={GH+'/supportops-ai'}>{t('Explorar o projeto original','Explore the original project')} <ArrowUpRight size={16} aria-hidden="true"/></a></section>
}
function UtilityLabs(){
 const [fg,setFg]=useState('#ffffff'),[bg,setBg]=useState('#102c40'),[spend,setSpend]=useState(metricInput('100',true)),[revenue,setRevenue]=useState(metricInput('350',true)),[clicks,setClicks]=useState(metricInput('200',true)),[conversions,setConversions]=useState(metricInput('12',true));
 const ratio=contrast(fg,bg),metrics=campaign(spend.value,revenue.value,clicks.value,conversions.value);
 return <section id="labs" className="section"><div className="section-heading"><div><h2>{t('Laboratórios web','Web labs')}</h2><p>{t('Experimente aplicações interativas e explore o código.','Try interactive applications and explore the code.')}</p></div></div><div className="lab-links">{projects.filter(p=>p.demo).map(p=><a key={p.slug} href={demoHref(p.demo!,lang)}><strong>{p.name}</strong><span>{p[lang]}</span><span className="text-link">{t('Experimentar','Try it')} <ArrowRight size={16} aria-hidden="true"/></span></a>)}</div><div className="utility-grid">
 <article className="utility"><h3>{t('Verificador de contraste','Contrast checker')}</h3><p>{t('Teste uma combinação de cores. Não equivale a auditoria integral WCAG.','Test a colour combination. Not a complete WCAG audit.')}</p><div className="colors"><label>{t('Texto','Text')} <input type="color" value={fg} onChange={e=>setFg(e.target.value)}/></label><label>{t('Fundo','Background')} <input type="color" value={bg} onChange={e=>setBg(e.target.value)}/></label></div><div className="contrast-preview" style={{color:fg,backgroundColor:bg}}>{t('Exemplo de texto','Sample text')}</div><output className="metric">{ratio.toFixed(2)}:1</output> <span>{ratio>=4.5?t('Atende AA para texto comum','Passes AA for normal text'):t('Não atende AA para texto comum','Does not pass AA for normal text')}</span></article>
 <article className="utility"><div className="farol-intro"><img src="assets/farol.webp" width="64" height="90" alt="Do alcance ao caixa — Método FAROL" loading="lazy"/><h3>{t('Método FAROL — métricas','FAROL Method — metrics')}</h3></div><p>{t('Simulação editorial de campanhas com valores fictícios. Não é promessa de receita.','Editorial campaign simulation with fictional values. No revenue promise.')}</p><div className="metric-inputs">{([[t('Investimento','Spend'),spend,setSpend,'0.01','decimal'],[t('Receita atribuída','Attributed revenue'),revenue,setRevenue,'0.01','decimal'],[t('Cliques','Clicks'),clicks,setClicks,'1','numeric'],[t('Conversões','Conversions'),conversions,setConversions,'1','numeric']] as const).map(([label,input,set,step,inputMode])=><label key={label}>{label}<input type="number" min="0" step={step} inputMode={inputMode} value={input.text} aria-invalid={!Number.isFinite(input.value)} onChange={e=>set(metricInput(e.currentTarget.value,e.currentTarget.validity.valid))}/></label>)}</div><div className="metric-results"><div><output>{metrics.roas===null?'—':metrics.roas.toFixed(2)+'×'}</output><span>ROAS</span></div><div><output>{metrics.rate===null?'—':metrics.rate.toFixed(1)+'%'}</output><span>{t('Conversão','Conversion')}</span></div></div></article></div></section>
}
function toggleProjectList(button:HTMLButtonElement,expanded:boolean,update:(open:boolean)=>void){
 const open=!expanded;
 flushSync(()=>update(open));
 if(!button.isConnected)return;
 const target=(open?document.getElementById('first-new-project'):null) ?? button;
 target.focus({preventScroll:true});
 target.scrollIntoView({block:open?'start':'nearest',inline:'nearest',behavior:'instant'});
}
function SearchFeedback({label,typing}:{label:string;typing:boolean}){
 const [announcement,setAnnouncement]=useState(label);
 useEffect(()=>{
  if(!typing){setAnnouncement(label);return}
  setAnnouncement('');
  const timer=setTimeout(()=>setAnnouncement(label),250);
  return ()=>clearTimeout(timer);
 },[label,typing]);
 const spoken=!typing||label===announcement?label:'';
 return <>
  <p className="results" aria-hidden="true">{label}</p>
  <span className="search-feedback" role="status" aria-atomic="true" translate="no" lang={en?'en':'pt-BR'}>{spoken}</span>
 </>;
}
function App(){
 const [query,setQuery]=useState(''),[category,setCategory]=useState('all'),[expanded,setExpanded]=useState(false);
 const filtered=useMemo(()=>filterProjects(projects,query,category),[query,category]);
 const searching=query.trim().length>0;
 const visible=expanded||searching||category!=='all'?filtered:filtered.slice(0,9);
 const resultCount=filtered.length===1
  ? t('1 projeto encontrado','1 project found')+' — '+filtered[0].name
  : visible.length<filtered.length
   ? t('Exibindo '+visible.length+' de '+filtered.length+' projetos','Showing '+visible.length+' of '+filtered.length+' projects')
   : filtered.length+' '+t('projetos encontrados','projects found');
 const resultLabel=searching && filtered.length>1
  ? resultCount+'. '+(filtered.length<=3
    ? filtered.map(p=>p.name).join(', ')
    : t('Primeiro resultado','First result')+' — '+filtered[0].name)
  : resultCount;
 return <><a className="skip" href="#main">{t('Pular para conteúdo','Skip to content')}</a><header><div className="shell navbar"><a className="brand" href={en?'en.html':'index.html'}><img className="brandmark" src="assets/logo.webp" width="36" height="36" alt=""/><span>Rafael Marques</span></a><nav aria-label={t('Navegação principal','Main navigation')}><a href="#sobre">{t('Sobre','About')}</a><a href="#projetos">{t('Projetos','Projects')}</a><a href="#competencias">{t('Competências','Skills')}</a><a href="#labs">Labs</a><a href="#contato">{t('Contato','Contact')}</a></nav><div className="nav-actions"><a className="language" lang={en?'pt-BR':'en'} href={en?'index.html':'en.html'}>{en?'PT':'EN'}</a><a className="language-zh" lang="zh-Hans" hrefLang="zh-Hans" href="zh.html" aria-label="简体中文">中文</a><ThemeToggle/></div></div></header>
 <main id="main" className="shell"><section className="hero"><div className="hero-copy"><div className="hero-status"><MapPin size={16} aria-hidden="true"/> {t('Belo Horizonte, MG · Brasil','Belo Horizonte, Brazil')}</div><h1>{t('Olá, eu sou Rafael.','Hi, I’m Rafael.')}<br/><span>{t('TI, IA e automação.','IT, AI and automation.')}</span></h1><p>{t('Atuo com perícia digital e desenvolvo software. No Trilha MG, uni essas duas experiências para registrar como a IA é usada no atendimento público.','I work in digital forensics and build software. My project Trilha MG brings both together to trace how AI is used in public services.')}</p><div className="hero-actions"><a href="#projetos" className="primary">{t('Ver projetos','View projects')} <ArrowDown size={17} aria-hidden="true"/></a><a href={LI} className="secondary">LinkedIn <ArrowUpRight size={16} aria-hidden="true"/></a><a href="assets/Curriculo_Publico_Rafael_Marques.pdf" className="text-link">{t('Currículo PDF','Résumé (PT)')} <ArrowUpRight size={16} aria-hidden="true"/></a></div></div><div className="portrait"><img src="./assets/rafael.webp" alt="Rafael Marques" width="640" height="640" fetchPriority="high"/></div></section>
 <section id="sobre" className="section about"><div><h2>{t('O caminho até aqui','The journey so far')}</h2><p>{t('No suporte aos usuários do TRF6, aprendi a registrar incidentes para que outra pessoa pudesse retomar o atendimento. Hoje, como perito judicial em informática, uso esse mesmo cuidado ao analisar arquivos e explicar minhas conclusões.','Supporting users at the Brazilian federal court TRF6 taught me to document incidents so another analyst could pick up where I left off. I take the same care when examining digital evidence and explaining my findings in court reports.')}</p></div><div className="about-aside"><BookOpen size={25} aria-hidden="true"/><h3>{t('Formação e interesses','Education and interests')}</h3><p>{t('Sou formado em Análise e Desenvolvimento de Sistemas, com estudos de pós-graduação em Gestão e Governança de TI. Busco oportunidades em desenvolvimento, IA aplicada e automação.','I hold a degree in Systems Analysis and Development and pursue postgraduate studies in IT Management and Governance. I am looking for roles in software development, applied AI and automation.')}</p><a className="text-link" href="#avaliacao-ia">{t('Testar o laboratório de IA','Try the AI lab')} <ArrowRight size={16} aria-hidden="true"/></a></div></section>
 <section className="section" id="competencias"><div className="section-heading"><div><h2>{t('Competências e aprendizagem','Skills & learning')}</h2><p>{t('Experiência profissional, ferramentas usadas em análise técnica e tecnologias em estudo.','Professional experience, technical analysis tools and technologies under study.')}</p></div></div><Skills en={en}/><details className="courses-details"><summary>{t('Cursos registrados','Recorded courses')} ({data.courses.length} {t('nomes distintos','distinct names')})</summary><ul>{data.courses.map(([pt,ens])=><li key={pt}>{en?ens:pt}</li>)}</ul><p className="note">{t('Cursos e atividades registrados, incluindo dez itens adicionais com conclusão comunicada pela DIO. Não equivalem a certificações profissionais independentes.','Recorded learning and activities, including ten additional completions confirmed by DIO. They are not independent professional certifications.')}</p></details></section>
 <section className="section" id="projetos"><div className="section-heading"><div><h2>{t('Projetos selecionados','Selected projects')}</h2><p>{t('Quatro projetos recentes e dois estudos históricos mostram minha evolução em desenvolvimento, IA, infraestrutura e segurança. Os laboratórios usam dados fictícios.','Four recent projects and two historical studies show my progression in development, AI, infrastructure and security. The labs use synthetic data.')}</p></div><a className="text-link" href={GH}>{t('Ver GitHub','View GitHub')} <ArrowUpRight size={16} aria-hidden="true"/></a></div><div className="featured-grid">{featuredIds.map(id=><ProjectCard key={id} project={projects.find(p=>p.slug===id)!} featured/>)}</div><TriageDemo/><EvaluationLab en={en}/>
 <div className="section-heading catalog-head"><div><h2>{t('Todos os projetos','All projects')}</h2><p>{projects.length} {t('projetos para explorar, incluindo laboratórios web:','projects to explore, including web labs:')} {projects.filter(p=>p.demo).length}</p></div></div><div className="catalog-controls"><label className="search-label" htmlFor="search">{t('Pesquisar por projeto ou tecnologia','Search by project or technology')}</label><input id="search" type="search" aria-controls="project-results" placeholder={t('Ex.: API, Python, automação','e.g. API, Python, automation')} value={query} onChange={e=>{setQuery(e.target.value);setExpanded(false)}}/><div className="filters" role="group" aria-label={t('Filtrar projetos','Filter projects')}>{['all',...Object.keys(data.categories)].map(c=><button key={c} aria-controls="project-results" aria-pressed={category===c} className={category===c?'active':''} onClick={()=>{setCategory(c);setExpanded(false)}}>{selectCategory(c)}</button>)}</div></div>
 <SearchFeedback label={resultLabel} typing={searching}/><div className="project-grid" id="project-results">{visible.map((p,i)=><ProjectCard key={p.slug} project={p} firstNew={expanded && !searching && category==="all" && i===9}/>)}</div>{filtered.length===0&&<div className="empty"><p>{t('Não encontrei projetos com esses filtros.','No projects match these filters.')}</p><button className="secondary" onClick={()=>{setQuery('');setCategory('all');setExpanded(false);document.getElementById('search')?.focus()}}>{t('Limpar filtros','Clear filters')}</button></div>}{!searching&&category==='all'&&filtered.length>9&&<button className="secondary show-more" aria-expanded={expanded} aria-controls="project-results" onClick={e=>toggleProjectList(e.currentTarget,expanded,setExpanded)}>{expanded?t('Mostrar menos','Show less'):t('Mostrar todos os projetos','Show all projects')}</button>}</section>
 <UtilityLabs/><section className="section"><div className="section-heading"><div><h2>{t('Estudos anteriores','Earlier study exercises')}</h2><p>{t('Exercícios preservados da minha trajetória de aprendizagem.','Exercises preserved from my learning journey.')}</p></div></div><div className="lab-links">{[['trilha-web','Trilha Web','Web fundamentals'],['interface-acessivel','Interface acessível','Accessible interface'],['service-desk','Service Desk','Service Desk']].map(([slug,pt,english])=><a key={slug} href={'historico/'+slug+'/'}><strong>{t(pt,english)}</strong><span className="text-link">{t('Abrir demonstração','Open demo')} <ArrowRight size={16} aria-hidden="true"/></span></a>)}</div></section><section id="contato" className="contact section"><div><h2>{t('Vamos conversar?','Let’s connect.')}</h2><p>{t('Estou aberto a vagas júnior em IA aplicada, automação e desenvolvimento, no Brasil ou em equipes internacionais. Disponibilidade presencial, híbrida e remota em Belo Horizonte e região metropolitana; nas demais localidades, exclusivamente remota.','I’m open to junior opportunities in applied AI, automation and development in Brazil and with international teams. Available for on-site, hybrid and remote work in Belo Horizonte and its metropolitan area; remote only elsewhere.')}</p></div><div className="contact-actions"><a className="primary" href={LI}>LinkedIn <ArrowUpRight size={16} aria-hidden="true"/></a><a className="secondary" href={GH}>GitHub <ArrowUpRight size={16} aria-hidden="true"/></a></div></section></main><footer className="shell footer"><span>© 2026 Rafael Marques</span><span>{t('Projetos educacionais com assistência de IA documentada.','Educational projects with documented AI assistance.')}</span><a href={GH+'/rafaelvsmarques.github.io'}>{t('Código do site','Website source')} <ArrowUpRight size={16} aria-hidden="true"/></a></footer></>
}
// Progressive enhancement: keep the generated, searchable HTML intact if the React bundle fails.
const mount=document.getElementById('react-root');
const legacy=document.getElementById('legacy-shell');
if(mount){
 try{
  flushSync(()=>createRoot(mount).render(<App/>));
  if(mount.querySelector('main')){
   (document.getElementById('react-style') as HTMLLinkElement|null)?.removeAttribute('media');
   const old=document.getElementById('legacy-style') as HTMLLinkElement|null;
   if(old) old.disabled=true;
   legacy?.remove(); mount.hidden=false;
   // Restore anchor links on direct visits after replacement.
   let anchor=''; try {anchor=decodeURIComponent(location.hash.slice(1))} catch { anchor='' }
   if(anchor) requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView());
  }
 }catch(error){console.error('Portfolio enhancement unavailable; original interface retained.',error);}
}
