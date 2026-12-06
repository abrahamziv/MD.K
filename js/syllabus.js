/* The exam syllabus (2027-2028), copied from the official PDF. Order = order on screen.
   Chapter fields:
     n       chapter number in the book
     title   chapter title as printed in the syllabus ('' when the syllabus lists only sub-sections)
     scope   'full'   whole chapter is required
             'parts'  only the listed sub-sections are required (parts)
             'except' whole chapter except the listed topics (except)
     parts / except   Hebrew-free English titles exactly as in the syllabus
     note    optional Hebrew note
     pages   page range when the syllabus gives one
   A deck joins a chapter with  subject: '<id>', chapter: <n>. */
MDK.registerSubject({
  id: 'biochem', title: 'ביוכימיה', en: 'Biochemistry',
  book: 'Principles of Biochemistry, Lehninger et al., 8th edition, 2021',
  rule: 'כל החומר בפרקים 2-7, 15-19 ו-21 מחייב. בפרקים האחרים מחייבים רק תתי-הפרקים המצוינים.',
  chapters: [
    { n: 1, title: '', scope: 'parts', parts: ['Introduction', '1.2 Chemical Foundations', '1.3 Physical Foundations'] },
    { n: 2, title: 'Water, the Solvent of Life', scope: 'full' },
    { n: 3, title: 'Amino Acids, Peptides, and Proteins', scope: 'full' },
    { n: 4, title: 'The Three-Dimensional Structure of Proteins', scope: 'full' },
    { n: 5, title: 'Protein Function', scope: 'full' },
    { n: 6, title: 'Enzymes', scope: 'full' },
    { n: 7, title: 'Carbohydrates and Glycobiology', scope: 'full' },
    { n: 12, title: '', scope: 'parts', parts: ['Introduction', '12.1 General Features of Signal Transduction', '12.2 G Protein–Coupled Receptors and Second Messengers', '12.4 Receptor Tyrosine Kinases'] },
    { n: 13, title: '', scope: 'parts', parts: ['Introduction', '13.1 Bioenergetics and Thermodynamics', '13.2 Chemical Logic and Common Biochemical Reactions', '13.3 Phosphoryl Group Transfers and ATP', '13.4 Biological Oxidation-Reduction Reactions', '13.5 Regulation of metabolic pathways'] },
    { n: 14, title: '', scope: 'parts', parts: ['Introduction', '14.1 Glycolysis', '14.3 Fates of Pyruvate', '14.4 Gluconeogenesis', '14.5 Coordinated Regulation of Glycolysis and Gluconeogenesis', '14.6 Pentose Phosphate Pathway of Glucose Oxidation'] },
    { n: 15, title: 'The Metabolism of Glycogen in Animals', scope: 'full' },
    { n: 16, title: 'The Citric Acid Cycle', scope: 'full' },
    { n: 17, title: 'Fatty Acid Catabolism', scope: 'full' },
    { n: 18, title: 'Amino Acid Oxidation and the Production of Urea', scope: 'full' },
    { n: 19, title: 'Oxidative Phosphorylation', scope: 'full' },
    { n: 21, title: 'Lipid Biosynthesis', scope: 'full' },
    { n: 22, title: '', scope: 'parts', parts: ['Introduction', '22.2 Biosynthesis of Amino Acids'], note: 'ללא איורים 22.12 – 22.22' },
    { n: 23, title: '', scope: 'parts', parts: ['Introduction', '23.2 Tissue-Specific Metabolism', '23.3 Hormonal Regulation of Fuel Metabolism'] }
  ]
});

