// Educational sandbox: synthetic facts, ephemeral issuer and two mocked read-only
// providers. Never calls a wallet, RPC endpoint or a deployed contract.
import {createDisclosure} from './disclosure.mjs';
import {verifyIndependentDisclosure} from './signed-anchor.mjs';
import {verifyDualAnchor} from './dual-anchor.mjs';
const facts=Object.freeze({
 rotaponte:[2500,9500,2,'synthetic'],
 circular:[80,100,20,4000],
 trade:[true,35000,0,5000],
 compute:['synthetic-cpu',450,15,3],
 trust:[true,true,true,false]
});
const slots={rotaponte:'0x0',circular:'0x1',trade:'0x2',compute:'0x3',trust:'0x4'};
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const config={chainId:'0x61',address:'0x'+'12'.repeat(20),runtimeCode:'0x6001'};
function mockProvider(root,scope,block,trace){
 return {async request({method,params=[]}){
  trace.push(method);
  if(method==='eth_chainId'&&params.length===0)return config.chainId;
  if(method==='eth_getBlockByNumber'&&['finalized',block.number].includes(params[0])&&params[1]===false)return {...block};
  if(method==='eth_getCode'&&params[0]===config.address&&params[1]===block.number)return config.runtimeCode;
  if(method==='eth_getStorageAt'&&params[0]===config.address&&params[1]===slots[scope]&&params[2]===block.number)return '0x'+root;
  throw Error('unexpected mock request');
 }};
}
export async function runDualLab(scope,scenario='agree'){
 if(!Object.hasOwn(facts,scope)||!['agree','tamper','diverge','expired','revoked'].includes(scenario))throw Error('invalid lab scenario');
 const original=await createDisclosure(scope,facts[scope],0);
 const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
 const trustedKey=b64(await crypto.subtle.exportKey('spki',pair.publicKey));
 const now=Math.floor(Date.now()/1000),issuedAt=now-120,expiresAt=scenario==='expired'?now-1:now+600;
 const anchor={algorithm:'rm-anchor-v1',scope,root:original.root,issuedAt,expiresAt};
 anchor.signature=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},pair.privateKey,new TextEncoder().encode(JSON.stringify([anchor.algorithm,scope,anchor.root,issuedAt,expiresAt]))));
 const proof=scenario==='tamper'?{...original,value:typeof original.value==='boolean'?!original.value:typeof original.value==='number'?original.value+1:original.value+'!'}:original;
 const block={number:'0x12',hash:'0x'+'ab'.repeat(32),timestamp:'0x'+now.toString(16)};
 const traceA=[],traceB=[],aRoot=scenario==='revoked'?'0'.repeat(64):original.root;
 const bRoot=scenario==='diverge'?(original.root==='f'.repeat(64)?'e':'f').repeat(64):aRoot;
 const local=await verifyIndependentDisclosure(proof,anchor,trustedKey,scope);
 const result=await verifyDualAnchor({proof,signedAnchor:anchor,trustedKey,scope,providers:[mockProvider(aRoot,scope,block,traceA),mockProvider(bRoot,scope,block,traceB)],config});
 return {mode:'offline-simulation',scope,scenario,local,dual:result.valid,reason:result.valid?'verified':result.reason,
  mockCalls:traceA.length+traceB.length,methods:[...new Set([...traceA,...traceB])]};
}
