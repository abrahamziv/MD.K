/* Biochemistry, Lehninger 8th ed., chapter 22 (exam scope: Introduction and 22.2 Biosynthesis of Amino Acids,
   EXCLUDING figures 22-12 to 22-22). Built from Table 22-1 and the running text of 22.2 only. See docs/FORMATS.md.
   Markup: ^superscript^  _subscript_ */

MDK.registerDeck({
  id: 'ch22-aa-families-table', subject: 'biochem', chapter: 22, type: 'table',
  title: 'טבלה 22-1: משפחות ביוסינתזה של חומצות אמינו', subtitle: 'לפי המבשר המטבולי',
  source: 'Lehninger 8th ed., Table 22-1 (§22.2). a = essential amino acids in mammals; b = derived from phenylalanine in mammals',
  pages: '2831-2832', draft: true,
  cols: [{ id: 'pre', label: 'Metabolic precursor' }, { id: 'aa', label: 'Amino acids' }],
  items: [
    { id: 'akg', cells: { pre: 'α-Ketoglutarate', aa: ['Glutamate', 'Glutamine', 'Proline', 'Arginine'] } },
    { id: 'pyr', cells: { pre: 'Pyruvate', aa: ['Alanine', 'Valine^a^', 'Leucine^a^', 'Isoleucine^a^'] } },
    { id: '3pg', cells: { pre: '3-Phosphoglycerate', aa: ['Serine', 'Glycine', 'Cysteine'] } },
    { id: 'pep', cells: { pre: 'Phosphoenolpyruvate and erythrose 4-phosphate', aa: ['Tryptophan^a^', 'Phenylalanine^a^', 'Tyrosine^b^'] } },
    { id: 'oaa', cells: { pre: 'Oxaloacetate', aa: ['Aspartate', 'Asparagine', 'Isoleucine', 'Methionine^a^', 'Threonine^a^', 'Lysine^a^'] } },
    { id: 'r5p', cells: { pre: 'Ribose 5-phosphate', aa: ['Histidine^a^'] } }
  ]
});

MDK.registerDeck({
  id: 'ch22-aa-families-sort', subject: 'biochem', chapter: 22, type: 'sort',
  title: 'חומצות אמינו לפי המבשר', subtitle: 'מיני כל חומצת אמינו למשפחת הביוסינתזה שלה',
  source: 'Lehninger 8th ed., Table 22-1 (§22.2); isoleucine (listed under two precursors) and histidine (only member of its family) left out',
  pages: '2831-2832', draft: true,
  groups: { akg: 'α-Ketoglutarate', pyr: 'Pyruvate', pg3: '3-Phosphoglycerate', oaa: 'Oxaloacetate', pep: 'PEP and erythrose 4-phosphate' },
  items: [
    { id: 'glu', text: 'Glutamate', group: 'akg' }, { id: 'gln', text: 'Glutamine', group: 'akg' },
    { id: 'pro', text: 'Proline', group: 'akg' }, { id: 'arg', text: 'Arginine', group: 'akg' },
    { id: 'ala', text: 'Alanine', group: 'pyr' }, { id: 'val', text: 'Valine', group: 'pyr' }, { id: 'leu', text: 'Leucine', group: 'pyr' },
    { id: 'ser', text: 'Serine', group: 'pg3' }, { id: 'gly', text: 'Glycine', group: 'pg3' }, { id: 'cys', text: 'Cysteine', group: 'pg3' },
    { id: 'asp', text: 'Aspartate', group: 'oaa' }, { id: 'asn', text: 'Asparagine', group: 'oaa' }, { id: 'met', text: 'Methionine', group: 'oaa' },
    { id: 'thr', text: 'Threonine', group: 'oaa' }, { id: 'lys', text: 'Lysine', group: 'oaa' },
    { id: 'trp', text: 'Tryptophan', group: 'pep' }, { id: 'phe', text: 'Phenylalanine', group: 'pep' }, { id: 'tyr', text: 'Tyrosine', group: 'pep' }
  ]
});

MDK.registerDeck({
  id: 'ch22-essential-sort', subject: 'biochem', chapter: 22, type: 'sort',
  title: 'חומצות אמינו חיוניות ביונקים', subtitle: 'לפי הערת השוליים של טבלה 22-1',
  source: 'Lehninger 8th ed., Table 22-1 footnote a (essential amino acids in mammals), §22.2',
  pages: '2831-2832', draft: true,
  groups: { ess: 'Essential in mammals (Table 22-1, a)', other: 'Not marked essential in Table 22-1' },
  items: [
    { id: 'val', text: 'Valine', group: 'ess' }, { id: 'leu', text: 'Leucine', group: 'ess' }, { id: 'ile', text: 'Isoleucine', group: 'ess' },
    { id: 'trp', text: 'Tryptophan', group: 'ess' }, { id: 'phe', text: 'Phenylalanine', group: 'ess' }, { id: 'his', text: 'Histidine', group: 'ess' },
    { id: 'met', text: 'Methionine', group: 'ess' }, { id: 'thr', text: 'Threonine', group: 'ess' }, { id: 'lys', text: 'Lysine', group: 'ess' },
    { id: 'ala', text: 'Alanine', group: 'other' }, { id: 'glu', text: 'Glutamate', group: 'other' }, { id: 'gln', text: 'Glutamine', group: 'other' },
    { id: 'pro', text: 'Proline', group: 'other' }, { id: 'arg', text: 'Arginine', group: 'other' }, { id: 'ser', text: 'Serine', group: 'other' },
    { id: 'gly', text: 'Glycine', group: 'other' }, { id: 'cys', text: 'Cysteine', group: 'other' }, { id: 'asp', text: 'Aspartate', group: 'other' },
    { id: 'asn', text: 'Asparagine', group: 'other' }, { id: 'tyr', text: 'Tyrosine', group: 'other' }
  ]
});

