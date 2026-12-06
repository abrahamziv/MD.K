const test = require('node:test'), assert = require('node:assert/strict');
const { loadMDK } = require('./helpers');
const { MDK } = loadMDK(), L = MDK.pairsLogic;

const mk = (n, bOf) => Array.from({ length: n }, (_, i) => ({ id: 'i' + i, a: 'A' + i, b: bOf(i) }));
const dupItems = mk(12, i => 'B' + (i % 4));          // 4 distinct b values, each shared by 3 items
const uniq = mk(10, i => 'B' + i);

test('pairs type + games are registered', () => {
  assert.ok(MDK.types.pairs && MDK.types.pairs.min === 4);
  assert.ok(MDK.games.pmatch && MDK.games.pmcq);
  assert.deepEqual([...MDK.games.pmatch.types], ['pairs']);
});

test('buildRounds: every item exactly once, size <= per, alternating direction', () => {
  for (const per of [4, 6]) for (const items of [dupItems, uniq, mk(4, i => 'B' + i), mk(5, i => 'B' + i)]) {
    const rs = L.buildRounds(items, per), ids = rs.flatMap(r => r.items.map(x => x.id));
    assert.deepEqual([...ids].sort(), items.map(x => x.id).sort());
    assert.ok(rs.every(r => r.items.length >= 1));
    assert.equal(rs[0].dir, 'a');
  }
  const rs = L.buildRounds(uniq, 4);
  assert.equal(rs[0].dir, 'a'); assert.equal(rs[1].dir, 'b');
});

test('buildRounds: b-direction rounds never hold duplicate b', () => {
  for (let t = 0; t < 50; t++) for (const per of [4, 6]) {
    for (const r of L.buildRounds(MDK.shuffle(dupItems), per)) if (r.dir === 'b') {
      const bs = r.items.map(x => x.b); assert.equal(new Set(bs).size, bs.length);
    }
  }
});

test('buildRounds: all-identical b falls back to a-direction rounds', () => {
  const rs = L.buildRounds(mk(8, () => 'same'), 4);
  assert.ok(rs.every(r => r.dir === 'a'));
  assert.equal(rs.flatMap(r => r.items).length, 8);
});

test('matches: duplicate b chips are interchangeable when matching by b', () => {
  const x = { a: 'A0', b: 'S' }, y = { a: 'A1', b: 'S' }, z = { a: 'A2', b: 'T' };
  assert.ok(L.matches('a', y, x));       // targets show a, chip holds b: same b is right
  assert.ok(!L.matches('a', z, x));
  assert.ok(L.matches('b', x, x));       // targets show b, chip holds a
  assert.ok(!L.matches('b', y, x));
});

test('question: 4 unique options, one right, never an ambiguous distractor', () => {
  for (let t = 0; t < 200; t++) for (const dir of ['a', 'b']) for (const it of dupItems) {
    const q = L.question(dupItems, it, dir, 4);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.ok(q.options.includes(q.answer));
    const right = q.options.filter(o => q.good.has(o));
    assert.equal(right.length, 1);
    // every right value really is right for the prompt
    const from = dir === 'b' ? 'a' : 'b';
    for (const o of right) assert.ok(dupItems.some(x => x[from] === q.prompt && x[dir] === o));
  }
});

test('question: b -> a with shared b accepts any a of that b, distractors exclude them all', () => {
  const q = L.question(dupItems, dupItems[0], 'a', 4);   // prompt B0 has A0, A4, A8
  assert.deepEqual([...q.good].sort(), ['A0', 'A4', 'A8']);
  assert.equal(q.options.filter(o => q.good.has(o)).length, 1);
});

test('makeQuestion: switches direction when only one has enough distractors', () => {
  const items = mk(5, i => (i < 2 ? 'P' : 'Q'));          // only 2 distinct b: asking for b gives 1 distractor
  for (let t = 0; t < 50; t++) {
    const q = L.makeQuestion(items, items[0], 4, 'b');
    assert.equal(q.options.length, 4); assert.equal(q.dir, 'a');
  }
});

test('makeQuestion: degrades gracefully with too few distinct values', () => {
  const q = L.makeQuestion(mk(4, () => 'same'), { id: 'i0', a: 'A0', b: 'same' }, 4, 'b');
  assert.ok(q.options.length >= 1 && q.options.includes(q.answer));
  assert.equal(q.options.filter(o => q.good.has(o)).length, 1);
});
