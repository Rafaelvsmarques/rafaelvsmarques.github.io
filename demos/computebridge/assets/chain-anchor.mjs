// Read-only EIP-1193 adapter. No account request, signing, chain switching or broadcasting.
import {verifyDisclosure} from './disclosure.mjs';
const scopes=Object.freeze({rotaponte:0,circular:1,trade:2,compute:3,trust:4});
const address=/^0x[0-9a-fA-F]{40}$/;
const blockNumber=/^0x(?:0|[1-9a-f][0-9a-f]*)$/i;
const word=/^0x[0-9a-fA-F]{64}$/;
const code=/^0x(?:[0-9a-fA-F]{2})+$/;
export async function requestWithDeadline(provider,method,params=[],timeoutMs=7000){
 if(!Number.isInteger(timeoutMs)||timeoutMs<1||timeoutMs>30000)throw Error('invalid request timeout');
 let timer;
 try{return await Promise.race([Promise.resolve().then(()=>provider.request({method,params})),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('provider request timeout')),timeoutMs)})])}
 finally{clearTimeout(timer)}
}
const call=(provider,method,params=[])=>requestWithDeadline(provider,method,params);
const MAX_FINALITY_AGE_SECONDS=300;
function blockTime(block){if(!blockNumber.test(block?.timestamp))throw Error('invalid finalized timestamp');const time=Number(BigInt(block.timestamp));if(!Number.isSafeInteger(time))throw Error('invalid finalized timestamp');return time}
export async function readChainAnchor(provider,config,scope){
 if(!provider||typeof provider.request!=='function'||!Object.hasOwn(scopes,scope)||!address.test(config?.address)||!code.test(config?.runtimeCode)||config.chainId!=='0x61')throw Error('invalid trusted configuration');
 if(config.runtimeCode.length>50000)throw Error('runtime code too large');
 if(await call(provider,'eth_chainId')!=='0x61')throw Error('wrong network: BSC Testnet only');
 const block=await call(provider,'eth_getBlockByNumber',['finalized',false]);
 if(!blockNumber.test(block?.number)||!word.test(block?.hash))throw Error('invalid finalized block');
 const timestamp=blockTime(block),now=Math.floor(Date.now()/1000);
 if(timestamp>now+30||now-timestamp>MAX_FINALITY_AGE_SECONDS)throw Error('finalized block stale or future dated');
 const deployed=await call(provider,'eth_getCode',[config.address,block.number]);
 if(typeof deployed!=='string'||deployed.toLowerCase()!==config.runtimeCode.toLowerCase())throw Error('untrusted contract runtime');
 const root=await call(provider,'eth_getStorageAt',[config.address,'0x'+scopes[scope].toString(16),block.number]);
 if(!word.test(root)||/^0x0{64}$/i.test(root))throw Error('missing or revoked root');
 const check=await call(provider,'eth_getBlockByNumber',[block.number,false]);
 if(check?.number!==block.number||check?.hash?.toLowerCase()!==block.hash.toLowerCase()||blockTime(check)!==timestamp||await call(provider,'eth_chainId')!=='0x61')throw Error('chain or block changed');
 if(Math.floor(Date.now()/1000)-timestamp>MAX_FINALITY_AGE_SECONDS)throw Error('finalized block stale during query');
 return {scope,root:root.slice(2).toLowerCase(),chainId:97,address:config.address,blockNumber:block.number,blockHash:block.hash,finality:'provider-reported-finalized',timestamp};
}
export async function verifyChainDisclosure(provider,config,proof,scope){
 const anchor=await readChainAnchor(provider,config,scope);
 return {anchor,valid:await verifyDisclosure(proof,anchor.root,scope)};
}

// Optional independent-provider gate for future deployments. Never requests accounts.
// Exact finalized checkpoint agreement is conservative: asynchronous heads may fail.
export async function readChainAnchorQuorum(providers,config,scope){
 if(!Array.isArray(providers)||providers.length!==2||providers[0]===providers[1])throw Error('two distinct provider interfaces required');
 const [a,b]=await Promise.all(providers.map(p=>readChainAnchor(p,config,scope)));
 for(const key of ['scope','root','chainId','address','blockNumber','blockHash','timestamp']){
  if(String(a[key]).toLowerCase()!==String(b[key]).toLowerCase())throw Error('provider disagreement');
 }
 return {...a,finality:'two-provider-reported-finalized'};
}
export async function verifyChainDisclosureQuorum(providers,config,proof,scope){
 const anchor=await readChainAnchorQuorum(providers,config,scope);
 return {anchor,valid:await verifyDisclosure(proof,anchor.root,scope)};
}
