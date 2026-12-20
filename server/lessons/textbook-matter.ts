import type { StoredLesson, StoredSyllabusTopic } from '../seed.ts';

interface SubjectReferenceProfile {
  tradition: string;
  constantsAndSymbols: string[];
  dataTables: string[];
  glossary: Array<[string, string]>;
}

const SUBJECT_PROFILES: Record<string, SubjectReferenceProfile> = {
  'subj-english': {
    tradition: 'Standard Nigerian SS1–SS3 & UTME Use of English Mastery',
    constantsAndSymbols: [
      '**Stress & Syllable Marks:** UPPERCASE syllables indicate primary word stress (e.g., **pho-TOG-ra-phy**, **e-du-CA-tion**); CAPS inside a sentence show emphatic/contrastive stress.',
      '**Phonemic Slashes / /:** Slashes enclose IPA speech sounds rather than ordinary spelling (e.g., **/θ/** voiceless dental fricative in *thin* vs **/ð/** voiced in *then*; **/ʃ/** in *machine* vs **/ʒ/** in *measure*).',
      '**Grammatical Concord Trigger (*S* / *V*):** Singular subject takes singular verb; proximity rule applies to **either…or / neither…nor**; parenthetical phrases (**as well as, together with**) do not change head-noun number.',
      '**Clause Diagnostics:** Noun clause answers *what* (replaceable by *it/something*); Adjectival clause modifies a preceding noun; Adverbial clause answers *when, where, why, how, condition, or concession*.',
    ],
    dataTables: [
      '**1. Suffix Stress Attraction Reference:**',
      '• **Penultimate (2nd from end) — -ic, -tion, -sion, -ian, -ical:** *de-mo-CRA-tic, e-du-CA-tion, com-pre-HEN-sion, li-BRAR-i-an, e-co-NOM-i-cal*.',
      '• **Antepenultimate (3rd from end) — -ity, -graphy, -logy, -meter, -cy, -phy:** *e-lec-TRI-ci-ty, pho-TOG-ra-phy, bi-OL-o-gy, ther-MOM-e-ter, de-MOC-ra-cy*.',
      '• **Disyllabic Noun/Adj vs Verb Pairs:** Noun/Adj stresses 1st syllable (**CON-duct, PRE-sent, EX-port, RE-cord, SUB-ject, IN-sult**); Verb stresses 2nd syllable (**con-DUCT, pre-SENT, ex-PORT, re-CORD, sub-JECT, in-SULT**).',
      '**2. Mandatory Correlative & Prepositional Pairings:**',
      '• **Hardly / Scarcely … when** (never *than*); **No sooner … than** (never *when*).',
      '• **Not only … but also**; **Both … and**; **Between … and** (two items) vs **Among** (three or more).',
      '• **Prefer X to Y** (not *than*); **Comprise** (no *of* in active voice: *The committee comprises ten members* / *consists of*); **Congratulate on**; **Acquiesce in**; **Abide by**; **Comply with**.',
      '**3. Unreal Past & Subjunctive Triggers:**',
      '• **It is high time / It is about time + subject + past simple** (*It is high time we **left**.*)',
      '• **I wish / If only + past simple** (present regret) or **past perfect** (past regret).',
      '• **Had + subject + past participle** = inverted conditional (*Had she arrived early, she would have passed.*)',
    ],
    glossary: [
      ['Anaphora / Cataphora', 'Reference backward (anaphora) or forward (cataphora) to a noun or idea inside a passage, tested heavily in UTME Comprehension pronoun-reference questions.'],
      ['Concord', 'Grammatical agreement in number and person between subject and finite verb, or between pronoun and antecedent.'],
      ['Emphatic Stress', 'Special vocal prominence placed on one word in an utterance to correct a false assumption or highlight contrast.'],
      ['Malapropism', 'Mistaken use of a word sounding similar to the intended word (e.g., *elicit* vs *illicit*, *stationary* vs *stationery*).'],
      ['Register', 'Vocabulary, tone, and collocation characteristic of a specific profession or social domain (law, banking, medicine, aviation, agriculture).'],
      ['Tone vs Mood', 'Tone is the writer’s attitude toward the subject or reader (satirical, cautionary, objective); mood is the emotional atmosphere experienced by the reader.'],
    ],
  },
  'subj-math': {
    tradition: 'Classic *New General Mathematics* SS1–SS3 & UTME Analytical Standard',
    constantsAndSymbols: [
      '**π (Pi):** Exact ratio **C / d**, taken as **22/7** or **3.142** unless answers remain in π.',
      '**Exact Surds (No Calculator):** **√2 ≈ 1.414**, **√3 ≈ 1.732**, **√5 ≈ 2.236**; preserve exact radical form wherever UTME options display surds.',
      '**Base Notation:** **(N)_b** denotes numeral N in base **b**, where every digit d satisfies **0 ≤ d < b**.',
      '**Set Notation:** **n(A)** = cardinality, **A′** = complement, **∪** = union, **∩** = intersection, **∅** = empty set.',
      '**Calculus Operators:** **dy/dx** = first derivative (gradient/rate of change), **d²y/dx²** = second derivative (nature of stationary point), **∫ f(x) dx** = indefinite integral.',
    ],
    dataTables: [
      '**1. Exact Trigonometric Values Table (0° – 90°):**',
      '• **0°:** sin = **0**, cos = **1**, tan = **0**.',
      '• **30° (π/6):** sin = **1/2**, cos = **√3/2**, tan = **1/√3 = √3/3**.',
      '• **45° (π/4):** sin = **1/√2 = √2/2**, cos = **√2/2**, tan = **1**.',
      '• **60° (π/3):** sin = **√3/2**, cos = **1/2**, tan = **√3**.',
      '• **90° (π/2):** sin = **1**, cos = **0**, tan = **undefined**.',
      '**2. Pythagorean Triples (Instant Right Triangles):** **(3, 4, 5)**, **(5, 12, 13)**, **(8, 15, 17)**, **(7, 24, 25)** and their integer multiples.',
      '**3. Standard Derivatives & Integrals:**',
      '• **d/dx (xⁿ) = n·xⁿ⁻¹** | **∫ xⁿ dx = xⁿ⁺¹/(n+1) + C** (n ≠ −1).',
      '• **d/dx (sin ax) = a cos ax** | **d/dx (cos ax) = −a sin ax**.',
      '• **Product Rule:** **(uv)′ = u′v + uv′** | **Quotient Rule:** **(u/v)′ = (u′v − uv′)/v²**.',
    ],
    glossary: [
      ['Asymptote / Undefined Value', 'Value of x making a rational denominator zero or a logarithm argument ≤ 0.'],
      ['Binomial / Quadratic Discriminant', '**Δ = b² − 4ac**: > 0 gives two distinct real roots, = 0 gives equal roots, < 0 gives no real roots.'],
      ['Determinant (2×2)', 'For [[a, b], [c, d]], det = **ad − bc**; if **det = 0**, the matrix is **singular** (no inverse).'],
      ['Geometric Progression Sum to Infinity', '**S_∞ = a / (1 − r)** valid strictly when **|r| < 1**.'],
      ['Modular Arithmetic', 'Remainder arithmetic where **a ≡ b (mod m)** means **m** divides **(a − b)**.'],
    ],
  },
  'subj-physics': {
    tradition: 'Classic *New School Physics* (Anyakoha) SS1–SS3 & UTME Standard',
    constantsAndSymbols: [
      '**g (Acceleration due to gravity):** **9.8 m/s²** (taken as **10 m/s²** in JAMB unless specified otherwise).',
      '**c (Speed of light in vacuum):** **3.0 × 10⁸ m/s**; **h (Planck’s constant):** **6.6 × 10⁻³⁴ J·s**.',
      '**e (Electronic charge):** **1.6 × 10⁻¹⁹ C**; **mₑ (Electron mass):** **9.11 × 10⁻³¹ kg**.',
      '**R (Universal gas constant):** **8.31 J mol⁻¹ K⁻¹**; **G (Gravitational constant):** **6.67 × 10⁻¹¹ N·m² kg⁻²**.',
      '**Specific Heat Capacity of Water:** **4,200 J kg⁻¹ K⁻¹ (4.2 J g⁻¹ K⁻¹)**; **Specific Latent Heat of Fusion of Ice:** **3.36 × 10⁵ J/kg**; **Vaporisation of Steam:** **2.26 × 10⁶ J/kg**.',
      '**Sign Conventions:** Optics uses **Real-is-Positive** (f > 0 converging, f < 0 diverging; v > 0 real, v < 0 virtual); Temperature uses **T(K) = θ(°C) + 273**.',
    ],
    dataTables: [
      '**1. Seven SI Base Quantities & Units:** Length (**m**), Mass (**kg**), Time (**s**), Electric Current (**A**), Thermodynamic Temperature (**K**), Amount of Substance (**mol**), Luminous Intensity (**cd**).',
      '**2. Derived Dimensions Quick Reference:**',
      '• **Velocity:** [LT⁻¹] | **Acceleration:** [LT⁻²] | **Force:** [MLT⁻²] (N).',
      '• **Work / Energy / Torque:** [ML²T⁻²] (J / N·m) | **Power:** [ML²T⁻³] (W).',
      '• **Pressure / Stress / Young’s Modulus:** [ML⁻¹T⁻²] (Pa = N/m²) | **Momentum / Impulse:** [MLT⁻¹] (N·s).',
      '**3. Instrument Least Counts:** Metre rule (**0.1 cm / 1 mm**), Vernier callipers (**0.01 cm / 0.1 mm**), Micrometer screw gauge (**0.001 cm / 0.01 mm**).',
    ],
    glossary: [
      ['Electromotive Force (EMF)', 'Total energy supplied by a cell per coulomb of charge driven around the entire circuit including its internal resistance (**E = I(R + r) = V + Ir**).'],
      ['Impulse', 'Change in linear momentum equal to **FΔt = mv − mu** (area under a force-time graph).'],
      ['Simple Harmonic Motion (SHM)', 'Periodic oscillatory motion whose acceleration is directly proportional to displacement from equilibrium and directed toward it (**a = −ω²x**).'],
      ['Specific Heat Capacity', 'Heat energy required to raise the temperature of **1 kg** of a substance by **1 K** (**Q = mcΔθ**).'],
      ['Work Function (Φ)', 'Minimum photon energy needed to liberate a photoelectron from a metal surface (**hf = Φ + K_max**).'],
    ],
  },
  'subj-chemistry': {
    tradition: 'Classic *New School Chemistry* (Ababio) SS1–SS3 & UTME Standard',
    constantsAndSymbols: [
      '**N_A (Avogadro’s Constant):** **6.02 × 10²³ mol⁻¹**.',
      '**Molar Volume of Gas at STP:** **22.4 dm³/mol** (22,400 cm³/mol) at **273 K (0 °C)** and **1 atm (760 mmHg / 101.3 kPa)**.',
      '**F (Faraday’s Constant):** **96,500 C/mol** (charge of 1 mole of electrons; 1 mol divalent metal M²⁺ requires **2 F = 193,000 C**).',
      '**Ionic Product of Water (25 °C):** **K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶**, hence **pH + pOH = 14**.',
      '**Common Relative Atomic Masses (Aᵣ):** H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35.5, K = 39, Ca = 40, Fe = 56, Cu = 63.5 or 64, Zn = 65, Ag = 108, Ba = 137.',
    ],
    dataTables: [
      '**1. Electrochemical / Activity Series (Top to Bottom):**',
      '• **Cations (Discharge gets EASIER going down):** K⁺, Na⁺, Ca²⁺, Mg²⁺, Al³⁺, Zn²⁺, Fe²⁺, Pb²⁺, **H⁺**, Cu²⁺, Hg²⁺, Ag⁺, Au⁺.',
      '• **Anions (Discharge gets EASIER going down):** SO₄²⁻, NO₃⁻, Cl⁻, Br⁻, I⁻, **OH⁻** (unless Cl⁻ is concentrated!).',
      '**2. Qualitative Salt Tests (Flame & Cation Precipitates):**',
      '• **Flame Colours:** Na⁺ (**golden yellow**), K⁺ (**lilac/violet**), Ca²⁺ (**brick red**), Cu²⁺ (**blue-green**), Pb²⁺ (**pale blue**).',
      '• **NaOH vs NH₃(aq) Cations:** Zn²⁺ gives white ppt soluble in excess **both** NaOH & NH₃; Al³⁺ & Pb²⁺ soluble in excess NaOH **only**; Cu²⁺ gives light-blue ppt soluble in excess NH₃ forming a **deep-blue tetraammine solution**.',
      '• **Gas Tests:** H₂ (**pop sound**), O₂ (**rekindles glowing splint**), CO₂ (**turns limewater milky**), NH₃ (**turns damp red litmus blue, dense white fumes with conc. HCl**), SO₂ (**decolourises acidified KMnO₄ & turns acidified K₂Cr₂O₇ orange to green**).',
    ],
    glossary: [
      ['Amphoteric Oxide', 'Metallic oxide (e.g., **ZnO, Al₂O₃, PbO**) reacting with both acids and alkalis to form salt and water.'],
      ['Efflorescence vs Deliquescence', 'Efflorescence loses water of crystallisation to dry air (Na₂CO₃·10H₂O); deliquescence absorbs atmospheric moisture until it dissolves into solution (NaOH, CaCl₂, FeCl₃).'],
      ['Homologous Series', 'Family of organic compounds with the same general formula, functional group, and successive members differing by **−CH₂− (14 g/mol)**.'],
      ['Le Chatelier’s Principle', 'When a system in dynamic equilibrium is disturbed by changing temperature, pressure, or concentration, the equilibrium shifts to oppose the change.'],
      ['Oxidation Number', 'Apparent charge on an atom in a compound or ion; oxidation increases oxidation number (loss of electrons, **OIL**); reduction decreases it (gain of electrons, **RIG**).'],
    ],
  },
  'subj-biology': {
    tradition: 'Classic *Essential Biology* / *Modern Biology* SS1–SS3 & UTME Standard',
    constantsAndSymbols: [
      '**Magnification Formula:** **M = Image size / Object size**; Total microscope magnification = **Eyepiece × Objective**.',
      '**Genetic Symbols:** **P** = parental generation, **F₁/F₂** = first/second filial generations; **Capital letter** = dominant allele (**T**), **lowercase** = recessive allele (**t**).',
      '**Blood Group Codominance:** Alleles **Iᴬ** and **Iᴮ** are codominant to each other and completely dominant over **i** (**O** is **ii**; **AB** is **IᴬIᴮ**).',
      '**Photosynthesis Net Equation:** **6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂** (light + chlorophyll); **Aerobic Respiration:** **C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + 38 ATP**.',
    ],
    dataTables: [
      '**1. Five Kingdoms Distinguishing Key:** Monera (**prokaryote, no nuclear membrane**), Protista (**unicellular eukaryote**), Fungi (**chitin wall, glycogen, saprophytic**), Plantae (**cellulose wall, starch, chlorophyll**), Animalia (**no cell wall, glycogen, heterotrophic**).',
      '**2. Food Tests Quick Matrix:**',
      '• **Starch:** Iodine solution → **Blue-black**.',
      '• **Reducing Sugar (glucose/maltose):** Benedict’s/Fehling’s + heat → **Brick-red precipitate**.',
      '• **Non-reducing Sugar (sucrose):** Boil with dil. HCl first, neutralise with NaOH, then Benedict’s + heat → **Brick-red**.',
      '• **Protein:** Biuret test (NaOH + dil. CuSO₄) → **Violet / Purple**; Millon’s + heat → **Brick-red**.',
      '• **Lipids:** Sudan III → **Red stain**; Translucent grease spot on paper.',
      '**3. Vertebrate Hearts & Thermoregulation:** Fish (**2 chambers, cold**), Amphibians (**3 chambers, cold**), Reptiles (**3 chambers, cold — EXCEPT Crocodile = 4 chambers!**), Birds & Mammals (**4 chambers, warm-blooded/homoiothermic**).',
    ],
    glossary: [
      ['Active Transport', 'Movement of ions or molecules across a membrane against a concentration gradient using **ATP energy** and carrier proteins.'],
      ['Allele', 'Alternative form of the same gene occupying identical loci on homologous chromosomes.'],
      ['Haemolysis vs Plasmolysis', 'Bursting of animal cells in hypotonic solution (haemolysis) vs shrinkage of plant protoplasm away from the cell wall in hypertonic solution (plasmolysis).'],
      ['Osmosis', 'Net movement of water molecules from higher water potential (dilute solution) to lower water potential (concentrated solution) across a selectively permeable membrane.'],
      ['Transpiration vs Guttation', 'Loss of water vapour via stomata/lenticels/cuticle (transpiration) vs exudation of liquid droplets from hydathodes at leaf tips (guttation).'],
    ],
  },
};

