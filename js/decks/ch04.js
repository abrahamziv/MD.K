/* Biochemistry, Lehninger 8th ed., chapter 4 (The Three-Dimensional Structure of Proteins). See docs/FORMATS.md.
   Facts entered from the chapter text; Table 4-1 and Table 4-3 checked against the page images. */

MDK.registerDeck({
  id: 'ch04-terms', subject: 'biochem', chapter: 4, type: 'pairs',
  title: 'מושגי מבנה החלבון', subtitle: 'רמות המבנה, מוטיב, דומיין, דנטורציה',
  source: 'Lehninger 8th ed., §4.1-4.4',
  pages: '478-480, 493, 515, 536-537, 548-549, 554-559',
  draft: true,
  labels: { a: 'Term', b: 'Definition' },
  items: [
    { id: 'conf',   a: 'Conformation', b: 'Any structural state a protein can reach without breaking covalent bonds' },
    { id: 'native', a: 'Native protein', b: 'A protein in its functional, folded conformation' },
    { id: 'sec',    a: 'Secondary structure', b: 'Local spatial arrangement of the main-chain atoms of a segment of polypeptide' },
    { id: 'ter',    a: 'Tertiary structure', b: 'Overall three-dimensional arrangement of all atoms in a protein' },
    { id: 'quat',   a: 'Quaternary structure', b: 'Arrangement of protein subunits in a three-dimensional complex' },
    { id: 'motif',  a: 'Motif (fold)', b: 'Recognizable folding pattern of two or more secondary-structure elements and their connections' },
    { id: 'domain', a: 'Domain', b: 'Part of a polypeptide chain that is independently stable or can move as a single entity' },
    { id: 'idp',    a: 'Intrinsically disordered protein', b: 'Protein (or segment) lacking a stable, definable three-dimensional structure' },
    { id: 'denat',  a: 'Denaturation', b: 'Loss of three-dimensional structure sufficient to cause loss of function' },
    { id: 'renat',  a: 'Renaturation', b: 'Denatured protein regains native structure and activity when native conditions are restored' },
    { id: 'proteo', a: 'Proteostasis', b: 'Continual maintenance of the active set of cellular proteins under given conditions' },
    { id: 'chap',   a: 'Chaperones', b: 'Proteins that assist the folding of partially folded or misfolded polypeptides' },
    { id: 'protomer', a: 'Protomer', b: 'Repeating structural unit (one subunit or a group) of an oligomeric protein' },
    { id: 'oligo',  a: 'Oligomer (multimer)', b: 'A multisubunit protein' }
  ]
});

MDK.registerDeck({
  id: 'ch04-dihedral', subject: 'biochem', chapter: 4, type: 'table',
  title: 'טבלה 4-1: זוויות ϕ ו-ψ', subtitle: 'זוויות דיהדרליות אידיאליות במבנים שניוניים',
  source: 'Lehninger 8th ed., Table 4-1',
  pages: '496',
  draft: true,
  cols: [{ id: 'str', label: 'Structure' }, { id: 'phi', label: 'ϕ' }, { id: 'psi', label: 'ψ' }],
  items: [
    { id: 'alpha',  cells: { str: 'α Helix', phi: '−57°', psi: '−47°' } },
    { id: 'banti',  cells: { str: 'β Conformation, antiparallel', phi: '−139°', psi: '+135°' } },
    { id: 'bpar',   cells: { str: 'β Conformation, parallel', phi: '−119°', psi: '+113°' } },
    { id: 'coll',   cells: { str: 'Collagen triple helix', phi: '−51°', psi: '+153°' } },
    { id: 't1a',    cells: { str: 'β Turn type I, i + 1', phi: '−60°', psi: '−30°' } },
    { id: 't1b',    cells: { str: 'β Turn type I, i + 2', phi: '−90°', psi: '0°' } },
    { id: 't2a',    cells: { str: 'β Turn type II, i + 1', phi: '−60°', psi: '+120°' } },
    { id: 't2b',    cells: { str: 'β Turn type II, i + 2', phi: '+80°', psi: '0°' } }
  ]
});

