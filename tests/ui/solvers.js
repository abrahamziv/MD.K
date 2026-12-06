/* Deck-data-driven solvers + real-input primitives for the MD.K UI harness.
   Nothing here calls game internals: the answer is derived from the deck data (MDK.decks, passed in as JSON) and what
   is visible on screen (text / SVG markup of targets and chips), then performed with real mouse / touch / keyboard. */
'use strict';

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ------------------------------------------------------------------ input primitives */
class Input {
  /* kind: 'mouse' (desktop) | 'touch' (phone / iPad: CDP Input.dispatchTouchEvent for drags, touchscreen.tap for taps) */
  constructor(page, kind, cdp) { this.tid = 100; this.page = page; this.kind = kind; this.cdp = cdp; }
  async tap(x, y) {
    if (this.kind === 'touch') {   /* same CDP touch pipeline (and touch id) as drag(): mixing with page.touchscreen.tap broke taps after a drag */
      const send = (type, pts) => this.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
      await send('touchStart', [{ x, y, id: ++this.tid }]); await sleep(30); await send('touchEnd', []);
    } else await this.page.mouse.click(x, y);
  }
  async drag(x1, y1, x2, y2, steps = 10, retarget) {   /* retarget(): async () => {x,y} of the target NOW (the page may auto-scroll while a chip is held near an edge) */
    if (this.kind === 'mouse') {
      const m = this.page.mouse;
      await m.move(x1, y1); await m.down(); await m.move(x1 + (x2 > x1 ? 8 : -8), y1 + (y2 > y1 ? 8 : -8), { steps: 2 });
      await m.move(x2, y2, { steps }); await sleep(60);
      if (retarget) for (let k = 0; k < 3; k++) { const t = await retarget(); if (!t || (Math.abs(t.x - x2) < 2 && Math.abs(t.y - y2) < 2)) break; x2 = t.x; y2 = t.y; await m.move(x2, y2, { steps: 3 }); await sleep(60); }
      await m.up();
    } else {
      const tid = ++this.tid, send = (type, x, y) => this.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: tid }] });
      await send('touchStart', x1, y1);
      await send('touchMove', x1 + (x2 > x1 ? 8 : -8), y1 + (y2 > y1 ? 8 : -8));
      for (let i = 1; i <= steps; i++) { await send('touchMove', x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps); await sleep(8); }
      await sleep(60);
      if (retarget) for (let k = 0; k < 3; k++) { const t = await retarget(); if (!t || (Math.abs(t.x - x2) < 2 && Math.abs(t.y - y2) < 2)) break; x2 = t.x; y2 = t.y; await send('touchMove', x2, y2); await sleep(60); }
      await send('touchEnd', x2, y2);
    }
  }
}

