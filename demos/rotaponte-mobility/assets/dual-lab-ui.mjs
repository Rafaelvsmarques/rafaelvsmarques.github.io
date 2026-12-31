import {runDualLab} from './dual-lab.mjs';
const labels={
 title:['Comparar assinatura local e registro compartilhado','Compare local signature and shared registry','比较本地签名与共享注册表'],
 intro:['Laboratório totalmente offline: fatos fictícios, emissor efêmero e dois provedores simulados. Compare a assinatura local com uma consulta a registros simulados. Nenhuma rede, carteira, transação ou integração BNB real.','Fully offline lab: synthetic facts, an ephemeral issuer and two simulated providers. Compare local signature validation with simulated registry reads. No network, wallet, transaction or real BNB integration.','完全离线实验：模拟事实、临时签发者和两个模拟提供方。比较本地签名验证与模拟注册表查询。无真实网络、钱包、交易或BNB集成。'],
 scenario:['Cenário de teste','Test scenario','测试场景'],
 agree:['Registros concordam','Registries agree','注册表一致'],
 tamper:['Dado alterado','Tampered fact','数据被篡改'],
 diverge:['Provedores divergem','Providers disagree','提供方不一致'],
 expired:['Assinatura expirada','Expired signature','签名过期'],
 revoked:['Raiz retirada','Root withdrawn','根已撤回'],
 run:['Executar comparação offline','Run offline comparison','执行离线比较'],
 local:['Assinatura e prova local','Local signature and proof','本地签名及证明'],
 dual:['Assinatura + dois registros simulados','Signature + two simulated registries','签名及两个模拟注册表'],
 count:['Consultas simuladas','Mock requests','模拟请求次数'],
 ok:['Compatível no laboratório','Matches in lab','实验中匹配'],
 bad:['Rejeitado no laboratório','Rejected in lab','实验中已拒绝'],
 error:['Não foi possível executar o laboratório local.','Could not run the local lab.','无法运行本地实验。'],
 pending:['Executando…','Running…','执行中…'],
 insight:['A assinatura pode continuar válida após a retirada de uma raiz, enquanto a consulta simulada rejeita. Em produção, isso exigiria fontes independentes, revogação confiável e um contrato compilado e avaliado.','A signature may remain valid after a root is withdrawn, while simulated registry reads reject it. Production would require independent sources, reliable revocation, and a compiled and reviewed contract.','根撤回后签名可能仍然有效，而模拟查询会拒绝。生产使用需要独立来源、可靠撤销机制以及经编译和审查的合约。']
};
const languages=['pt-BR','en','zh-Hans'];
export function mountDualLab(parent,selector,scope){
 const el=(tag,into)=>{const n=document.createElement(tag);into.append(n);return n};
 const section=el('section',parent);section.className='panel dual-lab';section.id='dual-lab';
 const heading=el('h3',section);heading.id='dual-lab-heading';section.setAttribute('aria-labelledby',heading.id);
 const intro=el('p',section),label=el('label',section),labelText=el('span',label),select=el('select',label);select.id='dual-lab-scenario';
 const scenarios=['agree','tamper','diverge','expired','revoked'];
 const opts=scenarios.map(value=>{const o=el('option',select);o.value=value;return o});
 const action=el('button',section);action.type='button';action.id='dual-lab-run';
 const output=el('div',section);output.id='dual-lab-output';const live=el('p',section);live.className='sr';live.setAttribute('role','status');live.setAttribute('aria-atomic','true');
 const insight=el('p',section);
 let result=null,busy=false,error=false,rev=0;
 const tr=k=>labels[k][Math.max(0,languages.indexOf(selector.value))];
 function render(){
  heading.textContent=tr('title');intro.textContent=tr('intro');labelText.textContent=tr('scenario');opts.forEach((o,i)=>o.textContent=tr(scenarios[i]));if(action.textContent!==tr('run'))action.textContent=tr('run');
  action.setAttribute('aria-disabled',String(busy));output.setAttribute('aria-busy',String(busy));insight.textContent=tr('insight');
  if(live.textContent)live.replaceChildren();output.replaceChildren();
  if(busy){output.textContent=tr('pending');return}
  if(error){output.textContent=tr('error');return}
  if(!result)return;
  const dl=el('dl',output);dl.className='dual-lab-result';
  for(const [key,value] of [['local',tr(result.local?'ok':'bad')],['dual',tr(result.dual?'ok':'bad')],['count',String(result.mockCalls)]]){el('dt',dl).textContent=tr(key);el('dd',dl).textContent=value}
  output.dataset.result=result.dual?'accepted':'rejected';
 }
 select.addEventListener('change',()=>{++rev;busy=false;result=null;error=false;delete output.dataset.result;render()});
 selector.addEventListener('change',render);
 action.addEventListener('click',async()=>{if(busy)return;const token=++rev;busy=true;result=null;error=false;delete output.dataset.result;render();try{const value=await runDualLab(scope,select.value);if(token===rev)result=value}catch{if(token===rev)error=true}finally{if(token===rev){
   busy=false;render();
   live.textContent=error?tr('error'):[tr('local'),tr(result.local?'ok':'bad'),tr('dual'),tr(result.dual?'ok':'bad')].join('. ');
  }}});
 render();
}
