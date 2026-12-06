/* Biochemistry, Lehninger chapter 15 (The Metabolism of Glycogen in Animals; whole chapter). See docs/FORMATS.md.
   Page numbers = PDF pages of the split book files. Facts verified against the chapter text and page images. */

/* ---------- 1. ORDER ---------- */
MDK.registerDeck({
  id: 'ch15-glycogen-order', subject: 'biochem', chapter: 15, type: 'order',
  title: 'סדר התהליכים בחילוף הגליקוגן', subtitle: 'פירוק, סינתזה, פריימינג ובקרה הורמונלית',
  source: 'Lehninger 8th ed., §15.2 (Fig. 15-3 to 15-10), §15.3 (Fig. 15-6, 15-12, 15-17)',
  pages: '2036-2041, 2049-2053, 2058-2060, 2067-2069',
  draft: true,
  items: [
    { id: 'breakdown', title: 'Glycogen breakdown in liver (intermediates)',
      note: 'מגליקוגן לגלוקוז בדם',
      steps: ['Glycogen', 'Glucose 1-phosphate', 'Glucose 6-phosphate', 'Glucose'] },
    { id: 'debranch', title: 'Breakdown near an (α1→6) branch point',
      note: 'פעולת האנזים המפרק ענפים',
      steps: ['Phosphorylase removes residues up to 4 from the branch', 'Transferase moves a block of 3 residues to a chain end',
        'The block is reattached by an (α1→4) linkage', '(α1→6) glucosidase releases the last branch glucose', 'Phosphorylase continues on the straight chain'] },
    { id: 'er', title: 'Glucose release from liver glycogen (ER)',
      note: 'גלוקוז 6-פוספטאז בלומן של ה-ER',
      steps: ['Glucose 6-phosphate enters the ER lumen (T1)', 'Glucose 6-phosphatase hydrolyzes it', 'Glucose and P_i_ return to the cytosol (T2, T3)', 'Glucose leaves the cell through GLUT2'] },
    { id: 'synth', title: 'Glycogen synthesis (intermediates)',
      note: 'מגלוקוז לשרשרת גליקוגן',
      steps: ['Glucose', 'Glucose 6-phosphate', 'Glucose 1-phosphate', 'UDP-glucose', 'Glycogen (chain lengthened by one glucose)'] },
    { id: 'prime', title: 'Starting a new glycogen molecule',
      note: 'גליקוגנין כפריימר',
      steps: ['UDP-glucose glucosylates Tyr^194^ of glycogenin', 'Seven more glucose residues are added by glycogenin', 'A primer of eight (α1→4)-linked residues forms', 'Glycogen synthase takes over chain extension'] },
    { id: 'cascade', title: 'Epinephrine / glucagon cascade',
      note: 'מהורמון ועד פירוק גליקוגן',
      steps: ['Hormone binds its receptor', 'G_sα_ is activated', '[cAMP] rises', 'PKA is activated', 'Phosphorylase b kinase is activated',
        'Phosphorylase b becomes phosphorylase a', 'Glycogen is degraded to glucose 1-phosphate'] },
    { id: 'insulin', title: 'Insulin and glycogen synthesis',
      note: 'השפעת אינסולין על סינתאז הגליקוגן',
      steps: ['Blood glucose rises and insulin is released', 'Insulin inactivates GSK3 and activates PP1', 'Glycogen synthase b is dephosphorylated',
        'Glycogen synthase a (active) forms', 'Glucose is stored as glycogen'] }
  ]
});

