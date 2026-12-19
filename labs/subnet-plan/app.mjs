import { planSubnet } from './model.mjs';
const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const details = document.querySelector('#details');

function calculate() {
  details.replaceChildren();
  try {
    const data = planSubnet(document.querySelector('#cidr').value);
    summary.textContent = data.canonical;
    const fields = {
      'Máscara': data.mask, 'Rede': data.network, 'Último endereço': data.lastAddress,
      'Broadcast': data.broadcast ?? 'Não aplicável', 'Primeiro host': data.firstHost,
      'Último host': data.lastHost, 'Endereços totais': data.total.toLocaleString('pt-BR'),
      'Hosts utilizáveis': data.usable.toLocaleString('pt-BR'), 'Interpretação': data.interpretation
    };
    for (const [label, value] of Object.entries(fields)) {
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label; dd.textContent = value;
      details.append(dt, dd);
    }
  } catch (error) { summary.textContent = error.message; }
}
form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
calculate();
