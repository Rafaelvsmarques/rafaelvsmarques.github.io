// Offline salted Merkle commitments for four synthetic fields.
// Evidence of membership in a local root, NOT a ZK proof, credential verification or an on-chain transaction.
const enc=new TextEncoder();
const hex=a=>Array.from(new Uint8Array(a),x=>x.toString(16).padStart(2,'0')).join('');
const unhex=s=>{if(typeof s!=='string'||!/^([0-9a-f]{2})+$/.test(s))throw Error('hex');return Uint8Array.from(s.match(/../g),n=>parseInt(n,16))};
const digest=async a=>hex(await crypto.subtle.digest('SHA-256',a));
function concat(...a){const b=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){b.set(x,i);i+=x.length}return b}
const parent=(a,b)=>digest(concat(new Uint8Array([1]),unhex(a),unhex(b)));
const scopes={
 rotaponte:['benefit_cents','net_cents','travelers','offer'],
 circular:['recovered_kg','received_kg','residual_kg','value_cents'],
 trade:['matched','quote_cents','difference_cents','cny_cents'],
 compute:['profile','cost_cents','minutes','alternatives'],
 trust:['valid','integrity','signature','revoked']
};
const str=v=>typeof v==='string'&&v.length<=100||typeof v==='boolean'||typeof v==='number'&&Number.isSafeInteger(v);
const salt=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const leaf=(scope,index,field,value,nonce)=>digest(concat(new Uint8Array([0]),enc.encode(JSON.stringify(['rm-disclosure-v1',scope,index,field,value,nonce]))));
export function dataFor(kind,r){
 if(!r||!scopes[kind])throw Error('draft');
 let values;
 if(kind==='rotaponte')values=[r.used,r.net,r.people??0,r.offer??'synthetic'];
 if(kind==='circular')values=[r.recovered,r.received,r.residual,r.amount];
 if(kind==='trade')values=[r.matched,r.total,r.difference,r.cny];
 if(kind==='compute')values=[r.best?.id??'none',r.best?.cost??0,r.best?.minutes??0,r.all.length];
 if(kind==='trust')values=[r.valid,r.integrity,r.signature,r.revoked];
 if(!values.every(str))throw Error('invalid field');
 return values;
}
export async function createDisclosure(scope,values,index=0){
 const fields=scopes[scope];
 if(!fields||!Array.isArray(values)||values.length!==4||!values.every(str)||!Number.isInteger(index)||index<0||index>3)throw Error('input');
 const nonces=values.map(salt),leaves=await Promise.all(values.map((v,i)=>leaf(scope,i,fields[i],v,nonces[i])));
 const pair=await Promise.all([parent(leaves[0],leaves[1]),parent(leaves[2],leaves[3])]);
 const root=await parent(...pair);
 return {algorithm:'rm-disclosure-v1',scope,index,field:fields[index],value:values[index],salt:nonces[index],siblings:[leaves[index^1],pair[(index>>1)^1]],root};
}
export async function verifyDisclosure(proof,expectedRoot,expectedScope){
 try{
  const {algorithm,scope,index,field,value,salt,siblings,root}=proof;
  if(algorithm!=='rm-disclosure-v1'||scope!==expectedScope||!scopes[scope]||!Number.isInteger(index)||index<0||index>3||field!==scopes[scope][index]||!str(value)||!/^([0-9a-f]{32})$/.test(salt)||!Array.isArray(siblings)||siblings.length!==2||!siblings.every(v=>typeof v==='string'&&/^[0-9a-f]{64}$/.test(v))||typeof root!=='string'||!/^[0-9a-f]{64}$/.test(root)||root!==expectedRoot)return false;
  let h=await leaf(scope,index,field,value,salt);
  for(let n=0;n<2;n++){const s=siblings[n];h=(index>>n)&1?await parent(s,h):await parent(h,s)}
  return h===expectedRoot;
 }catch{return false}
}
export const disclosureFields=scopes;
