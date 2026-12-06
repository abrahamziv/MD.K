/* Biochemistry, Lehninger chapter 16: The Citric Acid Cycle. See docs/FORMATS.md.
   Sources: sections 16.1-16.4, Fig. 16-3, 16-6, 16-7, 16-14, 16-18, 16-19, Tables 16-1, 16-2. Book PDF pages 2085-2152. */

/* ---------- 1. ORDER ---------- */
MDK.registerDeck({
  id: 'ch16-order', subject: 'biochem', chapter: 16, type: 'order',
  title: 'סדר התגובות במעגל קרבס', subtitle: 'תוצרי ביניים, אנזימים וקומפלקס PDH',
  source: 'Lehninger 8th ed., §16.1-16.2, Fig. 16-6, Fig. 16-7', pages: '2098-2104',
  draft: true,
  items: [
    { id: 'intermediates', title: 'Citric acid cycle intermediates (from citrate)',
      note: 'Acetyl-CoA + oxaloacetate → citrate → ... → oxaloacetate',
      steps: ['Citrate', 'Isocitrate', 'α-Ketoglutarate', 'Succinyl-CoA', 'Succinate', 'Fumarate', 'L-Malate', 'Oxaloacetate'] },
    { id: 'enzymes', title: 'Citric acid cycle enzymes (steps 1-8)',
      note: 'The eight enzymes in the order of the cycle, from the condensation with acetyl-CoA',
      steps: ['Citrate synthase', 'Aconitase', 'Isocitrate dehydrogenase', 'α-Ketoglutarate dehydrogenase complex',
              'Succinyl-CoA synthetase', 'Succinate dehydrogenase', 'Fumarase', 'Malate dehydrogenase'] },
    { id: 'pdh-steps', title: 'Pyruvate dehydrogenase complex: five reactions',
      note: 'Fig. 16-6: the intermediates stay on the complex (substrate channeling)',
      steps: ['E1 (TPP): pyruvate decarboxylated to hydroxyethyl-TPP, CO_2_ lost',
              'E1: hydroxyethyl oxidized; acetyl + 2 e^−^ passed to lipoyl of E2',
              'E2: acetyl transferred to CoA; acetyl-CoA released',
              'E3: reduced lipoyl passes 2 H to FAD; lipoyl re-oxidized',
              'E3: FADH_2_ passes a hydride to NAD^+^; NADH formed'] }
  ]
});

/* ---------- 2. DIAGRAM ---------- */
MDK.registerDeck({
  id: 'ch16-diagram', subject: 'biochem', chapter: 16, type: 'diagram',
  title: 'דיאגרמת מעגל קרבס', subtitle: 'מעגל הקרבס וקומפלקס PDH עם האנזימים על החיצים',
  source: 'Lehninger 8th ed., Fig. 16-7, Fig. 16-6', pages: '2098-2104',
  draft: true,
  items: [
    { id: 'cac-ring', title: 'The citric acid cycle',
      w: 5, h: 5,
      nodes: [
        { id: 'oaa',  x: 1, y: 0,    text: 'Oxaloacetate' },
        { id: 'cit',  x: 3, y: 0,    text: 'Citrate' },
        { id: 'acoa', x: 2, y: 1,    text: 'Acetyl-CoA', kind: 'oval' },
        { id: 'iso',  x: 4, y: 1.33, text: 'Isocitrate' },
        { id: 'akg',  x: 4, y: 2.67, text: 'α-Ketoglutarate' },
        { id: 'scoa', x: 3, y: 4,    text: 'Succinyl-CoA' },
        { id: 'suc',  x: 1, y: 4,    text: 'Succinate' },
        { id: 'fum',  x: 0, y: 2.67, text: 'Fumarate' },
        { id: 'mal',  x: 0, y: 1.33, text: 'L-Malate' }
      ],
      edges: [
        ['acoa', 'cit'],
        ['oaa', 'cit', 'Citrate synthase'],
        ['cit', 'iso', 'Aconitase'],
        ['iso', 'akg', 'Isocitrate DH'],
        ['akg', 'scoa', 'α-KG dehydrogenase'],
        ['scoa', 'suc', 'Succinyl-CoA synthetase'],
        ['suc', 'fum', 'Succinate DH'],
        ['fum', 'mal', 'Fumarase'],
        ['mal', 'oaa', 'Malate DH']
      ],
      blanks: ['cit', 'iso', 'akg', 'scoa', 'suc', 'fum', 'mal', 'oaa'] },
    { id: 'pdh', title: 'Pyruvate dehydrogenase complex',
      w: 5, h: 3,
      nodes: [
        { id: 'pyr',   x: 0, y: 0, text: 'Pyruvate', kind: 'oval' },
        { id: 'hetpp', x: 2, y: 0, text: 'Hydroxyethyl-TPP' },
        { id: 'aclip', x: 4, y: 0, text: 'Acetyl-lipoyl (reduced, E2)' },
        { id: 'acoa',  x: 4, y: 1.5, text: 'Acetyl-CoA', kind: 'oval' },
        { id: 'redl',  x: 2, y: 2, text: 'Reduced lipoyl (dithiol)' },
        { id: 'fadh',  x: 1, y: 2, text: 'FADH_2_ (on E3)' },
        { id: 'nadh',  x: 0, y: 2, text: 'NADH', kind: 'oval' }
      ],
      edges: [
        ['pyr', 'hetpp', 'E1 (TPP), −CO_2_'],
        ['hetpp', 'aclip', 'E1: oxidation'],
        ['aclip', 'acoa', 'E2 + CoA-SH'],
        ['aclip', 'redl'],
        ['redl', 'fadh', 'E3 (FAD)'],
        ['fadh', 'nadh', 'NAD^+^']
      ],
      blanks: ['hetpp', 'aclip', 'acoa', 'redl', 'fadh', 'nadh'] }
  ]
});

