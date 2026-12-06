/* Biochemistry, Lehninger 8th ed., chapter 19: Oxidative Phosphorylation.
   All facts checked against the chapter text and the page images of Tables 19-2 to 19-6 and the figures (PDF pages in `pages`). */

/* ---------- Table 19-3: the respiratory complexes ---------- */
MDK.registerDeck({
  id: 'ch19-complexes', subject: 'biochem', chapter: 19, type: 'table',
  title: 'טבלה 19-3: קומפלקסי שרשרת הנשימה', subtitle: 'שם, מעבר האלקטרונים, קבוצות prosthetic ומספר תת-יחידות',
  source: 'Lehninger 8th ed., Table 19-3 and §19.1 (Complexes I–IV)',
  pages: '2381-2395',
  draft: true,
  cols: [{ id: 'cx', label: 'Complex' }, { id: 'name', label: 'Enzyme' }, { id: 'path', label: 'Electron transfer' },
         { id: 'pros', label: 'Prosthetic group(s)' }, { id: 'sub', label: 'Number of subunits (mammalian)' }],
  items: [
    { id: 'c1', cells: { cx: 'Complex I', name: 'NADH dehydrogenase (NADH:ubiquinone oxidoreductase)', path: 'NADH → ubiquinone', pros: 'FMN, Fe-S', sub: '45' } },
    { id: 'c2', cells: { cx: 'Complex II', name: 'Succinate dehydrogenase', path: 'Succinate → ubiquinone', pros: 'FAD, Fe-S', sub: '4' } },
    { id: 'c3', cells: { cx: 'Complex III', name: 'Ubiquinone:cytochrome c oxidoreductase (cytochrome bc_1_ complex)', path: 'Ubiquinol → cytochrome c', pros: 'Hemes, Fe-S', sub: '11' } },
    { id: 'c4', cells: { cx: 'Complex IV', name: 'Cytochrome oxidase', path: 'Cytochrome c → O_2_', pros: 'Hemes; Cu_A_, Cu_B_', sub: '13' } }
  ]
});

/* ---------- Table 19-2 ---------- */
MDK.registerDeck({
  id: 'ch19-redox', subject: 'biochem', chapter: 19, type: 'table',
  title: 'טבלה 19-2: פוטנציאלי חיזור', subtitle: 'E′° של נשאי האלקטרונים (V)',
  source: 'Lehninger 8th ed., Table 19-2',
  pages: '2378',
  draft: true,
  cols: [{ id: 'car', label: 'Half-reaction (carrier)' }, { id: 'e', label: 'E′° (V)' }],
  items: [
    { id: 'nad',  cells: { car: 'NAD^+^ + H^+^ + 2e^−^ → NADH', e: '−0.320' } },
    { id: 'fmn',  cells: { car: 'NADH dehydrogenase (FMN) → (FMNH_2_)', e: '−0.30' } },
    { id: 'q',    cells: { car: 'Ubiquinone → ubiquinol', e: '0.045' } },
    { id: 'b',    cells: { car: 'Cytochrome b (Fe^3+^ → Fe^2+^)', e: '0.077' } },
    { id: 'c1',   cells: { car: 'Cytochrome c_1_ (Fe^3+^ → Fe^2+^)', e: '0.22' } },
    { id: 'c',    cells: { car: 'Cytochrome c (Fe^3+^ → Fe^2+^)', e: '0.254' } },
    { id: 'a',    cells: { car: 'Cytochrome a (Fe^3+^ → Fe^2+^)', e: '0.29' } },
    { id: 'a3',   cells: { car: 'Cytochrome a_3_ (Fe^3+^ → Fe^2+^)', e: '0.35' } },
    { id: 'o2',   cells: { car: '½O_2_ + 2H^+^ + 2e^−^ → H_2_O', e: '0.817' } }
  ]
});

