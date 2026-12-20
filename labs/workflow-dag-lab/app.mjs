import { planWorkflow, formatMinutes } from './model.mjs?v=dfc10c81e030';
const form=document.querySelector('#form'), input=document.querySelector('#input'), summary=document.querySelector('#summary'), details=document.querySelector('#details');
function run(){
  details.replaceChildren();summary.classList.remove('error');
  try{
    const plan=planWorkflow(JSON.parse(input.value));
    summary.textContent=`${formatMinutes(plan.duration)} min · ${plan.steps.length} ${plan.steps.length === 1 ? "etapa" : "etapas"}`;
    const table=document.createElement('table');
    const head=document.createElement('thead');const row=document.createElement('tr');
    for(const text of ['Etapa','Início','Fim','Caminho crítico']){const th=document.createElement('th');th.scope='col';th.textContent=text;row.append(th)}
    head.append(row);table.append(head);const tbody=document.createElement('tbody');
    for(const step of plan.steps){const tr=document.createElement('tr');for(const value of [step.id,formatMinutes(step.start),formatMinutes(step.end),step.critical?'Sim':'Não']){const td=document.createElement('td');td.textContent=value;tr.append(td)}tbody.append(tr)}
    table.append(tbody);
    const wrapper=document.createElement('div');
    wrapper.className='table-wrap';
    wrapper.tabIndex=0;
    wrapper.setAttribute('role','region');
    wrapper.setAttribute('aria-label','Tabela do plano de execução');
    wrapper.append(table);details.append(wrapper);
  }catch(error){summary.textContent=error.message;summary.classList.add('error')}
}
form.addEventListener('submit',e=>{e.preventDefault();run()});run();
