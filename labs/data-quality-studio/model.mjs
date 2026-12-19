export function profileRecords(records){
  if(!Array.isArray(records)||records.length===0||records.length>1000)throw new Error('Informe uma lista de 1 a 1.000 registros.');
  const issues=[],badRows=new Set(),ids=new Map();
  const flag=(row,field,message)=>{issues.push({row,field,message});badRows.add(row)};
  for(const [i,r] of records.entries()){
    const row=i+1;
    if(!r||typeof r!=='object'||Array.isArray(r)){flag(row,'record','Registro deve ser um objeto.');continue}
    if(typeof r.id!=='string'||!r.id.trim())flag(row,'id','ID de texto obrigatório.');
    else {const id=r.id.trim();if(ids.has(id)){const first=ids.get(id);if(!badRows.has(first)||!issues.some(x=>x.row===first&&x.field==='duplicate'))flag(first,'duplicate','ID repetido em outra linha.');flag(row,'duplicate',`ID repetido (primeira linha ${first}).`)}else ids.set(id,row);}
    if(typeof r.category!=='string'||!r.category.trim())flag(row,'category','Categoria de texto obrigatória.');
    if(typeof r.amount!=='number'||!Number.isFinite(r.amount)||r.amount<0)flag(row,'amount','Valor deve ser numérico, finito e não negativo.');
  }
  return {total:records.length,validRows:records.length-badRows.size,invalidRows:badRows.size,issues};
}
