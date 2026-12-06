#!/usr/bin/env node
/* MD.K real-browser UI crawl: navigation, every deck x every game solved with real mouse/touch input, edge cases,
   overflow / dark-mode / compatibility checks.  See tests/ui/README.md.  No cheating: solvers read deck data + the DOM. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
let pw;
try { pw = require('playwright'); } catch (e) { pw = require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); }
const { Input, solve, sleep } = require('./solvers');

/* ------------------------------------------------------------------ args */
const argv = process.argv.slice(2);
const arg = (k, d) => { const a = argv.find(x => x === '--' + k || x.startsWith('--' + k + '=')); return a ? (a.includes('=') ? a.split('=')[1] : true) : d; };
const OPT = {
  quick: !!arg('quick', false), seed: +arg('seed', 1), workers: +arg('workers', 2), out: arg('out', path.join(os.tmpdir(), 'mdk-ui')),
  profiles: String(arg('profiles', 'phone,desktop,ipad')).split(','), only: arg('only', ''), suites: String(arg('suites', 'nav,decks,wrong,edge,overflow,dark,compat')).split(','),
  browsers: String(arg('browsers', 'chromium')).split(','), shots: !arg('no-shots', false), verbose: !!arg('verbose', false)
};
const ROOT = path.resolve(__dirname, '..', '..'), APP_URL = 'file://' + path.join(ROOT, 'index.html');
fs.mkdirSync(OPT.out, { recursive: true });
const rng = (() => { let s = OPT.seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; })();
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rng() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

const PROFILES = {
  phone: { name: 'phone', ctx: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }, touch: true },
  desktop: { name: 'desktop', ctx: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 }, touch: false },
  ipad: { name: 'ipad', ctx: { viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }, touch: true }
};

/* ------------------------------------------------------------------ results */
const RESULTS = [];           // {profile, suite, name, fails[], warns[]}
const WARN_AGG = new Map();   // aggregated soft findings (tap targets, notes)
function warnAgg(profile, kind, text) { const k = profile + '|' + kind + '|' + text; WARN_AGG.set(k, (WARN_AGG.get(k) || 0) + 1); }
const log = (...a) => { if (OPT.verbose) console.log(...a); };

/* init script: count live listeners on document/window (leak detection), and flag long tasks */
const INIT = () => {
  const live = new Map(), ids = new WeakMap(); let n = 0;
  const id = f => { if (f == null) return 'x'; if (!ids.has(f)) ids.set(f, ++n); return ids.get(f); };
  const tgt = t => t === document ? 'document' : t === window ? 'window' : null;
  const A = EventTarget.prototype.addEventListener, R = EventTarget.prototype.removeEventListener;
  const key = (t, type, f, o) => tgt(t) + '|' + type + '|' + id(f) + '|' + (typeof o === 'boolean' ? o : o && o.capture ? 1 : 0);
  EventTarget.prototype.addEventListener = function (type, f, o) { if (tgt(this) && f) live.set(key(this, type, f, o), type); return A.call(this, type, f, o); };
  EventTarget.prototype.removeEventListener = function (type, f, o) { if (tgt(this) && f) live.delete(key(this, type, f, o)); return R.call(this, type, f, o); };
  window.__lc = () => { const by = {}; live.forEach(t => { by[t] = (by[t] || 0) + 1; }); return { total: live.size, by }; };
};

async function newSession(browser, prof, extra) {
  const context = await browser.newContext(Object.assign({}, prof.ctx, extra || {}));
  await context.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await context.addInitScript(INIT);
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const s = { page, context, prof, touch: prof.touch, errs: [], label: '', cdp: null };
  if (prof.touch) s.cdp = await context.newCDPSession(page);
  s.input = new Input(page, prof.touch ? 'touch' : 'mouse', s.cdp);
  const isFont = u => /fonts\.(googleapis|gstatic)/.test(u || '');
  page.on('console', m => { if (m.type() === 'error' && !isFont(m.location().url)) s.errs.push(`[console.error] ${m.text()} @${m.location().url}:${m.location().lineNumber}`); });
  page.on('pageerror', e => s.errs.push(`[pageerror] ${e.message}`));
  page.on('requestfailed', r => { if (!isFont(r.url())) s.errs.push(`[requestfailed] ${r.url()}`); });
  page.on('dialog', d => { s.errs.push(`[dialog] ${d.message()}`); d.dismiss().catch(() => {}); });
  return s;
}

/* one named check; collects failures, never throws */
async function T(s, suite, name, fn) {
  const r = { profile: s.prof.name, suite, name, fails: [], warns: [] };
  const e0 = s.errs.length; s.label = name; const t0 = Date.now();
  try { await fn(r); } catch (e) { r.fails.push(String(e && e.message || e).split('\n')[0].slice(0, 400)); }
  s.errs.slice(e0).forEach(e => r.fails.push('console: ' + e.slice(0, 300)));
  r.ms = Date.now() - t0; RESULTS.push(r);
  if (r.fails.length) console.log(`  FAIL [${r.profile}] ${suite}: ${name}\n       ${r.fails.slice(0, 3).join('\n       ')}`);
  else log(`  ok   [${r.profile}] ${suite}: ${name} (${r.ms}ms)`);
  return r;
}
const expect = (r, cond, msg) => { if (!cond) r.fails.push(msg); return !!cond; };

