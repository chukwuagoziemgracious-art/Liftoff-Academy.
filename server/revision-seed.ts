import type {
  Announcement,
  BrainstormingSession,
  RevisionItem,
} from '../src/types/app.ts';
import { getExpandedStickyNotes } from './sticky-notes-seed.ts';
import { getExpandedFlashcards } from './flashcards-seed.ts';

export function getDefaultRevisionItems(now = new Date().toISOString()): RevisionItem[] {
  const legacyFlashcards: RevisionItem[] = [
    {
      id: 'rev-eng-fc-1',
      subjectId: 'subj-english',
      type: 'flashcard',
      topic: 'Oral Forms: Consonant Sounds',
      title: 'Voiceless vs Voiced Dental Fricatives (/θ/ vs /ð/)',
      summary: 'Distinguish "th" sounds tested in JAMB Oral English.',
      flashcardFront: 'Which sound does "th" make in: THINK, BATH, THROUGH vs. THIS, BATHE, MOTHER?',
      flashcardBack:
        '/θ/ (voiceless, no throat vibration) in THINK, BATH, THROUGH. /ð/ (voiced, throat vibrates) in THIS, BATHE, MOTHER.',
      memoryHook: 'Nouns ending in -th (bath, breath) usually take /θ/; verbs ending in -the (bathe, breathe) take /ð/.',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-eng-fc-2',
      subjectId: 'subj-english',
      type: 'flashcard',
      topic: 'Idioms & Lexis',
      title: 'Common UTME Idiomatic Expressions',
      summary: 'High-frequency figurative idioms in Use of English.',
      flashcardFront: 'What do "to throw in the towel", "a white elephant", and "to bell the cat" mean?',
      flashcardBack:
        'Throw in the towel = admit defeat / give up. White elephant = costly project with little useful return. Bell the cat = take a dangerous risk on behalf of others.',
      memoryHook: 'Boxer throws towel to quit; giant white elephant costs a fortune to feed.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-eng-fc-3',
      subjectId: 'subj-english',
      type: 'flashcard',
      topic: 'Word Stress Patterns',
      title: 'Prefixes & Suffixes Shifting Word Stress',
      summary: 'Predict primary syllable stress for multi-syllable words.',
      flashcardFront: 'Where does primary stress fall on words ending in -tion, -sion, -ic, -ical, and -ity?',
      flashcardBack:
        'Almost ALWAYS on the syllable IMMEDIATELY BEFORE the suffix (penultimate for -tion/-ic: edu-CA-tion, eco-NO-mic, e-lec-TRI-ci-ty).',
      memoryHook: 'Suffixes -tion, -ic, -ity pull stress right next door to the syllable before them.',
      difficulty: 'tricky',
      createdAt: now,
    },
    {
      id: 'rev-math-fc-1',
      subjectId: 'subj-math',
      type: 'flashcard',
      topic: 'Circle Theorems',
      title: 'Key Circle Angle Relationships',
      summary: 'Instant recall for UTME circle geometry diagrams.',
      flashcardFront: 'What are the 4 fastest circle theorems in UTME geometry?',
      flashcardBack:
        '1) Angle at centre = 2 × angle at circumference.\n2) Angle in a semicircle = 90°.\n3) Opposite angles of a cyclic quadrilateral sum to 180°.\n4) Angle between tangent and chord = angle in alternate segment.',
      memoryHook: 'Centre doubles, Semicircle = 90, Cyclic opps = 180, Tangent-chord = Alternate.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-math-fc-2',
      subjectId: 'subj-math',
      type: 'flashcard',
      topic: 'Probability & Permutations',
      title: 'nPr vs nCr Quick Rule',
      summary: 'Know when order matters in combinatorics.',
      flashcardFront: 'When do you use nPr = n!/(n-r)! vs nCr = n!/[r!(n-r)!]?',
      flashcardBack:
        'Use nPr (Permutation) when ORDER matters (positions, digits, arrangement in a row). Use nCr (Combination) when choosing a committee/team where order does NOT matter.',
      memoryHook: 'P = Position matters; C = Committee/Choose.',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-phy-fc-1',
      subjectId: 'subj-physics',
      type: 'flashcard',
      topic: 'Modern Physics',
      title: 'Photoelectric Effect & Work Function',
      summary: 'Einstein’s photoelectric equation and threshold frequency.',
      flashcardFront: 'State Einstein’s photoelectric equation and what determines photoelectron KE_max.',
      flashcardBack:
        'hf = Φ + KE_max = hf₀ + ½mv²_max. Increasing light FREQUENCY increases KE_max; increasing light INTENSITY only increases the NUMBER of electrons emitted per second (current).',
      memoryHook: 'Frequency boosts Energy (KE); Intensity boosts Quantity (Current).',
      difficulty: 'tricky',
      createdAt: now,
    },
    {
      id: 'rev-chem-fc-1',
      subjectId: 'subj-chemistry',
      type: 'flashcard',
      topic: 'Organic Chemistry & Tests',
      title: 'Functional Group & Flame/Ion Tests',
      summary: 'Instant identification of alkanes, alkenes, alkanols, and alkanoic acids.',
      flashcardFront: 'How do you chemically distinguish: (a) Alkene vs Alkane, (b) Alkanoic acid vs Alkanol, (c) Reducing sugar?',
      flashcardBack:
        '(a) Alkene decolourizes reddish-brown Br2 water & purple KMnO4. (b) Alkanoic acid effervesces CO2 with NaHCO3/Na2CO3. (c) Reducing sugar gives brick-red Cu2O ppt with Fehling’s/Benedict’s solution.',
      memoryHook: 'Double bonds eat Bromine water; Acids fizz Carbonate.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-chem-fc-2',
      subjectId: 'subj-chemistry',
      type: 'flashcard',
      topic: 'Salt Hydrolysis',
      title: 'pH of Aqueous Salt Solutions',
      summary: 'Know whether a dissolved salt is acidic, basic, or neutral.',
      flashcardFront: 'Is aqueous NH4Cl, CH3COONa, or NaCl acidic, alkaline, or neutral?',
      flashcardBack:
        'NH4Cl (strong acid HCl + weak base NH3) -> ACIDIC (pH < 7). CH3COONa (weak acid + strong base NaOH) -> ALKALINE (pH > 7). NaCl (strong + strong) -> NEUTRAL (pH = 7).',
      memoryHook: 'The stronger parent (Acid or Base) wins the pH.',
      difficulty: 'tricky',
      createdAt: now,
    },
    {
      id: 'rev-bio-fc-1',
      subjectId: 'subj-biology',
      type: 'flashcard',
      topic: 'Ecology & Nutrient Cycles',
      title: 'Nitrogen-Fixing & Nitrifying Bacteria',
      summary: 'Keep Rhizobium, Nitrosomonas, Nitrobacter, and Pseudomonas straight.',
      flashcardFront: 'Match each bacteria to its role: Rhizobium, Nitrosomonas, Nitrobacter, Pseudomonas.',
      flashcardBack:
        'Rhizobium: fixes N2 gas into ammonium in legume root nodules. Nitrosomonas: oxidizes NH4+ -> NO2- (nitrite). Nitrobacter: oxidizes NO2- -> NO3- (nitrate). Pseudomonas: denitrifying (NO3- -> N2 gas).',
      memoryHook: 'NitrosoMOnas makes nitritE (NO2), NitroBacter makes nitratE (NO3).',
      difficulty: 'tricky',
      createdAt: now,
    },
    {
      id: 'rev-gov-fc-1',
      subjectId: 'subj-government',
      type: 'flashcard',
      topic: 'Pre-Colonial Administration',
      title: 'Hausa/Fulani vs Igbo vs Yoruba Pre-Colonial Systems',
      summary: 'Contrast pre-colonial Nigerian political structures.',
      flashcardFront: 'Compare the Hausa/Fulani Emirate, Yoruba Oyo Empire, and Igbo pre-colonial systems.',
      flashcardBack:
        'Hausa/Fulani: Highly centralized theocratic emirate (Emir, Sharia law). Yoruba (Oyo): Constitutional monarchy with checks & balances (Alaafin checked by Oyomesi & Ogboni). Igbo: Decentralized/acephalous village democracy (Ohanaeze / Age grades).',
      memoryHook: 'Hausa = Centralized, Yoruba = Checks & Balances, Igbo = Village Democracy.',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-eco-fc-1',
      subjectId: 'subj-economics',
      type: 'flashcard',
      topic: 'Money, Banking & Inflation',
      title: 'CBN Monetary Policy Tools vs Fiscal Policy',
      summary: 'Know what fights inflation during Central Bank vs Government actions.',
      flashcardFront: 'How does the Central Bank of Nigeria (CBN) reduce inflation using monetary policy?',
      flashcardBack:
        'Contractionary monetary policy: 1) Raise Bank Rate / MPR, 2) Sell government securities via Open Market Operations (OMO), 3) Raise Cash Reserve Ratio (CRR) to shrink commercial banks’ lending.',
      memoryHook: 'To fight Inflation: CBN SELLS securities (sucks cash out) & RAISES rates.',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-lit-fc-1',
      subjectId: 'subj-literature',
      type: 'flashcard',
      topic: 'Drama & Narrative Technique',
      title: 'Tragic Flaw, Catharsis & Point of View',
      summary: 'Aristotelian tragedy & narrative voice essentials.',
      flashcardFront: 'Define Hamartia, Peripeteia, Catharsis, and Soliloquy.',
      flashcardBack:
        'Hamartia = tragic flaw leading to hero’s downfall. Peripeteia = sudden reversal of fortune. Catharsis = purging of pity and fear in the audience. Soliloquy = character speaking inner thoughts aloud alone on stage.',
      memoryHook: 'Aside = brief remark to audience with others on stage; Soliloquy = completely alone.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-geo-fc-1',
      subjectId: 'subj-geography',
      type: 'flashcard',
      topic: 'Rocks & Landforms',
      title: 'Igneous, Sedimentary & Metamorphic Rocks',
      summary: 'Identify rock examples and metamorphic transformations.',
      flashcardFront: 'What metamorphic rocks form from Limestone, Sandstone, Shale/Clay, and Granite?',
      flashcardBack:
        'Limestone -> Marble. Sandstone -> Quartzite. Shale/Clay -> Slate. Granite -> Gneiss. Coal -> Graphite.',
      memoryHook: 'Li-Ma, Sa-Qu, Sh-Sl, Gr-Gn.',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-agr-fc-1',
      subjectId: 'subj-agric',
      type: 'flashcard',
      topic: 'Animal Nutrition & Reproduction',
      title: 'Ruminant Four Stomach Chambers',
      summary: 'Order and function of ruminant digestion.',
      flashcardFront: 'Name the 4 chambers of a ruminant’s stomach in order and identify the "true stomach".',
      flashcardBack:
        '1) Rumen (largest, microbial fermentation), 2) Reticulum (honeycomb), 3) Omasum (water absorption), 4) Abomasum (TRUE stomach — secretes gastric enzymes/HCl).',
      memoryHook: 'R-R-O-A ("Run Right Over All" — Abomasum = Acid/true stomach).',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-crs-fc-1',
      subjectId: 'subj-crs',
      type: 'flashcard',
      topic: 'Early Church & Epistles',
      title: 'Council of Jerusalem & Pauline Letters',
      summary: 'Distinguish key Apostolic decisions and epistle themes.',
      flashcardFront: 'What decision did the Council of Jerusalem (Acts 15) make regarding Gentile converts?',
      flashcardBack:
        'Gentiles did NOT have to be circumcised to be saved, but were asked to abstain from food offered to idols, blood, strangled meat, and sexual immorality (presided over by James).',
      memoryHook: 'Salvation is by grace through faith (not Mosaic circumcision).',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-com-fc-1',
      subjectId: 'subj-commerce',
      type: 'flashcard',
      topic: 'Capital & Turnover Calculations',
      title: 'Working Capital & Rate of Turnover',
      summary: 'Commercial arithmetic tested in UTME Commerce.',
      flashcardFront: 'Write the formulas for Working Capital and Rate of Stock Turnover.',
      flashcardBack:
        'Working Capital = Current Assets - Current Liabilities.\nRate of Stock Turnover = Cost of Goods Sold ÷ Average Stock (where Average Stock = [Opening + Closing] / 2).',
      memoryHook: 'Working Capital = Liquid Assets minus Short-term Debts.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-acc-fc-1',
      subjectId: 'subj-accounting',
      type: 'flashcard',
      topic: 'Errors & Suspense Account',
      title: 'Errors Affecting vs Not Affecting Trial Balance',
      summary: 'Spot which accounting errors require a Suspense Account.',
      flashcardFront: 'Which 6 errors do NOT affect Trial Balance agreement?',
      flashcardBack:
        'Error of Omission, Commission, Principle, Original Entry, Complete Reversal of Entries, and Compensating Errors.',
      memoryHook: 'COP-COR (Commission, Omission, Principle, Compensating, Original entry, Reversal).',
      difficulty: 'tricky',
      createdAt: now,
    },
  ];

  return [
    ...getExpandedStickyNotes(now),
    ...legacyFlashcards,
    ...getExpandedFlashcards(now),
  ];
}