MDK.registerDeck({
  id: 'ch04-globular-ss', subject: 'biochem', chapter: 4, type: 'table',
  title: 'טבלה 4-3: α helix ו-β בחלבונים גלובולריים', subtitle: 'אחוז השאריות בכל מבנה שניוני',
  source: 'Lehninger 8th ed., Table 4-3',
  pages: '535-536',
  draft: true,
  cols: [{ id: 'prot', label: 'Protein (total residues)' }, { id: 'a', label: 'α Helix (% of residues)' }, { id: 'b', label: 'β Conformation (% of residues)' }],
  items: [
    { id: 'chymo',  cells: { prot: 'Chymotrypsin (247)', a: '14', b: '45' } },
    { id: 'rnase',  cells: { prot: 'Ribonuclease (124)', a: '26', b: '35' } },
    { id: 'cpa',    cells: { prot: 'Carboxypeptidase (307)', a: '38', b: '17' } },
    { id: 'cytc',   cells: { prot: 'Cytochrome c (104)', a: '39', b: '0' } },
    { id: 'lyso',   cells: { prot: 'Lysozyme (129)', a: '40', b: '12' } },
    { id: 'myo',    cells: { prot: 'Myoglobin (153)', a: '78', b: '0' } }
  ]
});

MDK.registerDeck({
  id: 'ch04-sort-secondary', subject: 'biochem', chapter: 4, type: 'sort',
  title: 'מיון תכונות למבנה שניוני', subtitle: 'α helix, β conformation, קולגן, β turn',
  source: 'Lehninger 8th ed., §4.2, §4.3, Table 4-1',
  pages: '493-506, 519-522',
  draft: true,
  groups: { helix: 'α Helix', beta: 'β Conformation', coll: 'Collagen helix', turn: 'β Turn' },
  items: [
    { id: 'h1', text: '3.6 residues per turn', group: 'helix' },
    { id: 'h2', text: 'Repeat of about 5.4 Å per turn', group: 'helix' },
    { id: 'h3', text: 'R groups point outward', group: 'helix' },
    { id: 'h4', text: 'ϕ = −57°, ψ = −47°', group: 'helix' },
    { id: 'b1', text: 'Zigzag, pleated strands', group: 'beta' },
    { id: 'b2', text: 'H bonds between adjacent strands', group: 'beta' },
    { id: 'b3', text: 'Antiparallel form twice as frequent', group: 'beta' },
    { id: 'b4', text: 'Repeat period 6.5 Å (parallel)', group: 'beta' },
    { id: 'c1', text: 'Left-handed, 3 residues per turn', group: 'coll' },
    { id: 'c2', text: 'Gly–X–Y repeating tripeptide', group: 'coll' },
    { id: 'c3', text: 'Three α chains, right-handed twist', group: 'coll' },
    { id: 'c4', text: 'ϕ = −51°, ψ = +153°', group: 'coll' },
    { id: 't1', text: '180° turn involving four residues', group: 'turn' },
    { id: 't2', text: 'Gly and Pro often found here', group: 'turn' },
    { id: 't3', text: 'Type I more frequent than type II', group: 'turn' },
    { id: 't4', text: 'Connects antiparallel β strands', group: 'turn' }
  ]
});

MDK.registerDeck({
  id: 'ch04-sort-fibrous', subject: 'biochem', chapter: 4, type: 'sort',
  title: 'חלבונים סיביים', subtitle: 'α-keratin, collagen, silk fibroin',
  source: 'Lehninger 8th ed., §4.3, Table 4-2',
  pages: '516-529',
  draft: true,
  groups: { ker: 'α-Keratin', col: 'Collagen', fib: 'Silk fibroin' },
  items: [
    { id: 'k1', text: 'Hair, nails, claws, horns, hooves', group: 'ker' },
    { id: 'k2', text: 'Cross-linked by disulfide bonds', group: 'ker' },
    { id: 'k3', text: 'Left-handed coiled coil of 2 α helices', group: 'ker' },
    { id: 'k4', text: 'Rich in Ala, Val, Leu, Ile, Met, Phe', group: 'ker' },
    { id: 'c1', text: 'Tendons, cartilage, bone, cornea', group: 'col' },
    { id: 'c2', text: 'Rich in Gly, Pro and 4-Hyp', group: 'col' },
    { id: 'c3', text: 'High tensile strength, without stretch', group: 'col' },
    { id: 'c4', text: 'Vitamin C needed for Pro hydroxylation', group: 'col' },
    { id: 'f1', text: 'Produced by insects and spiders', group: 'fib' },
    { id: 'f2', text: 'Antiparallel β sheets', group: 'fib' },
    { id: 'f3', text: 'Small R groups; sheets pack closely', group: 'fib' },
    { id: 'f4', text: 'Soft, flexible filaments', group: 'fib' }
  ]
});

