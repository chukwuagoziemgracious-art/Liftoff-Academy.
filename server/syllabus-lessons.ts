import type { LessonConceptCheck } from '../src/types/app.ts';
import type {
  StoredLesson,
  StoredMockQuestion,
  StoredQuiz,
  StoredQuizQuestion,
  StoredSyllabusTopic,
} from './seed.ts';
import { getMathPlaybook } from './math-playbooks.ts';
import {
  buildSubjectBackMatterLesson,
  buildSubjectFrontMatterLesson,
  cleanPlainQuestionText,
  getAuthoredLesson,
  getFlagshipLesson,
  sanitizeConceptCheck,
  sanitizeLessonContentForReader,
} from './lessons/index.ts';

// 1. Starter inline concept checks for the 10 foundational lessons (les-eng-1..2 .. les-bio-1..2)
export const STARTER_CONCEPT_CHECKS: Record<string, LessonConceptCheck[]> = {
  'les-eng-1': [
    {
      id: 'cc-eng-1a',
      questionText: 'The bursar, together with the senior clerks, ____ attending the budget briefing.',
      options: ['are', 'were', 'is', 'have been'],
      correctIndex: 2,
      explanation: 'Parenthetical additions introduced by "together with" or "as well as" do not pluralize a singular head noun ("The bursar"), so the singular verb "is" is required.',
      reexplanation: 'Temporarily cross out ", together with the senior clerks," and read what remains: "The bursar ___ attending." Only "is" fits "The bursar".',
    },
    {
      id: 'cc-eng-1b',
      questionText: 'Neither the coach nor the reserved players ____ willing to concede defeat.',
      options: ['was', 'is', 'were', 'has been'],
      correctIndex: 2,
      explanation: 'Under proximity concord with "neither...nor", the verb agrees with the closer noun phrase ("the reserved players"), which is plural ("were").',
      reexplanation: 'Look only at the subject directly beside the blank after "nor": "reserved players" is plural, so pick the plural verb.',
    },
  ],
  'les-eng-2': [
    {
      id: 'cc-eng-2a',
      questionText: 'A writer states: "Though touted as an immediate cure-all, the policy produced only modest gains." The tone toward the initial hype is:',
      options: ['Euphoric', 'Measured and skeptical', 'Indifferent', 'Violently hostile'],
      correctIndex: 1,
      explanation: 'Contrasting "touted as an immediate cure-all" with "only modest gains" signals cautious skepticism toward exaggerated claims.',
      reexplanation: 'Notice "Though... only modest": the author acknowledges limited results while doubting the grand promises.',
    },
    {
      id: 'cc-eng-2b',
      questionText: 'When verifying a synonym replacement in a UTME passage, what must match besides dictionary meaning?',
      options: [
        'Spelling length and syllable count',
        'Word class (part of speech) and contextual register',
        'Alphabetical closeness',
        'Presence of a prefix',
      ],
      correctIndex: 1,
      explanation: 'JAMB often inserts a word with a similar root meaning in the wrong grammatical category (e.g., noun instead of verb) or wrong formal/informal register.',
      reexplanation: 'Always plug your chosen option directly back into the blank inside the passage and check if the grammar still flows naturally.',
    },
  ],
  'les-math-1': [
    {
      id: 'cc-math-1a',
      questionText: 'Evaluate 16^(-3/4).',
      options: ['1/8', '8', '-1/8', '1/4'],
      correctIndex: 0,
      explanation: 'Take the 4th root first: 16^(1/4) = 2 (since 2^4 = 16). Raise to -3: 2^(-3) = 1/2^3 = 1/8.',
      reexplanation: 'Break fractional negative powers into 3 small steps: (1) denominator 4 = 4th root -> 2; (2) numerator 3 = cube -> 8; (3) negative sign = reciprocal -> 1/8.',
    },
    {
      id: 'cc-math-1b',
      questionText: 'Rationalize and simplify 6 / (√7 - √5).',
      options: ['3(√7 - √5)', '3(√7 + √5)', '6(√7 + √5)', '√7 + √5'],
      correctIndex: 1,
      explanation: 'Multiply numerator and denominator by the conjugate (√7 + √5): 6(√7 + √5) / (7 - 5) = 6(√7 + √5)/2 = 3(√7 + √5).',
      reexplanation: 'Use difference of squares: (√a - √b)(√a + √b) = a - b. Here 7 - 5 = 2, and 6 ÷ 2 = 3.',
    },
  ],
  'les-math-2': [
    {
      id: 'cc-math-2a',
      questionText: 'Find the x-coordinate of the stationary point of y = 2x^2 - 12x + 5.',
      options: ['x = -3', 'x = 3', 'x = 6', 'x = -6'],
      correctIndex: 1,
      explanation: 'Set dy/dx = 4x - 12 = 0, which gives 4x = 12 and x = 3. Since d²y/dx² = 4 > 0, it is a minimum.',
      reexplanation: 'Multiply each power by its coefficient and lower the power by 1: 2x^2 becomes 4x, -12x becomes -12, constant vanishes. Solve 4x - 12 = 0.',
    },
    {
      id: 'cc-math-2b',
      questionText: 'A particle moves so that s = t^3 - 3t^2 + 4t (metres). What is its acceleration at t = 2 s?',
      options: ['4 m/s²', '6 m/s²', '8 m/s²', '12 m/s²'],
      correctIndex: 1,
      explanation: 'Velocity v = ds/dt = 3t^2 - 6t + 4. Acceleration a = dv/dt = 6t - 6. At t = 2, a = 6(2) - 6 = 6 m/s².',
      reexplanation: 'Differentiate displacement ONCE to get velocity, and a SECOND time to get acceleration, then substitute t = 2.',
    },
  ],
  'les-phy-1': [
    {
      id: 'cc-phy-1a',
      questionText: 'A stone is projected at 40 m/s at 30° to the horizontal (g = 10 m/s²). Find its time of flight.',
      options: ['2 s', '4 s', '4√3 s', '8 s'],
      correctIndex: 1,
      explanation: 'T = (2u sin θ)/g = (2 × 40 × sin 30°)/10 = (80 × 0.5)/10 = 40/10 = 4 s.',
      reexplanation: 'Find vertical speed first: u_y = 40 sin 30° = 40 × 1/2 = 20 m/s. Going up at g = 10 takes 2 s, coming back down takes 2 s -> 4 s total.',
    },
    {
      id: 'cc-phy-1b',
      questionText: 'Which projection angle gives the same horizontal range as 25° for the same launch speed?',
      options: ['50°', '65°', '75°', '45°'],
      correctIndex: 1,
      explanation: 'Complementary angles (θ and 90° - θ) produce identical horizontal range on level ground: 90° - 25° = 65°.',
      reexplanation: 'Because sin(2θ) = sin(180° - 2θ), any two angles summing to 90° yield equal horizontal range.',
    },
  ],
  'les-phy-2': [
    {
      id: 'cc-phy-2a',
      questionText: 'A cell of EMF 3.0 V and internal resistance 1 Ω drives a 5 Ω external resistor. What is the terminal potential difference?',
      options: ['0.5 V', '2.5 V', '3.0 V', '2.0 V'],
      correctIndex: 1,
      explanation: 'Current I = E / (R + r) = 3.0 / (5 + 1) = 0.5 A. Terminal p.d. V = IR = 0.5 × 5 = 2.5 V (or E - Ir = 3.0 - 0.5 = 2.5 V).',
      reexplanation: 'Total resistance is R + r = 6 Ω. Share the 3.0 V proportionally: the 5 Ω load gets (5/6) × 3.0 = 2.5 V.',
    },
    {
      id: 'cc-phy-2b',
      questionText: 'Two resistors of 12 Ω and 4 Ω are connected in parallel. What is their combined resistance?',
      options: ['16 Ω', '8 Ω', '3 Ω', '6 Ω'],
      correctIndex: 2,
      explanation: 'R = (12 × 4) / (12 + 4) = 48 / 16 = 3 Ω. Always smaller than the smallest branch (4 Ω).',
      reexplanation: 'Use the fast two-resistor product-over-sum rule: (R1 × R2)/(R1 + R2) = 48/16 = 3 Ω.',
    },
  ],
  'les-chem-1': [
    {
      id: 'cc-chem-1a',
      questionText: 'What mass of NaOH (Na=23, O=16, H=1) is needed to make 0.5 mol?',
      options: ['10 g', '20 g', '40 g', '80 g'],
      correctIndex: 1,
      explanation: 'Molar mass of NaOH = 23 + 16 + 1 = 40 g/mol. Mass = n × M = 0.5 × 40 = 20 g.',
      reexplanation: 'Add atomic masses (23 + 16 + 1 = 40 g for 1 mole), then halve it for 0.5 mole -> 20 g.',
    },
    {
      id: 'cc-chem-1b',
      questionText: 'A gas occupies 400 cm³ at 27°C. If pressure stays constant, what volume does it occupy at 327°C?',
      options: ['200 cm³', '484 cm³', '800 cm³', '1200 cm³'],
      correctIndex: 2,
      explanation: 'Convert °C to Kelvin first! T1 = 27 + 273 = 300 K; T2 = 327 + 273 = 600 K. By Charles’s Law, V2 = 400 × (600/300) = 800 cm³.',
      reexplanation: 'Never divide by °C! Add 273 to both temperatures: 300 K doubles to 600 K, so volume doubles from 400 to 800 cm³.',
    },
  ],
  'les-chem-2': [
    {
      id: 'cc-chem-2a',
      questionText: 'What is the pOH of a 0.01 M solution of HCl at 25°C?',
      options: ['2', '7', '12', '14'],
      correctIndex: 2,
      explanation: '[H+] = 10^-2 M gives pH = 2. Since pH + pOH = 14, pOH = 14 - 2 = 12.',
      reexplanation: 'Read carefully: the question asks for pOH, not pH! Find pH = 2 first, then subtract from 14.',
    },
    {
      id: 'cc-chem-2b',
      questionText: 'An aqueous solution of sodium ethanoate (CH3COONa) turns red litmus paper blue because:',
      options: [
        'It is formed from a strong acid and weak base',
        'Ethanoate ions hydrolyze water to release excess OH- ions',
        'Sodium metal reacts violently with litmus dye',
        'It acts as a strong oxidizing agent',
      ],
      correctIndex: 1,
      explanation: 'CH3COONa comes from a weak acid (CH3COOH) and strong base (NaOH); the conjugate base CH3COO- accepts H+ from water leaving OH- in excess (pH > 7).',
      reexplanation: 'Match the "strong parent" wins rule: strong base (NaOH) + weak acid (ethanoic) produces an alkaline (basic) salt solution.',
    },
  ],
  'les-bio-1': [
    {
      id: 'cc-bio-1a',
      questionText: 'Which organelle contains hydrolytic enzymes that digest worn-out cellular structures?',
      options: ['Ribosome', 'Lysosome', 'Chloroplast', 'Centriole'],
      correctIndex: 1,
      explanation: 'Lysosomes are membrane-bound sacs rich in digestive enzymes responsible for intracellular digestion and autolysis.',
      reexplanation: 'Remember "lys-" means split/break down (as in hydrolysis). Ribosomes make proteins; lysosomes break down waste.',
    },
    {
      id: 'cc-bio-1b',
      questionText: 'When a plant cell is immersed in a hypertonic sugar solution, it undergoes:',
      options: ['Turgidity', 'Haemolysis', 'Plasmolysis', 'Crenation'],
      correctIndex: 2,
      explanation: 'Water leaves the central vacuole by exosmosis, causing the protoplasm and plasma membrane to shrink away from the cellulose cell wall (plasmolysis).',
      reexplanation: 'Note the cell type: plant cells undergo plasmolysis (wall stays rigid while membrane pulls back), whereas animal red blood cells crenate.',
    },
  ],
  'les-bio-2': [
    {
      id: 'cc-bio-2a',
      questionText: 'If a carrier mother (X^H X^h) marries a normal father (X^H Y), what percentage of their SONS are expected to have haemophilia?',
      options: ['0%', '25%', '50%', '100%'],
      correctIndex: 2,
      explanation: 'Sons inherit Y from father and either X^H or X^h (50% chance each) from mother. Thus half (50%) of the sons are haemophilic (X^h Y).',
      reexplanation: 'Watch the wording: "of their SONS" (not all children!). There are 2 possible male outcomes (X^H Y normal, X^h Y haemophilic), so 1 out of 2 = 50%.',
    },
    {
      id: 'cc-bio-2b',
      questionText: 'Which cross represents a Mendelian test cross used to determine whether a tall plant is TT or Tt?',
      options: ['TT × TT', 'Tt × Tt', 'Tall plant × tt (homozygous recessive)', 'Tall plant × TT'],
      correctIndex: 2,
      explanation: 'Crossing an organism of dominant phenotype with a homozygous recessive (tt) reveals whether it is heterozygous (yielding 1:1) or homozygous (yielding all tall).',
      reexplanation: 'A test cross ALWAYS uses the homozygous recessive parent (tt) because it contributes only recessive alleles and never masks the unknown parent.',
    },
  ],
};

