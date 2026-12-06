/* Biochemistry, Lehninger 8th ed., chapter 18: Amino Acid Oxidation and the Production of Urea.
   All facts checked against the chapter text and figure/table page images (PDF pages in `pages`). See docs/FORMATS.md. */

/* ---------- 18.1 / 18.2: forms of nitrogen excretion and the carriers of amino groups ---------- */
MDK.registerDeck({
  id: 'ch18-nitrogen', subject: 'biochem', chapter: 18, type: 'pairs',
  title: 'פינוי חנקן ונשאי קבוצות אמינו', subtitle: 'ammonotelic / ureotelic / uricotelic ומובילי אמוניה',
  source: 'Lehninger 8th ed., §18.1–18.2, Fig. 18-2, Fig. 18-8, Fig. 18-9',
  pages: '2266-2288',
  draft: true,
  labels: { a: 'Term', b: 'Role / description' },
  items: [
    { id: 'ammono', a: 'Ammonotelic', b: 'Excrete amino nitrogen as ammonia (most aquatic species, e.g. bony fishes)' },
    { id: 'ureo',   a: 'Ureotelic',   b: 'Excrete amino nitrogen as urea (most terrestrial animals)' },
    { id: 'urico',  a: 'Uricotelic',  b: 'Excrete amino nitrogen as uric acid (birds and reptiles)' },
    { id: 'plants', a: 'Plants',      b: 'Recycle virtually all amino groups; excrete nitrogen only in rare circumstances' },
    { id: 'glu',    a: 'Glutamate',   b: 'General collection point for amino groups; deaminated in liver mitochondria' },
    { id: 'gln',    a: 'Glutamine',   b: 'Carries ammonia in the blood from extrahepatic tissues to the liver' },
    { id: 'ala',    a: 'Alanine',     b: 'Carries amino groups (and pyruvate carbon) from skeletal muscle to the liver' },
    { id: 'akg',    a: 'α-Ketoglutarate', b: 'Main acceptor of α-amino groups in transamination; becomes glutamate' },
    { id: 'asp',    a: 'Aspartate',   b: 'Donates the second nitrogen of urea (argininosuccinate synthetase reaction)' },
    { id: 'cp',     a: 'Carbamoyl phosphate', b: 'Form in which the first nitrogen of urea enters the urea cycle (matrix)' },
    { id: 'liver',  a: 'Liver',       b: 'Site where urea production occurs almost exclusively' },
    { id: 'krebs',  a: 'Krebs and Henseleit', b: 'Discovered the urea cycle in 1932' }
  ]
});

/* ---------- enzymes of amino group metabolism ---------- */
MDK.registerDeck({
  id: 'ch18-amino-enzymes', subject: 'biochem', chapter: 18, type: 'table',
  title: 'אנזימים של חילוף קבוצות אמינו', subtitle: 'טרנסאמינציה, דה-אמינציה, גלוטמין',
  source: 'Lehninger 8th ed., §18.1, Figs 18-4 to 18-9',
  pages: '2272-2286',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'rx', label: 'Reaction / role' }, { id: 'note', label: 'Cofactor, location or regulation' }],
  items: [
    { id: 'aminotransf', cells: { enz: 'Aminotransferases (transaminases)',
        rx: 'α-Amino group of an amino acid → α-ketoglutarate, giving an α-keto acid + glutamate',
        note: 'Pyridoxal phosphate (PLP); freely reversible (K ≈ 1.0); Ping-Pong mechanism' } },
    { id: 'gdh', cells: { enz: 'L-Glutamate dehydrogenase',
        rx: 'Glutamate → α-ketoglutarate + NH_4_^+^ (oxidative deamination)',
        note: 'Mitochondrial matrix; NAD^+^ or NADP^+^; activated by ADP, inhibited by GTP' } },
    { id: 'gs', cells: { enz: 'Glutamine synthetase',
        rx: 'Glutamate + NH_3_ → glutamine, via a γ-glutamyl phosphate intermediate',
        note: 'Requires ATP (two steps); in the brain only in astrocytes' } },
    { id: 'gase', cells: { enz: 'Glutaminase',
        rx: 'Glutamine → glutamate + NH_4_^+^',
        note: 'Mitochondria of intestine, liver and kidney' } },
    { id: 'alt', cells: { enz: 'Alanine aminotransferase',
        rx: 'Pyruvate + glutamate ⇌ alanine + α-ketoglutarate (glucose-alanine cycle)',
        note: 'Also called glutamate-pyruvate transaminase (GPT)' } },
    { id: 'aat', cells: { enz: 'Aspartate aminotransferase',
        rx: 'Transfers amino groups between glutamate and aspartate (oxaloacetate)',
        note: 'Also called glutamate-oxaloacetate transaminase (GOT)' } }
  ]
});

