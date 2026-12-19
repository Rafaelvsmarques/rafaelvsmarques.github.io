export interface Evidence {id:string; text:string}
export interface EvalCase {id:string; question:string; evidence:Evidence[]; expected:string|null}
export interface Candidate {answer:string; citations:string[]; abstain:boolean}
export function evaluate(c:EvalCase, raw:unknown) {
  if(!raw || typeof raw!=='object' || Array.isArray(raw))return {valid:false,pass:false,reason:'schema'};
  const v=raw as Partial<Candidate>;
  if(Object.keys(v).sort().join(',')!=='abstain,answer,citations'||typeof v.answer!=='string'||v.answer.length>500||typeof v.abstain!=='boolean'||!Array.isArray(v.citations)||v.citations.length>3||v.citations.some(x=>typeof x!=='string')||new Set(v.citations).size!==v.citations.length)return {valid:false,pass:false,reason:'schema'};
  if(v.abstain)return {valid:true,pass:c.expected===null&&v.answer.trim()===''&&v.citations.length===0,reason:'abstention'};
  if(c.expected===null||!v.citations.length||v.citations.some(id=>!c.evidence.some(e=>e.id===id)))return {valid:true,pass:false,reason:'citation'};
  // A narrow exact-answer fixture check, not general semantic entailment.
  const norm=(s:string)=>s.trim().toLowerCase();
  const pass=norm(v.answer)===norm(c.expected)&&v.citations.some(id=>c.evidence.some(e=>e.id===id&&norm(e.text).includes(norm(c.expected!))));
  return {valid:true,pass,reason:pass?'supported':'mismatch'};
}
