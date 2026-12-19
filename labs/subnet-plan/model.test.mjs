import test from 'node:test';
import assert from 'node:assert/strict';
import { planSubnet } from './model.mjs';
test('host bits are cleared for /24', () => {
  const result = planSubnet('192.0.2.137/24');
  assert.equal(result.canonical, '192.0.2.0/24');
  assert.equal(result.broadcast, '192.0.2.255');
  assert.equal(result.usable, 254);
});
test('prefix not aligned to octet', () => {
  const result = planSubnet('198.51.100.71/26');
  assert.equal(result.network, '198.51.100.64');
  assert.equal(result.mask, '255.255.255.192');
  assert.equal(result.lastHost, '198.51.100.126');
});
test('/31 uses both addresses for point-to-point links', () => {
  const result = planSubnet('203.0.113.5/31');
  assert.equal(result.firstHost, '203.0.113.4');
  assert.equal(result.lastHost, '203.0.113.5');
  assert.equal(result.broadcast, null);
  assert.equal(result.usable, 2);
});
test('/32 is a single host route', () => assert.equal(planSubnet('255.255.255.255/32').usable, 1));
test('/0 stays unsigned', () => {
  const result = planSubnet('203.0.113.9/0');
  assert.equal(result.total, 4294967296);
  assert.equal(result.network, '0.0.0.0');
  assert.equal(result.lastAddress, '255.255.255.255');
});
test('reject malformed IPv4 and prefix', () => {
  for (const value of ['192.0.2.256/24', '192.00.2.1/24', '192.0.2.1/33', '192.0.2.1', '192.0.2.1/2.5', '192.0.2.1/24/1'])
    assert.throws(() => planSubnet(value));
});