// 2. Handcrafted lesson -> syllabus topic matching hints so every curated lesson links to its exact IBASS topic
const HANDCRAFTED_TOPIC_HINTS: Record<string, string[]> = {
  'les-eng-1': ['lexis and structure', 'concord'],
  'les-eng-2': ['comprehension'],
  'les-eng-3': ['oral forms'],
  'les-eng-4': ['lexis and structure', 'comprehension'],
  'les-math-1': ['indices, logarithms and surds'],
  'les-math-2': ['differentiation'],
  'les-math-3': ['trigonometry', 'indices'],
  'les-math-4': ['matrices and determinants', 'binary operations'],
  'les-math-5': ['application of differentiation', 'integration'],
  'les-math-6': ['coordinate geometry', 'permutation', 'probability'],
  'les-phy-1': ['motion', 'projectile'],
  'les-phy-2': ['current electricity', 'electric cells'],
  'les-phy-3': ['equilibrium', 'projectile', 'simple harmonic'],
  'les-phy-4': ['reflection', 'capacitors', 'alternating current', 'modern'],
  'les-chem-1': ['kinetic theory of matter and gas laws', 'chemical combination'],
  'les-chem-2': ['acids, bases and salts'],
  'les-chem-3': ['electrolysis', 'energy changes', 'chemical equilibrium', 'organic'],
  'les-chem-4': ['acids, bases and salts', 'kinetic theory'],
  'les-bio-1': ['living organisms', 'cell'],
  'les-bio-2': ['heredity and variations', 'genetics'],
  'les-bio-3': ['heredity', 'homeostasis', 'nervous', 'ecology'],
  'les-bio-4': ['photosynthesis', 'respiration', 'evolution'],
  'les-gov-1': ['constitutional development', 'pre-colonial'],
  'les-gov-2': ['ecowas', 'african union', 'foreign policy'],
  'les-eco-1': ['elasticity', 'national income', 'production'],
  'les-eco-2': ['money and banking', 'inflation', 'international trade'],
  'les-lit-1': ['poetic devices', 'general literary terms'],
  'les-lit-2': ['drama', 'prose', 'poetry'],
  'les-geo-1': ['scale, distance', 'local and world standard time'],
  'les-geo-2': ['climate', 'vegetation'],
  'les-agr-1': ['soil', 'crop', 'animal'],
  'les-agr-2': ['agricultural economics', 'marketing', 'pests'],
  'les-crs-1': ['sovereignty of god', 'synoptic'],
  'les-crs-2': ['acts of the apostles', 'missionary', 'epistles'],
  'les-com-1': ['foreign trade', 'insurance'],
  'les-com-2': ['stock exchange', 'business units', 'consumer'],
  'les-acc-1': ['errors', 'control account', 'ratios'],
  'les-acc-2': ['partnership', 'non-profit'],
};

function findBestTopicForLesson(
  lesson: StoredLesson,
  topics: StoredSyllabusTopic[],
): StoredSyllabusTopic | undefined {
  const subjTopics = topics.filter(
    (t) => t.subjectId === lesson.subjectId && t.verificationStatus !== 'rejected',
  );
  if (subjTopics.length === 0) return undefined;

  if (lesson.syllabusTopicId) {
    const exact = subjTopics.find((t) => t.id === lesson.syllabusTopicId);
    if (exact) return exact;
  }

  const hints = HANDCRAFTED_TOPIC_HINTS[lesson.id] ?? [lesson.topic.toLowerCase(), lesson.title.toLowerCase()];
  for (const hint of hints) {
    const match = subjTopics.find(
      (t) =>
        t.title.toLowerCase().includes(hint) ||
        t.section.toLowerCase().includes(hint) ||
        t.subtopics.some((st) => st.toLowerCase().includes(hint)),
    );
    if (match) return match;
  }
  return subjTopics[0];
}

function enrichCheckWithReexplanation(check: LessonConceptCheck, topicTitle: string): LessonConceptCheck {
  if (check.reexplanation && check.reexplanation.trim().length > 10) return check;
  const correctOpt = check.options[check.correctIndex] ?? '';
  return {
    ...check,
    reexplanation: `Re-read the key rule for ${topicTitle}: test each option against the core definition or formula—notice why "${correctOpt}" satisfies every condition while the distractors violate a boundary rule or unit.`,
  };
}

function getSubjectPedagogyGuidance(subjectId: string, topicTitle: string): string {
  switch (subjectId) {
    case 'subj-math':
      return (
        '**Problem-Solving Strategy (SS3 & UTME Standard):**\n' +
        '• Factorize expressions before substituting numbers so multiplications cancel cleanly.\n' +
        '• Keep trigonometric answers in exact surd form (sin 30° = 1/2, cos 30° = √3/2, sin 45° = √2/2, tan 60° = √3).\n' +
        '• Check edge cases, domain restrictions (division by zero, log argument > 0), and sign flips when solving inequalities.'
      );
    case 'subj-physics':
      return (
        '**Physics Strategy & Dimension Discipline:**\n' +
        '• Convert every unit to SI (metres, kilograms, seconds, amperes, Kelvin) before applying formulas.\n' +
        '• Use g = 10 m/s² unless stated otherwise, and apply 3-4-5 / 5-12-13 triangles for vector components.\n' +
        '• Verify vector directions and sign conventions (real-is-positive optics, EMF minus Ir).'
      );
    case 'subj-chemistry':
      return (
        '**SS3 Quantitative & Mechanistic Strategy:**\n' +
        '• Write and balance the chemical equation FIRST—never compute mole ratios from an unbalanced equation.\n' +
        '• Convert all gas-law temperatures to Kelvin (K = °C + 273) and verify STP molar volume (22.4 dm³/mol).\n' +
        '• Watch IUPAC numbering priority, oxidation states, and Le Chatelier phase shifts.'
      );
    case 'subj-english':
      return (
        '**UTME English Mastery Strategy:**\n' +
        '• Read the grammatical stem first before glancing at options to spot concord, tense, or correlative triggers.\n' +
        '• In comprehension and register, match both word class (noun/verb/adjective) and tone intensity.\n' +
        '• In Oral Forms, apply penultimate/antepenultimate suffix stress rules and exact phonetic contrasts.'
      );
    case 'subj-biology':
      return (
        '**SS3 Biological Systems & Genetics Strategy:**\n' +
        '• Trace structure-to-function links (organelle adaptations, nephron reabsorption, xylem vs phloem transport).\n' +
        '• For genetics problems, construct a Punnett square cleanly and check whether ratios apply to all offspring or one sex.\n' +
        '• Distinguish ecological biotic/abiotic factors and evolutionary evidence types carefully.'
      );
    case 'subj-economics':
      return (
        '**Quantitative & Policy Analysis Strategy:**\n' +
        '• Distinguish movements along a curve (price change) from shifts of the curve (non-price determinants).\n' +
        '• Apply core formulas accurately: PED = %ΔQ / %ΔP, Multiplier k = 1/(1 − MPC) = 1/MPS, Real GDP vs Nominal GDP.\n' +
        '• Link Central Bank monetary tools (OMO, bank rate, CRR) cleanly to inflation vs recession control.'
      );
    case 'subj-accounting':
      return (
        '**UTME Financial Accounting Discipline:**\n' +
        '• Apply double-entry logic consistently: Assets & Expenses increase with Debit; Liabilities, Capital & Income increase with Credit.\n' +
        '• Separate capital expenditure from revenue expenditure and accruals/prepayments before computing profit.\n' +
        '• Know which errors affect the Trial Balance (Suspense Account) vs errors that leave totals equal.'
      );
    default:
      return (
        `**UTME Examination Focus for ${topicTitle}:**\n` +
        '• Master key definitions, causes, statutory or historical milestones, and contrasting concepts.\n' +
        '• Compare closely worded options by spotting qualifiers ("always", "except", "primary", "solely").\n' +
        '• Connect each subtopic directly to how scenario and application questions are framed.'
      );
  }
}