/* ---------- 2. DIAGRAM ---------- */
MDK.registerDeck({
  id: 'ch15-glycogen-diagram', subject: 'biochem', chapter: 15, type: 'diagram',
  title: 'דיאגרמות חילוף הגליקוגן', subtitle: 'פירוק, סינתזה ומפל ההורמונים',
  source: 'Lehninger 8th ed., §15.2 and §15.3, Fig. 15-3, 15-6, 15-8, 15-12',
  pages: '2036-2052, 2058-2060',
  draft: true,
  items: [
    { id: 'breakdown', title: 'Glycogen breakdown', w: 4, h: 2,
      nodes: [
        { id: 'gly', x: 0, y: 0, text: 'Glycogen' },
        { id: 'g1p', x: 1, y: 0, text: 'Glucose 1-phosphate' },
        { id: 'g6p', x: 2, y: 0, text: 'Glucose 6-phosphate' },
        { id: 'glc', x: 3, y: 0, text: 'Glucose (liver, to blood)' },
        { id: 'gl', x: 2, y: 1, text: 'Glycolysis' }
      ],
      edges: [['gly', 'g1p', 'Glycogen phosphorylase'], ['g1p', 'g6p', 'Phosphoglucomutase'], ['g6p', 'glc', 'Glucose 6-phosphatase'], ['g6p', 'gl', 'In muscle']],
      blanks: ['g1p', 'g6p', 'glc', 'gl'] },
    { id: 'synthesis', title: 'Glycogen synthesis', w: 4, h: 2,
      nodes: [
        { id: 'glc', x: 0, y: 0, text: 'Glucose' },
        { id: 'g6p', x: 1, y: 0, text: 'Glucose 6-phosphate' },
        { id: 'g1p', x: 2, y: 0, text: 'Glucose 1-phosphate' },
        { id: 'udpg', x: 3, y: 0, text: 'UDP-glucose' },
        { id: 'gly', x: 3, y: 1, text: 'Glycogen (n + 1)' }
      ],
      edges: [['glc', 'g6p', 'Hexokinase / glucokinase'], ['g6p', 'g1p', 'Phosphoglucomutase'], ['g1p', 'udpg', 'UTP in, PP_i_ out'], ['udpg', 'gly', 'Glycogen synthase']],
      blanks: ['g6p', 'g1p', 'udpg', 'gly'] },
    { id: 'synthesis-enz', title: 'Glycogen synthesis: the enzymes', w: 3, h: 2,
      nodes: [
        { id: 'g6p', x: 0, y: 0, text: 'Glucose 6-phosphate' },
        { id: 'pgm', x: 1, y: 0, text: 'Phosphoglucomutase', kind: 'oval' },
        { id: 'g1p', x: 2, y: 0, text: 'Glucose 1-phosphate' },
        { id: 'ugp', x: 2, y: 1, text: 'UDP-glucose pyrophosphorylase', kind: 'oval' },
        { id: 'udpg', x: 1, y: 1, text: 'UDP-glucose' },
        { id: 'gs', x: 0, y: 1, text: 'Glycogen synthase', kind: 'oval' }
      ],
      edges: [['g6p', 'pgm'], ['pgm', 'g1p'], ['g1p', 'ugp'], ['ugp', 'udpg'], ['udpg', 'gs']],
      blanks: ['pgm', 'ugp', 'gs'] },
    { id: 'cascade', title: 'Epinephrine / glucagon cascade', w: 4, h: 2,
      nodes: [
        { id: 'hor', x: 0, y: 0, text: 'Epinephrine or glucagon' },
        { id: 'gs', x: 1, y: 0, text: 'G_sα_' },
        { id: 'camp', x: 2, y: 0, text: 'cAMP' },
        { id: 'pka', x: 3, y: 0, text: 'PKA' },
        { id: 'pbk', x: 3, y: 1, text: 'Phosphorylase b kinase' },
        { id: 'pha', x: 2, y: 1, text: 'Glycogen phosphorylase a' },
        { id: 'g1p', x: 1, y: 1, text: 'Glucose 1-phosphate' }
      ],
      edges: [['hor', 'gs', 'Receptor binding'], ['gs', 'camp', 'Adenylyl cyclase'], ['camp', 'pka', 'Activates'], ['pka', 'pbk', 'Phosphorylates'],
        ['pbk', 'pha', 'Phosphorylates Ser^14^'], ['pha', 'g1p', 'Glycogen breakdown']],
      blanks: ['gs', 'camp', 'pka', 'pbk', 'pha'] }
  ]
});

