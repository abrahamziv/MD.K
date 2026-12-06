/* Biochemistry, Lehninger chapter 17: Fatty Acid Catabolism. See docs/FORMATS.md.
   Sources: sections 17.1-17.3, Fig. 17-1, 17-2, 17-4, 17-6, 17-8, 17-12, 17-13, 17-14, 17-16, 17-17, Table 17-1.
   Book PDF pages 2179-2249. */

/* ---------- 1. ORDER ---------- */
MDK.registerDeck({
  id: 'ch17-order', subject: 'biochem', chapter: 17, type: 'order',
  title: 'סדר התהליכים בקטבוליזם של חומצות שומן', subtitle: 'β-חמצון, שאטל הקרניטין, גופי קטון ועוד',
  source: 'Lehninger 8th ed., §17.1-17.3, Fig. 17-4, 17-6, 17-8, 17-12, 17-16, 17-17', pages: '2183-2248',
  draft: true,
  items: [
    { id: 'beta', title: 'One pass of β oxidation (saturated acyl-CoA)',
      note: 'Four reactions remove one acetyl-CoA from the carboxyl end',
      steps: ['Fatty acyl–CoA', 'trans-Δ^2^-Enoyl-CoA', 'L-β-Hydroxyacyl-CoA', 'β-Ketoacyl-CoA', 'Acetyl-CoA + acyl-CoA (2 C shorter)'] },
    { id: 'beta-enz', title: 'β-Oxidation enzymes in order',
      steps: ['Acyl-CoA dehydrogenase', 'Enoyl-CoA hydratase', 'β-Hydroxyacyl-CoA dehydrogenase', 'Thiolase (acyl-CoA acetyltransferase)'] },
    { id: 'shuttle', title: 'Entry of a long-chain fatty acid into mitochondria',
      steps: ['Fatty acyl–CoA synthetase forms fatty acyl–CoA (outer membrane)',
              'CAT1 transfers the acyl group from CoA to carnitine',
              'Acyl-carnitine crosses the inner membrane via the cotransporter',
              'CAT2 transfers the acyl group back to CoA in the matrix',
              'Carnitine returns to the intermembrane space'] },
    { id: 'digest', title: 'Dietary fat: from intestine to tissues',
      steps: ['Bile salts emulsify fat into mixed micelles', 'Intestinal lipases release free fatty acids and monoacylglycerols',
              'Epithelial cells re-form triacylglycerols', 'Packaged into chylomicrons (apoB-48)',
              'Lipoprotein lipase (activated by apoC-II) hydrolyzes triacylglycerols', 'Fatty acids taken up by muscle or adipose tissue'] },
    { id: 'mobilize', title: 'Mobilization of triacylglycerols in adipocytes',
      steps: ['Glucagon or epinephrine binds its receptor', 'Adenylyl cyclase makes cAMP', 'PKA is activated',
              'PKA phosphorylates HSL and perilipin', 'Lipases release fatty acids and glycerol', 'Fatty acids travel in the blood bound to serum albumin'] },
    { id: 'glycerol', title: 'Entry of glycerol into glycolysis',
      steps: ['Glycerol', 'Glycerol 3-phosphate', 'Dihydroxyacetone phosphate', 'Glyceraldehyde 3-phosphate'] },
    { id: 'ketone-syn', title: 'Ketone body formation in liver mitochondria',
      steps: ['2 Acetyl-CoA', 'Acetoacetyl-CoA', 'β-Hydroxy-β-methylglutaryl-CoA (HMG-CoA)', 'Acetoacetate', 'D-β-Hydroxybutyrate'] },
    { id: 'ketone-use', title: 'D-β-Hydroxybutyrate as a fuel (extrahepatic tissues)',
      steps: ['D-β-Hydroxybutyrate', 'Acetoacetate', 'Acetoacetyl-CoA', '2 Acetyl-CoA (enter the citric acid cycle)'] },
    { id: 'propionyl', title: 'Propionyl-CoA from odd-number fatty acids',
      steps: ['Propionyl-CoA', 'D-Methylmalonyl-CoA', 'L-Methylmalonyl-CoA', 'Succinyl-CoA'] }
  ]
});