/* ---------- Table 19-4 ---------- */
MDK.registerDeck({
  id: 'ch19-inhibitors', subject: 'biochem', chapter: 19, type: 'pairs',
  title: 'טבלה 19-4: מעכבים ומנתקים', subtitle: 'חומר ↔ אתר הפעולה',
  source: 'Lehninger 8th ed., Table 19-4 (Agents That Interfere with Oxidative Phosphorylation)',
  pages: '2383-2384',
  draft: true,
  labels: { a: 'Compound', b: 'Target / mode of action' },
  items: [
    { id: 'cn',    a: 'Cyanide',          b: 'Inhibits cytochrome oxidase' },
    { id: 'co',    a: 'Carbon monoxide',  b: 'Inhibits cytochrome oxidase' },
    { id: 'anti',  a: 'Antimycin A',      b: 'Blocks electron transfer from cytochrome b to cytochrome c_1_' },
    { id: 'myxo',  a: 'Myxothiazol',      b: 'Prevents electron transfer from Fe-S center to ubiquinone' },
    { id: 'rot',   a: 'Rotenone',         b: 'Prevents electron transfer from Fe-S center to ubiquinone (Complex I)' },
    { id: 'amy',   a: 'Amytal',           b: 'Prevents electron transfer from Fe-S center to ubiquinone (Complex I)' },
    { id: 'pier',  a: 'Piericidin A',     b: 'Prevents electron transfer from Fe-S center to ubiquinone (Complex I)' },
    { id: 'auro',  a: 'Aurovertin',       b: 'Inhibits F_1_ of ATP synthase' },
    { id: 'oligo', a: 'Oligomycin',       b: 'Inhibits F_o_ of ATP synthase' },
    { id: 'ventu', a: 'Venturicidin',     b: 'Inhibits F_o_ of ATP synthase' },
    { id: 'dccd',  a: 'DCCD',             b: 'Blocks proton flow through F_o_' },
    { id: 'fccp',  a: 'FCCP',             b: 'Uncoupler: hydrophobic proton carrier' },
    { id: 'dnp',   a: 'DNP',              b: 'Uncoupler: hydrophobic proton carrier' },
    { id: 'valino', a: 'Valinomycin',     b: 'Uncoupler: K^+^ ionophore' },
    { id: 'ucp1',  a: 'Uncoupling protein 1', b: 'In brown adipose tissue, forms proton-conducting pores in the inner membrane' },
    { id: 'atr',   a: 'Atractyloside',    b: 'Inhibits adenine nucleotide translocase (ATP-ADP exchange)' }
  ]
});

MDK.registerDeck({
  id: 'ch19-inhibitor-sort', subject: 'biochem', chapter: 19, type: 'sort',
  title: 'סוג ההפרעה לזרחון חמצוני', subtitle: 'מיון לפי Table 19-4',
  source: 'Lehninger 8th ed., Table 19-4',
  pages: '2383-2384',
  draft: true,
  groups: { et: 'Inhibition of electron transfer', atp: 'Inhibition of ATP synthase', unc: 'Uncoupling of phosphorylation from electron transfer' },
  items: [
    { id: 'cn', text: 'Cyanide', group: 'et' }, { id: 'co', text: 'Carbon monoxide', group: 'et' },
    { id: 'anti', text: 'Antimycin A', group: 'et' }, { id: 'myxo', text: 'Myxothiazol', group: 'et' },
    { id: 'rot', text: 'Rotenone', group: 'et' }, { id: 'amy', text: 'Amytal', group: 'et' }, { id: 'pier', text: 'Piericidin A', group: 'et' },
    { id: 'auro', text: 'Aurovertin', group: 'atp' }, { id: 'oligo', text: 'Oligomycin', group: 'atp' },
    { id: 'ventu', text: 'Venturicidin', group: 'atp' }, { id: 'dccd', text: 'DCCD', group: 'atp' },
    { id: 'fccp', text: 'FCCP', group: 'unc' }, { id: 'dnp', text: 'DNP', group: 'unc' },
    { id: 'valino', text: 'Valinomycin', group: 'unc' }, { id: 'ucp1', text: 'Uncoupling protein 1', group: 'unc' }
  ]
});