export function getDefaultUtmeAnnouncements(now = new Date().toISOString()): Announcement[] {
  return [
    {
      id: 'ann-1',
      title: 'Welcome to LiftOff Academy UTME Prep',
      body: 'Complete your 4-subject JAMB registration, maintain at least 3 hours of daily reading, and join our 8 PM Monday–Saturday cooperative tutorial sessions.',
      authorName: 'Administrator',
      category: 'academy',
      isPinned: false,
      isImportant: true,
      sourceLabel: 'LiftOff Academy',
      effectiveDate: null,
      createdAt: now,
    },
    {
      id: 'ann-utme-pin-1',
      title: '2027 UTME Core Preparation Guidelines & IBASS Alignment',
      body: 'All LiftOff Academy lessons, practice banks, and Saturday Mock Examinations follow the official JAMB IBASS syllabus blueprint: 60 Use of English questions (including Wounds to Wings novel comprehension) and 40 questions each across your 3 chosen subjects, scored over 400 with zero negative marking.',
      authorName: 'Academic Board',
      category: 'jamb_news',
      isPinned: true,
      isImportant: true,
      sourceLabel: 'JAMB IBASS Syllabus Standard',
      effectiveDate: null,
      createdAt: now,
    },
    {
      id: 'ann-utme-2',
      title: 'Weekly Saturday UTME Mock Window (8:00 AM – 6:00 PM WAT)',
      body: 'Each Saturday, the 120-minute full CBT Mock Examination opens at 8:00 AM WAT and closes at 6:00 PM WAT, followed immediately by verified answer breakdowns and the cohort leaderboard.',
      authorName: 'Examinations Unit',
      category: 'exam_update',
      isPinned: false,
      isImportant: true,
      sourceLabel: 'LiftOff Exam Schedule',
      effectiveDate: null,
      createdAt: now,
    },
    {
      id: 'ann-utme-3',
      title: 'Compulsory Reading Text Alert: Wounds to Wings (2027 Use of English)',
      body: 'Candidates are expected to study all chapters, themes, character motivations, and comprehension questions for Wounds to Wings inside the Prescribed Novel tab alongside weekly Use of English drills.',
      authorName: 'English Department',
      category: 'deadline',
      isPinned: false,
      isImportant: true,
      sourceLabel: 'Use of English Notice',
      effectiveDate: null,
      createdAt: now,
    },
  ];
}

