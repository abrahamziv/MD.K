/* Biochemistry, Lehninger chapter 14 (PARTIAL: Intro, 14.1, 14.3, 14.4, 14.5, 14.6; NOT 14.2). See docs/FORMATS.md.
   Page numbers = PDF pages of the split book files. Facts verified against the chapter text and page images. */

/* ---------- 1. ORDER: pathway intermediates / enzymes / cascades ---------- */
MDK.registerDeck({
  id: 'ch14-pathway-order', subject: 'biochem', chapter: 14, type: 'order',
  title: 'סדר המסלולים', subtitle: 'גליקוליזה, גלוקונאוגנזה, מסלול הפנטוזות ובקרה הורמונלית',
  source: 'Lehninger 8th ed., §14.1 (Fig. 14-2), §14.3, §14.4 (Fig. 14-16, 14-19), §14.5 (Fig. 14-25), §14.6 (Fig. 14-30)',
  pages: '1873-1874, 1949, 1951-1956, 1975-1977, 1993-1995',
  draft: true,
  items: [
    { id: 'gly-prep', title: 'Glycolysis, preparatory phase (intermediates)',
      note: 'שלב ההכנה: שני ATP מושקעים; F1,6BP נחתך לשני טריוזות',
      steps: ['Glucose', 'Glucose 6-phosphate', 'Fructose 6-phosphate', 'Fructose 1,6-bisphosphate', 'Dihydroxyacetone phosphate', 'Glyceraldehyde 3-phosphate'] },
    { id: 'gly-payoff', title: 'Glycolysis, payoff phase (intermediates)',
      note: 'שלב התשואה: NADH ו-ATP; כל טריוזה עוברת אותו מסלול',
      steps: ['Glyceraldehyde 3-phosphate', '1,3-Bisphosphoglycerate', '3-Phosphoglycerate', '2-Phosphoglycerate', 'Phosphoenolpyruvate', 'Pyruvate'] },
    { id: 'gly-enzymes', title: 'Glycolysis: the 10 enzymes in order',
      note: 'מהגלוקוז עד הפירובט',
      steps: ['Hexokinase', 'Phosphohexose isomerase', 'Phosphofructokinase-1', 'Aldolase', 'Triose phosphate isomerase',
        'Glyceraldehyde 3-phosphate dehydrogenase', 'Phosphoglycerate kinase', 'Phosphoglycerate mutase', 'Enolase', 'Pyruvate kinase'] },
    { id: 'etoh', title: 'Ethanol fermentation (pyruvate to ethanol)',
      note: 'שני שלבים: דקרבוקסילציה (TPP) ואז חיזור על ידי NADH',
      steps: ['Pyruvate', 'Acetaldehyde', 'Ethanol'] },
    { id: 'gluconeo', title: 'Gluconeogenesis from pyruvate (liver)',
      note: 'המסלול דרך המיטוכונדריה והציטוזול',
      steps: ['Pyruvate', 'Oxaloacetate (mitochondrion)', 'Malate', 'Oxaloacetate (cytosol)', 'Phosphoenolpyruvate', '2-Phosphoglycerate',
        '3-Phosphoglycerate', '1,3-Bisphosphoglycerate', 'Glyceraldehyde 3-phosphate', 'Fructose 1,6-bisphosphate', 'Fructose 6-phosphate',
        'Glucose 6-phosphate', 'Glucose'] },
    { id: 'glucagon', title: 'Glucagon: liver glycolysis off, gluconeogenesis on',
      note: 'השפעת גלוקגון על PFK-2/FBPase-2',
      steps: ['Glucagon stimulates adenylyl cyclase', 'cAMP is made from ATP', 'cAMP activates PKA', 'PKA phosphorylates PFK-2/FBPase-2',
        'FBPase-2 activity up, PFK-2 activity down', 'Fructose 2,6-bisphosphate falls', 'PFK-1 inhibited, FBPase-1 activated'] },
    { id: 'ppp-ox', title: 'Pentose phosphate pathway, oxidative phase',
      note: 'שני שלבי חמצון מייצרים NADPH',
      steps: ['Glucose 6-phosphate', '6-Phosphoglucono-δ-lactone', '6-Phosphogluconate', 'Ribulose 5-phosphate', 'Ribose 5-phosphate'] }
  ]
});

