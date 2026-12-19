// Matriz de governança fictícia, não um cálculo probabilístico de danos reais.
const integerRating = value => Number.isInteger(value) && value >= 1 && value <= 5;
export function assessChanges(changes) {
  if (!Array.isArray(changes) || !changes.length || changes.length > 200) throw new Error('Informe de 1 a 200 mudanças.');
  const ids = new Set();
  const rows = changes.map(change => {
    if (!change || typeof change.id !== 'string' || !/^CHG-[0-9]{1,6}$/.test(change.id) || ids.has(change.id) ||
      !integerRating(change.impact) || !integerRating(change.likelihood) ||
      typeof change.backup !== 'boolean' || typeof change.rollback !== 'boolean' ||
      typeof change.tested !== 'boolean' || typeof change.approved !== 'boolean') {
      throw new Error('Mudança inválida ou duplicada. Use notas inteiras de 1 a 5 e controles booleanos.');
    }
    ids.add(change.id);
    const score = change.impact * change.likelihood;
    const missing = [];
    if (!change.backup) missing.push('Backup verificado');
    if (!change.rollback) missing.push('Plano de reversão');
    if (!change.tested) missing.push('Teste prévio');
    if (!change.approved) missing.push('Aprovação registrada');
    // Mesmo quando todos os controles existem, a nota elevada exige revisão humana.
    const action = missing.length ? 'Bloqueada por controle pendente' :
      score >= 15 ? 'Revisão reforçada' : 'Elegível para revisão final';
    return { id: change.id, score, missing, action, ready: !missing.length && score < 15 };
  });
  rows.sort((a,b) => b.score-a.score || a.id.localeCompare(b.id,'pt-BR'));
  return { total: rows.length, eligible: rows.filter(x=>x.ready).length, rows };
}
