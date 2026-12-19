import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareRelease } from './model.mjs';
const sample = { ticket: 'T-1', category: 'infra', status: 'open', minutes: 25 };
test('fixed fields, CRLF and quoted cells', () => {
  const result = prepareRelease([sample]);
  assert.equal(result.csv, '"ticket","category","status","minutes"\r\n"T-1","infra","open","25"\r\n');
  assert.equal(result.accepted, 1);
});
test('rejects extra fields, even strings', () => assert.equal(prepareRelease([{ ...sample, secret: 'not exported' }]).rejected.length, 1));
test('rejects formula-like and hidden-character identifiers', () => {
  for (const ticket of ['=1+1', ' +1', '@SUM(1)', '＝1', 'T-1\t', 'T-1\u200b']) {
    assert.equal(prepareRelease([{ ...sample, ticket }]).accepted, 0);
  }
});
test('duplicate keys are rejected', () => assert.equal(prepareRelease([sample, sample]).rejected.length, 1));
test('invalid domain values never get exported', () => {
  for (const row of [{ ...sample, minutes: -1 }, { ...sample, status: 'unknown' }, { ...sample, category: '=x' }, { ...sample, minutes: '25' }, null]) {
    assert.equal(prepareRelease([row]).accepted, 0);
  }
});
test('diagnostics omit unapproved content', () => assert.ok(!JSON.stringify(prepareRelease([{ ...sample, secret: 'PRIVATE' }])).includes('PRIVATE')));
test('requires bounded array', () => {
  assert.throws(() => prepareRelease({}));
  assert.throws(() => prepareRelease(Array(1001).fill(sample)));
});