/* ---------- 2. DIAGRAM: glycolysis ---------- */
MDK.registerDeck({
  id: 'ch14-glycolysis-diagram', subject: 'biochem', chapter: 14, type: 'diagram',
  title: 'דיאגרמת הגליקוליזה', subtitle: 'המטבוליטים והאנזימים על החצים',
  source: 'Lehninger 8th ed., §14.1, Fig. 14-2',
  pages: '1873-1874',
  draft: true,
  items: [
    { id: 'prep', title: 'Glycolysis: preparatory phase', w: 4, h: 3,
      nodes: [
        { id: 'glc', x: 0, y: 0, text: 'Glucose' },
        { id: 'g6p', x: 1, y: 0, text: 'Glucose 6-phosphate' },
        { id: 'f6p', x: 2, y: 0, text: 'Fructose 6-phosphate' },
        { id: 'fbp', x: 3, y: 0, text: 'Fructose 1,6-bisphosphate' },
        { id: 'dhap', x: 2, y: 2, text: 'Dihydroxyacetone phosphate' },
        { id: 'gap', x: 3, y: 2, text: 'Glyceraldehyde 3-phosphate' }
      ],
      edges: [['glc', 'g6p', 'Hexokinase (ATP)'], ['g6p', 'f6p', 'Phosphohexose isomerase'], ['f6p', 'fbp', 'PFK-1 (ATP)'],
        ['fbp', 'dhap', 'Aldolase'], ['fbp', 'gap', 'Aldolase'], ['dhap', 'gap', 'Triose-P isomerase']],
      blanks: ['g6p', 'f6p', 'fbp', 'dhap', 'gap'] },
    { id: 'payoff', title: 'Glycolysis: payoff phase (per triose)', w: 3, h: 2,
      nodes: [
        { id: 'gap', x: 0, y: 0, text: 'Glyceraldehyde 3-phosphate' },
        { id: 'bpg', x: 1, y: 0, text: '1,3-Bisphosphoglycerate' },
        { id: 'pg3', x: 2, y: 0, text: '3-Phosphoglycerate' },
        { id: 'pg2', x: 2, y: 1, text: '2-Phosphoglycerate' },
        { id: 'pep', x: 1, y: 1, text: 'Phosphoenolpyruvate' },
        { id: 'pyr', x: 0, y: 1, text: 'Pyruvate' }
      ],
      edges: [['gap', 'bpg', 'GAP dehydrogenase'], ['bpg', 'pg3', 'Phosphoglycerate kinase'], ['pg3', 'pg2', 'Phosphoglycerate mutase'],
        ['pg2', 'pep', 'Enolase'], ['pep', 'pyr', 'Pyruvate kinase']],
      blanks: ['bpg', 'pg3', 'pg2', 'pep', 'pyr'] }
  ]
});

/* ---------- 3. TABLE: Table 14-2 + enzyme types ---------- */
MDK.registerDeck({
  id: 'ch14-glycolysis-table', subject: 'biochem', chapter: 14, type: 'table',
  title: 'ענקי הגליקוליזה וטבלה 14-2', subtitle: 'אנזים, סוג תגובה ושינוי אנרגיה חופשית (אריתרוציטים)',
  source: 'Lehninger 8th ed., Table 14-2 (ΔG′° and ΔG in kJ/mol); enzyme/reaction types from §14.1',
  pages: '1949-1950, 1881-1903',
  draft: true,
  cols: [{ id: 'step', label: 'Step' }, { id: 'enz', label: 'Enzyme' }, { id: 'type', label: 'Reaction type' },
    { id: 'dg0', label: 'ΔG′° (kJ/mol)' }, { id: 'dg', label: 'ΔG (kJ/mol)' }],
  items: [
    { id: 's1', cells: { step: '1', enz: 'Hexokinase', type: 'Phosphoryl transfer from ATP (kinase)', dg0: '−16.7', dg: '−33.4' } },
    { id: 's2', cells: { step: '2', enz: 'Phosphohexose isomerase', type: 'Isomerization (aldose to ketose)', dg0: '1.7', dg: '0 to 25' } },
    { id: 's3', cells: { step: '3', enz: 'Phosphofructokinase-1 (PFK-1)', type: 'Phosphoryl transfer from ATP (kinase)', dg0: '−14.2', dg: '−22.2' } },
    { id: 's4', cells: { step: '4', enz: 'Aldolase', type: 'Reverse aldol condensation (cleavage)', dg0: '23.8', dg: '−6 to 0' } },
    { id: 's5', cells: { step: '5', enz: 'Triose phosphate isomerase', type: 'Isomerization (ketose to aldose)', dg0: '7.5', dg: '0 to 4' } },
    { id: 's6', cells: { step: '6', enz: 'Glyceraldehyde 3-phosphate dehydrogenase', type: 'Oxidation with phosphorylation by P_i_', dg0: '6.3', dg: '−2 to 2' } },
    { id: 's7', cells: { step: '7', enz: 'Phosphoglycerate kinase', type: 'Substrate-level phosphorylation (ATP formed)', dg0: '−18.8', dg: '0 to 2' } },
    { id: 's8', cells: { step: '8', enz: 'Phosphoglycerate mutase', type: 'Shift of phosphoryl group (C-3 to C-2)', dg0: '4.4', dg: '0 to 0.8' } },
    { id: 's9', cells: { step: '9', enz: 'Enolase', type: 'Dehydration (loss of H_2_O)', dg0: '7.5', dg: '0 to 3.3' } },
    { id: 's10', cells: { step: '10', enz: 'Pyruvate kinase', type: 'Substrate-level phosphorylation (ATP formed)', dg0: '−31.4', dg: '−16.7' } }
  ]
});

