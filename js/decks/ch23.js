/* Biochemistry, Lehninger chapter 23 (exam scope: Introduction, 23.2 Tissue-Specific Metabolism,
   23.3 Hormonal Regulation of Fuel Metabolism). Facts entered from the book text; see docs/FORMATS.md. */

MDK.registerDeck({
  id: 'ch23-tissues', subject: 'biochem', chapter: 23, type: 'table', draft: true,
  title: 'חלוקת עבודה בין רקמות', subtitle: 'דלקים ותפקידים מטבוליים של כל רקמה',
  source: 'Lehninger 8th ed., §23.2, Fig. 23-9, Summary 23.2', pages: '2967-3005',
  cols: [{ id: 'tissue', label: 'Tissue' }, { id: 'fuel', label: 'Main fuel(s)' }, { id: 'role', label: 'Metabolic role / feature' }],
  items: [
    { id: 'liver', cells: { tissue: 'Liver',
      fuel: ['Fatty acids (primary oxidative fuel)'],
      role: ['Central processing and distribution organ for nutrients', 'Exports glucose, makes ketone bodies, converts NH_3_ to urea', 'Detoxifies xenobiotics (cytochrome P-450)'] } },
    { id: 'wat', cells: { tissue: 'White adipose tissue',
      fuel: ['Pyruvate and fatty acids (oxidized in citric acid cycle)'],
      role: ['Stores TAGs in one large lipid droplet', 'Lipases release FFAs; epinephrine accelerates release, insulin counterbalances', 'Endocrine organ'] } },
    { id: 'bat', cells: { tissue: 'Brown and beige adipose tissue',
      fuel: ['Own fatty acids; also fatty acids and glucose from blood'],
      role: ['Thermogenesis', 'UCP1 (thermogenin) lets protons re-enter bypassing ATP synthase; energy lost as heat'] } },
    { id: 'skm', cells: { tissue: 'Skeletal muscle',
      fuel: ['Resting: FFAs', 'Light activity: FFAs + blood glucose', 'Maximal activity: muscle glycogen (lactic acid fermentation)'],
      role: ['ATP for mechanical work, on demand', 'Phosphocreatine regenerates ATP via creatine kinase'] } },
    { id: 'heart', cells: { tissue: 'Heart muscle',
      fuel: ['Mainly FFAs; also some glucose and ketone bodies'],
      role: ['Completely aerobic metabolism at all times', 'Mitochondria make up almost half of cell volume', 'Does not store lipids or glycogen in large amounts'] } },
    { id: 'brain', cells: { tissue: 'Brain (neurons)',
      fuel: ['Glucose', 'β-Hydroxybutyrate (ketone body) in fasting or starvation'],
      role: ['Cannot use free fatty acids directly', 'Little glycogen; constantly dependent on blood glucose', 'ATP used mostly for Na^+^K^+^ ATPase to maintain membrane potential'] } },
    { id: 'rbc', cells: { tissue: 'Erythrocyte',
      fuel: ['Glucose (glycolysis alone)'],
      role: ['Loses nucleus and mitochondria', 'Lactate returns to liver for gluconeogenesis', 'Carries O_2_ and CO_2_ (filled with hemoglobin)'] } }
  ]
});

MDK.registerDeck({
  id: 'ch23-insulin-effects', subject: 'biochem', chapter: 23, type: 'table', draft: true,
  title: 'טבלה 23-3: השפעות האינסולין', subtitle: 'ספיגת גלוקוז ואגירה כ-TAG וגליקוגן',
  source: 'Lehninger 8th ed., Table 23-3', pages: '3007',
  cols: [{ id: 'eff', label: 'Metabolic effect' }, { id: 'enz', label: 'Target enzyme' }],
  items: [
    { id: 'glut4', cells: { eff: '↑ Glucose uptake (muscle, adipose tissue)', enz: '↑ Glucose transporter (GLUT4)' } },
    { id: 'gk', cells: { eff: '↑ Glucose uptake (liver)', enz: '↑ Glucokinase (increased expression)' } },
    { id: 'gs', cells: { eff: '↑ Glycogen synthesis (liver, muscle)', enz: '↑ Glycogen synthase' } },
    { id: 'gp', cells: { eff: '↓ Glycogen breakdown (liver, muscle)', enz: '↓ Glycogen phosphorylase' } },
    { id: 'glyc', cells: { eff: '↑ Glycolysis, acetyl-CoA production (liver, muscle)', enz: ['↑ PFK-1 (by PFK-2)', '↑ Pyruvate dehydrogenase complex'] } },
    { id: 'fas', cells: { eff: '↑ Fatty acid synthesis (liver)', enz: '↑ Acetyl-CoA carboxylase' } },
    { id: 'tagsyn', cells: { eff: '↑ Triacylglycerol synthesis (adipose tissue)', enz: '↑ Lipoprotein lipase' } }
  ]
});

