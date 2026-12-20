import test from 'node:test';import assert from 'node:assert/strict';import {planWorkflow, formatMinutes} from './model.mjs';
const t=(id,duration,dependsOn=[])=>({id,duration,dependsOn});
test('parallel and critical path',()=>{let p=planWorkflow([t('a',2),t('b',4,['a']),t('c',1,['a']),t('d',3,['b','c'])]);assert.equal(p.duration,9);assert.deepEqual(p.steps.filter(s=>s.critical).map(s=>s.id),['a','b','d']);});
test('unordered input',()=>assert.equal(planWorkflow([t('b',2,['a']),t('a',3)]).duration,5));
test('cycle',()=>assert.throws(()=>planWorkflow([t('a',1,['b']),t('b',1,['a'])]),/Ciclo/));
test('missing dependency',()=>assert.throws(()=>planWorkflow([t('a',1,['x'])]),/inexistente/));
test('duplicate ids',()=>assert.throws(()=>planWorkflow([t('a',1),t('a',2)]),/únicos/));
test('invalid duration',()=>assert.throws(()=>planWorkflow([t('a',0)]),/inválidas/));
test('equal parallel branches both critical',()=>assert.ok(planWorkflow([t('a',3),t('b',3)]).steps.every(s=>s.critical)));

test('fractional critical path tolerates floating point rounding',()=>{
 const plan=planWorkflow([t('a',0.1),t('b',0.2,['a']),t('c',0.3,['b'])]);
 assert.ok(plan.steps.every(step=>step.critical));
});
test('a fractional branch with real slack remains noncritical',()=>{
 const plan=planWorkflow([t('a',0.1),t('b',0.2,['a']),t('c',0.19999999,['a'])]);
 assert.deepEqual(plan.steps.filter(step=>step.critical).map(step=>step.id),['a','b']);
});

test('formatação não expõe o resíduo de uma soma fracionária',()=>{
 assert.equal(formatMinutes(0.1+0.2+0.3),'0,6');
});
