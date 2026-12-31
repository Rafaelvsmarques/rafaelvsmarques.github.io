'use strict';
const get=id=>document.getElementById(id);
const query=get('query'),scope=get('scope'),count=get('count'),cards=Array.from(document.querySelectorAll('article[data-group]'));
const fold=s=>s.normalize('NFKC').trim().toLowerCase();
let timer;
function render(typing=false){
 const q=fold(query.value), results=[];
 for(const card of cards){
  card.hidden=!(scope.value==='all'||scope.value===card.dataset.group)||!fold(card.textContent).includes(q);
  if(!card.hidden)results.push(card.querySelector('h3').textContent);
 }
 const total=results.length;
 const message=total===0?'未找到匹配的项目。请更换关键词或清除筛选。':'共 '+total+' 个项目'+(total<4?'：'+results.join('、'):(q?'，首项为 '+results[0]:''));
 clearTimeout(timer);
 if(typing){count.textContent='';timer=setTimeout(()=>{count.textContent=message},250)}
 else count.textContent=message;
}
query.addEventListener('input',()=>render(true));
scope.addEventListener('change',()=>render());
get('clear').addEventListener('click',()=>{query.value='';scope.value='all';render();query.focus()});
document.querySelector('.tools').hidden=false;
render();