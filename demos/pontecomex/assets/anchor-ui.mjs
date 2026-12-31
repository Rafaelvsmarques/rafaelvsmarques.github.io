import {mountDualLab} from './dual-lab-ui.mjs?v=bf1ac56fa52f';
import {verificationState} from './verification-state.mjs';
import {verifyIndependentDisclosure} from './signed-anchor.mjs';
const host=document.querySelector('#independent-anchor'), selector=document.querySelector('#language'),scope=document.body.dataset.product;
const languages=['pt-BR','en','zh-Hans'];
const texts={
 title:['Verificação independente','Independent verification','独立验证'],
 intro:['Importe a prova e uma raiz assinada por um emissor de laboratório. A chave pública deve vir de uma fonte independente e confiável. Os dados ficam no navegador.','Import a proof and root signed by a lab issuer. Obtain the public key through a separate trusted channel. Data stays in the browser.','导入证明和实验签发者签署的根。公钥必须通过独立可信渠道获取。数据仅保留在浏览器。'],
 proof:['Prova JSON','JSON proof','JSON 证明'], anchor:['Raiz assinada JSON','Signed root JSON','已签名的根 JSON'], key:['Chave pública SPKI (base64url)','SPKI public key (base64url)','SPKI 公钥（base64url）'],
 check:['Verificar assinatura e prova','Verify signature and proof','验证签名和证明'], good:['Assinatura e inclusão verificadas para a chave informada; não prova identidade real.','Signature and membership verified for the supplied key; not real identity proof.','已按提供的公钥验证签名及成员关系；不证明真实身份。'],
 bad:['Não verificado: dados, chave, validade ou compromisso incorretos.','Not verified: wrong data, key, validity or commitment.','验证失败：数据、公钥、有效期或承诺不正确。'],
};
if(host){
 const fields={};const labels={};const tr=k=>texts[k][Math.max(0,languages.indexOf(selector.value))];
 const e=(tag,parent)=>{const el=document.createElement(tag);parent.append(el);return el};
 const title=e('h2',host),intro=e('p',host);title.id='independent-heading';
 const form=e('div',host);form.className='form';
 function field(parent,key,area=false){const l=e('label',parent);labels[key]=e('span',l);const f=e(area?'textarea':'input',l);f.id='independent-field-'+key;f.maxLength=8192;if(area)f.rows=3;else f.type='text';f.autocomplete='off';f.spellcheck=false;fields[key]=f}
 field(form,'proof',true);field(form,'anchor',true);field(form,'key');
 const signedBtn=e('button',form);signedBtn.type='button';
 const signedStatus=e('p',form);signedStatus.setAttribute('role','status');
 const signedState=verificationState();let pending=0;
 for(const field of Object.values(fields)){
  field.addEventListener('input',()=>{signedState.invalidate();pending=0;render()});
 }
 function render(){
  title.textContent=tr('title');
  intro.textContent=tr('intro');
  for(const k in labels)labels[k].textContent=tr(k);
  if(signedBtn.textContent!==tr('check'))signedBtn.textContent=tr('check');
  signedBtn.setAttribute('aria-disabled',String(!!pending));
  signedBtn.setAttribute('aria-busy',String(!!pending));
  const value=signedState.value?tr(signedState.value):'';
  if(signedStatus.textContent!==value)signedStatus.textContent=value;
 }
 const proof=()=>JSON.parse(fields.proof.value);
 signedBtn.addEventListener('click',async()=>{if(pending)return;const revision=signedState.begin();pending=revision;render();try{signedState.accept(revision,await verifyIndependentDisclosure(proof(),JSON.parse(fields.anchor.value),fields.key.value.trim(),scope)?'good':'bad')}catch{signedState.accept(revision,'bad')}finally{if(revision===pending){pending=0;render()}}});
 selector.addEventListener('change',render);render();mountDualLab(host,selector,scope);
}
