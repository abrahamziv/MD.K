/* Biochemistry, Lehninger 8th ed., chapter 5 (Protein Function): decks verified against the chapter text and figures.
   See docs/FORMATS.md. Markup: ^superscript^  _subscript_ */

/* ---------- Myoglobin vs hemoglobin (table) ---------- */
MDK.registerDeck({
  id: 'ch05-mb-vs-hb', subject: 'biochem', chapter: 5, type: 'table', draft: true,
  title: 'מיוגלובין מול המוגלובין', subtitle: 'מבנה, קשירת O_2_ ושיתופיות',
  source: 'Lehninger 8th ed., §5.1 (text, Figs. 5-4, 5-12, 5-13, Box 5-1)',
  pages: '624-625, 635-637, 640-643, 649-652, 659-660',
  cols: [{ id: 'prop', label: 'Property' }, { id: 'mb', label: 'Myoglobin (Mb)' }, { id: 'hb', label: 'Hemoglobin (Hb)' }],
  items: [
    { id: 'struct', cells: { prop: 'Structure', mb: 'Monomeric: single polypeptide of 153 residues, one heme', hb: 'Tetrameric: two α chains (141 residues) and two β chains (146 residues), four hemes' } },
    { id: 'mr', cells: { prop: 'M_r_', mb: '16,700', hb: '64,500' } },
    { id: 'sites', cells: { prop: 'O_2_-binding sites', mb: 'One (single binding site)', hb: 'Four (one per subunit)' } },
    { id: 'curve', cells: { prop: 'O_2_ binding curve', mb: 'Hyperbolic', hb: 'Sigmoid' } },
    { id: 'nh', cells: { prop: 'Hill coefficient (n_H_)', mb: 'n_H_ = 1, no cooperativity', hb: 'Up to about n_H_ = 3, positive cooperativity' } },
    { id: 'func', cells: { prop: 'Function', mb: ['Facilitates O_2_ diffusion in muscle tissue', 'O_2_ storage'], hb: 'O_2_ transport in the bloodstream (in erythrocytes)' } },
    { id: 'co', cells: { prop: 'CO binding relative to O_2_', mb: 'About 40 times better than O_2_', hb: 'About 250 times better than O_2_' } },
    { id: 'p50', cells: { prop: 'O_2_ affinity', mb: 'P_50_ of only 0.26 kPa (binds O_2_ tightly)', hb: 'Shifts from low-affinity T state to high-affinity R state as O_2_ binds' } }
  ]
});

/* ---------- Terms of ligand binding and hemoglobin (pairs) ---------- */
MDK.registerDeck({
  id: 'ch05-binding-terms', subject: 'biochem', chapter: 5, type: 'pairs', draft: true,
  title: 'מושגים: קשירת ליגנד והמוגלובין', subtitle: 'מונחים והגדרות מהפרק',
  source: 'Lehninger 8th ed., §5.1 (introduction and text)',
  pages: '616-617, 620-623, 631-632, 636, 646-647, 650-652, 659-663, 666, 669-672',
  labels: { a: 'Term', b: 'Definition (as in the book)' },
  items: [
    { id: 'ligand', a: 'Ligand', b: 'A molecule bound reversibly by a protein' },
    { id: 'site', a: 'Binding site', b: 'Site complementary to the ligand in size, shape, charge, and hydrophobic or hydrophilic character' },
    { id: 'induced', a: 'Induced fit', b: 'Structural adaptation between protein and ligand that permits tighter binding' },
    { id: 'heme', a: 'Heme', b: 'Prosthetic group: protoporphyrin ring with one Fe^2+^ atom' },
    { id: 'proximal', a: 'Proximal His', b: 'His F8 (His^93^ in myoglobin), coordinated to the heme iron' },
    { id: 'distal', a: 'Distal His', b: 'His E7; hydrogen-bonds the bound O_2_ and selectively raises O_2_ affinity' },
    { id: 'globin', a: 'Globin fold', b: 'Tertiary structure motif made of eight α-helical segments connected by bends' },
    { id: 'kd', a: 'K_d_ (dissociation constant)', b: 'Ligand concentration at which half of the binding sites are occupied; lower value = higher affinity' },
    { id: 'p50', a: 'P_50_', b: 'Partial pressure of O_2_ at which half of the binding sites are occupied' },
    { id: 'nh', a: 'Hill coefficient (n_H_)', b: 'Slope of the Hill plot; a measure of the degree of cooperativity' },
    { id: 'allo', a: 'Allosteric protein', b: 'Binding of a ligand at one site affects the binding properties of another site on the same protein' },
    { id: 'homo', a: 'Homotropic interaction', b: 'The modulator is identical to the normal ligand' },
    { id: 'hetero', a: 'Heterotropic interaction', b: 'The modulator is a molecule other than the normal ligand' },
    { id: 't', a: 'T state', b: 'Low-affinity conformation of Hb; predominant in deoxyhemoglobin, stabilized by ion pairs' },
    { id: 'r', a: 'R state', b: 'High-affinity conformation of Hb; stabilized by oxygen binding' },
    { id: 'bohr', a: 'Bohr effect', b: 'Effect of pH and CO_2_ concentration on the binding and release of O_2_ by hemoglobin' },
    { id: 'bpg', a: '2,3-Bisphosphoglycerate (BPG)', b: 'Binds in the cavity between the β subunits in the T state; lowers O_2_ affinity' },
    { id: 'mwc', a: 'Concerted (MWC) model', b: 'All subunits change conformation simultaneously; no protein has subunits in different conformations' },
    { id: 'seq', a: 'Sequential model', b: 'Ligand binding can induce a conformational change in an individual subunit (Koshland)' }
  ]
});