/* ---------- 3. TABLE: the eight enzymes ---------- */
MDK.registerDeck({
  id: 'ch16-enzymes', subject: 'biochem', chapter: 16, type: 'table',
  title: 'שמונת האנזימים של מעגל קרבס', subtitle: 'תגובה, קופקטור ותוצר שימור אנרגיה',
  source: 'Lehninger 8th ed., §16.2, Fig. 16-7, Fig. 16-14', pages: '2103-2130',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'rx', label: 'Reaction' },
         { id: 'cof', label: 'Cofactor / electron acceptor' }, { id: 'prod', label: 'Energy-conserving product' }],
  items: [
    { id: 's1', cells: { enz: 'Citrate synthase', rx: 'Acetyl-CoA + oxaloacetate → citrate (aldol condensation)', cof: 'None (thioester hydrolysis drives it)', prod: 'None' } },
    { id: 's2', cells: { enz: 'Aconitase', rx: 'Citrate → isocitrate, via cis-aconitate', cof: 'Iron-sulfur center', prod: 'None' } },
    { id: 's3', cells: { enz: 'Isocitrate dehydrogenase', rx: 'Isocitrate → α-ketoglutarate + CO_2_', cof: ['NAD^+^', 'Mn^2+^'], prod: 'NADH' } },
    { id: 's4', cells: { enz: 'α-Ketoglutarate dehydrogenase complex', rx: 'α-Ketoglutarate → succinyl-CoA + CO_2_', cof: ['NAD^+^', 'TPP, lipoate, CoA, FAD'], prod: 'NADH' } },
    { id: 's5', cells: { enz: 'Succinyl-CoA synthetase', rx: 'Succinyl-CoA → succinate', cof: 'GDP (or ADP) + P_i_', prod: 'GTP (or ATP)' } },
    { id: 's6', cells: { enz: 'Succinate dehydrogenase', rx: 'Succinate → fumarate', cof: 'FAD (covalently bound), Fe-S clusters', prod: 'FADH_2_' } },
    { id: 's7', cells: { enz: 'Fumarase', rx: 'Fumarate + H_2_O → L-malate', cof: 'None', prod: 'None' } },
    { id: 's8', cells: { enz: 'Malate dehydrogenase', rx: 'L-Malate → oxaloacetate', cof: 'NAD^+^', prod: 'NADH' } }
  ]
});

