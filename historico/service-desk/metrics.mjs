const priorities = ["P1", "P2", "P3", "P4"];
export function summarizeTickets(tickets) {
  if (!Array.isArray(tickets)) throw new TypeError("tickets must be an array");
  const counts = Object.fromEntries(priorities.map(priority => [priority, 0]));
  let resolved = 0, withinSla = 0;
  for (const ticket of tickets) {
    if (!ticket || !priorities.includes(ticket.priority) || !["open", "resolved"].includes(ticket.status))
      throw new TypeError("invalid ticket");
    if (!Number.isFinite(ticket.slaHours) || ticket.slaHours <= 0)
      throw new TypeError("invalid SLA");
    counts[ticket.priority]++;
    if (ticket.status === "resolved") {
      if (!Number.isFinite(ticket.resolutionHours) || ticket.resolutionHours < 0)
        throw new TypeError("invalid resolution time");
      resolved++;
      if (ticket.resolutionHours <= ticket.slaHours) withinSla++;
    }
  }
  return {total:tickets.length, resolved, open:tickets.length-resolved, counts, withinSla,
    slaPercent:resolved ? 100*withinSla/resolved : null};
}
