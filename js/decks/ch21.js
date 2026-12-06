/* Biochemistry, Lehninger 8th ed., chapter 21 (Lipid Biosynthesis): decks. See docs/FORMATS.md.
   Facts only from the chapter text and Tables 21-1; pages = PDF page markers of the split book files.
   Markup: ^superscript^  _subscript_ */

MDK.registerDeck({
  id: 'ch21-fa-synthesis-order', subject: 'biochem', chapter: 21, type: 'order',
  title: 'סינתזת חומצות שומן: סדר הצעדים', subtitle: 'מחזור ה-FAS, ACC, טעינה והמעבורת של ציטראט',
  source: 'Lehninger 8th ed., §21.1 (Fig. 21-1, 21-2, 21-6, 21-10)',
  pages: '2650-2673', draft: true,
  items: [
    { id: 'fas-cycle', title: 'Fatty acid synthase: the four-step cycle (adds two carbons)',
      steps: ['Condensation (KS)', 'Reduction of the carbonyl group (KR, NADPH)', 'Dehydration (DH)', 'Reduction of the double bond (ER, NADPH)'],
      note: 'ארבעה צעדים: condensation, reduction, dehydration, reduction' },
    { id: 'acc', title: 'Acetyl-CoA carboxylase: formation of malonyl-CoA',
      steps: ['Carboxyl from bicarbonate is transferred to biotin (ATP-dependent)', 'Biotin carries the carboxyl group to a different active site', 'CO_2_ is transferred to acetyl-CoA', 'Malonyl-CoA is formed'] },
    { id: 'fas-charging', title: 'Charging fatty acid synthase before the first condensation',
      steps: ['Acetyl group of acetyl-CoA is transferred to ACP (MAT)', 'Acetyl group is transferred to the Cys —SH of KS', 'Malonyl group of malonyl-CoA is transferred to the —SH of ACP (MAT)'] },
    { id: 'citrate-shuttle', title: 'Shuttle of acetyl groups from mitochondria to the cytosol',
      steps: ['Acetyl-CoA + oxaloacetate form citrate (citrate synthase)', 'Citrate leaves the matrix on the citrate transporter', 'Citrate lyase cleaves citrate to acetyl-CoA + oxaloacetate (ATP)', 'Cytosolic malate dehydrogenase reduces oxaloacetate to malate', 'Malate returns on the malate–α-ketoglutarate transporter'] }
  ]
});

