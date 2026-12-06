/* pairs: match-pairs games (pmatch, pmcq) for decks of type "pairs". See docs/FORMATS.md.
   Item: { id, a, b }.  a values are unique, b values may repeat (a shared class). */
(function () {
  const L = {};
  const side = (it, s) => (s === 'b' ? it.b : it.a);

  /* Split already-picked items into rounds of `per`. Round 0 matches a -> b (targets show a, chips hold b),
     round 1 b -> a, and so on. A b -> a round never holds two items with the same b (ambiguous target).
     Items that cannot join a b-round are carried to the next round. Every item lands in exactly one round. */
  L.buildRounds = function (items, per) {
    const queue = items.slice(), rounds = [];
    let r = 0;
    while (queue.length) {
      let dir = r % 2 ? 'b' : 'a';
      const set = [], seen = new Set(), rest = [];
      for (const it of queue) {
        if (set.length < per && (dir === 'a' || !seen.has(it.b))) { set.push(it); seen.add(it.b); } else rest.push(it);
      }
      if (dir === 'b' && set.length < 2 && queue.length > 1) {      // nothing useful to match by b: use a for this round
        dir = 'a'; set.length = 0; rest.length = 0;
        for (const it of queue) (set.length < per ? set : rest).push(it);
      }
      rounds.push({ dir, items: set }); queue.length = 0; queue.push(...rest); r++;
    }
    // a lone last item joins the previous round when that stays unambiguous
    if (rounds.length > 1 && rounds[rounds.length - 1].items.length < 2) {
      const last = rounds[rounds.length - 1], prev = rounds[rounds.length - 2], it = last.items[0];
      if (prev.dir === 'a' || !prev.items.some(x => x.b === it.b)) { prev.items.push(it); rounds.pop(); }
    }
    return rounds;
  };

  /* Is dropping a chip that belongs to `chipItem` on the target of `target` right? Compares the chip side by value,
     so identical b values (shared class) are interchangeable. dir 'a': targets show a, chips hold b. */
  L.matches = function (dir, chipItem, target) { return dir === 'a' ? chipItem.b === target.b : chipItem.a === target.a; };

  /* One multiple-choice question. dir 'b' asks for b given a; dir 'a' asks for a given b.
     good = every value of the answer side that is right for the prompt; options never contain a second right one. */
  L.question = function (items, item, dir, nOpts) {
    nOpts = nOpts || 4;
    const shuffle = MDK.shuffle, from = dir === 'b' ? 'a' : 'b', to = dir;
    const prompt = side(item, from), answer = side(item, to);
    const good = new Set(items.filter(x => side(x, from) === prompt).map(x => side(x, to)));
    good.add(answer);
    const bad = shuffle([...new Set(items.map(x => side(x, to)))].filter(v => !good.has(v)));
    return { dir, prompt, answer, good, options: shuffle([answer, ...bad.slice(0, nOpts - 1)]), distractors: Math.min(bad.length, nOpts - 1) };
  };

  /* Pick a random direction; if it cannot give 3 distractors, try the other one (fall back to the better of the two). */
  L.makeQuestion = function (items, item, nOpts, firstDir) {
    nOpts = nOpts || 4;
    const d1 = firstDir || (Math.random() < 0.5 ? 'a' : 'b'), d2 = d1 === 'a' ? 'b' : 'a';
    const q1 = L.question(items, item, d1, nOpts);
    if (q1.options.length >= nOpts) return q1;
    const q2 = L.question(items, item, d2, nOpts);
    return q2.options.length > q1.options.length ? q2 : q1;
  };

  MDK.pairsLogic = L;

  MDK.registerType({
    id: 'pairs', min: 4,
    card: (it) => `<div class="fname" dir="ltr" lang="en">${MDK.fmt(it.a)}</div><div class="vals" dir="ltr" lang="en">${MDK.fmt(it.b)}</div>`,
    browse: (d, stat) => {
      const lb = d.labels || { a: '', b: '' };
      return `<div class="twrap"><table class="tbl" dir="ltr" lang="en"><thead><tr><th>${MDK.esc(lb.a)}</th><th>${MDK.esc(lb.b)}</th><th></th></tr></thead><tbody>${d.items.map(it =>
        `<tr><td>${MDK.fmt(it.a)}</td><td>${MDK.fmt(it.b)}</td><td class="muted" dir="rtl">${stat(it)}</td></tr>`).join('')}</tbody></table></div>`;
    }
  });

  /* ---------- Game: drag & drop matching ---------- */
  MDK.registerGame({
    id: 'pmatch', types: ['pairs'],
    title: 'גרירה והתאמה',
    desc: 'גררי כל מונח לשותף שלו, בשני הכיוונים',
    start(stage, ctx) {
      const { deck } = ctx, esc = MDK.esc, fmt = MDK.fmt;
      const per = matchMedia('(min-width: 760px)').matches ? 6 : 4;
      const all = MDK.pick(deck.id, ctx.items, ctx.n || ctx.items.length);
      const rounds = L.buildRounds(all, per), results = [];
      let r = 0, done = 0, sel = null, timer = null, drag = null;
      const lbl = deck.labels || { a: '', b: '' };

      function round() {
        if (r >= rounds.length) return ctx.onDone(results);
        ctx.setProgress(done, all.length);
        const { dir, items: set } = rounds[r], tside = dir === 'a' ? 'a' : 'b', cside = dir === 'a' ? 'b' : 'a';
        const wrong = new Set(); let left = set.length; sel = null;
        const tg = MDK.shuffle(set).map(it => `<div class="tgt pm-tgt" data-id="${esc(it.id)}"><div class="tgt-main pm-name" dir="ltr" lang="en">${fmt(it[tside])}</div><div class="slot pm-slot" role="button" tabindex="0" aria-label="יעד"></div></div>`).join('');
        const chips = MDK.shuffle(set).map(it => `<button class="chip pm-chip" dir="ltr" lang="en" data-id="${esc(it.id)}">${fmt(it[cside])}</button>`).join('');
        stage.innerHTML = `<div class="pmatch fade"><p class="ask">גררי כל <b dir="ltr" lang="en">${esc(lbl[cside] || '')}</b> אל ה-<b dir="ltr" lang="en">${esc(lbl[tside] || '')}</b> שלו (או הקישי על אחד ואז על השני)</p>
          <div class="board pm-board">${tg}</div><div class="tray pm-tray">${chips}</div></div>`;

        const tgts = [...stage.querySelectorAll('.pm-tgt')], byId = id => set.find(x => x.id === id);
        const select = c => { sel = sel === c ? null : c; stage.querySelector('.pmatch').classList.toggle('armed', !!sel); stage.querySelectorAll('.pm-chip').forEach(x => x.classList.toggle('sel', x === sel)); };
        const hover = t => tgts.forEach(x => x.classList.toggle('over', x === t));
        const under = (x, y) => { const el = document.elementFromPoint(x, y), t = el && el.closest('.pm-tgt'); return t && !t.classList.contains('done') ? t : null; };

        function place(chip, t) {
          const tit = byId(t.dataset.id), cit = byId(chip.dataset.id);
          select(null);
          if (L.matches(dir, cit, tit)) {
            t.classList.add('done'); t.querySelector('.pm-slot').innerHTML = `<span class="pm-got" dir="ltr" lang="en">${fmt(tit[cside])}</span>`;
            chip.disabled = true; chip.remove();
            const ok = !wrong.has(tit.id);
            ctx.record(tit, ok); results.push({ item: tit, ok }); done++; ctx.setProgress(done, all.length);
            if (!--left) { r++; timer = setTimeout(round, 650); }
          } else {
            wrong.add(tit.id); t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake');
          }
        }

        tgts.forEach(t => {
          const go = () => { if (sel && !t.classList.contains('done')) place(sel, t); };
          t.addEventListener('click', go);
          t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
        });

        const autoScroll = () => {
          if (!drag || !drag.ghost) return;
          const y = drag.py, tray = stage.querySelector('.tray').getBoundingClientRect(), edge = 90;
          const bottom = Math.min(innerHeight, tray.top);
          if (y < edge) scrollBy(0, -Math.ceil((edge - y) / 6));
          else if (y < bottom && y > bottom - edge) scrollBy(0, Math.ceil((y - bottom + edge) / 6));
          drag.raf = requestAnimationFrame(autoScroll);
        };
        stage.querySelectorAll('.pm-chip').forEach(chip => {
          chip.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !chip.disabled) { e.preventDefault(); select(chip); } });
          chip.addEventListener('pointerdown', e => {
            if (chip.disabled || e.button > 0) return;
            if (drag) { cancelAnimationFrame(drag.raf); if (drag.ghost) drag.ghost.remove(); drag.chip.classList.remove('lifted'); }
            drag = { chip, x0: e.clientX, y0: e.clientY, ghost: null };
            try { chip.setPointerCapture(e.pointerId); } catch (_) {}
          });
          chip.addEventListener('pointermove', e => {
            if (!drag || drag.chip !== chip) return;
            if (!drag.ghost && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) {
              const bx = chip.getBoundingClientRect(), g = chip.cloneNode(true);
              g.classList.add('drag-ghost'); g.style.maxWidth = Math.max(bx.width, 120) + 'px';
              document.body.appendChild(g);
              drag.ghost = g; drag.ox = e.clientX - bx.left; drag.oy = e.clientY - bx.top;
              chip.classList.add('lifted'); select(null);
            }
            if (drag.ghost) {
              drag.ghost.style.transform = `translate(${e.clientX - drag.ox}px, ${e.clientY - drag.oy}px) rotate(-2deg)`;
              hover(under(e.clientX, e.clientY));
              drag.py = e.clientY; if (!drag.raf) autoScroll();
            }
          });
          const end = (e, cancel) => {
            if (!drag || drag.chip !== chip) return;
            const d = drag; drag = null; hover(null); cancelAnimationFrame(d.raf);
            if (d.ghost) {
              d.ghost.remove(); chip.classList.remove('lifted');
              const t = !cancel && under(e.clientX, e.clientY);
              if (t) place(chip, t);
            } else if (!cancel && !chip.disabled) select(chip);
          };
          chip.addEventListener('pointerup', e => end(e, false));
          chip.addEventListener('pointercancel', e => end(e, true));
        });
      }
      round();
      return { stop() { clearTimeout(timer); if (drag) { cancelAnimationFrame(drag.raf); if (drag.ghost) drag.ghost.remove(); drag = null; } document.querySelectorAll('.drag-ghost').forEach(g => g.remove()); } };
    }
  });

  /* ---------- Game: multiple choice, either direction ---------- */
  MDK.registerGame({
    id: 'pmcq', types: ['pairs'],
    title: 'שאלות אמריקאיות',
    desc: 'ארבע אפשרויות, אחת נכונה',
    start(stage, ctx) {
      const { deck } = ctx, esc = MDK.esc, fmt = MDK.fmt, lbl = deck.labels || { a: '', b: '' };
      const qs = MDK.pick(deck.id, ctx.items, ctx.n || ctx.items.length), results = [];
      let i = 0, locked = false, timer = null, cur = null, q = null;

      function show() {
        if (i >= qs.length) return ctx.onDone(results);
        ctx.setProgress(i, qs.length);
        cur = qs[i]; q = L.makeQuestion(deck.items, cur, 4); locked = false;
        const from = q.dir === 'b' ? 'a' : 'b';
        stage.innerHTML = `<div class="q fade">
          <p class="ask">נתון <b dir="ltr" lang="en">${esc(lbl[from] || '')}</b> — מה <b dir="ltr" lang="en">${esc(lbl[q.dir] || '')}</b>?</p>
          <div class="prompt name tprompt" dir="ltr" lang="en"><span>${fmt(q.prompt)}</span></div>
          <div class="opts s2n">${q.options.map((o, k) => `<button class="opt txt" data-v="${esc(o)}"><span class="key">${k + 1}</span><span dir="ltr" lang="en">${fmt(o)}</span></button>`).join('')}</div>
          <div class="after" aria-live="polite"></div></div>`;
        stage.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => answer(b)));
      }

      function answer(b) {
        if (locked) return; locked = true;
        const ok = q.good.has(b.dataset.v);
        stage.querySelectorAll('.opt').forEach(o => {
          o.disabled = true;
          if (q.good.has(o.dataset.v)) o.classList.add('right'); else if (o === b) o.classList.add('wrong'); else o.classList.add('dim');
        });
        ctx.record(cur, ok); results.push({ item: cur, ok });
        const after = stage.querySelector('.after');
        if (ok) { after.innerHTML = `<p class="verdict ok">נכון!</p>`; timer = setTimeout(next, 750); }
        else {
          after.innerHTML = `<p class="verdict bad">לא בדיוק. התשובה הנכונה: <b dir="ltr" lang="en">${[...q.good].map(v => fmt(v)).join(' · ')}</b></p><button class="btn primary next">הבא</button>`;
          after.querySelector('.next').addEventListener('click', next);
          { const nb = after.querySelector('.next'); nb.focus({ preventScroll: true }); nb.scrollIntoView({ block: 'nearest' }); }
        }
      }
      function next() { clearTimeout(timer); i++; show(); }
      function onKey(e) {
        if (/^[1-4]$/.test(e.key)) { const b = stage.querySelectorAll('.opt')[+e.key - 1]; if (b && !b.disabled) b.click(); }
        else if (e.key === 'Enter' && locked) { e.preventDefault(); next(); }
      }
      document.addEventListener('keydown', onKey);
      show();
      return { stop() { clearTimeout(timer); document.removeEventListener('keydown', onKey); } };
    }
  });
})();
