/* App shell: subjects -> chapters -> deck setup -> play / summary / browse. */
{
  const app = document.getElementById('app'), esc = MDK.esc, P = MDK.progress;
  const S = Object.assign({ deck: Object.keys(MDK.decks)[0], game: 'mcq', dir: 's2n', n: 10, cats: [], hints: false, weak: false },
    MDK.store.get('settings', {}));
  if (!MDK.decks[S.deck]) S.deck = Object.keys(MDK.decks)[0];
  if (![0, 10, 20].includes(+S.n)) S.n = 10;                          // corrupt saved setting
  S.n = +S.n;
  if (!Array.isArray(S.cats)) S.cats = [];
  const save = () => MDK.store.set('settings', S);
  const deck = () => MDK.decks[S.deck];
  let running = null, lastPool = null;   // lastPool: what 'another round' replays (not just the missed set)

  const setHints = v => { S.hints = v; save(); document.body.classList.toggle('hints-on', v);
    document.querySelectorAll('.hint-tg').forEach(b => b.setAttribute('aria-pressed', v)); };
  setHints(S.hints);

  /* ---- syllabus helpers ---- */
  const subj = id => MDK.subjects[id];
  const chap = (sid, n) => subj(sid).chapters.find(c => c.n === n);
  const decksOf = (sid, n) => Object.values(MDK.decks).filter(d => d.subject === sid && d.chapter === n);
  const stats = ds => { const it = ds.flatMap(d => d.items.map(x => [d.id, x.id]));
    return { total: it.length, mast: it.filter(([d, i]) => P.mastered(d, i)).length }; };
  const chTitle = c => c.title || c.parts.join(' · ');
  const scopeTag = c => c.scope === 'full' ? 'כל הפרק' : c.scope === 'parts' ? 'תתי-פרקים מסוימים' : 'ללא נושאים מסוימים';

  const pool = () => {
    let it = deck().items;
    if (S.cats.length) it = it.filter(x => S.cats.includes(x.cat));
    if (S.weak) it = it.filter(x => P.weak(S.deck, x.id));
    return it;
  };
  const seg = (key, opts) => `<div class="seg" role="radiogroup">${opts.map(([v, l]) =>
    `<button role="radio" aria-checked="${S[key] === v}" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;
  const hintBtn = () => `<button class="hint-tg" aria-pressed="${S.hints}"><span class="dot"></span>רמזי צבע</button>`;
  const header = (title, sub, back) => `<header class="hero">
      ${back ? `<div class="menu-row"><button class="menu-btn" id="back">${esc(back)} ›</button></div>` : ''}
      <div class="brand"><span class="logo" aria-hidden="true">MD</span><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div></div></header>`;

  /* ---------- 1. subjects ---------- */
  function landing() {
    stop();
    document.body.classList.remove('hints-on');
    app.innerHTML = `${header('MD.K', 'הכנה למבחן המיון לרפואה')}
    <main class="wrap">
      <h2 class="land-h">בחרי מקצוע</h2>
      <div class="subjects">${Object.values(MDK.subjects).map(x => {
        const live = x.chapters.filter(c => decksOf(x.id, c.n).length).length;
        return `<button class="subj ${live ? '' : 'soon'}" data-s="${esc(x.id)}">
          <span class="subj-t">${esc(x.title)}</span><span class="subj-en" dir="ltr" lang="en">${esc(x.en)}</span>
          <span class="subj-b">${live ? `${live} מתוך ${x.chapters.length} פרקים` : 'בקרוב'}</span></button>`; }).join('')}</div>
    </main>`;
    window.scrollTo(0, 0);
    app.querySelectorAll('.subj').forEach(b => b.onclick = () => subjectPage(b.dataset.s));
  }

  /* ---------- 2. chapters of a subject ---------- */
  function subjectPage(sid) {
    stop(); const x = subj(sid);
    app.innerHTML = `${header(x.title, x.en, 'כל המקצועות')}
    <main class="wrap">
      <p class="muted src" dir="ltr" lang="en">${esc(x.book)}</p>
      <p class="rule">${esc(x.rule)}</p>
      <div class="chapters">${x.chapters.map(c => {
        const ds = decksOf(sid, c.n), st = stats(ds);
        return `<button class="chap ${ds.length ? '' : 'empty'}" data-n="${c.n}">
          <span class="chap-n" dir="ltr">${c.n}</span>
          <span class="chap-body"><span class="chap-t" dir="ltr" lang="en">${esc(chTitle(c))}</span>
            <span class="chap-m"><span class="tag ${c.scope}">${scopeTag(c)}</span>${ds.length ? `<span>${st.mast}/${st.total} נשלטו</span>` : '<span>בקרוב</span>'}</span></span></button>`; }).join('')}</div>
    </main>`;
    window.scrollTo(0, 0);
    app.querySelector('#back').onclick = landing;
    app.querySelectorAll('.chap').forEach(b => b.onclick = () => chapterPage(sid, +b.dataset.n));
  }

  /* ---------- 3. one chapter: what is required + its decks ---------- */
  function chapterPage(sid, n) {
    stop(); const x = subj(sid), c = chap(sid, n), ds = decksOf(sid, n);
    const list = (h, a) => a && a.length ? `<h3>${h}</h3><ul class="plist" dir="ltr" lang="en">${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
    app.innerHTML = `${header(`פרק ${n}`, x.title, x.title)}
    <main class="wrap">
      <section class="panel">
        <h2 dir="ltr" lang="en" class="chap-h">${esc(chTitle(c))}</h2>
        <p class="muted">${scopeTag(c)}${c.pages ? ` · עמ׳ ${c.pages}` : ''}${c.note ? ` · ${esc(c.note)}` : ''}</p>
        ${c.scope === 'parts' && c.title ? list('נושאים נדרשים', c.parts) : c.scope === 'parts' ? list('תתי-פרקים נדרשים', c.parts) : ''}
        ${list('לא נכלל במבחן', c.except && c.scope === 'except' ? c.except : c.scope === 'parts' ? c.except : null)}
      </section>
      <h2 class="land-h">תרגול</h2>
      ${ds.length ? `<div class="deck-list">${ds.map(d => { const st = stats([d]);
        return `<button class="deck-card" data-deck="${esc(d.id)}"><span class="dc-t">${esc(d.title)}${d.draft ? ' <b class="draft">טיוטה</b>' : ''}</span>
          <span class="muted">${esc(d.subtitle)} · ${d.items.length} כרטיסים · ${st.mast}/${st.total} נשלטו</span></button>`; }).join('')}</div>`
        : `<div class="panel soon-pg"><div class="soon-ic" aria-hidden="true">🚧</div><h3>עוד אין חומר לפרק הזה</h3><p class="muted">מוסיפים אותו בהדרגה.</p></div>`}
    </main>`;
    window.scrollTo(0, 0);
    app.querySelector('#back').onclick = () => subjectPage(sid);
    app.querySelectorAll('.deck-card').forEach(b => b.onclick = () => { S.deck = b.dataset.deck; S.cats = []; S.weak = false; save(); home(); });
  }

  /* ---------- 4. deck setup ---------- */
  function home() {
    stop();
    const d = deck(), items = d.items, isT = d.type === 'table', gl = MDK.gamesFor(d), sid = d.subject, ch = d.chapter;
    if (!gl.some(g => g.id === S.game)) { S.game = gl[0].id; save(); }
    document.body.classList.toggle('hints-on', S.hints && d.type === 'structure');
    S.cats = S.cats.filter(k => k in d.cats);                       // stale topic keys would leave an empty pool nobody can clear
    const mast = items.filter(x => P.mastered(d.id, x.id)).length;
    const weakN = items.filter(x => P.weak(d.id, x.id)).length;
    if (!weakN && S.weak) { S.weak = false; save(); }                // 'review only' can't stay on with nothing to review
    const sample = items[Math.random() * items.length | 0];
    const sibs = decksOf(sid, ch), hasDirSeg = d.type === 'structure';
    app.innerHTML = `
    <header class="hero">
      <div class="menu-row"><button class="menu-btn" id="back">פרק ${ch} ›</button></div>
      <div class="brand"><span class="logo" aria-hidden="true">MD</span><div><h1>${esc(subj(sid).title)}</h1><p>פרק ${ch} · אימון כרטיס אחרי כרטיס</p></div></div>
      ${d.type === 'structure' ? `<div class="hero-mol" aria-hidden="true">${MDK.render(sample, 'show-hl')}<span dir="ltr">${esc(sample.name)}</span></div>` : ''}
    </header>
    <main class="wrap">
      ${sibs.length > 1 ? `<nav class="decks">${sibs.map(x => `<button class="deck-tab" aria-pressed="${x.id === d.id}" data-deck="${esc(x.id)}">${esc(x.title)}</button>`).join('')}</nav>` : ''}
      <section class="panel">
        <div class="deck-head">
          <div><h2>${esc(d.title)}${d.draft ? ' <b class="draft">טיוטה</b>' : ''}</h2><p class="muted">${esc(d.subtitle)} · ${items.length} כרטיסים${d.pages ? ` · עמ׳ ${esc(d.pages)}` : ''}</p></div>
          <button class="btn ghost" id="browse">עיון בכרטיסים</button>
        </div>
        <div class="mastery"><div class="bar"><i style="width:${(mast / items.length * 100).toFixed(0)}%"></i></div>
          <span>שולטת ב-${mast} מתוך ${items.length}</span></div>

        <h3>משחק</h3>${seg('game', gl.map(g => [g.id, g.title]))}
        ${hasDirSeg ? `<h3>כיוון</h3>${seg('dir', [['s2n', 'ממבנה לשם'], ['n2s', 'משם למבנה'], ['mix', 'מעורב']])}` : ''}
        ${Object.keys(d.cats).length ? `<h3>נושאים</h3>
        <div class="chips">
          <button class="cat" aria-pressed="${!S.cats.length}" data-cat="">הכל</button>
          ${Object.entries(d.cats).map(([k, l]) => `<button class="cat" aria-pressed="${S.cats.includes(k)}" data-cat="${k}"><span class="sw c-${k}"></span>${esc(l)}</button>`).join('')}
        </div>` : ''}
        <h3>אורך סבב</h3>${seg('n', [[10, '10'], [20, '20'], [0, 'הכל']])}
        <div class="toggles">
          ${d.type === 'structure' ? hintBtn() : ''}
          <button class="tg" id="weak" aria-pressed="${S.weak}" ${weakN ? '' : 'disabled'}><span class="dot"></span>רק מה שצריך חזרה${weakN ? ` (${weakN})` : ''}</button>
        </div>
        <p class="warn" id="warn" hidden></p>
        <button class="btn primary big" id="go">התחילי</button>
      </section>
      <footer class="foot"><span>${esc(d.source)}</span><button class="link" id="reset">איפוס התקדמות</button></footer>
    </main>`;

    app.querySelectorAll('.seg button').forEach(b => b.onclick = () => {
      const k = b.dataset.k; S[k] = k === 'n' ? +b.dataset.v : b.dataset.v; save(); home(); });
    app.querySelectorAll('.cat').forEach(b => b.onclick = () => {
      const c = b.dataset.cat;
      S.cats = !c ? [] : S.cats.includes(c) ? S.cats.filter(x => x !== c) : [...S.cats, c];
      if (S.cats.length === Object.keys(d.cats).length) S.cats = [];
      save(); home(); });
    app.querySelectorAll('.deck-tab').forEach(b => b.onclick = () => { S.deck = b.dataset.deck; S.cats = []; S.weak = false; save(); home(); });
    const ht = app.querySelector('.hint-tg'); if (ht) ht.onclick = () => setHints(!S.hints);
    app.querySelector('#weak').onclick = () => { S.weak = !S.weak; save(); home(); };
    app.querySelector('#back').onclick = () => chapterPage(sid, ch);
    app.querySelector('#browse').onclick = browse;
    app.querySelector('#reset').onclick = () => confirmBox('לאפס את כל ההתקדמות בחפיסה הזו?', () => { P.reset(d.id); S.weak = false; save(); home(); });
    app.querySelector('#go').onclick = () => {
      const items = pool();
      const min = MDK.types[d.type].min;
      if (items.length < min) { const w = app.querySelector('#warn'); w.hidden = false; w.textContent = min > 1 ? `צריך לפחות ${min} כרטיסים. בחרי עוד נושאים.` : 'אין כרטיסים לתרגול.'; return; }
      lastPool = items; play(items);
    };
  }

  /* ---------- play ---------- */
  function play(items) {
    stop();
    const d = deck(), n = Math.min(+S.n || items.length, items.length);
    app.innerHTML = `<div class="play">
      <div class="playbar"><button class="icon x" aria-label="יציאה">✕</button>
        <div class="meter"><i></i></div><span class="count"></span>${d.type === 'structure' ? hintBtn() : ''}</div>
      <div class="stage wrap"></div></div>`;
    const stage = app.querySelector('.stage'), meter = app.querySelector('.meter i'), count = app.querySelector('.count');
    app.querySelector('.x').onclick = home;
    const ht = app.querySelector('.hint-tg'); if (ht) ht.onclick = () => setHints(!S.hints);
    window.scrollTo(0, 0);
    running = MDK.games[S.game].start(stage, {
      deck: d, items, n, dir: S.dir,
      setProgress(i, t) { meter.style.width = (i / t * 100) + '%'; count.textContent = `${i}/${t}`; },
      record(it, ok) { P.record(d.id, it.id, ok); },
      onDone(res) { summary(res, items); }
    });
  }

  /* ---------- summary ---------- */
  function summary(res, items) {
    stop();
    const ok = res.filter(r => r.ok).length, t = res.length, pct = t ? Math.round(ok / t * 100) : 0;
    const missed = [...new Map(res.filter(r => !r.ok).map(r => [r.item.id, r.item])).values()];
    const msg = pct === 100 ? 'מושלם! דוקטור K בדרך.' : pct >= 80 ? 'יפה מאוד! עוד קצת וזה סגור.' : pct >= 50 ? 'בכיוון הנכון. בואי נחזור על הטעויות.' : 'זה בסדר, ככה לומדים. שווה לעבור על הכרטיסים.';
    app.innerHTML = `<main class="wrap summary fade">
      <div class="score"><div class="ring" style="--p:${pct}"><span>${ok}<small>/${t}</small></span></div>
        <div><h2>${msg}</h2><p class="muted">${pct}% נכון בניסיון הראשון</p></div></div>
      ${missed.length ? `<h3>לחזור על אלה</h3><div class="grid">${missed.map(card).join('')}</div>` : ''}
      <div class="actions">
        ${missed.length ? `<button class="btn primary" id="again-missed">תרגול הטעויות (${missed.length})</button>` : ''}
        <button class="btn ${missed.length ? '' : 'primary'}" id="again">סבב נוסף</button>
        <button class="btn ghost" id="menu">לתפריט</button>
      </div></main>`;
    window.scrollTo(0, 0);
    app.querySelector('#again').onclick = () => play(lastPool || items);
    app.querySelector('#menu').onclick = home;
    const am = app.querySelector('#again-missed');
    if (am) am.onclick = () => { const need = MDK.types[deck().type].min; play(missed.length >= need ? missed : [...missed, ...deck().items.filter(x => !missed.includes(x)).slice(0, need - missed.length)]); };
  }

  /* ---------- browse ---------- */
  const stat = it => { const r = P.item(S.deck, it.id), n = r.c + r.w; return `${n ? `${r.c}/${n}` : ''}${P.mastered(S.deck, it.id) ? ' ✓' : ''}`; };
  function card(it) {
    const r = P.item(S.deck, it.id), n = r.c + r.w, d = deck();
    return `<div class="fcard">${MDK.types[d.type].card(it, d)}
      <div class="fstat">${n ? `${r.c}/${n} נכון${P.mastered(S.deck, it.id) ? ' · <b class="okc">נשלט</b>' : ''}` : 'עוד לא תורגל'}</div></div>`;
  }
  function browse() {
    stop();
    const d = deck(), T = MDK.types[d.type], cats = Object.entries(d.cats);
    const body = T.browse ? T.browse(d, stat)
      : cats.length ? cats.map(([k, l]) => { const its = d.items.filter(x => x.cat === k);
          return its.length ? `<h3 class="cat-h"><span class="sw c-${k}"></span>${esc(l)}</h3><div class="grid">${its.map(card).join('')}</div>` : ''; }).join('')
      : `<div class="grid">${d.items.map(card).join('')}</div>`;
    app.innerHTML = `<div class="play"><div class="playbar"><button class="icon x" aria-label="חזרה">✕</button>
      <h2 class="pb-title">${esc(d.title)}</h2>${d.type === 'structure' ? hintBtn() : ''}</div>
      <main class="wrap">${body}</main></div>`;
    window.scrollTo(0, 0);
    app.querySelector('.x').onclick = home;
    const ht = app.querySelector('.hint-tg'); if (ht) ht.onclick = () => setHints(!S.hints);
  }

  function confirmBox(text, yes) {
    const el = document.createElement('div'); el.className = 'modal';
    el.innerHTML = `<div class="box" role="dialog" aria-modal="true"><p>${esc(text)}</p><div class="actions"><button class="btn danger" id="y">איפוס</button><button class="btn ghost" id="n">ביטול</button></div></div>`;
    document.body.appendChild(el);
    el.querySelector('#y').onclick = () => { el.remove(); yes(); };
    el.querySelector('#n').onclick = () => el.remove();
  }

  function stop() { if (running && running.stop) running.stop(); running = null; }
  landing();
}
