// Commercial positioning: hypotheses, not customer or market-validation claims.
const rows={
 rotaponte:[['Agências, operadores turísticos e comércio local','Travel agencies, tour operators and local merchants','旅行社、旅游运营商与本地商家'],['Conciliar benefícios, reservas e resgates sem criar moeda negociável.','Reconcile benefits, bookings and redemptions without creating a tradable currency.','核对优惠、预订及兑换，不发行可交易货币。'],['Medir taxa de resgate e divergências por reserva.','Measure redemption rate and discrepancies per booking.','衡量兑换率和每笔预订的差异。']],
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
