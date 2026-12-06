/* Game (order decks): put the steps in the right sequence. One sequence per round.
   Reorder by mouse/touch drag (grab the handle), the up/down buttons, or Arrow keys on a focused card.
   Pure logic lives in MDK.orderLogic (unit-tested in tests/order.test.js). See docs/FORMATS.md. */
(function () {
  /* ---------- pure logic ---------- */
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  /* a random permutation of steps that is never the correct order (when there are >= 2 different steps) */
  function shuffle(steps) {
    if (steps.length < 2 || new Set(steps).size < 2) return steps.slice();
    let s, guard = 0;
    do { s = MDK.shuffle(steps); } while (same(s, steps) && ++guard < 200);
    if (same(s, steps)) s = steps.slice(1).concat(steps[0]);   // deterministic fallback
    return s;
  }
  /* per position: is the step there the correct one? */
  const check = (current, correct) => current.map((s, i) => s === correct[i]);
  const solved = (current, correct) => same(current, correct);
  /* move the element at index `from` so that it ends at index `to` */
  function move(arr, from, to) {
    const a = arr.slice();
    if (from < 0 || from >= a.length) return a;
    to = Math.max(0, Math.min(a.length - 1, to));
    a.splice(to, 0, a.splice(from, 1)[0]);
    return a;
  }
  MDK.orderLogic = { shuffle, check, solved, move };

  /* ---------- deck type ---------- */
  const esc = MDK.esc, fmt = MDK.fmt;
  const list = it => `<ol class="ord-list" dir="ltr" lang="en">${it.steps.map(s => `<li>${fmt(s)}</li>`).join('')}</ol>`;
  MDK.registerType({
    id: 'order', min: 1,
    card: it => `<div class="fname" dir="ltr" lang="en">${fmt(it.title)}</div>${list(it)}`,
    browse: (d, stat) => `<div class="ord-browse">${d.items.map(it => `<section class="fcard ord-card">
      <h3 class="ord-h" dir="ltr" lang="en">${fmt(it.title)}</h3>
      ${it.note ? `<p class="muted ord-note">${esc(it.note)}</p>` : ''}${list(it)}
      <div class="fstat">${stat(it)}</div></section>`).join('')}</div>`
  });

  /* ---------- game ---------- */
  MDK.registerGame({
    id: 'order', types: ['order'],
    title: 'סידור בסדר הנכון',
    desc: 'סדרי את השלבים לפי הסדר, בגרירה או בחצים',
    start(stage, ctx) {
      const items = MDK.pick(ctx.deck.id, ctx.items, ctx.n), results = [];
      let i = 0, drag = null, cur = null, focusTimer = null;

      function round() {
        if (i >= items.length) return ctx.onDone(results);
        ctx.setProgress(i, items.length);
        const it = items[i], correct = it.steps, n = correct.length;
        let order = shuffle(correct), checked = false, recorded = false, finished = false;
        cur = { it };

        stage.innerHTML = `<div class="ord fade">
          <h2 class="ord-title" dir="ltr" lang="en">${fmt(it.title)}</h2>
          ${it.note ? `<p class="ord-note muted">${esc(it.note)}</p>` : ''}
          <p class="ask">סדרי את השלבים: גררי בידית ⠿, או השתמשי בחצים (גם מקשי ↑ ↓ על שלב נבחר)</p>
          <div class="ord-board">
            <ul class="ord-steps" dir="ltr" lang="en" aria-label="שלבים לסידור">${order.map(s => stepHtml(s)).join('')}</ul></div>
          <p class="ord-msg" role="status" aria-live="polite"></p>
          <div class="ord-bar"><button class="btn primary ord-check">בדיקה</button>
            <button class="btn ghost ord-show">הצג תשובה</button></div></div>`;
        const ul = stage.querySelector('.ord-steps'), msg = stage.querySelector('.ord-msg'),
          bar = stage.querySelector('.ord-bar'), btnCheck = stage.querySelector('.ord-check'),
          btnShow = stage.querySelector('.ord-show');

        function stepHtml(s) {
          return `<li class="ord-step" tabindex="0" data-s="${esc(s)}" aria-roledescription="פריט הניתן לסידור">
            <span class="ord-grip" aria-hidden="true">⠿</span>
            <span class="ord-text">${fmt(s)}</span><span class="ord-mark" aria-hidden="true"></span>
            <span class="ord-btns"><button type="button" class="ord-b ord-up" aria-label="הזיזי למעלה" tabindex="-1">▲</button><button type="button" class="ord-b ord-dn" aria-label="הזיזי למטה" tabindex="-1">▼</button></span></li>`;
        }
        const cards = () => [...ul.children];
        const readOrder = () => cards().map(c => c.dataset.s);
        const clearMarks = () => cards().forEach(c => { c.classList.remove('right', 'wrong'); c.querySelector('.ord-mark').textContent = ''; });
        const refreshPos = () => cards().forEach((c, k) => {
          c.querySelector('.ord-up').disabled = finished || k === 0;
          c.querySelector('.ord-dn').disabled = finished || k === n - 1;
          c.setAttribute('aria-label', `${c.dataset.s}, מקום ${k + 1} מתוך ${n}`);
        });
        refreshPos();

        function moveCard(card, to, keepFocus) {
          const cs = cards(), from = cs.indexOf(card);
          to = Math.max(0, Math.min(n - 1, to));
          if (from < 0 || from === to) return;
          ul.insertBefore(card, to > from ? cs[to].nextSibling : cs[to]);
          order = readOrder(); clearMarks(); msg.textContent = ''; refreshPos();
          if (keepFocus) card.focus({ preventScroll: false });
        }

        function showResult() {
          const res = check(readOrder(), correct);
          cards().forEach((c, k) => { c.classList.toggle('right', res[k]); c.classList.toggle('wrong', !res[k]);
            c.querySelector('.ord-mark').textContent = res[k] ? '✓' : '✗'; });
          return res;
        }
        function record(ok) {
          if (recorded) return; recorded = true;
          ctx.record(it, ok); results.push({ item: it, ok });
        }
        function finish(auto) {
          finished = true; cards().forEach(c => { c.classList.add('locked'); c.removeAttribute('tabindex'); });
          refreshPos(); btnShow.remove();
          btnCheck.textContent = i === items.length - 1 ? 'סיום' : 'הבא';
          btnCheck.classList.add('next'); btnCheck.focus({ preventScroll: true });
          ctx.setProgress(i + 1, items.length);
        }
        btnCheck.addEventListener('click', () => {
          if (finished) { i++; return round(); }
          const res = showResult(), all = res.every(Boolean);
          if (!checked) { checked = true; record(all); }
          if (all) { msg.className = 'ord-msg good'; msg.textContent = 'נכון! כל השלבים במקום.'; finish(); }
          else {
            const bad = res.filter(x => !x).length;
            msg.className = 'ord-msg bad';
            msg.textContent = `${bad} ${bad === 1 ? 'שלב לא במקום' : 'שלבים לא במקומם'}. תקני ובדקי שוב.`;
          }
        });
        btnShow.addEventListener('click', () => {
          record(false);
          correct.forEach(s => ul.appendChild(cards().find(c => c.dataset.s === s)));
          order = readOrder(); showResult(); msg.className = 'ord-msg';
          msg.textContent = 'זה הסדר הנכון.'; finish();
        });

        /* buttons + keyboard */
        ul.addEventListener('click', e => {
          const b = e.target.closest('.ord-b'); if (!b || finished) return;
          const c = b.closest('.ord-step'), k = cards().indexOf(c);
          moveCard(c, b.classList.contains('ord-up') ? k - 1 : k + 1, false);
          const nb = c.querySelector(b.classList.contains('ord-up') ? '.ord-up' : '.ord-dn');
          (nb && !nb.disabled ? nb : c.querySelector('.ord-b:not(:disabled)') || c).focus({ preventScroll: true });
        });
        ul.addEventListener('keydown', e => {
          const c = e.target.closest('.ord-step');
          if (!c || e.target !== c || finished) return;
          const k = cards().indexOf(c);
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault(); moveCard(c, k + (e.key === 'ArrowUp' ? -1 : 1), true);
          } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); moveCard(c, e.key === 'Home' ? 0 : n - 1, true); }
        });

        /* pointer drag from the handle (mouse + touch). Listeners live on document: moving the
           card in the DOM can release pointer capture, document listeners keep working. */
        ul.addEventListener('pointerdown', e => {
          const g = e.target.closest('.ord-grip'); if (!g || finished || e.button > 0 || drag) return;
          const card = g.closest('.ord-step'), r = card.getBoundingClientRect();
          e.preventDefault();
          const ghost = card.cloneNode(true);
          ghost.classList.add('drag-ghost', 'ord-ghost'); ghost.removeAttribute('tabindex'); ghost.style.width = r.width + 'px';
          document.body.appendChild(ghost);
          drag = { card, ghost, id: e.pointerId, ox: e.clientX - r.left, oy: e.clientY - r.top, py: e.clientY, raf: 0 };
          card.classList.add('lifted'); document.body.classList.add('ord-dragging');
          place(e.clientX, e.clientY);
          document.addEventListener('pointermove', onMove); document.addEventListener('pointerup', onUp);
          document.addEventListener('pointercancel', onCancel);
          drag.raf = requestAnimationFrame(autoScroll);
        });
        function place(x, y) {
          drag.py = y; drag.px = x;
          drag.ghost.style.transform = `translate(${x - drag.ox}px, ${y - drag.oy}px) rotate(-1.5deg)`;
          const others = cards().filter(c => c !== drag.card);
          let before = null;
          for (const c of others) { const b = c.getBoundingClientRect(); if (y < b.top + b.height / 2) { before = c; break; } }
          if (before !== drag.card.nextElementSibling && !(before === null && !drag.card.nextElementSibling)) {
            ul.insertBefore(drag.card, before);
          }
        }
        function autoScroll() {
          if (!drag) return;
          const y = drag.py, edge = 90, top = (document.querySelector('.playbar') || { getBoundingClientRect: () => ({ bottom: 0 }) }).getBoundingClientRect().bottom;
          const bottom = Math.min(innerHeight, bar.getBoundingClientRect().top);
          if (y < top + edge) scrollBy(0, -Math.ceil((top + edge - y) / 5));
          else if (y > bottom - edge) scrollBy(0, Math.ceil((y - bottom + edge) / 5));
          place(drag.px, drag.py);   // the list moved under a still pointer
          drag.raf = requestAnimationFrame(autoScroll);
        }
        function onMove(e) { if (drag && e.pointerId === drag.id) { e.preventDefault(); place(e.clientX, e.clientY); } }
        function endDrag(commit) {
          if (!drag) return;
          const d = drag; drag = null;
          cancelAnimationFrame(d.raf); d.ghost.remove(); d.card.classList.remove('lifted');
          document.body.classList.remove('ord-dragging');
          document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerup', onUp);
          document.removeEventListener('pointercancel', onCancel);
          if (commit) { order = readOrder(); clearMarks(); msg.textContent = ''; refreshPos(); }
          else { order.forEach(s => ul.appendChild(cards().find(c => c.dataset.s === s))); }
        }
        function onUp(e) { if (drag && e.pointerId === drag.id) endDrag(true); }
        function onCancel(e) { if (drag && e.pointerId === drag.id) endDrag(false); }
        cur.cleanup = () => endDrag(false);
        window.scrollTo(0, 0);
      }
      round();
      return { stop() { clearTimeout(focusTimer); if (cur && cur.cleanup) cur.cleanup(); document.querySelectorAll('.ord-ghost').forEach(g => g.remove()); document.body.classList.remove('ord-dragging'); } };
    }
  });
})();
