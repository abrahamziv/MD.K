/* Biochemistry, Lehninger chapter 2: Water, the Solvent of Life. Decks for this chapter. See docs/FORMATS.md. */

MDK.registerDeck({
  id: 'ch02-noncovalent', subject: 'biochem', chapter: 2, type: 'table', draft: true,
  title: 'טבלה 2-4: אינטראקציות לא-קוולנטיות', subtitle: 'ארבעת סוגי האינטראקציות החלשות',
  source: 'Lehninger 8th ed., §2.1, Table 2-4 and text',
  pages: '256-262, 265-266, 273-276',
  cols: [{ id: 'type', label: 'Interaction' }, { id: 'between', label: 'Occurs between' }, { id: 'feat', label: 'Key feature' }],
  items: [
    { id: 'hb', cells: { type: 'Hydrogen bonds', between: 'Hydrogen donor (H on an electronegative atom) and acceptor (usually O or N)', feat: 'Highly directional; about 23 kJ/mol in liquid water' } },
    { id: 'ionic', cells: { type: 'Ionic interactions', between: 'Charged groups, e.g. —NH_3_^+^ and —COO^−^ (attraction) or two —NH_3_^+^ (repulsion)', feat: 'Force falls with dielectric constant of solvent and with r^2^' } },
    { id: 'hydrophobic', cells: { type: 'Hydrophobic effect', between: 'Nonpolar regions in an aqueous solvent', feat: 'Clustering frees ordered water, so entropy increases' } },
    { id: 'vdw', cells: { type: 'van der Waals interactions', between: 'Any two atoms in close proximity', feat: 'Transient induced dipoles; as little as 4 kJ/mol' } }
  ]
});

MDK.registerDeck({
  id: 'ch02-water-hbond', subject: 'biochem', chapter: 2, type: 'pairs', draft: true,
  title: 'מים ואגרות מימן', subtitle: 'מבנה מולקולת המים ותכונות מספריות',
  source: 'Lehninger 8th ed., §2.1 (Hydrogen Bonding Gives Water Its Unusual Properties; Water Forms Hydrogen Bonds with Polar Solutes)',
  pages: '254-261, 265-266',
  labels: { a: 'Item', b: 'Fact' },
  items: [
    { id: 'angle', a: 'H—O—H bond angle', b: '104.5° (a perfect tetrahedron would be 109.5°)' },
    { id: 'charges', a: 'Partial charges in H_2_O', b: 'δ^+^ on each hydrogen; δ^−^ on oxygen (more electronegative)' },
    { id: 'acceptor', a: 'Hydrogen acceptor', b: 'Electronegative atom, usually oxygen or nitrogen' },
    { id: 'donor', a: 'Hydrogen donor', b: 'Hydrogen covalently bonded to another electronegative atom' },
    { id: 'ch', a: 'C—H hydrogens', b: 'Do not hydrogen-bond: C—H bond is only very weakly polar' },
    { id: 'direction', a: 'Strongest hydrogen bond', b: 'Donor, H and acceptor lie in a straight line' },
    { id: 'energy', a: 'Hydrogen bond energy in liquid water', b: 'About 23 kJ/mol (covalent O—H: 470 kJ/mol)' },
    { id: 'char', a: 'Character of a hydrogen bond', b: 'About 10% covalent and about 90% electrostatic' },
    { id: 'life', a: 'Lifetime of a hydrogen bond', b: '1 to 20 picoseconds' },
    { id: 'liquid', a: 'Liquid water: H bonds per molecule', b: 'Average of 3.4 other water molecules' },
    { id: 'ice', a: 'Ice: H bonds per molecule', b: 'Four (the maximum), in a regular lattice' },
    { id: 'float', a: 'Why ice floats', b: 'The crystal lattice makes ice less dense than liquid water' },
    { id: 'melt', a: 'ΔH of melting of ice', b: '+5.9 kJ/mol' },
    { id: 'evap', a: 'ΔH of evaporation of water', b: '+44.0 kJ/mol' },
    { id: 'butane', a: 'Butane boiling point', b: '−0.5 °C (no polar hydroxyl group)' },
    { id: 'butanol', a: 'Butanol boiling point', b: '117 °C (hydroxyl group allows hydrogen bonds)' },
    { id: 'epsw', a: 'Dielectric constant of water (25 °C)', b: '78.5' },
    { id: 'epsb', a: 'Dielectric constant of benzene', b: '4.6' }
  ]
});

