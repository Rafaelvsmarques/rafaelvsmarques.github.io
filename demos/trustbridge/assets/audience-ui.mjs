// Commercial positioning: hypotheses, not customer or market-validation claims.
const rows={
 trust:[['Equipes de compliance, segurança e governança','Compliance, security and governance teams','合规、安全与治理团队'],['Conferir a integridade de uma informação sem divulgar os demais campos.','Check information integrity without disclosing other fields.','在不披露其他字段的情况下核验信息完整性。'],['Medir rejeição de adulterações e tempo de revisão.','Measure tamper rejection and review time.','衡量篡改拒绝率和审核时间。']]
};
const labels=[['Público a validar','Target audience to validate','待验证的目标用户'],['Valor proposto','Proposed value','拟提供的价值'],['Métrica de piloto','Pilot metric','试点指标']];
const title=['Hipótese de produto','Product hypothesis','产品假设'],note=['Público e métricas propostos; ainda sem clientes ou pilotos confirmados.','Proposed audience and metrics; no confirmed clients or pilots.','拟议用户与指标；尚无确认客户或试点。'],advanced=['Validação técnica e privacidade','Technical validation & privacy','技术验证与隐私'];
const host=document.querySelector('#audience-context'),sel=document.querySelector('#language'),kind=document.body.dataset.product;
if(host&&sel&&rows[kind]){
 const element=(tag,text,cls)=>{const x=document.createElement(tag);x.textContent=text;if(cls)x.className=cls;return x};
 function render(){
  const i=Math.max(0,['pt-BR','en','zh-Hans'].indexOf(sel.value));
  const grid=element('div','','audience-grid');
  rows[kind].forEach((r,j)=>{const item=element('div','','audience-item');item.append(element('strong',labels[j][i]),element('p',r[i]));grid.append(item)});
  host.replaceChildren(element('h2',title[i]),grid,element('small',note[i]));
  document.querySelector('#advanced-label').textContent=advanced[i];
 }
 sel.addEventListener('change',render);render();
}