/* ---------- sequences ---------- */
MDK.registerDeck({
  id: 'ch19-orders', subject: 'biochem', chapter: 19, type: 'order',
  title: 'סדר: מעבר אלקטרונים ושלבים', subtitle: 'שרשרת הנשימה, שאטל malate-aspartate, סינתאז ATP, אפופטוזיס',
  source: 'Lehninger 8th ed., §19.1–19.4, Figs 19-8, 19-13, 19-26, 19-31, 19-39, Table 19-2',
  pages: '2377-2395, 2427-2442, 2463-2465',
  draft: true,
  items: [
    { id: 'path-nadh', title: 'Electron path from NADH to oxygen',
      steps: ['NADH', 'Complex I', 'Ubiquinone (Q)', 'Complex III', 'Cytochrome c', 'Complex IV', 'O_2_'] },
    { id: 'path-succ', title: 'Electron path from succinate to oxygen',
      steps: ['Succinate', 'FAD (Complex II)', 'Fe-S centers (Complex II)', 'Ubiquinone (Q)', 'Complex III', 'Cytochrome c', 'Complex IV', 'O_2_'] },
    { id: 'redox-order', title: 'Order of carriers deduced from standard reduction potentials',
      steps: ['NADH', 'Q', 'Cytochrome b', 'Cytochrome c_1_', 'Cytochrome c', 'Cytochrome a', 'Cytochrome a_3_', 'O_2_'],
      note: 'מ-E′° נמוך לגבוה' },
    { id: 'complex1', title: 'Electron path inside Complex I',
      steps: ['NADH', 'FMN', 'Series of Fe-S centers', 'Fe-S center N-2', 'Ubiquinone'] },
    { id: 'complex4', title: 'Electron path inside Complex IV',
      steps: ['Cytochrome c', 'Cu_A_ center', 'Heme a', 'Heme a_3_–Cu_B_ center', 'O_2_'] },
    { id: 'malate-asp', title: 'Malate-aspartate shuttle',
      steps: ['Cytosolic NADH reduces oxaloacetate to malate', 'Malate crosses via the malate–α-ketoglutarate transporter',
              'Matrix malate dehydrogenase: malate → oxaloacetate + NADH', 'Oxaloacetate is transaminated to aspartate',
              'Aspartate leaves via the glutamate-aspartate transporter', 'Oxaloacetate is regenerated in the cytosol'] },
    { id: 'binding-change', title: 'Binding-change cycle of one β subunit',
      steps: ['β-ADP: binds ADP and P_i_', 'β-ATP: binds ATP tightly; ADP + P_i_ ⇌ ATP', 'β-empty: very low affinity, ATP is released'],
      note: 'כל סיבוב של γ ב-120° מעביר כל יחידת β למצב הבא' },
    { id: 'apoptosis', title: 'Mitochondria in apoptosis',
      steps: ['Stressor signals cell death', 'Outer membrane permeability increases (PTPC opens)', 'Cytochrome c escapes into the cytosol',
              'Cytochrome c and Apaf-1 form the apoptosome', 'Procaspase-9 is activated to caspase-9', 'Cascade of caspase activations'] }
  ]
});