const DEFAULT_PROFILE: SubjectReferenceProfile = {
  tradition: 'Classroom-Grade Nigerian SS1–SS3 & UTME Textbook Standard',
  constantsAndSymbols: [
    '**Chapter Numbering:** Sections follow strict numerical hierarchy (**1.1, 1.2, 2.1**) so foundational definitions always precede complex applications.',
    '**UTME Scoring & Accuracy Standard:** Master conceptual definitions first, then verify every calculation or textual inference against official JAMB IBASS criteria.',
    '**Nigerian Context Notation:** Monetary amounts use Nigerian Naira (**₦**), statutory references cite Nigerian institutions (1999 Constitution, CBN, NAFDAC, ECOWAS, AU, CAMA 2020) alongside universal principles.',
  ],
  dataTables: [
    '**Study Progression Checklist (Per Chapter):**',
    '• **Stage 1 — Concept Mastery:** Read definitions, derivations, and classifications carefully from first principles.',
    '• **Stage 2 — Worked Examples:** Cover the solution, attempt each example independently, then verify every intermediate step.',
    '• **Stage 3 — Graded Exercises & CBT Check:** Complete theory prompts and score **at least 15/20 (75%)** on the interactive chapter mastery test before advancing.',
  ],
  glossary: [
    ['IBASS', 'JAMB Integrated Brochure and Syllabus System — the official syllabus mapping every examinable UTME topic and objective.'],
    ['WAEC / NECO Crossover', 'Structured theory and application depth preparing SS1–SS3 learners for both essay papers and UTME Computer-Based Tests.'],
  ],
};