MDK.registerDeck({
  id: 'ch23-glucagon-effects', subject: 'biochem', chapter: 23, type: 'table', draft: true,
  title: 'טבלה 23-4: השפעות הגלוקגון', subtitle: 'ייצור ושחרור גלוקוז בכבד',
  source: 'Lehninger 8th ed., Table 23-4', pages: '3018-3019',
  cols: [{ id: 'eff', label: 'Metabolic effect' }, { id: 'glu', label: 'Effect on glucose metabolism' }, { id: 'enz', label: 'Target enzyme' }],
  items: [
    { id: 'gb', cells: { eff: '↑ Glycogen breakdown (liver)', glu: 'Glycogen → glucose', enz: '↑ Glycogen phosphorylase' } },
    { id: 'gsyn', cells: { eff: '↓ Glycogen synthesis (liver)', glu: 'Less glucose stored as glycogen', enz: '↓ Glycogen synthase' } },
    { id: 'gly', cells: { eff: '↓ Glycolysis (liver)', glu: 'Less glucose used as fuel in liver', enz: '↓ PFK-1' } },
    { id: 'gng', cells: { eff: '↑ Gluconeogenesis (liver)', glu: 'Amino acids, glycerol, oxaloacetate → glucose', enz: ['↑ FBPase-2', '↓ Pyruvate kinase', '↑ PEP carboxykinase'] } },
    { id: 'fam', cells: { eff: '↑ Fatty acid mobilization (adipose tissue)', glu: 'Less glucose used as fuel by liver, muscle', enz: ['↑ Hormone-sensitive lipase', '↑ PKA (perilipin–P)'] } },
    { id: 'ket', cells: { eff: '↑ Ketogenesis', glu: 'Provides alternative to glucose as energy source for brain', enz: '↓ Acetyl-CoA carboxylase' } }
  ]
});

MDK.registerDeck({
  id: 'ch23-hormones', subject: 'biochem', chapter: 23, type: 'table', draft: true,
  title: 'ארבע ההורמונות המווסתות גלוקוז', subtitle: 'מקור, מה מפעיל אותן ומה הן עושות',
  source: 'Lehninger 8th ed., §23.3 and Summary 23.3', pages: '3006-3029',
  cols: [{ id: 'h', label: 'Hormone' }, { id: 'src', label: 'Source / trigger' }, { id: 'eff', label: 'Main effects' }],
  items: [
    { id: 'ins', cells: { h: 'Insulin', src: ['Pancreatic β cells', 'High blood glucose'],
      eff: ['Tissues take up glucose (GLUT4 to plasma membrane)', 'Storage as glycogen and triacylglycerols', 'Inhibits fatty acid mobilization in adipose tissue'] } },
    { id: 'glu', cells: { h: 'Glucagon', src: ['Pancreatic α cells', 'Low blood glucose'],
      eff: ['Liver: glycogen breakdown and gluconeogenesis, glycolysis inhibited', 'Adipose tissue: TAG breakdown', 'Shifts fuel use to fatty acid oxidation, sparing glucose for the brain; all via cAMP-dependent phosphorylation'] } },
    { id: 'epi', cells: { h: 'Epinephrine', src: ['Adrenal medulla (with norepinephrine)', 'Stress; neuronal signals; fight-or-flight'],
      eff: ['Liver glycogen → blood glucose; muscle glycogen → lactate', 'Raises fructose 2,6-bisphosphate (activates PFK-1)', 'Activates hormone-sensitive lipase; stimulates glucagon, inhibits insulin secretion'] } },
    { id: 'cor', cells: { h: 'Cortisol', src: ['Adrenal cortex (glucocorticoid)', 'Stressors, incl. low blood glucose'],
      eff: ['Slow-acting: changes kinds and amounts of enzymes synthesized', 'Nonessential muscle protein broken down; amino acids to liver', 'Liver gluconeogenesis (PEP carboxykinase synthesis); counterbalances insulin'] } }
  ]
});

