import {createDisclosure,verifyDisclosure,dataFor,disclosureFields} from './disclosure.mjs';
const root=document.querySelector('#disclosure-case'), selector=document.querySelector('#language'), kind=document.body.dataset.product;
const langs=['pt-BR','en','zh-Hans'];
const T=(...a)=>a;
const copy={title:T('Laboratório Web3 · divulgação mínima','Web3 lab · minimal disclosure','Web3 实验 · 最小披露'),intro:T('Gere compromisso criptográfico com quatro campos sintéticos e divulgue apenas um. A prova é verificada contra uma raiz local previamente fixada. Não há blockchain, ZK nem integração BNB.','Commit to four synthetic fields and disclose only one. Verify against a previously pinned local root. No blockchain, ZK or BNB integration.','对四个模拟字段生成承诺，只披露其中一个，并依据预先固定的本地根验证。无区块链、零知识证明或BNB集成。'),field:T('Campo a revelar','Field to disclose','披露字段'),create:T('Gerar prova local','Create local proof','生成本地证明'),verify:T('Verificar contra raiz local','Verify against local root','依据本地根验证'),tamper:T('Testar adulteração','Test tampering','测试篡改'),download:T('Baixar prova JSON','Download JSON proof','下载JSON证明'),empty:T('Execute um cenário primeiro.','Run a scenario first.','请先运行场景。'),valid:T('Prova compatível com a raiz local.','Proof matches the local root.','证明与本地根匹配。'),invalid:T('Adulteração rejeitada.','Tampering rejected.','篡改已拒绝。'),error:T('Não foi possível verificar.','Verification could not complete.','无法验证。'),hidden:T('Três campos não divulgados; a prova não inclui seus valores ou sais.','Three fields undisclosed; proof omits their values and salts.','未披露三个字段；证明不包含其值或盐。'),limit:T('Um compromisso não comprova a veracidade dos dados, identidade do emissor ou validade comercial. A raiz não está ancorada externamente.','A commitment does not prove the truth of data, issuer identity, or commercial validity. Root is not externally anchored.','承诺不证明数据真实性、签发者身份或商业有效性。根未在外部锚定。')};
const names={benefit_cents:T('Benefício (centavos)','Reward (cents)','优惠（巴西分）'),net_cents:T('Total líquido (centavos)','Net total (cents)','净额（巴西分）'),travelers:T('Viajantes','Travellers','游客'),offer:T('Oferta','Offer','供给'),recovered_kg:T('Recuperado (kg)','Recovered (kg)','回收（公斤）'),received_kg:T('Recebido (kg)','Received (kg)','接收（公斤）'),residual_kg:T('Residual (kg)','Residual (kg)','残余（公斤）'),value_cents:T('Valor (centavos)','Value (cents)','估值（巴西分）'),matched:T('Conciliação','Reconciliation','对账状态'),quote_cents:T('Cotação (centavos)','Quote (cents)','报价（巴西分）'),difference_cents:T('Diferença (centavos)','Difference (cents)','差异（巴西分）'),cny_cents:T('CNY ilustrativo (centavos)','Illustrative CNY (cents)','模拟人民币（分）'),profile:T('Perfil','Profile','配置'),cost_cents:T('Custo (centavos)','Cost (cents)','成本（巴西分）'),minutes:T('Minutos','Minutes','分钟'),alternatives:T('Alternativas','Alternatives','备选方案'),valid:T('Válida no teste','Valid in test','测试有效'),integrity:T('Integridade','Integrity','完整性'),signature:T('Assinatura','Signature','签名'),revoked:T('Revogada','Revoked','已撤销')};
let draft=null,proof=null,anchor=null,message=null,busy=false,revision=0,index=0;
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const lang=()=>Math.max(0,langs.indexOf(selector.value));
const tr=a=>a[lang()];
if(root){
 const heading=el('h2'),intro=el('p'),label=el('label'),labelText=el('span'),select=el('select');
 heading.id='disclosure-heading';select.id='disclosure-field';label.htmlFor=select.id;
 label.append(labelText,select);
 const options=disclosureFields[kind].map((field,i)=>{
  const option=el('option');option.value=String(i);select.append(option);return {field,option};
 });
 const row=el('div',null,'actions'),empty=el('p'),evidence=el('div',null,'disclosure-evidence');
 const status=el('p','','proof-status'),limit=el('small');
 status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
 const visibleStatus=el('p','','proof-status');
 status.className='sr';root.replaceChildren(heading,intro,label,row,empty,evidence,visibleStatus,status,limit);
 const buttons=new Map();
 const labelIfChanged=(node,text)=>{if(node.textContent!==text)node.textContent=text};
 const created=T('Prova local criada.','Local proof created.','已生成本地证明。');
 function btn(key,fn){
  const b=el('button');b.type='button';b.id='disclosure-'+key;
  b.addEventListener('click',()=>{if(busy||b.disabled)return;return fn()});
  row.append(b);buttons.set(key,b);return b;
 }
 function clear(){
  revision++;busy=false;proof=null;anchor=null;message=null;
 }
 select.addEventListener('change',()=>{index=Number(select.value);clear();render()});
 btn('create',async()=>{busy=true;message=null;const rev=revision;render();try{const p=await createDisclosure(kind,dataFor(kind,draft.result),index);if(rev===revision){proof=p;anchor=p.root;message="created"}}catch{if(rev===revision)message='error'}finally{if(rev===revision){busy=false;render();status.textContent=visibleStatus.textContent}}});
 btn('verify',async()=>{busy=true;message=null;const rev=revision;render();try{const ok=await verifyDisclosure(proof,anchor,kind);if(rev===revision)message=ok?'valid':'error'}catch{if(rev===revision)message='error'}finally{if(rev===revision){busy=false;render();status.textContent=visibleStatus.textContent}}}).className='secondary';
 btn('tamper',async()=>{busy=true;message=null;const rev=revision;render();try{const changed={...proof,value:typeof proof.value==='boolean'?!proof.value:typeof proof.value==='number'?proof.value+1:proof.value+'!'};const ok=await verifyDisclosure(changed,anchor,kind);if(rev===revision)message=ok?'error':'invalid'}catch{if(rev===revision)message='error'}finally{if(rev===revision){busy=false;render();status.textContent=visibleStatus.textContent}}}).className='secondary';
 btn('download',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(proof,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download=kind+'-local-disclosure.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}).className='secondary';
 let shown;
 function render(){
  labelIfChanged(heading,tr(copy.title));labelIfChanged(intro,tr(copy.intro));
  labelIfChanged(labelText,tr(copy.field));labelIfChanged(limit,tr(copy.limit));
  for(const {field,option} of options)labelIfChanged(option,tr(names[field]));
  if(select.value!==String(index))select.value=String(index);
  select.disabled=!draft;
  row.setAttribute('aria-busy',String(busy));
  for(const [key,b] of buttons){
   labelIfChanged(b,tr(copy[key]));
   b.disabled=key==='create'?!draft:!proof;
   b.setAttribute('aria-disabled',String(busy||b.disabled));
  }
  empty.hidden=!!draft;
  labelIfChanged(empty,draft?'':tr(copy.empty));
  evidence.hidden=!proof;
  if(shown!==proof||evidence.lang!==selector.value){
   shown=proof;evidence.lang=selector.value;evidence.replaceChildren();
   if(proof)evidence.append(el('strong',tr(names[proof.field])+': '+String(proof.value)),el('small',tr(copy.hidden)),el('code',proof.root));
  }
  const text=message?tr(message==='created'?created:copy[message]):'';
  labelIfChanged(visibleStatus,text);
  if(!text)labelIfChanged(status,'');
 }
 document.addEventListener('rm-draft',e=>{
  const next=e.detail.draft;
  if(next?.id===draft?.id){draft=next;return}
  clear();draft=next;render();
 });
 selector.addEventListener('change',()=>{labelIfChanged(status,'');render()});
 render();
}