/* ---------- 4. SORT: irreversible vs near-equilibrium vs bypass ---------- */
MDK.registerDeck({
  id: 'ch14-pathway-sort', subject: 'biochem', chapter: 14, type: 'sort',
  title: 'צעדים בלתי הפיכים ושיווי משקל', subtitle: 'איזה אנזים שייך לאיזו קבוצה',
  source: 'Lehninger 8th ed., §14.4, Table 14-2, Fig. 14-16',
  pages: '1948-1950',
  draft: true,
  groups: {
    irr: 'Glycolysis: irreversible in cells (ΔG large and negative)',
    eq: 'Glycolysis: near equilibrium (ΔG near 0)',
    bypass: 'Gluconeogenesis: bypass enzymes'
  },
  items: [
    { id: 'hk', text: 'Hexokinase', group: 'irr' },
    { id: 'pfk', text: 'Phosphofructokinase-1', group: 'irr' },
    { id: 'pk', text: 'Pyruvate kinase', group: 'irr' },
    { id: 'pgi', text: 'Phosphohexose isomerase', group: 'eq' },
    { id: 'ald', text: 'Aldolase', group: 'eq' },
    { id: 'tpi', text: 'Triose phosphate isomerase', group: 'eq' },
    { id: 'gapdh', text: 'Glyceraldehyde 3-P dehydrogenase', group: 'eq' },
    { id: 'pgk', text: 'Phosphoglycerate kinase', group: 'eq' },
    { id: 'pgm', text: 'Phosphoglycerate mutase', group: 'eq' },
    { id: 'eno', text: 'Enolase', group: 'eq' },
    { id: 'pc', text: 'Pyruvate carboxylase', group: 'bypass' },
    { id: 'pepck', text: 'PEP carboxykinase', group: 'bypass' },
    { id: 'fbpase', text: 'Fructose 1,6-bisphosphatase', group: 'bypass' },
    { id: 'g6pase', text: 'Glucose 6-phosphatase', group: 'bypass' }
  ]
});

/* ---------- 5. DIAGRAM: fates of pyruvate ---------- */
MDK.registerDeck({
  id: 'ch14-pyruvate-diagram', subject: 'biochem', chapter: 14, type: 'diagram',
  title: 'גורל הפירובט', subtitle: 'אירובי, חומצת חלב ואתנול; מחזור קורי',
  source: 'Lehninger 8th ed., §14.3, Fig. 14-11; Box 14-2; §14.4 (Cori cycle)',
  pages: '1920-1921, 1930-1936, 1946',
  draft: true,
  items: [
    { id: 'fates', title: 'Three catabolic fates of pyruvate', w: 4, h: 3,
      nodes: [
        { id: 'glc', x: 0, y: 1, text: 'Glucose' },
        { id: 'pyr', x: 1, y: 1, text: 'Pyruvate' },
        { id: 'acoa', x: 2, y: 0, text: 'Acetyl-CoA' },
        { id: 'co2', x: 3, y: 0, text: 'CO_2_ + H_2_O' },
        { id: 'lac', x: 2, y: 1, text: 'Lactate' },
        { id: 'acald', x: 2, y: 2, text: 'Acetaldehyde' },
        { id: 'etoh', x: 3, y: 2, text: 'Ethanol + CO_2_' }
      ],
      edges: [['glc', 'pyr', 'Glycolysis'], ['pyr', 'acoa', 'Aerobic: PDH complex'], ['acoa', 'co2', 'Citric acid cycle'],
        ['pyr', 'lac', 'Lactate dehydrogenase'], ['pyr', 'acald', 'Pyruvate decarboxylase'], ['acald', 'etoh', 'Alcohol dehydrogenase']],
      blanks: ['acoa', 'lac', 'acald', 'etoh', 'co2'] },
    { id: 'cori', title: 'Cori cycle (muscle and liver)', w: 3, h: 2,
      nodes: [
        { id: 'mg', x: 0, y: 0, text: 'Muscle glycogen' },
        { id: 'ml', x: 1, y: 0, text: 'Lactate (muscle)' },
        { id: 'll', x: 2, y: 0, text: 'Lactate (liver)' },
        { id: 'lg', x: 2, y: 1, text: 'Glucose (liver)' }
      ],
      edges: [['mg', 'ml', 'Anaerobic glycolysis'], ['ml', 'll', 'Carried in the blood'], ['ll', 'lg', 'Gluconeogenesis'], ['lg', 'mg', 'Blood glucose to glycogen']],
      blanks: ['ml', 'll', 'lg'] }
  ]
});