/* ------------------------------------------------------------------ page side planner (self-contained: serialised into the page) */
function planFn({ deck, game, wrong }) {
  const plain = s => String(s).replace(/\^(.+?)\^/g, '$1').replace(/_(.+?)_/g, '$1').replace(/\s+/g, ' ').trim();
  const txt = el => el.textContent.replace(/\s+/g, ' ').trim();
  const cellList = (it, c) => [].concat(it.cells[c]);
  if (document.querySelector('.summary')) return { state: 'summary' };
  const stage = document.querySelector('.stage');
  if (!stage) return { state: 'nostage' };

  /* signatures of the structure pictures */
  const sigs = (window.__mdkSigs = window.__mdkSigs || {});
  if (deck.type === 'structure' && !sigs[deck.id]) {
    const tmp = document.createElement('div'); sigs[deck.id] = {};
    deck.items.forEach(it => { tmp.innerHTML = MDK.render(it); sigs[deck.id][it.id] = tmp.querySelector('svg').outerHTML; });
  }
  const sigOf = el => { const s = el.querySelector('svg'); return s ? s.outerHTML : null; };
  const itemsBySig = sg => deck.items.filter(it => sigs[deck.id][it.id] === sg);

  /* --- build the model: targets (what is asked), chips (what can be moved), and per-target expected chip keys --- */
  let targets = [], chips = [], mc = null;
  const lbl = deck.labels || { a: '', b: '' };

  if (game === 'mcq' || game === 'tmcq' || game === 'pmcq') {
    const opts = [...stage.querySelectorAll('.opt')];
    const nextBtn = stage.querySelector('.after .next');
    if (nextBtn) { const r0 = nextBtn.getBoundingClientRect(), offscreen = r0.bottom > innerHeight || r0.top < 0; nextBtn.scrollIntoView({ block: 'nearest' }); return { state: 'next', offscreen, rect: rect(nextBtn) }; }
    if (!opts.length) return { state: 'wait' };
    if (opts.every(o => o.disabled)) return { state: 'after-ok' };
    let good;
    if (game === 'mcq') {
      const n2s = /איזה מבנה/.test(txt(stage.querySelector('.ask')));
      const pr = stage.querySelector('.prompt');
      if (!n2s) {
        const names = itemsBySig(sigOf(pr)).map(it => plain(it.name));
        if (!names.length) return { state: 'error', msg: 'prompt picture not found in deck data' };
        good = opts.map(o => names.includes(txt(o.querySelector('[dir]'))));
      } else {
        const its = deck.items.filter(it => plain(it.name) === txt(pr));
        if (!its.length) return { state: 'error', msg: 'prompt name not found in deck data: ' + txt(pr) };
        const sg = its.map(it => sigs[deck.id][it.id]);
        good = opts.map(o => sg.includes(sigOf(o)));
      }
    } else if (game === 'tmcq') {
      const b = [...stage.querySelectorAll('.ask b')].map(txt);
      const f = deck.cols.find(c => plain(c.label) === b[0]), t = deck.cols.find(c => plain(c.label) === b[1]);
      const prompt = txt(stage.querySelector('.tprompt'));
      const set = new Set();
      deck.items.forEach(r => { if (cellList(r, f.id).map(plain).includes(prompt)) cellList(r, t.id).forEach(v => set.add(plain(v))); });
      good = opts.map(o => set.has(txt(o.querySelector('[dir]'))));
    } else {
      const b = [...stage.querySelectorAll('.ask b')].map(txt);
      const prompt = txt(stage.querySelector('.tprompt'));
      let to = b[1] === lbl.b && b[1] !== lbl.a ? 'b' : b[1] === lbl.a && b[1] !== lbl.b ? 'a' : null;
      if (!to) to = deck.items.some(x => plain(x.a) === prompt) ? 'b' : 'a';
      const from = to === 'b' ? 'a' : 'b';
      const set = new Set(deck.items.filter(x => plain(x[from]) === prompt).map(x => plain(x[to])));
      good = opts.map(o => set.has(txt(o.querySelector('[dir]'))));
    }
    if (!good.some(Boolean)) return { state: 'error', msg: 'no option matches deck data' };
    const idx = wrong ? good.findIndex(g => !g) : good.findIndex(Boolean);
    return { state: 'opt', idx: idx < 0 ? good.findIndex(Boolean) : idx, wrongPicked: wrong && idx >= 0, n: opts.length };
  }

  function rect(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; }

  if (game === 'dnd') {
    const tg = [...stage.querySelectorAll('.tgt:not(.done)')];
    const ch = [...stage.querySelectorAll('.chip:not(:disabled)')];
    const s2n = /שם למבנה/.test(txt(stage.querySelector('.ask')));
    targets = tg.map(el => {
      const main = el.querySelector('.tgt-main');
      if (s2n) return { el, drop: el, expected: itemsBySig(sigOf(main)).map(it => plain(it.name)) };
      const its = deck.items.filter(it => plain(it.name) === txt(main));
      return { el, drop: el, expected: its.map(it => sigs[deck.id][it.id]) };
    });
    chips = ch.map(el => ({ el, key: s2n ? txt(el) : sigOf(el) }));
  } else if (game === 'pmatch') {
    const tg = [...stage.querySelectorAll('.pm-tgt:not(.done)')];
    const ch = [...stage.querySelectorAll('.pm-chip:not(:disabled)')];
    const b = [...stage.querySelectorAll('.ask b')].map(txt);
    const tTexts = tg.map(e => txt(e.querySelector('.pm-name')));
    let tside = b[1] === lbl.a && b[1] !== lbl.b ? 'a' : b[1] === lbl.b && b[1] !== lbl.a ? 'b' : null;
    if (!tside) tside = tTexts.every(t => deck.items.some(x => plain(x.a) === t)) ? 'a' : 'b';
    const cside = tside === 'a' ? 'b' : 'a';
    targets = tg.map((el, i) => ({ el, drop: el.querySelector('.pm-slot') || el, expected: deck.items.filter(x => plain(x[tside]) === tTexts[i]).map(x => plain(x[cside])) }));
    chips = ch.map(el => ({ el, key: txt(el) }));
  } else if (game === 'tfill') {
    const holes = [...stage.querySelectorAll('.hole:not(.filled)')];
    chips = [...stage.querySelectorAll('.tchip:not(:disabled)')].map(el => ({ el, key: txt(el) }));
    targets = holes.map(h => {
      const td = h.closest('td'), tr = h.closest('tr'), ci = [...tr.children].indexOf(td), col = deck.cols[ci].id;
      const cells = [...tr.children].map(c => txt(c));
      const cands = deck.items.filter(it => deck.cols.every((c, k) => k === ci || cellList(it, c.id).map(plain).join(', ') === cells[k]));
      const hi = [...td.children].filter(c => !c.classList.contains('sep')).indexOf(h);
      return { el: h, drop: h, expected: cands.map(it => plain(cellList(it, col)[hi])), ambiguous: cands.length > 1 };
    });
  } else if (game === 'sort') {
    const bks = [...stage.querySelectorAll('.bk')];
    chips = [...stage.querySelectorAll('.schip:not(:disabled)')].map(el => ({ el, key: txt(el) }));
    const labelOf = bk => txt(bk.querySelector('.bk-h'));
    targets = bks.map(bk => ({ el: bk, drop: bk.querySelector('.bk-h') || bk,
      expected: deck.items.filter(it => plain(deck.groups[it.group]) === labelOf(bk)).map(it => plain(it.text)) }));
  } else if (game === 'dlabel') {
    const title = txt(stage.querySelector('.dg-title'));
    const it = deck.items.find(x => x.title === title || plain(x.title) === title) || deck.items[0];   /* the title is shown raw (see report: ^ _ markup not rendered) */
    const holes = [...stage.querySelectorAll('.dg-hole-r')].filter(h => !h.parentNode.classList.contains('dg-ok'));
    chips = [...stage.querySelectorAll('.dchip:not(:disabled)')].map(el => ({ el, key: txt(el) }));
    targets = holes.map(h => {
      const cx = +h.getAttribute('x') + +h.getAttribute('width') / 2, cy = +h.getAttribute('y') + +h.getAttribute('height') / 2;
      let best = null, bd = 1e9;
      it.nodes.forEach(n => { const d = Math.hypot((n.x + .5) * 150 - cx, (n.y + .5) * 70 - cy); if (d < bd) { bd = d; best = n; } });
      return { el: h, drop: h, expected: best ? [plain(best.text)] : [] };
    });
  } else return { state: 'error', msg: 'no planner for game ' + game };

  if (!chips.length || !targets.length) return { state: 'wait' };
  let pair = null;
  if (!wrong) {
    for (const t of targets) { const c = chips.find(c => t.expected.includes(c.key)); if (c) { pair = { c, t }; break; } }
    if (!pair) return { state: 'error', msg: 'no chip matches any target: targets=' + JSON.stringify(targets.map(t => t.expected.map(s => String(s).slice(0, 30)))) + ' chips=' + JSON.stringify(chips.map(c => String(c.key).slice(0, 30))) };
  } else {
    for (const t of targets) { const c = chips.find(c => !t.expected.includes(c.key)); if (c) { pair = { c, t }; break; } }
    if (!pair) { wrong = false; for (const t of targets) { const c = chips.find(c => t.expected.includes(c.key)); if (c) { pair = { c, t }; break; } } }
    if (!pair) return { state: 'wait' };
  }

  /* bring both ends into view: chip inside its (sticky) tray, target in the free area between the play bar and the tray */
  const { c, t } = pair;
  c.el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  const tray = document.querySelector('.stage .tray'), bar = document.querySelector('.playbar');
  const trayTop = tray ? Math.min(innerHeight, tray.getBoundingClientRect().top) : innerHeight, barBot = bar ? bar.getBoundingClientRect().bottom : 0;
  const want = (barBot + trayTop) / 2, tb = t.drop.getBoundingClientRect();
  const dy = tb.top + tb.height / 2 - want;
  if (Math.abs(dy) > 2) window.scrollBy(0, dy);
  const wrapEl = t.drop.closest && t.drop.closest('.dg-wrap');
  if (wrapEl && wrapEl.scrollWidth > wrapEl.clientWidth) {
    const wb = wrapEl.getBoundingClientRect(), r = t.drop.getBoundingClientRect();
    wrapEl.scrollLeft += (r.left + r.width / 2) - (wb.left + wb.width / 2);
  }
  window.__mdkTgt = t.drop;
  const from = rect(c.el), to = rect(t.drop);
  const hitT = document.elementFromPoint(to.x, to.y), hitC = document.elementFromPoint(from.x, from.y);
  return {
    state: 'act', wrongDrop: wrong, from, to, vw: innerWidth, vh: innerHeight, ambiguous: !!t.ambiguous,
    targetObscured: !(hitT && (t.el.contains(hitT) || t.drop.contains(hitT) || hitT.contains(t.drop) || t.el === hitT)),
    chipObscured: !(hitC && (c.el.contains(hitC) || hitC === c.el)),
    offscreen: to.x < 0 || to.y < 0 || to.x > innerWidth || to.y > innerHeight || from.x < 0 || from.y < 0 || from.x > innerWidth || from.y > innerHeight,
    nChips: chips.length, nTargets: targets.length
  };
}

