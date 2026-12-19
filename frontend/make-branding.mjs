import {writeFileSync,mkdirSync} from 'node:fs';
import {siPython,siSqlite,siLinux,siGit,siGithub,siReact,siTypescript,siJavascript,siFastapi,siDocker,siOllama,siVite} from 'simple-icons';
const groups=[
 {label:'ANÁLISE TÉCNICA / TECHNICAL ANALYSIS',color:'#70dfc2',icons:[siPython,siSqlite,siLinux,siGit]},
 {label:'PROJETOS WEB / WEB LEARNING',color:'#83b5ff',icons:[siReact,siTypescript,siJavascript,siVite]},
 {label:'IA E INTEGRAÇÃO / AI & INTEGRATION STUDY',color:'#dcadff',icons:[siFastapi,siDocker,siOllama,siGithub]}
];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const content=groups.map((g,i)=>{let y=28+i*95;return `<g><rect x="18" y="${y}" width="744" height="83" rx="14" fill="#162943" stroke="#34536f"/><text x="34" y="${y+21}" fill="${g.color}" font-size="12" font-weight="700" letter-spacing="1">${esc(g.label)}</text>${g.icons.map((ic,j)=>{let x=34+j*180;return `<rect x="${x}" y="${y+31}" width="166" height="40" rx="8" fill="#223d58"/><g transform="translate(${x+9} ${y+40}) scale(.84)"><path fill="#${ic.hex==='000000'?'E2E8F0':ic.hex}" d="${ic.path}"/></g><text x="${x+38}" y="${y+56}" font-size="13.5" fill="#f6f8ff" font-weight="600">${esc(ic.title)}</text>`}).join('')}</g>`}).join('');
mkdirSync('../branding',{recursive:true});
writeFileSync('../branding/stack.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 320" role="img" aria-labelledby="title desc"><title id="title">Competências técnicas e tecnologias em estudo</title><desc id="desc">Análise técnica: Python, SQLite, Linux e Git. Projetos web: React, TypeScript, JavaScript e Vite. IA e integração em estudo: FastAPI, Docker, Ollama e GitHub.</desc><rect width="780" height="320" rx="22" fill="#0c1b31"/><g font-family="system-ui,Segoe UI,sans-serif">${content}</g></svg>`);
