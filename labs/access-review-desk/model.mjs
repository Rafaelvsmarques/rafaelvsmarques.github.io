const rolePermissions={support:['read-tickets','edit-tickets'],finance:['read-invoices','approve-invoices'],auditor:['read-tickets','read-invoices']};
const permissions=new Set([...Object.values(rolePermissions).flat(),'admin']);
export function reviewAccess({role,permission,held,days}){
  if(!Object.hasOwn(rolePermissions,role)||!permissions.has(permission)||!Array.isArray(held)||held.some(p=>!permissions.has(p))||!Number.isInteger(days)||days<1||days>365) throw new Error('Dados de acesso inválidos.');
  if(permission==='admin')return { status:'deny', reasons:['Privilégio administrativo fora do escopo destas funções.']};
  if(!rolePermissions[role].includes(permission))return {status:'deny',reasons:['Permissão fora do conjunto mínimo da função.']};
  if(held.includes(permission))return {status:'review',reasons:['Permissão já existente: revisar necessidade e validade antes de renovar.']};
  const reasons=[];
  if(days>30)reasons.push('Acesso superior a 30 dias exige justificativa e revisão.');
  if(permission==='approve-invoices')reasons.push('A aprovação de faturas exige validação independente do responsável.');
  if(held.includes('admin'))reasons.push('Privilégio administrativo existente deve ser reavaliado.');
  return reasons.length?{status:'review',reasons}:{status:'allow',reasons:['Permissão compatível com a função e prazo máximo de 30 dias.','Registrar decisão e expiração; aprovação final por pessoa autorizada.']};
}
