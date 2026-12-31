import {travelOffers} from './model.mjs?v=e12-qa3';
import {renderBrand} from './brand-view.mjs?v=e12-zh1';
import {words,T,setup} from './words.mjs?v=39c5fe4f0569';import {products} from './products.mjs?v=0a2f5aad91f3';import {initial,prepare,confirm} from './journey.mjs?v=e12-qa3';import {DemoApi} from './api.mjs?v=e12-session2';
const $=s=>document.querySelector(s),kind=document.body.dataset.product,p=products[kind];let ix=0,state=initial(kind),values={},busy=true,error=null,ready=false;const api=new DemoApi(kind);
const tr=a=>a[ix],el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const L={gross:T('Preço original','Original price','原价'),used:T('Desconto aplicado','Discount applied','已用优惠'),net:T('Total após desconto','Total after discount','折后合计'),cny:T('CNY ilustrativo','Illustrative CNY','人民币等值（示例）'),balance:T('Saldo previsto','Projected balance','预计余额'),received:T('Recebido','Received','接收'),recovered:T('Recuperado','Recovered','回收'),residual:T('Residual','Residual','残余'),rate:T('Taxa de recuperação','Recovery rate','回收率'),amount:T('Valor de material estimado','Estimated material value','估计材料价值'),total:T('Custo calculado','Calculated cost','计算成本'),difference:T('Diferença da fatura','Invoice difference','发票差额'),matched:T('Fatura confere','Invoice matches','发票一致'),mismatch:T('Requer revisão','Needs review','需要复核'),best:T('Melhor opção viável','Best feasible option','最佳可行方案'),none:T('Nenhuma oferta atende às restrições','No offer meets constraints','暂无符合条件的方案'),cost:T('Custo estimado','Estimated cost','估计成本'),time:T('Tempo estimado','Estimated time','估计时间'),integrity:T('Integridade do conteúdo','Content integrity','内容完整性'),signature:T('Assinatura de chave efêmera','Ephemeral-key signature','临时密钥签名'),revoked:T('Revogado','Revoked','已撤销'),valid:T('Resultado da regra local','Local rule result','本地规则结果'),yes:T('Sim','Yes','是'),no:T('Não','No','否'),accept:T('Íntegro, assinatura válida, não revogado','Intact, signature valid, not revoked','完整、签名有效且未撤销'),reject:T('Bloquear e revisar','Block and review','阻止并复核'),review:T('Aguardando confirmação','Awaiting confirmation','等待确认'),blocked:T('Bloqueado pela regra de negócio','Blocked by business rule','业务规则阻止'),confirmed:T('Registro simulado confirmado','Simulated record confirmed','模拟记录已确认'),history:T('Trilha desta sessão','Session audit trail','本次会话审计'),emptyHistory:T('Nenhum registro confirmado.','No confirmed records.','无已确认记录。'),id:T('Referência local','Local reference','本地编号'),hash:T('SHA-256 do registro','Record SHA-256','记录SHA-256'),wallet:T('Benefício disponível na sessão','Session reward balance','会话可用优惠'),limit:T('Simulação; confirmação não gera transação externa.','Simulation; confirmation creates no external transaction.','模拟确认不会产生外部交易。'),receipt:T('Baixar registro JSON','Download record JSON','下载记录JSON'),offers:T('Ofertas comparadas','Compared offers','比较方案'),provider:T('Fornecedor','Provider','供应商'),feasible:T('Atende restrições','Meets constraints','符合约束'),signed:T('A chave é criada nesta sessão; não é identidade de emissor real.','The key is generated in this session, not a real issuer identity.','密钥由当前会话生成，不代表真实签发方。')};
const modes={loading:T('Conectando à demonstração…','Connecting to demo…','正在连接演示模式…'),backend:T('API local · SQLite persistente','Local API · persistent SQLite','本地API · SQLite持久存储'),static:T('Modo estático · dados somente nesta página','Static mode · data on this page only','静态模式 · 数据仅保留在本页'),failed:T('Não foi possível iniciar. Recarregue ou execute o servidor local.','Could not start. Reload or run the local server.','无法启动。请刷新或运行本地服务器。'),request:T('Não foi possível concluir. Revise o cenário; no modo API, tente novamente ou recarregue.','Could not complete. Check the scenario; in API mode, retry or reload.','无法完成。请检查场景；API模式下请重试或刷新。'),verify:T('Conferir integridade no servidor','Verify integrity on server','在服务器核验完整性'),verified:T('Integridade verificada no servidor','Integrity verified on server','服务器已核验记录的完整性'),proof:T('Baixar prova Merkle local','Download local Merkle proof','下载本地Merkle证明'),bad:T('Falha de verificação ou conexão','Verification or connection failed','核验或连接失败'),history:T('Registros persistidos desta sessão de demonstração','Persisted records in this demo session','本次演示会话的持久化记录')};
const notices = {
 resetFailed: T('Não foi possível iniciar uma nova sessão. A sessão anterior continua aberta.',
  'Could not start a new session. The previous session is still open.',
  '无法启动新会话。原会话仍然有效。'),
 stale_quote: T('O saldo mudou. Calcule novamente e confira o novo total antes de confirmar.',
  'The balance changed. Recalculate and check the new total before confirming.',
  '余额已变动。请重新计算并核对新总价，然后再确认。'),
 draft_expired: T('O cálculo expirou após 10 minutos. Calcule novamente antes de confirmar.',
  'This calculation expired after 10 minutes. Recalculate before confirming.',
  '计算结果已超过 10 分钟的有效期。请重新计算后再确认。'),
 blocked_or_confirmed: T('Este cálculo já foi confirmado ou está bloqueado. Confira o histórico antes de continuar.',
  'This calculation is already confirmed or blocked. Check the history before continuing.',
  '该计算结果已确认或已被阻止。请先查看会话记录。'),
 refreshing: T('Atualizando a sessão…','Updating session…','正在更新会话…'),
 historyUnavailable: T('Não foi possível atualizar os registros da sessão. Recarregue a página para conferir o histórico.',
  'Session records could not be updated. Reload the page to check the history.',
  '无法更新会话记录。请刷新页面后查看记录。'),
 session_limit: T('Esta sessão atingiu o limite de 100 cálculos. Salve os registros e inicie uma nova sessão.',
  'This session reached 100 calculations. Save the records and start a new session.',
  '本次会话已达到 100 次计算的上限。请保存记录并开始新会话。')
};
const actions={rotaponte:T('Confirmar reserva e resgate simulados','Confirm simulated booking & redemption','确认模拟预订并抵扣优惠'),circular:T('Aceitar lote simulado','Accept simulated batch','接受模拟批次'),trade:T('Aprovar conciliação simulada','Approve simulated reconciliation','批准模拟对账'),compute:T('Reservar capacidade simulada','Reserve simulated capacity','预订模拟算力'),trust:T('Registrar aprovação local','Record local approval','记录本地批准')};
const fmt=(v,c='BRL')=>new Intl.NumberFormat(['pt-BR','en-US','zh-CN'][ix],{style:'currency',currency:c}).format(v/100);
function collect(){for(const f of p.fields){const x=$('#f-'+f.key);if(x)values[f.key]=x.value}}
function drawFields(){const box=$('#fields');box.replaceChildren();for(const f of p.fields){const w=el('div',undefined,'field'),lab=el('label',tr(f.name));lab.htmlFor='f-'+f.key;let inp;if(f.type==='select'){inp=el('select');for(const [v,n] of f.options){const o=el('option',tr(n));o.value=v;inp.append(o)}}else{inp=el('input');inp.type='number';inp.required=true;inp.min=f.min;inp.max=f.max;inp.step=1;inp.value=f.value}inp.id=lab.htmlFor;inp.name=f.key;if(values[f.key]!==undefined)inp.value=values[f.key];w.append(lab,inp);box.append(w)}bindCapacity()}
function metric(label,value){const d=el('div',undefined,'metric');d.append(el('small',tr(label)),el('strong',String(value)));return d}
let historyUnavailable = false;
function drawHistory(){
 const box=$('#history');
 box.replaceChildren();
 if(historyUnavailable){
  box.append(busy ? el('p',tr(notices.refreshing)) : el('p',tr(notices.historyUnavailable),'error'));
  return;
 }
 if(kind==='rotaponte')box.append(metric(L.wallet,fmt(state.balance)));if(!state.events.length){box.append(el('p',tr(L.emptyHistory)));return}
 for(const last of state.events.slice(-5).reverse()){const row=el('div',undefined,'trail-row');row.append(el('strong',last.id),el('p',tr(L.confirmed)),el('code',last.digest));box.append(row);
 if(api.mode==='backend'){const verify=el('button',tr(modes.verify),'secondary');verify.type='button';verify.onclick=async()=>{verify.disabled=true;try{const proof=await api.verify(last.id);verify.textContent=tr(proof.integrity_ok&&proof.membership_ok?modes.verified:modes.bad);if(proof.integrity_ok&&proof.membership_ok){let link=row.querySelector('.proof-link');if(!link){link=el('button',tr(modes.proof),'secondary proof-link');link.type='button';row.append(link)}link.onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(proof,null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download=kind+'-merkle-proof.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}}}catch{verify.textContent=tr(modes.bad)}finally{verify.disabled=false}};row.append(verify)}}
 const data=new Blob([JSON.stringify(state.events,null,2)],{type:'application/json'});const button=el('button',tr(L.receipt),'secondary');button.type='button';button.onclick=()=>{const url=URL.createObjectURL(data);const a=el('a');a.href=url;a.download=kind+'-demo-audit.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};box.append(button);
}
// Only a run of the current form can supply a result. Keep the session and its
// records intact, including when edits occur while a request is in flight.
let current=false;
const live=el('p',undefined,'sr');
live.id='scenario-status';
live.setAttribute('translate','no');
live.setAttribute('role','status');
live.setAttribute('aria-atomic','true');
$('#result').after(live);
for(const sel of ['#result','#history','#brand-figure']) $(sel)?.removeAttribute('aria-live');
const reread=el('button',undefined,'secondary');
reread.type='button';
reread.id='repeat-result';
reread.hidden=true;
reread.setAttribute('aria-controls',live.id);
$('#confirm').after(reread);
const manual=el('details'), heading=el('summary'), passage=el('p');
manual.id='read-result-text';
manual.hidden=true;
manual.setAttribute('translate','no');
passage.id='result-passage';
manual.append(heading,passage);
reread.after(manual);
const manualTitle=T('Texto para leitura manual','Read the result as text','查看结果文本（普通话）');
function updatePassage(){
 const hide=reread.hidden;
 const lang=['pt-BR','en','cmn-Hans'][ix];
 const phrase=hide?'':resultNotice('read')||'';
 const title=tr(manualTitle);
 if(hide||passage.lang!==lang||passage.textContent!==phrase)manual.open=false;
 manual.hidden=hide||!phrase;
 if(heading.textContent!==title)heading.textContent=title;
 if(manual.lang!==lang)manual.lang=lang;
 if(passage.lang!==lang)passage.lang=lang;
 if(passage.textContent!==phrase)passage.textContent=phrase;
}
const readLabel=T('Repetir resultado no leitor de tela','Repeat result for screen readers','用屏幕阅读器重读结果');
reread.addEventListener('click',()=>{
 if(!reread.hidden && !busy && ready && current && !error && state.draft?.result)announce('read');
});
let previousNotice='',noticeCount=0;
function clearNotice(){
 previousNotice='';noticeCount=0;
 if(live.textContent)live.replaceChildren();
}
function spokenDecimalZh(value){
 const [whole,fraction]=value.split('.');
 if(!fraction)return whole;
 return whole+'点'+fraction.replace(/[0-9]/g,digit=>'零一二三四五六七八九'[Number(digit)]);
}
function resultNotice(action){
 let msg;
 const d=current?state.draft:null;
 if(historyUnavailable && action==='confirm')msg=[error?tr(error):'',tr(notices.historyUnavailable)].filter(Boolean).join(' ');
 else if(error)msg=tr(error);
 else if(action==='reset')msg=tr(T('Sessão reiniciada.','Session reset.','会话已重置。'));
 else if(!d && action==='confirm' && state.draft?.status==='confirmed')msg=tr(T('Simulação anterior confirmada. Recalcule após a edição.','Previous simulation confirmed. Recalculate after editing.','上一项模拟已确认。修改后请重新计算。'));
 else if(!d)return;
 else if(d.status==='confirmed' && action!=='read')msg=tr(T('Simulação confirmada.','Simulation confirmed.','已确认模拟结果。'));
 else{
  const r=d.result;
  const money=v=>{
   const major=Math.floor(v/100),minor=v%100;
   if(ix===2)return spokenDecimalZh((v/100).toFixed(minor?2:0))+'巴西雷亚尔';
   if(ix===1)return (v/100).toFixed(minor?2:0)+' B R L';
   const real=tr(major===1?T(' real',' Brazilian real',' 巴西雷亚尔'):T(' reais',' Brazilian reais',' 巴西雷亚尔'));
   const cents=tr(minor===1?T(' centavo',major?' centavo':' Brazilian centavo',' 分'):T(' centavos',major?' centavos':' Brazilian centavos',' 分'));
   return (major||!minor?major+real:'')+(major&&minor?tr(T(' e ',' and ',' ')):'')+(minor?minor+cents:'');
  };
  if(kind==='rotaponte')msg=tr(T('Total de ','Total ','总计'))+money(r.net)+(ix===2?'。':'');
  if(kind==='circular'){
   const percent=new Intl.NumberFormat(['pt-BR','en-US','zh-CN'][ix],{style:'percent',maximumFractionDigits:1}).format(r.rate);
   msg=ix===2?'回收率为百分之 '+percent.replace(/%$/,'')+'。':tr(T('Recuperação de ','Recovery ',''))+percent;
  }
  if(kind==='trade')msg=r.matched?tr(T('Fatura confere.','Invoice matches.','发票金额一致。')):tr(T('Fatura divergente. Revise os valores.','Invoice mismatch. Check amounts.','发票金额不符。请核对金额。'));
  if(kind==='compute')msg=r.best?tr(T('Custo de ','Cost ','费用 '))+money(r.best.cost)+tr(T(' em ',' in ','，用时 '))+r.best.minutes+tr(r.best.minutes===1?T(' minuto.',' minute.',' 分钟。'):T(' minutos.',' minutes.',' 分钟。')):tr(T('Sem oferta. Revise orçamento e prazo.','No match. Check budget and deadline.','暂无可用方案。请核对预算和时限。'));
  if(kind==='trust')msg=tr(r.valid?T('Credencial aceita na simulação.','Credential accepted in this demo.','模拟凭证通过核验。'):r.revoked?T('Credencial revogada. Aprovação bloqueada.','Credential revoked. Approval blocked.','凭证已撤销，无法批准。'):T('Credencial alterada. Aprovação bloqueada.','Credential changed. Approval blocked.','凭证已被篡改，无法批准。'));
 }
 return msg;
}
function announce(action){
 let msg=resultNotice(action);
 if(!msg)return;
 if(action==='read'){
  const again=tr(T('Resultado. ','Result. ','结果。'));
  const text=live.textContent===msg ? again+msg : msg;
  live.replaceChildren(document.createTextNode(text));
  return;
 }
 noticeCount=previousNotice===msg?noticeCount+1:1;
 previousNotice=msg;
 if(noticeCount>1){
  const prefix=tr(T('Tentativa '+noticeCount+'. ','Attempt '+noticeCount+'. ','第 '+noticeCount+' 次。'));
  msg=prefix+msg;
 }
 live.replaceChildren(document.createTextNode(msg));
}

function invalidate(){ clearNotice();
 if(!current){
  if([notices.stale_quote,notices.draft_expired,notices.blocked_or_confirmed].includes(error)){error=null;drawResult()}
  return;
 }
 current=false;
 error=null;
 drawResult();
}
$('#fields').addEventListener('input',invalidate);
$('#fields').addEventListener('change',invalidate);
function drawResult(){
 const box=$('#result');
 box.replaceChildren();
 const d=current?state.draft:null;
 renderBrand(kind,ix,d?.result);
 document.dispatchEvent(new CustomEvent('rm-draft',{detail:{kind,draft:d||null,language:ix}}));
 const b=$('#confirm');
 const label=tr(readLabel);
 if(reread.textContent!==label)reread.textContent=label;
 reread.hidden=!ready||busy||!!error||!d?.result;
 live.lang=['pt-BR','en','zh-Hans'][ix];
 updatePassage();
 b.textContent=tr(actions[kind]);
 const canConfirm=ready && !busy && d?.status==='review';
 b.disabled=!canConfirm && document.activeElement!==b;
 b.setAttribute('aria-disabled',String(!canConfirm));
 const submitButton=$('#workflow button[type=submit]');
 submitButton.disabled=!ready;
 submitButton.setAttribute('aria-disabled',String(!ready||busy));
 const resetButton=$('#reset');
 resetButton.disabled=!ready;
 resetButton.setAttribute('aria-disabled',String(!ready||busy));
 $('#history-title').textContent=tr(api.mode==='backend'?modes.history:L.history);
 const statusText=tr(!ready?(error?modes.failed:modes.loading):modes[api.mode]);if($("#mode").textContent!==statusText)$("#mode").textContent=statusText;
 drawHistory();
 if(error)box.append(el('p',tr(error),'error'));
 if(!d){
  if(!error)box.append(el('p',tr(p.empty)));
  return;
 }
 const r=d.result;const banner=el('div',tr(L[d.status]),'status '+d.status);banner.setAttribute('data-state',d.status);box.append(banner,el('p',tr(L.id)+': '+d.id,'ref'));
 let rows=[];
 if(kind==='rotaponte')rows=[['gross',fmt(r.gross)],['used',fmt(r.used)],['net',fmt(r.net)],['cny',fmt(r.cny,'CNY')],['balance',fmt(r.balance)]];
 if(kind==='circular')rows=[['received',r.received+' kg'],['recovered',r.recovered+' kg'],['residual',r.residual+' kg'],['rate',(r.rate*100).toFixed(1)+'%'],['amount',fmt(r.amount)]];
 if(kind==='trade')rows=[['total',fmt(r.total)],['cny',fmt(r.cny,'CNY')],['difference',fmt(r.difference)],['valid',tr(r.matched?L.matched:L.mismatch)]];
 if(kind==='compute') {rows=[['best',r.best?r.best.id:tr(L.none)]];if(r.best)rows.push(['cost',fmt(r.best.cost)],['time',r.best.minutes+' min']);const tab=el('table',undefined,'offer-table');const thead=el('thead'),h=el('tr');for(const k of ['provider','cost','time'])h.append(el('th',tr(L[k])));thead.append(h);tab.append(thead);const tb=el('tbody');for(const a of r.all){const trr=el('tr');trr.append(el('td',a.id),el('td',fmt(a.cost)),el('td',a.minutes+' min'));if(r.best?.id===a.id)trr.className='chosen';tb.append(trr)}tab.append(tb);box.append(tab)}
 if(kind==='trust')rows=[['integrity',tr(r.integrity?L.yes:L.no)],['signature',tr(r.signature?L.yes:L.no)],['revoked',tr(r.revoked?L.yes:L.no)],['valid',tr(r.valid?L.accept:L.reject)]];
 const grid=el('div',undefined,'metric-grid');for(const [l,v] of rows)grid.append(metric(L[l],v));box.append(grid);if(d.digest)box.append(el('p',tr(L.hash)),el('code',d.digest));if(kind==='trust')box.append(el('p',tr(L.signed)));box.append(el('small',tr(L.limit)));
}
function render(i){if(i!==ix)clearNotice();collect();ix=i;document.title=p.name+' | '+tr(words.demo);for(const e of document.querySelectorAll('[data-w]'))e.textContent=tr(p[e.dataset.w] ?? words[e.dataset.w]);$('#name').textContent=p.name;$('#sector').textContent=tr(p.sector);$('#headline').textContent=tr(p.headline);$('#description').textContent=tr(p.description);$('#note').textContent=tr(p.note);$('#market').textContent=tr(p.market);$('#steps').replaceChildren(...p.steps.map((s,j)=>el('div',(j+1)+' · '+tr(s),'step')));drawFields();drawResult()}
$('#workflow button[type=submit]').addEventListener('click',e=>{if(busy||!ready)e.preventDefault()});
$('#workflow').addEventListener('submit',async e=>{
 e.preventDefault();
 if(busy||!ready)return;
 busy=true;collect();error=null;
 state={...state,draft:null};
 current=true;
 drawResult();
 try{
  state=api.mode==='backend'?await api.prepare(values):await prepare(state,values);
  historyUnavailable=false;
 }catch(err){
  if(!current){if(err.message==='session_limit')error=notices.session_limit;return;}
  const capacity=travelOffers.find(offer=>offer.id===values.offer)?.capacity;
  if(err.message==='range' && Number(values.people)>capacity){
   error=T('Este passeio aceita até '+capacity+' pessoas. Reduza o grupo ou escolha outro passeio.',
    'This tour is limited to '+capacity+' people. Reduce the group size or choose another tour.',
    '本行程最多接待 '+capacity+' 人。请减少人数或选择其他行程。');
  }else{
   error=err.message==='session_limit'?notices.session_limit:modes.request;
  }
 }
 finally{busy=false;drawResult();announce('calculate')}
});
$('#confirm').addEventListener('blur',e=>{
 const button=e.currentTarget;
 if(button.getAttribute('aria-disabled')==='true')button.disabled=true;
});
$('#confirm').addEventListener('click',async()=>{
 if(busy||!ready||!current||state.draft?.status!=='review')return;
 busy=true;error=null;drawResult();
 try{
  state=api.mode==='backend'?await api.confirm(state.draft):await confirm(state);
 }catch(err){
  if(api.mode==='backend' && ['stale_quote','draft_expired','blocked_or_confirmed'].includes(err.message)){
   // The server rejected this draft. A session read must not activate a draft from another tab.
   const stillReviewing=current;
   current=false;
   state={...state,draft:null};
   error=stillReviewing?notices[err.message]:null;
   historyUnavailable=true;
   drawResult();
   try{
    const latest=await api.readSession();
    state={...latest,draft:null};
    historyUnavailable=false;
   }catch{
    // Keep the stale balance hidden until a successful read, calculation or reset.
   }
  }else{
   // Unknown outcome (e.g. lost response). Keep the same draft for an idempotent retry.
   error=modes.request;
  }
 }
 finally{busy=false;drawResult();announce('confirm')}
});
$('#reset').addEventListener('click',async()=>{
 if(busy||!ready)return;
 busy=true;error=null;drawResult();
 try{
  const next=api.mode==='backend'?await api.reset():initial(kind);
  current=false;
  historyUnavailable=false;
  values={};
  state=next;
  $('#fields').replaceChildren();
  drawFields();
 }catch{error=notices.resetFailed}
 finally{busy=false;drawResult();announce('reset')}
});
setup(i=>{
 $('header .brand').setAttribute('aria-label',p.name+' · '+['Início','Home','首页'][i]);
 render(i);
});
(async()=>{try{const s=await api.init();if(s)state=s;ready=true}catch{error=modes.failed}finally{busy=false;drawResult()}})();

function bindCapacity(){
 const people=$('#f-people'),offer=$('#f-offer');
 const hint=el('p');hint.id='people-limit';people.after(hint);
 people.setAttribute('aria-describedby',hint.id);
 function sync(){
  people.setCustomValidity('');
  const n=travelOffers.find(o=>o.id===offer.value)?.capacity;
  if(!n)return;
  people.max=String(n);
  const tip=tr(T('Até '+n+' pessoas.','Up to '+n+' people.','最多 '+n+' 人。'));
  if(hint.textContent!==tip)hint.textContent=tip;
  const v=people.validity;
  const over=v.rangeOverflow && !v.stepMismatch && !v.badInput && !v.typeMismatch && !v.valueMissing && !v.rangeUnderflow;
  if(over)people.setCustomValidity(tr(T('Máximo de '+n+' pessoas. Reduza o grupo ou troque o passeio.','Up to '+n+' people. Reduce the group size or choose another tour.','本行程最多接待 '+n+' 人。请减少人数或选择其他行程。')));
  if(people.validity.valid)people.removeAttribute('aria-invalid');
  else people.setAttribute('aria-invalid','true');
  hint.className=v.rangeOverflow?'error':'';
 }
 sync();
 for(const field of [offer,people])for(const name of ['input','change'])field.addEventListener(name,sync);
}
{
 let last, frame=0;
 const inside=(el)=>{
   const b=el.getBoundingClientRect();
   return b.width>0 && b.height>0 && b.bottom>0 && b.top<innerHeight;
 };
 const reset=()=>{ cancelAnimationFrame(frame); frame=0; last=null; };
 function remember(){
   const el=document.activeElement;
   if(frame || (last && last.width!==innerWidth)) return;
   last=el?.matches('button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible,a[href]:focus-visible,textarea:focus-visible')
     ? {el,width:innerWidth,seen:inside(el)} : null;
 }
 document.addEventListener('focusin',()=>{reset();remember()});
 document.addEventListener('focusout',reset);
 window.addEventListener('scroll',remember,{passive:true});
 for(const type of ['wheel','touchstart','pointerdown']) window.addEventListener(type,reset,{passive:true});
 window.addEventListener('resize',()=>{
   if(!last) return;
   const {el,width,seen}=last;
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
     frame=0;
     if(width!==innerWidth && seen && el===document.activeElement && el.isConnected && el.matches(':focus-visible')){
       const box=el.getBoundingClientRect();
       if(box.height && box.height<=innerHeight && (box.top<0||box.bottom>innerHeight))
         el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
     }
     last=null;
     remember();
   })});
 });
}