function cleanHeading(raw: string): string {
  return raw.replace(/^[0-9]+[.:]\s*/, '').replace(/^[A-Z]:\s*/, '').trim();
}

export function buildSubjectFrontMatterLesson(
  subjectId: string,
  subjectName: string,
  topics: StoredSyllabusTopic[],
  subjectLessons: StoredLesson[],
  now: string,
): StoredLesson {
  const profile = SUBJECT_PROFILES[subjectId] ?? DEFAULT_PROFILE;

  // Map topics to ordered chapter numbers (skipping front/back matter themselves)
  const sortedChapters = [...subjectLessons]
    .filter((l) => !l.id.startsWith('les-front-') && !l.id.startsWith('les-back-'))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const chapterNumberByTopicId = new Map<string, { num: number; title: string }>();
  sortedChapters.forEach((ch, idx) => {
    if (ch.syllabusTopicId && !chapterNumberByTopicId.has(ch.syllabusTopicId)) {
      chapterNumberByTopicId.set(ch.syllabusTopicId, { num: idx + 1, title: ch.title });
    }
  });

  const sortedTopics = [...topics].sort((a, b) => a.sortOrder - b.sortOrder);
  const crossRefLines = sortedTopics.map((t, idx) => {
    const mapped = chapterNumberByTopicId.get(t.id);
    const chLabel = mapped ? `Chapter ${mapped.num}: **${mapped.title}**` : `Covered in Foundation Chapters`;
    return `• **Syllabus Topic ${idx + 1} (${t.section || 'Core'}):** ${cleanHeading(t.title)} → ${chLabel}`;
  });

  const content =
    `# ${subjectName.toUpperCase()} — PREFACE, SYLLABUS CROSS-REFERENCE & REFERENCE GUIDE\n\n` +
    `**Outline:** How to study, JAMB IBASS syllabus map, symbols and constants\n\n` +
    `## 1. Preface: ${profile.tradition}\n` +
    `This digital textbook is written in the classic Nigerian classroom tradition to serve two closely connected groups of learners simultaneously: **SS1–SS3 students** building step-by-step mastery during school terms, and **UTME candidates** aiming for top percentile scores in JAMB Computer-Based Testing.\n\n` +
    `Unlike thin revision pamphlets that only list bullet points to memorise, every chapter here begins from **first principles**—defining technical terms cleanly when first introduced, explaining **why** each rule, law, or mechanism works, walking through **step-by-step worked examples**, and finishing with **structured theory and UTME practice** plus **20 interactive mastery questions** (requiring **15/20 = 75%** to mark a chapter mastered).\n\n` +
    `**How SS1–SS3 Learners Should Use This Book:** Follow chapters in numerical sequence. Read each numbered subsection slowly with a notebook beside you, copy core laws and definitions in your own words, and solve every worked example on paper before checking the printed steps.\n\n` +
    `**How UTME Candidates Should Use This Book:** Use the JAMB Syllabus Cross-Reference Map below to audit weak syllabus areas. Study the target chapter thoroughly, note every compact UTME Tip, and pass the 20-question chapter mastery test at **75%+** before timing yourself on CBT mock exams.\n\n` +
    `## 2. Official JAMB IBASS Syllabus Cross-Reference Map\n` +
    (crossRefLines.length > 0
      ? crossRefLines.join('\n')
      : `• Every foundational ${subjectName} chapter is sequenced in progressive pedagogical order starting at Chapter 1.`) +
    `\n\n` +
    `## 3. Key to Symbols, Units, Constants & Subject Conventions\n` +
    profile.constantsAndSymbols.join('\n');

  return {
    id: `les-front-${subjectId}`,
    subjectId,
    syllabusTopicId: null,
    topic: 'Front Matter · Study Guide & Syllabus Map',
    title: `Front Matter: Preface, JAMB Syllabus Map & Reference Keys (${subjectName})`,
    summary: `Preface for SS1–SS3 & UTME candidates, complete JAMB IBASS syllabus cross-reference map, and key to symbols/constants for ${subjectName}.`,
    content,
    conceptChecks: [],
    durationMinutes: 10,
    sortOrder: 0,
    createdAt: now,
  };
}