MDK.registerDeck({
  id: 'ch02-polarity', subject: 'biochem', chapter: 2, type: 'sort', draft: true,
  title: 'קוטבי, לא-קוטבי, אמפיפתי', subtitle: 'דוגמאות לביומולקולות וממסים',
  source: 'Lehninger 8th ed., §2.1, Table 2-1 and text (Fig. 2-7)',
  pages: '263-264, 268-271',
  groups: { polar: 'Polar', nonpolar: 'Nonpolar', amphi: 'Amphipathic' },
  items: [
    { id: 'glucose', text: 'Glucose', group: 'polar' },
    { id: 'glycine', text: 'Glycine', group: 'polar' },
    { id: 'aspartate', text: 'Aspartate', group: 'polar' },
    { id: 'lactate', text: 'Lactate', group: 'polar' },
    { id: 'glycerol', text: 'Glycerol', group: 'polar' },
    { id: 'wax', text: 'Typical wax', group: 'nonpolar' },
    { id: 'benzene', text: 'Benzene', group: 'nonpolar' },
    { id: 'hexane', text: 'Hexane', group: 'nonpolar' },
    { id: 'phe', text: 'Phenylalanine', group: 'amphi' },
    { id: 'pc', text: 'Phosphatidylcholine', group: 'amphi' },
    { id: 'fa', text: 'Long-chain fatty acids', group: 'amphi' },
    { id: 'sterols', text: 'Sterols', group: 'amphi' }
  ]
});

MDK.registerDeck({
  id: 'ch02-gases', subject: 'biochem', chapter: 2, type: 'table', draft: true,
  title: 'טבלה 2-2: מסיסות גזים במים', subtitle: 'מבנה ומסיסות',
  source: 'Lehninger 8th ed., §2.1, Table 2-2',
  pages: '266-268',
  cols: [{ id: 'gas', label: 'Gas' }, { id: 'struct', label: 'Structure' }, { id: 'sol', label: 'Solubility in water (g/L)' }],
  items: [
    { id: 'n2', cells: { gas: 'Nitrogen', struct: 'N≡N', sol: '0.018 (40 °C)' } },
    { id: 'o2', cells: { gas: 'Oxygen', struct: 'O=O', sol: '0.035 (50 °C)' } },
    { id: 'co2', cells: { gas: 'Carbon dioxide', struct: 'O=C=O', sol: '0.97 (45 °C)' } },
    { id: 'nh3', cells: { gas: 'Ammonia', struct: 'NH_3_', sol: '900 (10 °C)' } },
    { id: 'h2s', cells: { gas: 'Hydrogen sulfide', struct: 'H_2_S', sol: '1,860 (40 °C)' } }
  ]
});

MDK.registerDeck({
  id: 'ch02-osmosis', subject: 'biochem', chapter: 2, type: 'pairs', draft: true,
  title: 'אוסמוזה ותכונות קוליגטיביות', subtitle: 'איזוטוני, היפרטוני, היפוטוני ועוד',
  source: 'Lehninger 8th ed., §2.1 (Concentrated Solutes Produce Osmotic Pressure), Figs 2-11, 2-12',
  pages: '280-287',
  labels: { a: 'Term', b: 'Meaning' },
  items: [
    { id: 'colligative', a: 'Colligative properties', b: 'Vapor pressure, boiling point, melting point, osmotic pressure; depend on number of solute particles' },
    { id: 'semi', a: 'Semipermeable membrane', b: 'Allows passage of water but not solute molecules' },
    { id: 'osmosis', a: 'Osmosis', b: 'Water movement across a semipermeable membrane driven by osmotic pressure differences' },
    { id: 'vanthoff', a: 'van’t Hoff equation', b: 'Π = icRT: approximates osmotic pressure' },
    { id: 'ifactor', a: 'van’t Hoff factor (i)', b: 'Extent of solute dissociation: i = 2 for dilute NaCl, i = 1 for nonionizing solutes' },
    { id: 'osmolarity', a: 'Osmolarity', b: 'The product ic of van’t Hoff factor and molar concentration' },
    { id: 'isotonic', a: 'Isotonic solution', b: 'Osmolarity equal to the cytosol; cell neither gains nor loses water' },
    { id: 'hypertonic', a: 'Hypertonic solution', b: 'Higher osmolarity than the cytosol; cell shrinks as water leaves' },
    { id: 'hypotonic', a: 'Hypotonic solution', b: 'Lower osmolarity than the cytosol; cell swells as water enters' },
    { id: 'lysis', a: 'Osmotic lysis', b: 'Bursting of a cell when inward water movement distends the plasma membrane' },
    { id: 'aquaporins', a: 'Aquaporins', b: 'Protein channels in the membrane that selectively permit passage of water' },
    { id: 'cellwall', a: 'Cell wall (bacteria, plants)', b: 'Nonexpandable; resists osmotic pressure and prevents lysis' },
    { id: 'contractile', a: 'Contractile vacuole', b: 'Organelle of freshwater protists that pumps water out of the cell' },
    { id: 'turgor', a: 'Turgor pressure', b: 'Pressure of plant cell against its wall; stiffens the plant body' },
    { id: 'nacl', a: 'NaCl vs. glucose (equal moles)', b: 'NaCl has twice the effect on osmotic pressure because it dissociates' },
    { id: 'storage', a: 'Storing fuel as starch or glycogen', b: 'Avoids a huge rise in osmotic pressure that glucose would cause' }
  ]
});

