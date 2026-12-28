// Commercial positioning: hypotheses, not customer or market-validation claims.
const rows={
 trade:[['Importadores, exportadores e pequenas empresas','Importers, exporters and small businesses','进口商、出口商及小型企业'],['Comparar cotações e detectar diferenças documentais no comércio Brasil–China.','Compare quotes and flag document discrepancies in Brazil–China trade.','比较巴中贸易报价并识别单据差异。'],['Medir divergências detectadas e tempo de conferência.','Measure detected discrepancies and review time.','衡量发现的差异和审核时间。']],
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
