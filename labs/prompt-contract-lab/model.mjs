// A small deterministic response contract; never claims to understand factual correctness.
const statuses = ['answer', 'abstain', 'review'];
export function inspectResponses(cases, allowedSources) {
  if (!Array.isArray(cases) || !cases.length || cases.length > 100 ||
      !Array.isArray(allowedSources) || !allowedSources.length || allowedSources.length > 100 ||
      allowedSources.some(source => typeof source !== 'string' || !/^KB-[0-9]{1,6}$/.test(source))) throw new Error('Casos ou lista de fontes inválidos.');
  const seen=new Set(), allow=new Set(allowedSources);
  const results=cases.map(item=>{
    if (!item || typeof item.id !== 'string' || !/^C-[0-9]{1,6}$/.test(item.id) || seen.has(item.id) ||
        !statuses.includes(item.expected) || typeof item.response !== 'string' || item.response.length>15000) throw new Error('Caso inválido ou duplicado.');
    seen.add(item.id);
    let value;
    try { value=JSON.parse(item.response); } catch { return {id:item.id,pass:false,issues:['JSON inválido']}; }
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {id:item.id,pass:false,issues:['Resposta deve ser objeto JSON']};
    const issues=[];
    if(Object.keys(value).some(key=>!['status','answer','sources'].includes(key))) issues.push('campo inesperado');
    if(value.status!==item.expected) issues.push('status diferente do esperado');
    if(typeof value.answer!=='string'||value.answer.trim().length<1||value.answer.length>5000) issues.push('texto ausente ou inválido');
    if(!Array.isArray(value.sources)||value.sources.some(source=>typeof source!=='string'||!allow.has(source))) issues.push('fontes não autorizadas ou inválidas');
    else {
      if(new Set(value.sources).size!==value.sources.length) issues.push('fontes duplicadas');
      if(value.status==='answer'&&!value.sources.length) issues.push('resposta sem referência');
      if(value.status==='abstain'&&value.sources.length) issues.push('abstenção não deve declarar fonte');
    }
    return {id:item.id,pass:!issues.length,issues};
  });
  return {total:results.length,passed:results.filter(item=>item.pass).length,results};
}
