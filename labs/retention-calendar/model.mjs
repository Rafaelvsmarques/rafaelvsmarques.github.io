const DAY = 86400000;
const policies = { ticket: 90, audit: 365, training: 180 };

function parseDate(value) {
  if (typeof value !== 'string' || !/^20\d{2}-\d{2}-\d{2}$/.test(value)) throw new Error('Use data ISO entre 2000 e 2099.');
  const number = Date.parse(value + 'T00:00:00Z');
  if (!Number.isFinite(number) || new Date(number).toISOString().slice(0, 10) !== value) throw new Error('Data inexistente.');
  return number;
}
const dateText = value => new Date(value).toISOString().slice(0, 10);

export function assessRetention(records, reference) {
  const today = parseDate(reference);
  if (!Array.isArray(records) || records.length > 500) throw new Error('Use uma lista com até 500 registros.');
  const ids = new Set();
  return records.map(row => {
    if (!row || typeof row !== 'object' || typeof row.id !== 'string' || !/^R-[0-9]{1,8}$/.test(row.id)) throw new Error('Identificador deve seguir R-123.');
    if (ids.has(row.id)) throw new Error('Identificador duplicado: ' + row.id);
    ids.add(row.id);
    if (typeof row.type !== 'string' || !Object.hasOwn(policies, row.type) || typeof row.hold !== 'boolean') throw new Error('Tipo ou bloqueio inválido: ' + row.id);
    const closed = parseDate(row.closed);
    if (closed > today) throw new Error('Encerramento no futuro: ' + row.id);
    const due = closed + policies[row.type] * DAY;
    const remaining = (due - today) / DAY;
    return {
      id: row.id, type: row.type, due: dateText(due), days: remaining,
      action: row.hold ? 'Preservar — bloqueio ativo' : remaining > 0 ? 'Preservar — prazo em curso' : 'Encaminhar para revisão',
      review: !row.hold && remaining <= 0
    };
  });
}