/* ---------- the urea cycle enzymes ---------- */
MDK.registerDeck({
  id: 'ch18-urea-enzymes', subject: 'biochem', chapter: 18, type: 'table',
  title: 'אנזימי מחזור האוריאה', subtitle: 'אנזים, תא ופעולה',
  source: 'Lehninger 8th ed., §18.2, Figs 18-10, 18-11',
  pages: '2291-2294',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'loc', label: 'Compartment' }, { id: 'rx', label: 'Reaction' }],
  items: [
    { id: 'cps', cells: { enz: 'Carbamoyl phosphate synthetase I', loc: 'Mitochondrial matrix',
        rx: 'NH_4_^+^ + HCO_3_^−^ + 2 ATP → carbamoyl phosphate (allosterically activated by N-acetylglutamate)' } },
    { id: 'otc', cells: { enz: 'Ornithine transcarbamoylase', loc: 'Mitochondrial matrix',
        rx: 'Carbamoyl phosphate + ornithine → citrulline + P_i_' } },
    { id: 'ass', cells: { enz: 'Argininosuccinate synthetase', loc: 'Cytosol',
        rx: 'Citrulline + aspartate + ATP → argininosuccinate, via citrullyl-AMP' } },
    { id: 'asl', cells: { enz: 'Argininosuccinase', loc: 'Cytosol',
        rx: 'Argininosuccinate → arginine + fumarate (the only reversible step)' } },
    { id: 'arg', cells: { enz: 'Arginase', loc: 'Cytosol',
        rx: 'Arginine + H_2_O → urea + ornithine' } }
  ]
});

/* ---------- sequences ---------- */
MDK.registerDeck({
  id: 'ch18-orders', subject: 'biochem', chapter: 18, type: 'order',
  title: 'סדר השלבים: אוריאה ואמוניה', subtitle: 'מחזור האוריאה, מחזור גלוקוז-אלנין, הפיכת גלוטמין',
  source: 'Lehninger 8th ed., §18.1–18.2, Figs 18-3, 18-8, 18-9, 18-10',
  pages: '2269-2295',
  draft: true,
  items: [
    { id: 'urea-enzymes', title: 'Urea cycle: enzymes in order',
      steps: ['Carbamoyl phosphate synthetase I', 'Ornithine transcarbamoylase', 'Argininosuccinate synthetase', 'Argininosuccinase', 'Arginase'],
      note: 'שני הראשונים במטריקס המיטוכונדריה, שלושת האחרונים בציטוזול' },
    { id: 'urea-compounds', title: 'Urea cycle: path of the nitrogen-carrying intermediates',
      steps: ['Carbamoyl phosphate', 'Citrulline', 'Argininosuccinate', 'Arginine', 'Urea'],
      note: 'האורניתין מתחדש בשלב האחרון' },
    { id: 'glucose-alanine', title: 'Glucose-alanine cycle',
      steps: ['Glucose (muscle)', 'Pyruvate (muscle)', 'Alanine (muscle)', 'Alanine (blood)', 'Alanine (liver)', 'Pyruvate (liver)', 'Glucose (liver)', 'Glucose (blood)'],
      note: 'מהשריר לכבד וחזרה' },
    { id: 'transdeamination', title: 'Transdeamination in the liver',
      steps: ['Aminotransferase (PLP): amino group → α-ketoglutarate', 'Glutamate formed in the cytosol', 'Glutamate transported into mitochondria',
              'Glutamate dehydrogenase: oxidative deamination', 'NH_4_^+^ released in the matrix', 'NH_4_^+^ + HCO_3_^−^ → carbamoyl phosphate'] },
    { id: 'glutamine-route', title: 'Ammonia transport as glutamine',
      steps: ['Free NH_3_ in an extrahepatic tissue', 'Glutamate + ATP → γ-glutamyl phosphate + ADP', 'γ-Glutamyl phosphate + NH_3_ → glutamine + P_i_',
              'Glutamine carried in the blood to the liver', 'Glutaminase: glutamine → glutamate + NH_4_^+^'],
      note: 'שלב 2–3: glutamine synthetase; שלב 5 במיטוכונדריה' },
    { id: 'digestion', title: 'Degradation of dietary protein',
      steps: ['Gastrin secreted in response to protein', 'Parietal cells secrete HCl; chief cells secrete pepsinogen', 'Pepsinogen → pepsin (autocatalytic, low pH)',
              'Pepsin cleaves polypeptides into smaller peptides', 'Enteropeptidase converts trypsinogen to trypsin', 'Trypsin and chymotrypsin hydrolyze the peptides further',
              'Free amino acids enter capillaries of the villi'] }
  ]
});