MDK.registerDeck({
  id: 'ch02-acid-base', subject: 'biochem', chapter: 2, type: 'pairs', draft: true,
  title: 'חומצות, בסיסים ו-pH', subtitle: 'מושגים ומשוואות מרכזיות',
  source: 'Lehninger 8th ed., §2.2 and §2.3',
  pages: '289-299, 302-306, 313-318, 328-332',
  labels: { a: 'Term', b: 'Meaning' },
  items: [
    { id: 'acid', a: 'Acid (Brønsted-Lowry)', b: 'Proton donor' },
    { id: 'base', a: 'Base (Brønsted-Lowry)', b: 'Proton acceptor' },
    { id: 'conj', a: 'Conjugate acid-base pair', b: 'A proton donor and its corresponding proton acceptor' },
    { id: 'strong', a: 'Strong acids (HCl, H_2_SO_4_, HNO_3_)', b: 'Completely ionized in dilute aqueous solution' },
    { id: 'weak', a: 'Weak acids and bases', b: 'Not completely ionized in water; characterized by K_a_' },
    { id: 'kw', a: 'Ion product of water, K_w_ (25 °C)', b: '[H^+^][OH^−^] = 1.0 × 10^−14^ M^2^' },
    { id: 'neutral', a: 'Neutral pH', b: '[H^+^] = [OH^−^] = 10^−7^ M, pH 7' },
    { id: 'ph', a: 'pH', b: '−log [H^+^]; a logarithmic scale' },
    { id: 'poh', a: 'pH + pOH', b: 'Equals 14 in all cases' },
    { id: 'unit', a: 'Difference of 1 pH unit', b: 'Tenfold difference in H^+^ concentration' },
    { id: 'pka', a: 'pK_a_', b: '−log K_a_; the stronger the acid, the lower its pK_a_' },
    { id: 'midpoint', a: 'Midpoint of a titration', b: '[HA] = [A^−^], so pH equals pK_a_' },
    { id: 'hh', a: 'Henderson-Hasselbalch equation', b: 'pH = pK_a_ + log([A^−^]/[HA])' },
    { id: 'buffer', a: 'Buffer', b: 'Weak acid plus its conjugate base; resists pH change when acid or base is added' },
    { id: 'region', a: 'Buffering region', b: 'About 1 pH unit either side of pK_a_ (roughly 10% to 90% titration)' },
    { id: 'hopping', a: 'Proton hopping', b: 'Rapid net proton movement via hydrogen-bonded water molecules' },
    { id: 'acidosis', a: 'Acidosis', b: 'Blood pH below normal (7.4), e.g. in uncontrolled diabetes' },
    { id: 'alkalosis', a: 'Alkalosis', b: 'Blood pH above normal, e.g. 7.45 or higher after hyperventilation' }
  ]
});

MDK.registerDeck({
  id: 'ch02-pka-table', subject: 'biochem', chapter: 2, type: 'table', draft: true,
  title: 'ערכי pKa של חומצות חלשות', subtitle: 'חומצה, בסיס צמוד ו-pKa',
  source: 'Lehninger 8th ed., §2.2 and §2.3, Fig. 2-15 and text',
  pages: '304-311, 319-320, 328-330',
  cols: [{ id: 'acid', label: 'Acid (proton donor)' }, { id: 'base', label: 'Conjugate base (proton acceptor)' }, { id: 'pka', label: 'pK_a_' }],
  items: [
    { id: 'acetic', cells: { acid: 'Acetic acid (CH_3_COOH)', base: 'Acetate (CH_3_COO^−^)', pka: '4.76' } },
    { id: 'phos', cells: { acid: 'Dihydrogen phosphate (H_2_PO_4_^−^)', base: 'HPO_4_^2−^', pka: '6.86' } },
    { id: 'nh4', cells: { acid: 'Ammonium ion (NH_4_^+^)', base: 'Ammonia (NH_3_)', pka: '9.25' } },
    { id: 'his', cells: { acid: 'Histidine side chain (protonated imidazole)', base: 'Imidazole', pka: '6.0' } },
    { id: 'carbonic', cells: { acid: 'Carbonic acid (H_2_CO_3_)', base: 'Bicarbonate (HCO_3_^−^)', pka: '3.57 (37 °C)' } },
    { id: 'co2', cells: { acid: 'CO_2_(aq), clinical conjugate acid', base: 'Bicarbonate (HCO_3_^−^)', pka: '6.1 (combined)' } },
    { id: 'glycooh', cells: { acid: 'Glycine carboxyl (—COOH)', base: '—COO^−^', pka: '2.34' } },
    { id: 'glynh3', cells: { acid: 'Glycine amino (—NH_3_^+^)', base: '—NH_2_', pka: '9.60' } }
  ]
});

