export function calculateBudget(target,total,failed){
  if(!Number.isFinite(target)||target<0.01||target>100||!Number.isSafeInteger(total)||total<1||total>1_000_000_000||!Number.isSafeInteger(failed)||failed<0||failed>total)throw new Error('Informe um SLO válido, total positivo e falhas entre zero e o total.');
  // A entrada usa centésimos de percentual; aritmética inteira evita erro na fronteira.
  const basisPoints=Math.round(target*100);
  if(Math.abs(target*100-basisPoints)>1e-8)throw new Error('Use até duas casas decimais no SLO.');
  const numerator=total*(10000-basisPoints);
  const budget=numerator/10000;
  const allowed=Math.floor(numerator/10000);
  const consumedPercent=budget===0?null:failed/budget*100;
  return {target,total,failed,allowed,remaining:allowed-failed,successPercent:(total-failed)/total*100,consumedPercent,burnRate:consumedPercent===null?null:consumedPercent/100,met:failed<=allowed};
}

// Até 1 bilhão de requisições: sete casas preservam a distinção entre 100% e uma falha.
export function formatSuccessPercent(value) {
  return value.toLocaleString('pt-BR', {maximumFractionDigits: 7}) + '%';
}
