import { reviewDependencies } from './model.mjs?v=9b0f0b271515';

const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const report = document.querySelector('#report');

function render() {
  report.replaceChildren();
  try {
    const inventory = JSON.parse(document.querySelector('#packages').value);
    const result = reviewDependencies(inventory);
    summary.textContent = result.review === 1
      ? '1 componente exige revisão'
      : result.review + ' componentes exigem revisão';
    const list = document.createElement('ul');
    for (const row of result.rows) {
      const item = document.createElement('li');
      // textContent mantém a entrada como texto, mesmo que venha com caracteres HTML.
      item.textContent = row.component + ' — ' + row.dependency + ' — ' + row.license +
        ': ' + (row.eligible ? 'Elegível segundo a política fictícia' : row.issues.join('; '));
      list.append(item);
    }
    report.append(list);
  } catch (error) { summary.textContent = error.message; }
}
form.addEventListener('submit', event => { event.preventDefault(); render(); });
render();
