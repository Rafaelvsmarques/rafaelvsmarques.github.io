export type Lang='pt'|'en';
export type Category='ai'|'dev'|'sec'|'infra'|'data';
export interface Project {slug:string;name:string;category:string;pt:string;en:string;stack:string;source:string;demo:string|null}
export const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function filterProjects(projects:Project[], query:string,category:string) {
  const q=normalize(query);
  return projects.filter(p=>(category==='all'||p.category===category)&&normalize([p.name,p.pt,p.en,p.stack,p.slug].join(' ')).includes(q));
}
export function triage(impact:'individual'|'team'|'critical',symptom:'api'|'access'|'network') {
  return {priority:impact==='critical'?'P1':impact==='team'?'P2':'P3',review:impact==='critical',source: {api:'KB-003',access:'KB-001',network:'KB-002'}[symptom]};
}
export function contrast(a:string,b:string) {
  function lum(hex:string){const c=hex.slice(1).match(/../g)!.map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4); return .2126*c[0]+.7152*c[1]+.0722*c[2]}
  const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
}
// Preserve o valor digitado para não confundir campo vazio ou inválido com zero.
export function metricInput(text:string,valid:boolean):{text:string;value:number}{
  const value=text.trim()!==''&&valid?Number(text):NaN;
  return {text,value:Number.isFinite(value)?value:NaN};
}
export function campaign(spend:number,revenue:number,clicks:number,conversions:number){
  const validMoney=(value:number)=>Number.isFinite(value)&&value>=0;
  const validCount=(value:number)=>Number.isSafeInteger(value)&&value>=0;
  const roas=validMoney(spend)&&spend>0&&validMoney(revenue)?revenue/spend:null;
  const rate=validCount(clicks)&&clicks>0&&validCount(conversions)&&conversions<=clicks
    ?(conversions/clicks)*100:null;
  return {roas:roas!==null&&Number.isFinite(roas)?roas:null,rate};
}

export function demoHref(path:string,lang:Lang):string {
  if(!path.startsWith('demos/')) return path;
  return path+'?lang='+(lang==='en'?'en':'pt-BR');
}