/* ---------- 2. DIAGRAM ---------- */
MDK.registerDeck({
  id: 'ch17-diagram', subject: 'biochem', chapter: 17, type: 'diagram',
  title: 'דיאגרמות: קרניטין, β-חמצון וגופי קטון', subtitle: 'השלימו את התוצרים והחיצים',
  source: 'Lehninger 8th ed., Fig. 17-6, 17-8, 17-16', pages: '2193-2195, 2200-2203, 2242-2244',
  draft: true,
  items: [
    { id: 'carnitine', title: 'The carnitine shuttle',
      w: 5, h: 3,
      nodes: [
        { id: 'fa',   x: 0, y: 0, text: 'Fatty acid', kind: 'oval' },
        { id: 'cyt',  x: 2, y: 0, text: 'Fatty acyl–CoA (cytosol)' },
        { id: 'ims',  x: 4, y: 0, text: 'Fatty acyl–carnitine (outer)' },
        { id: 'mat',  x: 4, y: 2, text: 'Fatty acyl–carnitine (matrix)' },
        { id: 'mcoa', x: 2, y: 2, text: 'Fatty acyl–CoA (matrix)' },
        { id: 'box',  x: 0, y: 2, text: 'β oxidation', kind: 'oval' }
      ],
      edges: [
        ['fa', 'cyt', 'Acyl-CoA synthetase'],
        ['cyt', 'ims', 'CAT1 (+ carnitine)'],
        ['ims', 'mat', 'Cotransporter'],
        ['mat', 'mcoa', 'CAT2 (+ CoA)'],
        ['mcoa', 'box']
      ],
      blanks: ['cyt', 'ims', 'mat', 'mcoa', 'box'] },
    { id: 'beta-turn', title: 'One turn of β oxidation',
      w: 4, h: 4,
      nodes: [
        { id: 'acyl', x: 0, y: 0, text: 'Fatty acyl–CoA' },
        { id: 'enoyl', x: 3, y: 0, text: 'trans-Δ^2^-Enoyl-CoA' },
        { id: 'hyd', x: 3, y: 1.5, text: 'L-β-Hydroxyacyl-CoA' },
        { id: 'keto', x: 0, y: 1.5, text: 'β-Ketoacyl-CoA' },
        { id: 'ace', x: 3, y: 3, text: 'Acetyl-CoA', kind: 'oval' },
        { id: 'short', x: 0, y: 3, text: 'Acyl-CoA (2 C shorter)' }
      ],
      edges: [
        ['acyl', 'enoyl', 'Acyl-CoA dehydrogenase'],
        ['enoyl', 'hyd', 'Enoyl-CoA hydratase'],
        ['hyd', 'keto', 'β-Hydroxyacyl-CoA DH'],
        ['keto', 'ace', 'Thiolase + CoA-SH'],
        ['keto', 'short']
      ],
      blanks: ['enoyl', 'hyd', 'keto', 'ace', 'short'] },
    { id: 'ketone', title: 'Ketone body formation in the liver',
      w: 5, h: 4,
      nodes: [
        { id: 'a2', x: 0, y: 0, text: '2 Acetyl-CoA', kind: 'oval' },
        { id: 'aacoa', x: 2, y: 0, text: 'Acetoacetyl-CoA' },
        { id: 'hmg', x: 4, y: 0, text: 'HMG-CoA' },
        { id: 'aca', x: 4, y: 2, text: 'Acetoacetate' },
        { id: 'bhb', x: 2, y: 2, text: 'D-β-Hydroxybutyrate' },
        { id: 'act', x: 4, y: 3, text: 'Acetone', kind: 'oval' }
      ],
      edges: [
        ['a2', 'aacoa', 'Thiolase'],
        ['aacoa', 'hmg', 'HMG-CoA synthase'],
        ['hmg', 'aca', 'HMG-CoA lyase'],
        ['aca', 'bhb', 'D-β-HB dehydrogenase'],
        ['aca', 'act', 'Decarboxylation']
      ],
      blanks: ['aacoa', 'hmg', 'aca', 'bhb', 'act'] }
  ]
});

