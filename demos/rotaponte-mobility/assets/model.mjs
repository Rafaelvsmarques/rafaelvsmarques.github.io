// Pure, deterministic domain logic. All quantities and prices are fixtures.
// Match the integrated API. Form values are decimal strings, never implicit zeroes.
const int=(n,min,max)=>{
 if(typeof n==='string' && /^[0-9]{1,12}$/.test(n)) n=Number(n);
 if(!Number.isInteger(n)||n<min||n>max)throw new Error('range');
 return n;
};
// Domain limits keep products within the safe integer range.
const fx=cents=>Math.floor((cents*130+50)/100);
const ceilRatio=(value,divisor)=>Math.floor((value+divisor-1)/divisor);
export const travelOffers=[{id:'culture',price:6500,benefit:300,capacity:8},{id:'food',price:4200,benefit:200,capacity:6},{id:'nature',price:9500,benefit:400,capacity:4}];
export function travel(offer,people,redeem,balance=600){
 const o=travelOffers.find(x=>x.id===offer);if(!o)throw Error('offer');
 const n=int(people,1,o.capacity),gross=o.price*n,used=redeem?Math.min(balance,o.benefit*n):0;
 return {gross,used,net:gross-used,cny:fx(gross-used),balance:balance-used,people:n,offer};
}
const materialRates={paper:95,plastic:180,metal:520};
export function circular(material,received,recovered){
 const x=int(received,1,10000),y=int(recovered,0,x);if(typeof material!=='string'||!Object.hasOwn(materialRates,material))throw Error('material');
 return {received:x,recovered:y,residual:x-y,rate:y/x,amount:y*materialRates[material]};
}
export function trade(units,unitPrice,shipping,invoice){
 const n=int(units,1,10000),p=int(unitPrice,1,1000000),s=int(shipping,0,1000000),i=int(invoice,0,1000000000);
 const total=n*p+s;if(total>1000000000)throw Error('range');
 return {total,cny:fx(total),difference:i-total,matched:i===total};
}
export const providers=[{id:'local',rate:240,speed:70},{id:'regional',rate:450,speed:135},{id:'batch',rate:160,speed:45}];
export function compute(tasks,budget,maxMinutes){
 const n=int(tasks,1,10000),b=int(budget,1,1000000),m=int(maxMinutes,1,10000);
 const all=providers.map(p=>({...p,minutes:ceilRatio(n*60,p.speed),cost:ceilRatio(n*p.rate,p.speed)}));
 const viable=all.filter(p=>p.cost<=b&&p.minutes<=m).sort((x,y)=>x.cost-y.cost||x.minutes-y.minutes);
 return {all,best:viable[0]||null};
}
export async function hash(value){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(value)));return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('')}
export async function issue(){const body={id:'DEMO-CRED-01',scope:'supplier-onboarding',issuer:'DEMO-ISSUER',holder:'DEMO-SUPPLIER'};return {body,hash:await hash(body)}}
export async function check(credential,revoked=false){return {integrity:(await hash(credential.body))===credential.hash,revoked,valid:!revoked&&(await hash(credential.body))===credential.hash}}
