export const T=(pt,en,zh)=>[pt,en,zh];
export const words={
 skip:T('Pular ao conteúdo','Skip to content','跳到内容'), home:T('Simular','Try it','开始模拟'), language:T('Idioma','Language','语言'), demo:T('Demonstração local','Local demonstration','本地演示'), disclaimer:T('Dados fictícios. Nenhum pagamento, token, operação real ou certificação.','Synthetic data. No payment, token, real transaction or certification.','虚构数据。不涉及真实支付、代币、交易或认证。'), run:T('Executar cenário','Run scenario','运行场景'), reset:T('Reiniciar','Reset','重置'), result:T('Resultado do cenário','Scenario result','场景结果'), empty:T('Execute o cenário para ver o resultado.','Run the scenario to see its result.','运行场景后查看结果。'), inputs:T('Configurar cenário','Configure scenario','配置场景'), invalid:T('Revise os valores dentro dos limites informados.','Check the values against the stated limits.','请检查输入值是否在范围内。'), details:["Como testar o exemplo", "Try this example", "操作示例"], sampleText:["De 100 kg de papel, recupere 80 kg. A taxa é de 80%, sobram 20 kg e o valor simulado é R$ 76.", "Check mass and value before closing a batch. Recovering 80 kg from 100 kg of paper leaves 20 kg and gives a simulated value of R$ 76. Recovery cannot exceed the received mass.", "核对每批材料的重量和估算价值。收到 100 公斤纸张并回收 80 公斤时，剩余 20 公斤，模拟价值为 76 雷亚尔。回收量不能超过接收量。"], sampleNote:["Comece com o cenário inicial e use apenas dados fictícios.", "Start from the initial state and use synthetic data only.", "请从初始状态开始，并仅使用模拟数据。"], noReal:T('Protótipo estático sem backend neste fluxo.','Static prototype; this workflow has no backend.','静态原型；此流程无后端。'), simulation:T('Simulação com dados fictícios','Simulation with synthetic data','使用模拟数据的演示'), evidence:T('Evidência local','Local evidence','本地证据')
};
export const langs=['pt-BR','en','zh-Hans'];
export function setup(render){let lang='pt-BR';try{lang=localStorage.getItem('rm-lang')||lang}catch{}const requested=new URLSearchParams(location.search).get('lang');if(langs.includes(requested))lang=requested;if(!langs.includes(lang))lang='pt-BR';const selector=document.querySelector('#language');function update(){document.documentElement.lang=lang;selector.value=lang;render(langs.indexOf(lang))}selector.addEventListener('change',()=>{lang=selector.value;
  try{localStorage.setItem('rm-lang',lang)}catch{}
  // Keep an explicit locale from a portfolio link in sync across reloads.
  const url=new URL(location.href);
  if(url.searchParams.has('lang')){
   url.searchParams.set('lang',lang);
   history.replaceState(history.state,'',url);
  }
  update()});update()}