export const BRAINSTORMING_TEMPLATES: Array<{
  subjectId: string;
  subjectName: string;
  title: string;
  prompt: string;
  guidancePoints: string[];
}> = [
  {
    subjectId: 'subj-english',
    subjectName: 'Use of English',
    title: 'Tricky Concord & Emphatic Stress Challenge',
    prompt:
      'Share ONE sentence where "neither...nor", "as well as", or "the number of" can trick UTME candidates, explain the right verb choice, and challenge a classmate with a quick sentence to correct!',
    guidancePoints: [
      'State the rule clearly in 1 sentence before giving your example.',
      'Explain why the distractor verb looks tempting in CBT options.',
      'Reply to at least one classmate’s challenge sentence.',
    ],
  },
  {
    subjectId: 'subj-math',
    subjectName: 'Mathematics',
    title: 'Fast Mental Tricks Without a Scientific Calculator',
    prompt:
      'In JAMB CBT you only have a basic on-screen calculator. Share your fastest mental shortcut for solving surds, special trig angles (30°, 45°, 60°), or quadratic root expressions (α² + β²).',
    guidancePoints: [
      'Show each algebraic step clearly so beginners can follow.',
      'Highlight the most common sign error students make.',
    ],
  },
  {
    subjectId: 'subj-physics',
    subjectName: 'Physics',
    title: 'Projectile Motion & Unit Conversion Pitfalls',
    prompt:
      'Discuss why students lose marks on Projectile Motion or Gas Law questions even when they know the formula. Post one solved problem with full unit checks (m/s, Kelvin, radians vs degrees).',
    guidancePoints: [
      'Identify what becomes zero at maximum height and what stays constant.',
      'Show every substitution before writing the final unit.',
    ],
  },
  {
    subjectId: 'subj-chemistry',
    subjectName: 'Chemistry',
    title: 'Stoichiometry, Titration & Organic Qualitative Tests',
    prompt:
      'How do you remember the exact colour changes and reagents for alkenes, alkanoic acids, and reducing sugars? Share your memory hook and solve a quick mole/molarity question for the class.',
    guidancePoints: [
      'Include the balanced mole ratio (na / nb) in titration examples.',
      'Remember 1 dm³ = 1000 cm³ conversion.',
    ],
  },
  {
    subjectId: 'subj-biology',
    subjectName: 'Biology',
    title: 'Genetics Crosses & Nitrogen Cycle Mastery',
    prompt:
      'Compare X-linked inheritance (haemophilia/colour blindness) with Mendelian dihybrid ratios, OR explain how Nitrosomonas, Nitrobacter, and Rhizobium differ in one clear note.',
    guidancePoints: [
      'Use Punnett square notation where helpful.',
      'Contrast diploid (2n) vs haploid (n) stages clearly.',
    ],
  },
  {
    subjectId: 'subj-government',
    subjectName: 'Government',
    title: '1922–1999 Nigerian Constitutional Milestones Debate',
    prompt:
      'Which pre-independence or post-independence constitution changed Nigeria’s federal structure the most — Richards (1946), Lyttleton (1954), or 1963 Republican? Defend your answer with 3 concrete facts.',
    guidancePoints: [
      'Link each constitution to its Governor-General / Prime Minister era.',
      'Clarify dates and key features accurately.',
    ],
  },
];

