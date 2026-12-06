/* Diagram engine: pure logic (hidden-node choice, text wrapping, edge clipping) and SVG renderer. */
const test = require('node:test'), assert = require('node:assert/strict');
const { loadMDK } = require('./helpers');
const { MDK } = loadMDK();
const L = MDK.diagramLogic;

const item = {
  id: 'p', title: 'Test', w: 5, h: 3,
  nodes: [{ id: 'a', x: 0, y: 1, text: 'Glucose' }, { id: 'b', x: 2, y: 1, text: 'Glucose 6-phosphate', kind: 'oval' },
    { id: 'c', x: 4, y: 1, text: 'Ca^2+^ and H_2_O' }, { id: 'd', x: 2, y: 0, text: 'Phosphoenolpyruvate', kind: 'plain' }],
  edges: [['a', 'b', 'Hexokinase'], ['b', 'c'], ['c', 'b'], ['b', 'd', 'a very long label that has to wrap']],
  blanks: ['b', 'c', 'd', 'zzz']
};

test('registered type and game', () => {
  assert.equal(MDK.types.diagram.min, 1);
  assert.ok(MDK.games.dlabel.types.includes('diagram'));
  assert.equal(typeof MDK.renderDiagram, 'function');
});

test('pickHidden: only real blanks, min(5, n), no duplicates', () => {
  for (let i = 0; i < 30; i++) {
    const h = L.pickHidden(item, 5);
    assert.equal(h.length, 3);
    assert.equal(new Set(h).size, 3);
    assert.ok(h.every(x => ['b', 'c', 'd'].includes(x)));
  }
  const big = { nodes: Array.from({ length: 9 }, (_, i) => ({ id: 'n' + i })), blanks: Array.from({ length: 8 }, (_, i) => 'n' + i) };
  assert.equal(L.pickHidden(big, 5).length, 5);
  assert.equal(L.pickHidden(big, 5, () => 0).length, 5);
  assert.equal(L.pickHidden({ nodes: big.nodes }, 5).length, 5);   // no blanks -> any node
});

test('pickHidden is random enough', () => {
  const seen = new Set();
  for (let i = 0; i < 80; i++) seen.add(L.pickHidden({ nodes: big8(), blanks: big8().map(n => n.id) }, 2).join());
  assert.ok(seen.size > 5);
  function big8() { return Array.from({ length: 8 }, (_, i) => ({ id: 'n' + i })); }
});

test('wrap: lines stay within width, words kept whole, long words shrink the font', () => {
  const w = L.wrap('Glucose 6-phosphate dehydrogenase', 124);
  assert.ok(w.lines.length >= 2);
  assert.ok(w.width <= 124 + 0.01);
  assert.equal(w.plain.join(' '), 'Glucose 6-phosphate dehydrogenase');
  const long = L.wrap('Phosphoenolpyruvate', 96);
  assert.equal(long.lines.length, 1);
  assert.ok(long.fs < 14 && long.fs >= 10);
  assert.equal(L.wrap('Ca^2+^ H_2_O', 124).plain[0], 'Ca2+ H2O');
});

test('exitT: rectangle and ellipse borders', () => {
  const rect = { kind: 'box', hw: 68, hh: 23 }, ell = { kind: 'oval', hw: 69, hh: 24 };
  assert.ok(Math.abs(L.exitT(rect, 0, 0, 1, 0) - 68) < 1e-9);
  assert.ok(Math.abs(L.exitT(rect, 0, 0, 0, -1) - 23) < 1e-9);
  assert.ok(Math.abs(L.exitT(ell, 0, 0, 1, 0) - 69) < 1e-9);
  assert.ok(Math.abs(L.exitT(ell, 0, 0, 0, 1) - 24) < 1e-9);
  const u = Math.SQRT1_2, t = L.exitT(ell, 0, 0, u, u), x = t * u, y = t * u;
  assert.ok(Math.abs(x * x / 69 / 69 + y * y / 24 / 24 - 1) < 1e-9);
  const d = L.exitT(rect, 0, 0, u, u); assert.ok(Math.abs(d * u - 23) < 1e-9);  // diagonal hits the short side first
});

test('edgeSegment ends outside both borders, pointing from a to b', () => {
  const a = L.nodeGeom(item.nodes[0]), b = L.nodeGeom(item.nodes[1]);
  const s = L.edgeSegment(a, b, 0, 2);
  assert.ok(Math.abs(s.x1 - (a.cx + a.hw + 2)) < 1e-6 && Math.abs(s.y1 - a.cy) < 1e-6);
  assert.ok(Math.abs(s.x2 - (b.cx - b.hw - 2)) < 1e-6);
  assert.ok(s.x2 > s.x1);
  const o = L.edgeSegment(a, b, 7, 0);
  assert.ok(Math.abs(o.y1 - a.cy) > 6 && Math.abs(o.y1 - o.y2) < 1e-6);   // parallel shift
});

test('renderDiagram: nodes, edges, arrowheads, holes', () => {
  const svg = MDK.renderDiagram(item, { hide: ['b', 'c'] });
  assert.match(svg, /^<svg[^>]*viewBox="0 0 750 210"/);
  assert.equal((svg.match(/data-node="/g) || []).length, 2);
  assert.equal((svg.match(/class="dg-edge"/g) || []).length, 4);
  assert.equal((svg.match(/marker-end/g) || []).length, 4);
  assert.match(svg, />Hexokinase</);
  assert.match(svg, /<tspan/);
  assert.equal((svg.match(/data-node="/g) || []).length, 2);
  const none = MDK.renderDiagram(item);
  assert.ok(!/data-node/.test(none));
  const holes = MDK.renderDiagram(item, { hide: ['b'], onlyHoles: true });
  assert.ok(!/dg-edge/.test(holes) && (holes.match(/class="dg-n /g) || []).length === 1);
});

test('renderDiagram escapes text', () => {
  const svg = MDK.renderDiagram({ title: 'x<y', w: 1, h: 1, nodes: [{ id: 'a', x: 0, y: 0, text: '<b>&' }], edges: [], blanks: ['a'] });
  assert.ok(!svg.includes('<b>') && svg.includes('&lt;b&gt;&amp;'));
});

test('type card/browse produce markup', () => {
  const d = { id: 'dd', type: 'diagram', items: [item] };
  assert.match(MDK.types.diagram.card(item, d), /<svg/);
  assert.match(MDK.types.diagram.browse(d, () => '1/2'), /1\/2/);
});