/* ---------- diagrams ---------- */
MDK.registerDeck({
  id: 'ch19-diagrams', subject: 'biochem', chapter: 19, type: 'diagram',
  title: 'תרשימים: שרשרת הנשימה ושאטל', subtitle: 'השלימי את שרשרת הנשימה ואת שאטל malate-aspartate',
  source: 'Lehninger 8th ed., Fig. 19-16 (respiratory chain), Fig. 19-31 (malate-aspartate shuttle)',
  pages: '2378-2401, 2441-2442',
  draft: true,
  items: [
    { id: 'chain', title: 'Mitochondrial respiratory chain (H^+^ pumped per electron pair)', w: 7, h: 4,
      nodes: [
        { id: 'nadh', x: 0, y: 0, text: 'NADH', kind: 'oval' },
        { id: 'c1', x: 1.6, y: 0, text: 'Complex I' },
        { id: 'succ', x: 0, y: 2, text: 'Succinate', kind: 'oval' },
        { id: 'c2', x: 1.6, y: 2, text: 'Complex II' },
        { id: 'q', x: 3.2, y: 1, text: 'Ubiquinone (Q)' },
        { id: 'c3', x: 4.8, y: 1, text: 'Complex III' },
        { id: 'cytc', x: 6, y: 1.8, text: 'Cytochrome c' },
        { id: 'c4', x: 4.8, y: 3, text: 'Complex IV' },
        { id: 'o2', x: 2.8, y: 3, text: 'O_2_', kind: 'oval' }
      ],
      edges: [['nadh', 'c1'], ['c1', 'q', '4 H^+^ pumped'], ['succ', 'c2'], ['c2', 'q', 'no H^+^ pumped'], ['q', 'c3'],
              ['c3', 'cytc', '4 H^+^ pumped'], ['cytc', 'c4'], ['c4', 'o2', '2 H^+^ pumped']],
      blanks: ['c1', 'c2', 'q', 'c3', 'cytc', 'c4'] },
    { id: 'malate-aspartate-shuttle', title: 'Malate-aspartate shuttle', w: 4, h: 5,
      nodes: [
        { id: 'mcy', x: 0.4, y: 0, text: 'Malate (cytosol)' },
        { id: 'mmat', x: 3, y: 0, text: 'Malate (matrix)' },
        { id: 'omat', x: 3, y: 1.7, text: 'Oxaloacetate (matrix)' },
        { id: 'amat', x: 3, y: 3.4, text: 'Aspartate (matrix)' },
        { id: 'acy', x: 0.4, y: 3.4, text: 'Aspartate (cytosol)' },
        { id: 'ocy', x: 0.4, y: 1.7, text: 'Oxaloacetate (cytosol)' }
      ],
      edges: [['ocy', 'mcy', 'Malate dehydrogenase'], ['mcy', 'mmat', 'Malate–α-KG transporter'], ['mmat', 'omat', 'Malate dehydrogenase'],
              ['omat', 'amat', 'Aminotransferase'], ['amat', 'acy', 'Glu-Asp transporter'], ['acy', 'ocy', 'Aminotransferase']],
      blanks: ['mcy', 'mmat', 'omat', 'amat', 'acy', 'ocy'] }
  ]
});