MDK.registerDeck({
  id: 'ch21-lipid-order', subject: 'biochem', chapter: 21, type: 'order',
  title: 'סינתזת ליפידים: סדר שלבים', subtitle: 'TAG, ספינגוליפידים, כולסטרול, אייקוזנואידים ועוד',
  source: 'Lehninger 8th ed., §21.1-21.4 (Fig. 21-15, 21-31, 21-33 to 21-36, 21-40, 21-42, 21-44)',
  pages: '2687-2689, 2697-2699, 2729-2730, 2734-2741, 2749-2752, 2757', draft: true,
  items: [
    { id: 'tag', title: 'Triacylglycerol biosynthesis',
      steps: ['L-Glycerol 3-phosphate', 'Phosphatidic acid', '1,2-Diacylglycerol', 'Triacylglycerol'],
      note: 'שני acyl-CoA; הידרוליזה על ידי lipin; acyl-CoA שלישי' },
    { id: 'sphingolipid', title: 'Sphingolipid biosynthesis: four stages',
      steps: ['Sphinganine is made from palmitoyl-CoA and serine', 'A fatty acid is attached in amide linkage: N-acylsphinganine', 'Desaturation gives N-acylsphingosine (ceramide)', 'A head group is attached (e.g. cerebroside, sphingomyelin)'] },
    { id: 'chol-stages', title: 'Cholesterol biosynthesis: four stages',
      steps: ['Three acetate units condense to mevalonate', 'Mevalonate is converted to activated isoprene units', 'Six isoprene units polymerize to squalene (C_30_)', 'Squalene cyclizes to the steroid nucleus, giving cholesterol'] },
    { id: 'chol-path', title: 'Cholesterol biosynthesis: intermediates from acetyl-CoA',
      steps: ['Acetyl-CoA', 'Acetoacetyl-CoA', 'HMG-CoA', 'Mevalonate', 'Δ^3^-Isopentenyl pyrophosphate', 'Dimethylallyl pyrophosphate', 'Geranyl pyrophosphate', 'Farnesyl pyrophosphate', 'Squalene', 'Squalene 2,3-epoxide', 'Lanosterol', 'Cholesterol'],
      note: 'HMG-CoA reductase הוא הצעד הקובע (committed step)' },
    { id: 'srebp', title: 'Activation of SREBP when cellular sterol falls',
      steps: ['Sterol level in the cell declines', 'The SCAP–SREBP complex moves to the Golgi complex', 'Two proteolytic cleavages release the SREBP regulatory fragment', 'The fragment enters the nucleus and activates transcription'] },
    { id: 'eicosanoid', title: 'Arachidonate to thromboxane A_2_',
      steps: ['Phospholipase A_2_ releases arachidonate from membrane phospholipids', 'Cyclooxygenase activity of COX forms PGG_2_', 'Peroxidase activity of COX forms PGH_2_', 'Thromboxane synthase forms thromboxane A_2_'] },
    { id: 'vldl-ldl', title: 'Conversion of VLDL to LDL (loss of triacylglycerol)',
      steps: ['VLDL', 'VLDL remnant (IDL)', 'LDL'] },
    { id: 'ldl-uptake', title: 'Uptake of LDL by receptor-mediated endocytosis',
      steps: ['LDL (apoB-100) binds the LDL receptor', 'Endocytosis carries LDL and receptor into an endosome', 'Receptor-containing membrane buds off and returns to the cell surface', 'The endosome fuses with a lysosome', 'Cholesteryl esters are hydrolyzed; cholesterol and fatty acids enter the cytosol'] }
  ]
});

MDK.registerDeck({
  id: 'ch21-fa-diagrams', subject: 'biochem', chapter: 21, type: 'diagram',
  title: 'דיאגרמות: מחזור ה-FAS ומעבורת הציטראט', subtitle: 'השלימי את החסר',
  source: 'Lehninger 8th ed., §21.1 (Fig. 21-6, Fig. 21-10)',
  pages: '2660-2664, 2671-2673', draft: true,
  items: [
    { id: 'fas-cycle-diagram', title: 'First round of the fatty acid synthase cycle',
      w: 6, h: 4,
      nodes: [
        { id: 'acks', x: 0, y: 0, text: 'Acetyl (on KS Cys—SH)' },
        { id: 'mal', x: 0, y: 2, text: 'Malonyl-ACP' },
        { id: 'aacp', x: 1.5, y: 1, text: 'Acetoacetyl-ACP' },
        { id: 'hb', x: 3, y: 1, text: 'D-β-Hydroxybutyryl-ACP' },
        { id: 'en', x: 4.7, y: 1, text: 'trans-Δ^2^-Butenoyl-ACP' },
        { id: 'but', x: 4.7, y: 3, text: 'Butyryl-ACP' },
        { id: 'butks', x: 2.5, y: 3, text: 'Butyryl (on KS Cys—SH)' }
      ],
      edges: [
        ['acks', 'aacp', 'condensation (KS)'], ['mal', 'aacp', 'KS, loses CO_2_'],
        ['aacp', 'hb', 'KR, NADPH'], ['hb', 'en', 'DH, −H_2_O'], ['en', 'but', 'ER, NADPH'],
        ['but', 'butks', 'transfer to KS Cys']
      ],
      blanks: ['aacp', 'hb', 'en', 'but', 'mal'] },
    { id: 'citrate-shuttle-diagram', title: 'Citrate shuttle: acetyl groups from matrix to cytosol',
      w: 6, h: 4,
      nodes: [
        { id: 'acm', x: 0, y: 0, text: 'Acetyl-CoA (matrix)' },
        { id: 'oam', x: 0, y: 1, text: 'Oxaloacetate (matrix)' },
        { id: 'citm', x: 1.5, y: 0, text: 'Citrate (matrix)' },
        { id: 'citc', x: 3, y: 0, text: 'Citrate (cytosol)' },
        { id: 'acc', x: 4.7, y: 0, text: 'Acetyl-CoA (cytosol)' },
        { id: 'oac', x: 3, y: 1, text: 'Oxaloacetate (cytosol)' },
        { id: 'malc', x: 3, y: 2, text: 'Malate (cytosol)' },
        { id: 'malm', x: 1.5, y: 2, text: 'Malate (matrix)' },
        { id: 'pyrc', x: 4.7, y: 3, text: 'Pyruvate (cytosol)' },
        { id: 'pyrm', x: 0, y: 3, text: 'Pyruvate (matrix)' }
      ],
      edges: [
        ['acm', 'citm'], ['oam', 'citm', 'citrate synthase'],
        ['citm', 'citc', 'citrate transporter'], ['citc', 'acc', 'citrate lyase (ATP)'], ['citc', 'oac'],
        ['oac', 'malc', 'malate dehydrogenase'], ['malc', 'malm', 'malate–α-KG transporter'],
        ['malm', 'oam', 'malate dehydrogenase'], ['malc', 'pyrc', 'malic enzyme (NADPH)'],
        ['pyrc', 'pyrm', 'pyruvate transporter'], ['pyrm', 'oam', 'pyruvate carboxylase']
      ],
      blanks: ['citm', 'citc', 'oac', 'malc', 'pyrc', 'acc'] }
  ]
});