/* ---------- 3. TABLE: regulation ---------- */
MDK.registerDeck({
  id: 'ch15-regulation-table', subject: 'biochem', chapter: 15, type: 'table',
  title: 'בקרת האנזימים של הגליקוגן', subtitle: 'צורה פעילה, כיבוי ומווסתים אלוסטריים',
  source: 'Lehninger 8th ed., §15.3, Fig. 15-11 to 15-16',
  pages: '2056-2066',
  draft: true,
  cols: [{ id: 'enz', label: 'Enzyme' }, { id: 'on', label: 'Active form / activation' }, { id: 'off', label: 'Switched off by' }, { id: 'allo', label: 'Allosteric / other' }],
  items: [
    { id: 'phm', cells: { enz: 'Glycogen phosphorylase (muscle)', on: 'Phosphorylase a (Ser^14^ phosphorylated by phosphorylase b kinase)', off: 'PP1 dephosphorylation (a to b)', allo: 'AMP activates; ATP blocks the AMP site' } },
    { id: 'phl', cells: { enz: 'Glycogen phosphorylase (liver)', on: 'Phosphorylase a (phosphorylated; dephosphorylated form is essentially inactive)', off: 'PP1, after glucose binds and exposes the phosphoserines', allo: 'Glucose binds an inhibitory site (glucose sensor)' } },
    { id: 'pbk', cells: { enz: 'Phosphorylase b kinase', on: 'Phosphorylation by PKA', off: 'PP1 dephosphorylation', allo: 'Ca^2+^ activates (calmodulin subunit, muscle)' } },
    { id: 'gsyn', cells: { enz: 'Glycogen synthase', on: 'Synthase a (unphosphorylated)', off: 'Phosphorylation by GSK3 (primed by CKII) and by AMPK, giving b', allo: 'Glucose 6-phosphate activates b' } },
    { id: 'gsk', cells: { enz: 'GSK3', on: 'Active unless its N-terminal Ser is phosphorylated', off: 'Insulin, via PKB phosphorylation (pseudosubstrate)', allo: 'Needs a priming phosphoserine in its substrate' } },
    { id: 'pp1', cells: { enz: 'PP1', on: 'Insulin-stimulated; allosterically by glucose 6-phosphate', off: 'Phosphorylation by PKA; in muscle epinephrine releases it from glycogen (G_M_)', allo: 'Active glycogen phosphorylase inhibits PP1' } }
  ]
});

/* ---------- 4. SORT: hormones ---------- */
MDK.registerDeck({
  id: 'ch15-hormone-sort', subject: 'biochem', chapter: 15, type: 'sort',
  title: 'גלוקגון, אינסולין ואפינפרין', subtitle: 'איזו השפעה שייכת לאיזה הורמון',
  source: 'Lehninger 8th ed., §15.3, Fig. 15-12, 15-14, 15-16 to 15-18; §14.5',
  pages: '2058-2071, 1975-1977',
  draft: true,
  groups: { glucagon: 'Glucagon (liver, low blood glucose)', insulin: 'Insulin (high blood glucose)', epi: 'Epinephrine (fight or flight, muscle)' },
  items: [
    { id: 'g1', text: 'Activates PKA via cAMP (liver)', group: 'glucagon' },
    { id: 'g2', text: 'Activates phosphorylase b kinase', group: 'glucagon' },
    { id: 'g3', text: 'Inactivates glycogen synthase', group: 'glucagon' },
    { id: 'g4', text: 'Lowers fructose 2,6-bisphosphate', group: 'glucagon' },
    { id: 'g5', text: 'Inactivates liver pyruvate kinase', group: 'glucagon' },
    { id: 'i1', text: 'Inactivates GSK3', group: 'insulin' },
    { id: 'i2', text: 'Activates PP1', group: 'insulin' },
    { id: 'i3', text: 'Favors glycogen synthase a', group: 'insulin' },
    { id: 'i4', text: 'Stops glycogen breakdown (liver)', group: 'insulin' },
    { id: 'i5', text: 'Raises fructose 2,6-bisphosphate', group: 'insulin' },
    { id: 'i6', text: 'Moves GLUT4 to the membrane (muscle)', group: 'insulin' },
    { id: 'e1', text: 'Raises cAMP in muscle', group: 'epi' },
    { id: 'e2', text: 'Activates muscle phosphorylase kinase', group: 'epi' },
    { id: 'e3', text: 'Speeds muscle glycogen breakdown', group: 'epi' },
    { id: 'e4', text: 'Speeds muscle glycolysis', group: 'epi' },
    { id: 'e5', text: 'Releases PP1 from glycogen (via G_M_)', group: 'epi' }
  ]
});

