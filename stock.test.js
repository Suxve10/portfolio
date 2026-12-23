const test = require('node:test');
const assert = require('node:assert/strict');
const { recommend, updateStore } = require('./stock.js');

const item = { onHand: 6, minimum: 8, target: 24, incoming: 4 };

test('orders only the gap after confirmed deliveries', () => {
  assert.deepEqual(recommend(item), { available: 10, order: 14 });
});

test('the minimum triggers replenishment, one above it does not', () => {
  assert.equal(recommend({ ...item, onHand: 8 }).order, 12);
  assert.equal(recommend({ ...item, onHand: 9 }).order, 0);
});

test('pending deliveries can cover the whole shortfall', () => {
  for (const incoming of [18, 30]) {
    assert.equal(recommend({ ...item, incoming }).order, 0);
  }
});

test('an empty shelf with nothing incoming requests the target', () => {
  assert.equal(recommend({ ...item, onHand: 0, incoming: 0 }).order, 24);
});

test('invalid counts and contradictory limits fail before any update', () => {
  for (const onHand of [-1, 0.5, 10000, NaN, '', null]) {
    assert.throws(() => recommend({ ...item, onHand }), RangeError);
  }
  assert.throws(() => recommend({ ...item, target: 7 }), RangeError);
});

test('changing one location leaves the other location and original untouched', () => {
  const original = { north: item, south: { ...item, onHand: 18 } };
  const next = updateStore(original, 'north', { onHand: 2 });
  assert.equal(next.north.onHand, 2);
  assert.equal(next.south.onHand, 18);
  assert.equal(original.north.onHand, 6);
  assert.throws(() => updateStore(original, 'unknown', {}), RangeError);
});
