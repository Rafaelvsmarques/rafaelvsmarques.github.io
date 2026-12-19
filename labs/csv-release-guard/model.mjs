// A deliberately narrow export contract: only synthetic operation records.
const columns = ['ticket', 'category', 'status', 'minutes'];
const categories = new Set(['infra', 'software', 'network', 'access']);
const statuses = new Set(['open', 'resolved', 'pending']);

function cell(value) {
  // Normalize compatibility characters for detection, but retain original safe text.
  const text = String(value);
  const normalized = text.normalize('NFKC').trimStart();
  if (/^[=+\-@]/u.test(normalized) || /[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/u.test(text)) {
    throw new Error('Conteúdo de célula potencialmente inseguro.');
  }
  return '"' + text.replaceAll('"', '""') + '"';
}

export function prepareRelease(records) {
  if (!Array.isArray(records) || records.length > 1000) throw new Error('Informe uma lista JSON com até 1.000 registros.');
  const rejected = [];
  const accepted = [];
  const seen = new Set();
  for (const [index, row] of records.entries()) {
    try {
      if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error('Registro deve ser um objeto.');
      // Fail closed instead of silently exporting arbitrary columns.
      if (Object.keys(row).some(key => !columns.includes(key))) throw new Error('Campo não autorizado no esquema.');
      if (typeof row.ticket !== 'string' || !/^T-[0-9]{1,8}$/.test(row.ticket)) throw new Error('Identificador deve seguir T-123.');
      if (seen.has(row.ticket)) throw new Error('Identificador duplicado.');
      if (!categories.has(row.category) || !statuses.has(row.status)) throw new Error('Categoria ou situação fora do domínio.');
      if (!Number.isSafeInteger(row.minutes) || row.minutes < 0 || row.minutes > 100000) throw new Error('Minutos fora dos limites.');
      const line = columns.map(key => cell(row[key])).join(',');
      accepted.push(line);
      seen.add(row.ticket);
    } catch (error) {
      // Don't echo unsafe or private content in diagnostics.
      rejected.push({ index: index + 1, reason: error.message });
    }
  }
  return {
    csv: [columns.map(cell).join(','), ...accepted].join('\r\n') + '\r\n',
    accepted: accepted.length, rejected
  };
}
