const test = require('node:test');
const assert = require('node:assert');
const { findClashes } = require('../src/findClashes');

const s = (id, start, end) => ({ id, room: 'R1', day: 'Mon', start, end });

test('no sessions -> empty list', () => {
  assert.deepStrictEqual(findClashes([]), []);
});

test('overlapping sessions in same room -> exactly one pair', () => {
  const a = s('A', 540, 630), b = s('B', 600, 660);
  assert.strictEqual(findClashes([a, b]).length, 1);
});

test('back-to-back sessions -> no pair', () => {
  assert.deepStrictEqual(findClashes([s('A', 540, 600), s('B', 600, 660)]), []);
});

test('each clashing pair appears only once', () => {
  const a = s('A', 540, 630), b = s('B', 600, 660);
  const pairs = findClashes([a, b]);
  assert.strictEqual(pairs.length, 1);
  assert.deepStrictEqual(pairs[0], [a, b]);
});