MDK.registerDeck({
  id: 'ch22-aa-pathways-order', subject: 'biochem', chapter: 22, type: 'order',
  title: 'מסלולים קצרים בביוסינתזה של חומצות אמינו', subtitle: 'כפי שמתואר בטקסט של 22.2',
  source: 'Lehninger 8th ed., §22.2 (running text only)',
  pages: '2833-2840', draft: true,
  items: [
    { id: 'serine', title: 'Serine from 3-phosphoglycerate',
      steps: ['3-Phosphoglycerate', '3-Phosphohydroxypyruvate', '3-Phosphoserine', 'Serine'],
      note: 'דהידרוגנאז (NAD^+^), טרנסאמינציה מגלוטמט, פוספטאז' },
    { id: 'cysteine-mammals', title: 'Cysteine in mammals (sulfur from methionine, carbons from serine)',
      steps: ['Methionine', 'S-Adenosylmethionine', 'S-Adenosylhomocysteine', 'Homocysteine', 'Cystathionine', 'Cysteine'],
      note: 'הומוציסטאין + סרין, cystathionine β-synthase; ואז cystathionine δ-lyase' },
    { id: 'proline-mammals', title: 'Proline from arginine in mammals',
      steps: ['Arginine', 'Ornithine', 'Glutamate γ-semialdehyde', 'Δ^1^-Pyrroline-5-carboxylate', 'Proline'],
      note: 'arginase; ornithine δ-aminotransferase; ציקליזציה ספונטנית' }
  ]
});

MDK.registerDeck({
  id: 'ch22-aa-biosynthesis-facts', subject: 'biochem', chapter: 22, type: 'pairs',
  title: 'ביוסינתזה של חומצות אמינו: מושגים מרכזיים', subtitle: 'התאימי מושג לתפקידו',
  source: 'Lehninger 8th ed., §22.2 (running text and Summary 22.2)',
  pages: '2831-2862', draft: true,
  labels: { a: 'Term', b: 'Role' },
  items: [
    { id: 'prpp', a: 'PRPP', b: 'Made from ribose 5-phosphate and ATP; precursor of tryptophan and histidine' },
    { id: 'rppk', a: 'Ribose phosphate pyrophosphokinase', b: 'Makes PRPP; allosterically regulated by many PRPP-derived products' },
    { id: 'glu-gln', a: 'Glutamate and glutamine', b: 'Entry point of nitrogen into the amino acid biosynthetic pathways' },
    { id: 'shikimate', a: 'Shikimate', b: 'Seven-carbon molecule from erythrose 4-phosphate and phosphoenolpyruvate' },
    { id: 'chorismate', a: 'Chorismate', b: 'First branch point: one branch to tryptophan, the other to phenylalanine and tyrosine' },
    { id: 'prephenate', a: 'Prephenate', b: 'Common intermediate of phenylalanine and tyrosine synthesis' },
    { id: 'anthranilate', a: 'Anthranilate', b: 'From chorismate; glutamine donates the nitrogen; condenses with PRPP' },
    { id: 'trpsyn', a: 'Tryptophan synthase', b: 'α_2_β_2_ enzyme; indole moves through a channel from α to β subunit' },
    { id: 'phehyd', a: 'Phenylalanine hydroxylase', b: 'In animals, makes tyrosine from phenylalanine by hydroxylation at C-4' },
    { id: 'shmt', a: 'Serine hydroxymethyltransferase', b: 'Serine to glycine; C-3 of serine goes to tetrahydrofolate; needs PLP' },
    { id: 'glysyn', a: 'Glycine synthase', b: 'In vertebrate liver, makes glycine from CO_2_, NH_4_^+^ and methylene-THF' },
    { id: 'paps', a: 'PAPS', b: 'Activated sulfate in plants and bacteria, reduced to sulfide for cysteine' },
    { id: 'cbs', a: 'Cystathionine β-synthase', b: 'Mammals: homocysteine + serine give cystathionine' },
    { id: 'asnsyn', a: 'Asparagine synthetase', b: 'Amidates aspartate to asparagine; NH_4_^+^ donated by glutamine' },
    { id: 'asparaginase', a: 'L-Asparaginase', b: 'Lowers serum asparagine in chemotherapy of acute lymphoblastic leukemia' },
    { id: 'aspartate-fam', a: 'Aspartate β-semialdehyde', b: 'Intermediate on the pathways to methionine, threonine and lysine' },
    { id: 'homoserine', a: 'Homoserine', b: 'Branch point: precursor of threonine and methionine' },
    { id: 'feedback', a: 'End-product (feedback) inhibition', b: 'Allosteric; usually acts on the first enzyme of the pathway, e.g. isoleucine' }
  ]
});