const TARGET_CONCEPT_CHECKS = 20;
const CALCULATION_SUBJECT_IDS = new Set([
  'subj-math',
  'subj-physics',
  'subj-chemistry',
  'subj-economics',
  'subj-accounting',
]);
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isCalculationQuestion(q: StoredMockQuestion): boolean {
  const txt = `${q.questionText} ${q.options.join(' ')}`;
  return (
    /\d/.test(txt) ||
    /[=×÷√∫∑%]/.test(txt) ||
    /\b(calculate|find|evaluate|solve|determine|ratio|rate|percentage|mean|median|variance|gradient|velocity|acceleration|voltage|current|resistance|moles|mass|volume|profit|depreciation|elasticity|multiplier)\b/i.test(
      q.questionText,
    )
  );
}

function cleanCalculatorLanguage(text: string): string {
  return text
    .replace(/\bwithout a scientific calculator\b/gi, 'step-by-step')
    .replace(/\bwithout a calculator\b/gi, 'using exact algebraic steps')
    .replace(/\bno-calculator\b/gi, 'step-by-step')
    .replace(/\bno calculator\b/gi, 'step-by-step')
    .replace(/\bJAMB prohibits physical scientific calculators[^.\n]*[.\n]*/gi, '')
    .replace(/\bUTME Mathematics forbids scientific calculators[^.\n]*[.\n]*/gi, '')
    .trim();
}

function selectPrioritizedPool(
  topic: StoredSyllabusTopic | undefined,
  subjectId: string,
  topicPool: StoredMockQuestion[],
  subjectPool: StoredMockQuestion[],
  excludePrompts?: Set<string>,
): StoredMockQuestion[] {
  const isCalcSubject = CALCULATION_SUBJECT_IDS.has(subjectId);
  const rank = (list: StoredMockQuestion[]): StoredMockQuestion[] => {
    if (!isCalcSubject) return [...list];
    const calcFirst = list.filter(isCalculationQuestion);
    const nonCalc = list.filter((q) => !isCalculationQuestion(q));
    // Prefer hard/medium calculation problems first
    const hardFirst = (arr: StoredMockQuestion[]) => [
      ...arr.filter((q) => q.difficulty === 'hard'),
      ...arr.filter((q) => q.difficulty === 'medium'),
      ...arr.filter((q) => q.difficulty === 'easy'),
    ];
    return [...hardFirst(calcFirst), ...hardFirst(nonCalc)];
  };

  const rankedTopic = rank(topicPool);
  const rankedSubjectAll = rank(subjectPool);
  // Deterministic rotation per topic so different topics don't reuse the exact same top slice of subject questions
  const offset =
    rankedSubjectAll.length > 0
      ? ((topic?.sortOrder ?? 1) * 7) % rankedSubjectAll.length
      : 0;
  const rotatedSubject = [
    ...rankedSubjectAll.slice(offset),
    ...rankedSubjectAll.slice(0, offset),
  ];

  const merged = [...rankedTopic, ...rotatedSubject];
  if (!excludePrompts || excludePrompts.size === 0) return merged;

  const nonWorked = merged.filter(
    (q) => !excludePrompts.has(q.questionText.trim().toLowerCase()),
  );
  const workedBackup = merged.filter((q) =>
    excludePrompts.has(q.questionText.trim().toLowerCase()),
  );
  return [...nonWorked, ...workedBackup];
}

function buildFallbackConceptChecks(
  topic: StoredSyllabusTopic,
  _subjectName: string,
  subjectPool: StoredMockQuestion[],
  topicPool: StoredMockQuestion[],
  excludePrompts?: Set<string>,
): LessonConceptCheck[] {
  const checks: LessonConceptCheck[] = [];
  const usedPromptSet = new Set<string>();

  const candidates = selectPrioritizedPool(
    topic,
    topic.subjectId,
    topicPool,
    subjectPool,
    excludePrompts,
  );

  for (const q of candidates) {
    if (checks.length >= TARGET_CONCEPT_CHECKS) break;
    const norm = q.questionText.trim().toLowerCase();
    if (usedPromptSet.has(norm)) continue;
    usedPromptSet.add(norm);
    checks.push(
      enrichCheckWithReexplanation(
        {
          id: `cc-auto-${topic.id}-${checks.length + 1}`,
          questionText: cleanCalculatorLanguage(q.questionText),
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: cleanCalculatorLanguage(q.explanation),
        },
        topic.title,
      ),
    );
  }

  while (checks.length < TARGET_CONCEPT_CHECKS && topic.subtopics && topic.subtopics.length > 0) {
    const st = topic.subtopics[checks.length % topic.subtopics.length];
    checks.push({
      id: `cc-auto-${topic.id}-${checks.length + 1}`,
      questionText: `In "${topic.title}" (${st}), which analytical approach guarantees accurate results under UTME examination conditions?`,
      options: [
        `Applying the verified rules and boundary checks governing ${st.toLowerCase()}`,
        'Ignoring units and substituting unverified assumptions',
        'Skipping intermediate steps and estimating arbitrarily',
        'Reversing standard definitions without justification',
      ],
      correctIndex: 0,
      explanation: `Consistent verification of formulas, definitions, and boundary rules for ${st} prevents common objective-test errors.`,
      reexplanation: `Compare each choice against the foundational rules of ${topic.title}.`,
    });
  }

  return checks.slice(0, TARGET_CONCEPT_CHECKS);
}

function formatStepBreakdown(explanation: string): string {
  const cleaned = cleanCalculatorLanguage(explanation).replace(/\s+/g, ' ').trim();
  const segments = cleaned
    .split(/(?:\s*=>\s*|\s*⇒\s*|(?<=[.;])\s+|\s*;\s*|\s*,\s+(?:so|then|hence|therefore|giving|which gives|and)\s+)/gi)
    .map((s) => s.trim().replace(/^[,.;:\s]+/, ''))
    .filter((s) => s.length > 2);
  if (segments.length <= 1) {
    return `1. ${cleaned}`;
  }
  return segments.map((seg, idx) => `${idx + 1}. ${seg}`).join('\n');
}

function getQuestionSignature(q: StoredMockQuestion): string {
  // Group structurally identical parameterized questions (replacing numbers with #)
  const normalizedStem = q.questionText
    .toLowerCase()
    .replace(/\d+(?:\.\d+)?/g, '#')
    .replace(/\s+/g, ' ')
    .slice(0, 55);
  return `${q.topic}::${normalizedStem}`;
}

function selectWorkedExamples(
  subjectId: string,
  topicPool: StoredMockQuestion[],
  subjectPool: StoredMockQuestion[],
  count: number,
): StoredMockQuestion[] {
  const preferCalc = CALCULATION_SUBJECT_IDS.has(subjectId);
  const sortForExamples = (list: StoredMockQuestion[]) => {
    const withCalc = preferCalc ? list.filter(isCalculationQuestion) : list;
    const rest = preferCalc ? list.filter((q) => !isCalculationQuestion(q)) : [];
    const orderDiff = (arr: StoredMockQuestion[]) => [
      ...arr.filter((q) => q.difficulty === 'hard'),
      ...arr.filter((q) => q.difficulty === 'medium'),
      ...arr.filter((q) => q.difficulty === 'easy'),
    ];
    return [...orderDiff(withCalc), ...orderDiff(rest)];
  };

  const ordered = [
    ...sortForExamples(topicPool),
    ...sortForExamples(subjectPool),
  ];

  // Pass 1: pick one distinct structural signature / sub-topic at a time for maximum variety
  const seenPrompt = new Set<string>();
  const seenSignature = new Set<string>();
  const seenSubTopic = new Set<string>();
  const picked: StoredMockQuestion[] = [];

  for (const q of ordered) {
    const key = q.questionText.trim().toLowerCase();
    const sig = getQuestionSignature(q);
    if (seenPrompt.has(key) || seenSignature.has(sig) || seenSubTopic.has(q.topic)) continue;
    seenPrompt.add(key);
    seenSignature.add(sig);
    seenSubTopic.add(q.topic);
    picked.push(q);
    if (picked.length >= count) return picked;
  }

  // Pass 2: allow same q.topic if structural signature differs
  for (const q of ordered) {
    const key = q.questionText.trim().toLowerCase();
    const sig = getQuestionSignature(q);
    if (seenPrompt.has(key) || seenSignature.has(sig)) continue;
    seenPrompt.add(key);
    seenSignature.add(sig);
    picked.push(q);
    if (picked.length >= count) return picked;
  }

  // Pass 3: fill remaining if pool is tiny
  for (const q of ordered) {
    const key = q.questionText.trim().toLowerCase();
    if (seenPrompt.has(key)) continue;
    seenPrompt.add(key);
    picked.push(q);
    if (picked.length >= count) break;
  }

  return picked;
}

function formatWorkedExampleBlock(
  q: StoredMockQuestion,
  index: number,
  levelLabel: string,
): string {
  const cleanPrompt = cleanPlainQuestionText(cleanCalculatorLanguage(q.questionText));
  const answerText = cleanPlainQuestionText(q.options[q.correctIndex] ?? '');
  const steps = formatStepBreakdown(cleanPlainQuestionText(q.explanation));
  return (
    `**Worked Example ${index} — ${levelLabel}**\n` +
    `**Problem:** ${cleanPrompt}\n\n` +
    `**Step-by-Step Solution:**\n` +
    `${steps}\n\n` +
    `**Final Answer:** **${answerText}**`
  );
}

function cleanTopicHeading(rawTitle: string): string {
  return rawTitle.replace(/^[0-9]+[.:]\s*/, '').replace(/^[A-Z]:\s*/, '').trim();
}