MDK.registerDeck({
  id: 'ch21-fas-domains', subject: 'biochem', chapter: 21, type: 'table',
  title: 'תחומי מערכת FAS I של יונקים', subtitle: 'שבעה אתרים פעילים בשרשרת פוליפפטידית אחת',
  source: 'Lehninger 8th ed., §21.1 (Fig. 21-3, 21-6 and text)',
  pages: '2653-2663', draft: true,
  cols: [{ id: 'ab', label: 'Abbreviation' }, { id: 'dom', label: 'Domain' }, { id: 'fn', label: 'Function' }],
  items: [
    { id: 'ks',  cells: { ab: 'KS',  dom: 'β-Ketoacyl-ACP synthase', fn: 'Condensation of the acetyl and malonyl groups; its Cys —SH holds the acyl chain' } },
    { id: 'mat', cells: { ab: 'MAT', dom: 'Malonyl/acetyl-CoA–ACP transferase', fn: 'Transfers acetyl and malonyl groups from CoA to ACP' } },
    { id: 'kr',  cells: { ab: 'KR',  dom: 'β-Ketoacyl-ACP reductase', fn: 'Reduces the β-keto (carbonyl) group, NADPH is the donor' } },
    { id: 'dh',  cells: { ab: 'DH',  dom: 'β-Hydroxyacyl-ACP dehydratase', fn: 'Dehydration: forms the trans-Δ^2^ double bond' } },
    { id: 'er',  cells: { ab: 'ER',  dom: 'Enoyl-ACP reductase', fn: 'Reduces the double bond, NADPH is the donor' } },
    { id: 'acp', cells: { ab: 'ACP', dom: 'Acyl carrier protein', fn: 'Shuttles the acyl group between active sites via 4′-phosphopantetheine' } },
    { id: 'te',  cells: { ab: 'TE',  dom: 'Thioesterase', fn: 'Releases the palmitate product from ACP' } }
  ]
});

