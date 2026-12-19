import { inspectResponses } from './model.mjs';
const get=id=>document.getElementById(id);
function run(){
  get('report').replaceChildren();
  try{
    const result=inspectResponses(JSON.parse(get('cases').value),JSON.parse(get('sources').value));
    get('summary').textContent=result.passed+' de '+result.total+' casos aprovados';
    const list=document.createElement('ul');
    for(const item of result.results){const li=document.createElement('li');li.textContent=item.id+': '+(item.pass?'Aprovado':item.issues.join('; '));list.append(li);}
    get('report').append(list);
  }catch(error){get('summary').textContent=error.message;}
}
get('form').addEventListener('submit',event=>{event.preventDefault();run();});run();
