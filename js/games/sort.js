/* sort game for decks of type "sort" (drag items into group buckets). See docs/FORMATS.md.
   Drag (mouse/touch) a chip into a bucket, or tap the chip and then the bucket. */
MDK.sortLogic = {
  /* split items into rounds of <= per; never leave a round of 1 (unless there is only one item in all) */
  rounds(items, per) {
    per = Math.max(2, per | 0);
    const out = [];
    for (let k = 0; k < items.length; k += per) out.push(items.slice(k, k + per));
    const n = out.length;
    if (n > 1 && out[n - 1].length === 1) out[n - 1].unshift(out[n - 2].pop());
    return out;
  },
  groupKeys: deck => Object.keys(deck.groups || {})
};

MDK.registerType({
  id: 'sort', min: 6,
  card: (it, d) => `<div class="fname" dir="ltr" lang="en">${MDK.fmt(it.text)}</div><div class="vals">${MDK.esc((d.groups || {})[it.group] || it.group)}</div>`,
  browse: (d, stat) => Object.entries(d.groups || {}).map(([k, label]) => {
    const its = d.items.filter(x => x.group === k);
    return its.length ? `<section class="sb-sec"><h3 class="cat-h">${MDK.fmt(label)}</h3><ul class="sb-list" dir="ltr" lang="en">${its.map(it =>
      `<li><span>${MDK.fmt(it.text)}</span><small class="muted" dir="rtl">${stat(it)}</small></li>`).join('')}</ul></section>` : '';
  }).join('')
});

MDK.registerGame({
  id: 'sort', types: ['sort'],
  title: 'מיון לקבוצות',
  desc: 'גררי כל פריט לקבוצה שלו',
  start(stage, ctx) {
    const { deck } = ctx, esc = MDK.esc, fmt = MDK.fmt, keys = MDK.sortLogic.groupKeys(deck);
    const all = MDK.pick(deck.id, ctx.items, ctx.n);
    const rounds = MDK.sortLogic.rounds(all, 8), results = [];
    let r = 0, done = 0, sel = null, timer = null, drag = null;

    function round() {
      if (r >= rounds.length) return ctx.onDone(results);
      ctx.setProgress(done, all.length);
      const set = rounds[r], missed = new Set(); let left = set.length; sel = null;
      stage.innerHTML = `<div class="sort fade"><p class="ask">גררי כל פריט לקבוצה שלו (או הקישי על פריט ואז על הקבוצה)</p>
        <div class="sort-board">${keys.map(k => `<div class="bk" data-g="${esc(k)}" role="button" tabindex="0" aria-label="${esc(deck.groups[k])}">
          <div class="bk-h">${fmt(deck.groups[k])}</div><div class="bk-body"></div></div>`).join('')}</div>
        <div class="tray sort-tray">${MDK.shuffle(set).map(it => `<button class="chip schip" data-id="${esc(it.id)}" dir="ltr" lang="en">${fmt(it.text)}</button>`).join('')}</div></div>`;

      const bks = [...stage.querySelectorAll('.bk')];
      const select = c => { sel = sel === c ? null : c; stage.querySelectorAll('.schip').forEach(x => x.classList.toggle('sel', x === sel)); stage.classList.toggle('armed', !!sel); };
      const hover = b => bks.forEach(x => x.classList.toggle('over', x === b));
      const under = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest('.bk'); };

      function place(chip, bk) {
        const it = set.find(x => x.id === chip.dataset.id);
        select(null);
        if (it.group === bk.dataset.g) {
          const ok = !missed.has(it.id);
          chip.disabled = true; chip.classList.remove('sel', 'lifted', 'miss'); chip.classList.add('placed'); if (!ok) chip.classList.add('was-miss');
          bk.querySelector('.bk-body').appendChild(chip);
          if (ok) ctx.record(it, true);
          results.push({ item: it, ok }); done++; ctx.setProgress(done, all.length);
          if (!--left) { r++; timer = setTimeout(round, 700); }
        } else {
          if (!missed.has(it.id)) { missed.add(it.id); ctx.record(it, false); }
          chip.classList.add('miss');
          bk.classList.remove('shake'); void bk.offsetWidth; bk.classList.add('shake');
        }
      }

      bks.forEach(b => {
        const go = () => { if (sel) place(sel, b); };
        b.addEventListener('click', go);
        b.addEventListener('keydown', e => { if (e.target === b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(); } });
        b.addEventListener('animationend', () => b.classList.remove('shake'));
      });

      const autoScroll = () => {
        if (!drag || !drag.ghost) return;
        const y = drag.py, tray = stage.querySelector('.tray').getBoundingClientRect(), edge = 90;
        const bottom = Math.min(innerHeight, tray.top);
        if (y < edge) scrollBy(0, -Math.ceil((edge - y) / 6));
        else if (y < bottom && y > bottom - edge) scrollBy(0, Math.ceil((y - bottom + edge) / 6));
        drag.raf = requestAnimationFrame(autoScroll);
      };
      stage.querySelectorAll('.schip').forEach(chip => {
        chip.addEventListener('pointerdown', e => {
          if (chip.disabled || e.button > 0) return;
          if (drag) { cancelAnimationFrame(drag.raf); if (drag.ghost) drag.ghost.remove(); drag.chip.classList.remove('lifted'); }
          drag = { chip, id: e.pointerId, x0: e.clientX, y0: e.clientY, ghost: null };
          try { chip.setPointerCapture(e.pointerId); } catch (_) {}
        });
        chip.addEventListener('pointermove', e => {
          if (!drag || drag.chip !== chip) return;
          if (!drag.ghost && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) {
            const bx = chip.getBoundingClientRect(), g = chip.cloneNode(true);
            g.classList.add('drag-ghost'); g.style.width = bx.width + 'px';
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
            const b = !cancel && under(e.clientX, e.clientY);
            if (b) place(chip, b);
          } else if (!cancel && !chip.disabled) select(chip);
        };
        chip.addEventListener('pointerup', e => end(e, false));
        chip.addEventListener('pointercancel', e => end(e, true));
        chip.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(chip); } });
      });
    }
    round();
    return { stop() { clearTimeout(timer); if (drag) { cancelAnimationFrame(drag.raf); if (drag.ghost) drag.ghost.remove(); drag = null; } document.querySelectorAll('.drag-ghost').forEach(g => g.remove()); } };
  }
});
