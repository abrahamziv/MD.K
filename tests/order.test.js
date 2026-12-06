const test = require('node:test'), assert = require('node:assert');
const { loadMDK } = require('./helpers');
const { MDK } = loadMDK(), L = MDK.orderLogic;
const steps = n => Array.from({ length: n }, (_, i) => 'Step ' + i);

test('order type and game are registered', () => {
  assert.equal(MDK.types.order.min, 1);
  assert.ok(MDK.games.order && MDK.games.order.types.includes('order'));
  const it = { id: 'x', title: 'T', steps: ['a', 'b', 'c'], note: 'n' };
  assert.match(MDK.types.order.card(it), /<ol/);
  assert.match(MDK.types.order.browse({ items: [it] }, () => ''), /<li>b<\/li>/);
});
test('shuffle is a permutation and never the correct order', () => {
  for (const n of [2, 3, 5, 14]) for (let k = 0; k < 300; k++) {
    const s = steps(n), r = L.shuffle(s);
    assert.deepEqual([...r].sort(), [...s].sort());
    assert.notDeepEqual(r, s);
  }
});
test('shuffle does not mutate input; degenerate input is safe', () => {
  const s = steps(4), c = s.slice(); L.shuffle(s); assert.deepEqual(s, c);
  assert.deepEqual(L.shuffle(['a']), ['a']); assert.deepEqual(L.shuffle([]), []);
});
test('check returns per-position correctness', () => {
  const c = ['a', 'b', 'c', 'd'];
  assert.deepEqual(L.check(['a', 'b', 'c', 'd'], c), [true, true, true, true]);
  assert.deepEqual(L.check(['b', 'a', 'c', 'd'], c), [false, false, true, true]);
  assert.ok(L.solved(c, c)); assert.ok(!L.solved(['b', 'a', 'c', 'd'], c));
});
test('move', () => {
  assert.deepEqual(L.move(['a', 'b', 'c'], 0, 2), ['b', 'c', 'a']);
  assert.deepEqual(L.move(['a', 'b', 'c'], 2, 0), ['c', 'a', 'b']);
  assert.deepEqual(L.move(['a', 'b', 'c'], 1, 9), ['a', 'c', 'b']);
});
