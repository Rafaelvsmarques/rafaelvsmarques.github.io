import test from 'node:test';
import assert from 'node:assert/strict';
import { assessRetention } from './model.mjs';
const sample = { id: 'R-1', type: 'ticket', closed: '2024-01-01', hold: false };
test('date calculation includes leap day', () => {
  const [row] = assessRetention([sample], '2024-03-31');
  assert.equal(row.due, '2024-03-31');
  assert.equal(row.days, 0);
  assert.equal(row.review, true);
});
test('hold always blocks recommendation', () => assert.equal(assessRetention([{ ...sample, hold: true }], '2026-01-01')[0].review, false));
test('date before threshold preserves', () => assert.equal(assessRetention([sample], '2024-03-30')[0].days, 1));
test('rejects invalid date and future closure', () => {
  assert.throws(() => assessRetention([{ ...sample, closed: '2024-02-30' }], '2024-04-01'));
  assert.throws(() => assessRetention([sample], '2023-01-01'));
});
test('policy types differ', () => assert.equal(assessRetention([{ ...sample, type: 'audit' }], '2024-03-31')[0].due, '2024-12-31'));
test('rejects inherited policy names and invalid hold flag', () => {
  assert.throws(() => assessRetention([{ ...sample, type: 'toString' }], '2024-04-01'));
  assert.throws(() => assessRetention([{ ...sample, hold: 'false' }], '2024-04-01'));
});
test('duplicates rejected', () => assert.throws(() => assessRetention([sample, sample], '2024-04-01')));

test('array IDs and record types cannot be coerced into permitted strings', () => {
  assert.throws(() => assessRetention([{ ...sample, id: ['R-1'] }], '2024-04-01'));
  assert.throws(() => assessRetention([{ ...sample, type: ['ticket'] }], '2024-04-01'));
});