MDK.registerDeck({
  id: 'ch04-folding-helpers', subject: 'biochem', chapter: 4, type: 'pairs',
  title: 'עזרים לקיפול חלבונים', subtitle: 'Hsp70, chaperonins, PDI, PPI',
  source: 'Lehninger 8th ed., §4.4',
  pages: '567-571',
  draft: true,
  labels: { a: 'Folding helper', b: 'Role' },
  items: [
    { id: 'hsp70',  a: 'Hsp70 family', b: 'Binds hydrophobic regions of unfolded polypeptides; cycle driven by ATP hydrolysis' },
    { id: 'hsp40',  a: 'Hsp40', b: 'Interacts with Hsp70-ATP and triggers ATP hydrolysis' },
    { id: 'nef',    a: 'Nucleotide-exchange factor (NEF)', b: 'Needed for dissociation of ADP and recycling of Hsp70' },
    { id: 'groel',  a: 'GroEL/GroES', b: 'E. coli chaperonin: two back-to-back chambers in which a protein folds' },
    { id: 'hsp60',  a: 'Hsp60', b: 'Eukaryotic chaperonin system analogous to GroEL/GroES' },
    { id: 'pdi',    a: 'Protein disulfide isomerase (PDI)', b: 'Shuffles disulfide bonds until the native bonds are formed' },
    { id: 'ppi',    a: 'Peptide prolyl cis-trans isomerase (PPI)', b: 'Interconverts cis and trans isomers of Pro peptide bonds' }
  ]
});

MDK.registerDeck({
  id: 'ch04-methods', subject: 'biochem', chapter: 4, type: 'pairs',
  title: 'שיטות לקביעת מבנה', subtitle: 'קריסטלוגרפיה, NMR, cryo-EM',
  source: 'Lehninger 8th ed., §4.5',
  pages: '581-598',
  draft: true,
  labels: { a: 'Method', b: 'Key feature' },
  items: [
    { id: 'xray', a: 'X-ray crystallography', b: 'Needs a well-ordered protein crystal; diffraction spots give an electron-density map' },
    { id: 'fourier', a: 'Fourier transform', b: 'Mathematical step that reconstructs the electron-density map from the diffraction spots' },
    { id: 'nmr',  a: 'NMR', b: 'Done on molecules in solution; yields distance constraints between atoms' },
    { id: 'noesy', a: 'NOESY (NOE)', b: 'Distance-dependent coupling of nuclear spins in nearby atoms through space' },
    { id: 'tocsy', a: 'TOCSY', b: 'Coupling of nuclear spins in atoms connected by covalent bonds' },
    { id: 'cryo', a: 'Cryo-electron microscopy', b: 'Many individual particles frozen in vitreous ice; 2D images combined into a 3D structure' }
  ]
});

MDK.registerDeck({
  id: 'ch04-order', subject: 'biochem', chapter: 4, type: 'order',
  title: 'סדר תהליכים בפרק 4', subtitle: 'קיפול היררכי, ניסוי Anfinsen, Hsp70, קריסטלוגרפיה',
  source: 'Lehninger 8th ed., §4.4, §4.5; Figs. 4-25, 4-26, 4-28, 4-30',
  pages: '558-568, 586-587',
  draft: true,
  items: [
    { id: 'hier', title: 'Hierarchical protein folding',
      steps: ['Local secondary structures (α helices, β sheets) form', 'Longer-range interactions join elements of secondary structure',
              'Motifs form', 'Complete domains form', 'Entire polypeptide is folded'],
      note: 'מקומי לגלובלי' },
    { id: 'anfinsen', title: 'Anfinsen: renaturation of ribonuclease A',
      steps: ['Native ribonuclease A (active)', 'Urea and reducing agent added', 'Four disulfide bonds cleaved to eight Cys; activity lost',
              'Urea and reducing agent removed', 'Protein refolds spontaneously; disulfides re-form; activity restored'] },
    { id: 'hsp70', title: 'Hsp70 chaperone cycle',
      steps: ['Unfolded protein binds open, ATP-bound Hsp70', 'Hsp40 triggers ATP hydrolysis', 'Closed Hsp70-ADP traps the unfolded protein',
              'NEF promotes ADP dissociation and Hsp70 recycling', 'Released polypeptide may take up native conformation'] },
    { id: 'xray', title: 'X-ray crystallography',
      steps: ['Protein crystal placed in x-ray beam', 'Diffraction spots (reflections) recorded', 'Fourier transform gives electron-density map',
              'Structural model built to fit the map'] }
  ]
});