MDK.registerDeck({
  id: 'ch23-hormone-sort', subject: 'biochem', chapter: 23, type: 'sort', draft: true,
  title: 'איזו הורמון עושה את זה?', subtitle: 'מיון השפעות מטבוליות להורמון',
  source: 'Lehninger 8th ed., Tables 23-3, 23-4; §23.3', pages: '3006-3027',
  groups: { ins: 'Insulin', glu: 'Glucagon', epi: 'Epinephrine', cor: 'Cortisol' },
  items: [
    { id: 's1', text: 'GLUT4 moves to plasma membrane', group: 'ins' },
    { id: 's2', text: '↑ Glycogen synthase (liver)', group: 'ins' },
    { id: 's3', text: '↑ Acetyl-CoA carboxylase', group: 'ins' },
    { id: 's4', text: '↑ Lipoprotein lipase (adipose)', group: 'ins' },
    { id: 's5', text: '↑ Glycolysis (↑ PFK-1) in liver', group: 'ins' },
    { id: 'g1', text: '↑ Ketogenesis', group: 'glu' },
    { id: 'g2', text: '↓ Pyruvate kinase (liver)', group: 'glu' },
    { id: 'g3', text: '↑ PEP carboxykinase, via cAMP', group: 'glu' },
    { id: 'g4', text: '↓ Glycolysis (↓ PFK-1) in liver', group: 'glu' },
    { id: 'g5', text: 'Secreted by pancreatic α cells', group: 'glu' },
    { id: 'e1', text: 'Fight-or-flight response', group: 'epi' },
    { id: 'e2', text: 'Released from adrenal medulla', group: 'epi' },
    { id: 'e3', text: 'Inhibits insulin secretion', group: 'epi' },
    { id: 'e4', text: 'Muscle glycogen → lactate', group: 'epi' },
    { id: 'c1', text: 'Released from adrenal cortex', group: 'cor' },
    { id: 'c2', text: 'Slow: alters enzymes synthesized', group: 'cor' },
    { id: 'c3', text: 'Breaks down nonessential muscle protein', group: 'cor' },
    { id: 'c4', text: 'Excess: Cushing disease', group: 'cor' }
  ]
});