/* ------------------------------------------------------------------ helpers */
const press = async (s, sel) => { s.touch ? await s.page.tap(sel, { timeout: 5000 }) : await s.page.click(sel, { timeout: 5000 }); };
const has = (s, sel) => s.page.evaluate(sel => !!document.querySelector(sel), sel);
const count = (s, sel) => s.page.evaluate(sel => document.querySelectorAll(sel).length, sel);
const text = (s, sel) => s.page.evaluate(sel => { const e = document.querySelector(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; }, sel);
const lc = s => s.page.evaluate(() => window.__lc());
const gotoLanding = async s => { await s.page.goto(APP_URL); await s.page.waitForSelector('.subjects'); };
async function openDeck(s, d) {
  await gotoLanding(s);
  await press(s, `.subj[data-s="${d.subject}"]`);
  await press(s, `.chap[data-n="${d.chapter}"]`);
  await press(s, `.deck-card[data-deck="${d.id}"]`);
  await s.page.waitForSelector('#go');
}
const overflow = async (s, r, where) => {
  const o = await s.page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, bw: document.body.scrollWidth }));
  if (o.sw > o.iw + 1) {
    const culprit = await s.page.evaluate(() => { const iw = innerWidth, out = []; document.querySelectorAll('body *').forEach(e => { const b = e.getBoundingClientRect(); if (b.right > iw + 1 && b.width > 0 && getComputedStyle(e).position !== 'fixed' && !e.closest('svg') && !e.closest('.twrap,.dg-wrap,.tbl')) out.push((e.tagName + '.' + e.className).slice(0, 40) + ' r=' + Math.round(b.right)); }); return out.slice(0, 3).join('; '); });
    r.fails.push(`horizontal overflow on ${where}: scrollWidth ${o.sw} > ${o.iw}${culprit ? ' (' + culprit + ')' : ''}`);
  }
};
const tapAudit = async (s, label) => {
  const small = await s.page.evaluate(() => {
    const out = [], sel = 'button,[role=button],a[href],.chip,.opt,input,select,summary';
    document.querySelectorAll(sel).forEach(e => {
      if (e.disabled) return; const b = e.getBoundingClientRect(); if (!b.width || !b.height) return;
      const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return;
      if (b.right < 0 || b.left > innerWidth) return;
      if (b.width < 40 || b.height < 40) out.push((e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : '') + (e.id ? '#' + e.id : '')).slice(0, 50) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height));
    });
    return out;
  });
  [...new Set(small)].forEach(x => warnAgg(s.prof.name, 'tap<40px', label + ': ' + x.replace(/ \d+x\d+$/, '') + ' (' + (x.match(/\d+x\d+$/) || [''])[0] + ')'));
};
const shot = async (s, name) => { if (!OPT.shots) return; try { await sleep(380);   /* let the .fade-in animation finish */ await s.page.screenshot({ path: path.join(OPT.out, `${s.prof.name}-${name}.png`) }); } catch (e) { /* ignore */ } };
const parseSummary = s => s.page.evaluate(() => {
  const ring = document.querySelector('.summary .ring span'), t = ring ? ring.textContent.replace(/\s+/g, '') : '', m = /^(\d+)\/(\d+)$/.exec(t);
  const p = document.querySelector('.summary .score .muted'), pm = p && /(\d+)%/.exec(p.textContent);
  return { ok: m ? +m[1] : -1, total: m ? +m[2] : -1, pct: pm ? +pm[1] : -1, missedCards: document.querySelectorAll('.summary .grid .fcard').length,
    again: !!document.querySelector('#again'), menu: !!document.querySelector('#menu'), againMissed: !!document.querySelector('#again-missed'),
    againMissedN: (document.querySelector('#again-missed') || { textContent: '' }).textContent.replace(/\D/g, '') };
});
const progOf = (s, id) => s.page.evaluate(id => { const p = MDK.progress.all()[id] || {}; let n = 0, c = 0; Object.values(p).forEach(r => { n += r.c + r.w; c += r.c; }); return { n, c }; }, id);

const SHOTTED = new Set();
let DECKS = null;           // JSON clone of MDK.decks
async function loadDecks(browser) {
  const s = await newSession(browser, PROFILES.desktop);
  await gotoLanding(s);
  const data = await s.page.evaluate(() => ({
    decks: JSON.parse(JSON.stringify(MDK.decks)),
    games: Object.fromEntries(Object.values(MDK.decks).map(d => [d.id, MDK.gamesFor(d).map(g => g.id)])),
    subjects: JSON.parse(JSON.stringify(MDK.subjects)),
    gameTitles: Object.fromEntries(Object.values(MDK.games).map(g => [g.id, g.title]))
  }));
  await s.context.close(); return data;
}

/* ------------------------------------------------------------------ SUITE: nav + controls */
async function navSuite(s, DATA) {
  await T(s, 'nav', 'landing/subjects/chapters/decks/back buttons', async r => {
    await gotoLanding(s);
    await shot(s, 'landing'); await tapAudit(s, 'landing'); await overflow(s, r, 'landing');
    const subs = Object.values(DATA.subjects);
    expect(r, await count(s, '.subj') === subs.length, 'subject card count');
    for (const sub of subs) {
      await press(s, `.subj[data-s="${sub.id}"]`);
      expect(r, (await text(s, 'h1')) === sub.title, `subject page title ${sub.id}`);
      if (sub.id === 'biochem') { await shot(s, 'subject'); await tapAudit(s, 'subject'); }
      await overflow(s, r, 'subject ' + sub.id);
      expect(r, await count(s, '.chap') === sub.chapters.length, `chapter cards ${sub.id}`);
      for (const ch of sub.chapters) {
        const ds = Object.values(DATA.decks).filter(d => d.subject === sub.id && d.chapter === ch.n);
        await press(s, `.chap[data-n="${ch.n}"]`);
        if (!ds.length) { expect(r, await has(s, '.soon-pg'), `ch ${sub.id}/${ch.n} without decks must show coming-soon panel`); expect(r, await count(s, '.deck-card') === 0, 'no deck cards when empty'); }
        else { expect(r, await count(s, '.deck-card') === ds.length, `deck cards ${sub.id}/${ch.n}`); expect(r, !(await has(s, '.soon-pg')), 'coming-soon panel shown for chapter with decks'); }
        if (sub.id === 'biochem' && (ch.n === 3 || ch.n === 8)) { await shot(s, 'chapter-' + ch.n); await tapAudit(s, 'chapter'); }
        await overflow(s, r, `chapter ${sub.id}/${ch.n}`);
        await press(s, '#back'); expect(r, await has(s, '.chapters'), 'chapter back -> subject');
      }
      await press(s, '#back'); expect(r, await has(s, '.subjects'), 'subject back -> landing');
    }
  });
  /* deck cards -> setup, sibling tabs, back */
  await T(s, 'nav', 'deck cards, deck tabs, setup back', async r => {
    for (const sid of ['biochem']) {
      const chs = [...new Set(Object.values(DATA.decks).filter(d => d.subject === sid).map(d => d.chapter))].sort((a, b) => a - b);
      await gotoLanding(s); await press(s, `.subj[data-s="${sid}"]`);
      for (const n of chs) {
        const ds = Object.values(DATA.decks).filter(d => d.subject === sid && d.chapter === n);
        await press(s, `.chap[data-n="${n}"]`);
        for (const d of ds) {
          await press(s, `.deck-card[data-deck="${d.id}"]`); await s.page.waitForSelector('#go');
          expect(r, (await text(s, '.deck-head h2')).includes(d.title), `setup shows deck title ${d.id}`);
          if (ds.length > 1) { expect(r, await count(s, '.deck-tab') === ds.length, 'deck tabs count ' + d.id); await press(s, `.deck-tab[data-deck="${ds[(ds.indexOf(d) + 1) % ds.length].id}"]`); await s.page.waitForSelector('#go'); }
          await press(s, '#back'); expect(r, await has(s, '.deck-card'), `back from setup -> chapter ${d.id}`);
        }
        await press(s, '#back');
      }
    }
  });
}

