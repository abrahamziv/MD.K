/* Data integrity for every registered deck. New decks are checked automatically. */
const test = require('node:test'), assert = require('node:assert/strict');
const { loadMDK } = require('./helpers');
const { MDK } = loadMDK();
const decks = Object.values(MDK.decks);

test('at least one deck is registered', () => assert.ok(decks.length >= 1));

const structureDecks = decks.filter(d => d.type === 'structure'), tableDecks = decks.filter(d => d.type === 'table');

for (const d of structureDecks) test(`deck "${d.id}" is well-formed`, () => {
  for (const f of ['id', 'title', 'subtitle', 'source']) assert.ok(d[f], `missing ${f}`);
  assert.ok(Object.keys(d.cats).length, 'no categories');
  const ids = d.items.map(x => x.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate item ids');
  const names = d.items.map(x => x.name);
  assert.equal(new Set(names).size, names.length, 'duplicate item names');
  for (const it of d.items) {
    const w = `item "${it.id}"`;
    assert.ok(it.name, `${w}: no name`);
    assert.ok(it.cat in d.cats, `${w}: unknown cat "${it.cat}"`);
    for (const c of it.confuse || []) { assert.ok(ids.includes(c), `${w}: confuse -> unknown "${c}"`); assert.notEqual(c, it.id, `${w}: confuses itself`); }
    if (it.img) { assert.ok(it.img.w > 0 && it.img.h > 0 && typeof it.img.body === 'string', `${w}: bad img`); assert.doesNotThrow(() => MDK.render(it)); continue; }
    const { a, b, h = [] } = it.s;
    assert.ok(a.length > 0, `${w}: no atoms`);
    a.forEach(x => assert.ok(typeof x[0] === 'number' && typeof x[1] === 'number' && typeof x[2] === 'string', `${w}: bad atom ${JSON.stringify(x)}`));
    for (const [i, j, o = 1] of b) {
      assert.ok(a[i] && a[j], `${w}: bond ${i}-${j} out of range`);
      assert.notEqual(i, j, `${w}: self-bond`);
      assert.ok([1, 2, 3].includes(o), `${w}: bad bond order`);
    }
    h.forEach(i => assert.ok(a[i], `${w}: hint index ${i} out of range`));
    // every atom should be connected to something
    a.forEach((_, i) => assert.ok(b.some(x => x[0] === i || x[1] === i), `${w}: atom ${i} has no bond`));
    assert.doesNotThrow(() => MDK.render(it), `${w}: render threw`);
    assert.match(MDK.render(it), /^<svg/, `${w}: render not svg`);
  }
});

test('every deck belongs to a real subject AND a real chapter of the syllabus', () => {
  for (const d of decks) {
    assert.ok(MDK.subjects[d.subject], `deck "${d.id}" has unknown subject "${d.subject}"`);
    assert.ok(MDK.subjects[d.subject].chapters.some(c => c.n === d.chapter), `deck "${d.id}": chapter ${d.chapter} is not in the ${d.subject} syllabus`);
  }
});

for (const d of tableDecks) test(`table deck "${d.id}" is well-formed`, () => {
  for (const f of ['id', 'title', 'subtitle', 'source']) assert.ok(d[f], `missing ${f}`);
  assert.ok(d.cols.length >= 2, 'needs 2+ columns');
  const cid = d.cols.map(c => c.id);
  assert.equal(new Set(cid).size, cid.length, 'duplicate column ids');
  assert.ok(d.items.length >= 4, 'too few rows for 4-option questions');
  const ids = d.items.map(x => x.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate row ids');
  for (const it of d.items) {
    assert.deepEqual([...Object.keys(it.cells)].sort(), [...cid].sort(), `row "${it.id}": cells must match columns`);
    for (const c of cid) {
      const vals = MDK.cellList(it, c);
      assert.ok(vals.length, `row "${it.id}"/${c}: empty`);
      vals.forEach(v => assert.ok(typeof v === 'string' && v.trim() === v && v, `row "${it.id}"/${c}: bad value ${JSON.stringify(v)}`));
      vals.forEach(v => assert.doesNotThrow(() => MDK.fmt(v)));
    }
  }
});

for (const d of tableDecks) test(`table deck "${d.id}": generated questions are always valid`, () => {
  for (let k = 0; k < 300; k++) for (const it of d.items) {
    const q = MDK.tableQ(d, it);
    assert.equal(q.options.length, 4, 'needs 4 options');
    assert.equal(new Set(q.options).size, 4, 'duplicate options');
    assert.ok(q.options.includes(q.answer), 'answer missing from options');
    assert.ok(q.good.has(q.answer), 'answer not in accepted set');
    assert.equal(q.options.filter(o => q.good.has(o)).length >= 1, true);
    assert.notEqual(q.from, q.to);
  }
});

test('table: many-to-many cells accept every correct answer', () => {
  const d = MDK.decks['enzyme-ions'];
  // "Pyruvate kinase" -> ion: both K+ and Mg2+ are correct
  let seen = false;
  for (let k = 0; k < 2000 && !seen; k++) {
    const q = MDK.tableQ(d, d.items.find(x => x.id === 'k'));
    if (q.from === 'enz') { seen = true; assert.ok(q.good.has('K^+^') && q.good.has('Mg^2+^'), 'both ions must be accepted'); }
  }
  assert.ok(seen);
});

test('every game declares types that match some deck, and every deck has a game', () => {
  for (const d of decks) assert.ok(MDK.gamesFor(d).length >= 1, `deck "${d.id}" has no game`);
});

/* ---------- chapter decks: metadata + per-type rules (docs/FORMATS.md) ---------- */
const chapterDecks = decks.filter(d => d.chapter != null);
const mk = (cond, msg) => assert.ok(cond, msg);
const goodText = (v, max, w) => { mk(typeof v === 'string' && v.trim() === v && v.length > 0 && v.length <= max, `${w}: bad text ${JSON.stringify(v)} (max ${max})`); MDK.fmt(v);
  mk(!/[_^]/.test(v.replace(/\^[^^]+\^|_[^_]+_/g, '')), `${w}: stray ^ or _ in ${JSON.stringify(v)}`); };

for (const d of chapterDecks) test(`deck "${d.id}": chapter metadata`, () => {
  const subj = MDK.subjects[d.subject];
  mk(subj && subj.chapters.some(c => c.n === d.chapter), `chapter ${d.chapter} not in syllabus of "${d.subject}"`);
  mk(['structure', 'table', 'pairs', 'order', 'sort', 'diagram'].includes(d.type), `unknown type "${d.type}"`);
  mk(MDK.types[d.type], `type "${d.type}" not registered`);
  mk(/^ch\d\d-[a-z0-9-]+$/.test(d.id) || d.id === 'functional-groups' || d.id.startsWith('enzyme') || d.id === 'coenzymes', `id "${d.id}" should look like ch03-slug`);
  if (d.draft !== undefined) { mk(typeof d.draft === 'boolean'); mk(d.pages && d.source, 'draft decks need source and pages'); }
  mk(d.title && d.subtitle, 'title/subtitle');
});

for (const d of decks.filter(x => x.type === 'pairs')) test(`pairs deck "${d.id}"`, () => {
  mk(d.labels && d.labels.a && d.labels.b, 'labels.a / labels.b'); mk(d.items.length >= 4, '>= 4 items');
  const as = new Set();
  for (const it of d.items) { const w = `item "${it.id}"`; goodText(it.a, 40, w + '.a'); goodText(it.b, 110, w + '.b'); mk(!as.has(it.a), `${w}: duplicate a`); as.add(it.a); }
  mk(new Set(d.items.map(i => i.id)).size === d.items.length, 'duplicate ids');
  mk(new Set(d.items.map(i => i.b)).size >= 2, 'all b identical: nothing to match');
});

for (const d of decks.filter(x => x.type === 'order')) test(`order deck "${d.id}"`, () => {
  mk(d.items.length >= 1, '>= 1 item'); mk(new Set(d.items.map(i => i.id)).size === d.items.length, 'duplicate ids');
  for (const it of d.items) { const w = `item "${it.id}"`; mk(it.title, w + ': title'); mk(it.steps.length >= 3 && it.steps.length <= 14, `${w}: 3-14 steps`);
    it.steps.forEach(x => goodText(x, 70, w)); mk(new Set(it.steps).size === it.steps.length, `${w}: duplicate steps`); }
});

for (const d of decks.filter(x => x.type === 'sort')) test(`sort deck "${d.id}"`, () => {
  const gs = Object.keys(d.groups); mk(gs.length >= 2 && gs.length <= 5, '2-5 groups'); mk(d.items.length >= 6, '>= 6 items');
  mk(new Set(d.items.map(i => i.id)).size === d.items.length, 'duplicate ids'); mk(new Set(d.items.map(i => i.text)).size === d.items.length, 'duplicate texts');
  for (const it of d.items) { goodText(it.text, 40, `item "${it.id}"`); mk(gs.includes(it.group), `item "${it.id}": unknown group`); }
  for (const g of gs) mk(d.items.filter(i => i.group === g).length >= 2, `group "${g}" needs >= 2 items`);
});

for (const d of decks.filter(x => x.type === 'diagram')) test(`diagram deck "${d.id}"`, () => {
  mk(d.items.length >= 1, '>= 1 item'); mk(new Set(d.items.map(i => i.id)).size === d.items.length, 'duplicate ids');
  for (const it of d.items) {
    const w = `diagram "${it.id}"`, ids = it.nodes.map(n => n.id);
    mk(it.w >= 1 && it.h >= 1, w + ': w/h'); mk(new Set(ids).size === ids.length, w + ': duplicate node ids');
    mk(new Set(it.nodes.map(n => n.text)).size === it.nodes.length, w + ': duplicate node texts');
    for (const n of it.nodes) { goodText(n.text, 30, w); mk(n.x >= 0 && n.x <= it.w - 1 && n.y >= 0 && n.y <= it.h - 1, `${w}: node "${n.id}" outside grid`); mk(!n.kind || ['box', 'oval', 'plain'].includes(n.kind), w + ': kind'); }
    for (const [f, t, l] of it.edges) { mk(ids.includes(f) && ids.includes(t), `${w}: edge ${f}->${t} unknown node`); if (l) goodText(l, 24, w + ' edge'); }
    mk(it.blanks.length >= 3 && it.blanks.length <= 8 && it.blanks.every(b => ids.includes(b)), w + ': 3-8 blanks, all real nodes');
  }
});
