import {profileRecords} from './model.mjs';
const form=document.querySelector('#form'), summary=document.querySelector('#summary'), counts=document.querySelector('#counts'), details=document.querySelector('#details');
function run(){counts.textContent='';details.replaceChildren();try{const x=profileRecords(JSON.parse(document.querySelector('#input').value));summary.textContent=`${x.validRows}/${x.total} registros válidos`;counts.textContent=`${x.issues.length} ocorrência(s) · ${x.invalidRows} registro(s) com problemas`;for(const issue of x.issues){const li=document.createElement('li');li.textContent=`Linha ${issue.row}: ${issue.message}`;details.append(li)}}catch(e){summary.textContent=e.message}}
form.addEventListener('submit',e=>{e.preventDefault();run()});run();