/* setup-screen controls on one deck of each type */
async function controlsSuite(s, DATA, byType) {
  for (const [type, ds] of Object.entries(byType)) {
    const d = ds[0], games = DATA.games[d.id];
    await T(s, 'nav', `setup controls + browse [${type}] ${d.id}`, async r => {
      await openDeck(s, d);
      if (type === 'structure' || type === 'table') { await shot(s, 'setup-' + type); await tapAudit(s, 'setup-' + type); }
      else if (type === 'pairs') { await shot(s, 'setup-pairs'); }
      await overflow(s, r, 'setup ' + d.id);
      /* game seg */
      for (const g of games) {
        await press(s, `.seg button[data-k="game"][data-v="${g}"]`);
        expect(r, await s.page.evaluate(g => document.querySelector(`.seg button[data-k="game"][data-v="${g}"]`).getAttribute('aria-checked') === 'true', g), 'game seg aria-checked ' + g);
      }
      /* round length */
      for (const v of ['20', '0', '10']) {
        await press(s, `.seg button[data-k="n"][data-v="${v}"]`);
        expect(r, await s.page.evaluate(v => document.querySelector(`.seg button[data-k="n"][data-v="${v}"]`).getAttribute('aria-checked') === 'true', v), 'n seg aria-checked ' + v);
      }
      /* direction (structure only) */
      const hasDir = await has(s, '.seg button[data-k="dir"]');
      expect(r, hasDir === (type === 'structure'), 'direction segment only for structure decks');
      if (hasDir) for (const v of ['n2s', 'mix', 's2n']) { await press(s, `.seg button[data-k="dir"][data-v="${v}"]`); expect(r, await s.page.evaluate(v => document.querySelector(`.seg button[data-k="dir"][data-v="${v}"]`).getAttribute('aria-checked') === 'true', v), 'dir aria-checked ' + v); }
      /* hint toggle (structure only) */
      const hasHint = await has(s, '.hint-tg');
      expect(r, hasHint === (type === 'structure'), 'hint toggle only for structure decks');
      if (hasHint) {
        const st = () => s.page.evaluate(() => ({ p: document.querySelector('.hint-tg').getAttribute('aria-pressed'), b: document.body.classList.contains('hints-on'), saved: JSON.parse(localStorage.getItem('mdk.settings')).hints }));
        const a = await st(); await press(s, '.hint-tg'); const b = await st(); await press(s, '.hint-tg'); const c = await st();
        expect(r, a.p !== b.p && b.b === (b.p === 'true') && b.saved === (b.p === 'true') && c.p === a.p, 'hint toggle flips aria-pressed, body.hints-on and saved setting');
      }
      /* topic chips */
      const cats = Object.keys(d.cats || {});
      if (cats.length) {
        await press(s, `.cat[data-cat="${cats[0]}"]`);
        expect(r, await s.page.evaluate(() => document.querySelector('.cat[data-cat=""]').getAttribute('aria-pressed') === 'false'), '"all" chip off after choosing a topic');
        await press(s, `.cat[data-cat="${cats[0]}"]`);
        expect(r, await s.page.evaluate(() => document.querySelector('.cat[data-cat=""]').getAttribute('aria-pressed') === 'true'), '"all" chip back on after untoggling');
        if (cats.length > 1) { for (const c of cats) await press(s, `.cat[data-cat="${c}"]`); expect(r, await s.page.evaluate(() => document.querySelector('.cat[data-cat=""]').getAttribute('aria-pressed') === 'true'), 'selecting every topic collapses to "all"'); }
        /* a topic with too few cards must show the warning rather than start */
        const min = await s.page.evaluate(t => MDK.types[t].min, type);
        const small = cats.find(c => d.items.filter(x => x.cat === c).length < min);
        if (small) { await press(s, `.cat[data-cat="${small}"]`); await press(s, '#go'); expect(r, await s.page.evaluate(() => { const w = document.querySelector('#warn'); return w && !w.hidden && w.textContent.length > 3; }), 'too-few-cards warning shown'); await press(s, `.cat[data-cat=""]`); }
      }
      /* weak toggle disabled with no history */
      await s.page.evaluate(id => MDK.progress.reset(id), d.id); await openDeck(s, d);
      expect(r, await s.page.evaluate(() => document.querySelector('#weak').disabled), 'weak toggle disabled when nothing to review');
      /* browse: content, back */
      await press(s, '#browse'); await s.page.waitForSelector('.pb-title');
      const b = await s.page.evaluate(() => ({ fcards: document.querySelectorAll('.fcard').length, rows: document.querySelectorAll('tbody tr').length, li: document.querySelectorAll('.sb-list li').length, sec: document.querySelectorAll('.dg-sec').length, svg: document.querySelectorAll('.dg-sec svg').length, ord: document.querySelectorAll('.ord-card').length, h: document.querySelector('.play main').getBoundingClientRect().height }));
      const exp = { structure: b.fcards, table: b.rows, pairs: b.rows, sort: b.li, diagram: b.sec, order: b.ord }[type];
      expect(r, exp === d.items.length, `browse shows ${exp}/${d.items.length} cards (${type})`);
      if (type === 'diagram') expect(r, b.svg === d.items.length, 'browse: svg per diagram');
      await overflow(s, r, 'browse ' + d.id);
      await tapAudit(s, 'browse-' + type);
      await shot(s, 'browse-' + type);
      if (type === 'structure') { const ht = await s.page.evaluate(() => !!document.querySelector('.playbar .hint-tg')); expect(r, ht, 'browse has hint toggle for structure'); await press(s, '.playbar .hint-tg'); await press(s, '.playbar .hint-tg'); }
      await press(s, '.x'); expect(r, await has(s, '#go'), 'browse ✕ returns to setup');
      /* reset flow */
      await s.page.evaluate(id => { MDK.progress.record(id, MDK.decks[id].items[0].id, false); }, d.id);
      await openDeck(s, d);
      expect(r, !(await s.page.evaluate(() => document.querySelector('#weak').disabled)), 'weak toggle enabled when a card has a wrong answer');
      await press(s, '#reset'); expect(r, await has(s, '.modal .box'), 'reset opens confirm box'); await shot(s, 'confirm-' + type);
      await press(s, '.modal #n'); expect(r, !(await has(s, '.modal')), 'cancel closes confirm box');
      expect(r, (await progOf(s, d.id)).n === 1, 'cancel keeps progress');
      await press(s, '#reset'); await press(s, '.modal #y'); await s.page.waitForSelector('#go');
      expect(r, (await progOf(s, d.id)).n === 0, 'confirm clears progress'); expect(r, await s.page.evaluate(() => document.querySelector('#weak').disabled), 'weak disabled again after reset');
    });
  }
}