/* ---------- 3. TABLE: the four β-oxidation enzymes ---------- */
MDK.registerDeck({
  id: 'ch17-enzymes', subject: 'biochem', chapter: 17, type: 'table',
  title: 'ארבעת אנזימי β-חמצון', subtitle: 'תגובה, מקבל אלקטרונים ותגובה מקבילה במעגל קרבס',
  source: 'Lehninger 8th ed., §17.2, Fig. 17-8, Fig. 17-9', pages: '2200-2206',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'rx', label: 'Reaction' },
         { id: 'acc', label: 'Electron acceptor' }, { id: 'cac', label: 'Analogous citric acid cycle enzyme' }],
  items: [
    { id: 'st1', cells: { enz: 'Acyl-CoA dehydrogenase', rx: 'Acyl-CoA → trans-Δ^2^-enoyl-CoA', acc: 'FAD (then ETF)', cac: 'Succinate dehydrogenase' } },
    { id: 'st2', cells: { enz: 'Enoyl-CoA hydratase', rx: 'trans-Δ^2^-Enoyl-CoA + H_2_O → L-β-hydroxyacyl-CoA', acc: 'None (water added)', cac: 'Fumarase' } },
    { id: 'st3', cells: { enz: 'β-Hydroxyacyl-CoA dehydrogenase', rx: 'L-β-Hydroxyacyl-CoA → β-ketoacyl-CoA', acc: 'NAD^+^', cac: 'Malate dehydrogenase' } },
    { id: 'st4', cells: { enz: 'Thiolase (acyl-CoA acetyltransferase)', rx: 'β-Ketoacyl-CoA + CoA → acetyl-CoA + shortened acyl-CoA', acc: 'None (thiolysis by CoA)', cac: 'None' } }
  ]
});

/* ---------- 4. TABLE: ATP yield of palmitoyl-CoA ---------- */
MDK.registerDeck({
  id: 'ch17-yield', subject: 'biochem', chapter: 17, type: 'table',
  title: 'תפוקת ATP מפלמיטויל-CoA', subtitle: 'טבלה 17-1: חמצון מלא ל-CO2 ומים',
  source: 'Lehninger 8th ed., Table 17-1, Eq. 17-3 to 17-6', pages: '2207-2213',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'red', label: 'NADH or FADH_2_ formed' }, { id: 'atp', label: 'ATP ultimately formed' }],
  items: [
    { id: 'acdh', cells: { enz: 'Acyl-CoA dehydrogenase', red: '7 FADH_2_', atp: '10.5' } },
    { id: 'hadh', cells: { enz: 'β-Hydroxyacyl-CoA dehydrogenase', red: '7 NADH', atp: '17.5' } },
    { id: 'idh', cells: { enz: 'Isocitrate dehydrogenase', red: '8 NADH', atp: '20' } },
    { id: 'akg', cells: { enz: 'α-Ketoglutarate dehydrogenase', red: '8 NADH', atp: '20' } },
    { id: 'scs', cells: { enz: 'Succinyl-CoA synthetase', red: '— (GTP)', atp: '8' } },
    { id: 'sdh', cells: { enz: 'Succinate dehydrogenase', red: '8 FADH_2_', atp: '12' } },
    { id: 'mdh', cells: { enz: 'Malate dehydrogenase', red: '8 NADH', atp: '20' } },
    { id: 'tot', cells: { enz: 'Total (activation costs 2 ATP, net 106)', red: '—', atp: '108' } }
  ]
});

