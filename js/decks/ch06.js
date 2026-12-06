/* Biochemistry, Lehninger chapter 6 (Enzymes): decks beyond Tables 6-1..6-3 (those live in enzyme-tables.js).
   Facts checked against the chapter text and page images. Text markup: ^superscript^  _subscript_ */
(function () {
  const SRC = 'Lehninger, Principles of Biochemistry, 8th ed. — ';
  const base = { subject: 'biochem', chapter: 6, draft: true };
  const reg = d => MDK.registerDeck(Object.assign({}, base, d));

  /* ---------------- tables ---------------- */
  reg({
    id: 'ch06-keq-dg', type: 'table',
    title: 'טבלה 6-4: K′eq ו-ΔG′°', subtitle: 'ΔG′° = −RT ln K′eq',
    source: SRC + 'Table 6-4 (Eqn 6-3)', pages: '746-747',
    cols: [{ id: 'k', label: 'K′eq' }, { id: 'g', label: 'ΔG′° (kJ/mol)' }],
    items: [
      { id: 'm6', cells: { k: '10^−6^', g: '34.2' } },
      { id: 'm5', cells: { k: '10^−5^', g: '28.5' } },
      { id: 'm4', cells: { k: '10^−4^', g: '22.8' } },
      { id: 'm3', cells: { k: '10^−3^', g: '17.1' } },
      { id: 'm2', cells: { k: '10^−2^', g: '11.4' } },
      { id: 'm1', cells: { k: '10^−1^', g: '5.7' } },
      { id: 'z0', cells: { k: '1', g: '0.0' } },
      { id: 'p1', cells: { k: '10^1^', g: '−5.7' } },
      { id: 'p2', cells: { k: '10^2^', g: '−11.4' } },
      { id: 'p3', cells: { k: '10^3^', g: '−17.1' } }
    ]
  });

  reg({
    id: 'ch06-rate-enhancement', type: 'table',
    title: 'טבלה 6-5: האצת קצב על ידי אנזימים', subtitle: 'מ-10^5^ עד 10^17^ מונחי גודל',
    source: SRC + 'Table 6-5', pages: '749-750',
    cols: [{ id: 'e', label: 'Enzyme' }, { id: 'r', label: 'Rate enhancement' }],
    items: [
      { id: 'cyp', cells: { e: 'Cyclophilin', r: '10^5^' } },
      { id: 'ca', cells: { e: 'Carbonic anhydrase', r: '10^7^' } },
      { id: 'tim', cells: { e: 'Triose phosphate isomerase', r: '10^9^' } },
      { id: 'cpa', cells: { e: 'Carboxypeptidase A', r: '10^11^' } },
      { id: 'pgm', cells: { e: 'Phosphoglucomutase', r: '10^12^' } },
      { id: 'sct', cells: { e: 'Succinyl-CoA transferase', r: '10^13^' } },
      { id: 'ure', cells: { e: 'Urease', r: '10^14^' } },
      { id: 'odc', cells: { e: 'Orotidine monophosphate decarboxylase', r: '10^17^' } }
    ]
  });

  reg({
    id: 'ch06-km-values', type: 'table',
    title: 'טבלה 6-6: ערכי K_m_', subtitle: 'K_m_ של אנזימים וסובסטרטים נבחרים',
    source: SRC + 'Table 6-6', pages: '786-787',
    cols: [{ id: 'e', label: 'Enzyme' }, { id: 's', label: 'Substrate' }, { id: 'k', label: 'Km (mM)' }],
    items: [
      { id: 'hk', cells: { e: 'Hexokinase (brain)', s: ['ATP', 'D-Glucose', 'D-Fructose'], k: ['0.4', '0.05', '1.5'] } },
      { id: 'ca', cells: { e: 'Carbonic anhydrase', s: 'HCO_3_^−^', k: '26' } },
      { id: 'chy', cells: { e: 'Chymotrypsin', s: ['Glycyltyrosinylglycine', 'N-Benzoyltyrosinamide'], k: ['108', '2.5'] } },
      { id: 'gal', cells: { e: 'β-Galactosidase', s: 'D-Lactose', k: '4.0' } },
      { id: 'thr', cells: { e: 'Threonine dehydratase', s: 'L-Threonine', k: '5.0' } }
    ]
  });

  reg({
    id: 'ch06-kcat-values', type: 'table',
    title: 'טבלה 6-7: מספר מחזורים (k_cat_)', subtitle: 'Turnover number של אנזימים נבחרים',
    source: SRC + 'Table 6-7', pages: '788-789',
    cols: [{ id: 'e', label: 'Enzyme' }, { id: 's', label: 'Substrate' }, { id: 'k', label: 'kcat (s^−1^)' }],
    items: [
      { id: 'cat', cells: { e: 'Catalase', s: 'H_2_O_2_', k: '40,000,000' } },
      { id: 'ca', cells: { e: 'Carbonic anhydrase', s: 'HCO_3_^−^', k: '400,000' } },
      { id: 'ache', cells: { e: 'Acetylcholinesterase', s: 'Acetylcholine', k: '14,000' } },
      { id: 'bla', cells: { e: 'β-Lactamase', s: 'Benzylpenicillin', k: '2,000' } },
      { id: 'fum', cells: { e: 'Fumarase', s: 'Fumarate', k: '800' } },
      { id: 'reca', cells: { e: 'RecA protein (an ATPase)', s: 'ATP', k: '0.5' } }
    ]
  });

  reg({
    id: 'ch06-kcat-km', type: 'table',
    title: 'טבלה 6-8: שלמות קטליטית', subtitle: 'k_cat_/K_m_ קרוב לגבול הדיפוזיה (10^8^–10^9^ M^−1^ s^−1^)',
    source: SRC + 'Table 6-8', pages: '789-790',
    cols: [{ id: 'e', label: 'Enzyme' }, { id: 's', label: 'Substrate' }, { id: 'kc', label: 'kcat (s^−1^)' },
           { id: 'km', label: 'Km (M)' }, { id: 'r', label: 'kcat/Km (M^−1^ s^−1^)' }],
    items: [
      { id: 'ache', cells: { e: 'Acetylcholinesterase', s: 'Acetylcholine', kc: '1.4 × 10^4^', km: '9 × 10^−5^', r: '1.6 × 10^8^' } },
      { id: 'ca', cells: { e: 'Carbonic anhydrase', s: ['CO_2_', 'HCO_3_^−^'], kc: ['1 × 10^6^', '4 × 10^5^'], km: ['1.2 × 10^−2^', '2.6 × 10^−2^'], r: ['8.3 × 10^7^', '1.5 × 10^7^'] } },
      { id: 'cat', cells: { e: 'Catalase', s: 'H_2_O_2_', kc: '4 × 10^7^', km: '1.1 × 10^0^', r: '4 × 10^7^' } },
      { id: 'cro', cells: { e: 'Crotonase', s: 'Crotonyl-CoA', kc: '5.7 × 10^3^', km: '2 × 10^−5^', r: '2.8 × 10^8^' } },
      { id: 'fum', cells: { e: 'Fumarase', s: ['Fumarate', 'Malate'], kc: ['8 × 10^2^', '9 × 10^2^'], km: ['5 × 10^−6^', '2.5 × 10^−5^'], r: ['1.6 × 10^8^', '3.6 × 10^7^'] } },
      { id: 'bla', cells: { e: 'β-Lactamase', s: 'Benzylpenicillin', kc: '2.0 × 10^3^', km: '2 × 10^−5^', r: '1 × 10^8^' } }
    ]
  });

  reg({
    id: 'ch06-inhibitor-table', type: 'table',
    title: 'טבלה 6-9: השפעת מעכבים הפיכים', subtitle: 'V_max_ ו-K_m_ לכאורה',
    source: SRC + 'Table 6-9', pages: '812-813',
    cols: [{ id: 't', label: 'Inhibitor type' }, { id: 'v', label: 'Apparent Vmax' }, { id: 'k', label: 'Apparent Km' }],
    items: [
      { id: 'none', cells: { t: 'None', v: 'V_max_', k: 'K_m_' } },
      { id: 'comp', cells: { t: 'Competitive', v: 'V_max_', k: 'αK_m_' } },
      { id: 'unc', cells: { t: 'Uncompetitive', v: 'V_max_/α′', k: 'K_m_/α′' } },
      { id: 'mix', cells: { t: 'Mixed', v: 'V_max_/α′', k: 'αK_m_/α′' } }
    ]
  });

  /* ---------------- pairs ---------------- */
  reg({
    id: 'ch06-kinetic-terms', type: 'pairs',
    title: 'מושגי קינטיקה אנזימטית', subtitle: 'V_max_, K_m_, k_cat_, K_I_ ועוד',
    source: SRC + '§6.3 (Eqns 6-9, 6-26, 6-29, 6-30, 6-31, 6-32)', pages: '779-790, 803-808',
    labels: { a: 'Term', b: 'Meaning' },
    items: [
      { id: 'vmax', a: 'V_max_', b: 'Maximum rate; essentially all enzyme is in the ES complex (saturated)' },
      { id: 'km', a: 'K_m_', b: 'Michaelis constant: the [S] at which V_0_ = ½V_max_' },
      { id: 'kcat', a: 'k_cat_', b: 'Turnover number; V_max_/[E_t_]; first-order, units s^−1^' },
      { id: 'spec', a: 'k_cat_/K_m_', b: 'Specificity constant; second-order rate constant, units M^−1^ s^−1^' },
      { id: 'limit', a: 'Upper limit of k_cat_/K_m_', b: 'Diffusion-controlled: 10^8^ to 10^9^ M^−1^ s^−1^' },
      { id: 'kd', a: 'K_d_ of the ES complex', b: 'Equals k_−1_/k_1_ when k_2_ is rate-limiting (k_2_ ≪ k_−1_)' },
      { id: 'ki', a: 'K_I_', b: 'Dissociation constant of inhibitor binding to E: [E][I]/[EI]' },
      { id: 'kip', a: 'K′_I_', b: 'Dissociation constant of inhibitor binding to ES: [ES][I]/[ESI]' },
      { id: 'alpha', a: 'α', b: '1 + [I]/K_I_; reflects inhibitor binding to E' },
      { id: 'alphap', a: 'α′', b: '1 + [I]/K′_I_; reflects inhibitor binding to ES' },
      { id: 'lby', a: 'Lineweaver-Burk: y intercept', b: '1/V_max_' },
      { id: 'lbx', a: 'Lineweaver-Burk: x intercept', b: '−1/K_m_' },
      { id: 'lbs', a: 'Lineweaver-Burk: slope', b: 'K_m_/V_max_' }
    ]
  });

  reg({
    id: 'ch06-catalysis-terms', type: 'pairs',
    title: 'מושגי קטליזה אנזימטית', subtitle: 'אנרגיית קישור, קטליזה חומצית-בסיסית ועוד',
    source: SRC + '§6.2 and §6.3', pages: '748-770, 818-820',
    labels: { a: 'Term', b: 'Meaning' },
    items: [
      { id: 'active', a: 'Active site', b: 'Pocket on the enzyme where the substrate binds' },
      { id: 'dgact', a: 'Activation energy ΔG^‡^', b: 'Barrier lowered by an enzyme; the equilibrium is unaffected' },
      { id: 'binding', a: 'Binding energy ΔG_B_', b: 'Energy from noncovalent enzyme–substrate interactions; also gives specificity' },
      { id: 'tsc', a: 'Enzyme–transition state complementarity', b: 'Binding energy is maximized in the transition state' },
      { id: 'entropy', a: 'Entropy reduction', b: 'Binding restricts the relative motions of the substrates' },
      { id: 'induced', a: 'Induced fit', b: 'Conformational change on binding of the correct substrate (hexokinase)' },
      { id: 'lock', a: 'Lock and key (Fischer, 1894)', b: 'Enzyme complementary to its substrate; misleading for catalysis' },
      { id: 'spec-ab', a: 'Specific acid-base catalysis', b: 'Uses only the H^+^ (H_3_O^+^) or OH^−^ present in water' },
      { id: 'gen-ab', a: 'General acid-base catalysis', b: 'Proton transfers mediated by weak acids and bases other than water' },
      { id: 'cov', a: 'Covalent catalysis', b: 'Transient covalent bond between enzyme and substrate' },
      { id: 'metal', a: 'Metal ion catalysis', b: 'Orients substrate, stabilizes charged states, or mediates redox via oxidation-state change' },
      { id: 'tsa', a: 'Transition-state analog', b: 'Stable molecule resembling the transition state; binds more tightly than substrate' },
      { id: 'suicide', a: 'Suicide inactivator', b: 'Mechanism-based: converted by the enzyme itself into a reactive compound that binds irreversibly' }
    ]
  });

  reg({
    id: 'ch06-mechanism-examples', type: 'pairs',
    title: 'דוגמאות למנגנונים אנזימטיים', subtitle: 'כימוטריפסין, HIV פרוטאזה, הקסוקינאז, אנולאז',
    source: SRC + '§6.4', pages: '833-845',
    labels: { a: 'Enzyme / residue', b: 'Role / feature' },
    items: [
      { id: 'chy', a: 'Chymotrypsin', b: 'Serine protease; covalent acyl-enzyme intermediate' },
      { id: 'ser195', a: 'Ser^195^ (chymotrypsin)', b: 'Active-site nucleophile; modified by DIFP' },
      { id: 'his57', a: 'His^57^ (chymotrypsin)', b: 'General base catalyst, then general acid catalyst' },
      { id: 'oxy', a: 'Oxyanion hole', b: 'Pocket whose backbone amide H bonds stabilize the negatively charged oxygen' },
      { id: 'hiv', a: 'HIV protease', b: 'Aspartyl protease; two active-site Asp residues direct water attack on the peptide bond' },
      { id: 'hex', a: 'Hexokinase', b: 'Induced fit on binding glucose and Mg·ATP' },
      { id: 'eno', a: 'Enolase', b: 'Metal ion catalysis with two bound Mg^2+^ ions' },
      { id: 'lys345', a: 'Lys^345^ (enolase)', b: 'General base: abstracts the proton from C-2' },
      { id: 'glu211', a: 'Glu^211^ (enolase)', b: 'General acid: donates a proton to the —OH leaving group' }
    ]
  });

  reg({
    id: 'ch06-regulation-terms', type: 'pairs',
    title: 'מושגי ויסות אנזימים', subtitle: 'אלוסטרי, זימוגנים, פוספורילציה',
    source: SRC + '§6.5', pages: '853-875',
    labels: { a: 'Term', b: 'Meaning' },
    items: [
      { id: 'allo', a: 'Allosteric enzyme', b: 'Regulated by reversible noncovalent binding of modulators (effectors)' },
      { id: 'homo', a: 'Homotropic', b: 'The modulator is the substrate itself' },
      { id: 'hetero', a: 'Heterotropic', b: 'The modulator is a molecule other than the substrate' },
      { id: 't', a: 'T state', b: 'Relatively inactive conformation' },
      { id: 'r', a: 'R state', b: 'More active conformation' },
      { id: 'k05', a: 'K_0.5_', b: '[S] giving half-maximal velocity for an allosteric enzyme' },
      { id: 'sigm', a: 'Sigmoid saturation curve', b: 'V_0_ versus [S] shape of allosteric enzymes (not hyperbolic)' },
      { id: 'zym', a: 'Zymogen', b: 'Inactive precursor cleaved to form the active enzyme' },
      { id: 'prot', a: 'Regulation by proteolytic cleavage', b: 'Irreversible, unlike effector-mediated regulation' },
      { id: 'kin', a: 'Protein kinase', b: 'Transfers γ-phosphoryl of ATP to Ser, Thr or Tyr (occasionally His)' },
      { id: 'phos', a: 'Protein phosphatase', b: 'Removes phosphoryl groups from proteins, releasing P_i_' },
      { id: 'casc', a: 'Regulatory cascade', b: 'Each activated protein activates the next; amplifies the signal' },
      { id: 'pha', a: 'Phosphorylase a', b: 'More active glycogen phosphorylase; Ser^14^ phosphorylated on each subunit' },
      { id: 'phb', a: 'Phosphorylase b', b: 'Less active form; converted to a by phosphorylase kinase' }
    ]
  });

  reg({
    id: 'ch06-covalent-mods', type: 'pairs',
    title: 'שינויים קוולנטיים הפיכים', subtitle: 'פוספורילציה, מתילציה, אצטילציה ועוד',
    source: SRC + '§6.5 (covalent modification)', pages: '862-865',
    labels: { a: 'Modification', b: 'Example / fact' },
    items: [
      { id: 'phosph', a: 'Phosphorylation', b: 'Most common; about one-third of eukaryotic proteins' },
      { id: 'meth', a: 'Methylation', b: 'Methyl-accepting chemotaxis protein; methyl donor adoMet' },
      { id: 'acet', a: 'Acetylation', b: 'About 80% of soluble eukaryotic proteins, at the amino terminus' },
      { id: 'ubiq', a: 'Ubiquitin attachment', b: 'Tags proteins for proteolytic degradation; can also regulate' },
      { id: 'sumo', a: 'SUMO attachment', b: 'On many nuclear proteins: transcription, chromatin, DNA repair' },
      { id: 'adpr', a: 'ADP-ribosylation', b: 'ADP-ribose from NAD; regulates dinitrogenase reductase' }
    ]
  });

  reg({
    id: 'ch06-zymogens', type: 'pairs',
    title: 'מבשרים לא פעילים', subtitle: 'זימוגן ← האנזים או החלבון הפעיל',
    source: SRC + '§6.5 (zymogens, coagulation)', pages: '874-880',
    labels: { a: 'Inactive precursor', b: 'Active product' },
    items: [
      { id: 'chg', a: 'Chymotrypsinogen', b: 'Chymotrypsin' },
      { id: 'trg', a: 'Trypsinogen', b: 'Trypsin' },
      { id: 'proth', a: 'Prothrombin', b: 'Thrombin' },
      { id: 'fibg', a: 'Fibrinogen', b: 'Fibrin' },
      { id: 'procol', a: 'Procollagen', b: 'Collagen' }
    ]
  });

  reg({
    id: 'ch06-inhibitor-examples', type: 'pairs',
    title: 'מעכבים ותרופות', subtitle: 'מה כל חומר מעכב או משנה',
    source: SRC + '§6.3, §6.4, §6.5', pages: '805-820, 836-838, 874-882',
    labels: { a: 'Agent', b: 'Action' },
    items: [
      { id: 'aspirin', a: 'Aspirin', b: 'Inhibits cyclooxygenase; less thromboxane, less platelet aggregation' },
      { id: 'ethanol', a: 'Ethanol (methanol poisoning)', b: 'Competes with methanol as substrate of alcohol dehydrogenase' },
      { id: 'difp', a: 'DIFP', b: 'Irreversibly modifies Ser^195^ of chymotrypsin' },
      { id: 'dfmo', a: 'DFMO', b: 'Suicide inactivator of ornithine decarboxylase (sleeping sickness)' },
      { id: 'hivi', a: 'HIV protease inhibitors', b: 'Tight-binding noncovalent transition-state analogs' },
      { id: 'pgh', a: 'Phosphoglycolohydroxamate', b: 'Transition-state analog inhibiting class II aldolase' },
      { id: 'warf', a: 'Warfarin', b: 'Vitamin K antagonist; anticoagulant' },
      { id: 'hep', a: 'Heparin', b: 'Raises affinity of ATIII for factor Xa and thrombin' },
      { id: 'ptI', a: 'Pancreatic trypsin inhibitor', b: 'Binds and inhibits trypsin' },
      { id: 'a1ap', a: 'α_1_-Antiproteinase', b: 'Primarily inhibits neutrophil elastase' },
      { id: 'atiii', a: 'Antithrombin III (ATIII)', b: 'Serine protease inhibitor; covalent 1:1 complex with thrombin and Xa' }
    ]
  });

  /* ---------------- sorts ---------------- */
  reg({
    id: 'ch06-inhibition-sort', type: 'sort',
    title: 'סוגי עיכוב הפיך', subtitle: 'תחרותי, בלתי-תחרותי ומעורב',
    source: SRC + '§6.3, Figs 6-19 to 6-21, Table 6-9', pages: '804-813',
    groups: { comp: 'Competitive', unc: 'Uncompetitive', mix: 'Mixed' },
    items: [
      { id: 'c1', text: 'Binds to the active site', group: 'comp' },
      { id: 'c2', text: 'V_max_ unchanged, apparent K_m_ up', group: 'comp' },
      { id: 'c3', text: 'Lines meet on the y axis (L-B plot)', group: 'comp' },
      { id: 'c4', text: 'Overcome by adding more substrate', group: 'comp' },
      { id: 'u1', text: 'Binds only to the ES complex', group: 'unc' },
      { id: 'u2', text: 'Parallel lines (L-B plot)', group: 'unc' },
      { id: 'u3', text: 'Both K_m_ and V_max_ decline', group: 'unc' },
      { id: 'm1', text: 'Binds to either E or ES', group: 'mix' },
      { id: 'm2', text: 'Usually affects both K_m_ and V_max_', group: 'mix' },
      { id: 'm3', text: 'K_m_ may increase or decrease', group: 'mix' },
      { id: 'm4', text: 'Special case α = α′: noncompetitive', group: 'mix' }
    ]
  });

  reg({
    id: 'ch06-regulation-sort', type: 'sort',
    title: 'מנגנוני ויסות', subtitle: 'אלוסטרי, שינוי קוולנטי או חיתוך פרוטאוליטי',
    source: SRC + '§6.5', pages: '853-882',
    groups: { allo: 'Allosteric', cov: 'Reversible covalent modification', prot: 'Proteolytic cleavage' },
    items: [
      { id: 'a1', text: 'ATCase', group: 'allo' },
      { id: 'a2', text: 'CTP (ATCase negative modulator)', group: 'allo' },
      { id: 'a3', text: 'ATP (ATCase positive modulator)', group: 'allo' },
      { id: 'a4', text: 'Sigmoid saturation curve', group: 'allo' },
      { id: 'c1', text: 'Glycogen synthase', group: 'cov' },
      { id: 'c2', text: 'Dinitrogenase reductase', group: 'cov' },
      { id: 'c3', text: 'Methyl-accepting chemotaxis protein', group: 'cov' },
      { id: 'p1', text: 'Chymotrypsinogen', group: 'prot' },
      { id: 'p2', text: 'Trypsinogen', group: 'prot' },
      { id: 'p3', text: 'Fibrinogen to fibrin', group: 'prot' },
      { id: 'p4', text: 'Procollagen', group: 'prot' }
    ]
  });

  reg({
    id: 'ch06-protease-sort', type: 'sort',
    title: 'פרוטאזות וקומפלקס קוולנטי', subtitle: 'האם נוצר קומפלקס קוולנטי אנזים-סובסטרט?',
    source: SRC + '§6.4 (four subclasses of proteases)', pages: '837',
    groups: { cov: 'Covalent enzyme-substrate complex', non: 'No covalent complex' },
    items: [
      { id: 'chy', text: 'Chymotrypsin', group: 'cov' },
      { id: 'try', text: 'Trypsin', group: 'cov' },
      { id: 'cys', text: 'Cysteine proteases', group: 'cov' },
      { id: 'ser', text: 'Serine proteases', group: 'cov' },
      { id: 'hiv', text: 'HIV protease', group: 'non' },
      { id: 'asp', text: 'Aspartyl proteases', group: 'non' },
      { id: 'met', text: 'Metalloproteases', group: 'non' }
    ]
  });

  /* ---------------- order ---------------- */
  reg({
    id: 'ch06-order', type: 'order',
    title: 'סדר שלבים', subtitle: 'כימוטריפסין, מסלול החיצוני של הקרישה ותגובה אנזימטית',
    source: SRC + 'Mech. Fig. 6-27, Fig. 6-44, Eqn 6-28', pages: '801, 833-836, 879-881',
    items: [
      { id: 'chymo', title: 'Chymotrypsin: hydrolysis of a peptide bond',
        note: 'Mechanism Figure 6-27',
        steps: [
          'Substrate binds; side chain enters the hydrophobic pocket',
          'Ser 195 attacks the peptide carbonyl; tetrahedral intermediate in the oxyanion hole',
          'Intermediate collapses; peptide bond breaks and product 1 leaves (acyl-enzyme)',
          'Water enters; His 57 acts as general base to give hydroxide',
          'Hydroxide attacks the ester linkage; second tetrahedral intermediate',
          'Intermediate collapses; carboxylate product formed, Ser 195 displaced',
          'Second product dissociates; free enzyme regenerated'
        ] },
      { id: 'coag', title: 'Extrinsic pathway of blood coagulation',
        note: 'Tissue factor pathway, Fig. 6-44',
        steps: [
          'Tissue damage exposes plasma to tissue factor (TF)',
          'TF forms a complex with factor VIIa',
          'TF-VIIa cleaves factor X to Xa',
          'Xa (with Va) cleaves prothrombin to thrombin',
          'Thrombin removes peptides from fibrinogen to give fibrin',
          'Fibrin polymerizes into a soft clot',
          'Factor XIIIa cross-links fibrin: hard clot'
        ] },
      { id: 'scheme', title: 'Enzymatic reaction with rate-limiting product release',
        note: 'Eqn 6-28',
        steps: ['E + S', 'ES', 'EP', 'E + P'] }
    ]
  });

  /* ---------------- structure: own drawings of plots ---------------- */
  const T = 'fill="currentColor" stroke="none" font-size="11"';
  const lab = (x, y, s, a) => `<text x="${x}" y="${y}" ${T}${a ? ` text-anchor="${a}"` : ''}>${s}</text>`;
  const n = v => Math.round(v * 10) / 10;

  // Lineweaver-Burk: y = m*x + b (x = 1/[S], y = 1/V0)
  function lb(lines) {
    const ox = 130, oy = 150, sc = 55, xmin = -2.1, xmax = 2.0, ymin = -0.15, ymax = 2.3;
    const X = x => ox + sc * x, Y = y => oy - sc * y;
    let s = `<path d="M${X(xmin)} ${oy}H${X(xmax) + 6}M${ox} ${Y(ymax) - 8}V${oy + 18}"/>`;
    s += `<path d="M${X(xmax) + 6} ${oy}l-5 -3m5 3l-5 3M${ox} ${Y(ymax) - 8}l-3 5m3 -5l3 5"/>`;
    s += lab(X(xmax), oy + 16, '1/[S]', 'end') + lab(ox + 6, Y(ymax) - 4, '1/V₀');
    lines.forEach(L => {
      let x0 = Math.max(xmin, (ymin - L.b) / L.m), x1 = Math.min(xmax, (ymax - L.b) / L.m);
      s += `<path d="M${n(X(x0))} ${n(Y(L.m * x0 + L.b))}L${n(X(x1))} ${n(Y(L.m * x1 + L.b))}" stroke-width="${L.ctl ? 1.6 : 2.6}"${L.ctl ? ' stroke-dasharray="5 4"' : ''}/>`;
      s += lab(n(X(x1)) + 3, n(Y(L.m * x1 + L.b)) + 12, L.ctl ? 'no I' : '+I');
    });
    return s;
  }
  // Michaelis-Menten curves: V = Vmax*S/(Km+S)
  function mm(curves) {
    const ox = 34, oy = 170, sx = 2.0, sy = 140, smax = 100;
    const X = s => ox + sx * s, Y = v => oy - sy * v;
    let s = `<path d="M${ox} ${oy}H${X(smax) + 8}M${ox} ${oy}V${Y(1) - 14}"/>`;
    s += `<path d="M${X(smax) + 8} ${oy}l-5 -3m5 3l-5 3M${ox} ${Y(1) - 14}l-3 5m3 -5l3 5"/>`;
    s += lab(X(smax) + 6, oy + 16, '[S]', 'end') + lab(ox + 6, Y(1) - 10, 'V₀');
    s += `<path d="M${ox} ${Y(1)}H${X(smax)}" stroke-width="1" stroke-dasharray="2 4" opacity=".6"/>` + lab(ox - 4, Y(1) + 4, 'Vmax', 'end');
    curves.forEach(c => {
      let d = '';
      for (let S = 0; S <= smax; S += 4) d += (S ? 'L' : 'M') + n(X(S)) + ' ' + n(Y(c.v * S / (c.k + S)));
      s += `<path d="${d}" stroke-width="${c.ctl ? 1.6 : 2.6}"${c.ctl ? ' stroke-dasharray="5 4"' : ''}/>`;
      s += lab(X(smax) + 3, n(Y(c.v * smax / (c.k + smax))) + 4, c.ctl ? 'no I' : '+I');
    });
    return s;
  }
  const ctl = { m: 1, b: 1, ctl: true };
  const LB = b => ({ w: 260, h: 190, body: b });
  const MM = b => ({ w: 260, h: 190, body: b });

  reg({
    id: 'ch06-inhibition-plots', type: 'structure',
    title: 'גרפים של עיכוב אנזימטי הפיך', subtitle: 'Lineweaver–Burk ו-V_0_ מול [S]',
    source: SRC + 'Figs 6-19, 6-20, 6-21 (own redrawing)', pages: '804-811',
    cats: { LB: 'Lineweaver–Burk (1/V₀ מול 1/[S])', MM: 'V₀ מול [S]' },
    items: [
      { id: 'lb-comp', name: 'Competitive — Lineweaver–Burk', cat: 'LB', confuse: ['lb-unc', 'lb-mix'],
        img: LB(lb([ctl, { m: 1.7, b: 1 }, { m: 2.6, b: 1 }])) },
      { id: 'lb-unc', name: 'Uncompetitive — Lineweaver–Burk', cat: 'LB', confuse: ['lb-comp', 'lb-mix'],
        img: LB(lb([ctl, { m: 1, b: 1.6 }, { m: 1, b: 2.2 }])) },
      { id: 'lb-mix', name: 'Mixed — Lineweaver–Burk', cat: 'LB', confuse: ['lb-comp', 'lb-unc'],
        img: LB(lb([ctl, { m: 1.6, b: 1.48 }, { m: 2.2, b: 1.96 }])) },
      { id: 'mm-comp', name: 'Competitive — V₀ vs [S]', cat: 'MM', confuse: ['mm-unc', 'mm-mix'],
        img: MM(mm([{ v: 1, k: 10, ctl: true }, { v: 1, k: 30 }])) },
      { id: 'mm-unc', name: 'Uncompetitive — V₀ vs [S]', cat: 'MM', confuse: ['mm-comp', 'mm-mix'],
        img: MM(mm([{ v: 1, k: 10, ctl: true }, { v: 0.5, k: 5 }])) },
      { id: 'mm-mix', name: 'Mixed — V₀ vs [S]', cat: 'MM', confuse: ['mm-comp', 'mm-unc'],
        img: MM(mm([{ v: 1, k: 10, ctl: true }, { v: 0.5, k: 20 }])) }
    ]
  });
})();