/* ---------- chemiosmotic terms, proton stoichiometry ---------- */
MDK.registerDeck({
  id: 'ch19-chemiosmosis', subject: 'biochem', chapter: 19, type: 'pairs',
  title: 'המודל הכימיאוסמוטי', subtitle: 'מושגים, נשאים ומספרי פרוטונים',
  source: 'Lehninger 8th ed., §19.1–19.2, Figs 19-1, 19-11, 19-16, 19-17, 19-19',
  pages: '2365-2404, 2408-2413, 2435-2436',
  draft: true,
  labels: { a: 'Term', b: 'Description' },
  items: [
    { id: 'pmf',   a: 'Proton-motive force', b: 'Energy of the gradient: chemical (ΔpH) plus electrical (Δψ) potential' },
    { id: 'dpsi',  a: 'Δψ in respiring mitochondria', b: '0.15 to 0.20 V' },
    { id: 'dph',   a: 'Matrix pH vs. intermembrane space', b: 'About 0.75 units more alkaline' },
    { id: 'pside', a: 'P side', b: 'Positive side of the inner membrane (intermembrane space)' },
    { id: 'nside', a: 'N side', b: 'Negative side of the inner membrane (matrix)' },
    { id: 'mitchell', a: 'Peter Mitchell', b: 'Proposed the chemiosmotic theory (1961) and the Q cycle' },
    { id: 'qcycle', a: 'Q cycle', b: 'At Complex III: uptake of 2 H^+^ on N side, release of 4 H^+^ on P side per electron pair' },
    { id: 'q',     a: 'Ubiquinone', b: 'Lipid-soluble carrier of electrons and protons, freely diffusible in the inner membrane' },
    { id: 'cytc',  a: 'Cytochrome c', b: 'Soluble carrier of the intermembrane space moving between Complexes III and IV' },
    { id: 'resp',  a: 'Respirasome', b: 'Supercomplex of Complexes I, III, and IV' },
    { id: 'cx2',   a: 'Complex II', b: 'Succinate dehydrogenase; no proton pumping across the inner membrane' },
    { id: 'hnadh', a: 'H^+^ pumped per NADH (2 e^−^)', b: '10: four by Complex I, four by Complex III, two by Complex IV' },
    { id: 'hsucc', a: 'H^+^ pumped per succinate', b: '6 (Complexes III and IV only)' },
    { id: 'h4atp', a: 'H^+^ needed per ATP', b: '4, of which 1 is used for transport of P_i_, ATP, and ADP' },
    { id: 'coupling', a: 'Obligate coupling', b: 'Neither electron flow to O_2_ nor ATP synthesis proceeds without the other' },
    { id: 'acceptor', a: 'Acceptor control', b: 'Respiration rate limited by the availability of ADP' },
    { id: 'sod',   a: 'Superoxide dismutase', b: 'Converts superoxide: 2 O_2_^•−^ + 2H^+^ → H_2_O_2_ + O_2_' },
    { id: 'gpx',   a: 'Glutathione peroxidase', b: 'Renders hydrogen peroxide harmless' }
  ]
});

/* ---------- ATP synthase ---------- */
MDK.registerDeck({
  id: 'ch19-atp-synthase', subject: 'biochem', chapter: 19, type: 'pairs',
  title: 'ATP סינתאז', subtitle: 'F_o_, F_1_, קטליזה סיבובית ויחס P/O',
  source: 'Lehninger 8th ed., §19.2, Figs 19-25 to 19-28, Worked Example 19-2',
  pages: '2416-2436, 2447',
  draft: true,
  labels: { a: 'Term', b: 'Description' },
  items: [
    { id: 'cv',   a: 'Complex V', b: 'ATP synthase (F_o_F_1_), driven by proton flow from the P side to the N side' },
    { id: 'f1',   a: 'F_1_', b: 'Peripheral membrane portion with the catalytic sites; subunits α_3_β_3_γδε' },
    { id: 'fo',   a: 'F_o_', b: 'Integral, oligomycin-sensitive portion with the proton pore: ab_2_c_n_' },
    { id: 'cring', a: 'c ring', b: 'Ring of 8 to 17 identical c subunits (species-dependent); rotates as protons flow' },
    { id: 'gamma', a: 'γ subunit', b: 'Central shaft; rotates in 120° steps, forcing the β subunits to change conformation' },
    { id: 'beta', a: 'β subunits', b: 'Three catalytic sites cycling through β-ADP, β-ATP, and β-empty' },
    { id: 'boyer', a: 'Paul Boyer', b: 'Proposed rotational catalysis (binding-change mechanism)' },
    { id: 'tight', a: 'Tight ATP binding', b: 'Stabilizes ATP on F_1_ so that ADP + P_i_ ⇌ ATP is readily reversible' },
    { id: 'release', a: 'Proton gradient on ATP synthase', b: 'Drives the release of ATP from the enzyme surface' },
    { id: 'if1', a: 'IF_1_', b: 'Inhibitor protein preventing ATP hydrolysis by ATP synthase during hypoxia' },
    { id: 'po-nadh', a: 'P/O ratio, NADH', b: 'About 2.5 ATP per NADH' },
    { id: 'po-succ', a: 'P/O ratio, succinate (FADH_2_)', b: 'About 1.5 ATP' }
  ]
});

