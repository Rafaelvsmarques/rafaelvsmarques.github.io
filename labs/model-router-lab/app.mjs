import { rankModels } from './model.mjs';
const get=id=>document.getElementById(id);
function run(){
  get('report').replaceChildren();
  try{
    const result=rankModels(JSON.parse(get('models').value),{maxCost:Number(get('cost').value),maxLatency:Number(get('latency').value),minQuality:Number(get('quality').value),localOnly:get('local').checked});
    get('summary').textContent=result.selected?'Selecionado: '+result.selected:'Nenhum modelo atende à política';
    const fallback=document.createElement('p');fallback.textContent='Fallback elegível: '+(result.fallback.join(', ')||'nenhum');
    const ul=document.createElement('ul');
    for(const item of result.rejected){const li=document.createElement('li');li.textContent=item.id+': '+item.reasons.join('; ');ul.append(li);}
    get('report').append(fallback,ul);
  }catch(error){get('summary').textContent=error.message;}
}
get('form').addEventListener('submit',event=>{event.preventDefault();run();});run();
