// These are simulated observations, not real measurements of vendors.
export function rankModels(models, policy) {
  if (!Array.isArray(models) || !models.length || models.length > 50) throw new Error('Use de 1 a 50 modelos fictícios.');
  if (!policy || typeof policy !== 'object') throw new Error('Política inválida.');
  if (![policy.maxCost, policy.maxLatency, policy.minQuality].every(Number.isFinite) ||
      policy.maxCost < 0 || policy.maxLatency <= 0 || policy.minQuality < 0 || policy.minQuality > 100 ||
      typeof policy.localOnly !== 'boolean') throw new Error('Limites de política inválidos.');
  const ids = new Set();
  const checked = models.map(model => {
    if (!model || typeof model.id !== 'string' || !/^[A-Za-z0-9-]{1,30}$/.test(model.id) || ids.has(model.id) ||
        ![model.cost, model.latency, model.quality].every(Number.isFinite) ||
        model.cost < 0 || model.latency <= 0 || model.quality < 0 || model.quality > 100 ||
        typeof model.local !== 'boolean' || typeof model.available !== 'boolean') throw new Error('Modelo inválido ou duplicado.');
    ids.add(model.id);
    const reasons = [];
    if (!model.available) reasons.push('indisponível');
    if (policy.localOnly && !model.local) reasons.push('processamento não local');
    if (model.cost > policy.maxCost) reasons.push('custo acima do limite');
    if (model.latency > policy.maxLatency) reasons.push('latência acima do limite');
    if (model.quality < policy.minQuality) reasons.push('qualidade abaixo do mínimo');
    return { id: model.id, cost: model.cost, latency: model.latency, quality: model.quality, reasons };
  });
  // Maximize observed quality first, then minimize cost, then latency, with stable ID tie-break.
  const eligible = checked.filter(item => !item.reasons.length).sort((a,b) =>
    b.quality-a.quality || a.cost-b.cost || a.latency-b.latency || a.id.localeCompare(b.id,'en'));
  return { selected: eligible[0]?.id ?? null, fallback: eligible.slice(1).map(item=>item.id), rejected: checked.filter(item=>item.reasons.length) };
}