/* ---------- 5. SORT: liver vs muscle ---------- */
MDK.registerDeck({
  id: 'ch15-liver-muscle-sort', subject: 'biochem', chapter: 15, type: 'sort',
  title: 'כבד מול שריר', subtitle: 'הבדלים בחילוף הגליקוגן',
  source: 'Lehninger 8th ed., §15.1 to §15.3, Fig. 15-6, 15-13, 15-18; §14.5',
  pages: '2031-2032, 2040-2046, 2060-2071, 1965-1978',
  draft: true,
  groups: { liver: 'Liver (hepatocytes)', muscle: 'Skeletal muscle (myocytes)' },
  items: [
    { id: 'l1', text: 'Has glucose 6-phosphatase', group: 'liver' },
    { id: 'l2', text: 'Releases glucose to the blood', group: 'liver' },
    { id: 'l3', text: 'Has glucagon receptors', group: 'liver' },
    { id: 'l4', text: 'α-granules (clusters of β-granules)', group: 'liver' },
    { id: 'l5', text: 'Phosphorylase a senses glucose', group: 'liver' },
    { id: 'l6', text: 'Pyruvate kinase L (PKA-inactivated)', group: 'liver' },
    { id: 'l7', text: 'Hexokinase IV (glucokinase)', group: 'liver' },
    { id: 'l8', text: 'High-capacity GLUT2 transporter', group: 'liver' },
    { id: 'm1', text: 'Lacks glucose 6-phosphatase', group: 'muscle' },
    { id: 'm2', text: 'Uses glycogen only for own needs', group: 'muscle' },
    { id: 'm3', text: 'Lacks glucagon receptors', group: 'muscle' },
    { id: 'm4', text: 'Lacks gluconeogenesis machinery', group: 'muscle' },
    { id: 'm5', text: 'GLUT4 reserve in vesicles', group: 'muscle' },
    { id: 'm6', text: 'Ca^2+^ activates phosphorylase kinase', group: 'muscle' },
    { id: 'm7', text: 'Pyruvate kinase M (not phosphorylated)', group: 'muscle' },
    { id: 'm8', text: 'Hexokinase II', group: 'muscle' }
  ]
});

/* ---------- 6. PAIRS: enzymes and roles ---------- */
MDK.registerDeck({
  id: 'ch15-enzyme-pairs', subject: 'biochem', chapter: 15, type: 'pairs',
  title: 'אנזימים ותפקידם', subtitle: 'חילוף הגליקוגן ובקרתו',
  source: 'Lehninger 8th ed., §15.2 and §15.3',
  pages: '2036-2066',
  draft: true,
  labels: { a: 'Enzyme / protein', b: 'Role' },
  items: [
    { id: 'gp', a: 'Glycogen phosphorylase', b: 'Phosphorolysis at nonreducing ends; yields glucose 1-phosphate (pyridoxal phosphate)' },
    { id: 'deb', a: 'Debranching enzyme', b: 'Moves a 3-residue block, then releases the branch glucose ((α1→6) glucosidase)' },
    { id: 'pgm', a: 'Phosphoglucomutase', b: 'Interconverts glucose 1-phosphate and glucose 6-phosphate' },
    { id: 'g6pase', a: 'Glucose 6-phosphatase', b: 'Hydrolyzes glucose 6-phosphate in the ER lumen (liver, kidney)' },
    { id: 'ugp', a: 'UDP-glucose pyrophosphorylase', b: 'Glucose 1-phosphate + UTP gives UDP-glucose + PP_i_' },
    { id: 'ppase', a: 'Inorganic pyrophosphatase', b: 'Hydrolyzes PP_i_, pulling sugar nucleotide formation forward' },
    { id: 'gs', a: 'Glycogen synthase', b: 'Transfers glucose from UDP-glucose to a nonreducing end ((α1→4) link)' },
    { id: 'gbe', a: 'Glycogen-branching enzyme', b: 'Moves a 6 or 7 residue segment to a C-6 hydroxyl, making an (α1→6) branch' },
    { id: 'gn', a: 'Glycogenin', b: 'Primer protein; glucosylates its own Tyr^194^ and extends the chain' },
    { id: 'pbk', a: 'Phosphorylase b kinase', b: 'Phosphorylates Ser^14^ of phosphorylase b, giving phosphorylase a' },
    { id: 'pka', a: 'PKA', b: 'cAMP-dependent kinase; activates phosphorylase b kinase' },
    { id: 'pp1', a: 'PP1', b: 'Dephosphorylates phosphorylase kinase, phosphorylase and glycogen synthase' },
    { id: 'gsk', a: 'GSK3', b: 'Phosphorylates glycogen synthase a, converting it to inactive b' },
    { id: 'ckii', a: 'Casein kinase II', b: 'Primes glycogen synthase for phosphorylation by GSK3' },
    { id: 'ampk', a: 'AMPK', b: 'Phosphorylates glycogen synthase when [AMP] is high and [ATP] low' }
  ]
});

