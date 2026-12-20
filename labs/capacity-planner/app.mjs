import { simulateCapacity } from './model.mjs?v=4aaef21eae71';

const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const report = document.querySelector('#report');
const fields = ['backlog','days','agents','hours','handlingMinutes','utilization','arrivals'];

function render() {
  report.replaceChildren();
  try {
    const inputs = Object.fromEntries(fields.map(id => [id, Number(document.getElementById(id).value)]));
    const result = simulateCapacity(inputs);
    summary.textContent = 'Estoque ao final: ' + result.finalBacklog;
    const info = document.createElement('p');
    info.textContent = 'Capacidade diária estimada: ' + result.capacity + '. Variação do estoque: ' + result.change + '.';
    const wrapper = document.createElement('div');
    wrapper.className = 'table-wrap';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role','region');
    wrapper.setAttribute('aria-label','Tabela de capacidade por dia');
    const table = document.createElement('table');
    const head = table.createTHead().insertRow();
    for (const label of ['Dia','Entradas','Concluídos','Pendentes']) {
      const th = document.createElement('th');
      th.scope = 'col'; th.textContent = label; head.append(th);
    }
    const body = table.createTBody();
    for (const day of result.timeline) {
      const row = body.insertRow();
      for (const value of [day.day,day.arriving,day.completed,day.backlog]) row.insertCell().textContent = value;
    }
    wrapper.append(table);report.append(info,wrapper);
  } catch (error) { summary.textContent = error.message; }
}
form.addEventListener('submit', event => { event.preventDefault(); render(); });
render();