function generateComprehensiveTextbookChapter(
  topicTitle: string,
  subjectName: string,
  subjectId: string,
  section: string,
  subtopics: string[],
  objectives: string[],
  topicPool: StoredMockQuestion[],
  subjectPool: StoredMockQuestion[],
  topicId?: string,
): { content: string; workedPrompts: Set<string>; authoredTitle?: string; authoredOutline?: string } {
  const cleanTitle = cleanTopicHeading(topicTitle);
  const cleanSubtopics = subtopics
    .map((s) => s.replace(/^[a-z0-9()]+[.)]\s*/i, '').replace(/;$/, '').trim())
    .filter(Boolean);
  const cleanObjectives = objectives.map((o) => o.trim()).filter(Boolean);

  const isMath = subjectId === 'subj-math' || subjectName.toLowerCase() === 'mathematics';
  const isCalcSubject = isMath || CALCULATION_SUBJECT_IDS.has(subjectId);

  if (isMath) {
    const playbook = getMathPlaybook(topicTitle);
    const worked = selectWorkedExamples(subjectId, topicPool, subjectPool, 7);
    const workedPrompts = new Set(worked.map((w) => w.questionText.trim().toLowerCase()));
    const difficultyLabels = [
      'Foundation Drill',
      'Core Method',
      'Intermediate Application',
      'Exam Standard',
      'Multi-Step Challenge',
      'Tough UTME Problem',
      'Advanced Mastery Problem',
    ];

    const exampleBlocks = worked
      .map((w, idx) =>
        formatWorkedExampleBlock(w, idx + 1, difficultyLabels[idx] ?? 'Worked Solution'),
      )
      .join('\n\n');

    const shortOutline =
      cleanSubtopics.length > 0
        ? cleanSubtopics.slice(0, 4).join(', ')
        : cleanTitle;

    const content =
      `# ${cleanTitle.toUpperCase()} — STEP-BY-STEP SOLVING GUIDE\n\n` +
      `**Outline:** ${shortOutline}\n\n` +
      `**1. Essential Formulas & Solving Rules**\n` +
      `${playbook.formulas.map((f) => `• ${f}`).join('\n')}\n\n` +
      `**2. Gradual Guide: How to Solve Questions Under ${cleanTitle}**\n` +
      `• **Stage 1 — Set Up (Foundation):** ${playbook.gradualSteps.foundation}\n` +
      `• **Stage 2 — Transform & Simplify (Intermediate):** ${playbook.gradualSteps.intermediate}\n` +
      `• **Stage 3 — Handle Tough Questions (UTME Level):** ${playbook.gradualSteps.advanced}\n\n` +
      `**3. Worked Examples & Step-by-Step Solutions**\n\n` +
      `${exampleBlocks}\n\n` +
      `**4. Common Mistakes to Watch Out For**\n` +
      `${playbook.commonTraps.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\n` +
      `**5. Concept Mastery Assessment (20 Questions)**\n` +
      `Solve all 20 calculation questions below step by step. You need at least **15 out of 20 (75%)** to master this topic and proceed to the next chapter.`;

    return { content, workedPrompts };
  }

  const authored = getAuthoredLesson(topicId);
  if (authored) {
    // Only pull supplemental worked examples that actually belong to THIS topic (never random unrelated topics).
    const onTopicWorked = selectWorkedExamples(subjectId, topicPool, [], isCalcSubject ? 3 : 2);
    const workedPrompts = new Set(onTopicWorked.map((w) => w.questionText.trim().toLowerCase()));
    const labels = isCalcSubject
      ? ['UTME Worked Practice 1', 'UTME Worked Practice 2', 'UTME Worked Practice 3']
      : ['UTME Concept Practice 1', 'UTME Concept Practice 2'];

    const parts: string[] = [
      `# ${authored.title.toUpperCase()}`,
      `**Outline:** ${authored.outline}`,
      authored.body.trim(),
    ];

    if (onTopicWorked.length > 0 && !authored.body.includes('Worked Example')) {
      const examplesBlock = onTopicWorked
        .map((w, idx) => formatWorkedExampleBlock(w, idx + 1, labels[idx] ?? 'Worked Example'))
        .join('\n\n');
      parts.push(`**Additional UTME Worked Practice**\n\n${examplesBlock}`);
    }

    if (authored.traps && authored.traps.length > 0) {
      const trapsBlock = authored.traps.map((t) => `• ${t}`).join('\n');
      parts.push(`**JAMB Exam Traps & Common Mistakes**\n${trapsBlock}`);
    }

    return {
      content: parts.join('\n\n'),
      workedPrompts,
      authoredTitle: authored.title,
      authoredOutline: authored.outline,
    };
  }

  // Fallback for any future custom syllabus topic without a dedicated authored entry yet
  const worked = selectWorkedExamples(subjectId, topicPool, subjectPool, isCalcSubject ? 4 : 3);
  const workedPrompts = new Set(worked.map((w) => w.questionText.trim().toLowerCase()));
  const shortOutline =
    cleanSubtopics.length > 0
      ? cleanSubtopics.slice(0, 5).join(', ')
      : cleanObjectives[0] || cleanTitle;
  const guidance = getSubjectPedagogyGuidance(subjectId, cleanTitle);

  const fallbackParts: string[] = [
    `# ${cleanTitle.toUpperCase()}`,
    `**Outline:** ${shortOutline}`,
    guidance,
  ];

  if (cleanObjectives.length > 0) {
    fallbackParts.push(`**Key Points**\n${cleanObjectives.map((o) => `• ${o}`).join('\n')}`);
  }

  if (worked.length > 0) {
    const examplesBlock = worked
      .map((w, idx) => formatWorkedExampleBlock(w, idx + 1, `Worked Example ${idx + 1}`))
      .join('\n\n');
    fallbackParts.push(`**Worked Examples & Step-by-Step Solutions**\n\n${examplesBlock}`);
  }

  return { content: fallbackParts.join('\n\n'), workedPrompts };
}

