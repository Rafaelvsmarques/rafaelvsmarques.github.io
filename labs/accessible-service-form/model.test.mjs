import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRequest } from './model.mjs';
const sample = { ticket: 'LAB-001', category: 'network', priority: 'normal', description: 'Conexão instável no cenário de teste.', synthetic: true };
test('valid request is normalized', () => {
  const result = validateRequest({ ...sample, ticket: ' LAB-001 ' });
  assert.equal(result.valid, true);
  assert.equal(result.request.ticket, 'LAB-001');
  assert.equal(result.request.category, 'Conectividade');
});
test('empty fields return individual errors', () => {
  const result = validateRequest({});
  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors), ['ticket', 'category', 'priority', 'description', 'synthetic']);
});
test('confirmation must be boolean', () => assert.equal(validateRequest({ ...sample, synthetic: 'yes' }).valid, false));
test('prototype keys are not options', () => assert.equal(validateRequest({ ...sample, category: 'toString' }).valid, false));
test('minimum and maximum lengths enforced', () => {
  for (const description of ['a', 'a'.repeat(301)]) assert.ok(validateRequest({ ...sample, description }).errors.description);
});
test('safe mock ticket format required', () => assert.ok(validateRequest({ ...sample, ticket: 'personal@example.com' }).errors.ticket));
