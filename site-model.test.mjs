import test from 'node:test';
import assert from 'node:assert/strict';
import { formatProjectCount, contrastRatio, campaignMetrics } from './site-model.mjs';

const labels = { no: 'Nenhum projeto encontrado.', resultOne: 'projeto encontrado', results: 'projetos encontrados' };
test('concordância natural de número de projetos', () => {
  assert.equal(formatProjectCount(0, labels), labels.no);
  assert.equal(formatProjectCount(1, labels), '1 projeto encontrado');
  assert.equal(formatProjectCount(34, labels), '34 projetos encontrados');
});
test('contraste preto e branco é 21:1', () => assert.equal(contrastRatio('#ffffff','#000000'), 21));
test('cores iguais têm contraste 1:1', () => assert.equal(contrastRatio('#008b83','#008b83'), 1));
test('contraste é simétrico', () => assert.equal(contrastRatio('#112233','#eeeeee'),contrastRatio('#eeeeee','#112233')));
test('cor inválida não é interpretada como resultado', () => assert.throws(() => contrastRatio('#000','#ffffff')));
test('indicadores FAROL com os dados padrão', () => assert.deepEqual(campaignMetrics(100,350,200,12),{roas:3.5,rate:6}));
test('divisão por zero e conversão acima de cliques são indefinidas', () => assert.deepEqual(campaignMetrics(0,350,20,30),{roas:null,rate:null}));
test('valores inválidos, contagens fracionárias e transbordo numérico', () => {
  assert.deepEqual(campaignMetrics(1e-300,1e300,4.5,2),{roas:null,rate:null});
  assert.deepEqual(campaignMetrics(-1,10,4,-1),{roas:null,rate:null});
});