/* ---------- shuttles and transporters ---------- */
MDK.registerDeck({
  id: 'ch19-shuttles', subject: 'biochem', chapter: 19, type: 'pairs',
  title: 'שאטלים ומעבירים', subtitle: 'malate-aspartate, glycerol 3-phosphate וטרנסלוקאזות',
  source: 'Lehninger 8th ed., §19.2, Figs 19-30 to 19-32, Summary 19.2',
  pages: '2438-2443, 2447',
  draft: true,
  labels: { a: 'Shuttle / transporter', b: 'Tissue, entry point or role' },
  items: [
    { id: 'ma',  a: 'Malate-aspartate shuttle', b: 'Liver, kidney, heart; electrons enter at Complex I; about 2.5 ATP per electron pair' },
    { id: 'g3p', a: 'Glycerol 3-phosphate shuttle', b: 'Skeletal muscle, brain; electrons enter at ubiquinone; about 1.5 ATP per electron pair' },
    { id: 'mak', a: 'Malate–α-ketoglutarate transporter', b: 'Carries malate across the inner membrane into the matrix' },
    { id: 'gat', a: 'Glutamate-aspartate transporter', b: 'Aspartate leaves the matrix; glutamate enters' },
    { id: 'g3pdh', a: 'Glycerol 3-phosphate dehydrogenase', b: 'Flavoprotein on the outer face of the inner membrane; passes electrons to Q' },
    { id: 'ant', a: 'Adenine nucleotide translocase', b: 'Antiporter: ADP into the matrix, ATP out; inhibited by atractyloside' },
    { id: 'pt',  a: 'Phosphate translocase', b: 'Symport of one H_2_PO_4_^−^ and one H^+^ into the matrix' },
    { id: 'vdac', a: 'VDAC', b: 'Voltage-dependent anion channel of the outer membrane; ATP and ADP cross here' },
    { id: 'synthasome', a: 'ATP synthasome', b: 'Complex of ATP synthase with both translocases' }
  ]
});

/* ---------- Table 19-5 ---------- */
MDK.registerDeck({
  id: 'ch19-atp-yield', subject: 'biochem', chapter: 19, type: 'table',
  title: 'טבלה 19-5: תפוקת ATP מגלוקוז', subtitle: 'חמצון מלא של גלוקוז',
  source: 'Lehninger 8th ed., Table 19-5 (ATP Yield from Complete Oxidation of Glucose)',
  pages: '2448-2449',
  draft: true,
  cols: [{ id: 'proc', label: 'Process' }, { id: 'prod', label: 'Direct product' }, { id: 'atp', label: 'Final ATP' }],
  items: [
    { id: 'glyc-nadh', cells: { proc: 'Glycolysis', prod: '2 NADH (cytosolic)', atp: '3 or 5' } },
    { id: 'glyc-atp',  cells: { proc: 'Glycolysis', prod: '2 ATP', atp: '2' } },
    { id: 'pdh',       cells: { proc: 'Pyruvate oxidation (two per glucose)', prod: '2 NADH (mitochondrial matrix)', atp: '5' } },
    { id: 'cac-nadh',  cells: { proc: 'Acetyl-CoA oxidation in citric acid cycle (two per glucose)', prod: '6 NADH (mitochondrial matrix)', atp: '15' } },
    { id: 'cac-fadh',  cells: { proc: 'Acetyl-CoA oxidation in citric acid cycle (two per glucose)', prod: '2 FADH_2_', atp: '3' } },
    { id: 'cac-atp',   cells: { proc: 'Acetyl-CoA oxidation in citric acid cycle (two per glucose)', prod: '2 ATP or 2 GTP', atp: '2' } },
    { id: 'total',     cells: { proc: 'Total yield per glucose', prod: 'Sum of all the above', atp: '30 or 32' } }
  ]
});