MDK.registerSubject({
  id: 'molbio', title: 'ביולוגיה מולקולרית', en: 'Molecular Biology',
  book: 'Molecular Biology of the Cell, 7th International Edition, 2022 (Alberts et al.)',
  rule: 'כל החומר בפרקים 1 ו-4-9 מחייב.',
  chapters: [
    { n: 1, title: 'Cells, Genomes, and the Diversity of Life', scope: 'full', pages: '1-48' },
    { n: 4, title: 'DNA, Chromosomes, and Genomes', scope: 'full', pages: '183-252' },
    { n: 5, title: 'DNA Replication, Repair, and Recombination', scope: 'full', pages: '253-320' },
    { n: 6, title: 'How Cells Read the Genome: From DNA to Protein', scope: 'full', pages: '321-396' },
    { n: 7, title: 'Control of Gene Expression', scope: 'full', pages: '397-474' },
    { n: 8, title: 'Analyzing Cells, Molecules, and Systems', scope: 'full', pages: '475-562' },
    { n: 9, title: 'Visualizing Cells and Their Molecules', scope: 'full', pages: '563-602' }
  ]
});

MDK.registerSubject({
  id: 'cellbio', title: 'ביולוגיה של התא', en: 'Cell Biology',
  book: 'Molecular Biology of the Cell, 7th International Edition, 2022 (Alberts et al.)',
  rule: 'כל החומר בפרקים 10 ו-12-19 מחייב.',
  chapters: [
    { n: 10, title: 'Membrane Structure', scope: 'full', pages: '603-635' },
    { n: 12, title: 'Intracellular Organization and Protein Sorting', scope: 'full', pages: '683-748' },
    { n: 13, title: 'Intracellular Membrane Traffic', scope: 'full', pages: '749-810' },
    { n: 14, title: 'Energy Conversion and Metabolic Compartmentation: Mitochondria and Chloroplasts', scope: 'full', pages: '811-871' },
    { n: 15, title: 'Cell Signaling', scope: 'full', pages: '873-948' },
    { n: 16, title: 'The Cytoskeleton', scope: 'full', pages: '949-1025' },
    { n: 17, title: 'The Cell Cycle', scope: 'full', pages: '1027-1087' },
    { n: 18, title: 'Cell Death', scope: 'full', pages: '1089-1104' },
    { n: 19, title: 'Cell Junctions and the Extracellular Matrix', scope: 'full', pages: '1105-1162' }
  ]
});

MDK.registerSubject({
  id: 'physio', title: 'פיזיולוגיה', en: 'Physiology',
  book: 'Berne & Levy Physiology, 8th Edition, 2023 (Koeppen, Stanton, Hall, Swiatecka-Urban)',
  rule: 'בפרקים 4 ו-12 מחייבים רק הנושאים המצוינים. בפרקים 1, 5 ו-6 יש נושאים שלא נכללים במבחן.',
  chapters: [
    { n: 1, title: 'Principles of Cell and Membrane Function', scope: 'except', pages: '2-16', except: ['Oncotic Pressure', 'Specific Gravity'] },
    { n: 2, title: 'Homeostasis: Volume and Composition of Body Fluid Compartments', scope: 'full', pages: '17-33' },
    { n: 4, title: 'The Nervous System: Introduction to Cells and Systems', scope: 'parts', pages: '50-62', parts: ['Cellular Components of the Nervous System'] },
    { n: 5, title: 'Generation and Conduction of Action Potentials', scope: 'except', pages: '63-81', except: ['Receptive Fields', 'Coding of Information by Action Potentials', 'Sensory Coding'] },
    { n: 6, title: 'Synaptic Transmission', scope: 'except', pages: '82-105', except: ['Neurotransmitters', 'Neurotransmitter Receptors'] },
    { n: 12, title: 'Skeletal Muscle Physiology', scope: 'parts', pages: '238-264',
      parts: ['Organization of Skeletal Muscle', 'Control of Skeletal Muscle Activity', 'Skeletal Muscle Types', 'Modulation of the Force of Contraction', 'Skeletal Muscle Tone', 'Biophysical Properties of Skeletal Muscle'],
      except: ['Modulation of Force by Reflex Arcs', 'Energy Sources During Contraction', 'Oxygen Debt', 'Fatigue', 'Growth and Development', 'Denervation, Reinnervation, and Cross-Innervation', 'Response to Exercise', 'Delayed-Onset Muscle Soreness'] }
  ]
});