MDK.registerDeck({
  id: 'ch23-terms', subject: 'biochem', chapter: 23, type: 'pairs', draft: true,
  title: 'מושגים בחילוף חומרים בין-רקמתי', subtitle: 'מחזורים, אנזימים ותאים',
  source: 'Lehninger 8th ed., §23.2 and §23.3', pages: '2969-3016',
  labels: { a: 'Term', b: 'Role' },
  items: [
    { id: 'cori', a: 'Cori cycle', b: 'Muscle glycogen → lactate; liver makes glucose from lactate, returned to muscle' },
    { id: 'gac', a: 'Glucose-alanine cycle', b: 'Muscle amino groups to pyruvate → alanine → liver gluconeogenesis; NH_3_ → urea' },
    { id: 'hep', a: 'Hepatocytes', b: 'Liver cells that turn dietary nutrients into fuels exported in blood' },
    { id: 'kup', a: 'Kupffer cells', b: 'Liver phagocytes, important in immune function' },
    { id: 'glut2', a: 'GLUT2', b: 'Hepatocyte transporter; rapid passive glucose diffusion (also in pancreatic β cells)' },
    { id: 'gk', a: 'Glucokinase (hexokinase IV)', b: 'High K_m_ (10 mM); not inhibited by glucose 6-phosphate' },
    { id: 'g6pase', a: 'Glucose 6-phosphatase', b: 'Liver: glucose 6-phosphate → free glucose, exported to blood' },
    { id: 'ucp1', a: 'UCP1 (thermogenin)', b: 'Brown/beige adipocytes: proton re-entry bypasses ATP synthase, makes heat' },
    { id: 'pcr', a: 'Phosphocreatine', b: 'Rapidly regenerates ATP from ADP via creatine kinase in muscle' },
    { id: 'red', a: 'Slow-twitch (red) muscle', b: 'Low tension, fatigue resistant; oxidative phosphorylation, many mitochondria' },
    { id: 'white', a: 'Fast-twitch (white) muscle', b: 'Greater tension faster; fewer mitochondria; fatigues quickly' },
    { id: 'kb', a: 'Ketone bodies', b: 'Acetoacetate and β-hydroxybutyrate; made in liver; can cross blood-brain barrier' },
    { id: 'alb', a: 'Serum albumin', b: 'Carries free fatty acids in blood (up to seven per molecule)' },
    { id: 'sulf', a: 'Sulfonylurea drugs', b: 'Bind SUR1, close K^+^ channels in β cells, stimulate insulin release' },
    { id: 'glk', a: 'Glycerol kinase absence', b: 'Adipocytes cannot reuse glycerol; glycerol phosphate made by glyceroneogenesis' }
  ]
});

MDK.registerDeck({
  id: 'ch23-sequences', subject: 'biochem', chapter: 23, type: 'order', draft: true,
  title: 'רצפים: הפרשת אינסולין, צום ומחזורים', subtitle: 'סדרו את השלבים',
  source: 'Lehninger 8th ed., Fig. 23-17, 23-24, 23-27; §23.2-23.3', pages: '2975-3023',
  items: [
    { id: 'insulin-release', title: 'Glucose-stimulated insulin release by a β cell',
      steps: ['Blood glucose rises; GLUT2 carries glucose into β cell', 'Glucokinase makes glucose 6-phosphate; glycolysis', '[ATP] increases', 'ATP-gated K^+^ channels close', 'Membrane depolarizes', 'Voltage-gated Ca^2+^ channels open', 'Cytosolic [Ca^2+^] rises', 'Insulin released by exocytosis'] },
    { id: 'fasting', title: 'Fuel use after a meal, through fasting',
      steps: ['2 h: tissues receive glucose from liver glycogen', '4 h: insulin secretion slows, glucagon secretion rises', 'TAGs mobilized; primary fuel for muscle and liver', 'Prolonged fast: liver degrades proteins, gluconeogenesis feeds brain', 'After a few days: blood ketone bodies rise', 'Ketone bodies used by heart, muscle and brain instead of glucose'] },
    { id: 'ketogenesis', title: 'Ketone body formation in prolonged fasting',
      steps: ['Fatty acids released from adipose tissue', 'Oxidized to acetyl-CoA in liver', 'Oxaloacetate depleted by gluconeogenesis', 'Acetyl-CoA entry into citric acid cycle inhibited', 'Acetyl-CoA accumulates', 'Acetoacetyl-CoA and ketone bodies formed', 'Exported to heart, skeletal muscle and brain'] },
    { id: 'cori-cycle', title: 'Cori cycle',
      steps: ['Very active muscle breaks down glycogen', 'Glycolysis yields lactate', 'Lactate carried in blood to liver', 'Liver gluconeogenesis converts lactate to glucose', 'Glucose released to blood', 'Muscle glycogen replenished'] },
    { id: 'glc-ala', title: 'Glucose-alanine cycle (between meals)',
      steps: ['Some muscle protein degraded to amino acids', 'Transamination to pyruvate yields alanine', 'Alanine transported to liver', 'Liver deaminates alanine to pyruvate', 'Pyruvate converted to glucose by gluconeogenesis', 'Ammonia converted to urea'] }
  ]
});