/* ---------- 5. PAIRS: digestion, transport, shuttle ---------- */
MDK.registerDeck({
  id: 'ch17-transport', subject: 'biochem', chapter: 17, type: 'pairs',
  title: 'הובלה, גיוס וכניסה למיטוכונדריה', subtitle: 'מונחים מסעיף 17.1',
  source: 'Lehninger 8th ed., §17.1, Fig. 17-1, 17-2, 17-6', pages: '2183-2196',
  draft: true,
  labels: { a: 'Term', b: 'Description' },
  items: [
    { id: 'bile', a: 'Bile salts', b: 'Amphipathic detergents; emulsify dietary fat into mixed micelles' },
    { id: 'chylo', a: 'Chylomicron', b: 'Lipoprotein; apoB-48 main protein; carries dietary triacylglycerols from the intestine' },
    { id: 'apoc2', a: 'Apolipoprotein C-II', b: 'Picked up from HDL by chylomicrons; activates lipoprotein lipase' },
    { id: 'lpl', a: 'Lipoprotein lipase', b: 'Extracellular, in capillaries; hydrolyzes triacylglycerols to fatty acids' },
    { id: 'peri', a: 'Perilipins', b: 'Coat lipid droplets; restrict access to the stored triacylglycerols' },
    { id: 'hsl', a: 'Hormone-sensitive lipase', b: 'Phosphorylated by PKA; converts diacylglycerols to monoacylglycerols' },
    { id: 'alb', a: 'Serum albumin', b: 'Carries free fatty acids in the blood; binds up to seven' },
    { id: 'gk', a: 'Glycerol kinase', b: 'Phosphorylates glycerol to glycerol 3-phosphate' },
    { id: 'acs', a: 'Fatty acyl–CoA synthetase', b: 'Outer mitochondrial membrane; fatty acid + CoA + ATP → fatty acyl–CoA + AMP + PP_i_' },
    { id: 'ppase', a: 'Inorganic pyrophosphatase', b: 'Hydrolyzes PP_i_, pulling fatty acid activation forward' },
    { id: 'cat1', a: 'Carnitine acyltransferase 1 (CAT1)', b: 'Outer membrane; acyl-CoA → acyl-carnitine; inhibited by malonyl-CoA' },
    { id: 'cot', a: 'Acyl-carnitine/carnitine cotransporter', b: 'Inner membrane; acyl-carnitine in, carnitine out' },
    { id: 'cat2', a: 'Carnitine acyltransferase 2 (CAT2)', b: 'Inner face of inner membrane; acyl-carnitine → acyl-CoA in the matrix' },
    { id: 'tfp', a: 'Trifunctional protein (TFP)', b: 'Inner membrane; hydratase, hydroxyacyl-CoA DH and thiolase for chains of 12+ carbons' }
  ]
});

/* ---------- 6. SORT: enzymes by pathway ---------- */
MDK.registerDeck({
  id: 'ch17-enzyme-sort', subject: 'biochem', chapter: 17, type: 'sort',
  title: 'מיון אנזימים לפי מסלול', subtitle: 'β-חמצון רגיל, בלתי רוויות וחומצות שומן אי-זוגיות',
  source: 'Lehninger 8th ed., §17.2, Fig. 17-8, 17-10, 17-11, 17-12', pages: '2200-2219',
  draft: true,
  groups: { std: 'Standard β oxidation', unsat: 'Extra enzymes: unsaturated fatty acids', odd: 'Extra enzymes: odd-number fatty acids' },
  items: [
    { id: 'acdh', text: 'Acyl-CoA dehydrogenase', group: 'std' },
    { id: 'ech', text: 'Enoyl-CoA hydratase', group: 'std' },
    { id: 'hadh', text: 'β-Hydroxyacyl-CoA dehydrogenase', group: 'std' },
    { id: 'thio', text: 'Thiolase', group: 'std' },
    { id: 'iso', text: 'Enoyl-CoA isomerase', group: 'unsat' },
    { id: 'dienoyl', text: '2,4-Dienoyl-CoA reductase', group: 'unsat' },
    { id: 'pcc', text: 'Propionyl-CoA carboxylase', group: 'odd' },
    { id: 'epi', text: 'Methylmalonyl-CoA epimerase', group: 'odd' },
    { id: 'mut', text: 'Methylmalonyl-CoA mutase', group: 'odd' }
  ]
});