MDK.registerDeck({
  id: 'ch21-synthesis-vs-oxidation', subject: 'biochem', chapter: 21, type: 'table',
  title: 'סינתזת חומצות שומן מול β-חמצון', subtitle: 'השוואה כפי שהספר מתאר',
  source: 'Lehninger 8th ed., §21.1 (pages on fatty acid synthesis, comparison with β oxidation)',
  pages: '2649-2654, 2662', draft: true,
  cols: [{ id: 'feat', label: 'Feature' }, { id: 'ox', label: 'β oxidation (breakdown)' }, { id: 'syn', label: 'Fatty acid synthesis' }],
  items: [
    { id: 'comp', cells: { feat: 'Compartment (animal cells)', ox: 'Mitochondria', syn: 'Cytosol' } },
    { id: 'redox', cells: { feat: 'Electron carrier', ox: ['NAD^+^', 'FAD (electron acceptors)'], syn: 'NADPH (reducing agent)' } },
    { id: 'act', cells: { feat: 'Activating group', ox: 'Thiol (—SH) group of coenzyme A', syn: 'Two enzyme-bound —SH groups (ACP and Cys of KS)' } },
    { id: 'hyd', cells: { feat: 'β-Hydroxyacyl intermediate', ox: 'L-β-Hydroxyacyl', syn: 'D-β-Hydroxyacyl' } },
    { id: 'c3', cells: { feat: 'Three-carbon intermediate malonyl-CoA', ox: 'Does not appear', syn: 'Required' } },
    { id: 'seq', cells: { feat: 'Chemical sequence', ox: 'Oxidation–hydration–oxidation', syn: 'Reduction–dehydration–reduction (chemical reverse)' } }
  ]
});

MDK.registerDeck({
  id: 'ch21-lipoproteins', subject: 'biochem', chapter: 21, type: 'table',
  title: 'טבלה 21-1: ליפופרוטאינים בפלזמה', subtitle: 'צפיפות והרכב (באחוזי משקל)',
  source: 'Lehninger 8th ed., Table 21-1',
  pages: '2746', draft: true,
  cols: [{ id: 'lp', label: 'Lipoprotein' }, { id: 'dens', label: 'Density (g/mL)' }, { id: 'prot', label: 'Protein (wt %)' }, { id: 'pl', label: 'Phospholipids (wt %)' }, { id: 'fc', label: 'Free cholesterol (wt %)' }, { id: 'ce', label: 'Cholesteryl esters (wt %)' }, { id: 'tag', label: 'Triacylglycerols (wt %)' }],
  items: [
    { id: 'chylo', cells: { lp: 'Chylomicrons', dens: '<1.006', prot: '2', pl: '9', fc: '1', ce: '3', tag: '85' } },
    { id: 'vldl', cells: { lp: 'VLDL', dens: '0.95–1.006', prot: '10', pl: '18', fc: '7', ce: '12', tag: '50' } },
    { id: 'ldl', cells: { lp: 'LDL', dens: '1.006–1.063', prot: '23', pl: '20', fc: '8', ce: '37', tag: '10' } },
    { id: 'hdl', cells: { lp: 'HDL', dens: '1.063–1.210', prot: '55', pl: '24', fc: '2', ce: '15', tag: '4' } }
  ]
});

MDK.registerDeck({
  id: 'ch21-regulation', subject: 'biochem', chapter: 21, type: 'table',
  title: 'ויסות סינתזת חומצות שומן וכולסטרול', subtitle: 'גורם, מטרה והשפעה',
  source: 'Lehninger 8th ed., §21.1 (Fig. 21-11) and §21.4 (Fig. 21-43, Box 21-2)',
  pages: '2673-2677, 2755-2757, 2761-2762', draft: true,
  cols: [{ id: 'reg', label: 'Regulator' }, { id: 'tgt', label: 'Target' }, { id: 'eff', label: 'Effect' }],
  items: [
    { id: 'citrate', cells: { reg: 'Citrate', tgt: 'Acetyl-CoA carboxylase', eff: 'Allosteric activator (increases V_max_)' } },
    { id: 'palmitoyl', cells: { reg: 'Palmitoyl-CoA', tgt: 'Acetyl-CoA carboxylase', eff: 'Feedback inhibitor' } },
    { id: 'glucagon-acc', cells: { reg: ['Glucagon', 'Epinephrine'], tgt: 'Acetyl-CoA carboxylase', eff: 'Trigger phosphorylation, which inactivates the enzyme' } },
    { id: 'amp-acc', cells: { reg: 'High [AMP] (AMPK)', tgt: 'Acetyl-CoA carboxylase', eff: 'Phosphorylation, which inactivates the enzyme' } },
    { id: 'malonyl', cells: { reg: 'Malonyl-CoA', tgt: 'Carnitine acyltransferase I', eff: 'Inhibits it, shutting down β oxidation' } },
    { id: 'insulin-hmg', cells: { reg: 'Insulin', tgt: 'HMG-CoA reductase', eff: 'Promotes dephosphorylation (activation)' } },
    { id: 'glucagon-hmg', cells: { reg: 'Glucagon', tgt: 'HMG-CoA reductase', eff: 'Stimulates phosphorylation (inactivation)' } },
    { id: 'ampk-hmg', cells: { reg: 'AMPK (high AMP, low ATP)', tgt: 'HMG-CoA reductase', eff: 'Phosphorylates and inactivates it' } },
    { id: 'oxysterol', cells: { reg: 'Oxysterols', tgt: 'HMG-CoA reductase', eff: 'Stimulate its proteolysis' } },
    { id: 'statins', cells: { reg: 'Statins', tgt: 'HMG-CoA reductase', eff: 'Competitive inhibitors (resemble mevalonate)' } }
  ]
});