export function buildCompleteSyllabusLessons(
  topics: StoredSyllabusTopic[],
  existingLessons: StoredLesson[],
  mockQuestions: StoredMockQuestion[],
  now: string,
  subjectNameById?: Map<string, string>,
): StoredLesson[] {
  const validTopics = topics.filter((t) => t.verificationStatus !== 'rejected');
  const topicById = new Map(validTopics.map((t) => [t.id, t]));

  // Pre-index approved mock questions by subject and topic for worked examples & inline checks
  const approvedByTopic = new Map<string, StoredMockQuestion[]>();
  const approvedBySubject = new Map<string, StoredMockQuestion[]>();
  for (const q of mockQuestions) {
    if (!q.isApproved || q.verificationStatus === 'rejected') continue;
    if (!approvedBySubject.has(q.subjectId)) approvedBySubject.set(q.subjectId, []);
    approvedBySubject.get(q.subjectId)!.push(q);
    if (q.syllabusTopicId) {
      if (!approvedByTopic.has(q.syllabusTopicId)) approvedByTopic.set(q.syllabusTopicId, []);
      approvedByTopic.get(q.syllabusTopicId)!.push(q);
    }
  }

  // Strip any previously synthesized Front/Back Matter so it is rebuilt cleanly against final chapter numbering
  const coreExistingLessons = existingLessons.filter(
    (l) => !l.id.startsWith('les-front-') && !l.id.startsWith('les-back-'),
  );
  const topicOrderOccurrence = new Map<string, number>();

  // 1. Upgrade existing lessons: flagship 2,000+w textbook chapters, authored IBASS chapters, Math solving guides, & 20 checks
  const upgradedExisting: StoredLesson[] = coreExistingLessons.map((lesson) => {
    const matchedTopic = findBestTopicForLesson(lesson, validTopics);
    const topicTitle = matchedTopic?.title ?? lesson.topic;
    const subjName =
      subjectNameById?.get(lesson.subjectId) ??
      lesson.subjectId.replace('subj-', '').toUpperCase();
    const isCustomAdmin = UUID_PATTERN.test(lesson.id);

    const topicPool = matchedTopic ? approvedByTopic.get(matchedTopic.id) ?? [] : [];
    const subjectPool = approvedBySubject.get(lesson.subjectId) ?? [];
    const subtopics = matchedTopic?.subtopics ?? [lesson.topic];
    const objectives = matchedTopic?.objectives ?? [lesson.summary];

    const isAutoTopicLesson = lesson.id.startsWith('les-topic-');
    const resolvedTopicId =
      (isAutoTopicLesson ? lesson.id.slice('les-topic-'.length) : undefined) ??
      matchedTopic?.id ??
      lesson.syllabusTopicId ??
      undefined;
    const authoredEntry = isAutoTopicLesson ? getAuthoredLesson(resolvedTopicId) : undefined;
    const flagshipEntry = !isCustomAdmin ? getFlagshipLesson(lesson.id) : undefined;

    const hasOldTemplateBoilerplate =
      !lesson.content ||
      lesson.content.length < 250 ||
      lesson.content.includes('1. IBASS Topic Scope') ||
      lesson.content.includes('# MATHEMATICS MASTERCLASS:') ||
      lesson.content.includes('# CHAPTER STUDY:') ||
      lesson.content.includes('Under this critical subtopic, candidates must understand') ||
      lesson.content.includes('Identify the governing quantities, exact SI units or financial classifications') ||
      lesson.content.includes('Focus on the precise definition, distinguishing features, and functional significance of') ||
      lesson.content.includes('Examine how **') ||
      lesson.content.includes('Synthesize how **') ||
      lesson.content.includes('with contrasting categories in the syllabus');

    let upgradedContent = lesson.content;
    let upgradedTitle = lesson.title;
    let upgradedSummaryOverride: string | undefined;
    let workedPrompts = new Set<string>();

    if (flagshipEntry) {
      const flagshipParts: string[] = [
        `# ${flagshipEntry.title.toUpperCase()}`,
        `**Outline:** ${flagshipEntry.outline}`,
        flagshipEntry.body.trim(),
      ];
      if (flagshipEntry.traps && flagshipEntry.traps.length > 0) {
        flagshipParts.push(
          `**Exam Traps (Quick Focus)**\n${flagshipEntry.traps.map((t) => `• ${t}`).join('\n')}`,
        );
      }
      upgradedContent = flagshipParts.join('\n\n');
      upgradedTitle = flagshipEntry.title;
      upgradedSummaryOverride = flagshipEntry.outline;
    } else if (
      !isCustomAdmin &&
      (lesson.subjectId === 'subj-math' ||
        (isAutoTopicLesson && (Boolean(authoredEntry) || hasOldTemplateBoilerplate)) ||
        (!isAutoTopicLesson && hasOldTemplateBoilerplate))
    ) {
      const generated = generateComprehensiveTextbookChapter(
        topicTitle,
        subjName,
        lesson.subjectId,
        matchedTopic?.section ?? lesson.topic,
        subtopics,
        objectives,
        topicPool,
        subjectPool,
        isAutoTopicLesson ? resolvedTopicId : matchedTopic?.id,
      );
      upgradedContent = generated.content;
      workedPrompts = generated.workedPrompts;
      if (isAutoTopicLesson && generated.authoredTitle) {
        upgradedTitle = generated.authoredTitle;
      }
      if (isAutoTopicLesson && generated.authoredOutline) {
        upgradedSummaryOverride = generated.authoredOutline;
      }
    } else if (
      !isCustomAdmin &&
      !lesson.content.includes('Worked Examples & Step-by-Step Solutions') &&
      !lesson.content.includes('UTME Practice Breakdown')
    ) {
      // Non-flagship starter lesson: preserve concise notes and append topic-specific objectives & worked examples
      const worked = selectWorkedExamples(
        lesson.subjectId,
        topicPool,
        topicPool.length >= 2 ? [] : subjectPool,
        4,
      );
      workedPrompts = new Set(worked.map((w) => w.questionText.trim().toLowerCase()));
      const extraSections: string[] = [cleanCalculatorLanguage(lesson.content)];
      if (objectives.length > 0) {
        extraSections.push(
          `**Syllabus Mastery Objectives**\n${objectives.map((o) => `• ${o}`).join('\n')}`,
        );
      }
      if (worked.length > 0) {
        const extraExamples = worked
          .map((w, idx) => formatWorkedExampleBlock(w, idx + 1, 'UTME Practice Breakdown'))
          .join('\n\n');
        extraSections.push(`**Worked Examples & Step-by-Step Solutions**\n\n${extraExamples}`);
      }
      upgradedContent = extraSections.join('\n\n');
    } else {
      upgradedContent = cleanCalculatorLanguage(lesson.content);
    }

    const starterChecks = STARTER_CONCEPT_CHECKS[lesson.id];
    const baseChecks =
      Array.isArray(lesson.conceptChecks) && lesson.conceptChecks.length > 0
        ? lesson.conceptChecks
        : starterChecks ?? [];

    const enrichedChecks = baseChecks
      .map((c) =>
        enrichCheckWithReexplanation(
          {
            ...c,
            questionText: cleanCalculatorLanguage(c.questionText),
            explanation: cleanCalculatorLanguage(c.explanation),
          },
          topicTitle,
        ),
      )
      .slice(0, TARGET_CONCEPT_CHECKS);

    if (enrichedChecks.length < TARGET_CONCEPT_CHECKS) {
      const existingPromptSet = new Set(
        enrichedChecks.map((c) => c.questionText.trim().toLowerCase()),
      );
      const pool = selectPrioritizedPool(
        matchedTopic,
        lesson.subjectId,
        topicPool,
        subjectPool,
        workedPrompts,
      );
      for (const q of pool) {
        if (enrichedChecks.length >= TARGET_CONCEPT_CHECKS) break;
        const cleanQText = cleanCalculatorLanguage(q.questionText);
        const promptKey = cleanQText.trim().toLowerCase();
        if (existingPromptSet.has(promptKey)) continue;
        existingPromptSet.add(promptKey);
        enrichedChecks.push(
          enrichCheckWithReexplanation(
            {
              id: `${lesson.id}-chk-${enrichedChecks.length + 1}`,
              questionText: cleanQText,
              options: q.options,
              correctIndex: q.correctIndex,
              explanation: cleanCalculatorLanguage(q.explanation),
            },
            topicTitle,
          ),
        );
      }
      if (enrichedChecks.length < TARGET_CONCEPT_CHECKS && matchedTopic) {
        const fallbackChecks = buildFallbackConceptChecks(
          matchedTopic,
          subjName,
          subjectPool,
          topicPool,
          workedPrompts,
        );
        for (const fc of fallbackChecks) {
          if (enrichedChecks.length >= TARGET_CONCEPT_CHECKS) break;
          const key = fc.questionText.trim().toLowerCase();
          if (!existingPromptSet.has(key)) {
            existingPromptSet.add(key);
            enrichedChecks.push({
              ...fc,
              id: `${lesson.id}-chk-${enrichedChecks.length + 1}`,
            });
          }
        }
      }
    }

    const cleanSummary = cleanPlainQuestionText(
      upgradedSummaryOverride ??
        (lesson.subjectId === 'subj-math'
          ? `Step-by-step solving methods, core formulas, and 7 tough worked examples for ${cleanTopicHeading(topicTitle)}.`
          : cleanCalculatorLanguage(lesson.summary)),
    );

    const resolvedTopicIdFinal = matchedTopic?.id ?? lesson.syllabusTopicId ?? null;
    let progressiveSortOrder = lesson.sortOrder;
    if (!isCustomAdmin && matchedTopic) {
      const occ = topicOrderOccurrence.get(matchedTopic.id) ?? 0;
      topicOrderOccurrence.set(matchedTopic.id, occ + 1);
      progressiveSortOrder = matchedTopic.sortOrder * 10 + occ * 5;
    }

    return {
      ...lesson,
      title: cleanPlainQuestionText(upgradedTitle),
      summary: cleanSummary,
      content: sanitizeLessonContentForReader(upgradedContent),
      syllabusTopicId: resolvedTopicIdFinal,
      syllabusTopicTitle: matchedTopic?.title ?? lesson.syllabusTopicTitle,
      sortOrder: progressiveSortOrder,
      conceptChecks: enrichedChecks.slice(0, TARGET_CONCEPT_CHECKS).map(sanitizeConceptCheck),
    };
  });

  // 2. Track which syllabus topics already have lessons
  const existingIds = new Set(upgradedExisting.map((l) => l.id));
  const coveredTopicIds = new Set(
    upgradedExisting
      .map((l) => l.syllabusTopicId)
      .filter((id): id is string => Boolean(id && topicById.has(id))),
  );

  // 3. Build structured textbook lessons for EVERY remaining uncovered IBASS topic
  const generatedLessons: StoredLesson[] = [];
  for (const topic of validTopics) {
    const autoId = `les-topic-${topic.id}`;
    if (coveredTopicIds.has(topic.id) || existingIds.has(autoId)) {
      continue;
    }

    const subjName =
      subjectNameById?.get(topic.subjectId) ??
      topic.subjectId.replace('subj-', '').toUpperCase();
    const topicPool = approvedByTopic.get(topic.id) ?? [];
    const subjectPool = approvedBySubject.get(topic.subjectId) ?? [];

    const cleanSubtopics = (topic.subtopics ?? []).filter(Boolean);
    const cleanObjectives = (topic.objectives ?? []).filter(Boolean);

    const { content, workedPrompts, authoredTitle, authoredOutline } =
      generateComprehensiveTextbookChapter(
        topic.title,
        subjName,
        topic.subjectId,
        topic.section || 'Core Syllabus',
        cleanSubtopics,
        cleanObjectives,
        topicPool,
        subjectPool,
        topic.id,
      );

    const summary =
      authoredOutline ??
      (topic.subjectId === 'subj-math'
        ? `Step-by-step solving methods, core formulas, and worked examples for ${cleanTopicHeading(topic.title)}.`
        : cleanObjectives.length > 0
          ? `${cleanTopicHeading(topic.title)}: ${cleanCalculatorLanguage(cleanObjectives[0])}`
          : `Complete syllabus study guide and worked examples for ${cleanTopicHeading(topic.title)}.`);

    const conceptChecks = buildFallbackConceptChecks(
      topic,
      subjName,
      subjectPool,
      topicPool,
      workedPrompts,
    );

    generatedLessons.push({
      id: autoId,
      subjectId: topic.subjectId,
      syllabusTopicId: topic.id,
      syllabusTopicTitle: topic.title,
      topic: topic.section || 'Core Syllabus',
      title: cleanPlainQuestionText(authoredTitle ?? topic.title),
      summary: cleanPlainQuestionText(summary),
      content: sanitizeLessonContentForReader(content),
      conceptChecks: conceptChecks.map(sanitizeConceptCheck),
      durationMinutes: Math.max(18, Math.min(45, topic.recommendedMinutes || 25)),
      sortOrder: topic.sortOrder * 10,
      createdAt: now,
    });
  }

  const coreLessons = [...upgradedExisting, ...generatedLessons].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );

  // 4. Attach Textbook Front Matter (sortOrder 0) & Back Matter (sortOrder 9999) per subject
  const subjectIdsInCatalog = Array.from(new Set(coreLessons.map((l) => l.subjectId)));
  const frontMatterLessons: StoredLesson[] = [];
  const backMatterLessons: StoredLesson[] = [];

  for (const subjId of subjectIdsInCatalog) {
    const subjName =
      subjectNameById?.get(subjId) ?? subjId.replace('subj-', '').toUpperCase();
    const subjTopics = validTopics.filter((t) => t.subjectId === subjId);
    const subjLessons = coreLessons.filter((l) => l.subjectId === subjId);
    const front = buildSubjectFrontMatterLesson(subjId, subjName, subjTopics, subjLessons, now);
    const back = buildSubjectBackMatterLesson(subjId, subjName, subjTopics, subjLessons, now);
    frontMatterLessons.push({
      ...front,
      title: cleanPlainQuestionText(front.title),
      summary: cleanPlainQuestionText(front.summary),
      content: sanitizeLessonContentForReader(front.content),
    });
    backMatterLessons.push({
      ...back,
      title: cleanPlainQuestionText(back.title),
      summary: cleanPlainQuestionText(back.summary),
      content: sanitizeLessonContentForReader(back.content),
    });
  }

  return [...frontMatterLessons, ...coreLessons, ...backMatterLessons];
}