/* ---------- 4. PAIRS: PDH complex ---------- */
MDK.registerDeck({
  id: 'ch16-pdh', subject: 'biochem', chapter: 16, type: 'pairs',
  title: 'קומפלקס פירובט דהידרוגנאז', subtitle: 'E1, E2, E3, חמשת הקופקטורים והרגולציה',
  source: 'Lehninger 8th ed., §16.1, §16.4, Fig. 16-3, 16-5, 16-6', pages: '2091-2101, 2142-2146',
  draft: true,
  labels: { a: 'Component', b: 'Role' },
  items: [
    { id: 'e1', a: 'E1', b: 'Pyruvate dehydrogenase; bound TPP; decarboxylates pyruvate (slowest, rate-limiting step)' },
    { id: 'e2', a: 'E2', b: 'Dihydrolipoyl transacetylase; lipoyllysyl arm; central core (24-60 copies); makes acetyl-CoA' },
    { id: 'e3', a: 'E3', b: 'Dihydrolipoyl dehydrogenase; tightly bound FAD; regenerates oxidized lipoate' },
    { id: 'tpp', a: 'Thiamine pyrophosphate (TPP)', b: 'Vitamin thiamine; bound to E1; carries the hydroxyethyl group' },
    { id: 'lip', a: 'Lipoate', b: 'Lys-linked arm on E2; carries electrons and the acetyl group (disulfide / dithiol)' },
    { id: 'coa', a: 'Coenzyme A', b: 'Vitamin pantothenate; carrier of the activated acyl group' },
    { id: 'fad', a: 'FAD', b: 'Vitamin riboflavin; prosthetic group of E3; accepts electrons from lipoyl' },
    { id: 'nad', a: 'NAD^+^', b: 'Vitamin niacin; final electron acceptor, forms NADH' },
    { id: 'kin', a: 'PDH kinase', b: 'Phosphorylates Ser of E1, inactivating the complex; activated by ATP, NADH, acetyl-CoA' },
    { id: 'pho', a: 'PDH phosphatase', b: 'Removes the phosphoryl group from E1, reactivating the complex' },
    { id: 'mpc', a: 'Mitochondrial pyruvate carrier', b: 'H^+^-coupled symporter that brings pyruvate into the matrix' },
    { id: 'chan', a: 'Substrate channeling', b: 'Intermediates stay on the complex via the swinging lipoyllysyl arm of E2' },
    { id: 'ox', a: 'Overall PDH reaction', b: 'Irreversible oxidative decarboxylation: pyruvate → acetyl-CoA + CO_2_ + NADH' }
  ]
});

/* ---------- 5. SORT: reaction types ---------- */
MDK.registerDeck({
  id: 'ch16-reaction-types', subject: 'biochem', chapter: 16, type: 'sort',
  title: 'סוגי התגובות במעגל', subtitle: 'מיינו כל אנזים לפי סוג התגובה שהוא מזרז',
  source: 'Lehninger 8th ed., Fig. 16-7 (step descriptions), §16.1', pages: '2092, 2103',
  draft: true,
  groups: { odc: 'Oxidative decarboxylation', dh: 'Dehydrogenation (no CO_2_ lost)', hyd: 'Dehydration / hydration', other: 'Aldol condensation or substrate-level phosphorylation' },
  items: [
    { id: 'idh', text: 'Isocitrate dehydrogenase', group: 'odc' },
    { id: 'akgdh', text: 'α-Ketoglutarate dehydrogenase complex', group: 'odc' },
    { id: 'pdhc', text: 'Pyruvate dehydrogenase complex', group: 'odc' },
    { id: 'sdh', text: 'Succinate dehydrogenase', group: 'dh' },
    { id: 'mdh', text: 'Malate dehydrogenase', group: 'dh' },
    { id: 'acon', text: 'Aconitase', group: 'hyd' },
    { id: 'fum', text: 'Fumarase', group: 'hyd' },
    { id: 'cs', text: 'Citrate synthase', group: 'other' },
    { id: 'scs', text: 'Succinyl-CoA synthetase', group: 'other' }
  ]
});