/* ---------- diagrams ---------- */
MDK.registerDeck({
  id: 'ch18-urea-diagrams', subject: 'biochem', chapter: 18, type: 'diagram',
  title: 'תרשימים: אוריאה וגלוקוז-אלנין', subtitle: 'השלימי את החסר במחזור האוריאה ובמחזור גלוקוז-אלנין',
  source: 'Lehninger 8th ed., Fig. 18-10 (urea cycle), Fig. 18-9 (glucose-alanine cycle)',
  pages: '2286, 2291-2292',
  draft: true,
  items: [
    { id: 'urea-cycle', title: 'Urea cycle (intermediates)', w: 6, h: 6,
      nodes: [
        { id: 'mat', x: 0, y: 0.85, text: 'Mitochondrial matrix', kind: 'plain' },
        { id: 'cyt', x: 0, y: 2.6, text: 'Cytosol', kind: 'plain' },
        { id: 'nh4', x: 1.2, y: 0, text: 'NH_4_^+^ + HCO_3_^−^', kind: 'oval' },
        { id: 'cp', x: 3.3, y: 0, text: 'Carbamoyl phosphate' },
        { id: 'orn', x: 0.7, y: 1.7, text: 'Ornithine' },
        { id: 'cit', x: 3.3, y: 1.7, text: 'Citrulline' },
        { id: 'asp', x: 5, y: 2.6, text: 'Aspartate', kind: 'oval' },
        { id: 'asa', x: 3.3, y: 3.4, text: 'Argininosuccinate' },
        { id: 'arg', x: 0.7, y: 3.4, text: 'Arginine' },
        { id: 'fum', x: 5, y: 4.4, text: 'Fumarate', kind: 'oval' },
        { id: 'urea', x: 0.7, y: 4.9, text: 'Urea', kind: 'oval' }
      ],
      edges: [['nh4', 'cp', '2 ATP'], ['cp', 'cit'], ['orn', 'cit', 'Step 1'], ['cit', 'asa', 'Step 2 (ATP)'], ['asp', 'asa'],
              ['asa', 'arg', 'Step 3'], ['asa', 'fum'], ['arg', 'orn', 'Step 4'], ['arg', 'urea']],
      blanks: ['cp', 'cit', 'asa', 'arg', 'fum', 'urea', 'orn'] },
    { id: 'urea-cycle-enzymes', title: 'Urea cycle (enzymes)', w: 6, h: 6,
      nodes: [
        { id: 'mat', x: 0, y: 0.85, text: 'Mitochondrial matrix', kind: 'plain' },
        { id: 'cyt', x: 0, y: 2.6, text: 'Cytosol', kind: 'plain' },
        { id: 'nh4', x: 1.2, y: 0, text: 'NH_4_^+^ + HCO_3_^−^', kind: 'oval' },
        { id: 'cp', x: 3.3, y: 0, text: 'Carbamoyl phosphate' },
        { id: 'orn', x: 0.7, y: 1.7, text: 'Ornithine' },
        { id: 'cit', x: 3.3, y: 1.7, text: 'Citrulline' },
        { id: 'asp', x: 5, y: 2.6, text: 'Aspartate', kind: 'oval' },
        { id: 'asa', x: 3.3, y: 3.4, text: 'Argininosuccinate' },
        { id: 'arg', x: 0.7, y: 3.4, text: 'Arginine' },
        { id: 'fum', x: 5, y: 4.4, text: 'Fumarate', kind: 'oval' },
        { id: 'urea', x: 0.7, y: 4.9, text: 'Urea', kind: 'oval' },
        { id: 'e-otc', x: 2, y: 1.35, text: 'Ornithine transcarbamoylase', kind: 'plain' },
        { id: 'e-ass', x: 2, y: 2.45, text: 'Argininosuccinate synthetase', kind: 'plain' },
        { id: 'e-asl', x: 2, y: 3.05, text: 'Argininosuccinase', kind: 'plain' },
        { id: 'e-arg', x: 1.9, y: 4.3, text: 'Arginase', kind: 'plain' }
      ],
      edges: [['nh4', 'cp', '2 ATP'], ['cp', 'cit'], ['orn', 'cit'], ['cit', 'asa'], ['asp', 'asa'],
              ['asa', 'arg'], ['asa', 'fum'], ['arg', 'orn'], ['arg', 'urea']],
      blanks: ['e-otc', 'e-ass', 'e-asl', 'e-arg'] },
    { id: 'glucose-alanine-cycle', title: 'Glucose-alanine cycle', w: 5, h: 7,
      nodes: [
        { id: 'mglu', x: 0.3, y: 0.8, text: 'Glucose (muscle)' },
        { id: 'mpyr', x: 3, y: 0.8, text: 'Pyruvate (muscle)' },
        { id: 'mala', x: 3, y: 2, text: 'Alanine (muscle)' },
        { id: 'bala', x: 3, y: 3.2, text: 'Blood alanine', kind: 'oval' },
        { id: 'bglu', x: 0.3, y: 3.2, text: 'Blood glucose', kind: 'oval' },
        { id: 'lala', x: 3, y: 4.4, text: 'Alanine (liver)' },
        { id: 'lpyr', x: 3, y: 5.6, text: 'Pyruvate (liver)' },
        { id: 'lglu', x: 0.3, y: 5.6, text: 'Glucose (liver)' }
      ],
      edges: [['mglu', 'mpyr', 'Glycolysis'], ['mpyr', 'mala', 'Alanine aminotransferase'], ['mala', 'bala'], ['bala', 'lala'],
              ['lala', 'lpyr', 'Alanine aminotransferase'], ['lpyr', 'lglu', 'Gluconeogenesis'], ['lglu', 'bglu'], ['bglu', 'mglu']],
      blanks: ['mpyr', 'mala', 'bala', 'lala', 'lpyr', 'lglu'] }
  ]
});

