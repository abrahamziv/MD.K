/* Biochemistry, Lehninger chapter 13 (Bioenergetics and Biochemical Reaction Types): Intro, 13.1-13.5. See docs/FORMATS.md.
   Values checked against page images (Tables 13-4, 13-6, 13-7). */
const CH13 = { subject: 'biochem', chapter: 13, draft: true };

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-hydrolysis-energies', type: 'table',
  title: 'טבלה 13-6: אנרגיה חופשית של הידרוליזה', subtitle: 'תרכובות פוספט ו-acetyl-CoA',
  source: 'Lehninger 8th ed., §13.3, Table 13-6', pages: '1762-1763',
  cols: [{ id: 'cpd', label: 'Compound' }, { id: 'dg', label: 'ΔG′° of hydrolysis (kJ/mol)' }],
  items: [
    { id: 'pep', cells: { cpd: 'Phosphoenolpyruvate', dg: '−61.9' } },
    { id: 'bpg', cells: { cpd: '1,3-Bisphosphoglycerate (→ 3-phosphoglycerate + P_i_)', dg: '−49.3' } },
    { id: 'pcr', cells: { cpd: 'Phosphocreatine', dg: '−43.0' } },
    { id: 'adp', cells: { cpd: 'ADP (→ AMP + P_i_)', dg: '−32.8' } },
    { id: 'atp1', cells: { cpd: 'ATP (→ ADP + P_i_)', dg: '−30.5' } },
    { id: 'atp2', cells: { cpd: 'ATP (→ AMP + PP_i_)', dg: '−45.6' } },
    { id: 'amp', cells: { cpd: 'AMP (→ adenosine + P_i_)', dg: '−14.2' } },
    { id: 'ppi', cells: { cpd: 'PP_i_ (→ 2P_i_)', dg: '−19.2' } },
    { id: 'g3p', cells: { cpd: 'Glucose 3-phosphate', dg: '−20.9' } },
    { id: 'f6p', cells: { cpd: 'Fructose 6-phosphate', dg: '−15.9' } },
    { id: 'g6p', cells: { cpd: 'Glucose 6-phosphate', dg: '−13.8' } },
    { id: 'gly3p', cells: { cpd: 'Glycerol 3-phosphate', dg: '−9.2' } },
    { id: 'accoa', cells: { cpd: 'Acetyl-CoA', dg: '−31.4' } }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-why-large', type: 'table',
  title: 'למה ההידרוליזה אקסרגונית מאוד?', subtitle: 'הקשר שנקרע והסיבה ליציבות המוצרים',
  source: 'Lehninger 8th ed., §13.3, Figs 13-11 to 13-17', pages: '1755-1767',
  cols: [{ id: 'cpd', label: 'Compound' }, { id: 'bond', label: 'Bond hydrolyzed' }, { id: 'why', label: 'Why the products are stabilized' }],
  items: [
    { id: 'atp', cells: { cpd: 'ATP', bond: 'Terminal phosphoanhydride bond', why: 'Relief of electrostatic repulsion; resonance forms of P_i_; greater solvation of products' } },
    { id: 'pep', cells: { cpd: 'Phosphoenolpyruvate', bond: 'Phosphate ester bond', why: 'Enol pyruvate tautomerizes to keto form (entropy gain); resonance of P_i_' } },
    { id: 'bpg', cells: { cpd: '1,3-Bisphosphoglycerate', bond: 'Anhydride bond between C-1 carboxyl and phosphoric acid', why: 'Resonance-stabilized 3-phosphoglycerate carboxylate; product removed by further metabolism' } },
    { id: 'pcr', cells: { cpd: 'Phosphocreatine', bond: 'P—N bond', why: 'Release of P_i_ and resonance stabilization of creatine' } },
    { id: 'accoa', cells: { cpd: 'Acetyl-CoA', bond: 'Thioester bond', why: 'Little resonance stabilization of the reactant; products are resonance-stabilized' } }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-reduction-potentials', type: 'table',
  title: 'טבלה 13-7: פוטנציאלי חיזור סטנדרטיים', subtitle: 'מחצית-תגובות נבחרות',
  source: 'Lehninger 8th ed., §13.4, Table 13-7', pages: '1800-1802',
  cols: [{ id: 'hr', label: 'Half-reaction' }, { id: 'e', label: 'E′° (V)' }],
  items: [
    { id: 'o2', cells: { hr: 'O_2_ + 2H^+^ + 2e^−^ → H_2_O', e: '0.816' } },
    { id: 'fe', cells: { hr: 'Fe^3+^ + e^−^ → Fe^2+^', e: '0.771' } },
    { id: 'cytc', cells: { hr: 'Cytochrome c (Fe^3+^) + e^−^ → cytochrome c (Fe^2+^)', e: '0.254' } },
    { id: 'uq', cells: { hr: 'Ubiquinone + 2H^+^ + 2e^−^ → ubiquinol', e: '0.045' } },
    { id: 'fum', cells: { hr: 'Fumarate^2−^ + 2H^+^ + 2e^−^ → succinate^2−^', e: '0.031' } },
    { id: 'oaa', cells: { hr: 'Oxaloacetate^2−^ + 2H^+^ + 2e^−^ → malate^2−^', e: '−0.166' } },
    { id: 'pyr', cells: { hr: 'Pyruvate^−^ + 2H^+^ + 2e^−^ → lactate^−^', e: '−0.185' } },
    { id: 'acet', cells: { hr: 'Acetaldehyde + 2H^+^ + 2e^−^ → ethanol', e: '−0.197' } },
    { id: 'fad', cells: { hr: 'FAD + 2H^+^ + 2e^−^ → FADH_2_', e: '−0.219' } },
    { id: 'nad', cells: { hr: 'NAD^+^ + H^+^ + 2e^−^ → NADH', e: '−0.320' } },
    { id: 'nadp', cells: { hr: 'NADP^+^ + H^+^ + 2e^−^ → NADPH', e: '−0.324' } },
    { id: 'h2', cells: { hr: '2H^+^ + 2e^−^ → H_2_ (at pH 7)', e: '−0.414' } },
    { id: 'fd', cells: { hr: 'Ferredoxin (Fe^3+^) + e^−^ → ferredoxin (Fe^2+^)', e: '−0.432' } }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-electron-carriers', type: 'table',
  title: 'נשאי אלקטרונים אוניברסליים', subtitle: 'NAD, NADP, FMN, FAD',
  source: 'Lehninger 8th ed., §13.4', pages: '1805-1818',
  cols: [{ id: 'car', label: 'Carrier' }, { id: 'vit', label: 'Vitamin precursor' }, { id: 'e', label: 'Electrons accepted' }, { id: 'role', label: 'Role' }],
  items: [
    { id: 'nad', cells: { car: 'NAD^+^', vit: 'Niacin', e: 'Hydride ion (two electrons and one proton)', role: 'Oxidations, usually catabolic; freely diffusible between enzymes' } },
    { id: 'nadp', cells: { car: 'NADP^+^', vit: 'Niacin', e: 'Hydride ion (two electrons and one proton)', role: 'NADPH is the usual coenzyme in reductions, nearly always anabolic' } },
    { id: 'fmn', cells: { car: 'FMN', vit: 'Riboflavin', e: 'One or two electrons (one or two H atoms)', role: 'Tightly bound prosthetic group of flavoproteins' } },
    { id: 'fad', cells: { car: 'FAD', vit: 'Riboflavin', e: 'One or two electrons (one or two H atoms)', role: 'Tightly bound prosthetic group of flavoproteins' } }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-thermo-terms', type: 'pairs',
  title: 'מונחי תרמודינמיקה', subtitle: 'מונח והגדרתו',
  source: 'Lehninger 8th ed., §13.1 and §13.3', pages: '1707-1721, 1755-1758',
  labels: { a: 'Term', b: 'Definition' },
  items: [
    { id: 'g', a: 'Free energy, G', b: 'Energy capable of doing work at constant temperature and pressure' },
    { id: 'exer', a: 'Exergonic', b: 'System releases free energy; ΔG is negative' },
    { id: 'ender', a: 'Endergonic', b: 'System gains free energy; ΔG is positive' },
    { id: 'h', a: 'Enthalpy, H', b: 'Heat content of the reacting system' },
    { id: 'exoth', a: 'Exothermic', b: 'Releases heat; ΔH is negative' },
    { id: 'endoth', a: 'Endothermic', b: 'Takes up heat from the surroundings; ΔH is positive' },
    { id: 's', a: 'Entropy, S', b: 'Quantitative expression for the randomness or disorder in a system' },
    { id: 'open', a: 'Open system', b: 'Exchanges both material and energy with its surroundings (living cells)' },
    { id: 'q', a: 'Mass-action ratio, Q', b: 'Ratio of products to reactants at the concentrations actually present' },
    { id: 'dgp', a: 'Phosphorylation potential, ΔG_p_', b: 'Actual free energy of ATP hydrolysis under intracellular conditions' },
    { id: 'trans', a: 'Standard transformed constants', b: 'Constants for the biochemical standard state (pH 7); written with a prime' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-equations', type: 'pairs',
  title: 'משוואות בביואנרגטיקה', subtitle: 'שם המשוואה והצורה שלה',
  source: 'Lehninger 8th ed., §13.1 and §13.4, Eqns 13-1 to 13-7', pages: '1707-1723, 1799-1803',
  labels: { a: 'Relationship', b: 'Equation' },
  items: [
    { id: 'gibbs', a: 'Free energy, enthalpy, entropy', b: 'ΔG = ΔH − TΔS' },
    { id: 'keq', a: 'Standard free energy and K′_eq_', b: 'ΔG′° = −RT ln K′_eq_' },
    { id: 'actual', a: 'Actual free-energy change', b: 'ΔG = ΔG′° + RT ln Q' },
    { id: 'add', a: 'Additivity of sequential reactions', b: 'ΔG′°_Sum_ = ΔG′°_1_ + ΔG′°_2_' },
    { id: 'redox', a: 'Free energy from reduction potentials', b: 'ΔG′° = −nFΔE′°' },
    { id: 'nernst', a: 'Nernst equation', b: 'E = E° + (RT/nF) ln([electron acceptor]/[electron donor])' },
    { id: 'de', a: 'Convention for ΔE′°', b: 'E′° of the electron acceptor minus E′° of the electron donor' },
    { id: 'mult', a: 'Coupled reactions, equilibrium constants', b: 'K′_eq_ of the overall reaction is the product of the individual K′_eq_ values' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-reaction-types', type: 'sort',
  title: 'חמשת סוגי התגובות הביוכימיות', subtitle: 'סווגי כל דוגמה לסוג התגובה',
  source: 'Lehninger 8th ed., §13.2', pages: '1729-1751',
  groups: { cc: 'Make or break C—C bonds', iso: 'Rearrangement, isomerization, elimination', rad: 'Free-radical reactions', grp: 'Group transfers', redox: 'Oxidation-reduction' },
  items: [
    { id: 'aldol', text: 'Aldol condensation', group: 'cc' },
    { id: 'claisen', text: 'Claisen ester condensation', group: 'cc' },
    { id: 'decarb', text: 'Decarboxylation', group: 'cc' },
    { id: 'g6pf6p', text: 'Glucose 6-phosphate to fructose 6-P', group: 'iso' },
    { id: 'cistrans', text: 'Prolyl cis-trans isomerase reaction', group: 'iso' },
    { id: 'elim', text: 'Loss of water from an alcohol', group: 'iso' },
    { id: 'mutase', text: 'Methylmalonyl-CoA mutase', group: 'rad' },
    { id: 'rnr', text: 'Ribonucleotide reductase', group: 'rad' },
    { id: 'photo', text: 'DNA photolyase', group: 'rad' },
    { id: 'acyl', text: 'Acyl group transfer (chymotrypsin)', group: 'grp' },
    { id: 'hexo', text: 'Phosphoryl transfer from ATP to glucose', group: 'grp' },
    { id: 'glycosyl', text: 'Glycosyl group transfer', group: 'grp' },
    { id: 'ldh', text: 'Lactate to pyruvate', group: 'redox' },
    { id: 'adh', text: 'Ethanol to acetaldehyde', group: 'redox' },
    { id: 'dehyd', text: 'Dehydrogenation', group: 'redox' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-enzyme-names', type: 'pairs',
  title: 'שמות אנזימים (Box 13-1)', subtitle: 'סוג האנזים והתגובה שהוא מזרז',
  source: 'Lehninger 8th ed., §13.2, Box 13-1', pages: '1744-1746',
  labels: { a: 'Enzyme class', b: 'Reaction catalyzed' },
  items: [
    { id: 'kinase', a: 'Kinase', b: 'Transfers a phosphoryl group from a nucleoside triphosphate such as ATP to an acceptor' },
    { id: 'phosphorylase', a: 'Phosphorylase', b: 'Phosphorolysis: phosphate is the attacking species and attaches at the broken bond' },
    { id: 'phosphatase', a: 'Phosphatase', b: 'Removes a phosphoryl group from a phosphate ester, with water as attacking species' },
    { id: 'synthase', a: 'Synthase', b: 'Condensation that needs no nucleoside triphosphate as energy source' },
    { id: 'synthetase', a: 'Synthetase', b: 'Condensation that uses ATP or another nucleoside triphosphate as energy source' },
    { id: 'ligase', a: 'Ligase', b: 'Condensation joining two atoms, using ATP or another energy source' },
    { id: 'lyase', a: 'Lyase', b: 'Cleavage (or addition) in which electronic rearrangements occur' },
    { id: 'oxidase', a: 'Oxidase', b: 'O_2_ is electron acceptor; its oxygen atoms do not appear in the product' },
    { id: 'oxygenase', a: 'Oxygenase', b: 'One or both oxygen atoms of O_2_ appear in the oxidized product' },
    { id: 'dehydrogenase', a: 'Dehydrogenase', b: 'Oxidation-reduction with NAD^+^ as electron acceptor; O_2_ generally not involved' }
  ]
}));

MDK.registerDeck(Object.assign({}, CH13, {
  id: 'ch13-regulation-terms', type: 'pairs',
  title: 'ויסות מסלולים מטבוליים', subtitle: 'מונח והגדרתו',
  source: 'Lehninger 8th ed., §13.5', pages: '1822-1837',
  labels: { a: 'Term', b: 'Meaning' },
  items: [
    { id: 'flux', a: 'Flux', b: 'Rate of metabolite flow through a step or pathway' },
    { id: 'steady', a: 'Dynamic steady state', b: 'Each substrate is supplied at the rate it is converted, so its concentration is constant' },
    { id: 'reg', a: 'Metabolic regulation', b: 'Maintains homeostasis at the molecular level; holds a parameter steady' },
    { id: 'ctrl', a: 'Metabolic control', b: 'Changes the output of a pathway over time in response to a signal' },
    { id: 'tf', a: 'Transcription factor', b: 'Nuclear protein that binds response elements near a promoter to activate or repress a gene' },
    { id: 'tome', a: 'Transcriptome', b: 'The entire complement of mRNAs of a cell type or organ' },
    { id: 'prome', a: 'Proteome', b: 'The entire complement of proteins of a cell type or organ' },
    { id: 'metabo', a: 'Metabolome', b: 'The total ensemble of low molecular weight metabolites' },
    { id: 'near', a: 'Near-equilibrium reaction', b: 'Q and K′_eq_ are within 1 to 2 orders of magnitude; ΔG is close to zero' },
    { id: 'far', a: 'Far-from-equilibrium reaction', b: 'Large negative ΔG; typically a point of regulation of the pathway' },
    { id: 'ampk', a: 'AMPK', b: 'AMP-activated protein kinase; responds to a rise in [AMP] by phosphorylating key proteins' }
  ]
}));
