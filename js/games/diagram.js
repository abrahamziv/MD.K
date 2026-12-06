/* Diagram decks: renderer (nodes + arrows -> SVG), deck type "diagram" and the label game "dlabel".
   Format: docs/FORMATS.md. Pure geometry/logic lives in MDK.diagramLogic (unit-tested, no DOM needed). */
(function () {
  const CW = 150, CH = 70;                       // one grid cell in px
  const FS = 14, LH = 1.2, EFS = 12;             // node font size / line height / edge label font size
  const MAXW = { box: 112, oval: 90, plain: 112 };

  /* ---------- text measuring and wrapping (estimate, no DOM) ---------- */
  const NARROW = 'iljtf.,:;\'|!I1 ()-/', WIDE = 'mwMW@%';
  const charW = c => NARROW.includes(c) ? .34 : WIDE.includes(c) ? .94 : /[A-Z]/.test(c) ? .72 : /[0-9]/.test(c) ? .6 : .59;
  const strW = (s, fs) => { let w = 0; for (const c of s) w += charW(c); return w * fs; };

  /* "Ca^2+^ H_2_O" -> words, each a list of runs {t, m}: m = 0 normal, 1 superscript, -1 subscript */
  function words(text) {
    return String(text).split(/\s+/).filter(Boolean).map(w => {
      const runs = [], re = /\^(.+?)\^|_(.+?)_|([^^_]+|[\^_])/g; let m;
      while ((m = re.exec(w))) runs.push(m[1] ? { t: m[1], m: 1 } : m[2] ? { t: m[2], m: -1 } : { t: m[3], m: 0 });
      return runs;
    });
  }
  const runW = (r, fs) => strW(r.t, r.m ? fs * .72 : fs);
  const wordW = (w, fs) => w.reduce((s, r) => s + runW(r, fs), 0);

  /* wrap text to lines no wider than maxW; shrinks the font when a single word is too wide */
  function wrap(text, maxW, fs0 = FS, minFs = 10) {
    const ws = words(text);
    let fs = fs0;
    const longest = Math.max(0, ...ws.map(w => wordW(w, 1)));
    if (longest * fs > maxW) fs = Math.max(minFs, Math.floor(maxW / longest * 10) / 10);
    const lines = []; let cur = [], curW = 0;
    const sp = strW(' ', fs);
    for (const w of ws) {
      const ww = wordW(w, fs);
      if (cur.length && curW + sp + ww > maxW) { lines.push(cur); cur = []; curW = 0; }
      curW += (cur.length ? sp : 0) + ww; cur.push(w);
    }
    if (cur.length) lines.push(cur);
    const widths = lines.map(l => l.reduce((s, w) => s + wordW(w, fs), 0) + sp * (l.length - 1));
    return { lines, fs, width: Math.max(0, ...widths), height: lines.length * fs * LH, plain: lines.map(l => l.map(w => w.map(r => r.t).join('')).join(' ')) };
  }

  /* ---------- geometry ---------- */
  function nodeGeom(node) {
    const kind = node.kind === 'oval' || node.kind === 'plain' ? node.kind : 'box';
    const w = wrap(node.text, MAXW[kind]);
    let hw, hh;
    if (kind === 'oval') { hw = 64; hh = Math.max(24, w.height / 2 + 12); }
    else if (kind === 'plain') { hw = Math.max(w.width / 2 + 6, 20); hh = w.height / 2 + 5; }
    else { hw = 62; hh = Math.max(22, w.height / 2 + 9); }
    return { id: node.id, kind, cx: (node.x + .5) * CW, cy: (node.y + .5) * CH, hw, hh, w };
  }

  /* distance from a point inside the shape (px,py relative to the centre) along unit vector (ux,uy) to its border */
  function exitT(g, px, py, ux, uy) {
    if (g.kind === 'oval') {
      const a2 = g.hw * g.hw, b2 = g.hh * g.hh;
      const A = ux * ux / a2 + uy * uy / b2, B = px * ux / a2 + py * uy / b2, C = px * px / a2 + py * py / b2 - 1;
      return (-B + Math.sqrt(Math.max(0, B * B - A * C))) / A;
    }
    const tx = ux > 1e-9 ? (g.hw - px) / ux : ux < -1e-9 ? (-g.hw - px) / ux : Infinity;
    const ty = uy > 1e-9 ? (g.hh - py) / uy : uy < -1e-9 ? (-g.hh - py) / uy : Infinity;
    return Math.min(tx, ty);
  }

  /* straight arrow between two node geometries, starting/ending on the borders (gap = air before the border).
     off shifts the line sideways (used when two arrows run between the same pair of nodes). */
  function edgeSegment(g1, g2, off = 0, gap = 2) {
    const dx = g2.cx - g1.cx, dy = g2.cy - g1.cy, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const ox = nx * off, oy = ny * off;
    const t1 = exitT(g1, ox, oy, ux, uy), t2 = exitT(g2, ox, oy, -ux, -uy);
    return { x1: g1.cx + ox + ux * (t1 + gap), y1: g1.cy + oy + uy * (t1 + gap), x2: g2.cx + ox - ux * (t2 + gap), y2: g2.cy + oy - uy * (t2 + gap) };
  }

  /* which nodes to hide this round: up to k random ones among item.blanks (all nodes when there are none) */
  function pickHidden(item, k = 5, rnd = Math.random) {
    const ids = new Set(item.nodes.map(n => n.id));
    let pool = (item.blanks || []).filter(b => ids.has(b));
    pool = [...new Set(pool.length ? pool : item.nodes.map(n => n.id))];
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return pool.slice(0, Math.min(k, pool.length));
  }

  /* ---------- SVG ---------- */
  const f1 = n => Math.round(n * 10) / 10;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* <text> with tspans, centred on (cx,cy); handles ^sup^ and _sub_ runs through dy shifts */
  function textEl(w, cx, cy, cls) {
    const lh = w.fs * LH, y0 = cy - (w.lines.length - 1) * lh / 2 + w.fs * .35, sp = w.fs * .72;
    let off = 0, out = '';
    w.lines.forEach((line, li) => {
      let first = true;
      line.forEach((word, wi) => word.forEach((r, ri) => {
        const o = r.m > 0 ? -w.fs * .38 : r.m < 0 ? w.fs * .2 : 0;
        const dy = (first && li ? lh : 0) + o - off; off = o;
        const t = r.t + (ri === word.length - 1 && wi < line.length - 1 ? ' ' : '');
        out += `<tspan${first ? ` x="${f1(cx)}"` : ''}${dy ? ` dy="${f1(dy)}"` : ''}${r.m ? ` font-size="${f1(sp)}"` : ''}>${esc(t)}</tspan>`;
        first = false;
      }));
    });
    return `<text class="${cls}" x="${f1(cx)}" y="${f1(y0)}" font-size="${w.fs}" text-anchor="middle">${out}</text>`;
  }

  let uid = 0;
  /* opts: hide = [node ids shown as empty dashed holes]; onlyHoles = draw just the holes (no other nodes/edges) */
  function renderDiagram(item, opts) {
    opts = opts || {};
    const hide = new Set(opts.hide || []), W = item.w * CW, H = item.h * CH, id = 'dga' + (++uid);
    const G = {}; item.nodes.forEach(n => { G[n.id] = nodeGeom(n); });
    let defs = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path class="dg-head" d="M0 0L10 5L0 10z"/></marker></defs>`;
    let edges = '', labels = '';
    if (!opts.onlyHoles) {
      const has = new Set(item.edges.map(e => e[0] + '>' + e[1]));
      const segs = [];
      for (const e of item.edges) {
        const a = G[e[0]], b = G[e[1]]; if (!a || !b || a === b) { segs.push(null); continue; }
        segs.push(edgeSegment(a, b, has.has(e[1] + '>' + e[0]) ? 7 : 0));
      }
      const hits = (r, k) => segs.some((q, m) => { if (!q || m === k) return false;
        for (let t = 0; t <= 24; t++) { const x = q.x1 + (q.x2 - q.x1) * t / 24, y = q.y1 + (q.y2 - q.y1) * t / 24;
          if (x > r.x - 2 && x < r.x + r.w + 2 && y > r.y - 2 && y < r.y + r.h + 2) return true; } return false; });
      item.edges.forEach((e, k) => {
        const a = G[e[0]], b = G[e[1]], s = segs[k]; if (!s) return;
        edges += `<line class="dg-edge" x1="${f1(s.x1)}" y1="${f1(s.y1)}" x2="${f1(s.x2)}" y2="${f1(s.y2)}" marker-end="url(#${id})"/>`;
        if (e[2]) {
          const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1), horiz = Math.abs(s.x2 - s.x1) >= Math.abs(s.y2 - s.y1);
          const one = wrap(e[2], 170, EFS, 10), short = len < one.width + 30;
          const w = short ? one : wrap(e[2], Math.max(60, Math.min(150, len - 18)), EFS, 10);
          let mx = (s.x1 + s.x2) / 2, my = (s.y1 + s.y2) / 2; const pw = w.width + 14, ph = w.height + 6;
          if (short) {                       // arrow too short for its label: put the label beside it, clear of the nodes and other arrows
            const cand = horiz
              ? [[mx, Math.min(a.cy - a.hh, b.cy - b.hh) - ph / 2 - 3], [mx, Math.max(a.cy + a.hh, b.cy + b.hh) + ph / 2 + 3]]
              : [[Math.max(a.cx + a.hw, b.cx + b.hw) + pw / 2 + 4, my], [Math.min(a.cx - a.hw, b.cx - b.hw) - pw / 2 - 4, my]];
            const box = c => ({ x: c[0] - pw / 2, y: c[1] - ph / 2, w: pw, h: ph }), inb = c => c[0] - pw / 2 >= 0 && c[0] + pw / 2 <= W && c[1] - ph / 2 >= -20;
            const ok = cand.find(c => inb(c) && !hits(box(c), k)) || cand.find(c => inb(c)) || cand[0];
            mx = ok[0]; my = ok[1];
          }
          labels += `<g class="dg-lbl"><rect x="${f1(mx - pw / 2)}" y="${f1(my - ph / 2)}" width="${f1(pw)}" height="${f1(ph)}" rx="${f1(Math.min(9, ph / 2))}"/>${textEl(w, mx, my, 'dg-lt')}</g>`;
        }
      });
    }
    let nodes = '';
    for (const n of item.nodes) {
      const g = G[n.id], hole = hide.has(n.id);
      if (opts.onlyHoles && !hole) continue;
      const x = g.cx - g.hw, y = g.cy - g.hh, bw = g.hw * 2, bh = g.hh * 2;
      const shape = g.kind === 'oval' ? `<ellipse class="dg-shape" cx="${f1(g.cx)}" cy="${f1(g.cy)}" rx="${f1(g.hw)}" ry="${f1(g.hh)}"/>`
        : g.kind === 'plain' ? '' : `<rect class="dg-shape" x="${f1(x)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(bh)}" rx="10"/>`;
      const holeR = hole ? `<rect class="dg-hole-r" data-node="${esc(n.id)}" x="${f1(Math.min(x, g.cx - 45))}" y="${f1(Math.min(y, g.cy - 18))}" width="${f1(Math.max(bw, 90))}" height="${f1(Math.max(bh, 36))}" rx="${g.kind === 'oval' ? f1(Math.max(bh, 36) / 2) : 10}" tabindex="0" role="button" aria-label="חור להשלמה"/>` : '';
      nodes += `<g class="dg-n dg-${g.kind}${hole ? ' dg-hole' : ''}" data-id="${esc(n.id)}">${holeR}${shape}${textEl(g.w, g.cx, g.cy, 'dg-t')}</g>`;
    }
    const nat = W;
    return `<svg direction="ltr" class="dg-svg" viewBox="0 0 ${W} ${H}" style="max-width:${nat}px;min-width:${Math.round(Math.min(nat, Math.max(560, nat * .75)))}px" role="img" aria-label="${esc(item.title || 'תרשים')}" font-family="inherit">${defs}<g>${edges}</g><g>${nodes}</g><g>${labels}</g></svg>`;
  }

  MDK.diagramLogic = { wrap, textWidth: strW, nodeGeom, exitT, edgeSegment, pickHidden };
  MDK.renderDiagram = renderDiagram;

  /* ---------- deck type ---------- */
  const full = it => `<div class="dg-wrap" dir="ltr">${renderDiagram(it)}</div>`;
  MDK.registerType({
    id: 'diagram', min: 1,
    card: it => `<div class="dg-card"><div class="fname" dir="ltr" lang="en">${MDK.fmt(it.title)}</div>${full(it)}</div>`,
    browse: (d, stat) => d.items.map(it => `<section class="dg-sec"><h3 class="dg-h" dir="ltr" lang="en">${MDK.fmt(it.title)} <small class="muted" dir="rtl">${stat ? stat(it) : ''}</small></h3>${full(it)}</section>`).join('')
  });

  /* ---------- game ---------- */
  MDK.registerGame({
    id: 'dlabel', types: ['diagram'],
    title: 'השלמת תרשים',
    desc: 'גררי את התוויות החסרות למקומן בתרשים',
    start(stage, ctx) {
      const { deck } = ctx, fmt = MDK.fmt, sh = MDK.shuffle;
      const all = MDK.pick(deck.id, ctx.items, ctx.n || ctx.items.length), results = [];
      let r = 0, sel = null, timer = null, drag = null, offs = [];
      const cleanup = () => { offs.forEach(f => f()); offs = []; if (drag) { cancelAnimationFrame(drag.raf); if (drag.ghost) drag.ghost.remove(); drag = null; } };
      const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };

      function round() {
        cleanup();
        if (r >= all.length) return ctx.onDone(results);
        ctx.setProgress(r, all.length);
        const it = all[r], hidden = pickHidden(it, 5), node = id => it.nodes.find(n => n.id === id);
        let wrong = false, left = hidden.length; sel = null;
        const chips = sh(hidden).map(id => `<button class="chip dchip" dir="ltr" lang="en" data-id="${MDK.esc(id)}">${fmt(node(id).text)}</button>`).join('');
        stage.innerHTML = `<div class="dgame fade"><p class="ask">גררי כל תווית לחור שלה בתרשים (או הקישי על תווית ואז על החור)</p>
          <div class="dg-title" dir="ltr" lang="en">${MDK.fmt(it.title)}</div>
          <div class="dg-wrap" dir="ltr">${renderDiagram(it, { hide: hidden })}</div>
          <div class="tray dg-tray">${chips}</div></div>`;
        const root = stage.firstElementChild, wrapEl = root.querySelector('.dg-wrap'), tray = root.querySelector('.tray');
        const holes = [...root.querySelectorAll('.dg-hole-r')], chipEls = [...root.querySelectorAll('.dchip')];
        const open = () => holes.filter(h => !h.parentNode.classList.contains('dg-ok'));
        const select = c => { sel = sel === c ? null : c; chipEls.forEach(x => x.classList.toggle('sel', x === sel)); root.classList.toggle('armed', !!sel); };
        const hover = h => holes.forEach(x => x.classList.toggle('over', x === h));
        /* the open hole under a screen point (a little forgiving; the nearest one wins) */
        const under = (x, y) => {
          const wb = wrapEl.getBoundingClientRect(); let best = null, bd = 1e9;
          if (x < wb.left || x > wb.right || y < wb.top || y > wb.bottom) return null;
          for (const h of open()) {
            const b = h.getBoundingClientRect(), m = 10;
            if (x < b.left - m || x > b.right + m || y < b.top - m || y > b.bottom + m) continue;
            const d = Math.hypot(x - (b.left + b.right) / 2, y - (b.top + b.bottom) / 2);
            if (d < bd) { bd = d; best = h; }
          }
          return best;
        };

        function place(chip, h) {
          select(null);
          if (chip.dataset.id === h.dataset.node) {
            const g = h.parentNode; g.classList.remove('dg-hole'); g.classList.add('dg-ok'); h.removeAttribute('tabindex');
            chip.classList.add('used'); chip.disabled = true;
            if (!--left) {
              ctx.record(it, !wrong); results.push({ item: it, ok: !wrong }); ctx.setProgress(r + 1, all.length);
              root.classList.add('complete'); r++; timer = setTimeout(round, 1100);
            }
          } else { wrong = true; h.classList.remove('shake'); void h.getBoundingClientRect(); h.classList.add('shake'); chip.classList.add('nope'); setTimeout(() => chip.classList.remove('nope'), 400); }
        }

        /* tap a label, then tap a hole */
        holes.forEach(h => {
          const go = () => { if (sel && !h.parentNode.classList.contains('dg-ok')) place(sel, h); };
          on(h, 'click', go);
          on(h, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
        });

        /* drag a label onto a hole (mouse + touch); the page / diagram scrolls when held near an edge */
        const autoScroll = () => {
          if (!drag || !drag.ghost) return;
          const y = drag.py, x = drag.px, edge = 90, bottom = Math.min(innerHeight, tray.getBoundingClientRect().top);
          if (y < edge) scrollBy(0, -Math.ceil((edge - y) / 6));
          else if (y < bottom && y > bottom - edge) scrollBy(0, Math.ceil((y - bottom + edge) / 6));
          const wb = wrapEl.getBoundingClientRect();
          if (wrapEl.scrollWidth > wrapEl.clientWidth && y > wb.top - 20 && y < wb.bottom + 20) {
            if (x < wb.left + 50) wrapEl.scrollLeft -= Math.ceil((wb.left + 50 - x) / 4);
            else if (x > wb.right - 50) wrapEl.scrollLeft += Math.ceil((x - wb.right + 50) / 4);
          }
          drag.raf = requestAnimationFrame(autoScroll);
        };
        chipEls.forEach(chip => {
          on(chip, 'pointerdown', e => {
            if (chip.disabled || e.button > 0) return;
            if (drag) { cancelAnimationFrame(drag.raf); if (drag.ghost) drag.ghost.remove(); drag.chip.classList.remove('lifted'); }
            drag = { chip, x0: e.clientX, y0: e.clientY, ghost: null };
            try { chip.setPointerCapture(e.pointerId); } catch (_) {}
          });
          on(chip, 'pointermove', e => {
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
              drag.px = e.clientX; drag.py = e.clientY; if (!drag.raf) autoScroll();
            }
          });
          const end = (e, cancel) => {
            if (!drag || drag.chip !== chip) return;
            const d = drag; drag = null; hover(null); cancelAnimationFrame(d.raf);
            if (d.ghost) {
              d.ghost.remove(); chip.classList.remove('lifted');
              const h = !cancel && under(e.clientX, e.clientY);
              if (h) place(chip, h);
            } else if (!cancel && !chip.disabled) select(chip);
          };
          on(chip, 'pointerup', e => end(e, false));
          on(chip, 'pointercancel', e => end(e, true));
          on(chip, 'keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !chip.disabled) { e.preventDefault(); select(chip); } });
        });
      }
      const pickHidden = MDK.diagramLogic.pickHidden;
      round();
      return { stop() { clearTimeout(timer); cleanup(); document.querySelectorAll('.drag-ghost').forEach(g => g.remove()); } };
    }
  });
})();