/* ---------- 7. SORT: mitochondria vs peroxisomes ---------- */
MDK.registerDeck({
  id: 'ch17-organelles', subject: 'biochem', chapter: 17, type: 'sort',
  title: 'β-חמצון: מיטוכונדריה מול פרוקסיזום', subtitle: 'מיינו את התכונות לפי האברון',
  source: 'Lehninger 8th ed., §17.2, Fig. 17-14', pages: '2201-2203, 2232-2235',
  draft: true,
  groups: { mito: 'Mitochondrial β oxidation', perox: 'Peroxisomal β oxidation' },
  items: [
    { id: 'm1', text: 'Acyl-CoA dehydrogenase (FAD)', group: 'mito' },
    { id: 'm2', text: 'Electrons enter the respiratory chain', group: 'mito' },
    { id: 'm3', text: 'Major site in animal cells', group: 'mito' },
    { id: 'm4', text: 'Trifunctional protein (TFP)', group: 'mito' },
    { id: 'm5', text: 'Carnitine shuttle brings in long chains', group: 'mito' },
    { id: 'p1', text: 'Acyl-CoA oxidase', group: 'perox' },
    { id: 'p2', text: 'Electrons passed directly to O_2_', group: 'perox' },
    { id: 'p3', text: 'H_2_O_2_ cleaved by catalase', group: 'perox' },
    { id: 'p4', text: 'First-step energy lost as heat', group: 'perox' },
    { id: 'p5', text: 'Prefers very-long-chain acids (26:0)', group: 'perox' },
    { id: 'p6', text: 'Major site in plant cells', group: 'perox' },
    { id: 'p7', text: 'NADH exported to the cytosol', group: 'perox' }
  ]
});

/* ---------- 8. PAIRS: ketone bodies ---------- */
MDK.registerDeck({
  id: 'ch17-ketone', subject: 'biochem', chapter: 17, type: 'pairs',
  title: 'גופי קטון', subtitle: 'ייצור, ניצול ומצבי עודף',
  source: 'Lehninger 8th ed., §17.3, Fig. 17-16, 17-17, 17-18', pages: '2240-2249',
  draft: true,
  labels: { a: 'Term', b: 'Description' },
  items: [
    { id: 'ketones', a: 'Ketone bodies', b: 'Acetone, acetoacetate and D-β-hydroxybutyrate' },
    { id: 'acetone', a: 'Acetone', b: 'Made in smaller amounts; exhaled; from decarboxylation of acetoacetate' },
    { id: 'aca', a: 'Acetoacetate', b: 'Formed from HMG-CoA in liver; exported to extrahepatic tissues as fuel' },
    { id: 'bhb', a: 'D-β-Hydroxybutyrate', b: 'Made from acetoacetate by a mitochondrial dehydrogenase; exported as fuel' },
    { id: 'hmgsyn', a: 'HMG-CoA lyase', b: 'Cleaves HMG-CoA to acetoacetate + acetyl-CoA; only in the mitochondrial matrix' },
    { id: 'thioph', a: 'β-Ketoacyl-CoA transferase', b: 'Thiophorase; CoA from succinyl-CoA to acetoacetate; absent from liver' },
    { id: 'liver', a: 'Liver', b: 'Producer of ketone bodies but not a consumer' },
    { id: 'brain', a: 'Brain in starvation', b: 'Adapts to acetoacetate and D-β-hydroxybutyrate; cannot use fatty acids' },
    { id: 'why', a: 'Why liver exports ketone bodies', b: 'Frees coenzyme A so β oxidation can continue' },
    { id: 'ketosis', a: 'Ketoacidosis', b: 'Ketosis with acidosis; lowers blood pH; seen in untreated diabetes and starvation' },
    { id: 'breath', a: 'Acetone on the breath', b: 'Characteristic odor; sometimes useful in diagnosing diabetes' }
  ]
});