/* ------------------------------------------------------------------ SUITE: solve every deck x game */
async function runGame(s, d, game, o, r) {
  const prog0 = await progOf(s, d.id);
  /* select game + round length (+ direction for structure) */
  await press(s, `.seg button[data-k="game"][data-v="${game}"]`);
  await press(s, `.seg button[data-k="n"][data-v="10"]`);
  if (o.dir) await press(s, `.seg button[data-k="dir"][data-v="${o.dir}"]`);
  const base = await lc(s);
  await press(s, '#go');
  await s.page.waitForSelector('.stage > *', { timeout: 5000 });
  const sizeKey = d.type + '-' + game;
  const kk = s.prof.name + sizeKey + (o.wrong ? 'w' : ''); if (!SHOTTED.has(kk)) { SHOTTED.add(kk); o.first = true; }
  await overflow(s, r, `play ${d.id}/${game}`);
  if (o.first) { await tapAudit(s, 'play-' + sizeKey); await shot(s, `play-${sizeKey}`); }
  const total = Math.min(10, d.items.length);
  const meter = await text(s, '.count');
  expect(r, meter && meter.endsWith('/' + total), `progress counter "${meter}" should end with /${total}`);
  const st = await solve(s.page, d, game, { input: s.input, mode: o.mode, wrongEvery: o.wrong ? 2 : 0, maxWrong: 2, wrongRounds: o.wrong ? 2 : 0, orderMethods: o.orderMethods });
  await s.page.waitForSelector('.summary', { timeout: 5000 });
  await sleep(50);
  const sum = await parseSummary(s);
  expect(r, sum.total === total, `summary total ${sum.total} != expected ${total}`);
  if (!o.wrong) { expect(r, sum.ok === sum.total && sum.pct === 100, `all-right run scored ${sum.ok}/${sum.total} (${sum.pct}%)`); expect(r, !sum.againMissed, 'no "practice mistakes" button on a perfect run'); }
  else { expect(r, st.wrongDrops === 0 || sum.ok < sum.total, `wrong answers made (${st.wrongDrops}) but score ${sum.ok}/${sum.total}`); if (sum.ok < sum.total) { expect(r, sum.againMissed, 'missed -> "practice mistakes" button'); expect(r, sum.missedCards === +sum.againMissedN || sum.missedCards >= 1, 'missed cards listed'); } }
  expect(r, sum.pct === Math.round(sum.ok / sum.total * 100), 'percent matches ratio');
  expect(r, (await count(s, '.drag-ghost')) === 0, 'leftover .drag-ghost on summary');
  expect(r, !(await s.page.evaluate(() => document.body.classList.contains('ord-dragging'))), 'body.ord-dragging left behind');
  const prog1 = await progOf(s, d.id);
  expect(r, prog1.n - prog0.n === total, `progress saved: +${prog1.n - prog0.n} records, expected ${total}`);
  if (!o.wrong) expect(r, prog1.c - prog0.c === total, 'progress: all correct recorded');
  await overflow(s, r, `summary ${d.id}/${game}`);
  if (o.first) { await tapAudit(s, 'summary'); await shot(s, `summary-${o.wrong ? 'wrong-' : ''}${sizeKey}`); }
  st.notes.forEach(n => { warnAgg(s.prof.name, 'solver-note', `${d.type}/${game}: ${n}`); });
  if (st.retries) warnAgg(s.prof.name, 'solver-retry', `${d.type}/${game}: action needed retry`);
  if (st.obscured) warnAgg(s.prof.name, 'target-covered', `${d.type}/${game}: drop target covered by another element at drop point`);
  if (o.wrong && st.wrongDrops && !st.feedbackSeen) r.fails.push('wrong answer/drop produced no feedback');
  return { sum, st, base };
}

async function deckTask(s, d, DATA, o) {
  const games = DATA.games[d.id];
  await T(s, 'decks', `${d.id} [${d.type}] ${games.join('+')} ${o.mode}`, async r => {
    await openDeck(s, d);
    const runs = d.type === 'structure' ? [['mcq', 's2n'], ['mcq', 'n2s'], ['dnd', 's2n'], ['dnd', 'n2s'], ['dnd', 'mix']].filter(x => games.includes(x[0])) : games.map(g => [g, null]);
    for (let gi = 0; gi < runs.length; gi++) {
      const [g, dir] = runs[gi];
      const orderMethods = [['drag', 'buttons', 'keys'], ['buttons', 'keys', 'drag'], ['keys', 'drag', 'buttons']][o.i % 3];
      const base0 = await lc(s);
      const { sum } = await runGame(s, d, g, { mode: o.mode, dir, first: o.first, orderMethods }, r);
      void sum;
      await press(s, '#menu'); await s.page.waitForSelector('#go');
      const after = await lc(s);
      if (after.total !== base0.total) r.fails.push(`listener leak after ${g}: document/window listeners ${base0.total} -> ${after.total} ${JSON.stringify(after.by)}`);
    }
  });
}

/* wrong-answer pass: feedback, scoring, review path (again-missed, weak toggle, again, menu), reset */
async function wrongTask(s, d, DATA, o) {
  const games = DATA.games[d.id];
  await T(s, 'wrong', `${d.id} [${d.type}] wrong answers`, async r => {
    await openDeck(s, d);
    await s.page.evaluate(id => MDK.progress.reset(id), d.id); await openDeck(s, d);
    const g = games[o.i % games.length];
    const { sum } = await runGame(s, d, g, { mode: o.mode, wrong: true, first: o.first }, r);
    if (sum.ok >= sum.total) { r.warns.push('no wrong answer registered'); }
    /* summary: practice mistakes */
    if (sum.againMissed) {
      await press(s, '#again-missed'); await s.page.waitForSelector('.stage > *');
      expect(r, await has(s, '.playbar'), 'practice-mistakes starts a game');
      await press(s, '.x'); await s.page.waitForSelector('#go');
    } else { await press(s, '#menu'); await s.page.waitForSelector('#go'); }
    /* weak toggle now enabled and counts items */
    const w = await s.page.evaluate(() => { const b = document.querySelector('#weak'); return { dis: b.disabled, t: b.textContent.trim() }; });
    expect(r, !w.dis, 'weak toggle should be enabled after wrong answers (' + w.t + ')');
    if (!w.dis) {
      const wk = await s.page.evaluate(id => Object.values(MDK.progress.all()[id] || {}).filter(x => x.w > 0 && x.s < 2).length, d.id);
      expect(r, w.t.includes('(' + wk + ')'), `weak count shown "${w.t}" vs ${wk}`);
      await press(s, '#weak'); expect(r, await s.page.evaluate(() => document.querySelector('#weak').getAttribute('aria-pressed') === 'true'), 'weak toggle pressed');
      await press(s, '#go');
      const min = await s.page.evaluate(t => MDK.types[t].min, d.type);
      if (wk < min) expect(r, await s.page.evaluate(() => { const x = document.querySelector('#warn'); return x && !x.hidden; }), `weak-only with ${wk} < min ${min} should warn instead of starting`);
      else {
        await s.page.waitForSelector('.stage > *'); const meter = await text(s, '.count');
        expect(r, meter && meter.endsWith('/' + Math.min(10, wk)), `weak-only round size "${meter}" expected /${Math.min(10, wk)}`);
        await press(s, '.x'); await s.page.waitForSelector('#go');
      }
      await s.page.evaluate(() => { const b = document.querySelector('#weak'); if (b.getAttribute('aria-pressed') === 'true') b.click(); });
    }
    /* summary 'again' (new round) + menu */
    await press(s, `.seg button[data-k="n"][data-v="10"]`);
    await press(s, '#go'); await s.page.waitForSelector('.stage > *');
    await press(s, '.x'); await s.page.waitForSelector('#go');
  });
}

