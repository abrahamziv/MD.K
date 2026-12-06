const test = require('node:test'), assert = require('node:assert/strict');
const { loadMDK } = require('./helpers');
const S = loadMDK().MDK.sortLogic, L = { rounds: (a, p) => JSON.parse(JSON.stringify(S.rounds(a, p))) }, ids = n => Array.from({ length: n }, (_, i) => i);

test('rounds: sizes <= 8, nothing lost, no round of 1', () => {
  for (let n = 2; n <= 40; n++) for (const per of [6, 8]) {
    const rs = L.rounds(ids(n), per);
    assert.deepEqual(rs.flat().sort((a, b) => a - b), ids(n));
    rs.forEach(r => { assert.ok(r.length <= per, `n=${n}`); if (rs.length > 1) assert.ok(r.length >= 2, `n=${n}`); });
  }
});
test('rounds: 9 -> 7+2, 16 -> 8+8, empty', () => {
  assert.deepEqual(L.rounds(ids(9), 8).map(r => r.length), [7, 2]);
  assert.deepEqual(L.rounds(ids(16), 8).map(r => r.length), [8, 8]);
  assert.deepEqual(L.rounds([], 8), []);
});
test('sort type + game registered', () => {
  const { MDK } = loadMDK();
  assert.equal(MDK.types.sort.min, 6);
  assert.ok(MDK.games.sort.types.includes('sort'));
  const d = { groups: { a: 'A', b: 'B' }, items: [{ id: 'x', text: 'X_1_', group: 'a' }, { id: 'y', text: 'Y', group: 'b' }] };
  assert.match(MDK.types.sort.card(d.items[0], d), /X<sub>1<\/sub>[\s\S]*A/);
  const html = MDK.types.sort.browse(d, () => '');
  assert.ok(html.indexOf('>A<') < html.indexOf('X<sub>') && html.indexOf('>B<') < html.indexOf('>Y<'));
});