/* ---------- 7. TABLE: glycogen storage diseases (Box 15-1, Table 1) ---------- */
MDK.registerDeck({
  id: 'ch15-gsd-table', subject: 'biochem', chapter: 15, type: 'table',
  title: 'מחלות אגירת גליקוגן', subtitle: 'האנזים הפגוע, האיבר והתסמינים',
  source: 'Lehninger 8th ed., Box 15-1, Table 1',
  pages: '2043-2045',
  draft: true,
  cols: [{ id: 'type', label: 'Type (name)' }, { id: 'enz', label: 'Enzyme affected' }, { id: 'organ', label: 'Primary organ / cells' }, { id: 'sym', label: 'Symptoms' }],
  items: [
    { id: 't0', cells: { type: 'Type 0', enz: 'Glycogen synthase', organ: 'Liver', sym: 'Low blood glucose, high ketone bodies, early death' } },
    { id: 't1a', cells: { type: 'Type Ia (von Gierke)', enz: 'Glucose 6-phosphatase', organ: 'Liver', sym: 'Enlarged liver, kidney failure' } },
    { id: 't1b', cells: { type: 'Type Ib', enz: 'Microsomal glucose 6-phosphate translocase', organ: 'Liver', sym: 'As in type Ia; also high susceptibility to bacterial infections' } },
    { id: 't1c', cells: { type: 'Type Ic', enz: 'Microsomal P_i_ transporter', organ: 'Liver', sym: 'As in type Ia' } },
    { id: 't2', cells: { type: 'Type II (Pompe)', enz: 'Lysosomal glucosidase', organ: 'Skeletal and cardiac muscle', sym: 'Infantile form: death by age 2; juvenile: myopathy; adult: as in muscular dystrophy' } },
    { id: 't3a', cells: { type: 'Type IIIa (Cori or Forbes)', enz: 'Debranching enzyme', organ: 'Liver, skeletal and cardiac muscle', sym: 'Enlarged liver in infants; myopathy' } },
    { id: 't3b', cells: { type: 'Type IIIb', enz: 'Liver debranching enzyme (muscle enzyme normal)', organ: 'Liver', sym: 'Enlarged liver in infants' } },
    { id: 't4', cells: { type: 'Type IV (Andersen)', enz: 'Branching enzyme', organ: 'Liver, skeletal muscle', sym: 'Enlarged liver and spleen, myoglobin in urine' } },
    { id: 't5', cells: { type: 'Type V (McArdle)', enz: 'Muscle phosphorylase', organ: 'Skeletal muscle', sym: 'Exercise-induced cramps and pain; myoglobin in urine' } },
    { id: 't6', cells: { type: 'Type VI (Hers)', enz: 'Liver phosphorylase', organ: 'Liver', sym: 'Enlarged liver' } },
    { id: 't7', cells: { type: 'Type VII (Tarui)', enz: 'Muscle PFK-1', organ: 'Muscle, erythrocytes', sym: 'As in type V; also hemolytic anemia' } },
    { id: 't9', cells: { type: 'Type VIb, VIII, or IX', enz: 'Phosphorylase kinase', organ: 'Liver, leukocytes, muscle', sym: 'Enlarged liver' } },
    { id: 't11', cells: { type: 'Type XI (Fanconi-Bickel)', enz: 'Glucose transporter (GLUT2)', organ: 'Liver', sym: 'Failure to thrive, enlarged liver, rickets, kidney dysfunction' } }
  ]
});