/* snapshot used for "did the drop change anything" and feedback checks */
function stateFn() {
  const q = s => document.querySelectorAll(s).length;
  return {
    done: q('.tgt.done') + q('.hole.filled') + q('.chip.placed') + q('.chip.used') + q('.dg-ok') + q('.pm-tgt.done') + q('.opt:disabled'),
    chips: q('.chip:not(:disabled)'),
    shake: q('.shake') + q('.chip.miss') + q('.chip.nope') + q('.hole.shake') + q('.dg-hole-r.shake'),
    ghost: q('.drag-ghost'), summary: q('.summary'), round: (document.querySelector('.stage') || {}).innerHTML ? document.querySelector('.stage').innerHTML.length : 0
  };
}

/* ------------------------------------------------------------------ game solvers */
/* opts: { mode:'drag'|'tap'|'mixed', wrongEvery:0|n, input:Input, onNote(text), timeout }
   returns { actions, wrongDrops, feedbackSeen, retries } */
async function solveGeneric(page, deck, game, opts) {
  const { input } = opts, t0 = Date.now(), timeout = opts.timeout || 90000;
  const stat = { actions: 0, wrongDrops: 0, feedbackSeen: 0, retries: 0, obscured: 0, notes: [] };
  let stuck = 0, lastSig = '', acts = 0, lastPlan = null;
  while (Date.now() - t0 < timeout) {
    const wantWrong = opts.wrongEvery && acts % opts.wrongEvery === opts.wrongEvery - 1 && stat.wrongDrops < (opts.maxWrong || 3);
    const p = await page.evaluate(planFn, { deck, game, wrong: !!wantWrong }).catch(e => ({ state: 'error', msg: 'evaluate: ' + e.message }));
    lastPlan = p;
    if (p.state === 'summary') return stat;
    if (p.state === 'error') throw new Error('planner: ' + p.msg);
    if (p.state === 'nostage') throw new Error('stage vanished');
    if (['wait', 'after-ok'].includes(p.state)) {
      if (p.state === 'after-ok') await page.keyboard.press('Enter');   /* skip the 750 ms auto-advance via the documented key */
      await sleep(60); continue;
    }
    if (p.state === 'next') { if (p.offscreen) stat.notes.push('after a wrong answer the Next button / verdict is below the fold (had to scroll)'); await input.tap(p.rect.x, p.rect.y); await sleep(40); continue; }
    if (p.state === 'opt') {
      /* mcq family: alternate real click / keyboard 1-4 */
      const useKey = acts % 2 === 1; acts++;
      if (p.wrongPicked) stat.wrongDrops++;
      if (useKey) await page.keyboard.press(String(p.idx + 1));
      else {
        const r = await page.evaluate(i => { const b = document.querySelectorAll('.stage .opt')[i]; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, hit: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === b || b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) }; }, p.idx);
        if (!r.hit) stat.notes.push('option covered at click point');
        await input.tap(r.x, r.y);
      }
      stat.actions++;
      if (p.wrongPicked) {
        await sleep(50);
        const fb = await page.evaluate(() => !!document.querySelector('.verdict.bad') && !!document.querySelector('.opt.wrong') && !!document.querySelector('.opt.right'));
        if (fb) stat.feedbackSeen++; else stat.notes.push('wrong mcq answer: no feedback shown');
      }
      continue;
    }
    /* act: drag or tap-tap */
    acts++;
    if (p.targetObscured) { stat.obscured++; stat.notes.push('target covered at drop point'); }
    if (p.chipObscured) stat.notes.push('chip covered at grab point');
    if (p.offscreen) stat.notes.push('end point off-screen');
    const sig = JSON.stringify([p.from, p.to]); stuck = sig === lastSig ? stuck + 1 : 0; lastSig = sig;
    if (stuck > 8) throw new Error(`stuck: same action repeated ${stuck}x (${game}) targetObscured=${p.targetObscured} chipObscured=${p.chipObscured}`);
    if (stuck > 0) stat.retries++;
    const before = await page.evaluate(stateFn);
    const mode = stuck >= 2 ? (stuck % 2 ? 'tap' : 'drag') : opts.mode === 'mixed' ? (acts % 2 ? 'tap' : 'drag') : opts.mode;
    if (mode === 'tap') { await input.tap(p.from.x, p.from.y); await sleep(40); await input.tap(p.to.x, p.to.y); }
    else await input.drag(p.from.x, p.from.y, p.to.x, p.to.y, 10, () => page.evaluate(() => { const e = window.__mdkTgt; if (!e || !e.isConnected) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }));
    stat.actions++;
    let after = await page.evaluate(stateFn);
    for (let w = 0; w < 12 && after.done === before.done && after.shake === before.shake && !after.summary && after.round === before.round; w++) { await sleep(40); after = await page.evaluate(stateFn); }
    if (after.ghost) { await sleep(120); const g2 = await page.evaluate(() => document.querySelectorAll('.drag-ghost').length); if (g2) throw new Error('drag ghost left behind after drop'); }
    if (p.wrongDrop) { stat.wrongDrops++; if (after.shake > before.shake || after.shake > 0) stat.feedbackSeen++; else stat.notes.push('wrong drop gave no visible feedback'); if (after.done > before.done && !after.summary) stat.notes.push('WRONG drop was accepted as a placement'); }
  }
  const dump = await page.evaluate(() => ((document.querySelector('.stage') || document.body).innerText || '').replace(/\s+/g, ' ').slice(0, 160)).catch(() => '?');
  throw new Error('solver timeout ' + timeout + 'ms; last plan ' + JSON.stringify(lastPlan).slice(0, 200) + '; screen: ' + dump);
}

