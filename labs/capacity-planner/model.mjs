/**
 * Simulação determinística de capacidade de atendimento. Não estima produtividade
 * individual: horas e tempos médios são entradas de um cenário fictício.
 */
export function simulateCapacity(config) {
  const { backlog, days, agents, hours, handlingMinutes, utilization, arrivals } = config ?? {};
  if (![backlog, days, agents, arrivals].every(Number.isSafeInteger) ||
      backlog < 0 || backlog > 100000 || days < 1 || days > 60 || agents < 1 || agents > 200 ||
      arrivals < 0 || arrivals > 100000 ||
      ![hours, handlingMinutes, utilization].every(Number.isFinite) ||
      hours <= 0 || hours > 12 || handlingMinutes <= 0 || handlingMinutes > 720 ||
      utilization <= 0 || utilization > 100) throw new Error('Parâmetros inválidos de capacidade.');
  // Arredonde para baixo: não conte uma fração de chamado como atendimento concluído.
  const capacity = Math.floor(agents * hours * 60 * utilization / 100 / handlingMinutes);
  // Tempos muito próximos de zero podem exceder a precisão inteira do JavaScript.
  if (!Number.isSafeInteger(capacity)) throw new Error('Capacidade excede o limite da simulação.');
  let remaining = backlog;
  const timeline = [];
  for (let day = 1; day <= days; day++) {
    const available = remaining + arrivals;
    const completed = Math.min(available, capacity);
    remaining = available - completed;
    timeline.push({ day, arriving: arrivals, completed, backlog: remaining });
  }
  return { capacity, finalBacklog: remaining, change: remaining - backlog, timeline };
}
