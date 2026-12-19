import { assessChanges } from './model.mjs';

const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const report = document.querySelector('#report');

function render() {
  report.replaceChildren();
  try {
    const result = assessChanges(JSON.parse(document.querySelector('#changes').value));
    summary.textContent = result.eligible + ' de ' + result.total + ' com controles suficientes para revisão final';
    const list = document.createElement('ul');
    for (const row of result.rows) {
      const item = document.createElement('li');
      item.textContent = row.id + ' · Nota ' + row.score + ' · ' + row.action +
        (row.missing.length ? ' — Falta: ' + row.missing.join(', ') : '');
      list.append(item);
    }
    report.append(list);
  } catch (error) { summary.textContent = error.message; }
}
form.addEventListener('submit', event => { event.preventDefault(); render(); });
render();
