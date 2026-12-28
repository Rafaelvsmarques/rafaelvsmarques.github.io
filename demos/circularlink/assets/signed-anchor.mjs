import {verifyDisclosure} from './disclosure.mjs';
const scopes=new Set(['rotaponte','circular','trade','compute','trust']);
const dec=s=>{if(typeof s!=='string'||!/^[A-Za-z0-9_-]+$/.test(s)||s.length>256)throw Error('invalid key/signature');return Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))};
export async function verifySignedAnchor(anchor,trustedKey,scope,now=Math.floor(Date.now()/1000)){
 try{
  const {algorithm,scope:actual,root,issuedAt,expiresAt,signature}=anchor;
  if(algorithm!=='rm-anchor-v1'||actual!==scope||!scopes.has(scope)||typeof root!=='string'||!/^[a-f0-9]{64}$/.test(root)||/^0+$/.test(root)||![issuedAt,expiresAt,now].every(Number.isSafeInteger)||issuedAt<=0||expiresAt-issuedAt>86400||issuedAt>now||expiresAt<=now)return false;
  const sig=dec(signature);if(sig.length!==64)return false;
  const key=await crypto.subtle.importKey('spki',dec(trustedKey),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
  const payload=new TextEncoder().encode(JSON.stringify([algorithm,actual,root,issuedAt,expiresAt]));
  return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,sig,payload);
 }catch{return false}
}
export async function verifyIndependentDisclosure(proof,anchor,trustedKey,scope,now){
 return await verifySignedAnchor(anchor,trustedKey,scope,now)&&await verifyDisclosure(proof,anchor.root,scope);
}