/* ---------- 18.3: fates of the carbon skeletons (Fig. 18-15) ---------- */
MDK.registerDeck({
  id: 'ch18-aa-fates', subject: 'biochem', chapter: 18, type: 'pairs',
  title: 'לאן מגיעים שלדי הפחמן', subtitle: 'חומצת אמינו ↔ תוצר הפירוק (Fig. 18-15)',
  source: 'Lehninger 8th ed., Fig. 18-15 and §18.3',
  pages: '2310-2344',
  draft: true,
  labels: { a: 'Amino acid', b: 'Degradative end product(s)' },
  items: [
    { id: 'ala', a: 'Alanine',       b: 'Pyruvate' },
    { id: 'cys', a: 'Cysteine',      b: 'Pyruvate' },
    { id: 'gly', a: 'Glycine',       b: 'Pyruvate' },
    { id: 'ser', a: 'Serine',        b: 'Pyruvate' },
    { id: 'thr', a: 'Threonine',     b: 'Pyruvate; acetyl-CoA; succinyl-CoA' },
    { id: 'trp', a: 'Tryptophan',    b: 'Pyruvate; acetyl-CoA; acetoacetyl-CoA' },
    { id: 'leu', a: 'Leucine',       b: 'Acetyl-CoA; acetoacetyl-CoA' },
    { id: 'lys', a: 'Lysine',        b: 'Acetoacetyl-CoA' },
    { id: 'phe', a: 'Phenylalanine', b: 'Acetoacetyl-CoA; fumarate' },
    { id: 'tyr', a: 'Tyrosine',      b: 'Acetoacetyl-CoA; fumarate' },
    { id: 'ile', a: 'Isoleucine',    b: 'Acetyl-CoA; succinyl-CoA' },
    { id: 'met', a: 'Methionine',    b: 'Succinyl-CoA' },
    { id: 'val', a: 'Valine',        b: 'Succinyl-CoA' },
    { id: 'arg', a: 'Arginine',      b: 'α-Ketoglutarate' },
    { id: 'glu', a: 'Glutamate',     b: 'α-Ketoglutarate' },
    { id: 'gln', a: 'Glutamine',     b: 'α-Ketoglutarate' },
    { id: 'his', a: 'Histidine',     b: 'α-Ketoglutarate' },
    { id: 'pro', a: 'Proline',       b: 'α-Ketoglutarate' },
    { id: 'asn', a: 'Asparagine',    b: 'Oxaloacetate' },
    { id: 'asp', a: 'Aspartate',     b: 'Oxaloacetate' }
  ]
});

