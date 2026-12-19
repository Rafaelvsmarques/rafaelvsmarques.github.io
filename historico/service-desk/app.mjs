import {summarizeTickets} from "./metrics.mjs";
const tickets=[
  {title:"Rede instável",priority:"P1",status:"resolved",slaHours:4,resolutionHours:3},
  {title:"Aplicativo indisponível",priority:"P2",status:"open",slaHours:8},
  {title:"Dúvida de configuração",priority:"P3",status:"resolved",slaHours:24,resolutionHours:26},
  {title:"Acesso de teste",priority:"P4",status:"resolved",slaHours:48,resolutionHours:10}
];
function render(){
  const selected=document.getElementById("priority").value;
  const rows=tickets.filter(ticket=>selected==="all"||ticket.priority===selected);
  const summary=summarizeTickets(rows);
  for(const key of ["total","resolved","open"])document.getElementById(key).textContent=summary[key];
  document.getElementById("sla").textContent=summary.slaPercent===null?"—":summary.slaPercent.toFixed(1)+"%";
  const body=document.getElementById("tickets");body.replaceChildren();
  for(const ticket of rows){
    const tr=document.createElement("tr");
    for(const value of [ticket.title,ticket.priority,ticket.status==="open"?"Aberto":"Resolvido",ticket.slaHours,ticket.resolutionHours??"—"]){
      const td=document.createElement("td");td.textContent=value;tr.append(td);
    }
    body.append(tr);
  }
}
document.getElementById("priority").addEventListener("change",render);render();