/* ---------- 9. PAIRS: regulation ---------- */
MDK.registerDeck({
  id: 'ch17-regulation', subject: 'biochem', chapter: 17, type: 'pairs',
  title: 'רגולציה של חמצון חומצות שומן', subtitle: 'מלוניל-CoA, ACC, הורמונים ו-PPARα',
  source: 'Lehninger 8th ed., §17.2, Fig. 17-13', pages: '2227-2231',
  draft: true,
  labels: { a: 'Factor', b: 'Effect' },
  items: [
    { id: 'malonyl', a: 'Malonyl-CoA', b: 'First intermediate of fatty acid synthesis; inhibits CAT1' },
    { id: 'acc', a: 'Acetyl-CoA carboxylase (ACC)', b: 'Makes malonyl-CoA; active when dephosphorylated' },
    { id: 'insulin', a: 'Insulin', b: 'Activates ACC via a protein phosphatase; fatty acid entry blocked' },
    { id: 'glucagon', a: 'Glucagon', b: 'Activates PKA, which phosphorylates and inactivates ACC' },
    { id: 'ampk', a: 'AMP kinase (AMPK)', b: 'Activated by high [AMP]; phosphorylates and inactivates ACC' },
    { id: 'nadh', a: 'High [NADH]/[NAD^+^]', b: 'Inhibits β-hydroxyacyl-CoA dehydrogenase' },
    { id: 'acoa', a: 'High acetyl-CoA', b: 'Inhibits thiolase' },
    { id: 'ppar', a: 'PPARα', b: 'Transcription factor; turns on genes for fatty acid oxidation' },
    { id: 'rate', a: 'Rate-limiting step', b: 'Carnitine-mediated entry of fatty acyl groups into mitochondria' }
  ]
});

/* ---------- 10. PAIRS: special cases and diseases ---------- */
MDK.registerDeck({
  id: 'ch17-special', subject: 'biochem', chapter: 17, type: 'pairs',
  title: 'מקרים מיוחדים ומחלות', subtitle: 'חומצות שומן בלתי רוויות, אי-זוגיות, מסועפות',
  source: 'Lehninger 8th ed., §17.2, Fig. 17-10 to 17-12, 17-15, Box 17-2', pages: '2212-2239',
  draft: true,
  labels: { a: 'Term', b: 'Description' },
  items: [
    { id: 'iso', a: 'Δ^3^,Δ^2^-Enoyl-CoA isomerase', b: 'Converts cis-Δ^3^-enoyl-CoA to trans-Δ^2^-enoyl-CoA' },
    { id: 'dien', a: '2,4-Dienoyl-CoA reductase', b: 'NADPH-dependent; needed for polyunsaturated fatty acids such as linoleate' },
    { id: 'oleate', a: 'Oleate, 18:1(Δ^9^)', b: 'Yields nine acetyl-CoA; needs enoyl-CoA isomerase' },
    { id: 'pcc', a: 'Propionyl-CoA carboxylase', b: 'Biotin enzyme; propionyl-CoA → D-methylmalonyl-CoA' },
    { id: 'mut', a: 'Methylmalonyl-CoA mutase', b: 'Needs coenzyme B_12_; L-methylmalonyl-CoA → succinyl-CoA' },
    { id: 'b12', a: 'Coenzyme B_12_', b: '5′-Deoxyadenosylcobalamin; derived from vitamin B_12_; contains cobalt' },
    { id: 'pern', a: 'Pernicious anemia', b: 'Poor B_12_ absorption: lack of intrinsic factor' },
    { id: 'alpha', a: 'α Oxidation', b: 'Peroxisomes; removes one carbon from the carboxyl end of phytanic acid' },
    { id: 'phyt', a: 'Phytanic acid', b: 'Branched fatty acid with a methyl on the β carbon; cannot undergo β oxidation' },
    { id: 'ref', a: 'Refsum disease', b: 'Defect in phytanoyl-CoA hydroxylase; phytanic acid accumulates' },
    { id: 'zell', a: 'Zellweger syndrome', b: 'Unable to make peroxisomes' },
    { id: 'xald', a: 'X-linked adrenoleukodystrophy', b: 'Peroxisomes fail to oxidize very-long-chain fatty acids' },
    { id: 'mcad', a: 'MCAD deficiency', b: 'Most common fatty acid oxidation defect; hypoglycemia, fatty liver, coma' },
    { id: 'prop', a: 'Propionic acidemia', b: 'Propionyl-CoA carboxylase deficiency; propionate acidifies blood and urine' }
  ]
});
