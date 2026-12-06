/* Biochemistry, Lehninger chapter 1 (exam scope: Introduction, 1.2 Chemical Foundations, 1.3 Physical Foundations).
   Decks for this chapter. See docs/FORMATS.md. The functional-groups structure deck lives in functional-groups.js. */

/* ---------- 1.2: stereochemistry vocabulary ---------- */
MDK.registerDeck({
  id: 'ch01-stereochem', subject: 'biochem', chapter: 1, type: 'pairs', draft: true,
  title: 'סטריאוכימיה: מונחים', subtitle: 'איזומרים, קונפיגורציה וקונפורמציה',
  source: 'Lehninger 8th ed., §1.2 (Three-Dimensional Structure Is Described by Configuration and Conformation), Figs 1-18 to 1-21',
  pages: '139-151',
  labels: { a: 'Term', b: 'Meaning' },
  items: [
    { id: 'stereoisomers', a: 'Stereoisomers', b: 'Same bonds and formula, but different configuration (fixed spatial arrangement of atoms)' },
    { id: 'configuration', a: 'Configuration', b: 'Fixed spatial arrangement; changed only by breaking and re-forming covalent bonds' },
    { id: 'conformation', a: 'Conformation', b: 'Arrangement that changes by rotation about single bonds, without breaking any bond' },
    { id: 'geometric', a: 'Geometric (cis-trans) isomers', b: 'Differ in arrangement of groups about a nonrotating double bond' },
    { id: 'chiral', a: 'Chiral center', b: 'Asymmetric carbon atom with four different substituents' },
    { id: 'enantiomers', a: 'Enantiomers', b: 'Stereoisomers that are mirror images of each other' },
    { id: 'diastereomers', a: 'Diastereomers', b: 'Stereoisomers that are not mirror images of each other' },
    { id: 'nchiral', a: 'n chiral carbons', b: 'Up to 2^n^ stereoisomers' },
    { id: 'optical', a: 'Optical activity', b: 'Enantiomers rotate plane-polarized light in opposite directions' },
    { id: 'racemic', a: 'Racemic mixture', b: 'Equimolar solution of two enantiomers; shows no optical rotation' },
    { id: 'maleic', a: 'Maleic acid (maleate)', b: 'The cis isomer' },
    { id: 'fumaric', a: 'Fumaric acid (fumarate)', b: 'The trans isomer' },
    { id: 'staggered', a: 'Staggered conformation (ethane)', b: 'More stable than all others; predominates' },
    { id: 'eclipsed', a: 'Eclipsed conformation (ethane)', b: 'The least stable conformation' },
    { id: 'stereospec', a: 'Stereospecificity', b: 'Ability of enzymes and other proteins to distinguish between stereoisomers' },
    { id: 'laa', a: 'Amino acids in proteins', b: 'Occur only as their L isomers' },
    { id: 'dglc', a: 'Glucose in cells', b: 'Occurs only as its D isomer' }
  ]
});

MDK.registerDeck({
  id: 'ch01-config-conform', subject: 'biochem', chapter: 1, type: 'sort', draft: true,
  title: 'קונפיגורציה או קונפורמציה', subtitle: 'מה שייך לאיזה מושג?',
  source: 'Lehninger 8th ed., §1.2, Figs 1-18 to 1-21',
  pages: '139-149',
  groups: { config: 'Configuration', conform: 'Conformation' },
  items: [
    { id: 'cistrans', text: 'cis-trans isomerism', group: 'config' },
    { id: 'enant', text: 'Enantiomers', group: 'config' },
    { id: 'diast', text: 'Diastereomers', group: 'config' },
    { id: 'maleic', text: 'Maleic vs. fumaric acid', group: 'config' },
    { id: 'breakbond', text: 'Change requires breaking covalent bonds', group: 'config' },
    { id: 'stagg', text: 'Staggered ethane', group: 'conform' },
    { id: 'eclip', text: 'Eclipsed ethane', group: 'conform' },
    { id: 'rotate', text: 'Rotation about a C—C single bond', group: 'conform' },
    { id: 'nobreak', text: 'Change without breaking any bond', group: 'conform' }
  ]
});

/* ---------- 1.2: Table 1-1 ---------- */
MDK.registerDeck({
  id: 'ch01-ecoli-table', subject: 'biochem', chapter: 1, type: 'table', draft: true,
  title: 'טבלה 1-1: מרכיבי תא E. coli', subtitle: 'אחוז ממשקל התא ומספר המינים המולקולריים',
  source: 'Lehninger 8th ed., §1.2, Table 1-1',
  pages: '137',
  cols: [{ id: 'comp', label: 'Component' }, { id: 'pct', label: 'Percentage of total weight of cell' }, { id: 'num', label: 'Approximate number of different molecular species' }],
  items: [
    { id: 'water', cells: { comp: 'Water', pct: '70', num: '1' } },
    { id: 'prot', cells: { comp: 'Proteins', pct: '15', num: '3,000' } },
    { id: 'dna', cells: { comp: 'DNA', pct: '1', num: '1–4' } },
    { id: 'rna', cells: { comp: 'RNA', pct: '6', num: '>3,000' } },
    { id: 'poly', cells: { comp: 'Polysaccharides', pct: '3', num: '20' } },
    { id: 'lip', cells: { comp: 'Lipids', pct: '2', num: '50' } },
    { id: 'mono', cells: { comp: 'Monomeric subunits and intermediates', pct: '2', num: '2,600' } },
    { id: 'ions', cells: { comp: 'Inorganic ions', pct: '1', num: '20' } }
  ]
});