MDK.registerDeck({
  id: 'ch18-aa-glucogenic', subject: 'biochem', chapter: 18, type: 'sort',
  title: 'גלוקוגניות וקטוגניות', subtitle: 'מיון חומצות האמינו לפי Fig. 18-15',
  source: 'Lehninger 8th ed., Fig. 18-15 and §18.3 (Some Amino Acids Can Contribute to Gluconeogenesis, Others to Ketone Body Formation)',
  pages: '2310-2311',
  draft: true,
  groups: { gluco: 'Glucogenic only', keto: 'Ketogenic only', both: 'Both glucogenic and ketogenic' },
  items: [
    { id: 'ala', text: 'Alanine', group: 'gluco' }, { id: 'arg', text: 'Arginine', group: 'gluco' },
    { id: 'asn', text: 'Asparagine', group: 'gluco' }, { id: 'asp', text: 'Aspartate', group: 'gluco' },
    { id: 'cys', text: 'Cysteine', group: 'gluco' }, { id: 'glu', text: 'Glutamate', group: 'gluco' },
    { id: 'gln', text: 'Glutamine', group: 'gluco' }, { id: 'gly', text: 'Glycine', group: 'gluco' },
    { id: 'his', text: 'Histidine', group: 'gluco' }, { id: 'met', text: 'Methionine', group: 'gluco' },
    { id: 'pro', text: 'Proline', group: 'gluco' }, { id: 'ser', text: 'Serine', group: 'gluco' },
    { id: 'val', text: 'Valine', group: 'gluco' },
    { id: 'leu', text: 'Leucine', group: 'keto' }, { id: 'lys', text: 'Lysine', group: 'keto' },
    { id: 'ile', text: 'Isoleucine', group: 'both' }, { id: 'phe', text: 'Phenylalanine', group: 'both' },
    { id: 'thr', text: 'Threonine', group: 'both' }, { id: 'trp', text: 'Tryptophan', group: 'both' },
    { id: 'tyr', text: 'Tyrosine', group: 'both' }
  ]
});

MDK.registerDeck({
  id: 'ch18-aa-essential', subject: 'biochem', chapter: 18, type: 'sort',
  title: 'חומצות אמינו חיוניות', subtitle: 'Table 18-1: nonessential / conditionally essential / essential',
  source: 'Lehninger 8th ed., Table 18-1 (humans and the albino rat)',
  pages: '2303-2304',
  draft: true,
  groups: { non: 'Nonessential', cond: 'Conditionally essential', ess: 'Essential' },
  items: [
    { id: 'ala', text: 'Alanine', group: 'non' }, { id: 'asn', text: 'Asparagine', group: 'non' },
    { id: 'asp', text: 'Aspartate', group: 'non' }, { id: 'glu', text: 'Glutamate', group: 'non' }, { id: 'ser', text: 'Serine', group: 'non' },
    { id: 'arg', text: 'Arginine', group: 'cond' }, { id: 'cys', text: 'Cysteine', group: 'cond' },
    { id: 'gln', text: 'Glutamine', group: 'cond' }, { id: 'gly', text: 'Glycine', group: 'cond' },
    { id: 'pro', text: 'Proline', group: 'cond' }, { id: 'tyr', text: 'Tyrosine', group: 'cond' },
    { id: 'his', text: 'Histidine', group: 'ess' }, { id: 'ile', text: 'Isoleucine', group: 'ess' },
    { id: 'leu', text: 'Leucine', group: 'ess' }, { id: 'lys', text: 'Lysine', group: 'ess' },
    { id: 'met', text: 'Methionine', group: 'ess' }, { id: 'phe', text: 'Phenylalanine', group: 'ess' },
    { id: 'thr', text: 'Threonine', group: 'ess' }, { id: 'trp', text: 'Tryptophan', group: 'ess' },
    { id: 'val', text: 'Valine', group: 'ess' }
  ]
});