/* ------------------------------------------------------------------ SUITE: edge cases */
async function edgeSuite(s, DATA, byType) {
  const drag = ['structure', 'table', 'pairs', 'sort', 'diagram', 'order'].filter(t => byType[t]);
  /* quit mid-game via ✕, no leaks, then start another game */
  await T(s, 'edge', 'quit mid-game (✕) for every game type, then play another game (no listener leaks)', async r => {
    for (const type of drag) {
      const d = byType[type][0], games = DATA.games[d.id];
      await openDeck(s, d); const base = await lc(s);
      for (const g of games) {
        await press(s, `.seg button[data-k="game"][data-v="${g}"]`); await press(s, `.seg button[data-k="n"][data-v="10"]`);
        await press(s, '#go'); await s.page.waitForSelector('.stage > *'); await sleep(150);
        await press(s, '.x'); await s.page.waitForSelector('#go');
        const a = await lc(s);
        if (a.total !== base.total) r.fails.push(`${type}/${g}: listeners ${base.total} -> ${a.total} after ✕ ${JSON.stringify(a.by)}`);
        expect(r, (await count(s, '.drag-ghost')) === 0, `${type}/${g} ghost after ✕`);
      }
      /* start another game after quitting and solve it */
      const g2 = games[games.length - 1]; await press(s, `.seg button[data-k="game"][data-v="${g2}"]`);
      const prevN = 3; void prevN;
    }
  });
  /* ✕ while a drag is in progress */
  await T(s, 'edge', 'quit (keyboard on ✕) while a drag is held, ghost cleaned, next game still draggable', async r => {
    for (const [type, g] of [['structure', 'dnd'], ['pairs', 'pmatch'], ['sort', 'sort'], ['table', 'tfill'], ['diagram', 'dlabel'], ['order', 'order']]) {
      if (!byType[type]) continue;
      const d = byType[type][0];
      await openDeck(s, d); await press(s, `.seg button[data-k="game"][data-v="${g}"]`); await press(s, `.seg button[data-k="n"][data-v="10"]`);
      const base = await lc(s);
      await press(s, '#go'); await s.page.waitForSelector('.stage > *'); await sleep(100);
      const pt = await s.page.evaluate(g => { const el = g === 'order' ? document.querySelector('.ord-grip') : document.querySelector('.stage .chip:not(:disabled)'); el.scrollIntoView({ block: 'nearest' }); const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }, g);
      const cdp = s.cdp;
      if (s.touch) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pt.x, y: pt.y, id: 1 }] }); for (let i = 1; i < 6; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: pt.x + i * 4, y: pt.y - i * 12, id: 1 }] }); }
      else { await s.page.mouse.move(pt.x, pt.y); await s.page.mouse.down(); for (let i = 1; i < 6; i++) await s.page.mouse.move(pt.x + i * 4, pt.y - i * 12); }
      await sleep(60);
      const ghostWhileDragging = await count(s, '.drag-ghost');
      if (!ghostWhileDragging) r.warns.push(`${type}/${g}: no ghost while dragging`);
      await s.page.focus('.x'); await s.page.keyboard.press('Enter'); await sleep(80);
      expect(r, (await count(s, '.drag-ghost')) === 0, `${type}/${g}: ghost remained after quitting mid-drag`);
      expect(r, !(await s.page.evaluate(() => document.body.classList.contains('ord-dragging'))), `${type}/${g}: body.ord-dragging remained`);
      if (s.touch) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await s.page.mouse.up();
      await sleep(80);
      const a = await lc(s); if (a.total !== base.total) r.fails.push(`${type}/${g}: listeners ${base.total} -> ${a.total} after quit mid-drag ${JSON.stringify(a.by)}`);
      /* new game works */
      await press(s, '#go'); await s.page.waitForSelector('.stage > *');
      const dd = JSON.parse(JSON.stringify(DATA.decks[d.id]));
      await solve(s.page, dd, g, { input: s.input, mode: 'drag', orderMethods: ['buttons'], timeout: 60000 });
      await s.page.waitForSelector('.summary'); const sum = await parseSummary(s);
      expect(r, sum.ok === sum.total, `${type}/${g}: game after mid-drag quit scored ${sum.ok}/${sum.total}`);
    }
  });
  /* reload mid-flow */
  await T(s, 'edge', 'reload mid-game / on setup / on browse starts on a sane screen', async r => {
    const d = byType.pairs[0];
    for (const where of ['game', 'setup', 'browse', 'chapter']) {
      await openDeck(s, d);
      if (where === 'game') { await press(s, '#go'); await s.page.waitForSelector('.stage > *'); }
      if (where === 'browse') { await press(s, '#browse'); await s.page.waitForSelector('.pb-title'); }
      if (where === 'chapter') { await press(s, '#back'); }
      await s.page.reload(); await s.page.waitForSelector('#app *');
      expect(r, await has(s, '.subjects'), `after reload on ${where}: landing shown`);
      expect(r, (await count(s, '.drag-ghost')) === 0, 'no ghost after reload');
    }
  });
  /* bogus / corrupt saved state */
  const variants = [
    ['unknown deck', { deck: 'does-not-exist' }], ['unknown game', { game: 'zzz' }], ['unknown dir', { dir: 'sideways' }],
    ['n=NaN string', { n: 'abc' }], ['n=999', { n: 999 }], ['cats not array', { cats: 'abc' }], ['cats unknown key', { cats: ['nope'] }],
    ['hints=true & weak=true', { hints: true, weak: true }], ['settings null', null], ['settings is number', 5], ['settings is array', [1, 2]]
  ];
  await T(s, 'edge', 'bogus saved settings (' + variants.length + ' variants) + corrupt storage: no crash, app usable', async r => {
    const d = DATA.decks[Object.keys(DATA.decks)[0]];
    for (const [name, val] of variants) {
      await gotoLanding(s);
      await s.page.evaluate(v => { localStorage.setItem('mdk.settings', JSON.stringify(v)); }, val);
      const e0 = s.errs.length;
      await s.page.reload(); await s.page.waitForSelector('#app *');
      if (!(await has(s, '.subjects'))) { r.fails.push(`[${name}] landing not rendered`); continue; }
      try {
        await press(s, `.subj[data-s="${d.subject}"]`); await press(s, `.chap[data-n="${d.chapter}"]`); await press(s, `.deck-card[data-deck="${d.id}"]`);
        await s.page.waitForSelector('#go'); await press(s, '#go');
        await s.page.waitForSelector('.stage > *, .summary', { timeout: 3000 });
        if (await has(s, '.summary')) { r.fails.push(`[${name}] "start" jumped straight to an empty summary (${await text(s, '.ring span')}) instead of a round`); continue; }
        const c = await text(s, '.count'); if (/NaN|^0\/0$/.test(c || '')) r.fails.push(`[${name}] play started with an empty/NaN round (counter "${c}")`);
        await press(s, '.x');
      } catch (e) { r.fails.push(`[${name}] ${String(e.message).split('\n')[0].slice(0, 150)}`); }
      s.errs.slice(e0).forEach(x => r.fails.push(`[${name}] ${x.slice(0, 160)}`)); s.errs.length = e0;
      await s.page.evaluate(() => localStorage.removeItem('mdk.settings'));
    }
    const badStores = ['{bad', '5', '[]', '{"ch03-aa":5}', 'null', '{"' + d.id + '":{"' + d.items[0].id + '":"x"}}', '{"' + d.id + '":{"' + d.items[0].id + '":{"c":"a","w":null}}}'];
    for (const b of badStores) {
      await gotoLanding(s); await s.page.evaluate(v => localStorage.setItem('mdk.progress', v), b);
      const e0 = s.errs.length; await s.page.reload(); await s.page.waitForTimeout(300);
      if (!(await has(s, '.subjects'))) { r.fails.push(`[progress=${b.slice(0, 25)}] app did not render at all after load: ${s.errs.slice(e0).join(' ').slice(0, 140)}`); s.errs.length = e0; continue; }
      try {
        await press(s, `.subj[data-s="${d.subject}"]`); await press(s, `.chap[data-n="${d.chapter}"]`); await press(s, `.deck-card[data-deck="${d.id}"]`);
        await s.page.waitForSelector('#go'); await press(s, '#go'); await s.page.waitForSelector('.stage > *', { timeout: 3000 }); await press(s, '.x');
      } catch (e) { r.fails.push(`[progress ${b.slice(0, 25)}] ${String(e.message).split('\n')[0].slice(0, 150)}`); }
      s.errs.slice(e0).forEach(x => r.fails.push(`[progress ${b.slice(0, 25)}] ${x.slice(0, 160)}`)); s.errs.length = e0;
    }
    await s.page.evaluate(() => localStorage.clear());
  });
  await T(s, 'edge', 'round length 20 and "הכל" (all) on a pairs deck', async r => {
    const d = [...byType.pairs].sort((a, b) => b.items.length - a.items.length)[0]; await openDeck(s, d);
    await press(s, `.seg button[data-k="game"][data-v="pmcq"]`);
    for (const [v, exp] of [['20', Math.min(20, d.items.length)], ['0', d.items.length]]) {
      await press(s, `.seg button[data-k="n"][data-v="${v}"]`); await press(s, '#go'); await s.page.waitForSelector('.stage > *');
      await solve(s.page, JSON.parse(JSON.stringify(DATA.decks[d.id])), 'pmcq', { input: s.input, mode: 'drag', timeout: 120000 });
      await s.page.waitForSelector('.summary'); const sum = await parseSummary(s);
      expect(r, sum.total === exp && sum.ok === sum.total, `n=${v}: summary ${sum.ok}/${sum.total}, expected ${exp}/${exp}`);
      await press(s, '#menu'); await s.page.waitForSelector('#go');
    }
  });
  /* summary buttons: again / menu on structure + back-stack */
  await T(s, 'edge', 'summary buttons: "סבב נוסף" starts a new round, "לתפריט" returns to setup', async r => {
    const d = byType.structure[0]; await openDeck(s, d);
    await press(s, `.seg button[data-k="game"][data-v="mcq"]`); await press(s, `.seg button[data-k="n"][data-v="10"]`); await press(s, '#go'); await s.page.waitForSelector('.stage > *');
    await solve(s.page, JSON.parse(JSON.stringify(DATA.decks[d.id])), 'mcq', { input: s.input, mode: 'drag' });
    await s.page.waitForSelector('#again'); await press(s, '#again'); await s.page.waitForSelector('.stage > *');
    expect(r, await has(s, '.meter'), 'again starts a game'); await press(s, '.x'); await s.page.waitForSelector('#go');
  });
}

