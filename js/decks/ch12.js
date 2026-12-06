/* Biochemistry, Lehninger chapter 12 (Biochemical Signaling): Intro, 12.1, 12.2, 12.4 only. See docs/FORMATS.md.
   All facts checked against the chapter text and page images (Figs 12-1, 12-2, 12-4, 12-7, 12-15, 12-22). */
const CH12 = { subject: 'biochem', chapter: 12, draft: true };

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-receptor-types', type: 'table',
  title: 'ארבעת סוגי הקולטנים', subtitle: 'ארבעה סוגי מתמרי אות',
  source: 'Lehninger 8th ed., §12.1, Fig. 12-2', pages: '1525-1526',
  cols: [{ id: 'type', label: 'Receptor type' }, { id: 'how', label: 'How it transduces the signal' }],
  items: [
    { id: 'gpcr', cells: { type: 'G protein–coupled receptors', how: 'Activate, through G proteins, enzymes that generate intracellular second messengers' } },
    { id: 'enz', cells: { type: 'Receptor enzymes (e.g., Tyr kinase)', how: 'Enzymatic activity on the cytoplasmic side, triggered by ligand binding on the extracellular side' } },
    { id: 'chan', cells: { type: 'Gated ion channels', how: 'Open and close in response to chemical ligands or changes in transmembrane potential' } },
    { id: 'nuc', cells: { type: 'Nuclear receptors', how: 'Bind specific ligands (such as estrogen) and alter the rate at which specific genes are transcribed' } }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-second-messengers', type: 'table',
  title: 'שליחים שניים', subtitle: 'מי יוצר אותם ועל מה הם פועלים',
  source: 'Lehninger 8th ed., §12.2, Fig. 12-4, Fig. 12-15, Box 12-2', pages: '1533-1536, 1556-1557, 1568-1575',
  cols: [{ id: 'sm', label: 'Second messenger' }, { id: 'made', label: 'Produced by' }, { id: 'target', label: 'Activates / acts on' }],
  items: [
    { id: 'camp', cells: { sm: 'cAMP', made: 'Adenylyl cyclase (from ATP)', target: 'Protein kinase A (PKA)' } },
    { id: 'cgmp', cells: { sm: 'cGMP', made: 'Guanylyl cyclase (from GTP)', target: 'Protein kinase G (PKG)' } },
    { id: 'ip3', cells: { sm: 'IP_3_', made: 'Phospholipase C cleavage of PIP_2_', target: 'IP_3_-gated Ca^2+^ channel in the ER' } },
    { id: 'dag', cells: { sm: 'Diacylglycerol', made: 'Phospholipase C cleavage of PIP_2_', target: 'Protein kinase C (with Ca^2+^)' } },
    { id: 'ca', cells: { sm: 'Ca^2+^', made: 'Release from ER (via IP_3_ channel) or influx through plasma membrane channels', target: ['Calmodulin', 'Protein kinase C'] } }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-signal-features', type: 'pairs',
  title: 'תכונות של מערכות העברת אות', subtitle: 'שמונה התכונות המשותפות',
  source: 'Lehninger 8th ed., §12.1, Fig. 12-1', pages: '1520-1523',
  labels: { a: 'Feature', b: 'Meaning' },
  items: [
    { id: 'spec', a: 'Specificity', b: 'Precise molecular complementarity between signal and receptor' },
    { id: 'sens', a: 'Sensitivity', b: 'High affinity of receptors for their ligands (K_d_ commonly 10^−7^ M or less)' },
    { id: 'amp', a: 'Amplification', b: 'An activated enzyme activates many molecules of the next enzyme in a cascade' },
    { id: 'mod', a: 'Modularity', b: 'Multidomain signaling proteins mix and match to form different complexes' },
    { id: 'des', a: 'Desensitization / adaptation', b: 'With a continuous signal, the receptor system stops responding' },
    { id: 'int', a: 'Integration', b: 'Receiving multiple signals and producing a unified response' },
    { id: 'div', a: 'Divergence', b: 'One receptor activates two or more pathways with different effects' },
    { id: 'loc', a: 'Localized response', b: 'Components confined to a subcellular structure regulate a process locally' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-gpcr-terms', type: 'pairs',
  title: 'מונחי GPCR ושליחים שניים', subtitle: 'מונח ותפקידו',
  source: 'Lehninger 8th ed., §12.1-12.2', pages: '1521-1522, 1529-1555, 1561-1575',
  labels: { a: 'Term', b: 'Role' },
  items: [
    { id: 'agonist', a: 'Agonist', b: 'Binds a receptor and produces the effects of the natural ligand' },
    { id: 'antag', a: 'Antagonist', b: 'Binds the receptor without triggering the normal effect; blocks agonists' },
    { id: 'ac', a: 'Adenylyl cyclase', b: 'Synthesizes cAMP from ATP' },
    { id: 'pde', a: 'Cyclic nucleotide phosphodiesterase', b: 'Hydrolyzes cAMP to 5′-AMP, ending the second-messenger signal' },
    { id: 'pka', a: 'Protein kinase A (PKA)', b: 'cAMP-dependent kinase; phosphorylates Ser or Thr residues of target proteins' },
    { id: 'gef', a: 'GEF', b: 'Nucleotide-exchange factor; replaces bound GDP with GTP (e.g., hormone-bound β-adrenergic receptor)' },
    { id: 'gap', a: 'GAP', b: 'GTPase activator protein; strongly stimulates the GTPase activity of G proteins' },
    { id: 'rgs', a: 'RGS', b: 'Regulator of G-protein signaling; the GAP of heterotrimeric G proteins' },
    { id: 'bark', a: 'βARK', b: 'Phosphorylates Ser residues of the occupied β-adrenergic receptor' },
    { id: 'arr', a: 'β-Arrestin', b: 'Binds the phosphorylated receptor, blocks G-protein interaction, promotes endocytosis' },
    { id: 'akap', a: 'AKAP', b: 'Multivalent adaptor that binds PKA R subunits and confines PKA near a cell structure' },
    { id: 'ppase', a: 'Phosphoprotein phosphatase', b: 'Hydrolyzes phosphorylated Tyr, Ser, or Thr residues, reversing PKA effects' },
    { id: 'plc', a: 'Phospholipase C', b: 'Cleaves PIP_2_ into diacylglycerol and IP_3_' },
    { id: 'pkc', a: 'Protein kinase C', b: 'Activated by diacylglycerol together with Ca^2+^' },
    { id: 'cam', a: 'Calmodulin', b: 'Ca^2+^-binding protein with four high-affinity sites; regulates many enzymes' },
    { id: 'scaf', a: 'Scaffold proteins', b: 'Nonenzymatic; bring enzymes together at specific places and times' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-rtk-terms', type: 'pairs',
  title: 'מסלול האינסולין (RTK)', subtitle: 'רכיבי המסלול ותפקידם',
  source: 'Lehninger 8th ed., §12.4, Figs 12-21 to 12-24', pages: '1594-1604',
  labels: { a: 'Component', b: 'Role' },
  items: [
    { id: 'insr', a: 'INSR', b: 'Insulin receptor Tyr kinase; α subunits bind insulin, β subunits carry the kinase' },
    { id: 'auto', a: 'Autophosphorylation', b: 'Each β subunit phosphorylates three Tyr residues of the other β subunit' },
    { id: 'irs1', a: 'IRS1', b: 'Insulin receptor substrate 1; its phospho-Tyr residues nucleate a signaling complex' },
    { id: 'sh2', a: 'SH2 domain', b: 'Binds phosphotyrosine (–Tyr) residues in a protein partner' },
    { id: 'grb2', a: 'Grb2', b: 'Adaptor protein with SH2 and SH3 domains; links IRS1 and Sos' },
    { id: 'sos', a: 'Sos', b: 'Bound to Grb2, acts as GEF for the small G protein Ras' },
    { id: 'ras', a: 'Ras', b: 'Small G protein; in its GTP-bound form activates Raf-1' },
    { id: 'raf', a: 'Raf-1', b: 'MAPKKK; first kinase of the Raf-1, MEK, ERK cascade' },
    { id: 'mek', a: 'MEK', b: 'MAPKK; dual-specificity kinase that phosphorylates and activates ERK' },
    { id: 'erk', a: 'ERK', b: 'MAPK; enters the nucleus and phosphorylates transcription factors such as Elk1' },
    { id: 'pi3k', a: 'PI3K', b: 'Converts PIP_2_ to PIP_3_ by phosphoryl transfer from ATP' },
    { id: 'pkb', a: 'PKB (Akt)', b: 'Kinase activated at PIP_3_ (by PDK1); phosphorylates and inactivates GSK3' },
    { id: 'gsk3', a: 'GSK3', b: 'In its active form phosphorylates and inactivates glycogen synthase' },
    { id: 'pten', a: 'PTEN', b: 'PIP_3_-specific phosphatase that ends the PI3K-PKB signal; a tumor suppressor' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-cascades', type: 'order',
  title: 'סדר שלבים במסלולי העברת אות', subtitle: 'β-אדרנרגי, Gq, אינסולין',
  source: 'Lehninger 8th ed., §12.2 Figs 12-4, 12-7, 12-15; §12.4 Figs 12-22, 12-23', pages: '1533, 1544, 1570, 1598, 1601-1602',
  items: [
    { id: 'beta', title: 'β-Adrenergic pathway (Fig. 12-4)', steps: [
      'Epinephrine binds its β-adrenergic receptor', 'GDP on G_s_ is replaced by GTP', 'G_sα_-GTP moves to adenylyl cyclase',
      'Adenylyl cyclase catalyzes formation of cAMP', 'cAMP activates PKA', 'PKA phosphorylates cellular proteins', 'cAMP is degraded by phosphodiesterase'] },
    { id: 'epi', title: 'Epinephrine cascade to glycogen breakdown (Fig. 12-7)', steps: [
      'Epinephrine binds its receptor', 'G_sα_ is activated', 'Adenylyl cyclase makes cAMP', 'PKA is activated',
      'Phosphorylase b kinase is activated', 'Glycogen phosphorylase b becomes a', 'Glycogen yields glucose 1-phosphate', 'Glucose is released to the blood'] },
    { id: 'gq', title: 'Phospholipase C / IP_3_ pathway (Fig. 12-15)', steps: [
      'Hormone binds its specific receptor', 'Occupied receptor causes GDP-GTP exchange on G_q_', 'G_q_ with bound GTP moves to PLC and activates it',
      'PLC cleaves PIP_2_ to IP_3_ and diacylglycerol', 'IP_3_ opens the Ca^2+^ channel of the ER', 'Diacylglycerol and Ca^2+^ activate protein kinase C',
      'Protein kinase C phosphorylates cellular proteins'] },
    { id: 'mapk', title: 'Insulin to gene expression, MAPK cascade (Fig. 12-22)', steps: [
      'Insulin binds INSR; autophosphorylation on Tyr', 'INSR phosphorylates IRS1 on Tyr residues', 'Grb2 SH2 domain binds phospho-Tyr of IRS1',
      'Sos binds Grb2; Ras exchanges GDP for GTP', 'Active Ras binds and activates Raf-1', 'Raf-1 phosphorylates and activates MEK',
      'MEK phosphorylates and activates ERK', 'ERK enters the nucleus and phosphorylates Elk1', 'Elk1 with SRF stimulates transcription'] },
    { id: 'pi3k', title: 'Insulin to glycogen synthesis, PI3K branch (Fig. 12-23)', steps: [
      'INSR phosphorylates IRS1', 'PI3K binds phosphorylated IRS1', 'PI3K converts PIP_2_ to PIP_3_', 'PKB binds PIP_3_ and is activated by PDK1',
      'PKB phosphorylates and inactivates GSK3', 'Glycogen synthase is not inactivated', 'Glycogen synthesis is stimulated'] }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-signals-by-messenger', type: 'sort',
  title: 'אותות לפי שליח שני', subtitle: 'cAMP או פוספוליפאז C / IP3 / Ca2+',
  source: 'Lehninger 8th ed., §12.2, Tables 12-3 and 12-4', pages: '1552, 1569-1570',
  groups: { camp: 'cAMP as second messenger (Table 12-3)', plc: 'Phospholipase C, IP_3_, Ca^2+^ (Table 12-4)' },
  items: [
    { id: 'gluc', text: 'Glucagon', group: 'camp' },
    { id: 'epi', text: 'Epinephrine (β-adrenergic)', group: 'camp' },
    { id: 'acth', text: 'Corticotropin (ACTH)', group: 'camp' },
    { id: 'pth', text: 'Parathyroid hormone', group: 'camp' },
    { id: 'tsh', text: 'Thyroid-stimulating hormone (TSH)', group: 'camp' },
    { id: 'lh', text: 'Luteinizing hormone (LH)', group: 'camp' },
    { id: 'ach', text: 'Acetylcholine (muscarinic M_1_)', group: 'plc' },
    { id: 'ang', text: 'Angiotensin II', group: 'plc' },
    { id: 'vaso', text: 'Vasopressin', group: 'plc' },
    { id: 'oxy', text: 'Oxytocin', group: 'plc' },
    { id: 'trh', text: 'Thyrotropin-releasing hormone (TRH)', group: 'plc' },
    { id: 'grp', text: 'Gastrin-releasing peptide', group: 'plc' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-components-by-pathway', type: 'sort',
  title: 'רכיבים לפי מסלול', subtitle: 'cAMP, פוספוליפאז C, אינסולין',
  source: 'Lehninger 8th ed., §12.2 and §12.4', pages: '1531-1575, 1595-1602',
  groups: { camp: 'β-Adrenergic / cAMP pathway', plc: 'G_q_ / phospholipase C pathway', rtk: 'Insulin receptor (RTK) pathway' },
  items: [
    { id: 'gs', text: 'G_s_ protein', group: 'camp' },
    { id: 'ac', text: 'Adenylyl cyclase', group: 'camp' },
    { id: 'camp', text: 'cAMP', group: 'camp' },
    { id: 'pka', text: 'PKA', group: 'camp' },
    { id: 'bark', text: 'βARK', group: 'camp' },
    { id: 'gq', text: 'G_q_ protein', group: 'plc' },
    { id: 'plc', text: 'Phospholipase C', group: 'plc' },
    { id: 'ip3', text: 'IP_3_', group: 'plc' },
    { id: 'dag', text: 'Diacylglycerol', group: 'plc' },
    { id: 'pkc', text: 'Protein kinase C', group: 'plc' },
    { id: 'insr', text: 'INSR', group: 'rtk' },
    { id: 'irs1', text: 'IRS1', group: 'rtk' },
    { id: 'grb2', text: 'Grb2', group: 'rtk' },
    { id: 'sos', text: 'Sos', group: 'rtk' },
    { id: 'raf', text: 'Raf-1', group: 'rtk' },
    { id: 'pi3k', text: 'PI3K', group: 'rtk' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH12, {
  id: 'ch12-pathway-diagrams', type: 'diagram',
  title: 'תרשימי מסלולים', subtitle: 'השלימי את החסר',
  source: 'Lehninger 8th ed., Figs 12-4, 12-7, 12-15, 12-22, 12-23', pages: '1533, 1544, 1570, 1598, 1601-1602',
  items: [
    { id: 'epi-glycogen', title: 'Epinephrine to glycogen breakdown', w: 5, h: 2,
      nodes: [
        { id: 'epi', x: 0, y: 0, text: 'Epinephrine', kind: 'oval' }, { id: 'rec', x: 1, y: 0, text: 'β-Adrenergic receptor' },
        { id: 'gs', x: 2, y: 0, text: 'G_sα_-GTP' }, { id: 'ac', x: 3, y: 0, text: 'Adenylyl cyclase' }, { id: 'camp', x: 4, y: 0, text: 'cAMP', kind: 'oval' },
        { id: 'pka', x: 4, y: 1, text: 'PKA' }, { id: 'pbk', x: 3, y: 1, text: 'Phosphorylase b kinase' },
        { id: 'gpa', x: 2, y: 1, text: 'Glycogen phosphorylase a' }, { id: 'g1p', x: 1, y: 1, text: 'Glucose 1-phosphate', kind: 'oval' }],
      edges: [['epi', 'rec', 'binds'], ['rec', 'gs', 'GDP-GTP exchange'], ['gs', 'ac', 'activates'], ['ac', 'camp', 'ATP to cAMP'],
        ['camp', 'pka', 'activates'], ['pka', 'pbk', 'phosphorylates'], ['pbk', 'gpa', 'activates'], ['gpa', 'g1p', 'glycogen breakdown']],
      blanks: ['rec', 'gs', 'ac', 'camp', 'pka', 'pbk', 'gpa'] },
    { id: 'plc-path', title: 'Phospholipase C / IP_3_ pathway', w: 5, h: 3,
      nodes: [
        { id: 'hor', x: 0, y: 0, text: 'Hormone', kind: 'oval' }, { id: 'rec', x: 1, y: 0, text: 'Receptor' }, { id: 'gq', x: 2, y: 0, text: 'G_q_-GTP' },
        { id: 'plc', x: 3, y: 0, text: 'Phospholipase C' }, { id: 'pip2', x: 4, y: 0, text: 'PIP_2_' },
        { id: 'ip3', x: 3, y: 1, text: 'IP_3_' }, { id: 'dag', x: 4, y: 1, text: 'Diacylglycerol' },
        { id: 'ca', x: 2, y: 1, text: 'Ca^2+^ release from ER' }, { id: 'pkc', x: 3, y: 2, text: 'Protein kinase C' }],
      edges: [['hor', 'rec', 'binds'], ['rec', 'gq', 'GDP-GTP exchange'], ['gq', 'plc', 'activates'], ['plc', 'pip2', 'cleaves'],
        ['pip2', 'ip3'], ['pip2', 'dag'], ['ip3', 'ca', 'opens channel'], ['ca', 'pkc', 'activates'], ['dag', 'pkc', 'activates']],
      blanks: ['gq', 'plc', 'pip2', 'ip3', 'dag', 'ca', 'pkc'] },
    { id: 'insulin-mapk', title: 'Insulin to MAPK cascade', w: 6, h: 2,
      nodes: [
        { id: 'ins', x: 0, y: 0, text: 'Insulin', kind: 'oval' }, { id: 'insr', x: 1, y: 0, text: 'INSR' }, { id: 'irs', x: 2, y: 0, text: 'IRS1' },
        { id: 'grb', x: 3, y: 0, text: 'Grb2' }, { id: 'sos', x: 4, y: 0, text: 'Sos' }, { id: 'ras', x: 5, y: 0, text: 'Ras' },
        { id: 'raf', x: 5, y: 1, text: 'Raf-1' }, { id: 'mek', x: 4, y: 1, text: 'MEK' }, { id: 'erk', x: 3, y: 1, text: 'ERK' },
        { id: 'elk', x: 2, y: 1, text: 'Elk1' }, { id: 'tx', x: 1, y: 1, text: 'Gene transcription', kind: 'oval' }],
      edges: [['ins', 'insr', 'binds'], ['insr', 'irs', 'phosphorylates'], ['irs', 'grb', 'SH2 binding'], ['grb', 'sos'], ['sos', 'ras', 'GEF'],
        ['ras', 'raf', 'activates'], ['raf', 'mek', 'phosphorylates'], ['mek', 'erk', 'phosphorylates'], ['erk', 'elk', 'phosphorylates'], ['elk', 'tx']],
      blanks: ['irs', 'grb', 'sos', 'ras', 'raf', 'mek', 'erk', 'elk'] },
    { id: 'insulin-pi3k', title: 'Insulin to glycogen synthesis (PI3K branch)', w: 5, h: 2,
      nodes: [
        { id: 'ins', x: 0, y: 0, text: 'Insulin', kind: 'oval' }, { id: 'insr', x: 1, y: 0, text: 'INSR' }, { id: 'irs', x: 2, y: 0, text: 'IRS1' },
        { id: 'pi3k', x: 3, y: 0, text: 'PI3K' }, { id: 'pip3', x: 4, y: 0, text: 'PIP_3_' },
        { id: 'pkb', x: 4, y: 1, text: 'PKB (Akt)' }, { id: 'gsk', x: 3, y: 1, text: 'GSK3' },
        { id: 'gsyn', x: 2, y: 1, text: 'Glycogen synthase' }, { id: 'gly', x: 1, y: 1, text: 'Glycogen synthesis', kind: 'oval' }],
      edges: [['ins', 'insr', 'binds'], ['insr', 'irs', 'phosphorylates'], ['irs', 'pi3k', 'SH2 binding'], ['pi3k', 'pip3', 'PIP_2_ to PIP_3_'],
        ['pip3', 'pkb', 'recruits'], ['pkb', 'gsk', 'inactivates'], ['gsk', 'gsyn', 'inactivates (if active)'], ['gsyn', 'gly']],
      blanks: ['pi3k', 'pip3', 'pkb', 'gsk', 'gsyn'] }
  ]
}));
