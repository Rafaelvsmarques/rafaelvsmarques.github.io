import {travel,circular,trade,compute,hash} from './model.mjs?v=e12-qa3';
const allowed=['circular'];
export const initial=kind=>{
 if(!allowed.includes(kind))throw Error('kind');
 return {kind,balance:600,events:[],draft:null,sequence:0};
};
// Ephemeral signing key: never persisted or presented as a real issuer identity.
export async function credential(caseName) {
 if(!['valid','tampered','revoked'].includes(caseName))throw Error('case');
 const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
 const body={id:'DEMO-VC-01',issuer:'DEMO-ISSUER',holder:'DEMO-SUPPLIER',claim:'supplier-onboarding',scope:'synthetic'};
 const canonical=JSON.stringify(body),sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},pair.privateKey,new TextEncoder().encode(canonical));
 const digest=await hash(body);
 if(caseName==='tampered')body.holder='DEMO-ALTERED';
 const signature=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},pair.publicKey,sig,new TextEncoder().encode(JSON.stringify(body)));
 const integrity=(await hash(body))===digest,revoked=caseName==='revoked';
 return {integrity,signature,revoked,valid:integrity&&signature&&!revoked,digest,algorithm:'ECDSA P-256 / SHA-256'};
}
export async function prepare(state,values){
 if(!state||!allowed.includes(state.kind))throw Error('state');
 let result,eligible=true;
 switch(state.kind){
  case 'circular': result=circular(values.material,values.received,values.recovered);eligible=result.recovered>0;break;
 }
 const id='DEMO-'+state.kind.toUpperCase()+'-'+String(state.sequence+1).padStart(3,'0');
 const draft={id,result,eligible,status:eligible?'review':'blocked'};
 return {...state,sequence:state.sequence+1,draft};
}
export async function confirm(state){
 const d=state.draft;
 if(!d||d.status!=='review'||!d.eligible)throw Error('blocked');
 if(state.events.some(e=>e.id===d.id))throw Error('duplicate');
 if(state.kind==='rotaponte' && (d.result.used>state.balance||d.result.balance!==state.balance-d.result.used))throw Error('balance');
 const event={id:d.id,product:state.kind,outcome:'local-approved',data:d.result};
 const digest=await hash(event);
 return {...state,balance:state.kind==='rotaponte'?d.result.balance:state.balance,draft:{...d,status:'confirmed',digest},events:[...state.events,{...event,digest}]};
}
