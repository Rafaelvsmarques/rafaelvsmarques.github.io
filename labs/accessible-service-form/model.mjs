const categories = { network: 'Conectividade', access: 'Acesso', software: 'Software', device: 'Equipamento' };
const priorities = { normal: 'Normal', urgent: 'Urgente' };

export function validateRequest(input) {
  if (!input || typeof input !== 'object') throw new Error('Solicitação inválida.');
  const ticket = typeof input.ticket === 'string' ? input.ticket.trim() : '';
  const description = typeof input.description === 'string' ? input.description.trim() : '';
  const errors = {};
  if (!/^LAB-[0-9]{3,6}$/.test(ticket)) errors.ticket = 'Use um identificador fictício como LAB-001.';
  if (!Object.hasOwn(categories, input.category)) errors.category = 'Selecione a categoria do chamado.';
  if (!Object.hasOwn(priorities, input.priority)) errors.priority = 'Selecione a prioridade.';
  if (description.length < 15 || description.length > 300) errors.description = 'Descreva a situação em 15 a 300 caracteres.';
  if (input.synthetic !== true) errors.synthetic = 'Confirme que os dados são de demonstração.';
  if (Object.keys(errors).length) return { valid: false, errors };
  return { valid: true, errors, request: {
    ticket, category: categories[input.category], priority: priorities[input.priority], description
  }};
}