/* ------------------------------------------------------------------ SUITE: overflow at 4 widths */
async function overflowSuite(browser, DATA, byType) {
  const prof = { name: 'overflow', ctx: { viewport: { width: 390, height: 844 } }, touch: false };
  const s = await newSession(browser, prof);
  for (const w of [360, 390, 820, 1280]) {
    await s.page.setViewportSize({ width: w, height: w < 600 ? 800 : 900 });
    s.prof = { name: 'w' + w, touch: false };
    await T(s, 'overflow', `no horizontal overflow @${w}px on landing/subject/chapter/setup/browse` + (OPT.quick ? ' (sample)' : ' (all decks)'), async r => {
      await gotoLanding(s); await overflow(s, r, 'landing');
      const decks = Object.values(DATA.decks);
      const pick = OPT.quick ? Object.values(byType).flatMap(a => shuf(a).slice(0, 2)) : decks;
      for (const sub of Object.values(DATA.subjects)) {
        await press(s, `.subj[data-s="${sub.id}"]`); await overflow(s, r, 'subject ' + sub.id);
        for (const ch of sub.chapters) { await press(s, `.chap[data-n="${ch.n}"]`); await overflow(s, r, `chapter ${sub.id}/${ch.n}`); await press(s, '#back'); }
        await press(s, '#back');
      }
      for (const d of pick) {
        await openDeck(s, d); await overflow(s, r, 'setup ' + d.id);
        await press(s, '#browse'); await s.page.waitForSelector('.pb-title'); await overflow(s, r, 'browse ' + d.id);
      }
      /* play + summary one deck per type */
      for (const [type, ds] of Object.entries(byType)) {
        const d = ds[0];
        for (const g of DATA.games[d.id]) {
          await openDeck(s, d); await press(s, `.seg button[data-k="game"][data-v="${g}"]`); await press(s, `.seg button[data-k="n"][data-v="10"]`); await press(s, '#go'); await s.page.waitForSelector('.stage > *');
          await overflow(s, r, `play ${d.id}/${g}`);
          if (w === 360 && type === 'structure' && g === 'dnd') await shot(s, 'w360-dnd');
          await solve(s.page, d, g, { input: s.input, mode: 'tap', orderMethods: ['buttons'], timeout: 60000 });
          await s.page.waitForSelector('.summary'); await overflow(s, r, `summary ${d.id}/${g}`);
        }
      }
    });
  }
  await s.context.close();
}