/* ---------- Table 18-2 ---------- */
MDK.registerDeck({
  id: 'ch18-disorders', subject: 'biochem', chapter: 18, type: 'table',
  title: 'טבלה 18-2: מחלות גנטיות', subtitle: 'מחלה, תהליך פגוע ואנזים פגום',
  source: 'Lehninger 8th ed., Table 18-2 (Some Human Genetic Disorders Affecting Amino Acid Catabolism)',
  pages: '2322-2323',
  draft: true,
  cols: [{ id: 'dis', label: 'Medical condition' }, { id: 'proc', label: 'Defective process' }, { id: 'enz', label: 'Defective enzyme' }],
  items: [
    { id: 'albinism', cells: { dis: 'Albinism', proc: 'Melanin synthesis from tyrosine', enz: 'Tyrosine 3-monooxygenase (tyrosinase)' } },
    { id: 'alkap', cells: { dis: 'Alkaptonuria', proc: 'Tyrosine degradation', enz: 'Homogentisate 1,2-dioxygenase' } },
    { id: 'argininemia', cells: { dis: 'Argininemia', proc: 'Urea synthesis', enz: 'Arginase' } },
    { id: 'asa', cells: { dis: 'Argininosuccinic acidemia', proc: 'Urea synthesis', enz: 'Argininosuccinase' } },
    { id: 'cps', cells: { dis: 'Carbamoyl phosphate synthetase I deficiency', proc: 'Urea synthesis', enz: 'Carbamoyl phosphate synthetase I' } },
    { id: 'homocys', cells: { dis: 'Homocystinuria', proc: 'Methionine degradation', enz: 'Cystathionine β-synthase' } },
    { id: 'msud', cells: { dis: 'Maple syrup urine disease', proc: 'Isoleucine, leucine, and valine degradation', enz: 'Branched-chain α-keto acid dehydrogenase complex' } },
    { id: 'mma', cells: { dis: 'Methylmalonic acidemia', proc: 'Conversion of propionyl-CoA to succinyl-CoA', enz: 'Methylmalonyl-CoA mutase' } },
    { id: 'pku', cells: { dis: 'Phenylketonuria', proc: 'Conversion of phenylalanine to tyrosine', enz: 'Phenylalanine hydroxylase' } }
  ]
});

/* ---------- cofactors, regulation and treatment ---------- */
MDK.registerDeck({
  id: 'ch18-cofactors-treatment', subject: 'biochem', chapter: 18, type: 'pairs',
  title: 'קופקטורים, ויסות וטיפול', subtitle: 'PLP, חד-פחמניים, N-acetylglutamate וטיפול בליקויי מחזור האוריאה',
  source: 'Lehninger 8th ed., §18.1–18.3, Figs 18-5, 18-13, 18-14, 18-16',
  pages: '2275-2307, 2311-2312',
  draft: true,
  labels: { a: 'Term', b: 'Role / description' },
  items: [
    { id: 'plp',  a: 'Pyridoxal phosphate', b: 'Coenzyme form of vitamin B_6_; prosthetic group of all aminotransferases' },
    { id: 'pmp',  a: 'Pyridoxamine phosphate', b: 'Aminated form of PLP that can donate its amino group to an α-keto acid' },
    { id: 'schiff', a: 'Aldimine (Schiff base)', b: 'Links PLP to the ε-amino group of a Lys residue at the active site' },
    { id: 'transdeam', a: 'Transdeamination', b: 'Combined action of an aminotransferase and glutamate dehydrogenase' },
    { id: 'biotin', a: 'Biotin', b: 'One-carbon cofactor that transfers CO_2_ (most oxidized state)' },
    { id: 'thf', a: 'Tetrahydrofolate', b: 'One-carbon cofactor for intermediate oxidation states (bonded at N-5 and/or N-10)' },
    { id: 'adomet', a: 'S-Adenosylmethionine', b: 'One-carbon cofactor that transfers methyl groups (most reduced state)' },
    { id: 'bh4', a: 'Tetrahydrobiopterin', b: 'Cofactor of phenylalanine hydroxylase; participates in oxidation reactions' },
    { id: 'nag', a: 'N-Acetylglutamate', b: 'Allosteric activator of carbamoyl phosphate synthetase I' },
    { id: 'nags', a: 'N-Acetylglutamate synthase', b: 'Makes N-acetylglutamate from acetyl-CoA and glutamate; activated by arginine' },
    { id: 'benz', a: 'Benzoate', b: 'Converted to benzoyl-CoA, combines with glycine to form hippurate' },
    { id: 'pba',  a: 'Phenylbutyrate', b: 'Becomes phenylacetate, then combines with glutamine to give phenylacetylglutamine' },
    { id: 'cg',   a: 'Carbamoyl glutamate', b: 'Analog of N-acetylglutamate used to treat N-acetylglutamate synthase deficiency' }
  ]
});