// 3. Classic Timed CBT Drills for the 8 subjects previously lacking classic CBT quizzes
export function getAdditionalClassicQuizzes(now: string): {
  quizzes: StoredQuiz[];
  quizQuestions: StoredQuizQuestion[];
} {
  const quizzes: StoredQuiz[] = [
    {
      id: 'quiz-gov-1',
      subjectId: 'subj-government',
      title: 'Government — Constitutionalism & Foreign Policy CBT',
      description: '5 SS3 UTME questions covering pre-colonial polities, constitutional milestones, and ECOWAS/AU.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-eco-1',
      subjectId: 'subj-economics',
      title: 'Economics — Elasticity, National Income & CBN Policy CBT',
      description: '5 quantitative & policy questions on PED, multiplier, and monetary instruments.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-lit-1',
      subjectId: 'subj-literature',
      title: 'Literature in English — Prosody, Drama & Literary Devices CBT',
      description: '5 UTME appreciation questions on tragedy, metre, satire, and narrative technique.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-geo-1',
      subjectId: 'subj-geography',
      title: 'Geography — Map Scales, Local Time & Landforms CBT',
      description: '5 quantitative & physical geography questions on RF scale, longitude time, and lapse rates.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-agr-1',
      subjectId: 'subj-agric',
      title: 'Agricultural Science — Soil, Fertilizer & Farm Math CBT',
      description: '5 UTME questions on plant population, NPK ratios, depreciation, and crop ecology.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-crs-1',
      subjectId: 'subj-crs',
      title: 'Christian Religious Studies — Prophets, Gospels & Acts CBT',
      description: '5 UTME biblical study questions on covenant, synoptic parallels, and early church councils.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-com-1',
      subjectId: 'subj-commerce',
      title: 'Commerce — International Trade, Insurance & Stock Exchange CBT',
      description: '5 commercial calculation and statutory trade practice questions for UTME.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-acc-1',
      subjectId: 'subj-accounting',
      title: 'Principles of Accounting — Double Entry, Suspense & Ratios CBT',
      description: '5 SS3 UTME accounting questions on trial balance errors, control accounts, and partnership goodwill.',
      durationMinutes: 12,
      isCbt: true,
      createdAt: now,
    },
  ];

  const quizQuestions: StoredQuizQuestion[] = [
    // Government
    {
      id: 'qq-gov-1',
      quizId: 'quiz-gov-1',
      questionText: 'Which Nigerian constitution formally introduced the principle of federalism with three regional houses and a central legislature?',
      options: [
        'Clifford Constitution of 1922',
        'Richards Constitution of 1946',
        'Lyttleton Constitution of 1954',
        'Macpherson Constitution of 1951',
      ],
      correctIndex: 2,
      explanation: 'The 1954 Lyttleton Constitution established genuine federalism by sharing powers between the central and regional governments.',
      sortOrder: 1,
    },
    {
      id: 'qq-gov-2',
      quizId: 'quiz-gov-1',
      questionText: 'In the pre-colonial Oyo Empire, which constitutional check authorized the Oyomesi to compel a tyrannical Alaafin to abdicate?',
      options: ['Oba-in-Council veto', 'Presenting an empty calabash (symbol of rejection)', 'Arokin arbitration', 'Ekpo decree'],
      correctIndex: 1,
      explanation: 'When the Alaafin abused power, the Bashorun on behalf of the Oyomesi presented an empty calabash, signifying rejection by the people and ancestors.',
      sortOrder: 2,
    },
    {
      id: 'qq-gov-3',
      quizId: 'quiz-gov-1',
      questionText: 'Under the 1999 Constitution of Nigeria, residual legislative powers belong exclusively to:',
      options: ['The Federal Government', 'The State Houses of Assembly', 'The Supreme Court', 'Local Government Chairmen'],
      correctIndex: 1,
      explanation: 'The Exclusive list is for the Federal Government, Concurrent for Federal & States, and Residual powers belong to State governments.',
      sortOrder: 3,
    },
    {
      id: 'qq-gov-4',
      quizId: 'quiz-gov-1',
      questionText: 'Which organ of the United Nations bears primary responsibility for maintaining international peace and security?',
      options: ['Trusteeship Council', 'Security Council', 'Economic and Social Council', 'Secretariat'],
      correctIndex: 1,
      explanation: 'Under the UN Charter, the Security Council holds binding power to authorize peacekeeping, sanctions, and peace enforcement.',
      sortOrder: 4,
    },
    {
      id: 'qq-gov-5',
      quizId: 'quiz-gov-1',
      questionText: 'A major objective behind Nigeria’s Afrocentric foreign policy since independence has been:',
      options: [
        'Annexation of neighbouring West African states',
        'Decolonization, continental solidarity, and ECOWAS integration',
        'Withdrawal from the Commonwealth',
        'Replacement of the African Union with NATO',
      ],
      correctIndex: 1,
      explanation: 'Africa has consistently remained the centrepiece of Nigeria’s foreign policy through anti-apartheid support, ECOMOG peacekeeping, and AU solidarity.',
      sortOrder: 5,
    },
    // Economics
    {
      id: 'qq-eco-1',
      quizId: 'quiz-eco-1',
      questionText: 'If the price of rice rises from ₦200 to ₦240 and quantity demanded falls from 50 kg to 45 kg, calculate the price elasticity of demand (numerical magnitude).',
      options: ['0.25', '0.50', '1.00', '2.00'],
      correctIndex: 1,
      explanation: '%ΔQ = (-5/50)×100 = -10%; %ΔP = (40/200)×100 = +20%. |PED| = 10% / 20% = 0.50 (inelastic).',
      sortOrder: 1,
    },
    {
      id: 'qq-eco-2',
      quizId: 'quiz-eco-1',
      questionText: 'In a closed economy where Marginal Propensity to Consume (MPC) is 0.8, an autonomous investment increase of ₦50 million expands national income by:',
      options: ['₦40 million', '₦62.5 million', '₦200 million', '₦250 million'],
      correctIndex: 3,
      explanation: 'Multiplier k = 1 / (1 - MPC) = 1 / 0.2 = 5. Total increase in income = 5 × ₦50m = ₦250 million.',
      sortOrder: 2,
    },
    {
      id: 'qq-eco-3',
      quizId: 'quiz-eco-1',
      questionText: 'To curb severe demand-pull inflation, the Central Bank of Nigeria is most likely to:',
      options: [
        'Buy treasury bills on the open market and lower the Monetary Policy Rate',
        'Sell treasury bills on the open market and raise the Cash Reserve Ratio',
        'Reduce commercial bank liquidity requirements',
        'Finance deficits directly through new currency printing',
      ],
      correctIndex: 1,
      explanation: 'Selling OMO securities and raising reserve ratios withdraws excess cash from commercial banks, tightening credit and cooling inflation.',
      sortOrder: 3,
    },
    {
      id: 'qq-eco-4',
      quizId: 'quiz-eco-1',
      questionText: 'Which market structure exhibits product differentiation, many sellers, and relatively free entry and exit?',
      options: ['Perfect competition', 'Pure monopoly', 'Monopolistic competition', 'Bilateral monopoly'],
      correctIndex: 2,
      explanation: 'Monopolistic competition combines many firms and low entry barriers with branding/product differentiation.',
      sortOrder: 4,
    },
    {
      id: 'qq-eco-5',
      quizId: 'quiz-eco-1',
      questionText: 'GNP differs from GDP primarily by adding:',
      options: [
        'Indirect taxes minus subsidies',
        'Capital consumption allowance',
        'Net factor income from abroad',
        'Total transfer payments',
      ],
      correctIndex: 2,
      explanation: 'GNP = GDP + Net Factor Income from Abroad (income earned by nationals overseas minus income earned by foreigners domestically).',
      sortOrder: 5,
    },
    // Literature
    {
      id: 'qq-lit-1',
      quizId: 'quiz-lit-1',
      questionText: 'In Aristotelian tragedy, the tragic flaw or error of judgement that precipitates the hero’s downfall is known as:',
      options: ['Catharsis', 'Hamartia', 'Peripeteia', 'Anagnorisis'],
      correctIndex: 1,
      explanation: 'Hamartia is the protagonist’s fatal flaw/error; catharsis is emotional purgation, peripeteia is reversal of fortune, and anagnorisis is recognition.',
      sortOrder: 1,
    },
    {
      id: 'qq-lit-2',
      quizId: 'quiz-lit-1',
      questionText: 'Identify the dominant metrical foot in the line: "The cur-few tolls the knell of part-ing day."',
      options: ['Trochaic pentameter', 'Iambic pentameter', 'Anapaestic tetrameter', 'Dactylic hexameter'],
      correctIndex: 1,
      explanation: 'Five pairs of unstressed-then-stressed syllables (da-DUM × 5) constitute iambic pentameter.',
      sortOrder: 2,
    },
    {
      id: 'qq-lit-3',
      quizId: 'quiz-lit-1',
      questionText: 'When a character speaks alone on stage revealing private thoughts directly to the audience while no other character hears, the device is a:',
      options: ['Monologue', 'Soliloquy', 'Aside', 'Epilogue'],
      correctIndex: 1,
      explanation: 'A soliloquy is spoken while alone to expose inner conflict; an aside is a brief remark heard by the audience while other characters remain on stage.',
      sortOrder: 3,
    },
    {
      id: 'qq-lit-4',
      quizId: 'quiz-lit-1',
      questionText: '"The pen is mightier than the sword" illustrates which figure of speech?',
      options: ['Synecdoche', 'Metonymy', 'Oxymoron', 'Alliteration'],
      correctIndex: 1,
      explanation: '"Pen" (associated with writing) and "sword" (associated with warfare) substitute associated attributes for the concepts—metonymy.',
      sortOrder: 4,
    },
    {
      id: 'qq-lit-5',
      quizId: 'quiz-lit-1',
      questionText: 'A poem written to mourn the death of a respected person and reflect solemnly on mortality is an:',
      options: ['Ode', 'Elegy', 'Ballad', 'Pastoral'],
      correctIndex: 1,
      explanation: 'An elegy is a meditative lyric mourning loss or death; a ballad tells a folk story, and an ode celebrates a subject.',
      sortOrder: 5,
    },
    // Geography
    {
      id: 'qq-geo-1',
      quizId: 'quiz-geo-1',
      questionText: 'On a map with Representative Fraction (RF) 1 : 50,000, what actual ground distance is represented by 6 cm?',
      options: ['0.3 km', '3.0 km', '30 km', '1.5 km'],
      correctIndex: 1,
      explanation: '1 cm represents 50,000 cm = 500 m = 0.5 km. Therefore 6 cm × 0.5 km/cm = 3.0 km.',
      sortOrder: 1,
    },
    {
      id: 'qq-geo-2',
      quizId: 'quiz-geo-1',
      questionText: 'If local time at Greenwich (0°) is 10:00 a.m., what is the local time at a town located on longitude 45° E?',
      options: ['7:00 a.m.', '12:00 noon', '1:00 p.m.', '3:00 p.m.'],
      correctIndex: 2,
      explanation: 'Earth rotates 15° per hour. 45° ÷ 15° = 3 hours. Moving East adds time: 10:00 a.m. + 3 hours = 1:00 p.m.',
      sortOrder: 2,
    },
    {
      id: 'qq-geo-3',
      quizId: 'quiz-geo-1',
      questionText: 'Which coastal landform results from longshore drift depositing sand across the mouth of an indented bay or estuary?',
      options: ['Sea stack', 'Wave-cut platform', 'Sand spit / bar', 'Blowhole'],
      correctIndex: 2,
      explanation: 'Longshore drift deposits sediment along coastline bends to form spits and bay bars, whereas stacks and blowholes are erosional features.',
      sortOrder: 3,
    },
    {
      id: 'qq-geo-4',
      quizId: 'quiz-geo-1',
      questionText: 'Taking the normal environmental lapse rate as 6.5°C per 1,000 m, what temperature is expected at 2,000 m if sea level is 30°C?',
      options: ['23.5°C', '17.0°C', '13.0°C', '43.0°C'],
      correctIndex: 1,
      explanation: 'Temperature drop = 2 × 6.5°C = 13.0°C. Expected temperature = 30°C - 13°C = 17.0°C.',
      sortOrder: 4,
    },
    {
      id: 'qq-geo-5',
      quizId: 'quiz-geo-1',
      questionText: 'In Nigeria, the Guinea Savanna vegetation belt is characterized predominantly by:',
      options: [
        'Red mangrove stilts in tidal creeks',
        'Tall perennial grasses interspersed with fire-resistant deciduous trees',
        'Sparse thorny shrubs and bare shifting dunes',
        'Multi-storey evergreen buttressed rainforest canopy',
      ],
      correctIndex: 1,
      explanation: 'Guinea Savanna (Nigeria’s largest ecological belt) blends tall elephant/gamba grasses with deciduous trees such as locust bean and shea butter.',
      sortOrder: 5,
    },
    // Agricultural Science
    {
      id: 'qq-agr-1',
      quizId: 'quiz-agr-1',
      questionText: 'Maize is planted on 1 hectare (10,000 m²) at a spacing of 0.5 m × 0.5 m with 2 seeds per stand. Calculate the expected plant population.',
      options: ['20,000 stands (40,000 plants)', '40,000 stands (80,000 plants)', '50,000 stands (100,000 plants)', '80,000 stands (160,000 plants)'],
      correctIndex: 1,
      explanation: 'Area per stand = 0.5 × 0.5 = 0.25 m². Stands = 10,000 / 0.25 = 40,000 stands; at 2 plants per stand = 80,000 plants.',
      sortOrder: 1,
    },
    {
      id: 'qq-agr-2',
      quizId: 'quiz-agr-1',
      questionText: 'A tractor bought for ₦2,500,000 has a salvage value of ₦500,000 after a useful life of 10 years. Using straight-line depreciation, find its annual depreciation.',
      options: ['₦250,000', '₦200,000', '₦300,000', '₦50,000'],
      correctIndex: 1,
      explanation: 'Annual depreciation = (Cost - Salvage) / Useful life = (2,500,000 - 500,000) / 10 = ₦200,000 per year.',
      sortOrder: 2,
    },
    {
      id: 'qq-agr-3',
      quizId: 'quiz-agr-1',
      questionText: 'Which soil microorganism fixes atmospheric nitrogen symbiotically within root nodules of cowpea and groundnut?',
      options: ['Nitrosomonas', 'Rhizobium', 'Azotobacter', 'Nitrobacter'],
      correctIndex: 1,
      explanation: 'Rhizobium forms symbiotic nodules in leguminous roots; Azotobacter is free-living, while Nitrosomonas and Nitrobacter perform nitrification.',
      sortOrder: 3,
    },
    {
      id: 'qq-agr-4',
      quizId: 'quiz-agr-1',
      questionText: 'Soil texture cannot be easily altered on a large farm because it is determined by the relative proportions of:',
      options: [
        'Humus, moisture, and air',
        'Sand, silt, and clay mineral particles',
        'Calcium and magnesium carbonates',
        'Earthworms and fungi',
      ],
      correctIndex: 1,
      explanation: 'Soil texture refers specifically to the mineral particle distribution (sand, silt, clay), unlike soil structure which management can improve.',
      sortOrder: 4,
    },
    {
      id: 'qq-agr-5',
      quizId: 'quiz-agr-1',
      questionText: 'Newcastle disease in poultry is caused by a ____ and manifests primarily with twisted neck and respiratory distress.',
      options: ['Protozoan', 'Bacterium', 'Virus', 'Fungus'],
      correctIndex: 2,
      explanation: 'Newcastle disease is a contagious viral infection controlled through routine vaccination (Lasota / Komarov); coccidiosis is protozoan.',
      sortOrder: 5,
    },
    // CRS
    {
      id: 'qq-crs-1',
      quizId: 'quiz-crs-1',
      questionText: 'Why did Amos condemn Israel’s elaborate sacrifices at Bethel and Gilgal?',
      options: [
        'Only Levites were absent from the altar',
        'Worship was hypocritical alongside oppression of the poor and perversion of justice',
        'The people refused to tithe grain',
        'Foreign kings funded the temple',
      ],
      correctIndex: 1,
      explanation: 'Amos declared that God rejected outward ritual without social righteousness ("let justice roll down like waters").',
      sortOrder: 1,
    },
    {
      id: 'qq-crs-2',
      quizId: 'quiz-crs-1',
      questionText: 'Which issue triggered the Jerusalem Council recorded in Acts 15?',
      options: [
        'Whether Gentile converts must be circumcised and obey the Law of Moses to be saved',
        'Choice of Judas Iscariot’s successor',
        'Distribution of food to Hellenist widows',
        'Paul’s arrest in Caesarea',
      ],
      correctIndex: 0,
      explanation: 'Judaizers insisted on circumcision for Gentiles; Peter, Paul, Barnabas, and James affirmed salvation by grace without circumcision.',
      sortOrder: 2,
    },
    {
      id: 'qq-crs-3',
      quizId: 'quiz-crs-1',
      questionText: 'According to James, genuine faith in Christ must demonstrate itself through:',
      options: [
        'Philosophical speculation alone',
        'Active works of mercy and obedience',
        'Withdrawal from society',
        'Observance of dietary taboos',
      ],
      correctIndex: 1,
      explanation: 'James 2 teaches that faith unaccompanied by compassionate works and ethical obedience is dead.',
      sortOrder: 3,
    },
    {
      id: 'qq-crs-4',
      quizId: 'quiz-crs-1',
      questionText: 'Which trio of Gospels are classified as the Synoptic Gospels due to their shared structure and events?',
      options: [
        'Matthew, Mark, and John',
        'Matthew, Mark, and Luke',
        'Mark, Luke, and Acts',
        'Luke, John, and Romans',
      ],
      correctIndex: 1,
      explanation: 'Matthew, Mark, and Luke share similar narratives and perspective ("seen together"), whereas John follows a distinct theological structure.',
      sortOrder: 4,
    },
    {
      id: 'qq-crs-5',
      quizId: 'quiz-crs-1',
      questionText: 'Hosea’s marriage to Gomer symbolized primarily:',
      options: [
        'Royal alliance between Judah and Egypt',
        'God’s steadfast covenant love despite Israel’s spiritual unfaithfulness',
        'Levitical regulations for priests',
        'End of the Babylonian exile',
      ],
      correctIndex: 1,
      explanation: 'Hosea enacted God’s enduring mercy (hesed) toward unfaithful Israel in order to call the northern kingdom back to repentance.',
      sortOrder: 5,
    },
    // Commerce
    {
      id: 'qq-com-1',
      quizId: 'quiz-com-1',
      questionText: 'Under which international trade term does the seller pay cost, marine insurance, and freight to the named destination port?',
      options: ['FOB (Free on Board)', 'CIF (Cost, Insurance and Freight)', 'FAS (Free Alongside Ship)', 'Ex-Works'],
      correctIndex: 1,
      explanation: 'CIF obligates the exporter to cover goods cost, maritime insurance, and sea freight to the buyer’s port of destination.',
      sortOrder: 1,
    },
    {
      id: 'qq-com-2',
      quizId: 'quiz-com-1',
      questionText: 'A trader’s opening stock was ₦40,000, closing stock ₦60,000, and cost of goods sold ₦250,000. What is the rate of stock turnover?',
      options: ['4 times', '5 times', '6 times', '6.25 times'],
      correctIndex: 1,
      explanation: 'Average stock = (40,000 + 60,000)/2 = ₦50,000. Rate of turnover = 250,000 / 50,000 = 5 times.',
      sortOrder: 2,
    },
    {
      id: 'qq-com-3',
      quizId: 'quiz-com-1',
      questionText: 'Which insurance principle prevents an insured property owner from profiting beyond the actual financial loss suffered?',
      options: ['Utmost good faith', 'Indemnity', 'Proximate cause', 'Contribution only'],
      correctIndex: 1,
      explanation: 'Indemnity restores the insured to the same financial position enjoyed immediately before the loss (except in life assurance).',
      sortOrder: 3,
    },
    {
      id: 'qq-com-4',
      quizId: 'quiz-com-1',
      questionText: 'On a stock exchange, an operator who buys securities hoping prices will rise so they can sell at a profit is a:',
      options: ['Bear', 'Bull', 'Stag', 'Jobber'],
      correctIndex: 1,
      explanation: 'A bull anticipates rising share prices; a bear anticipates falling prices; a stag applies for new share issues to sell immediately on listing.',
      sortOrder: 4,
    },
    {
      id: 'qq-com-5',
      quizId: 'quiz-com-1',
      questionText: 'Which Nigerian agency enforces food, drug, and cosmetic quality standards to protect consumers?',
      options: ['SEC', 'NAFDAC', 'CAC', 'FIRS'],
      correctIndex: 1,
      explanation: 'NAFDAC regulates and verifies safety of food, drugs, bottled water, and medical products.',
      sortOrder: 5,
    },
    // Accounting
    {
      id: 'qq-acc-1',
      quizId: 'quiz-acc-1',
      questionText: 'Which error causes the Trial Balance totals to disagree and requires temporary posting to a Suspense Account?',
      options: [
        'Error of omission (transaction completely unrecorded)',
        'Error of principle (motor van debited to motor expenses)',
        'Undercasting the Purchases Day Book by ₦5,000',
        'Error of commission (posting to T. Bello instead of B. Bello)',
      ],
      correctIndex: 2,
      explanation: 'A single-sided overcast or undercast unbalances total debits vs credits, whereas omission, principle, and commission errors leave totals equal.',
      sortOrder: 1,
    },
    {
      id: 'qq-acc-2',
      quizId: 'quiz-acc-1',
      questionText: 'In a Sales Ledger Control Account, which item is credited to reduce total receivables?',
      options: ['Credit sales', 'Dishonoured cheques from customers', 'Discounts allowed and returns inwards', 'Interest charged on overdue accounts'],
      correctIndex: 2,
      explanation: 'Cash received from debtors, discounts allowed, returns inwards, and bad debts written off reduce debtors and are credited.',
      sortOrder: 2,
    },
    {
      id: 'qq-acc-3',
      quizId: 'quiz-acc-1',
      questionText: 'A firm has Current Assets of ₦180,000 (including Stock of ₦60,000) and Current Liabilities of ₦80,000. Calculate its Acid-Test (Quick) Ratio.',
      options: ['2.25 : 1', '1.50 : 1', '0.75 : 1', '1.25 : 1'],
      correctIndex: 1,
      explanation: 'Quick Assets = Current Assets - Stock = 180,000 - 60,000 = ₦120,000. Quick Ratio = 120,000 / 80,000 = 1.50 : 1.',
      sortOrder: 3,
    },
    {
      id: 'qq-acc-4',
      quizId: 'quiz-acc-1',
      questionText: 'In a non-profit organization’s Accounts, subscriptions paid in advance at year-end appear in the Statement of Financial Position as:',
      options: ['Current Asset', 'Current Liability', 'Accumulated Fund addition', 'Revenue Reserve'],
      correctIndex: 1,
      explanation: 'Prepaid member subscriptions represent unearned income owed in services next period, making them a current liability.',
      sortOrder: 4,
    },
    {
      id: 'qq-acc-5',
      quizId: 'quiz-acc-1',
      questionText: 'Under the Partnership Act 1890 (when no partnership deed exists), profits and losses are shared:',
      options: [
        'In the ratio of fixed capital contributed',
        'Equally among all partners',
        'According to hours worked',
        'Only after paying 10% partner salaries',
      ],
      correctIndex: 1,
      explanation: 'Absent an explicit agreement, Section 24 of the Partnership Act mandates equal profit/loss sharing, no interest on capital, and 5% interest on loans.',
      sortOrder: 5,
    },
  ];

  return { quizzes, quizQuestions };
}

