import { assessRetention } from './model.mjs?v=43b7f3d2fe64';
const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const body = document.querySelector('#rows');
function evaluate() {
  body.replaceChildren();
  try {
    const results = assessRetention(JSON.parse(document.querySelector('#records').value), document.querySelector('#reference').value);
    const reviewCount = results.filter(row => row.review).length;
    summary.textContent = reviewCount === 1 ? '1 registro para revisão' : reviewCount + ' registros para revisão';
    for (const item of results) {
      const row = document.createElement('tr');
      for (const field of [item.id, item.type, item.due, String(item.days), item.action]) {
        const cell = document.createElement('td'); cell.textContent = field; row.append(cell);
      }
      body.append(row);
    }
  } catch (error) { summary.textContent = error.message; }
}
form.addEventListener('submit', event => { event.preventDefault(); evaluate(); });
evaluate();