/* ---------- 6. DIAGRAM: gluconeogenesis bypasses ---------- */
MDK.registerDeck({
  id: 'ch14-gluconeogenesis-diagram', subject: 'biochem', chapter: 14, type: 'diagram',
  title: 'עוקפי הגלוקונאוגנזה', subtitle: 'שלוש התגובות הבלתי הפיכות של הגליקוליזה ואיך עוקפים אותן',
  source: 'Lehninger 8th ed., §14.4, Fig. 14-16, 14-18, 14-19',
  pages: '1948-1956',
  draft: true,
  items: [
    { id: 'bypass1', title: 'First bypass: pyruvate to PEP (liver)', w: 5, h: 1,
      nodes: [
        { id: 'pyr', x: 0, y: 0, text: 'Pyruvate' },
        { id: 'oaam', x: 1, y: 0, text: 'Oxaloacetate (mitochondrion)' },
        { id: 'mal', x: 2, y: 0, text: 'Malate' },
        { id: 'oaac', x: 3, y: 0, text: 'Oxaloacetate (cytosol)' },
        { id: 'pep', x: 4, y: 0, text: 'Phosphoenolpyruvate' }
      ],
      edges: [['pyr', 'oaam', 'Pyruvate carboxylase'], ['oaam', 'mal', 'Malate dehydrogenase'], ['mal', 'oaac', 'Malate exported, NAD^+^ used'], ['oaac', 'pep', 'PEP carboxykinase (GTP)']],
      blanks: ['oaam', 'mal', 'oaac', 'pep'] },
    { id: 'bypass1-enz', title: 'First bypass: the enzymes', w: 5, h: 1,
      nodes: [
        { id: 'pyr', x: 0, y: 0, text: 'Pyruvate' },
        { id: 'pc', x: 1, y: 0, text: 'Pyruvate carboxylase', kind: 'oval' },
        { id: 'oaa', x: 2, y: 0, text: 'Oxaloacetate' },
        { id: 'pepck', x: 3, y: 0, text: 'PEP carboxykinase', kind: 'oval' },
        { id: 'pep', x: 4, y: 0, text: 'Phosphoenolpyruvate' }
      ],
      edges: [['pyr', 'pc'], ['pc', 'oaa'], ['oaa', 'pepck'], ['pepck', 'pep']],
      blanks: ['pc', 'pepck', 'oaa'] },
    { id: 'bypass23', title: 'Second and third bypasses (phosphatases)', w: 3, h: 2,
      nodes: [
        { id: 'fbp', x: 0, y: 0, text: 'Fructose 1,6-bisphosphate' },
        { id: 'fbpase', x: 1, y: 0, text: 'FBPase-1', kind: 'oval' },
        { id: 'f6p', x: 2, y: 0, text: 'Fructose 6-phosphate' },
        { id: 'g6p', x: 0, y: 1, text: 'Glucose 6-phosphate' },
        { id: 'g6pase', x: 1, y: 1, text: 'Glucose 6-phosphatase', kind: 'oval' },
        { id: 'glc', x: 2, y: 1, text: 'Glucose' }
      ],
      edges: [['fbp', 'fbpase', 'H_2_O'], ['fbpase', 'f6p', 'P_i_ released'], ['g6p', 'g6pase', 'H_2_O'], ['g6pase', 'glc', 'P_i_ released']],
      blanks: ['fbpase', 'f6p', 'g6pase', 'glc'] }
  ]
});

