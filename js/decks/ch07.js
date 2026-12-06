/* Biochemistry, Lehninger chapter 7 (Carbohydrates and Glycobiology): decks. See docs/FORMATS.md.
   Fischer projections use the atom/bond renderer; Haworth rings are own SVG drawings built by the helpers below. */
(function () {
  const SRC = 'Lehninger 8th ed., ch. 7';

  /* ---------- Fischer projections (Fig. 7-1, 7-2, 7-3, 7-4) ---------- */
  // top: 'CHO' (aldose) | 'KET' (ketose, C-1 is CH2OH); rows: 'R'/'L' = OH side per chiral carbon, 'H2' = CH2 (deoxy); bottom CH2OH
  function fischer(top, rows) {
    const a = [], b = [];
    const add = (x, y, l) => { a.push([x, y, l]); return a.length - 1; };
    let prev, y = 0, h = [];
    if (top === 'CHO') { prev = add(0, 0, 'CHO'); h = [prev]; y = 1; }
    else { prev = add(0, 0, 'CH₂OH'); y = 1; const c = add(0, 1, 'C'); const o = add(1, 1, 'O'); b.push([prev, c], [c, o, 2]); h = [c, o]; prev = c; y = 2; }
    if (top === 'CHO') { /* chain starts below CHO */ }
    for (const r of rows) {
      const c = add(0, y, 'C'); b.push([prev, c]);
      if (r === 'H2') { b.push([c, add(-1, y, 'H')], [c, add(1, y, 'H')]); }
      else { const left = r === 'R' ? 'H' : 'HO', right = r === 'R' ? 'OH' : 'H'; b.push([c, add(-1, y, left)], [c, add(1, y, right)]); }
      prev = c; y++;
    }
    const e = add(0, y, 'CH₂OH'); b.push([prev, e]);
    return { a, b, h };
  }
  const DHA = '<line x1="85" y1="42" x2="85" y2="82"/><line x1="85" y1="110" x2="85" y2="150"/><line x1="98" y1="94" x2="128" y2="94"/><line x1="98" y1="100" x2="128" y2="100"/>' +
    ['<text x="85" y="26">CH₂OH</text>', '<text x="85" y="96">C</text>', '<text x="142" y="97">O</text>', '<text x="85" y="166">CH₂OH</text>'].map(t => t.replace('<text', '<text fill="currentColor" stroke="none" font-size="17" text-anchor="middle" dominant-baseline="central"')).join('');
  const F = (id, name, cat, confuse, top, rows) => ({ id, name, cat, confuse, s: fischer(top, rows) });

  MDK.registerDeck({
    id: 'ch07-fischer', subject: 'biochem', chapter: 7, type: 'structure',
    title: 'מונוסכרידים: היטל פישר', subtitle: 'אלדוזות וקטוזות בצורה פתוחה',
    source: SRC + ', Figs 7-1, 7-2, 7-3, 7-4', pages: '917, 919, 922-923', draft: true,
    cats: { ALDO: 'אלדוזות', KETO: 'קטוזות' },
    items: [
      F('d-glyceraldehyde', 'D-Glyceraldehyde', 'ALDO', ['l-glyceraldehyde', 'dha'], 'CHO', ['R']),
      F('l-glyceraldehyde', 'L-Glyceraldehyde', 'ALDO', ['d-glyceraldehyde', 'dha'], 'CHO', ['L']),
      { id: 'dha', name: 'Dihydroxyacetone', cat: 'KETO', confuse: ['d-glyceraldehyde', 'd-ribulose'], img: { w: 170, h: 190, body: DHA } },
      F('d-ribose', 'D-Ribose', 'ALDO', ['deoxyribose', 'd-ribulose', 'd-glucose'], 'CHO', ['R', 'R', 'R']),
      F('deoxyribose', '2-Deoxy-D-ribose', 'ALDO', ['d-ribose'], 'CHO', ['H2', 'R', 'R']),
      F('d-ribulose', 'D-Ribulose', 'KETO', ['d-ribose', 'dha'], 'KET', ['R', 'R']),
      F('d-glucose', 'D-Glucose', 'ALDO', ['d-mannose', 'd-galactose', 'd-fructose'], 'CHO', ['R', 'L', 'R', 'R']),
      F('d-mannose', 'D-Mannose', 'ALDO', ['d-glucose', 'd-galactose'], 'CHO', ['L', 'L', 'R', 'R']),
      F('d-galactose', 'D-Galactose', 'ALDO', ['d-glucose', 'd-mannose'], 'CHO', ['R', 'L', 'L', 'R']),
      F('d-fructose', 'D-Fructose', 'KETO', ['d-glucose', 'd-ribulose'], 'KET', ['L', 'R', 'R'])
    ]
  });

  /* ---------- Haworth perspective rings (Figs 7-7, 7-10, 7-11) ---------- */
  const sub = s => s.replace(/_(\d)_/g, '<tspan font-size="10" dy="4">$1</tspan><tspan dy="-4"></tspan>');
  const T = (x, y, s) => `<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="15" text-anchor="middle" dominant-baseline="central">${sub(s)}</text>`;
  const L = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${w ? ` stroke-width="${w}"` : ''}/>`;
  const edge = (P, p, q, w) => { let [x1, y1] = P[p], [x2, y2] = P[q]; const d = Math.hypot(x2 - x1, y2 - y1), t = 10 / d;
    if (p === 'O') { x1 += (x2 - x1) * t; y1 += (y2 - y1) * t; } if (q === 'O') { x2 -= (x2 - x1) * t * 1; y2 -= (y2 - y1) * t * 1; }
    return L(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), w); };
  // pyranose: ring atoms C1..C5,O (local coords); D-series substituents by Fischer side
  const PYR = { C1: [200, 109], C2: [172, 164], C3: [85, 164], C4: [45, 109], C5: [85, 54], O: [155, 54] };
  const OHDIR = { glc: ['d', 'u', 'd'], man: ['u', 'u', 'd'], gal: ['d', 'u', 'u'] }; // C2,C3,C4: OH down/up
  // ring drawing. opts: sugar, c1: {up,dn}, c4: {up,dn} overrides, c2: label override, flip, dx
  function pyranose(o) {
    const P = {}, W = 240, fx = x => o.flip ? W - x : x;
    for (const k in PYR) P[k] = [fx(PYR[k][0]), PYR[k][1]];
    const dirs = OHDIR[o.sugar];
    const S = { C1: o.c1, C2: dirs[0] === 'd' ? { up: 'H', dn: o.c2 || 'OH' } : { up: o.c2 || 'OH', dn: 'H' },
      C3: dirs[1] === 'd' ? { up: 'H', dn: 'OH' } : { up: 'OH', dn: 'H' },
      C4: dirs[2] === 'd' ? { up: 'H', dn: 'OH' } : { up: 'OH', dn: 'H' }, C5: { up: 'CH_2_OH', dn: 'H' } };
    if (o.c4) S.C4 = o.c4;
    let g = '';
    const ring = [['C5', 'O', 1.4], ['O', 'C1', 2], ['C1', 'C2', 2.4], ['C2', 'C3', 5], ['C3', 'C4', 2.4], ['C4', 'C5', 2]];
    for (const [p, q, w] of ring) g += edge(P, p, q, w);
    g += T(P.O[0], P.O[1], 'O');
    for (const k of ['C1', 'C2', 'C3', 'C4', 'C5']) {
      let { up, dn } = S[k]; if (o.flip) { const t = up; up = dn; dn = t; }
      const [x, y] = P[k];
      const lab = l => (l === 'OH' && x < 60) ? 'HO' : (l === 'NHCOCH_3_' ? l : l);
      if (up && !(o.wavy && k === 'C1')) g += L(x, y, x, y - 24) + T(x, y - 36, lab(up));
      if (dn && !(o.wavy && k === 'C1')) { const ox = (o.flip && k === 'C5') ? -14 : 0; g += L(x, y, x + ox * 0.6, y + 24) + T(x + ox, y + 36, lab(dn)); }
    }
    if (o.wavy) { const [x, y] = P.C1; const z = (s) => { let d = `M${x},${y}`; for (let i = 1; i <= 4; i++) d += ` L${x + (i % 2 ? 4 : -4)},${y + s * i * 6}`; return `<path d="${d}"/>`; }; g += z(-1) + z(1) + T(x, y - 36, 'OH') + T(x, y + 36, 'H'); }
    return { g, P, W };
  }
  // furanose (fructose): O top, C2 right, C3/C4 front, C5 left
  const FUR = { C2: [175, 92], C3: [150, 150], C4: [80, 150], C5: [55, 92], O: [115, 52] };
  function furanose(o) {
    const P = {}, W = 235, fx = x => o.flip ? W - x : x;
    for (const k in FUR) P[k] = [fx(FUR[k][0]), FUR[k][1]];
    const S = { C2: o.c2, C3: { up: 'OH', dn: 'H' }, C4: { up: 'H', dn: 'OH' }, C5: { up: 'HOCH_2_', dn: 'H' } };
    let g = '';
    for (const [p, q, w] of [['C5', 'O', 2], ['O', 'C2', 2], ['C2', 'C3', 2.4], ['C3', 'C4', 5], ['C4', 'C5', 2.4]]) g += edge(P, p, q, w);
    g += T(P.O[0], P.O[1], 'O');
    for (const k of ['C2', 'C3', 'C4', 'C5']) {
      let { up, dn } = S[k]; if (o.flip) { const t = up; up = dn; dn = t; }
      const [x, y] = P[k];
      const lab = l => (l === 'OH' && x < 70) ? 'HO' : l;
      const off = (k === 'C2' || k === 'C5') ? (x < 115 ? -16 : 16) : 0;
      if (up) g += L(x, y, x + off * 0.6, y - 24) + T(x + off, y - 36, lab(up));
      if (dn) g += L(x, y, x + off * 0.6, y + 24) + T(x + off, y + 36, lab(dn));
    }
    return { g, P, W };
  }
  const wrap = (w, h, body) => ({ w, h, body });
  const single = r => wrap(r.W, 215, r.g);
  const NONE = null;
  const pyrA = (sugar, anom) => pyranose({ sugar, c1: anom === 'a' ? { up: 'H', dn: 'OH' } : { up: 'OH', dn: 'H' } });
  // disaccharide: left ring (anomeric C1 bridge) + right ring; bridge oxygen between
  function di(left, right, anomLabel, anomSide, rightAnomLabel) {
    const DX = 250, shift = r => `<g transform="translate(${DX},0)">${r.g}</g>`;
    const [x1, y1] = left.P.C1, ra = right.P[right.bridge || 'C4'];
    const x2 = DX + ra[0], y2 = ra[1], ox = (x1 + x2) / 2, oy = y1 + 26;
    let g = left.g + shift(right);
    g += `<path d="M${x1},${y1} Q${x1 + 5},${oy} ${ox - 14},${oy}" fill="none"/><path d="M${ox + 14},${oy} Q${x2 - 5},${oy} ${x2},${y2}" fill="none"/>` + T(ox, oy, 'O');
    g += `<text x="${x1 + 20}" y="${y1 + 10}" fill="currentColor" stroke="none" font-size="14" font-style="italic" text-anchor="middle">${anomLabel}</text>`;
    if (rightAnomLabel) g += `<text x="${x2 - 20}" y="${y1 + 10}" fill="currentColor" stroke="none" font-size="14" font-style="italic" text-anchor="middle">${rightAnomLabel}</text>`;
    return wrap(DX + Math.max(left.W, right.W), 215, g);
  }
  const glcAlphaBridge = () => pyranose({ sugar: 'glc', c1: { up: 'H', dn: NONE } });
  const glcBetaBridge = () => pyranose({ sugar: 'glc', c1: { up: NONE, dn: 'H' } });
  const galBetaBridge = () => pyranose({ sugar: 'gal', c1: { up: NONE, dn: 'H' } });
  const reducingGlc = (extra) => Object.assign(pyranose(Object.assign({ sugar: 'glc', c1: { up: 'OH', dn: 'H' }, c4: { up: 'H', dn: NONE } }, extra || {})), { bridge: 'C4' });
  const reducingGlcWavy = () => Object.assign(pyranose({ sugar: 'glc', wavy: true, c1: {}, c4: { up: 'H', dn: NONE } }), { bridge: 'C4' });

  const R = (id, name, cat, confuse, r) => ({ id, name, cat, confuse, img: single(r) });
  const maltose = di(glcAlphaBridge(), reducingGlcWavy(), 'α');
  const lactose = di(galBetaBridge(), reducingGlc(), 'β');
  const cellulose = di(glcBetaBridge(), reducingGlc(), 'β');
  const sucroseFru = Object.assign(furanose({ flip: true, c2: { up: NONE, dn: 'CH_2_OH' } }), { bridge: 'C2' });
  const sucrose = di(glcAlphaBridge(), sucroseFru, 'α', null, 'β');
  const trehaloseR = Object.assign(pyranose({ sugar: 'glc', flip: true, c1: { up: 'OH', dn: 'H' } }), { bridge: 'C1' });
  const trehalose = di(glcAlphaBridge(), Object.assign(pyranose({ sugar: 'glc', flip: true, c1: { up: 'H', dn: NONE } }), { bridge: 'C1' }), 'α', null, 'α');

  MDK.registerDeck({
    id: 'ch07-haworth', subject: 'biochem', chapter: 7, type: 'structure',
    title: 'צורות טבעתיות (הוורת)', subtitle: 'פירנוזות ופורנוזות',
    source: SRC + ', Fig. 7-7, Worked Examples 7-1, 7-2', pages: '928, 930-932', draft: true,
    cats: { PYR: 'פירנוזות (טבעת בת 6)', FUR: 'פורנוזות (טבעת בת 5)' },
    items: [
      R('a-glc', 'α-D-Glucopyranose', 'PYR', ['b-glc', 'a-man', 'a-gal'], pyrA('glc', 'a')),
      R('b-glc', 'β-D-Glucopyranose', 'PYR', ['a-glc', 'b-gal'], pyrA('glc', 'b')),
      R('a-man', 'α-D-Mannopyranose', 'PYR', ['a-glc', 'a-gal'], pyrA('man', 'a')),
      R('a-gal', 'α-D-Galactopyranose', 'PYR', ['a-glc', 'b-gal', 'a-man'], pyrA('gal', 'a')),
      R('b-gal', 'β-D-Galactopyranose', 'PYR', ['b-glc', 'a-gal'], pyrA('gal', 'b')),
      R('a-fru', 'α-D-Fructofuranose', 'FUR', ['b-fru', 'a-glc'], furanose({ c2: { up: 'CH_2_OH', dn: 'OH' } })),
      R('b-fru', 'β-D-Fructofuranose', 'FUR', ['a-fru', 'b-glc'], furanose({ c2: { up: 'OH', dn: 'CH_2_OH' } }))
    ]
  });

  MDK.registerDeck({
    id: 'ch07-disaccharides', subject: 'biochem', chapter: 7, type: 'structure',
    title: 'דיסוכרידים', subtitle: 'קשרים גליקוזידיים',
    source: SRC + ', Figs 7-10, 7-11, 7-14', pages: '944, 947-948, 956', draft: true,
    cats: { RED: 'ממחזרים', NON: 'לא ממחזרים' },
    items: [
      { id: 'maltose', name: 'Maltose  Glc(α1→4)Glc', cat: 'RED', confuse: ['cellulose', 'lactose'], img: maltose },
      { id: 'lactose', name: 'Lactose  Gal(β1→4)Glc', cat: 'RED', confuse: ['cellulose', 'maltose'], img: lactose },
      { id: 'cellulose', name: 'Cellulose unit  Glc(β1→4)Glc', cat: 'RED', confuse: ['maltose', 'lactose'], img: cellulose },
      { id: 'sucrose', name: 'Sucrose  Glc(α1↔2β)Fru', cat: 'NON', confuse: ['trehalose', 'maltose'], img: sucrose },
      { id: 'trehalose', name: 'Trehalose  Glc(α1↔1α)Glc', cat: 'NON', confuse: ['sucrose', 'maltose'], img: trehalose }
    ]
  });

  /* ---------- sort ---------- */
  MDK.registerDeck({
    id: 'ch07-aldose-ketose', subject: 'biochem', chapter: 7, type: 'sort',
    title: 'אלדוזות וקטוזות', subtitle: 'סוג הקבוצה הקרבונילית',
    source: SRC + ', Fig. 7-3', pages: '922', draft: true,
    groups: { aldose: 'Aldose', ketose: 'Ketose' },
    items: [
      ['Glyceraldehyde', 'aldose'], ['D-Erythrose', 'aldose'], ['D-Ribose', 'aldose'], ['D-Arabinose', 'aldose'], ['D-Xylose', 'aldose'],
      ['D-Glucose', 'aldose'], ['D-Mannose', 'aldose'], ['D-Galactose', 'aldose'],
      ['Dihydroxyacetone', 'ketose'], ['D-Erythrulose', 'ketose'], ['D-Ribulose', 'ketose'], ['D-Xylulose', 'ketose'], ['D-Fructose', 'ketose'], ['D-Sorbose', 'ketose']
    ].map(([text, group], i) => ({ id: 'x' + i, text, group }))
  });

  MDK.registerDeck({
    id: 'ch07-chain-length', subject: 'biochem', chapter: 7, type: 'sort',
    title: 'אורך שלד הפחמן', subtitle: 'טריוזות עד הקסוזות',
    source: SRC + ', Fig. 7-3', pages: '922', draft: true,
    groups: { triose: 'Triose (3 C)', tetrose: 'Tetrose (4 C)', pentose: 'Pentose (5 C)', hexose: 'Hexose (6 C)' },
    items: [
      ['Glyceraldehyde', 'triose'], ['Dihydroxyacetone', 'triose'],
      ['D-Erythrose', 'tetrose'], ['D-Threose', 'tetrose'], ['D-Erythrulose', 'tetrose'],
      ['D-Ribose', 'pentose'], ['D-Xylose', 'pentose'], ['D-Ribulose', 'pentose'], ['D-Xylulose', 'pentose'],
      ['D-Glucose', 'hexose'], ['D-Mannose', 'hexose'], ['D-Galactose', 'hexose'], ['D-Fructose', 'hexose'], ['D-Sorbose', 'hexose']
    ].map(([text, group], i) => ({ id: 'c' + i, text, group }))
  });

  MDK.registerDeck({
    id: 'ch07-reducing', subject: 'biochem', chapter: 7, type: 'sort',
    title: 'סוכרים ממחזרים', subtitle: 'ממחזר או לא ממחזר',
    source: SRC + ', §7.1 (Reducing Sugars; disaccharides)', pages: '936, 943-950', draft: true,
    groups: { red: 'Reducing sugar', non: 'Nonreducing sugar' },
    items: [
      ['D-Glucose', 'red'], ['D-Galactose', 'red'], ['D-Mannose', 'red'], ['D-Ribose', 'red'], ['Glyceraldehyde', 'red'],
      ['D-Fructose', 'red'], ['D-Ribulose', 'red'], ['Maltose', 'red'], ['Lactose', 'red'],
      ['Sucrose', 'non'], ['Trehalose', 'non']
    ].map(([text, group], i) => ({ id: 'r' + i, text, group }))
  });

  MDK.registerDeck({
    id: 'ch07-homo-hetero', subject: 'biochem', chapter: 7, type: 'sort',
    title: 'הומו- והטרופוליסכרידים', subtitle: 'סוג המונומרים',
    source: SRC + ', Table 7-2, §7.2', pages: '951, 965-967', draft: true,
    groups: { homo: 'Homopolysaccharide', hetero: 'Heteropolysaccharide' },
    items: [
      ['Amylose', 'homo'], ['Amylopectin', 'homo'], ['Glycogen', 'homo'], ['Cellulose', 'homo'], ['Chitin', 'homo'], ['Dextran', 'homo'],
      ['Peptidoglycan', 'hetero'], ['Hyaluronan', 'hetero'], ['Chondroitin sulfate', 'hetero'], ['Dermatan sulfate', 'hetero'], ['Keratan sulfate', 'hetero']
    ].map(([text, group], i) => ({ id: 'h' + i, text, group }))
  });

  /* ---------- tables ---------- */
  MDK.registerDeck({
    id: 'ch07-table-7-2', subject: 'biochem', chapter: 7, type: 'table',
    title: 'פוליסכרידים (טבלה 7-2)', subtitle: 'יחידה חוזרת, גודל ותפקיד',
    source: SRC + ', Table 7-2', pages: '965-967', draft: true,
    cols: [{ id: 'poly', label: 'Polymer' }, { id: 'unit', label: 'Repeating unit' }, { id: 'size', label: 'Size (monosaccharide units)' }, { id: 'role', label: 'Roles/significance' }],
    items: [
      { id: 'amylose', cells: { poly: 'Amylose', unit: '(α1→4)Glc, linear', size: '50–5,000', role: 'Energy storage: in plants' } },
      { id: 'amylopectin', cells: { poly: 'Amylopectin', unit: '(α1→4)Glc, with (α1→6)Glc branches every 24–30 residues', size: 'Up to 10^6^', role: 'Energy storage: in plants' } },
      { id: 'glycogen', cells: { poly: 'Glycogen', unit: '(α1→4)Glc, with (α1→6)Glc branches every 8–12 residues', size: 'Up to 50,000', role: 'Energy storage: in bacteria and animal cells' } },
      { id: 'cellulose', cells: { poly: 'Cellulose', unit: '(β1→4)Glc', size: 'Up to 15,000', role: 'Structural: in plants, gives rigidity and strength to cell walls' } },
      { id: 'chitin', cells: { poly: 'Chitin', unit: '(β1→4)GlcNAc', size: 'Very large', role: 'Structural: in insects, spiders, crustaceans, gives rigidity and strength to exoskeletons' } },
      { id: 'dextran', cells: { poly: 'Dextran', unit: '(α1→6)Glc, with (α1→3) branches', size: 'Wide range', role: 'Structural: in bacteria, extracellular adhesive' } },
      { id: 'peptidoglycan', cells: { poly: 'Peptidoglycan', unit: 'Mur2Ac(β1→4)GlcNAc', size: 'Very large', role: 'Structural: in bacteria, gives rigidity and strength to cell envelope' } },
      { id: 'hyaluronan', cells: { poly: 'Hyaluronan', unit: 'GlcA(β1→3)GlcNAc', size: 'Up to 100,000', role: 'Structural: in vertebrates, extracellular matrix of skin and connective tissue; viscosity and lubrication in joints' } }
    ]
  });

  MDK.registerDeck({
    id: 'ch07-gags', subject: 'biochem', chapter: 7, type: 'table',
    title: 'גליקוזאמינוגליקנים', subtitle: 'מאפיין עיקרי ומיקום',
    source: SRC + ', §7.2 (Glycosaminoglycans), Fig. 7-19', pages: '962-966', draft: true,
    cols: [{ id: 'gag', label: 'Glycosaminoglycan' }, { id: 'feat', label: 'Distinguishing feature' }, { id: 'where', label: 'Occurrence / role' }],
    items: [
      { id: 'hyal', cells: { gag: 'Hyaluronan', feat: 'Alternating D-glucuronic acid and N-acetylglucosamine; up to 50,000 repeats', where: 'Lubricant in synovial fluid of joints; vitreous humor of the eye; ECM of cartilage and tendons' } },
      { id: 'cs', cells: { gag: 'Chondroitin sulfate', feat: 'Shorter polymer, covalently linked to proteins (proteoglycan)', where: 'Tensile strength of cartilage, tendons, ligaments, heart valves, aorta wall' } },
      { id: 'ds', cells: { gag: 'Dermatan sulfate', feat: 'Many glucuronate residues of chondroitin sulfate replaced by L-iduronate', where: 'Pliability of skin; blood vessels and heart valves' } },
      { id: 'ks', cells: { gag: 'Keratan sulfate', feat: 'No uronic acid; variable sulfate content', where: 'Cornea, cartilage, bone, horn, hair, hoofs, nails, claws' } },
      { id: 'hs', cells: { gag: 'Heparan sulfate', feat: 'Variable, nonrandom arrangement of sulfated and nonsulfated sugars', where: 'Interacts with growth factors, ECM components and plasma factors' } },
      { id: 'hep', cells: { gag: 'Heparin', feat: 'Highly sulfated, intracellular form of heparan sulfate', where: 'Made by mast cells; therapeutic anticoagulant (binds antithrombin)' } }
    ]
  });

  MDK.registerDeck({
    id: 'ch07-derivatives', subject: 'biochem', chapter: 7, type: 'table',
    title: 'נגזרות של הקסוזות', subtitle: 'סוכרי אמינו, חומצות ועוד',
    source: SRC + ', Fig. 7-9 and text', pages: '934-936', draft: true,
    cols: [{ id: 'name', label: 'Derivative' }, { id: 'cls', label: 'Class' }, { id: 'how', label: 'How it arises / where found' }],
    items: [
      { id: 'glcn', cells: { name: 'Glucosamine', cls: 'Amino sugar', how: 'C-2 hydroxyl of the parent hexose replaced by an amino group' } },
      { id: 'glcnac', cells: { name: 'N-Acetylglucosamine', cls: 'Amino sugar', how: 'Amino group condensed with acetic acid; part of structural polymers incl. bacterial cell wall' } },
      { id: 'fuc', cells: { name: 'L-Fucose', cls: 'Deoxy sugar', how: 'L-Galactose with H in place of OH at C-6; in glycoproteins and glycolipids' } },
      { id: 'rha', cells: { name: 'L-Rhamnose', cls: 'Deoxy sugar', how: 'L-Mannose with H in place of OH at C-6; in plant polysaccharides' } },
      { id: 'gluconic', cells: { name: 'Gluconic acid', cls: 'Aldonic acid', how: 'Oxidation of the aldehyde carbon (C-1) of glucose' } },
      { id: 'glucuronic', cells: { name: 'Glucuronic acid', cls: 'Uronic acid', how: 'Oxidation of C-6 of glucose' } },
      { id: 'neu5ac', cells: { name: 'N-Acetylneuraminic acid', cls: 'Sialic acid', how: 'Nine-carbon derivative of N-acetylmannosamine; on animal cell surface glycoproteins and glycolipids' } },
      { id: 'g6p', cells: { name: 'Glucose 6-phosphate', cls: 'Phosphate ester', how: 'Phosphoric acid condensed with a hydroxyl; first metabolite of glucose oxidation' } }
    ]
  });

  /* ---------- pairs ---------- */
  MDK.registerDeck({
    id: 'ch07-terms', subject: 'biochem', chapter: 7, type: 'pairs',
    title: 'מושגי יסוד בפחמימות', subtitle: 'מושג והגדרה',
    source: SRC + ', §7.1-7.4', pages: '918-926, 943-945, 968-971, 993-1002', draft: true,
    labels: { a: 'Term', b: 'Definition' },
    items: [
      { id: 'epimers', a: 'Epimers', b: 'Sugars that differ in configuration at only one carbon' },
      { id: 'enantiomers', a: 'Enantiomers', b: 'Mirror-image isomers, e.g. D- and L-glyceraldehyde' },
      { id: 'anomers', a: 'Anomers', b: 'Forms differing only at the hemiacetal or hemiketal carbon' },
      { id: 'anomeric', a: 'Anomeric carbon', b: 'The former carbonyl carbon, now asymmetric in the ring' },
      { id: 'mutarotation', a: 'Mutarotation', b: 'Interconversion of α and β anomers via the linear form' },
      { id: 'pyranose', a: 'Pyranose', b: 'Six-membered sugar ring' },
      { id: 'furanose', a: 'Furanose', b: 'Five-membered sugar ring' },
      { id: 'glycosidic', a: 'Glycosidic bond', b: 'Links a sugar anomeric carbon to a hydroxyl of another molecule' },
      { id: 'reducingend', a: 'Reducing end', b: 'Chain end whose anomeric carbon is not in a glycosidic bond' },
      { id: 'lectin', a: 'Lectin', b: 'Protein that binds carbohydrates with high specificity' },
      { id: 'proteoglycan', a: 'Proteoglycan', b: 'Sulfated glycosaminoglycan chains attached to a core protein' },
      { id: 'glycoprotein', a: 'Glycoprotein', b: 'Protein with covalently attached, branched oligosaccharides' },
      { id: 'glycolipid', a: 'Glycolipid', b: 'Membrane lipid whose head group is an oligosaccharide' },
      { id: 'glycocalyx', a: 'Glycocalyx', b: 'Carbohydrate layer on the outer surface of eukaryotic cells' }
    ]
  });

  MDK.registerDeck({
    id: 'ch07-glycoconj', subject: 'biochem', chapter: 7, type: 'pairs',
    title: 'גליקוקונג׳וגטים ולקטינים', subtitle: 'מולקולה ותפקיד',
    source: SRC + ', §7.2-7.4', pages: '956-998, 1000', draft: true,
    labels: { a: 'Molecule', b: 'Role / feature' },
    items: [
      { id: 'lysozyme', a: 'Lysozyme', b: 'Hydrolyzes the (β1→4) bond of peptidoglycan; kills bacteria' },
      { id: 'penicillin', a: 'Penicillin', b: 'Blocks synthesis of peptidoglycan cross-links' },
      { id: 'hyaluronidase', a: 'Hyaluronidase', b: 'Hydrolyzes hyaluronan; makes tissue more open to bacterial invasion' },
      { id: 'lps', a: 'Lipopolysaccharide', b: 'Dominant surface feature of the outer membrane of gram-negative bacteria' },
      { id: 'pselectin', a: 'P-selectin', b: 'Slows leukocytes rolling along the capillary endothelium' },
      { id: 'sialyl', a: 'Sialyl Lewis^x^', b: 'Tetrasaccharide bound by selectins in lymphocyte homing' },
      { id: 'neuraminidase', a: 'Neuraminidase', b: 'Removes terminal sialic acid; releases influenza virus particles' },
      { id: 'oseltamivir', a: 'Oseltamivir', b: 'Sugar analog that inhibits viral sialidase' },
      { id: 'm6p', a: 'Mannose 6-phosphate', b: 'Tag that targets proteins from the Golgi to the lysosome' },
      { id: 'asialo', a: 'Asialoglycoprotein receptor', b: 'Hepatocyte lectin binding galactose residues lacking sialic acid' },
      { id: 'antithrombin', a: 'Antithrombin', b: 'Inhibits thrombin; binding is enhanced by heparan sulfate or heparin' },
      { id: 'integrin', a: 'Integrin', b: 'Membrane protein binding the RGD motif of fibronectin' }
    ]
  });
})();