/* ---------- What changes the O2 affinity of hemoglobin (sort) ---------- */
MDK.registerDeck({
  id: 'ch05-hb-affinity', subject: 'biochem', chapter: 5, type: 'sort', draft: true,
  title: 'מה משפיע על זיקת המוגלובין ל-O_2_', subtitle: 'מעלה או מוריד את הזיקה?',
  source: 'Lehninger 8th ed., §5.1 (Bohr effect, BPG, Box 5-1)',
  pages: '646-647, 664-672, 656',
  groups: { down: 'Lowers O_2_ affinity', up: 'Raises O_2_ affinity' },
  items: [
    { id: 'h', text: 'Binding of H^+^ (low pH, tissues)', group: 'down' },
    { id: 'co2', text: 'Binding of CO_2_ (tissues)', group: 'down' },
    { id: 'bpg', text: 'Binding of BPG', group: 'down' },
    { id: 'tstate', text: 'Stabilization of the T state', group: 'down' },
    { id: 'altitude', text: 'Higher BPG at high altitude', group: 'down' },
    { id: 'ph', text: 'Rise in pH (lung capillaries)', group: 'up' },
    { id: 'co2out', text: 'CO_2_ excreted in the lungs', group: 'up' },
    { id: 'rstate', text: 'Hb in the R state', group: 'up' },
    { id: 'fetal', text: 'Fetal Hb (γ subunits, low BPG binding)', group: 'up' },
    { id: 'co', text: 'CO bound to one or two subunits', group: 'up' }
  ]
});