/* ---------- 1.2: -omes and macromolecules ---------- */
MDK.registerDeck({
  id: 'ch01-omes', subject: 'biochem', chapter: 1, type: 'pairs', draft: true,
  title: 'ה-ome-ים והמקרומולקולות', subtitle: 'מטבולום, פרוטאום, גנום ועוד',
  source: 'Lehninger 8th ed., §1.2 (Cells Contain a Universal Set of Small Molecules; Macromolecules Are the Major Constituents of Cells)',
  pages: '133-139',
  labels: { a: 'Term', b: 'Definition' },
  items: [
    { id: 'metabolome', a: 'Metabolome', b: 'All small molecules in a given cell under a specific set of conditions' },
    { id: 'metabolomics', a: 'Metabolomics', b: 'Systematic characterization of the metabolome under very specific conditions' },
    { id: 'proteome', a: 'Proteome', b: 'The sum of all the proteins functioning in a given cell' },
    { id: 'proteomics', a: 'Proteomics', b: 'Systematic characterization of the protein complement under specific conditions' },
    { id: 'genome', a: 'Genome', b: 'The entire sequence of a cell’s DNA (or RNA, in RNA viruses)' },
    { id: 'genomics', a: 'Genomics', b: 'Characterization of structure, function, evolution, and mapping of genomes' },
    { id: 'glycome', a: 'Glycome', b: 'A cell’s entire complement of carbohydrate-containing molecules' },
    { id: 'lipidome', a: 'Lipidome', b: 'The lipid-containing molecules in a cell' },
    { id: 'secondary', a: 'Secondary metabolites', b: 'Small molecules of vascular plants with plant-specific roles (scents, colors)' },
    { id: 'macromol', a: 'Macromolecules', b: 'Polymers with molecular weights above ~5,000, assembled from simple precursors' },
    { id: 'oligomers', a: 'Oligomers', b: 'Shorter polymers (Greek oligos, “few”)' },
    { id: 'informational', a: 'Informational macromolecules', b: 'Proteins and nucleic acids, with information-rich subunit sequences' }
  ]
});

/* ---------- 1.3: thermodynamics and energy coupling ---------- */
MDK.registerDeck({
  id: 'ch01-thermo-terms', subject: 'biochem', chapter: 1, type: 'pairs', draft: true,
  title: 'תרמודינמיקה ואנרגיה', subtitle: 'מערכות, אנטרופיה, אנרגיה חופשית וקטליזה',
  source: 'Lehninger 8th ed., §1.3 (Physical Foundations), Figs 1-26, 1-27',
  pages: '155-181',
  labels: { a: 'Term', b: 'Meaning' },
  items: [
    { id: 'steady', a: 'Dynamic steady state', b: 'Constant composition from balanced synthesis and breakdown; far from equilibrium' },
    { id: 'isolated', a: 'Isolated system', b: 'Exchanges neither matter nor energy with its surroundings' },
    { id: 'closed', a: 'Closed system', b: 'Exchanges energy but not matter with its surroundings' },
    { id: 'open', a: 'Open system', b: 'Exchanges both matter and energy; a living organism is one' },
    { id: 'first', a: 'First law of thermodynamics', b: 'Energy is conserved: the total energy of the universe remains constant' },
    { id: 'entropy', a: 'Entropy (S)', b: 'Randomness or disorder of the components of a chemical system' },
    { id: 'enthalpy', a: 'Enthalpy (H)', b: 'Heat content; roughly reflects the number and kinds of bonds' },
    { id: 'freeenergy', a: 'Free-energy change (ΔG)', b: 'ΔG = ΔH − TΔS; a process is spontaneous only if ΔG is negative' },
    { id: 'exergonic', a: 'Exergonic reaction', b: 'Releases free energy; ΔG is negative' },
    { id: 'endergonic', a: 'Endergonic reaction', b: 'Requires an input of energy; ΔG is positive' },
    { id: 'equilib', a: 'System at equilibrium', b: 'ΔG = 0: no driving force remains and no work can be done' },
    { id: 'dg0', a: 'Standard free-energy change (ΔG°)', b: 'ΔG° = −RT ln K_eq_' },
    { id: 'keqbig', a: 'K_eq_ ≫ 1', b: 'ΔG° is large and negative' },
    { id: 'keqsmall', a: 'K_eq_ ≪ 1', b: 'ΔG° is large and positive' },
    { id: 'common', a: 'Common intermediate (P_i_)', b: 'Shared by two reactions so they can be coupled into a third reaction' },
    { id: 'atp', a: 'ATP', b: 'Major carrier of chemical energy; kept far above its equilibrium concentration' },
    { id: 'activation', a: 'Activation energy (ΔG^‡^)', b: 'Energy difference between the ground-state reactant and the transition state' },
    { id: 'enzyme', a: 'Enzyme', b: 'Biocatalyst that lowers activation energy by binding the transition state' },
    { id: 'feedback', a: 'Feedback inhibition', b: 'A pathway’s end product inhibits the first enzyme of that pathway' }
  ]
});

