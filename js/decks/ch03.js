/* Biochemistry, Lehninger chapter 3 (Amino Acids, Peptides, and Proteins): decks. See docs/FORMATS.md.
   All facts from Lehninger 8th ed., chapter 3 (Table 3-1 .. 3-6, Figs 3-5, 3-8, 3-10 ...). */
(function () {
  const SRC = 'Lehninger, Principles of Biochemistry, 8th ed.';

  /* ---------- 20 amino acids, drawn at pH 7 as in Fig. 3-5 ----------
     Backbone (shared): H3N+ - C(alpha)(H) - COO-. Side chain is built from `sc`: atoms [x,y,label,charge?]
     in absolute coordinates (first atom bonded to C-alpha at (1,0)); bonds [i,j,order] index into sc, i = -1 is C-alpha.
     The side chain (R group) is what the hint box highlights, as the shaded part of Fig. 3-5. */
  const BB = [[0, 0, 'H₃N', '+'], [1, 0, 'C'], [2, 0, 'COO', '−'], [1, -1, 'H']];
  const BBB = [[0, 1], [1, 2], [1, 3]];
  function aa(id, name, cat, confuse, sc, scb) {
    const a = BB.concat(sc), b = BBB.slice();
    for (const [i, j, o] of scb) b.push([i < 0 ? 1 : i + 4, j + 4, o || 1]);
    return { id, name, cat, confuse, s: { a, b, h: sc.map((_, i) => i + 4) } };
  }
  const AAS = [
    aa('gly', 'Glycine', 'ALI', ['ala', 'ser', 'pro'], [[1, 1, 'H']], [[-1, 0]]),
    aa('ala', 'Alanine', 'ALI', ['gly', 'val', 'ser'], [[1, 1, 'CH₃']], [[-1, 0]]),
    aa('val', 'Valine', 'ALI', ['leu', 'ile', 'ala'],
      [[1, 1, 'CH'], [0.13, 1.5, 'CH₃'], [1.87, 1.5, 'CH₃']], [[-1, 0], [0, 1], [0, 2]]),
    aa('leu', 'Leucine', 'ALI', ['ile', 'val', 'lys'],
      [[1, 1, 'CH₂'], [1, 2, 'CH'], [0.13, 2.5, 'CH₃'], [1.87, 2.5, 'CH₃']], [[-1, 0], [0, 1], [1, 2], [1, 3]]),
    aa('ile', 'Isoleucine', 'ALI', ['leu', 'val', 'thr'],
      [[1, 1, 'CH'], [1.87, 1.5, 'CH₃'], [0.13, 1.5, 'CH₂'], [0.13, 2.5, 'CH₃']], [[-1, 0], [0, 1], [0, 2], [2, 3]]),
    aa('met', 'Methionine', 'ALI', ['cys', 'leu', 'lys'],
      [[1, 1, 'CH₂'], [1, 2, 'CH₂'], [1, 3, 'S'], [1, 4, 'CH₃']], [[-1, 0], [0, 1], [1, 2], [2, 3]]),
    { id: 'pro', name: 'Proline', cat: 'ALI', confuse: ['ala', 'gly', 'val'],
      s: { a: [[0, 0, 'H₂N', '+'], [1, 0, 'C'], [2, 0, 'COO', '−'], [1, -1, 'H'],
               [1.31, 0.95, 'CH₂'], [0.5, 1.54, 'CH₂'], [-0.31, 0.95, 'CH₂']],
           b: [[0, 1], [1, 2], [1, 3], [1, 4], [4, 5], [5, 6], [6, 0]], h: [4, 5, 6] } },
    aa('phe', 'Phenylalanine', 'ARO', ['tyr', 'trp', 'his'],
      [[1, 1, 'CH₂'], [1, 2, 'C'], [1.87, 2.5, 'CH'], [1.87, 3.5, 'CH'], [1, 4, 'CH'], [0.13, 3.5, 'CH'], [0.13, 2.5, 'CH']],
      [[-1, 0], [0, 1], [1, 2, 2], [2, 3], [3, 4, 2], [4, 5], [5, 6, 2], [6, 1]]),
    aa('tyr', 'Tyrosine', 'ARO', ['phe', 'trp', 'ser'],
      [[1, 1, 'CH₂'], [1, 2, 'C'], [1.87, 2.5, 'CH'], [1.87, 3.5, 'CH'], [1, 4, 'C'], [0.13, 3.5, 'CH'], [0.13, 2.5, 'CH'], [1, 5, 'OH']],
      [[-1, 0], [0, 1], [1, 2, 2], [2, 3], [3, 4, 2], [4, 5], [5, 6, 2], [6, 1], [4, 7]]),
    aa('trp', 'Tryptophan', 'ARO', ['phe', 'tyr', 'his'],
      [[1, 1, 'CH₂'], [1, 2, 'C'], [1.59, 2.81, 'CH'], [1, 3.62, 'NH'], [0.05, 3.31, 'C'], [0.05, 2.31, 'C'],
       [-0.82, 1.81, 'CH'], [-1.68, 2.31, 'CH'], [-1.68, 3.31, 'CH'], [-0.82, 3.81, 'CH']],
      [[-1, 0], [0, 1], [1, 2, 2], [2, 3], [3, 4], [4, 5], [5, 1], [5, 6, 2], [6, 7], [7, 8, 2], [8, 9], [9, 4, 2]]),
    aa('ser', 'Serine', 'POL', ['thr', 'cys', 'tyr'],
      [[1, 1, 'CH₂'], [1, 2, 'OH']], [[-1, 0], [0, 1]]),
    aa('thr', 'Threonine', 'POL', ['ser', 'val', 'ile'],
      [[1, 1, 'CH'], [0.13, 1.5, 'OH'], [1.87, 1.5, 'CH₃']], [[-1, 0], [0, 1], [0, 2]]),
    aa('cys', 'Cysteine', 'POL', ['ser', 'met', 'thr'],
      [[1, 1, 'CH₂'], [1, 2, 'SH']], [[-1, 0], [0, 1]]),
    aa('asn', 'Asparagine', 'POL', ['gln', 'asp', 'ser'],
      [[1, 1, 'CH₂'], [1, 2, 'C'], [1.87, 2.5, 'O'], [0.13, 2.5, 'NH₂']], [[-1, 0], [0, 1], [1, 2, 2], [1, 3]]),
    aa('gln', 'Glutamine', 'POL', ['asn', 'glu', 'ser'],
      [[1, 1, 'CH₂'], [1, 2, 'CH₂'], [1, 3, 'C'], [1.87, 3.5, 'O'], [0.13, 3.5, 'NH₂']],
      [[-1, 0], [0, 1], [1, 2], [2, 3, 2], [2, 4]]),
    aa('lys', 'Lysine', 'POS', ['arg', 'his', 'leu'],
      [[1, 1, 'CH₂'], [1, 2, 'CH₂'], [1, 3, 'CH₂'], [1, 4, 'CH₂'], [1, 5, 'NH₃', '+']],
      [[-1, 0], [0, 1], [1, 2], [2, 3], [3, 4]]),
    aa('arg', 'Arginine', 'POS', ['lys', 'his', 'gln'],
      [[1, 1, 'CH₂'], [1, 2, 'CH₂'], [1, 3, 'CH₂'], [1, 4, 'NH'], [1, 5, 'C'], [1.87, 5.5, 'NH₂', '+'], [0.13, 5.5, 'NH₂']],
      [[-1, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5, 2], [4, 6]]),
    aa('his', 'Histidine', 'POS', ['lys', 'arg', 'trp'],
      [[1, 1, 'CH₂'], [1, 2, 'C'], [1.81, 2.59, 'CH'], [1.5, 3.54, 'NH'], [0.5, 3.54, 'CH'], [0.19, 2.59, 'N']],
      [[-1, 0], [0, 1], [1, 2, 2], [2, 3], [3, 4], [4, 5, 2], [5, 1]]),
    aa('asp', 'Aspartate', 'NEG', ['glu', 'asn', 'ser'],
      [[1, 1, 'CH₂'], [1, 2, 'COO', '−']], [[-1, 0], [0, 1]]),
    aa('glu', 'Glutamate', 'NEG', ['asp', 'gln', 'ser'],
      [[1, 1, 'CH₂'], [1, 2, 'CH₂'], [1, 3, 'COO', '−']], [[-1, 0], [0, 1], [1, 2]])
  ];

  MDK.registerDeck({
    id: 'ch03-aa-structures', subject: 'biochem', chapter: 3, type: 'structure',
    title: '20 חומצות האמינו', subtitle: 'זיהוי המבנה לפי שרשרת הצד (R) — במצב יינון ב-pH 7',
    source: SRC + ', §3.1, Fig. 3-5', pages: '368', draft: true,
    cats: { ALI: 'שרשרת אליפטית לא קוטבית', ARO: 'שרשרת ארומטית', POL: 'קוטבית ללא מטען',
            POS: 'טעונה חיובית (בסיסית)', NEG: 'טעונה שלילית (חומצית)' },
    items: AAS
  });

  /* ---------- Table 3-1 data (verified on page images, PDF pp. 366-367) ---------- */
  const T = [
    // id, name, 3, 1, class, Mr, pK1, pK2, pKR, pI
    ['gly', 'Glycine', 'Gly', 'G', 'Nonpolar, aliphatic', 75, '2.34', '9.60', '', '5.97'],
    ['ala', 'Alanine', 'Ala', 'A', 'Nonpolar, aliphatic', 89, '2.34', '9.69', '', '6.01'],
    ['pro', 'Proline', 'Pro', 'P', 'Nonpolar, aliphatic', 115, '1.99', '10.96', '', '6.48'],
    ['val', 'Valine', 'Val', 'V', 'Nonpolar, aliphatic', 117, '2.32', '9.62', '', '5.97'],
    ['leu', 'Leucine', 'Leu', 'L', 'Nonpolar, aliphatic', 131, '2.36', '9.60', '', '5.98'],
    ['ile', 'Isoleucine', 'Ile', 'I', 'Nonpolar, aliphatic', 131, '2.36', '9.68', '', '6.02'],
    ['met', 'Methionine', 'Met', 'M', 'Nonpolar, aliphatic', 149, '2.28', '9.21', '', '5.74'],
    ['phe', 'Phenylalanine', 'Phe', 'F', 'Aromatic', 165, '1.83', '9.13', '', '5.48'],
    ['tyr', 'Tyrosine', 'Tyr', 'Y', 'Aromatic', 181, '2.20', '9.11', '10.07', '5.66'],
    ['trp', 'Tryptophan', 'Trp', 'W', 'Aromatic', 204, '2.38', '9.39', '', '5.89'],
    ['ser', 'Serine', 'Ser', 'S', 'Polar, uncharged', 105, '2.21', '9.15', '', '5.68'],
    ['thr', 'Threonine', 'Thr', 'T', 'Polar, uncharged', 119, '2.11', '9.62', '', '5.87'],
    ['cys', 'Cysteine', 'Cys', 'C', 'Polar, uncharged', 121, '1.96', '10.28', '8.18', '5.07'],
    ['asn', 'Asparagine', 'Asn', 'N', 'Polar, uncharged', 132, '2.02', '8.80', '', '5.41'],
    ['gln', 'Glutamine', 'Gln', 'Q', 'Polar, uncharged', 146, '2.17', '9.13', '', '5.65'],
    ['lys', 'Lysine', 'Lys', 'K', 'Positively charged', 146, '2.18', '8.95', '10.53', '9.74'],
    ['his', 'Histidine', 'His', 'H', 'Positively charged', 155, '1.82', '9.17', '6.00', '7.59'],
    ['arg', 'Arginine', 'Arg', 'R', 'Positively charged', 174, '2.17', '9.04', '12.48', '10.76'],
    ['asp', 'Aspartate', 'Asp', 'D', 'Negatively charged', 133, '1.88', '9.60', '3.65', '2.77'],
    ['glu', 'Glutamate', 'Glu', 'E', 'Negatively charged', 147, '2.19', '9.67', '4.25', '3.22']
  ];

  MDK.registerDeck({
    id: 'ch03-aa-abbrev', subject: 'biochem', chapter: 3, type: 'table',
    title: 'קיצורים של חומצות האמינו', subtitle: 'שם, קיצור של 3 אותיות, סימול של אות אחת ומשקל מולקולרי',
    source: SRC + ', Table 3-1', pages: '366-367', draft: true,
    cols: [{ id: 'n', label: 'Amino acid' }, { id: 't', label: '3-letter' }, { id: 'o', label: '1-letter' },
           { id: 'cl', label: 'R-group class' }, { id: 'mr', label: 'Mr' }],
    items: T.map(r => ({ id: r[0], cells: { n: r[1], t: r[2], o: r[3], cl: r[4], mr: String(r[5]) } }))
  });

  MDK.registerDeck({
    id: 'ch03-aa-pka', subject: 'biochem', chapter: 3, type: 'table',
    title: 'ערכי pK ו-pI של חומצות האמינו', subtitle: 'קבוצת COOH, קבוצת NH3 ונקודה איזואלקטרית',
    source: SRC + ', Table 3-1', pages: '366-367', draft: true,
    cols: [{ id: 'n', label: 'Amino acid' }, { id: 'p1', label: 'pK1 (—COOH)' }, { id: 'p2', label: 'pK2 (—NH3+)' }, { id: 'pi', label: 'pI' }],
    items: T.map(r => ({ id: r[0], cells: { n: r[1], p1: r[6], p2: r[7], pi: r[9] } }))
  });

  MDK.registerDeck({
    id: 'ch03-aa-pkr', subject: 'biochem', chapter: 3, type: 'table',
    title: 'חומצות אמינו עם קבוצת R מתיינת', subtitle: 'pKR של שרשרת הצד ונקודה איזואלקטרית',
    source: SRC + ', Table 3-1; text of §3.1 (histidine is the only R group with pK near neutrality)', pages: '366-367, 378', draft: true,
    cols: [{ id: 'n', label: 'Amino acid' }, { id: 'pr', label: 'pKR (R group)' }, { id: 'pi', label: 'pI' }],
    items: T.filter(r => r[8]).map(r => ({ id: r[0], cells: { n: r[1], pr: r[8], pi: r[9] } }))
  });

  MDK.registerDeck({
    id: 'ch03-aa-sort', subject: 'biochem', chapter: 3, type: 'sort',
    title: 'מיון חומצות אמינו לפי מחלקה', subtitle: 'חמש מחלקות לפי קוטביות ומטען שרשרת ה-R',
    source: SRC + ', Table 3-1 / Fig. 3-5', pages: '366-368', draft: true,
    groups: { ALI: 'Nonpolar, aliphatic', ARO: 'Aromatic', POL: 'Polar, uncharged', POS: 'Positively charged', NEG: 'Negatively charged' },
    items: T.map(r => ({ id: r[0], text: r[1], group: { 'Nonpolar, aliphatic': 'ALI', 'Aromatic': 'ARO', 'Polar, uncharged': 'POL',
      'Positively charged': 'POS', 'Negatively charged': 'NEG' }[r[4]] }))
  });

  /* ---------- Uncommon amino acids (Fig. 3-8 and text, p. 370-372) ---------- */
  MDK.registerDeck({
    id: 'ch03-uncommon', subject: 'biochem', chapter: 3, type: 'pairs',
    title: 'חומצות אמינו לא שכיחות', subtitle: 'מה הן ואיפה הן נמצאות',
    source: SRC + ', §3.1, Fig. 3-8', pages: '371-373', draft: true,
    labels: { a: 'Uncommon amino acid', b: 'Description' },
    items: [
      { id: 'hyp', a: '4-Hydroxyproline', b: 'Derivative of proline; found in the fibrous protein collagen' },
      { id: 'gla', a: 'γ-Carboxyglutamate', b: 'Found in prothrombin and other Ca^2+^-binding proteins' },
      { id: 'des', a: 'Desmosine', b: 'Derivative of four Lys residues; found in the fibrous protein elastin' },
      { id: 'sec', a: 'Selenocysteine', b: 'Contains selenium rather than the sulfur of cysteine; derived from serine' },
      { id: 'pyl', a: 'Pyrrolysine', b: 'Found in some methanogenic archaea and one bacterium; role in methane biosynthesis' },
      { id: 'orn', a: 'Ornithine', b: 'Not in proteins; intermediate in arginine biosynthesis and the urea cycle' },
      { id: 'cit', a: 'Citrulline', b: 'Not in proteins; intermediate in arginine biosynthesis and the urea cycle' },
      { id: 'pser', a: 'Phosphoserine', b: 'Reversible modification (phosphorylation), the most common regulatory modification' }
    ]
  });

  /* ---------- Terms ---------- */
  MDK.registerDeck({
    id: 'ch03-terms', subject: 'biochem', chapter: 3, type: 'pairs',
    title: 'מושגי יסוד: חומצות אמינו, פפטידים וחלבונים', subtitle: 'מונח והגדרתו כפי שהספר מגדיר',
    source: SRC + ', §3.1-3.4', pages: '373-382, 387-391, 415-416', draft: true,
    labels: { a: 'Term', b: 'Definition' },
    items: [
      { id: 'zw', a: 'Zwitterion', b: 'Dipolar ion (German “hybrid ion”) of an amino acid; can act as acid or base' },
      { id: 'amph', a: 'Ampholytes', b: 'Substances with a dual acid-base nature (amphoteric electrolytes)' },
      { id: 'pi', a: 'Isoelectric point (pI)', b: 'The pH at which the net electric charge is zero' },
      { id: 'pb', a: 'Peptide bond', b: 'Substituted amide linkage formed by condensation (loss of water) between two amino acids' },
      { id: 'res', a: 'Residue', b: 'The part of an amino acid left after the elements of water are removed' },
      { id: 'oligo', a: 'Oligopeptide', b: 'A few amino acids joined by peptide bonds' },
      { id: 'poly', a: 'Polypeptide', b: 'Many amino acids joined by peptide bonds' },
      { id: 'nterm', a: 'Amino-terminal (N-terminal) residue', b: 'Residue at the end of a peptide with a free α-amino group' },
      { id: 'cterm', a: 'Carboxyl-terminal (C-terminal) residue', b: 'Residue at the end of a peptide with a free carboxyl group' },
      { id: 'proto', a: 'Protomer', b: 'Identical unit in an oligomeric protein (one or more polypeptide chains)' },
      { id: 'conj', a: 'Conjugated protein', b: 'Protein with permanently associated chemical components in addition to amino acids' },
      { id: 'pros', a: 'Prosthetic group', b: 'The non–amino acid part of a conjugated protein' },
      { id: 'prot', a: 'Proteome', b: 'The entire complement of proteins in a cell' },
      { id: 'prim', a: 'Primary structure', b: 'All covalent bonds (peptide and disulfide) linking residues; chiefly the amino acid sequence' },
      { id: 'sec2', a: 'Secondary structure', b: 'Particularly stable arrangements of residues giving recurring structural patterns' },
      { id: 'tert', a: 'Tertiary structure', b: 'All aspects of the three-dimensional folding of a polypeptide' },
      { id: 'quat', a: 'Quaternary structure', b: 'Arrangement in space of two or more polypeptide subunits' }
    ]
  });

  /* ---------- Table 3-4 ---------- */
  MDK.registerDeck({
    id: 'ch03-conjugated', subject: 'biochem', chapter: 3, type: 'table',
    title: 'חלבונים מצומדים', subtitle: 'קבוצה תותבתית ודוגמה',
    source: SRC + ', Table 3-4', pages: '391', draft: true,
    cols: [{ id: 'c', label: 'Class' }, { id: 'p', label: 'Prosthetic group' }, { id: 'e', label: 'Example' }],
    items: [
      { id: 'lip', cells: { c: 'Lipoproteins', p: 'Lipids', e: 'β_1_-Lipoprotein of blood' } },
      { id: 'gly', cells: { c: 'Glycoproteins', p: 'Carbohydrates', e: 'Immunoglobulin G' } },
      { id: 'pho', cells: { c: 'Phosphoproteins', p: 'Phosphate groups', e: 'Glycogen phosphorylase' } },
      { id: 'hem', cells: { c: 'Hemoproteins', p: 'Heme (iron porphyrin)', e: 'Hemoglobin' } },
      { id: 'fla', cells: { c: 'Flavoproteins', p: 'Flavin nucleotides', e: 'Succinate dehydrogenase' } },
      { id: 'met', cells: { c: 'Metalloproteins', p: ['Iron', 'Zinc', 'Calcium', 'Molybdenum', 'Copper'],
        e: ['Ferritin', 'Alcohol dehydrogenase', 'Calmodulin', 'Dinitrogenase', 'Complex IV'] } }
    ]
  });

  /* ---------- Table 3-6 ---------- */
  MDK.registerDeck({
    id: 'ch03-cleavage', subject: 'biochem', chapter: 3, type: 'table',
    title: 'חיתוך שרשרת פוליפפטידית', subtitle: 'ספציפיות של פרוטאזות וריאגנטים',
    source: SRC + ', Table 3-6', pages: '425', draft: true,
    cols: [{ id: 'r', label: 'Reagent (biological source)' }, { id: 'c', label: 'Cleavage points' }],
    items: [
      { id: 'tryp', cells: { r: 'Trypsin (bovine pancreas)', c: 'Lys, Arg (C)' } },
      { id: 'chym', cells: { r: 'Chymotrypsin (bovine pancreas)', c: 'Phe, Trp, Tyr (C)' } },
      { id: 'v8', cells: { r: 'Staphylococcus aureus V8 protease (bacterium S. aureus)', c: 'Asp, Glu (C)' } },
      { id: 'aspn', cells: { r: 'Asp-N-protease (bacterium Pseudomonas fragi)', c: 'Asp, Glu (N)' } },
      { id: 'pep', cells: { r: 'Pepsin (porcine stomach)', c: 'Leu, Phe, Trp, Tyr (N)' } },
      { id: 'lysc', cells: { r: 'Endoproteinase Lys C (bacterium Lysobacter enzymogenes)', c: 'Lys (C)' } },
      { id: 'cnbr', cells: { r: 'Cyanogen bromide', c: 'Met (C)' } }
    ]
  });

  /* ---------- Separation methods (§3.3) ---------- */
  MDK.registerDeck({
    id: 'ch03-methods', subject: 'biochem', chapter: 3, type: 'pairs',
    title: 'שיטות להפרדה וטיהור חלבונים', subtitle: 'שיטה והעיקרון שעליו היא מבוססת',
    source: SRC + ', §3.3', pages: '393-409', draft: true,
    labels: { a: 'Method', b: 'Principle' },
    items: [
      { id: 'salt', a: 'Salting out', b: 'Protein solubility is lowered by some salts, e.g. ammonium sulfate' },
      { id: 'dial', a: 'Dialysis', b: 'Separates proteins from small solutes by size, using a semipermeable membrane' },
      { id: 'ion', a: 'Ion-exchange chromatography', b: 'Differences in sign and magnitude of net electric charge at a given pH' },
      { id: 'sec', a: 'Size-exclusion chromatography', b: 'Separates by size (gel filtration); large proteins emerge first' },
      { id: 'aff', a: 'Affinity chromatography', b: 'Binding specificity: protein binds a ligand attached covalently to the beads' },
      { id: 'hplc', a: 'HPLC', b: 'Column chromatography with high-pressure pumps; less diffusional spreading, better resolution' },
      { id: 'sds', a: 'SDS polyacrylamide gel electrophoresis', b: 'Separates almost exclusively by mass; smaller polypeptides migrate faster' },
      { id: 'ief', a: 'Isoelectric focusing', b: 'Each protein migrates in a pH gradient until pH equals its pI' },
      { id: '2d', a: 'Two-dimensional electrophoresis', b: 'Isoelectric focusing followed by SDS electrophoresis' }
    ]
  });

  /* ---------- Order ---------- */
  MDK.registerDeck({
    id: 'ch03-order', subject: 'biochem', chapter: 3, type: 'order',
    title: 'רצפים בפרק 3', subtitle: 'סדר מרמות מבנה החלבון ומטיטרציה של גליצין',
    source: SRC + ', §3.4 (Fig. 3-23); §3.1 (Fig. 3-10)', pages: '375-376, 415-417', draft: true,
    items: [
      { id: 'levels', title: 'Four levels of protein structure', note: 'מהפשוט (רצף) למורכב',
        steps: ['Primary structure', 'Secondary structure', 'Tertiary structure', 'Quaternary structure'] },
      { id: 'gly-titration', title: 'Titration of glycine with NaOH: predominant species', note: 'מ-pH נמוך מאוד ל-pH גבוה (כ-12)',
        steps: ['^+^H_3_N—CH_2_—COOH', '^+^H_3_N—CH_2_—COO^−^', 'H_2_N—CH_2_—COO^−^'] }
    ]
  });
})();