MDK.registerDeck({
  id: 'ch02-buffers', subject: 'biochem', chapter: 2, type: 'table', draft: true,
  title: 'מערכות בופר ביולוגיות', subtitle: 'פוספט, ביקרבונט, היסטידין ואמוניה',
  source: 'Lehninger 8th ed., §2.3 (Weak Acids or Bases Buffer Cells and Tissues against pH Changes)',
  pages: '314-316, 319-322, 325-330',
  cols: [{ id: 'sys', label: 'Buffer system' }, { id: 'pair', label: 'Proton donor / acceptor' }, { id: 'where', label: 'Where' }, { id: 'range', label: 'Effective range or pK_a_' }],
  items: [
    { id: 'phosphate', cells: { sys: 'Phosphate', pair: 'H_2_PO_4_^−^ / HPO_4_^2−^', where: 'Cytoplasm of all cells', range: 'pK_a_ 6.86; about pH 5.9 to 7.9' } },
    { id: 'bicarb', cells: { sys: 'Bicarbonate', pair: 'H_2_CO_3_ / HCO_3_^−^', where: 'Blood plasma', range: 'Effective near pH 7.4; combined pK_a_ 6.1' } },
    { id: 'histidine', cells: { sys: 'Histidine in proteins', pair: 'Protonated imidazole / imidazole', where: 'Cytoplasmic proteins', range: 'pK_a_ 6.0; buffers near neutral pH' } },
    { id: 'ammonia', cells: { sys: 'Ammonia / ammonium', pair: 'NH_4_^+^ / NH_3_', where: 'Urine', range: 'pK_a_ 9.25; about pH 8.3 to 10.3' } }
  ]
});

MDK.registerDeck({
  id: 'ch02-orders', subject: 'biochem', chapter: 2, type: 'order', draft: true,
  title: 'סדרים: pH, בופר ומשוואה', subtitle: 'סולם pH, תגובת בופר הביקרבונט ופיתוח משוואת H-H',
  source: 'Lehninger 8th ed., Fig. 2-14; §2.3 (bicarbonate buffer, Fig. 2-20); Henderson-Hasselbalch derivation',
  pages: '300, 317-318, 326-327',
  items: [
    { id: 'ph-scale', title: 'pH of some aqueous fluids, from most acidic to most basic (Fig. 2-14)',
      steps: ['1 M HCl', 'Gastric juice', 'Lemon juice', 'Cola, vinegar', 'Red wine', 'Beer', 'Black coffee', 'Milk, saliva', 'Human blood, tears', 'Seawater, egg white', 'Solution of baking soda (NaHCO_3_)', 'Household ammonia', 'Household bleach', '1 M NaOH'] },
    { id: 'bicarb-h', title: 'Bicarbonate buffer when H^+^ is added to blood',
      steps: ['H^+^ added to blood in the tissues', 'Reaction 1 shifts: [H_2_CO_3_] increases', 'Reaction 2: [CO_2_(aq)] in blood increases', 'Reaction 3: pCO_2_ of gas in the lungs increases', 'The extra CO_2_ is exhaled'] },
    { id: 'hh-derive', title: 'Derivation of the Henderson-Hasselbalch equation',
      steps: ['Start with K_a_ = [H^+^][A^−^]/[HA]', 'Solve for [H^+^]', 'Take the negative logarithm of both sides', 'Substitute pH for −log [H^+^] and pK_a_ for −log K_a_', 'Invert the ratio (changes the sign): pH = pK_a_ + log([A^−^]/[HA])'] }
  ]
});

MDK.registerDeck({
  id: 'ch02-gas-polarity', subject: 'biochem', chapter: 2, type: 'sort', draft: true,
  title: 'גזים קוטביים ולא-קוטביים', subtitle: 'מי מתמוסס היטב במים?',
  source: 'Lehninger 8th ed., §2.1 (Nonpolar Gases Are Poorly Soluble in Water), Table 2-2',
  pages: '266-268',
  groups: { nonpolar: 'Nonpolar, poorly soluble', polar: 'Polar, dissolve readily' },
  items: [
    { id: 'n2', text: 'N_2_', group: 'nonpolar' },
    { id: 'o2', text: 'O_2_', group: 'nonpolar' },
    { id: 'co2', text: 'CO_2_', group: 'nonpolar' },
    { id: 'nh3', text: 'NH_3_', group: 'polar' },
    { id: 'h2s', text: 'H_2_S', group: 'polar' },
    { id: 'no', text: 'NO', group: 'polar' }
  ]
});
