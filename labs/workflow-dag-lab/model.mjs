export function planWorkflow(tasks) {
  if (!Array.isArray(tasks) || tasks.length===0 || tasks.length>100) throw new Error('Informe entre 1 e 100 etapas.');
  const byId=new Map();
  for (const task of tasks) {
    if (!task || typeof task.id!=='string' || !task.id.trim() || byId.has(task.id)) throw new Error('Identificadores obrigatórios e únicos.');
    if (!Number.isFinite(task.duration) || task.duration<=0 || task.duration>10080 || !Array.isArray(task.dependsOn) || new Set(task.dependsOn).size!==task.dependsOn.length) throw new Error('Duração ou dependências inválidas.');
    byId.set(task.id, task);
  }
  for(const task of tasks) for(const id of task.dependsOn) if(!byId.has(id)) throw new Error(`Dependência inexistente: ${id}`);
  const scheduled=new Map(), ordered=[];
  // A etapa fica pronta somente quando todas as dependências foram agendadas.
  while(scheduled.size<tasks.length){
    let added=false;
    for(const task of tasks){
      if(scheduled.has(task.id) || !task.dependsOn.every(id=>scheduled.has(id))) continue;
      const start=Math.max(0,...task.dependsOn.map(id=>scheduled.get(id).end));
      const step={id:task.id,start,end:start+task.duration,critical:false};
      scheduled.set(task.id,step);ordered.push(step);added=true;
    }
    if(!added)throw new Error('Ciclo detectado: nenhuma etapa restante está liberada.');
  }
  const duration=Math.max(...ordered.map(s=>s.end));
  const latest=new Map(ordered.map(s=>[s.id,duration]));
  for(const step of [...ordered].reverse()){
    const task=byId.get(step.id);
    const latestStart=latest.get(step.id)-task.duration;
    // As somas e subtrações de minutos fracionários podem deixar resíduos de arredondamento.
    // A tolerância relativa à duração e ao número de etapas absorve apenas esse ruído.
    const slack = Math.abs(step.start - latestStart);
    step.critical = slack / duration <= 2 * Number.EPSILON * tasks.length;
    for(const parent of task.dependsOn)latest.set(parent,Math.min(latest.get(parent),latestStart));
  }
  return {duration,steps:ordered};
}

// A interface não precisa exibir os resíduos binários da aritmética de ponto flutuante.
export function formatMinutes(value) {
  const notation = value > 0 && value < 0.001 ? 'scientific' : 'standard';
  return value.toLocaleString('pt-BR', {notation, maximumSignificantDigits: 12});
}