/* ---------- 7. TABLE: regulators ---------- */
MDK.registerDeck({
  id: 'ch14-regulators-table', subject: 'biochem', chapter: 14, type: 'table',
  title: 'מווסתי האנזימים המרכזיים', subtitle: 'מפעילים, מעכבים וויסות קוולנטי',
  source: 'Lehninger 8th ed., §14.5, Fig. 14-20 to 14-27, Table 14-5',
  pages: '1965-1980',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'act', label: 'Activators' }, { id: 'inh', label: 'Inhibitors' }, { id: 'cov', label: 'Covalent / other' }],
  items: [
    { id: 'hk1', cells: { enz: 'Hexokinase I, II, III (muscle)', act: '—', inh: 'Glucose 6-phosphate (product)', cov: 'High affinity for glucose; acts near V_max_' } },
    { id: 'hk4', cells: { enz: 'Hexokinase IV (glucokinase, liver)', act: 'Glucose (releases it from its regulatory protein)', inh: 'Liver regulatory protein (tighter with fructose 6-phosphate)', cov: 'Not inhibited by glucose 6-phosphate; half-saturated at about 10 mM glucose' } },
    { id: 'pfk1', cells: { enz: 'PFK-1', act: ['AMP', 'ADP', 'Fructose 2,6-bisphosphate'], inh: ['ATP', 'Citrate'], cov: 'Committed step of glycolysis' } },
    { id: 'fbpase1', cells: { enz: 'FBPase-1', act: '—', inh: ['AMP', 'Fructose 2,6-bisphosphate'], cov: 'Opposes PFK-1 (reciprocal regulation)' } },
    { id: 'pk', cells: { enz: 'Pyruvate kinase', act: 'Fructose 1,6-bisphosphate', inh: ['ATP', 'Acetyl-CoA', 'Long-chain fatty acids', 'Alanine'], cov: 'Liver (L) isozyme inactivated by PKA phosphorylation (glucagon)' } },
    { id: 'pc', cells: { enz: 'Pyruvate carboxylase', act: 'Acetyl-CoA', inh: '—', cov: 'First regulatory enzyme of gluconeogenesis; requires biotin' } },
    { id: 'pdh', cells: { enz: 'Pyruvate dehydrogenase complex', act: '—', inh: 'Acetyl-CoA (through a protein kinase)', cov: 'Acetyl-CoA signals abundant fatty acid fuel' } },
    { id: 'g6pd', cells: { enz: 'Glucose 6-phosphate dehydrogenase', act: 'NADP^+^', inh: 'NADPH', cov: 'Controls partition of glucose 6-phosphate between glycolysis and the pentose phosphate pathway' } }
  ]
});

/* ---------- 8. TABLE: pentose phosphate pathway ---------- */
MDK.registerDeck({
  id: 'ch14-ppp-table', subject: 'biochem', chapter: 14, type: 'table',
  title: 'מסלול הפנטוזות פוספט', subtitle: 'אנזימים, שלב ותפקיד',
  source: 'Lehninger 8th ed., §14.6, Fig. 14-30, 14-31',
  pages: '1988-2003',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'phase', label: 'Phase' }, { id: 'rx', label: 'Reaction' }, { id: 'note', label: 'Note' }],
  items: [
    { id: 'g6pd', cells: { enz: 'Glucose 6-phosphate dehydrogenase (G6PD)', phase: 'Oxidative', rx: 'Glucose 6-phosphate to 6-phosphoglucono-δ-lactone', note: 'NADP^+^ to NADPH; first step; essentially irreversible' } },
    { id: 'lact', cells: { enz: 'Lactonase', phase: 'Oxidative', rx: '6-Phosphoglucono-δ-lactone to 6-phosphogluconate', note: 'Hydrolysis of the lactone' } },
    { id: 'pgdh', cells: { enz: '6-Phosphogluconate dehydrogenase', phase: 'Oxidative', rx: '6-Phosphogluconate to ribulose 5-phosphate', note: 'Oxidation and decarboxylation; second NADPH and CO_2_' } },
    { id: 'ppi', cells: { enz: 'Phosphopentose isomerase', phase: 'Oxidative', rx: 'Ribulose 5-phosphate to ribose 5-phosphate', note: 'Ketose to its aldose isomer' } },
    { id: 'epi', cells: { enz: 'Epimerase', phase: 'Nonoxidative', rx: 'Ribulose 5-phosphate to xylulose 5-phosphate', note: 'First step of recycling to glucose 6-phosphate' } },
    { id: 'tk', cells: { enz: 'Transketolase', phase: 'Nonoxidative', rx: 'Transfers a two-carbon fragment from a ketose to an aldose', note: 'Requires TPP; makes sedoheptulose 7-phosphate' } },
    { id: 'ta', cells: { enz: 'Transaldolase', phase: 'Nonoxidative', rx: 'Moves a three-carbon fragment from sedoheptulose 7-phosphate to glyceraldehyde 3-phosphate', note: 'Gives fructose 6-phosphate and erythrose 4-phosphate; Lys Schiff base' } }
  ]
});