MDK.registerDeck({
  id: 'ch01-atp-coupling', subject: 'biochem', chapter: 1, type: 'table', draft: true,
  title: 'צימוד אנרגטי: גלוקוז ו-ATP', subtitle: 'אנרגיה חופשית סטנדרטית ברת-חיבור',
  source: 'Lehninger 8th ed., §1.3, Fig. 1-26b, Worked Examples 1-2 and 1-3',
  pages: '175-179',
  cols: [{ id: 'rx', label: 'Reaction' }, { id: 'dg', label: 'ΔG° (kJ/mol)' }, { id: 'kind', label: 'Description' }],
  items: [
    { id: 'r1', cells: { rx: 'Glucose + P_i_ → glucose 6-phosphate', dg: '+13.8', kind: 'Reaction 1: endergonic, does not occur spontaneously' } },
    { id: 'r2', cells: { rx: 'ATP → ADP + P_i_', dg: '−30.5', kind: 'Reaction 2: highly exergonic' } },
    { id: 'r3', cells: { rx: 'Glucose + ATP → glucose 6-phosphate + ADP', dg: '−16.7', kind: 'Reaction 3 (sum of 1 and 2): exergonic, spontaneous' } },
    { id: 'r4', cells: { rx: 'ADP + P_i_ → ATP (standard conditions)', dg: '+30.5', kind: 'Reverse of ATP breakdown: at least 30.5 kJ must be supplied per mol' } }
  ]
});

MDK.registerDeck({
  id: 'ch01-coupling-diagram', subject: 'biochem', chapter: 1, type: 'diagram', draft: true,
  title: 'צימוד תגובות דרך תוצר ביניים משותף', subtitle: 'גלוקוז → גלוקוז 6-פוספט בעזרת ATP',
  source: 'Lehninger 8th ed., §1.3, Fig. 1-26b and surrounding text',
  pages: '168-177',
  items: [{
    id: 'glc-atp', title: 'Coupling through the common intermediate P_i_',
    w: 4, h: 3,
    nodes: [
      { id: 'glc', x: 0, y: 0, text: 'Glucose' },
      { id: 'g6p', x: 3, y: 0, text: 'Glucose 6-phosphate' },
      { id: 'pi', x: 1.5, y: 1, text: 'P_i_', kind: 'oval' },
      { id: 'atp', x: 0, y: 2, text: 'ATP' },
      { id: 'adp', x: 3, y: 2, text: 'ADP' }
    ],
    edges: [
      ['glc', 'g6p', 'Reaction 1: endergonic'],
      ['pi', 'g6p', 'consumed in reaction 1'],
      ['atp', 'pi', 'produced in reaction 2'],
      ['atp', 'adp', 'Reaction 2: exergonic']
    ],
    blanks: ['g6p', 'pi', 'atp', 'adp']
  }]
});

/* ---------- 1.3: catabolism vs anabolism ---------- */
MDK.registerDeck({
  id: 'ch01-catab-anab', subject: 'biochem', chapter: 1, type: 'sort', draft: true,
  title: 'קטבוליזם ואנבוליזם', subtitle: 'לאיזה סוג מסלולים כל תיאור שייך?',
  source: 'Lehninger 8th ed., §1.3 (Enzymes Promote Sequences of Chemical Reactions)',
  pages: '182-183',
  groups: { cata: 'Catabolism', ana: 'Anabolism' },
  items: [
    { id: 'degrade', text: 'Degradative pathways', group: 'cata' },
    { id: 'nutrients', text: 'Breaks nutrients into simple products', group: 'cata' },
    { id: 'yield', text: 'Free-energy-yielding reactions', group: 'cata' },
    { id: 'makeatp', text: 'Energy released drives ATP synthesis', group: 'cata' },
    { id: 'nadh', text: 'Produces reduced NADH and NADPH', group: 'cata' },
    { id: 'synth', text: 'Synthetic pathways', group: 'ana' },
    { id: 'bigger', text: 'Small precursors to larger molecules', group: 'ana' },
    { id: 'protna', text: 'Builds proteins and nucleic acids', group: 'ana' },
    { id: 'needE', text: 'Invariably requires energy input', group: 'ana' }
  ]
});