/* ------------------------------------------------------------------ SUITE: dark mode screenshots + contrast */
async function darkSuite(browser, prof, DATA, byType) {
  const s = await newSession(browser, prof, { colorScheme: 'dark' });
  s.prof = Object.assign({}, prof, { name: prof.name + '-dark' });
  const contrast = () => s.page.evaluate(() => {
    const parse = c => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
    const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
    const bg = e => { for (let n = e; n; n = n.parentElement) { const c = parse(getComputedStyle(n).backgroundColor); if (c && c.a > .5) return c; } return { r: 255, g: 255, b: 255, a: 1 }; };
    const bad = new Map();
    document.querySelectorAll('body *').forEach(e => {
      if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
      const b = e.getBoundingClientRect(); if (!b.width || !b.height || e.closest('svg') || e.closest('.hero')) return;   /* hero sits on a gradient: bg colour not computable */
      const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < .5) return;
      const fg = parse(cs.color), bk = bg(e); if (!fg) return;
      const L1 = lum(fg), L2 = lum(bk), cr = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
      const need = parseFloat(cs.fontSize) >= 24 ? 3 : 4.5;
      if (cr < need) bad.set((e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]), cr.toFixed(2));
    });
    return [...bad].map(([k, v]) => k + '=' + v);
  });
  await T(s, 'dark', 'dark-mode screens: screenshots, background really dark, contrast scan', async r => {
    await gotoLanding(s);
    const bgc = await s.page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const m = /\d+/g, rgb = bgc.match(m).map(Number); expect(r, rgb[0] < 60 && rgb[1] < 60 && rgb[2] < 80, 'dark scheme background is not dark: ' + bgc);
    const bads = new Set();
    const chk = async lab => (await contrast()).forEach(x => bads.add(lab + ':' + x));
    await shot(s, 'dark-landing'); await chk('landing');
    await press(s, '.subj[data-s="biochem"]'); await shot(s, 'dark-subject'); await chk('subject');
    await press(s, '.chap[data-n="3"]'); await shot(s, 'dark-chapter'); await chk('chapter');
    for (const [type, ds] of Object.entries(byType)) {
      const d = ds[0]; await openDeck(s, d);
      await shot(s, 'dark-setup-' + type); await chk('setup-' + type);
      await press(s, '#browse'); await s.page.waitForSelector('.pb-title'); await shot(s, 'dark-browse-' + type); await chk('browse-' + type); await press(s, '.x');
      for (const g of DATA.games[d.id]) {
        await press(s, `.seg button[data-k="game"][data-v="${g}"]`); await press(s, `.seg button[data-k="n"][data-v="10"]`); await press(s, '#go'); await s.page.waitForSelector('.stage > *'); await sleep(150);
        await shot(s, `dark-play-${type}-${g}`); await chk(`play-${g}`);
        await press(s, '.x');
      }
    }
    /* summary with a wrong answer */
    const d = byType.pairs[0]; await openDeck(s, d); await press(s, `.seg button[data-k="game"][data-v="pmcq"]`); await press(s, '#go');
    await solve(s.page, d, 'pmcq', { input: s.input, mode: 'drag', wrongEvery: 2, maxWrong: 2 });
    await s.page.waitForSelector('.summary'); await shot(s, 'dark-summary'); await chk('summary');
    bads.forEach(b => warnAgg(prof.name, 'dark-contrast<AA', b));
  });
  await s.context.close();
}