MDK.registerDeck({
  id: 'ch21-who-does-what', subject: 'biochem', chapter: 21, type: 'pairs',
  title: 'אנזימים ומובילים בפרק 21', subtitle: 'התאימי שם לתפקיד',
  source: 'Lehninger 8th ed., §21.1-21.4 (text and Fig. 21-1, 21-13, 21-15, 21-34, 21-37, 21-38, 21-40)',
  pages: '2650, 2662-2674, 2679, 2688-2692, 2699, 2736-2750', draft: true,
  labels: { a: 'Term', b: 'Role' },
  items: [
    { id: 'bcarb', a: 'Biotin carboxylase', b: 'Activates CO_2_ by attaching it to biotin (ATP-dependent)' },
    { id: 'transcarb', a: 'Transcarboxylase', b: 'Transfers activated CO_2_ from biotin to acetyl-CoA' },
    { id: 'citlyase', a: 'Citrate lyase', b: 'Cleaves cytosolic citrate to acetyl-CoA and oxaloacetate (ATP)' },
    { id: 'malic', a: 'Malic enzyme', b: 'Converts malate to pyruvate and makes cytosolic NADPH' },
    { id: 'desat', a: 'Fatty acyl–CoA desaturase', b: 'Mixed-function oxidase of smooth ER; makes the cis Δ^9^ double bond' },
    { id: 'pla2', a: 'Phospholipase A_2_', b: 'Releases arachidonate from membrane phospholipids' },
    { id: 'cox', a: 'Cyclooxygenase (COX)', b: 'Converts arachidonate to PGH_2_; irreversibly inactivated by aspirin' },
    { id: 'txsyn', a: 'Thromboxane synthase', b: 'In platelets, converts PGH_2_ to thromboxane A_2_' },
    { id: 'lipin', a: 'Phosphatidic acid phosphatase (lipin)', b: 'Converts phosphatidic acid to 1,2-diacylglycerol' },
    { id: 'hmgr', a: 'HMG-CoA reductase', b: 'Committed step: HMG-CoA to mevalonate; major point of regulation' },
    { id: 'sqmo', a: 'Squalene monooxygenase', b: 'Adds one oxygen to squalene, forming squalene 2,3-epoxide' },
    { id: 'acat', a: 'ACAT', b: 'Forms cholesteryl esters from cholesterol and fatty acyl–CoA in the liver' },
    { id: 'lcat', a: 'LCAT', b: 'On HDL; forms cholesteryl esters from lecithin and cholesterol' },
    { id: 'lpl', a: 'Lipoprotein lipase', b: 'Activated by apoC-II; releases free fatty acids from triacylglycerols' },
    { id: 'apob48', a: 'ApoB-48', b: 'Unique to chylomicrons' },
    { id: 'apob100', a: 'ApoB-100', b: 'In VLDL and LDL; recognized by the LDL receptor' },
    { id: 'srbi', a: 'SR-BI', b: 'Scavenger receptor that takes up cholesterol from HDL, not by endocytosis' },
    { id: 'abca1', a: 'ABCA1', b: 'Moves cholesterol out of cells to apoA-I; defective in Tangier disease' }
  ]
});
