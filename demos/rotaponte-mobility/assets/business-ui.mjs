import {profiles,calculate,sensitivity} from './business-model.mjs';
import {langs} from './words.mjs?v=39c5fe4f0569';
const shape=profiles[document.body.dataset.product],section=document.querySelector('#business-case'),language=document.querySelector('#language');
if(shape&&section&&language){
 const T=(...a)=>a;
 const copy={
 title:T('Viabilidade comercial','Commercial viability','商业可行性'),
 intro:T('Teste premissas mensais de um serviço B2B. Os valores são hipóteses editáveis, não preços reais, demanda confirmada ou previsão de lucro. Não incluem tributos, capital inicial nem câmbio.','Explore monthly assumptions for a B2B service. Editable inputs are hypotheses, not real prices, confirmed demand or profit forecasts. Taxes, initial capital and FX are excluded.','测算B2B服务的月度假设。可编辑数值并非真实价格、已证实需求或利润预测；未计税费、初始资本及汇率。'),
 price:T('Receita por cliente (R$/mês)','Revenue per client (BRL/month)','每客户月收入（雷亚尔）'),
 variable:T('Custo variável por cliente (R$/mês)','Variable cost per client (BRL/month)','每客户月可变成本（雷亚尔）'),
 fixed:T('Custos fixos (R$/mês)','Fixed costs (BRL/month)','月固定成本（雷亚尔）'),
 run:T('Calcular cenário','Calculate scenario','计算场景'), reset:T('Restaurar hipóteses','Reset assumptions','恢复假设'),
 revenue:T('Receita mensal ilustrativa','Illustrative monthly revenue','模拟月收入'), contribution:T('Margem de contribuição','Contribution margin','边际贡献'),
 operating:T('Saldo operacional ilustrativo','Illustrative operating balance','模拟经营余额'), breakEven:T('Clientes para ponto de equilíbrio','Clients to break even','盈亏平衡客户数'),
 impossible:T('Não atingível nestas premissas','Not attainable under these assumptions','当前假设下无法达到'),
 scenarios:T('Sensibilidade ao volume de clientes','Sensitivity to client volume','客户数量敏感性'),
 scenario:T('Cenário','Scenario','场景'), clients:T('Clientes','Clients','客户'), less:T('Menor volume (60%)','Lower volume (60%)','较低规模（60%）'),base:T('Base','Base','基准'),more:T('Maior volume (140%)','Higher volume (140%)','较高规模（140%）'),
 invalid:T('Informe números inteiros de 0 a 1.000.000.','Enter whole numbers between 0 and 1,000,000.','请输入0至1,000,000之间的整数。')
 };
 let current={clients:shape.clients,price:shape.price,variable:shape.variable,fixed:shape.fixed};
 let lang=0;
 const tr=a=>a[lang];
 const el=(name,text,cls)=>{const e=document.createElement(name);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
 const fmt=n=>new Intl.NumberFormat(['pt-BR','en-US','zh-CN'][lang],{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(n);
 const labels=()=>({clients:tr(shape.unit),price:tr(copy.price),variable:tr(copy.variable),fixed:tr(copy.fixed)});
 const read=()=>Object.fromEntries(Object.keys(current).map(k=>[k,section.querySelector('[name="biz-'+k+'"]').valueAsNumber]));
 const live=el('p','','sr');
 live.setAttribute('role','status');live.setAttribute('aria-atomic','true');
 function output(action=''){
  if(live.textContent)live.replaceChildren();
  const result=section.querySelector('.business-results');result.replaceChildren();
  try{
   current=read();const d=calculate(current);
   const metrics=el('div',undefined,'business-metrics');
   for(const [label,value] of [[tr(copy.revenue),fmt(d.revenue)],[tr(copy.contribution),fmt(d.contribution)+' ('+(d.margin===null?'—':d.margin+'%')+')'],[tr(copy.operating),fmt(d.operating)],[tr(copy.breakEven),d.breakEven===null?tr(copy.impossible):String(d.breakEven)]]){
    const m=el('div',undefined,'metric');m.append(el('small',label),el('strong',value));metrics.append(m);
   }
   result.append(metrics,el('h3',tr(copy.scenarios)));
   const table=el('table',undefined,'offer-table'),head=el('thead'),row=el('tr');
   for(const title of [tr(copy.scenario),tr(copy.clients),tr(copy.operating)]){const th=el('th',title);th.scope='col';row.append(th)}head.append(row);table.append(head);
   const body=el('tbody');sensitivity(current).forEach((s,i)=>{const r=el('tr');r.append(el('td',tr([copy.less,copy.base,copy.more][i])),el('td',String(s.clients)),el('td',fmt(s.operating)));body.append(r)});table.append(body);result.append(table);
   if(action==='reset')live.textContent=tr(T('Hipóteses restauradas.','Assumptions reset.','假设已重置。'));
   if(action==='calculate'){
    const n=new Intl.NumberFormat(['pt-BR','en-US','zh-CN'][lang],{maximumFractionDigits:2}).format(d.operating);
    live.textContent=tr(copy.operating)+' '+n+tr(T(Math.abs(d.operating)===1?' real':' reais',' B R L',' 巴西雷亚尔'));
   }
  }catch{result.append(el('p',tr(copy.invalid),'error'));if(action)live.textContent=tr(copy.invalid)}
 }
 let heading,intro,run,reset;const fieldLabels={};
 function render(){
  lang=Math.max(0,langs.indexOf(language.value));
  if(section.querySelector('.business-form')){
   heading.textContent=tr(copy.title);intro.textContent=tr(copy.intro);
   for(const [k,v] of Object.entries(labels()))fieldLabels[k].textContent=v;
   run.textContent=tr(copy.run);reset.textContent=tr(copy.reset);output();return;
  }
  section.replaceChildren();
  heading=el('h2',tr(copy.title));heading.id='business-heading';intro=el('p',tr(copy.intro));section.append(heading,intro);
  const form=el('form',undefined,'business-form');
  for(const [k,v] of Object.entries(labels())){const label=el('label');fieldLabels[k]=el('span',v);label.append(fieldLabels[k]);const input=el('input');input.type='number';input.name='biz-'+k;input.min='0';input.max='1000000';input.step='1';input.required=true;input.value=Number.isFinite(current[k])?current[k]:shape[k];label.append(input);form.append(label)}
  const actions=el('div',undefined,'actions');run=el('button',tr(copy.run));reset=el('button',tr(copy.reset),'secondary');
  run.type='submit';reset.type='button';actions.append(run,reset);form.append(actions);
  form.addEventListener('submit',e=>{e.preventDefault();output('calculate')});reset.addEventListener('click',()=>{current={clients:shape.clients,price:shape.price,variable:shape.variable,fixed:shape.fixed};
   for(const [key,value] of Object.entries(current))form.querySelector('[name="biz-'+key+'"]').value=String(value);
   output('reset')});
  const result=el('div',undefined,'business-results');section.append(form,result,live);output();
 }
 language.addEventListener('change',()=>{try{current=read()}catch{}render()});render();
}