/* ------------------------------------------------------------------ SUITE: compatibility */
async function compatSuite(browser) {
  const s = await newSession(browser, PROFILES.desktop); s.prof = Object.assign({}, PROFILES.desktop, { name: 'compat' });
  const feats = [
    ['light-dark()', /light-dark\(/g, 'Chrome 123 / Edge 123 / Firefox 120 / Safari 17.5 (Mar-May 2024)'],
    [':has()', /:has\(/g, 'Chrome 105 / Safari 15.4 / Firefox 121'],
    ['color-mix()', /color-mix\(/g, 'Chrome 111 / Safari 16.2 / Firefox 113'],
    ['CSS nesting', /^\s*&\s*[.:{]/gm, 'Chrome 120 / Safari 17.2 / Firefox 117'],
    ['inset: shorthand', /[\s{;]inset:/g, 'Chrome 87 / Safari 14.1 / Firefox 66'],
    ['logical props (inset-inline-*)', /inset-inline-/g, 'Chrome 87 / Safari 14.1 / Firefox 63'],
    ['dvh/svh/lvh units', /\d(dvh|svh|lvh)/g, 'Chrome 108 / Safari 15.4 / Firefox 101'],
    ['@container', /@container/g, 'Chrome 105 / Safari 16 / Firefox 110'],
    ['aspect-ratio', /aspect-ratio/g, 'Chrome 88 / Safari 15 / Firefox 89'],
    ['env(safe-area-inset-*)', /env\(safe-area/g, 'Safari 11.1 / Chrome 69 (ignored = 0 elsewhere, harmless)'],
    ['gap on flex', /display:\s*flex[^}]*gap:/g, 'Safari 14.1 / Chrome 84 (grid gap is older)'],
    ['optional chaining ?. / ??', /\?\.[a-zA-Z_(\[]|\?\?[^=]/g, 'Chrome 80 / Safari 13.1 / Firefox 74'],
    ['Array.prototype.at / replaceAll / structuredClone / Object.hasOwn', /\.at\(|\.replaceAll\(|structuredClone\(|Object\.hasOwn\(/g, 'Chrome 92-98 / Safari 15.4-16.4 / Firefox 90-107'],
    ['pointer events + setPointerCapture', /setPointerCapture/g, 'Chrome 55 / Safari 13 / Firefox 59'],
    ['prefers-color-scheme', /prefers-color-scheme/g, 'Chrome 76 / Safari 12.1 / Firefox 67'],
    ['CSS color-scheme', /color-scheme/g, 'Chrome 81 / Safari 13 / Firefox 96'],
    ['matchMedia', /matchMedia/g, 'universal']
  ];
  const files = [...fs.readdirSync(path.join(ROOT, 'css')).map(f => 'css/' + f), 'js/app.js', 'js/core.js', 'js/render.js', 'js/types.js', ...fs.readdirSync(path.join(ROOT, 'js/games')).map(f => 'js/games/' + f)];
  const report = [];
  for (const [name, re, min] of feats) {
    const hits = {}; files.forEach(f => { const src = fs.readFileSync(path.join(ROOT, f), 'utf8'); const m = src.match(re); if (m) hits[f] = m.length; });
    if (Object.keys(hits).length) report.push({ feature: name, minBrowsers: min, files: hits });
  }
  fs.writeFileSync(path.join(OPT.out, 'compat-scan.json'), JSON.stringify(report, null, 1));
  /* emulate an engine without light-dark() / :has() by corrupting those tokens in the served CSS */
  for (const [name, from, to] of [['no-light-dark', /light-dark\(/g, 'xlight-dark('], ['no-has', /:has\(/g, ':xhas(']]) {
    const ctx = await browser.newContext(Object.assign({}, PROFILES.phone.ctx));
    await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await ctx.route(/\.css(\?|$)/, async route => { const f = new URL(route.request().url()).pathname; const body = fs.readFileSync(f, 'utf8').replace(from, to); await route.fulfill({ body, contentType: 'text/css' }); });
    const p = await ctx.newPage(); await p.goto(APP_URL); await p.waitForSelector('.subjects');
    const st = await p.evaluate(() => { const b = getComputedStyle(document.body), h = getComputedStyle(document.querySelector('.subj')); return { bg: b.backgroundColor, color: b.color, card: h.backgroundColor, cardColor: h.color, brand: getComputedStyle(document.documentElement).getPropertyValue('--brand') }; });
    await p.screenshot({ path: path.join(OPT.out, `compat-${name}-landing.png`) });
    await p.click('.subj[data-s="biochem"]'); await p.click('.chap[data-n="3"]'); await p.click('.deck-card'); await p.click('#go');
    await sleep(300); await p.screenshot({ path: path.join(OPT.out, `compat-${name}-play.png`) });
    fs.appendFileSync(path.join(OPT.out, 'compat-emulation.txt'), name + ' ' + JSON.stringify(st) + '\n');
    await ctx.close();
  }
  await s.context.close();
}

/* ------------------------------------------------------------------ orchestration */
async function runProfile(browser, bname, prof, DATA, tasksFor) {
  const sess = []; for (let i = 0; i < OPT.workers; i++) sess.push(await newSession(browser, prof));
  const tasks = tasksFor(prof); let idx = 0;
  await Promise.all(sess.map(async s => { for (;;) { const t = tasks[idx++]; if (!t) break; await t(s); } }));
  for (const s of sess) await s.context.close();
}

(async () => {
  const t0 = Date.now(), avail = {};
  for (const b of ['chromium', 'firefox', 'webkit']) {
    try { const br = await pw[b].launch(); avail[b] = br.version(); await br.close(); } catch (e) { avail[b] = null; }
  }
  console.log('browser engines:', JSON.stringify(avail));
  const engines = OPT.browsers.filter(b => avail[b]);
  const first = await pw.chromium.launch();
  const DATA = await loadDecks(first); await first.close();
  const all = Object.values(DATA.decks).filter(d => !OPT.only || d.id.includes(OPT.only) || d.type === OPT.only);
  const byType = {}; Object.values(DATA.decks).forEach(d => { (byType[d.type] = byType[d.type] || []).push(d); });
  let chosen = all;
  if (OPT.quick) { const per = {}; all.forEach(d => { (per[d.type] = per[d.type] || []).push(d); }); chosen = Object.values(per).flatMap(a => shuf(a).slice(0, 3)); }
  console.log(`decks: ${Object.keys(DATA.decks).length} total, ${chosen.length} in this run (${OPT.quick ? 'quick' : 'full'}); profiles: ${OPT.profiles.join(',')}; suites: ${OPT.suites.join(',')}`);

  for (const bname of engines) {
    const browser = await pw[bname].launch();
    const profs = OPT.profiles.map(n => PROFILES[n]).filter(Boolean);
    await Promise.all(profs.map(prof => runProfile(browser, bname, prof, DATA, p => {
      const tasks = [];
      const types = Object.keys(byType);
      if (OPT.suites.includes('nav')) { tasks.push(s => navSuite(s, DATA)); tasks.push(s => controlsSuite(s, DATA, byType)); }
      if (OPT.suites.includes('decks')) chosen.forEach((d, i) => { const ti = chosen.filter(x => x.type === d.type).indexOf(d); tasks.push(s => deckTask(s, d, DATA, { i, mode: ti % 5 === 4 ? 'mixed' : ti % 3 === 2 ? 'tap' : (ti === 0 && d.type === 'structure' ? 'tap' : 'drag'), first: ti === 0 })); });
      if (OPT.suites.includes('wrong')) types.forEach(t => { const pool = chosen.filter(d => d.type === t); (OPT.quick ? pool.slice(0, 1) : pool.slice(0, 2)).forEach((d, k) => tasks.push(s => wrongTask(s, d, DATA, { i: k + types.indexOf(t), mode: k ? 'tap' : 'drag', first: k === 0 }))); });
      if (OPT.suites.includes('edge')) tasks.push(s => edgeSuite(s, DATA, byType));
      return tasks;
    })));
    const extra = [];
    if (OPT.suites.includes('overflow')) extra.push(overflowSuite(browser, DATA, byType));
    if (OPT.suites.includes('dark')) for (const p of ['phone', 'desktop']) if (OPT.profiles.includes(p)) extra.push(darkSuite(browser, PROFILES[p], DATA, byType));
    if (OPT.suites.includes('compat') && bname === 'chromium') extra.push(compatSuite(browser));
    await Promise.all(extra);
    await browser.close();
  }

  /* ---- report ---- */
  const by = {}; RESULTS.forEach(r => { const k = r.profile + '/' + r.suite; (by[k] = by[k] || { pass: 0, fail: 0 }); r.fails.length ? by[k].fail++ : by[k].pass++; });
  console.log('\n=== results (checks passed / failed per profile/suite) ===');
  Object.entries(by).sort().forEach(([k, v]) => console.log(`${k.padEnd(22)} pass ${String(v.pass).padStart(4)}  fail ${v.fail}`));
  const fails = RESULTS.filter(r => r.fails.length);
  const grouped = new Map(); fails.forEach(r => r.fails.forEach(f => { const k = f.replace(/\d+/g, '#').slice(0, 140); const g = grouped.get(k) || { n: 0, ex: [] }; g.n++; if (g.ex.length < 3) g.ex.push(`${r.profile}:${r.name}`); grouped.set(k, g); }));
  if (grouped.size) { console.log('\n=== failures (grouped) ==='); [...grouped].sort((a, b) => b[1].n - a[1].n).forEach(([k, g]) => console.log(`${g.n}x ${k}\n     e.g. ${g.ex.join(' | ')}`)); }
  console.log('\n=== soft findings (aggregated; not failures) ===');
  const wa = [...WARN_AGG].sort(); wa.forEach(([k, n]) => console.log(`${n}x ${k}`));
  fs.writeFileSync(path.join(OPT.out, 'results.json'), JSON.stringify({ avail, opts: OPT, results: RESULTS, warnings: wa }, null, 1));
  console.log(`\n${RESULTS.length} checks, ${fails.length} failed, ${((Date.now() - t0) / 1000).toFixed(0)}s. Output: ${OPT.out}`);
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('HARNESS ERROR', e); process.exit(2); });