export interface PreviousStudySubjectSlot {
  subjectId: string;
  subjectName: string;
  nightTaughtLabel: string;
}

/**
 * Matches the Mon–Sat 8:00 PM cooperative tutorial timetable so the 8:00 AM
 * Brainstorming 50-MCQ challenge tests the exact subject taught the night before.
 *  - Mon (1) -> Sat night: Use of English
 *  - Tue (2) -> Mon night: Physics
 *  - Wed (3) -> Tue night: Chemistry
 *  - Thu (4) -> Wed night: Biology
 *  - Fri (5) -> Thu night: Mathematics
 *  - Sat (6) -> Fri night: Government
 */
export const PREVIOUS_NIGHT_SUBJECT_BY_DAY: Record<number, PreviousStudySubjectSlot> = {
  1: { subjectId: 'subj-english', subjectName: 'Use of English', nightTaughtLabel: 'Saturday Night Tutorial' },
  2: { subjectId: 'subj-physics', subjectName: 'Physics', nightTaughtLabel: 'Monday Night Tutorial' },
  3: { subjectId: 'subj-chemistry', subjectName: 'Chemistry', nightTaughtLabel: 'Tuesday Night Tutorial' },
  4: { subjectId: 'subj-biology', subjectName: 'Biology', nightTaughtLabel: 'Wednesday Night Tutorial' },
  5: { subjectId: 'subj-math', subjectName: 'Mathematics', nightTaughtLabel: 'Thursday Night Tutorial' },
  6: { subjectId: 'subj-government', subjectName: 'Government', nightTaughtLabel: 'Friday Night Tutorial' },
};

export function getPreviousStudySubjectSlot(dayOfWeekIndex: number): PreviousStudySubjectSlot {
  return (
    PREVIOUS_NIGHT_SUBJECT_BY_DAY[dayOfWeekIndex] ??
    PREVIOUS_NIGHT_SUBJECT_BY_DAY[1]
  );
}

export function createBrainstormingSessionForDate(
  dateKey: string,
  dayIndexNum: number,
  now = new Date().toISOString(),
): BrainstormingSession {
  const tpl = BRAINSTORMING_TEMPLATES[Math.abs(dayIndexNum) % BRAINSTORMING_TEMPLATES.length];
  return {
    id: `brainstorm-${dateKey}`,
    dateKey,
    subjectId: tpl.subjectId,
    subjectName: tpl.subjectName,
    title: tpl.title,
    prompt: tpl.prompt,
    guidancePoints: tpl.guidancePoints,
    mode: 'discussion',
    status: 'live',
    responses: [],
    createdAt: now,
  };
}
