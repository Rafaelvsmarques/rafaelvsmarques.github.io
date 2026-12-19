import { validateRequest } from './model.mjs';

const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const list = document.querySelector('#error-list');
const preview = document.querySelector('#preview');
const keys = ['ticket', 'category', 'priority', 'description', 'synthetic'];

function submit(event) {
  event.preventDefault();
  list.replaceChildren(); preview.textContent = '';
  for (const key of keys) {
    const field = document.querySelector('#' + key);
    field.removeAttribute('aria-invalid');
    document.querySelector('#' + key + '-error').textContent = '';
  }
  const values = Object.fromEntries(keys.map(key => {
    const field = document.querySelector('#' + key);
    return [key, field.type === 'checkbox' ? field.checked : field.value];
  }));
  const result = validateRequest(values);
  if (result.valid) {
    summary.textContent = 'Simulação validada. Nenhum chamado foi enviado.';
    preview.textContent = JSON.stringify(result.request, null, 2);
  } else {
    const count = Object.keys(result.errors).length;
    summary.textContent = count === 1 ? 'Corrija 1 campo.' : 'Corrija ' + count + ' campos.';
    for (const [key, error] of Object.entries(result.errors)) {
      document.querySelector('#' + key).setAttribute('aria-invalid', 'true');
      document.querySelector('#' + key + '-error').textContent = error;
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + key; link.textContent = error;
      link.addEventListener('click', event => {
        event.preventDefault(); document.querySelector('#' + key).focus();
      });
      item.append(link); list.append(item);
    }
  }
  summary.focus();
}
form.addEventListener('submit', submit);
