/* The syllabus data is copied by hand from the official PDF; these tests pin down the facts that are easy to mistype. */
const test = require('node:test'), assert = require('node:assert/strict');
const { loadMDK } = require('./helpers');
const { MDK } = loadMDK();
const nums = id => MDK.subjects[id].chapters.map(c => c.n);

test('four subjects in syllabus order', () => assert.deepEqual(Object.keys(MDK.subjects), ['biochem', 'molbio', 'cellbio', 'physio']));

test('chapter numbers match the syllabus PDF', () => {
  assert.deepEqual([...nums('biochem')], [1, 2, 3, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23]);
  assert.deepEqual([...nums('molbio')], [1, 4, 5, 6, 7, 8, 9]);
  assert.deepEqual([...nums('cellbio')], [10, 12, 13, 14, 15, 16, 17, 18, 19]);
  assert.deepEqual([...nums('physio')], [1, 2, 4, 5, 6, 12]);
});

test('biochemistry: chapters 2-7, 15-19, 21 are required in full; the others only in parts', () => {
  const full = [2, 3, 4, 5, 6, 7, 15, 16, 17, 18, 19, 21];
  for (const c of MDK.subjects.biochem.chapters) assert.equal(c.scope, full.includes(c.n) ? 'full' : 'parts', `chapter ${c.n}`);
});

test('biochemistry partial chapters list exactly the syllabus sub-sections', () => {
  const parts = n => MDK.subjects.biochem.chapters.find(c => c.n === n).parts.filter(p => p !== 'Introduction').map(p => p.split(' ')[0]);
  assert.deepEqual([...parts(1)], ['1.2', '1.3']);
  assert.deepEqual([...parts(12)], ['12.1', '12.2', '12.4']);        // 12.3 is NOT in the exam
  assert.deepEqual([...parts(13)], ['13.1', '13.2', '13.3', '13.4', '13.5']);
  assert.deepEqual([...parts(14)], ['14.1', '14.3', '14.4', '14.5', '14.6']); // 14.2 is NOT in the exam
  assert.deepEqual([...parts(22)], ['22.2']);
  assert.deepEqual([...parts(23)], ['23.2', '23.3']);
});

test('physiology exclusions are recorded', () => {
  const c = n => MDK.subjects.physio.chapters.find(x => x.n === n);
  assert.deepEqual([...c(1).except], ['Oncotic Pressure', 'Specific Gravity']);
  assert.equal(c(5).except.length, 3); assert.equal(c(6).except.length, 2);
  assert.equal(c(12).parts.length, 6); assert.equal(c(12).except.length, 8);
  assert.equal(c(4).scope, 'parts');
});

test('every chapter is well-formed', () => {
  for (const s of Object.values(MDK.subjects)) {
    assert.ok(s.title && s.en && s.book && s.rule, `${s.id}: missing field`);
    for (const c of s.chapters) {
      assert.ok(['full', 'parts', 'except'].includes(c.scope), `${s.id} ${c.n}: bad scope`);
      assert.ok(c.title || (c.parts && c.parts.length), `${s.id} ${c.n}: no title and no parts`);
      if (c.scope === 'parts') assert.ok(c.parts.length, `${s.id} ${c.n}: parts scope needs parts`);
      if (c.scope === 'except') assert.ok(c.except.length, `${s.id} ${c.n}: except scope needs except`);
    }
  }
});