/* ---------- Immune system terms (pairs) ---------- */
MDK.registerDeck({
  id: 'ch05-immune-terms', subject: 'biochem', chapter: 5, type: 'pairs', draft: true,
  title: 'מערכת החיסון ואימונוגלובולינים', subtitle: 'מונחים והגדרות',
  source: 'Lehninger 8th ed., §5.2',
  pages: '682-686, 691-694',
  labels: { a: 'Term', b: 'Definition (as in the book)' },
  items: [
    { id: 'humoral', a: 'Humoral immune system', b: 'Directed at bacterial infections and extracellular viruses; based on antibodies' },
    { id: 'cellular', a: 'Cellular immune system', b: 'Destroys host cells infected by viruses, and some parasites and foreign tissues' },
    { id: 'bcell', a: 'B lymphocytes (B cells)', b: 'Produce immunoglobulins; complete their development in the bone marrow' },
    { id: 'tc', a: 'Cytotoxic T cells (T_C_)', b: 'Also called killer T cells; recognize infected cells or parasites via T-cell receptors' },
    { id: 'th', a: 'Helper T cells (T_H_)', b: 'Produce cytokines (e.g., interleukins); primary targets of HIV infection' },
    { id: 'clonal', a: 'Clonal selection', b: 'Selective proliferation of the T and B cells that can bind a particular antigen' },
    { id: 'memory', a: 'Memory cells', b: 'Permit a rapid response to pathogens previously encountered' },
    { id: 'antigen', a: 'Antigen', b: 'Any molecule or pathogen capable of eliciting an immune response' },
    { id: 'epitope', a: 'Epitope', b: 'Antigenic determinant: the particular molecular structure within the antigen that is bound' },
    { id: 'hapten', a: 'Hapten', b: 'Small molecule covalently attached to a large protein to elicit an immune response' },
    { id: 'fab', a: 'Fab', b: 'Antigen-binding fragments (the two branches) released by papain cleavage of IgG' },
    { id: 'fc', a: 'Fc', b: 'Basal fragment released by papain; usually crystallizes readily' },
    { id: 'hyper', a: 'Hypervariable residues', b: 'Residues in the variable domains, lining the antigen-binding site, especially likely to differ' },
    { id: 'poly', a: 'Polyclonal antibodies', b: 'Produced by many different B cells; mixture recognizing different epitopes' },
    { id: 'mono', a: 'Monoclonal antibodies', b: 'Made by a population of identical B cells (a clone); all recognize the same epitope' },
    { id: 'blot', a: 'Immunoblot (Western blot)', b: 'Proteins separated by gel electrophoresis, transferred to nitrocellulose, probed with antibodies' }
  ]
});

/* ---------- Immunoglobulin classes (table) ---------- */
MDK.registerDeck({
  id: 'ch05-ig-classes', subject: 'biochem', chapter: 5, type: 'table', draft: true,
  title: 'סוגי אימונוגלובולינים', subtitle: 'IgA, IgD, IgE, IgG, IgM: שרשרת כבדה ותפקיד',
  source: 'Lehninger 8th ed., §5.2 (text, Figs. 5-20, 5-22, 5-23)',
  pages: '686-690',
  cols: [{ id: 'cls', label: 'Class' }, { id: 'heavy', label: 'Heavy chain' }, { id: 'feat', label: 'Features' }],
  items: [
    { id: 'iga', cells: { cls: 'IgA', heavy: 'α', feat: ['Found principally in secretions such as saliva, tears, and milk', 'Can be a monomer, a dimer, or a trimer'] } },
    { id: 'igd', cells: { cls: 'IgD', heavy: 'δ', feat: ['Produced by some B cells soon after IgM, with the same antigen-binding site', 'Particular function less clear'] } },
    { id: 'ige', cells: { cls: 'IgE', heavy: 'ε', feat: ['Important in the allergic response', 'Binds through Fc region to Fc receptors on basophils and mast cells'] } },
    { id: 'igg', cells: { cls: 'IgG', heavy: 'γ', feat: ['Major class and most abundant immunoglobulin in the blood', 'Major antibody in secondary immune responses', 'Y-shaped; M_r_ 150,000'] } },
    { id: 'igm', cells: { cls: 'IgM', heavy: 'μ', feat: ['First antibody made by B lymphocytes; major in early primary response', 'Monomeric membrane-bound form or secreted cross-linked pentamer'] } }
  ]
});

