import { prepareRelease } from './model.mjs';
const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const report = document.querySelector('#report');
const preview = document.querySelector('#preview');
const download = document.querySelector('#download');
let csv = null;

function evaluate() {
  csv = null; download.disabled = true;
  report.replaceChildren(); preview.textContent = '';
  try {
    const result = prepareRelease(JSON.parse(document.querySelector('#records').value));
    const accepted = result.accepted === 1 ? '1 aceito' : result.accepted + ' aceitos';
    const rejected = result.rejected.length === 1 ? '1 rejeitado' : result.rejected.length + ' rejeitados';
    summary.textContent = accepted + ' · ' + rejected;
    for (const item of result.rejected) {
      const li = document.createElement('li');
      li.textContent = 'Linha ' + item.index + ': ' + item.reason;
      report.append(li);
    }
    preview.textContent = result.csv;
    // Require every record to pass before enabling the export.
    if (result.accepted > 0 && result.rejected.length === 0) {
      csv = result.csv; download.disabled = false;
    }
  } catch (error) { summary.textContent = error.message; }
}
form.addEventListener('submit', event => { event.preventDefault(); evaluate(); });
form.addEventListener('input', () => { csv = null; download.disabled = true; summary.textContent = 'Dados alterados. Valide novamente.'; preview.textContent = ''; report.replaceChildren(); });
download.addEventListener('click', () => {
  if (csv === null) return;
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url; link.download = 'tickets-demo.csv';
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
evaluate();
