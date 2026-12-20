import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateCapacity } from './model.mjs';
const base={backlog:40,days:3,agents:2,hours:6,handlingMinutes:30,utilization:80,arrivals:12};
test('capacidade inteira e redução de backlog',()=>{
 const r=simulateCapacity(base);assert.equal(r.capacity,19);assert.equal(r.finalBacklog,19);
});
test('backlog nunca fica negativo',()=>assert.equal(simulateCapacity({...base,backlog:0,arrivals:1}).finalBacklog,0));
test('demanda superior aumenta backlog',()=>assert.equal(simulateCapacity({...base,arrivals:25}).change,18));
test('capacidade zero não inventa atendimento',()=>assert.equal(simulateCapacity({...base,agents:1,hours:1,handlingMinutes:720}).capacity,0));
test('conservação de chamados',()=>{
 const r=simulateCapacity(base);assert.equal(base.backlog+base.arrivals*base.days,r.timeline.reduce((s,x)=>s+x.completed,0)+r.finalBacklog);
});
test('dados inválidos são rejeitados',()=>{for(const patch of [{days:0},{agents:0},{hours:Infinity},{utilization:101},{arrivals:-1},{handlingMinutes:0},{backlog:1.2}])assert.throws(()=>simulateCapacity({...base,...patch}));});

test('a finite but impractically small handling time cannot yield infinite capacity',()=>{
 assert.throws(()=>simulateCapacity({...base,handlingMinutes:Number.MIN_VALUE}));
 assert.throws(()=>simulateCapacity({...base,handlingMinutes:1e-20}));
});
