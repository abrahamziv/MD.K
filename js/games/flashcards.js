/* Game: flashcards. See the front, flip it (tap / Space), then say whether you knew it.
   Works for every deck type. Cards you miss come back more often in later rounds (MDK.pick weighting). */
MDK.registerGame({
  id: 'flash', types: ['structure', 'table'],
  title: 'כרטיסיות',
  desc: 'הפכי את הכרטיס ובדקי את עצמך',
  start(stage, ctx) {
    const { deck } = ctx, esc = MDK.esc, fmt = MDK.fmt;
    const qs = MDK.pick(deck.id, ctx.items, ctx.n), results = [];
    let i = 0, flipped = false, cur = null;

    function faces(it) {
      if (deck.type === 'table') {
        const c = deck.cols, first = c[0].id;
        return {
          front: `<div class="fc-lbl" dir="ltr" lang="en">${esc(c[0].label)}</div><div class="fc-big" dir="ltr" lang="en">${fmt(MDK.cellList(it, first).join(', '))}</div>`,
          back: c.slice(1).map(col => `<div class="fc-row"><div class="fc-lbl" dir="ltr" lang="en">${esc(col.label)}</div><div dir="ltr" lang="en">${MDK.cellList(it, col.id).map(v => `<div>${fmt(v)}</div>`).join('')}</div></div>`).join('')
        };
      }
      const dir = ctx.dir === 'mix' ? (Math.random() < .5 ? 's2n' : 'n2s') : ctx.dir;
      const pic = MDK.render(it, 'show-hl'), name = `<div class="fc-big" dir="ltr" lang="en">${esc(it.name)}</div>`;
      return dir === 's2n' ? { front: `<div class="fc-pic">${MDK.render(it)}</div>`, back: name }
                           : { front: name, back: `<div class="fc-pic">${pic}</div>` };
    }

    function show() {
      if (i >= qs.length) return ctx.onDone(results);
      ctx.setProgress(i, qs.length);
      cur = qs[i]; flipped = false;
      const f = faces(cur);
      stage.innerHTML = `<div class="fc fade">
        <div class="fc-card" role="button" tabindex="0" aria-label="הפכי כרטיס" aria-expanded="false">
          <div class="fc-front">${f.front}</div>
          <div class="fc-back" hidden>${f.back}</div>
          <div class="fc-hint">הקישי כדי להפוך</div>
        </div>
        <div class="fc-rate" hidden>
          <button class="btn fc-no" data-ok="0"><span class="key">1</span>לא ידעתי</button>
          <button class="btn primary fc-yes" data-ok="1"><span class="key">2</span>ידעתי</button>
        </div></div>`;
      const card = stage.querySelector('.fc-card');
      card.addEventListener('click', flip);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      stage.querySelectorAll('.fc-rate button').forEach(b => b.addEventListener('click', () => rate(b.dataset.ok === '1')));
      card.focus({ preventScroll: true });
    }

    function flip() {
      if (flipped) return; flipped = true;
      const card = stage.querySelector('.fc-card');
      card.setAttribute('aria-expanded', 'true'); card.classList.add('flipped');
      stage.querySelector('.fc-back').hidden = false; stage.querySelector('.fc-hint').hidden = true;
      stage.querySelector('.fc-rate').hidden = false;
    }

    function rate(ok) {
      if (!flipped) return; flipped = false;
      ctx.record(cur, ok); results.push({ item: cur, ok }); i++; show();
    }

    function onKey(e) {
      if (!flipped && (e.key === ' ' || e.key === 'Enter') && !(e.target.closest && e.target.closest('.fc-card'))) { e.preventDefault(); flip(); }
      else if (flipped && e.key === '1') rate(false);
      else if (flipped && e.key === '2') rate(true);
    }
    document.addEventListener('keydown', onKey);
    show();
    return { stop() { document.removeEventListener('keydown', onKey); } };
  }
});