/* ---------- 6. TABLE: regulation ---------- */
MDK.registerDeck({
  id: 'ch16-regulation', subject: 'biochem', chapter: 16, type: 'table',
  title: 'רגולציה של מעגל קרבס ו-PDH', subtitle: 'מעכבים ומפעילים לכל אנזים',
  source: 'Lehninger 8th ed., §16.4, Fig. 16-18, 16-19; §16.3 (pyruvate carboxylase)', pages: '2136, 2142-2149',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'inh', label: 'Inhibited by' }, { id: 'act', label: 'Activated by' }],
  items: [
    { id: 'pdh', cells: { enz: 'PDH complex', inh: ['ATP', 'Acetyl-CoA', 'NADH', 'Long-chain fatty acids'], act: ['AMP', 'CoA', 'NAD^+^', 'Ca^2+^ (muscle)'] } },
    { id: 'kinase', cells: { enz: 'PDH kinase', inh: ['ADP', 'NAD^+^', 'Pyruvate', 'Dichloroacetate (DCA, in the lab)'], act: ['ATP', 'NADH', 'Acetyl-CoA'] } },
    { id: 'cs', cells: { enz: 'Citrate synthase', inh: ['ATP', 'Citrate', 'Succinyl-CoA'], act: 'ADP' } },
    { id: 'idh', cells: { enz: 'Isocitrate dehydrogenase', inh: ['ATP', 'NADH (high [NADH]/[NAD^+^])'], act: 'Ca^2+^ (muscle)' } },
    { id: 'akgdh', cells: { enz: 'α-Ketoglutarate dehydrogenase complex', inh: ['Succinyl-CoA', 'NADH (high [NADH]/[NAD^+^])'], act: 'Ca^2+^ (muscle)' } },
    { id: 'pc', cells: { enz: 'Pyruvate carboxylase', inh: '—', act: 'Acetyl-CoA (virtually inactive without it)' } }
  ]
});

/* ---------- 7. PAIRS: hub and anaplerotic reactions ---------- */
MDK.registerDeck({
  id: 'ch16-hub', subject: 'biochem', chapter: 16, type: 'pairs',
  title: 'מרכז המטבוליזם ותגובות אנאפלרוטיות', subtitle: 'טבלה 16-2 ותפקידי המעגל באנבוליזם',
  source: 'Lehninger 8th ed., §16.3, Table 16-2, Fig. 16-15', pages: '2134-2141',
  draft: true,
  labels: { a: 'Term', b: 'Description' },
  items: [
    { id: 'amph', a: 'Amphibolic pathway', b: 'Serves in both catabolic and anabolic processes (the citric acid cycle)' },
    { id: 'anap', a: 'Anaplerotic reactions', b: 'Replenish cycle intermediates; convert pyruvate or PEP to oxaloacetate or malate' },
    { id: 'pcx', a: 'Pyruvate carboxylase', b: 'Pyruvate + HCO_3_^−^ + ATP → oxaloacetate; liver, kidney (most important)' },
    { id: 'pepck', a: 'PEP carboxykinase', b: 'PEP + CO_2_ + GDP → oxaloacetate + GTP; heart, skeletal muscle' },
    { id: 'pepc', a: 'PEP carboxylase', b: 'PEP + HCO_3_^−^ → oxaloacetate + P_i_; higher plants, yeast, bacteria' },
    { id: 'malic', a: 'Malic enzyme', b: 'Pyruvate + HCO_3_^−^ + NAD(P)H → malate + NAD(P)^+^; eukaryotes, bacteria' },
    { id: 'biotin', a: 'Biotin', b: 'Prosthetic group of pyruvate carboxylase; carries activated CO_2_' },
    { id: 'acoa', a: 'Acetyl-CoA', b: 'Positive allosteric modulator of pyruvate carboxylase' },
    { id: 'oaa', a: 'Oxaloacetate (anabolic use)', b: 'Precursor of aspartate (transamination) and of glucose (gluconeogenesis)' },
    { id: 'akg', a: 'α-Ketoglutarate (anabolic use)', b: 'Precursor of glutamate by transamination' },
    { id: 'scoa', a: 'Succinyl-CoA (anabolic use)', b: 'Central intermediate in synthesis of the porphyrin ring of heme' },
    { id: 'glx', a: 'Glyoxylate cycle', b: 'Bacteria, plants, fungi, protists: acetate → oxaloacetate, bypassing both decarboxylations' },
    { id: 'noglc', a: 'Acetate to glucose in animals', b: 'Not possible: no net conversion of acetyl-CoA to oxaloacetate' }
  ]
});