export const SHORT_EXPLANATION_UPGRADES: Record<string, string> = {
  'mq-bank-math-006': 'By the definition of logarithm, log₁₀(x) = 3 means 10³ = x, so x = 1000.',
  'mq-bank-math-032': 'Apply the power rule term by term: d/dx(4x³) = 12x², d/dx(-5x) = -5, constant vanishes: 12x² - 5.',
  'mq-bank-math-038': 'Permutations of 4 distinct students in 4 chairs = 4! = 4 × 3 × 2 × 1 = 24 ways.',
  'mq-bank-math-048': 'Factor perfect squares inside each surd: √75 = 5√3, √12 = 2√3, √27 = 3√3; hence 5√3 + 2√3 − 3√3 = 4√3.',
  'mq-bank-math-073': 'Using tan 60° = height / adjacent: h = 30 × tan 60° = 30 × √3 = 30√3 m.',
  'mq-bank-math-074': 'Differentiate term by term: 3(4x²) − 5(1) + 0 = 12x² − 5.',
  'mq-bank-math-078': 'Antiderivative of 3x² is x³. Evaluating limits [x³]₀² gives 2³ − 0³ = 8.',
  'mq-bank-math-427': 'Expand powers of 2 from right to left: 1(32) + 0(16) + 1(8) + 1(4) + 0(2) + 1(1) = 45.',
  'mq-bank-math-428': 'Since 63 = 64 − 1 = 2⁶ − 1, its 6 binary digits are all 1s: 111111₂.',
  'mq-bank-math-432': 'Express each radical in √2: √72 = √(36×2) = 6√2 and √32 = √(16×2) = 4√2; subtracting gives 2√2.',
  'mq-bank-math-435': 'Inverse variation keeps xy = k constant: k = 8 × 3 = 24, so when x = 6, y = 24/6 = 4.',
  'mq-bank-math-438': 'Substitute a = 5 and b = 3 into the binary rule 2a − b: 2(5) − 3 = 10 − 3 = 7.',
  'mq-bank-math-451': 'Combination formula ⁶C₂ = 6!/(2!4!) = (6 × 5)/(2 × 1) = 15.',
  'mq-bank-math-457': 'Using special angles tan 60° = √3 and tan 30° = 1/√3: √3 ÷ (1/√3) = √3 × √3 = 3.',
  'mq-bank-math-458': 'Permutation formula ⁵P₂ = 5!/(5−2)! = 5 × 4 = 20.',
  'mq-bank-math-459': 'Row 1 of A dot Column 1 of B gives (2 × 1) + (1 × 2) = 2 + 2 = 4.',
  'mq-bank-math-462': 'AP with first term a = 5 and common difference d = 3: T₈ = a + 7d = 5 + 7(3) = 26.',
  'mq-bank-math-465': 'Combine numerator fraction: 3/4 + 2/4 = 5/4; then divide by 5/8: (5/4) × (8/5) = 2.',
  'mq-bank-math-497': 'Recall exact values tan 45° = 1 and sin 30° = 1/2, so 1 − 1/2 = 1/2.',
  'mq-bank-math-498': 'Using exact quadrant values cos 180° = -1 and sin 90° = 1: -1 + 2(1) = 1.',
  'mq-bank-math-501': 'Rearranging gives cos²θ = 1/2, so cos θ = 1/√2 for acute θ, hence θ = 45°.',
  'mq-bank-math-502': 'Divide by √3 to get tan θ = 1/√3, which corresponds to the acute special angle θ = 30°.',
  'mq-bank-physics-099': 'Convert power to kW (2000 W = 2 kW) and time to hours (30 min = 0.5 h); Energy = 2 kW × 0.5 h = 1.0 kWh.',
  'mq-bank-physics-328': 'Perpendicular velocity vectors follow Pythagoras: resultant v = √(3² + 4²) = √25 = 5 m/s.',
  'mq-bank-biology-357': 'In a dihybrid F₂ generation, 9/16 of offspring exhibit both dominant phenotypes: (9/16) × 320 = 9 × 20 = 180.',
  'mq-bank-economics-061': 'A full pie chart equals 360°, so a 25% sector spans 0.25 × 360° = 90°.',
  'mq-bank-economics-211': 'Age dependency ratio = (dependents 0–14 + 65+) ÷ working age (15–64) × 100 = (40/60) × 100 = 66.7%.',
  'mq-bank-economics-212': 'Age dependency ratio = ((37 + 6) / 57) × 100 = (43 / 57) × 100 = 75.4%.',
  'mq-bank-economics-213': 'Age dependency ratio = ((39 + 7) / 54) × 100 = (46 / 54) × 100 = 85.2%.',
  'mq-bank-economics-214': 'Age dependency ratio = ((41 + 8) / 51) × 100 = (49 / 51) × 100 = 96.1%.',
  'mq-bank-economics-215': 'Age dependency ratio = ((43 + 9) / 48) × 100 = (52 / 48) × 100 = 108.3%.',
  'mq-bank-economics-216': 'Age dependency ratio = ((45 + 10) / 45) × 100 = (55 / 45) × 100 = 122.2%.',
  'mq-bank-economics-236': 'Convert percentage share of total budget to degrees: 0.15 × 360° = 54°.',
  'mq-bank-agric-137': 'Hen-day egg production (%) = (eggs collected / number of hens) × 100 = (160 / 200) × 100 = 80%.',
  'mq-bank-agric-138': 'Hen-day egg production (%) = (eggs collected / number of hens) × 100 = (425 / 500) × 100 = 85%.',
  'mq-bank-agric-149': 'Germination (%) = (germinated seeds / total seeds tested) × 100 = (170 / 200) × 100 = 85%.',
  'mq-bank-agric-150': 'Germination (%) = (germinated seeds / total seeds tested) × 100 = (340 / 400) × 100 = 85%.',
  'mq-bank-agric-151': 'Germination (%) = (germinated seeds / total seeds tested) × 100 = (225 / 250) × 100 = 90%.',
  'mq-bank-agric-152': 'Germination (%) = (germinated seeds / total seeds tested) × 100 = (82 / 100) × 100 = 82%.',
  'mq-bank-agric-154': 'Since 1 hectare = 10,000 m², divide square metres by 10,000: 40,000 ÷ 10,000 = 4 hectares.',
  'mq-bank-agric-156': 'Since 1 hectare = 10,000 m², divide square metres by 10,000: 5,000 ÷ 10,000 = 0.5 hectares.',
};

export function upgradeMockQuestionExplanation<
  T extends { id: string; questionText?: string; options?: string[]; explanation: string },
>(q: T): T {
  const upgraded = SHORT_EXPLANATION_UPGRADES[q.id];
  const baseExplanation =
    upgraded && (!q.explanation || q.explanation.trim().length < 25)
      ? upgraded
      : q.explanation;

  return {
    ...q,
    ...(typeof q.questionText === 'string'
      ? { questionText: cleanPlainQuestionText(q.questionText) }
      : {}),
    ...(Array.isArray(q.options)
      ? { options: q.options.map((o) => cleanPlainQuestionText(o)) }
      : {}),
    explanation: cleanPlainQuestionText(baseExplanation),
  };
}
