import { planChunks } from './model.mjs';
const get=id=>document.getElementById(id);
function run(){
  get('report').replaceChildren();
  try{
    const result=planChunks(get('text').value,Number(get('size').value),Number(get('overlap').value),Number(get('budget').value));
    get('summary').textContent=result.chunks.length+(result.chunks.length === 1 ? ' segmento · ' : ' segmentos · ')+result.included+' no orçamento';
    const metrics=document.createElement('p');metrics.textContent='Original: '+result.original+' palavras; com repetição: '+result.total+'; repetidas: '+result.repeated+'; orçamento usado: '+result.consumed;
    const list=document.createElement('ol');
    for(const item of result.chunks){const li=document.createElement('li');li.textContent='Posições '+item.start+'–'+item.end+(item.id<=result.included?' (incluído): ':' (fora do orçamento): ')+item.text;list.append(li);}
    get('report').append(metrics,list);
  }catch(error){get('summary').textContent=error.message;}
}
get('form').addEventListener('submit',event=>{event.preventDefault();run();});run();