/* ---------- 8. PAIRS: yields ---------- */
MDK.registerDeck({
  id: 'ch16-yields', subject: 'biochem', chapter: 16, type: 'pairs',
  title: 'תפוקת המעגל', subtitle: 'תוצרים לכל סיבוב ותפוקת ATP',
  source: 'Lehninger 8th ed., Fig. 16-14, Table 16-1, §16.2', pages: '2129-2133',
  draft: true,
  labels: { a: 'Quantity', b: 'Value' },
  items: [
    { id: 'nadh', a: 'NADH per turn of the cycle', b: '3' },
    { id: 'fadh', a: 'FADH_2_ per turn of the cycle', b: '1' },
    { id: 'gtp', a: 'GTP or ATP per turn of the cycle', b: '1' },
    { id: 'co2', a: 'CO_2_ released per turn', b: '2 (steps 3 and 4)' },
    { id: 'nadhatp', a: 'ATP per NADH oxidized', b: 'About 2.5' },
    { id: 'fadhatp', a: 'ATP per FADH_2_ oxidized', b: 'About 1.5' },
    { id: 'glucose', a: 'ATP per glucose, complete oxidation', b: '30-32 (as many as 32)' },
    { id: 'anaer', a: 'ATP per glucose, glycolysis only', b: '2' },
    { id: 'irrev', a: 'Essentially irreversible cycle steps', b: 'Steps 1, 3 and 4 (citrate synthase, isocitrate DH, α-KG DH)' },
    { id: 'steps', a: 'Oxidation steps in the cycle', b: 'Four of the eight steps' }
  ]
});

/* ---------- 9. PAIRS: facts and clinical links ---------- */
MDK.registerDeck({
  id: 'ch16-clinical', subject: 'biochem', chapter: 16, type: 'pairs',
  title: 'מעכבים, חסרים ומחלות', subtitle: 'עובדות קליניות מפרק 16',
  source: 'Lehninger 8th ed., §16.1-16.4, Box 16-1', pages: '2100, 2112-2113, 2123, 2146-2151',
  draft: true,
  labels: { a: 'Term', b: 'Fact' },
  items: [
    { id: 'beri', a: 'Beriberi', b: 'Thiamine deficiency; loss of neural function (brain depends on pyruvate oxidation)' },
    { id: 'malon', a: 'Malonate', b: 'Competitive inhibitor of succinate dehydrogenase; blocks the cycle' },
    { id: 'dca', a: 'Dichloroacetate (DCA)', b: 'Inhibits PDH kinase, so stimulates pyruvate oxidation' },
    { id: 'sdh', a: 'Succinate dehydrogenase defects', b: 'Tumors of the adrenal gland (pheochromocytomas)' },
    { id: 'fumt', a: 'Fumarase mutations', b: 'Tumors of smooth muscle (leiomyomas) and kidney' },
    { id: 'idhm', a: 'Mutant isocitrate DH (gliomas)', b: 'Converts α-ketoglutarate to 2-hydroxyglutarate' },
    { id: 'onco', a: 'Oncometabolites', b: 'Lactate and succinate; accumulate in tumor cells, act via GPCRs' },
    { id: 'aconm', a: 'Cytosolic aconitase (apo-form)', b: 'Moonlights as iron regulatory protein 1 (IRP1) when iron is low' },
    { id: 'sdhloc', a: 'Succinate dehydrogenase location', b: 'Integral protein of the inner mitochondrial membrane' },
    { id: 'idhn', a: 'NADP-dependent isocitrate DH', b: 'Mitochondrial matrix and cytosol; main role is generating NADPH' },
    { id: 'loc', a: 'Site of the cycle in eukaryotes', b: 'Mitochondria (in most bacteria: the cytosol)' },
    { id: 'cit', a: 'Citrate (as regulator)', b: 'Allosteric inhibitor of phosphofructokinase-1 and of citrate synthase' }
  ]
});