/* ---------- 19.4 and 19.5 ---------- */
MDK.registerDeck({
  id: 'ch19-mito-roles', subject: 'biochem', chapter: 19, type: 'pairs',
  title: 'תפקידים נוספים ומחלות מיטוכונדריאליות', subtitle: 'תרמוגנזה, סטרואידים, אפופטוזיס, mtDNA',
  source: 'Lehninger 8th ed., §19.3–19.5, Figs 19-34, 19-36 to 19-40, 19-42',
  pages: '2450-2475',
  draft: true,
  labels: { a: 'Term', b: 'Description' },
  items: [
    { id: 'ucp1', a: 'UCP1', b: 'Uncoupling protein of brown adipose tissue; returns protons to the matrix, dissipating energy as heat' },
    { id: 'creatine', a: 'Creatine–phosphocreatine cycle', b: 'Futile cycle supplementing UCP1 thermogenesis' },
    { id: 'p450', a: 'Cytochrome P-450 enzymes', b: 'Mitochondrial monooxygenases catalyzing hydroxylations in steroid hormone synthesis' },
    { id: 'adreno', a: 'Adrenodoxin', b: 'Small soluble 2Fe-2S protein passing single electrons to cytochrome P-450' },
    { id: 'apaf', a: 'Apaf-1', b: 'Binds cytochrome c to form the apoptosome' },
    { id: 'casp9', a: 'Caspase-9', b: 'Activated from procaspase-9 on the apoptosome; starts a protease cascade' },
    { id: 'hif', a: 'HIF-1', b: 'Hypoxia-inducible factor; transcription factor increasing PDH kinase and COX4-2' },
    { id: 'cox42', a: 'COX4-2', b: 'Complex IV subunit better suited to hypoxic conditions, replacing COX4-1' },
    { id: 'mtdna', a: 'Human mtDNA', b: 'Circular DNA with 37 genes (16,569 bp), 13 of them encoding respiratory chain proteins' },
    { id: 'hetero', a: 'Heteroplasmy', b: 'Cells containing a mixture of mutant and wild-type mitochondrial genomes' },
    { id: 'lhon', a: 'LHON', b: 'Leber hereditary optic neuropathy; mutation in ND4 (Complex I) or cytochrome b' },
    { id: 'merrf', a: 'MERRF syndrome', b: 'Myoclonic epilepsy with ragged-red fibers; mutation in the tRNA^Lys^ gene' }
  ]
});

/* ---------- Table 19-6 ---------- */
MDK.registerDeck({
  id: 'ch19-mtdna', subject: 'biochem', chapter: 19, type: 'table',
  title: 'טבלה 19-6: חלבוני נשימה המקודדים ב-mtDNA', subtitle: 'מספר תת-יחידות כולל ומקודד ב-mtDNA',
  source: 'Lehninger 8th ed., Table 19-6',
  pages: '2469',
  draft: true,
  cols: [{ id: 'cx', label: 'Complex' }, { id: 'n', label: 'Number of subunits' }, { id: 'mt', label: 'Subunits encoded by mtDNA' }],
  items: [
    { id: 'c1', cells: { cx: 'I NADH dehydrogenase', n: '45', mt: '7' } },
    { id: 'c2', cells: { cx: 'II Succinate dehydrogenase', n: '4', mt: '0' } },
    { id: 'c3', cells: { cx: 'III Ubiquinone:cytochrome c oxidoreductase', n: '11', mt: '1' } },
    { id: 'c4', cells: { cx: 'IV Cytochrome oxidase', n: '13', mt: '3' } },
    { id: 'c5', cells: { cx: 'V ATP synthase', n: '8', mt: '2' } }
  ]
});