export function buildSubjectBackMatterLesson(
  subjectId: string,
  subjectName: string,
  topics: StoredSyllabusTopic[],
  subjectLessons: StoredLesson[],
  now: string,
): StoredLesson {
  const profile = SUBJECT_PROFILES[subjectId] ?? DEFAULT_PROFILE;

  const sortedChapters = [...subjectLessons]
    .filter((l) => !l.id.startsWith('les-front-') && !l.id.startsWith('les-back-'))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  // Build alphabetical cross-chapter index from chapter titles & subtopics
  const topicById = new Map(topics.map((t) => [t.id, t]));
  const indexEntries: Array<{ term: string; chapterLabel: string }> = [];
  sortedChapters.forEach((ch, idx) => {
    const chNum = idx + 1;
    indexEntries.push({
      term: cleanHeading(ch.title),
      chapterLabel: `Chapter ${chNum}`,
    });
    const matchedTopic = ch.syllabusTopicId ? topicById.get(ch.syllabusTopicId) : undefined;
    if (matchedTopic?.subtopics?.length) {
      matchedTopic.subtopics.slice(0, 3).forEach((sub) => {
        const cleanSub = sub
          .replace(/^(?:\([ivxlcdma-z0-9]+[.)]*\)|[a-z0-9]+[.)])\s*/i, '')
          .replace(/^[,;:.)\s]+/, '')
          .replace(/;$/, '')
          .trim();
        if (cleanSub.length > 3 && cleanSub.length < 75) {
          indexEntries.push({
            term: cleanSub,
            chapterLabel: `Chapter ${chNum} (${cleanHeading(ch.title)})`,
          });
        }
      });
    }
  });

  indexEntries.sort((a, b) => a.term.localeCompare(b.term));
  const uniqueIndex: string[] = [];
  const seen = new Set<string>();
  for (const item of indexEntries) {
    const k = item.term.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    uniqueIndex.push(`• **${item.term}** — ${item.chapterLabel}`);
    if (uniqueIndex.length >= 60) break;
  }

  const glossaryLines = profile.glossary
    .slice()
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([term, def]) => `• **${term}:** ${def}`);

  const content =
    `# ${subjectName.toUpperCase()} — BACK MATTER: DATA TABLES, GLOSSARY & SUBJECT INDEX\n\n` +
    `**Outline:** Reference tables, key glossary, alphabetical chapter index\n\n` +
    `## 1. Quick Data, Rules & Reference Tables\n` +
    profile.dataTables.join('\n') +
    `\n\n` +
    `## 2. Comprehensive ${subjectName} Glossary\n` +
    glossaryLines.join('\n') +
    `\n\n` +
    `## 3. Alphabetical Subject Index\n` +
    uniqueIndex.join('\n');

  return {
    id: `les-back-${subjectId}`,
    subjectId,
    syllabusTopicId: null,
    topic: 'Back Matter · Tables, Glossary & Index',
    title: `Back Matter: Data Tables, Glossary & Subject Index (${subjectName})`,
    summary: `Reference constants/tables, alphabetical technical glossary, and cross-chapter index for ${subjectName}.`,
    content,
    conceptChecks: [],
    durationMinutes: 10,
    sortOrder: 9999,
    createdAt: now,
  };
}