/* ---------- Sequences (order) ---------- */
MDK.registerDeck({
  id: 'ch05-sequences', subject: 'biochem', chapter: 5, type: 'order', draft: true,
  title: 'סדר אירועים: חלבונים בפעולה', subtitle: 'שריר, המוגלובין ו-Western blot',
  source: 'Lehninger 8th ed., §5.1-5.3 (Fig. 5-29, Fig. 5-30, Bohr effect, cooperativity, immunoblot)',
  pages: '650-651, 664-666, 692-693, 704-707',
  items: [
    { id: 'myosin-cycle', title: 'Myosin cycle of muscle contraction (Fig. 5-29)', note: 'ארבעת השלבים של מחזור המיוזין',
      steps: ['ATP binds myosin; cleft opens, actin released', 'ATP hydrolyzed; myosin head in "high-energy" state', 'Myosin binds weakly to actin; P_i_ released, cleft closes', 'Power stroke; ADP released'] },
    { id: 'ca-regulation', title: 'Regulation of contraction by Ca^2+^', note: 'מהאות העצבי ועד ההתכווצות',
      steps: ['Nerve impulse', 'Ca^2+^ released from the sarcoplasmic reticulum', 'Ca^2+^ binds troponin C', 'Conformational change in tropomyosin-troponin complex', 'Myosin-binding sites on thin filaments exposed', 'Contraction'] },
    { id: 'bohr', title: 'Bohr effect in the tissues', note: 'שחרור O_2_ ברקמות',
      steps: ['CO_2_ + H_2_O → H^+^ + HCO_3_^−^ (carbonic anhydrase)', 'pH falls; H^+^ and CO_2_ bind to hemoglobin', 'T state is favored', 'Affinity of Hb for O_2_ decreases', 'O_2_ is released to the tissues'] },
    { id: 'cooperative', title: 'Cooperative binding of O_2_ to hemoglobin', note: 'מ-T ל-R',
      steps: ['First O_2_ binds weakly to a subunit in the T state', 'Conformational changes are communicated to adjacent subunits', 'T → R transition occurs more readily in the next subunit', 'Additional O_2_ molecules bind more easily', 'Fourth O_2_ binds a subunit already in R state (higher affinity)'] },
    { id: 'western', title: 'Immunoblot (Western blot)', note: 'שלבי הבדיקה',
      steps: ['Proteins separated by gel electrophoresis', 'Transferred electrophoretically to a nitrocellulose membrane', 'Membrane treated with primary antibody', 'Treated with secondary antibody linked to enzyme', 'Substrate added; colored precipitate forms on the band'] }
  ]
});

/* ---------- Diagrams (diagram) ---------- */
MDK.registerDeck({
  id: 'ch05-muscle-diagrams', subject: 'biochem', chapter: 5, type: 'diagram', draft: true,
  title: 'תרשים: מחזור מיוזין ופעילות סידן', subtitle: 'השלמת תרשימי התכווצות שריר',
  source: 'Lehninger 8th ed., Fig. 5-29 and Fig. 5-30 with text (redrawn)',
  pages: '703-707',
  items: [
    { id: 'myosin-cycle', title: 'Myosin-actin cycle (Fig. 5-29)', w: 3, h: 3,
      nodes: [
        { id: 'bound', x: 0, y: 0, text: 'Myosin tightly bound to actin' },
        { id: 'released', x: 2, y: 0, text: 'ATP bound, actin released' },
        { id: 'high', x: 2, y: 2, text: 'High-energy state (ADP, P_i_)' },
        { id: 'weak', x: 0, y: 2, text: 'Weak binding, cleft closes' }
      ],
      edges: [['bound', 'released', '1 ATP binds'], ['released', 'high', '2 ATP hydrolysis'], ['high', 'weak', '3 P_i_ released'], ['weak', 'bound', '4 Power stroke, ADP out']],
      blanks: ['released', 'high', 'weak'] },
    { id: 'ca-signal', title: 'Regulation of contraction (Fig. 5-30)', w: 3, h: 3,
      nodes: [
        { id: 'nerve', x: 0, y: 0, text: 'Nerve impulse', kind: 'oval' },
        { id: 'sr', x: 1, y: 0, text: 'Sarcoplasmic reticulum' },
        { id: 'ca', x: 2, y: 0, text: 'Ca^2+^ released' },
        { id: 'tnc', x: 2, y: 1, text: 'Troponin C' },
        { id: 'tm', x: 1, y: 2, text: 'Tropomyosin-troponin shift' },
        { id: 'sites', x: 0, y: 2, text: 'Myosin-binding sites exposed' }
      ],
      edges: [['nerve', 'sr'], ['sr', 'ca'], ['ca', 'tnc', 'Ca^2+^ binds'], ['tnc', 'tm', 'Conformational change'], ['tm', 'sites']],
      blanks: ['sr', 'tnc', 'tm', 'sites'] }
  ]
});