/* order game: drag handle / up-down buttons / keyboard. */
async function solveOrder(page, deck, opts) {
  const { input } = opts, t0 = Date.now(), stat = { actions: 0, wrongDrops: 0, feedbackSeen: 0, retries: 0, notes: [], methods: {} };
  const plain = s => String(s).replace(/\^(.+?)\^/g, '$1').replace(/_(.+?)_/g, '$1').replace(/\s+/g, ' ').trim();
  const methods = opts.orderMethods || ['drag', 'buttons', 'keys'];
  let round = 0;
  const read = () => page.evaluate(() => {
    if (document.querySelector('.summary')) return { summary: true };
    const ul = document.querySelector('.ord-steps'); if (!ul) return { wait: true };
    return { steps: [...ul.children].map(li => { const r = li.getBoundingClientRect(), g = li.querySelector('.ord-grip').getBoundingClientRect(), u = li.querySelector('.ord-up').getBoundingClientRect(), d = li.querySelector('.ord-dn').getBoundingClientRect();
      return { t: li.querySelector('.ord-text').textContent.replace(/\s+/g, ' ').trim(), top: r.top, bot: r.bottom, h: r.height, gx: g.left + g.width / 2, gy: g.top + g.height / 2, ux: u.left + u.width / 2, uy: u.top + u.height / 2, dx: d.left + d.width / 2, dy: d.top + d.height / 2, tx: r.left + r.width * .5, ty: r.top + r.height / 2, uw: u.width, uh: u.height }; }),
      title: (document.querySelector('.ord-title') || {}).textContent, vh: innerHeight, finished: !!document.querySelector('.ord-check.next') };
  });
  const scrollTo = i => page.evaluate(i => { const li = document.querySelectorAll('.ord-steps > li')[i]; li.scrollIntoView({ block: 'center' }); }, i);
  while (Date.now() - t0 < (opts.timeout || 120000)) {
    let s = await read();
    if (s.summary) return stat;
    if (s.wait || !s.steps) { await sleep(60); continue; }
    const item = deck.items.find(it => it.steps.length === s.steps.length && it.steps.every(x => s.steps.some(y => y.t === plain(x))));
    if (!item) throw new Error('order: no deck item matches on-screen steps: ' + s.steps.map(x => x.t).join(' | ').slice(0, 200));
    const want = item.steps.map(plain), n = want.length;
    const method = methods[round % methods.length]; round++; stat.methods[method] = (stat.methods[method] || 0) + 1;
    const wrongRound = opts.wrongRounds && round % opts.wrongRounds === 0;
    if (wrongRound) {
      /* wrong path: press check on the shuffled list -> feedback, then 'show answer' */
      const clickSel = async sel => { const r = await page.evaluate(sel => { const b = document.querySelector(sel); b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel); await input.tap(r.x, r.y); };
      await clickSel('.ord-check'); await sleep(60);
      const fb = await page.evaluate(() => ({ bad: document.querySelector('.ord-msg.bad') ? document.querySelector('.ord-msg').textContent : '', wrong: document.querySelectorAll('.ord-step.wrong').length }));
      if (fb.bad && fb.wrong) stat.feedbackSeen++; else stat.notes.push('order: wrong check gave no feedback');
      stat.wrongDrops++;
      await clickSel('.ord-show'); await sleep(60);
      await clickSel('.ord-check'); await sleep(80); stat.actions += 3; continue;
    }
    for (let k = 0; k < n; k++) {
      let cur = await read(); if (cur.summary) break;
      let j = cur.steps.findIndex(x => x.t === want[k]);
      if (j < 0) throw new Error('order: step vanished ' + want[k]);
      let guard = 0;
      while (j !== k && guard++ < n + 4) {
        cur = await read(); j = cur.steps.findIndex(x => x.t === want[k]); if (j === k) break;
        if (method === 'drag') {
          await scrollTo(j); cur = await read(); j = cur.steps.findIndex(x => x.t === want[k]);
          const a = cur.steps[j], b = cur.steps[k];
          if (b.top < 0 || b.bot > cur.vh || a.top < 0 || a.bot > cur.vh) {
            stat.notes.push('drag: source/target card not both on screen, used ▲ buttons');
            const u = cur.steps[j]; await input.tap(u.ux, u.uy); stat.actions++; continue;
          }
          const ty = j > k ? b.top + 3 : b.bot - 3;
          await input.drag(a.gx, a.gy, a.gx, ty, 8);
        } else if (method === 'buttons') {
          await scrollTo(j); cur = await read(); j = cur.steps.findIndex(x => x.t === want[k]);
          const a = cur.steps[j]; if (a.uw < 24 || a.uh < 24) stat.notes.push('▲▼ buttons smaller than 24px');
          if (j > k) await input.tap(a.ux, a.uy); else await input.tap(a.dx, a.dy);
        } else {
          await scrollTo(j); cur = await read(); const a = cur.steps[j];
          await page.evaluate(i => document.querySelectorAll('.ord-steps > li')[i].focus({ preventScroll: true }), j);
          while (j > k) { await page.keyboard.press('ArrowUp'); j--; stat.actions++; }
          while (j < k) { await page.keyboard.press('ArrowDown'); j++; stat.actions++; }
          void a;
        }
        stat.actions++; await sleep(15);
        const g = await page.evaluate(() => document.querySelectorAll('.drag-ghost').length);
        if (g) { await sleep(100); if (await page.evaluate(() => document.querySelectorAll('.drag-ghost').length)) throw new Error('order: drag ghost left behind'); }
      }
    }
    if (await page.evaluate(() => !!document.querySelector('.summary'))) return stat;
    const final = await read();
    if (!final.steps || final.steps.some((x, i) => x.t !== want[i])) throw new Error(`order (${method}): final order wrong: ${final.steps && final.steps.map(x => x.t).join(' | ').slice(0, 200)}`);
    const cr = await page.evaluate(() => { const b = document.querySelector('.ord-check'); b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await input.tap(cr.x, cr.y); await sleep(60);
    let ok = await page.evaluate(() => !!document.querySelector('.ord-msg.good'));
    if (!ok) { await sleep(400); ok = await page.evaluate(() => !!document.querySelector('.ord-msg.good')); if (ok) stat.notes.push('order check feedback took > 60ms'); }
    if (!ok) { if (process.env.MDK_DEBUG) await page.screenshot({ path: process.env.MDK_DEBUG + '/order-fail.png' }); const hit = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e.tagName + '.' + e.className); }, [cr.x, cr.y]); stat.notes.push('check tap hit ' + hit + ' at ' + Math.round(cr.x) + ',' + Math.round(cr.y)); }
    if (!ok) throw new Error(`order (${method}): correct order not accepted by check; notes=${stat.notes.join(';')} msg=${await page.evaluate(() => document.querySelector('.ord-msg').textContent)} dom=${(await read()).steps.map(x => x.t).join('/')} item=${item.id}`);
    const nr = await page.evaluate(() => { const b = document.querySelector('.ord-check'); b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await input.tap(nr.x, nr.y); await sleep(60); stat.actions += 2;
  }
  throw new Error('order solver timeout');
}

async function solve(page, deck, game, opts) {
  if (game === 'order') return solveOrder(page, deck, opts);
  return solveGeneric(page, deck, game, opts);
}

module.exports = { Input, solve, sleep, planFn, stateFn };
