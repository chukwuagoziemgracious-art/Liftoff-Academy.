import type { StoredLesson } from './seed.ts';

export function getAdvancedUtmeLessons(now: string): StoredLesson[] {
  return [
    {
      id: 'les-eng-3',
      subjectId: 'subj-english',
      topic: 'Oral Forms & Stress',
      title: 'UTME Word Stress, Suffix Rules & Emphatic Stress',
      summary: 'Master predictable English stress shifts (-tion, -ic, -ity, -graphy), noun-verb disyllabic stress pairs, and emphatic contrast logic.',
      content:
        'JAMB Oral English rewards systematic rules rather than guesswork:\n\n' +
        '1. Suffix Attraction Rules (Primary Stress Counted From End):\n' +
        '• Penultimate syllable (-ic, -tion, -sion, -ian): de-mo-CRA-tic, edu-CA-tion, com-PRE-hen-sion.\n' +
        '• Antepenultimate syllable (-ity, -graphy, -logy, -meter, -cy): e-lec-TRI-ci-ty, pho-TOG-ra-phy, bi-OL-o-gy.\n\n' +
        '2. Noun/Adjective vs Verb Stress Pairs:\n' +
        '• Noun/Adjective stresses the FIRST syllable: CON-duct, PRE-sent, EX-port, RE-cord, SUB-ject.\n' +
        '• Verb stresses the SECOND syllable: con-DUCT, pre-SENT, ex-PORT, re-CORD, sub-JECT.\n\n' +
        '3. Emphatic Stress Elimination Method:\n' +
        '• The capitalized word is the NEW or CORRECTED information.\n' +
        '• The right question option MUST replace ONLY that capitalized element with a contrasting alternative while keeping every other word unchanged.\n\n' +
        '4. Tricky Silent Letters & Sound Pairs:\n' +
        '• Silent "b" (subtle, debt, doubt), silent "p" (psalm, psychology, receipt), silent "t" (castle, listen, often).\n' +
        '• Watch voiced /ð/ (breathe, then) vs voiceless /θ/ (breath, cloth, author); voiced /ʒ/ (measure, garage, vision) vs /ʃ/ (pressure, machine).',
      durationMinutes: 25,
      sortOrder: 3,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-eng-3a',
          questionText: 'Which syllable receives primary stress in "photography"?',
          options: ['PHO-to-gra-phy', 'pho-TOG-ra-phy', 'pho-to-GRA-phy', 'pho-to-gra-PHY'],
          correctIndex: 1,
          explanation: 'Words ending in -graphy carry primary stress on the antepenultimate (third-from-last) syllable: pho-TOG-ra-phy.',
        },
        {
          id: 'cc-eng-3b',
          questionText: 'In "The principal praised TOLA yesterday", which question is answered?',
          options: [
            'Did the bursar praise Tola yesterday?',
            'Did the principal punish Tola yesterday?',
            'Did the principal praise Amaka yesterday?',
            'Did the principal praise Tola today?',
          ],
          correctIndex: 2,
          explanation: 'Only TOLA is emphasized, so the matching question replaces TOLA with another name (Amaka) while keeping principal, praised, and yesterday identical.',
        },
      ],
    },
    {
      id: 'les-eng-4',
      subjectId: 'subj-english',
      topic: 'Comprehension & Register',
      title: 'Advanced Register, Idioms & Grammatical Function Traps',
      summary: 'Eliminate distractor traps in UTME cloze passages, subjunctive mood, correlatives, and clause function questions.',
      content:
        'High-scoring SS3 candidates avoid classic UTME English distractors by checking structure first:\n\n' +
        '1. Correlative & Subjunctive Structures:\n' +
        '• "Hardly/Scarcely ... when" vs "No sooner ... than" (never swap "when" and "than").\n' +
        '• "It is high time + subject + past simple" (e.g., "It is high time we left", not "leave").\n' +
        '• "Prefer X to Y" (never "prefer X than Y"); "comply with", "abide by", "congratulate on", "acquiesce in".\n\n' +
        '2. Adverbial vs Adjectival vs Noun Clauses:\n' +
        '• Replace the underlined clause with "something/it": if the sentence still makes sense, it is a Noun Clause (subject, object, or complement).\n' +
        '• If it modifies a noun right before it (introduced by who/which/that), it is an Adjectival Clause.\n' +
        '• If it answers how/when/where/why/although/if, it is an Adverbial Clause.\n\n' +
        '3. Antonym/Synonym Discipline:\n' +
        '• Match BOTH word class (noun/verb/adj/adv) AND register intensity. Eliminate options in the wrong part of speech immediately.',
      durationMinutes: 25,
      sortOrder: 4,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-eng-4a',
          questionText: 'Choose the grammatically accurate completion: "No sooner had the bell rung ___ the candidates filed in."',
          options: ['when', 'than', 'that', 'before'],
          correctIndex: 1,
          explanation: '"No sooner" ALWAYS pairs with "than", whereas "hardly/scarcely" pairs with "when".',
        },
        {
          id: 'cc-eng-4b',
          questionText: 'It is high time the board ___ the delayed timetable.',
          options: ['releases', 'is releasing', 'released', 'has released'],
          correctIndex: 2,
          explanation: '"It is high time + subject" requires the unreal past simple tense ("released") to express urgent overdue action.',
        },
      ],
    },
    {
      id: 'les-math-3',
      subjectId: 'subj-math',
      topic: 'Trigonometry & Exact Surds',
      title: 'Special Angles, Pythagorean Triples & Exact Surds',
      summary: 'Solve trigonometric and algebraic expressions cleanly using exact special angles, CAST quadrants, and Pythagorean triples.',
      content:
        '# SPECIAL ANGLES, PYTHAGOREAN TRIPLES & EXACT SURDS\n\n' +
        '**1. Special Angles (0°, 30°, 45°, 60°, 90°)**\n' +
        '• **sin 30° = cos 60° = 1/2 = 0.5**\n' +
        '• **sin 45° = cos 45° = 1/√2 = √2/2 (≈ 0.707)**\n' +
        '• **sin 60° = cos 30° = √3/2 (≈ 0.866)**\n' +
        '• **tan 30° = 1/√3 = √3/3; tan 45° = 1; tan 60° = √3 (≈ 1.732)**\n' +
        '• **CAST Rule for Obtuse Angles:** sin(180° − θ) = sin θ, cos(180° − θ) = −cos θ, tan(180° − θ) = −tan θ.\n\n' +
        '**2. Common Pythagorean Triples (Instant Right Triangles)**\n' +
        '• **(3, 4, 5)** and multiples (6, 8, 10), (9, 12, 15), (12, 16, 20)\n' +
        '• **(5, 12, 13)**, **(8, 15, 17)**, **(7, 24, 25)**\n' +
        'Whenever a trigonometric ratio like sin θ = 5/13 or an impedance Z = √(R² + X²) uses these numbers, identify the third side immediately.\n\n' +
        '**3. Worked Example**\n' +
        '**Problem:** Evaluate (sin 120° × tan 60°) / cos 30°.\n' +
        '**Step-by-Step Solution:**\n' +
        '1. Replace sin 120° = sin(180° − 60°) = √3/2.\n' +
        '2. Substitute tan 60° = √3 and cos 30° = √3/2.\n' +
        '3. Cancel (√3/2) in numerator and denominator immediately.\n' +
        '**Answer:** √3',
      durationMinutes: 28,
      sortOrder: 3,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-math-3a',
          questionText: 'What is the exact value of cos 150° + sin 30°?',
          options: ['(1 − √3) / 2', '(1 + √3) / 2', '−√3 / 2', '0'],
          correctIndex: 0,
          explanation: 'cos 150° = −cos 30° = −√3/2 and sin 30° = 1/2. Adding gives (1 − √3)/2.',
        },
        {
          id: 'cc-math-3b',
          questionText: 'If θ is acute and sin θ = 8/17, find the exact value of tan θ.',
          options: ['15/17', '8/15', '15/8', '17/8'],
          correctIndex: 1,
          explanation: 'Using the (8, 15, 17) Pythagorean triple, adjacent = 15, so tan θ = opposite/adjacent = 8/15.',
        },
      ],
    },
    {
      id: 'les-math-4',
      subjectId: 'subj-math',
      topic: 'Further-Math UTME Bridge',
      title: 'Matrices, Determinants, Binary Operations & Symmetric Roots',
      summary: 'Master Further-Mathematics-level UTME topics: 2×2 & 3×3 determinants, matrix inverses, identity/inverse elements, and α, β identities.',
      content:
        'Many high-yield UTME Mathematics questions come straight from SS3 Further Mathematics foundations:\n\n' +
        '1. Symmetric Functions of Quadratic Roots:\n' +
        'For ax² + bx + c = 0 with roots α and β:\n' +
        '• α + β = −b/a   and   αβ = c/a\n' +
        '• α² + β² = (α + β)² − 2αβ\n' +
        '• 1/α + 1/β = (α + β)/(αβ)\n' +
        '• α³ + β³ = (α + β)³ − 3αβ(α + β)\n' +
        'Worked Example: If 2x² − 6x + 3 = 0 has roots α, β, find α² + β².\n' +
        'α + β = 6/2 = 3; αβ = 3/2. Thus α² + β² = 3² − 2(3/2) = 9 − 3 = 6.\n\n' +
        '2. Matrices & Determinants:\n' +
        '• For A = [[a, b], [c, d]], det(A) = ad − bc, and A⁻¹ = (1/det(A))[[d, −b], [−c, a]].\n' +
        '• Scaling rule for n×n matrix: det(kA) = kⁿ det(A) (so det(2A) = 4 det(A) for 2×2, and 8 det(A) for 3×3).\n' +
        '• A singular matrix has det(A) = 0.\n\n' +
        '3. Binary Operations (a * b):\n' +
        '• Identity element e satisfies a * e = a (solve for e independent of a).\n' +
        '• Inverse a⁻¹ satisfies a * a⁻¹ = e.',
      durationMinutes: 30,
      sortOrder: 4,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-math-4a',
          questionText: 'If A is a 3×3 matrix with det(A) = 5, find det(2A).',
          options: ['10', '20', '40', '25'],
          correctIndex: 2,
          explanation: 'For an n×n matrix, det(kA) = kⁿ det(A). Here n = 3, k = 2 => 2³ × 5 = 8 × 5 = 40.',
        },
        {
          id: 'cc-math-4b',
          questionText: 'The binary operation a * b = a + b − 4 on real numbers has identity element e = ?',
          options: ['0', '−4', '4', '1'],
          correctIndex: 2,
          explanation: 'Require a * e = a => a + e − 4 = a => e = 4.',
        },
      ],
    },
    {
      id: 'les-math-5',
      subjectId: 'subj-math',
      topic: 'Calculus & Optimization',
      title: 'Advanced Calculus: Chain/Product Rules, Tangents, Extrema & Areas',
      summary: 'Differentiate composite/product functions, solve kinematics rates, classify turning points, and compute definite integrals cleanly.',
      content:
        'Calculus in UTME combines pure algebra with mechanics and geometry:\n\n' +
        '1. Differentiation Rules:\n' +
        '• Chain Rule: d/dx[(ax + b)ⁿ] = a·n(ax + b)ⁿ⁻¹.\n' +
        '• Product Rule: d/dx(uv) = u(dv/dx) + v(du/dx); Quotient Rule: (v·u′ − u·v′)/v².\n' +
        '• Trig Derivatives: d/dx(sin ax) = a cos ax; d/dx(cos ax) = −a sin ax.\n\n' +
        '2. Tangents, Normals & Turning Points:\n' +
        '• Gradient of tangent at x₀ is m = dy/dx|_{x₀}; gradient of normal is −1/m.\n' +
        '• Turning points occur where dy/dx = 0; minimum if d²y/dx² > 0, maximum if d²y/dx² < 0.\n\n' +
        '3. Integration & Area Under Curves:\n' +
        '• ∫(ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / [a(n + 1)] + C (n ≠ −1).\n' +
        '• Worked Example: Find the area bounded by y = 3x², the x-axis, x = 1 and x = 3.\n' +
        '∫₁³ 3x² dx = [x³]₁³ = 27 − 1 = 26 sq. units.',
      durationMinutes: 30,
      sortOrder: 5,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-math-5a',
          questionText: 'What is the gradient of the normal to y = x³ − 2x at x = 1?',
          options: ['1', '−1', '−1/3', '3'],
          correctIndex: 1,
          explanation: 'dy/dx = 3x² − 2. At x = 1, tangent gradient m = 3(1) − 2 = 1. Normal gradient = −1/m = −1.',
        },
        {
          id: 'cc-math-5b',
          questionText: 'Evaluate ∫₀² (4x − 1) dx.',
          options: ['4', '6', '7', '8'],
          correctIndex: 1,
          explanation: '[2x² − x]₀² = (2(4) − 2) − 0 = 6.',
        },
      ],
    },
    {
      id: 'les-math-6',
      subjectId: 'subj-math',
      topic: 'Coordinate Geometry & Combinatorics',
      title: 'Circles, Perpendicular Lines, Permutations & Conditional Probability',
      summary: 'Master Further-Math coordinate geometry (circle centres/radii, line division) and tough permutation/combination restrictions.',
      content:
        '1. Circles & Straight Lines:\n' +
        '• General circle x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius r = √(g² + f² − c).\n' +
        '• Point dividing segment AB internally in ratio m : n is ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).\n' +
        '• Perpendicular distance from (x₀, y₀) to Ax + By + C = 0 is |Ax₀ + By₀ + C| / √(A² + B²).\n\n' +
        '2. Permutations & Combinations:\n' +
        '• Identical letters: divide n! by factorials of repeated letters (e.g., BANANA = 6!/(3!2!) = 60).\n' +
        '• Circular arrangements of n distinct objects: (n − 1)!.\n' +
        '• "Always together" constraint: tie the group as 1 block, permute blocks, then multiply by internal permutations.\n\n' +
        '3. Probability Without Replacement:\n' +
        'Multiply sequential probabilities reducing BOTH numerator and denominator when items are not replaced.',
      durationMinutes: 28,
      sortOrder: 6,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-math-6a',
          questionText: 'Find the centre and radius of the circle x² + y² − 6x + 8y − 11 = 0.',
          options: [
            'Centre (3, −4), radius 6',
            'Centre (−3, 4), radius 6',
            'Centre (3, −4), radius √14',
            'Centre (6, −8), radius 6',
          ],
          correctIndex: 0,
          explanation: '2g = −6 => g = −3; 2f = 8 => f = 4; c = −11. Centre (−g, −f) = (3, −4), r = √(9 + 16 − (−11)) = √36 = 6.',
        },
      ],
    },
    {
      id: 'les-phy-3',
      subjectId: 'subj-physics',
      topic: 'Mechanics, Calorimetry & Waves',
      title: 'UTME Physics Calculations: Projectiles, Equilibrium, SHM & Harmonics',
      summary: 'Solve multi-step mechanics, pulleys, calorimetry, and standing-wave problems step-by-step using g = 10 m/s².',
      content:
        '# PHYSICS CALCULATIONS: PROJECTILES, CALORIMETRY & WAVES\n\n' +
        'Over 75% of UTME Physics tests multi-step numerical problem-solving with clean unit discipline:\n\n' +
        '**1. Projectiles & Inclined Planes**\n' +
        '• Use g = 10 m/s², T = (2u sin θ)/g, H = (u² sin² θ)/(2g), R = (u² sin 2θ)/g.\n' +
        '• On an incline of angle θ: parallel component = mg sin θ, normal reaction N = mg cos θ, limiting friction F = μmg cos θ.\n\n' +
        '**2. Calorimetry & Mixtures**\n' +
        '• Heat lost by hot body = Heat gained by cold body + calorimeter: m₁c₁(θ₁ − θ) = m₂c₂(θ − θ₂) + m_c c_c(θ − θ₂).\n' +
        '• Always include latent heat mL when melting ice (0°C) or condensing steam (100°C).\n\n' +
        '**3. Standing Waves & Resonance Tubes**\n' +
        '• Closed pipe harmonics (odd only): fₙ = (2k − 1)v / (4L) -> f₁ : f₂ : f₃ = 1 : 3 : 5.\n' +
        '• Open pipe & stretched string harmonics (all integers): fₙ = nv / (2L) -> f₁ : f₂ : f₃ = 1 : 2 : 3.\n\n' +
        '**Worked Example:** A projectile is launched at 40 m/s at 30° to the horizontal (g = 10 m/s²). Find maximum height H.\n' +
        'H = (40² × sin² 30°) / (2 × 10) = (1600 × 1/4) / 20 = 400 / 20 = **20 m**.',
      durationMinutes: 28,
      sortOrder: 3,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-phy-3a',
          questionText: 'A stone is thrown at 20 m/s at 30° to the horizontal (g = 10 m/s²). Calculate its time of flight.',
          options: ['1 s', '2 s', '4 s', '2√3 s'],
          correctIndex: 1,
          explanation: 'T = (2u sin θ)/g = (2 × 20 × 0.5)/10 = 20/10 = 2 s.',
        },
        {
          id: 'cc-phy-3b',
          questionText: 'If the fundamental frequency of a closed organ pipe is 120 Hz, what is the frequency of its first overtone?',
          options: ['240 Hz', '360 Hz', '480 Hz', '60 Hz'],
          correctIndex: 1,
          explanation: 'Closed pipes produce odd harmonics only (1 : 3 : 5). First overtone = 3f₀ = 3 × 120 = 360 Hz.',
        },
      ],
    },
    {
      id: 'les-phy-4',
      subjectId: 'subj-physics',
      topic: 'Optics, Circuits & AC Impedance',
      title: 'Curved Optics Sign Convention, Capacitors, AC Impedance & Modern Physics',
      summary: 'Eliminate sign errors in lenses/mirrors, solve capacitor & resistor networks, RLC impedance, and photoelectric equations.',
      content:
        '1. Optics Real-Is-Positive Convention:\n' +
        '• Converging lens / concave mirror: f > 0. Diverging lens / convex mirror: f < 0.\n' +
        '• Virtual image: v < 0 (magnification m = |v|/u, upright). Real image: v > 0 (inverted).\n' +
        '• 1/f = 1/u + 1/v => v = uf / (u − f) (fast mental shortcut!).\n\n' +
        '2. Capacitors vs Resistors:\n' +
        '• Resistors: Series adds (R₁ + R₂); Parallel uses reciprocals.\n' +
        '• Capacitors: Parallel adds (C₁ + C₂); Series uses reciprocals! Energy E = ½CV² = ½QV = Q²/(2C).\n\n' +
        '3. AC Circuits & Transformers:\n' +
        '• Impedance Z = √(R² + (X_L − X_C)²); use Pythagorean triples (3,4,5) or (6,8,10) for instant Z.\n' +
        '• Power factor cos φ = R / Z; True power P = IV cos φ.\n\n' +
        '4. Nuclear & Photoelectric Equations:\n' +
        '• N = N₀(1/2)ⁿ where n = t / T_{1/2}. Keep powers of 2 handy (2, 4, 8, 16, 32, 64).',
      durationMinutes: 30,
      sortOrder: 4,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-phy-4a',
          questionText: 'An RLC series circuit has R = 6 Ω, X_L = 12 Ω, X_C = 4 Ω connected to a 50 V rms AC supply. Find the impedance Z.',
          options: ['10 Ω', '14 Ω', '22 Ω', '8 Ω'],
          correctIndex: 0,
          explanation: 'Net reactance X = 12 − 4 = 8 Ω. Using the (6, 8, 10) triple: Z = √(6² + 8²) = 10 Ω.',
        },
        {
          id: 'cc-phy-4b',
          questionText: 'A radioactive isotope has half-life 4 days. What fraction remains undecayed after 16 days?',
          options: ['1/4', '1/8', '1/16', '15/16'],
          correctIndex: 2,
          explanation: 'n = 16 / 4 = 4 half-lives. Remaining fraction = (1/2)⁴ = 1/16.',
        },
      ],
    },
    {
      id: 'les-chem-3',
      subjectId: 'subj-chemistry',
      topic: 'Electrochemistry, Equilibria & Organic',
      title: 'Faraday Electrolysis, Hess Cycles, Le Chatelier & Organic Mechanisms',
      summary: 'Master Faraday calculations (Q = It), K_c equilibrium shifts, volumetric back-titration, and SS3 organic reaction pathways.',
      content:
        '1. Faraday’s Laws Without Calculator Traps:\n' +
        '• Q = I × t (t MUST be in seconds!). Moles of electrons = Q / 96500.\n' +
        '• Mass deposited m = (M × I × t) / (n × 96500), where n is ion valency (Ag⁺: 1, Cu²⁺: 2, Al³⁺: 3).\n' +
        '• Same Q in series: moles deposited ∝ 1 / valency (e.g., 1 mol Ag : 0.5 mol Cu : 1/3 mol Al).\n\n' +
        '2. Chemical Equilibrium & Rates:\n' +
        '• Catalysts lower activation energy (E_a) for BOTH forward and backward paths equally—they speed up equilibrium attainment WITHOUT shifting K_c or yield.\n' +
        '• Pressure changes shift equilibrium ONLY if Δn(gas) ≠ 0.\n\n' +
        '3. Organic Chemistry Distinctions:\n' +
        '• Oxidation: 1° alkanol -> alkanal -> alkanoic acid; 2° alkanol -> alkanone; 3° alkanol resists K₂Cr₂O₇/H⁺ oxidation.\n' +
        '• Tollen’s/Fehling’s positive for alkanals, negative for alkanones.',
      durationMinutes: 26,
      sortOrder: 3,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-chem-3a',
          questionText: 'What mass of copper (Cu = 64 g/mol) is deposited by passing 0.5 Faraday of electricity through CuSO₄(aq)?',
          options: ['64 g', '32 g', '16 g', '8 g'],
          correctIndex: 2,
          explanation: 'Cu²⁺ + 2e⁻ -> Cu needs 2 Faradays for 64 g (so 1 F deposits 32 g). Therefore 0.5 F deposits 16 g.',
        },
        {
          id: 'cc-chem-3b',
          questionText: 'Which alkanol yields a ketone (alkanone) on mild oxidation with acidified dichromate?',
          options: ['Propan-1-ol', 'Propan-2-ol', '2-methylpropan-2-ol', 'Ethanol'],
          correctIndex: 1,
          explanation: 'Secondary (2°) alkanols oxidize to alkanones (ketones). Propan-2-ol is a 2° alkanol giving propanone.',
        },
      ],
    },
    {
      id: 'les-chem-4',
      subjectId: 'subj-chemistry',
      topic: 'Stoichiometry, Gas Laws & pH',
      title: 'Volumetric Titration, Ideal Gas Conversions & Strong/Weak pH Calculations',
      summary: 'Perform exact mole-ratio titrations (C_a V_a / C_b V_b = n_a / n_b), Graham diffusion ratios, and mental pH logs.',
      content:
        '1. Titration Formula (Cancel First!):\n' +
        '• (C_a × V_a) / (C_b × V_b) = n_a / n_b. For H₂SO₄ + 2NaOH -> Na₂SO₄ + 2H₂O, n_a/n_b = 1/2!\n\n' +
        '2. Gas Laws & Graham’s Law of Diffusion:\n' +
        '• r₁ / r₂ = √(M₂ / M₁) = t₂ / t₁ (equal volumes take longer for denser gases!).\n' +
        '• Example: SO₂ (M = 64) vs CH₄ (M = 16): rate ratio CH₄ : SO₂ = √(64/16) = 2 : 1.\n\n' +
        '3. pH Without a Log Table:\n' +
        '• pH = −log₁₀[H⁺]. For 0.005 M H₂SO₄ (dibasic!): [H⁺] = 2 × 0.005 = 0.01 = 10⁻² M => pH = 2.\n' +
        '• Every 10× dilution of a strong acid increases pH by 1 unit (up to 7).',
      durationMinutes: 25,
      sortOrder: 4,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-chem-4a',
          questionText: 'What is the pH of a 0.005 mol/dm³ aqueous solution of H₂SO₄ (assuming complete dissociation)?',
          options: ['1', '2', '3', '2.3'],
          correctIndex: 1,
          explanation: 'H₂SO₄ yields 2 H⁺ per formula unit, so [H⁺] = 2 × 0.005 = 0.01 = 10⁻² mol/dm³, giving pH = 2.',
        },
      ],
    },
    {
      id: 'les-bio-3',
      subjectId: 'subj-biology',
      topic: 'SS3 Genetics, Ecology & Physiology',
      title: 'Dihybrid Crosses, Osmoregulation, Synapse Transmission & Ecological Succession',
      summary: 'Tackle tough SS3 UTME Biology topics: blood group codominance, nephron reabsorption, action potentials, and trophic energy.',
      content:
        '1. Non-Mendelian & Sex-Linked Genetics:\n' +
        '• ABO blood groups show both multiple alleles (I^A, I^B, i) and codominance (I^A I^B).\n' +
        '• Dihybrid F2 phenotypic ratio is 9:3:3:1 when genes assort independently.\n' +
        '• X-linked recessive traits pass from carrier mother (X^H X^h) to 50% of sons.\n\n' +
        '2. Nephron & Homeostasis:\n' +
        '• Ultrafiltration occurs at the Bowman’s capsule; selective reabsorption of ALL glucose & amino acids occurs at the proximal convoluted tubule.\n' +
        '• ADH increases water permeability of collecting ducts when blood osmolarity rises.\n\n' +
        '3. Ecological Pyramids:\n' +
        '• Pyramid of energy is ALWAYS upright (~10% trophic transfer); pyramids of numbers/biomass can be inverted (e.g., parasites on one tree).',
      durationMinutes: 25,
      sortOrder: 3,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-bio-3a',
          questionText: 'A woman of blood group A (heterozygous) marries a man of blood group B (heterozygous). What proportion of their children can be blood group O?',
          options: ['0%', '25%', '50%', '75%'],
          correctIndex: 1,
          explanation: 'Cross I^A i × I^B i yields I^A I^B, I^A i, I^B i, and ii — so 1 in 4 (25%) is blood group O (ii).',
        },
      ],
    },
    {
      id: 'les-bio-4',
      subjectId: 'subj-biology',
      topic: 'Photosynthesis, Respiration & Evolution',
      title: 'Light vs Dark Reactions, Krebs Cycle ATP Yield & Evidences of Evolution',
      summary: 'Contrast cyclic/non-cyclic photophosphorylation, aerobic vs anaerobic respiration, and Darwin vs Lamarck evolutionary theory.',
      content:
        '1. Photosynthesis Two Stages:\n' +
        '• Light-dependent stage (thylakoid grana): photolysis of water produces O₂, ATP, and NADPH.\n' +
        '• Calvin cycle / Dark stage (stroma): fixes CO₂ into glucose using ATP and NADPH.\n\n' +
        '2. Cellular Respiration:\n' +
        '• Glycolysis (cytoplasm, anaerobic): 1 glucose -> 2 pyruvate + net 2 ATP.\n' +
        '• Krebs cycle + electron transport (mitochondria, aerobic): total ~36–38 ATP.\n\n' +
        '3. Evolution & Adaptation:\n' +
        '• Homologous organs (pentadactyl limb in whale/bat/human) prove divergent evolution from common ancestry.\n' +
        '• Analogous organs (insect wing vs bird wing) show convergent evolution.',
      durationMinutes: 24,
      sortOrder: 4,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-bio-4a',
          questionText: 'Where in the chloroplast does carbon(IV) oxide fixation occur during the Calvin cycle?',
          options: ['Thylakoid lumen', 'Stroma', 'Outer membrane', 'Cristae'],
          correctIndex: 1,
          explanation: 'Light reactions occur on thylakoid grana membranes; the dark stage (Calvin cycle) occurs in the fluid stroma.',
        },
      ],
    },
    {
      id: 'les-gov-1',
      subjectId: 'subj-government',
      topic: 'Constitutions & Pre-Colonial Systems',
      title: 'Nigerian Constitutional Milestones (1914–1999) & Pre-Colonial Polities',
      summary: 'Compare Clifford, Richards, Macpherson, Lyttelton, Independence, Republican, and Presidential constitutions plus Hausa-Fulani, Yoruba, and Igbo structures.',
      content:
        'UTME Government demands exact attribution of constitutional reforms and institutional checks:\n\n' +
        '1. Colonial Constitutions:\n' +
        '• 1922 Clifford: Elective principle (Lagos & Calabar); first political parties (NNDP).\n' +
        '• 1946 Richards: Regionalism (North, West, East) & North-South integration.\n' +
        '• 1951 Macpherson: Quasi-federalism, wide grassroot consultations.\n' +
        '• 1954 Lyttelton: True federalism, division of Exclusive/Concurrent lists, regional premiers.\n\n' +
        '2. Post-Independence Shifts:\n' +
        '• 1963 Republican: Privy Council abolished, Supreme Court highest court, Ceremonial President.\n' +
        '• 1979 Presidential: Executive President, bicameral National Assembly, strict separation of powers.\n\n' +
        '3. Pre-Colonial Polities:\n' +
        '• Hausa-Fulani Emirate: Centralized theocracy under Emir; Sharia law, Alkali courts.\n' +
        '• Oyo Empire: Checks and balances (Alaafin vs Oyomesi led by Bashorun vs Ogboni cult).\n' +
        '• Igbo Acephalous System: Decentralized village democracy (Ohanaeze, Ofo title holders, age grades).',
      durationMinutes: 26,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-gov-1a',
          questionText: 'Which Nigerian constitution established true federalism with Exclusive and Concurrent legislative lists?',
          options: ['Clifford 1922', 'Richards 1946', 'Macpherson 1951', 'Lyttelton 1954'],
          correctIndex: 3,
          explanation: 'The 1954 Lyttelton Constitution formally introduced federalism, separating Exclusive and Concurrent legislative powers.',
        },
      ],
    },
    {
      id: 'les-gov-2',
      subjectId: 'subj-government',
      topic: 'Foreign Policy & International Organizations',
      title: 'ECOWAS, African Union, UNO Organs & Nigeria’s Foreign Policy Shifts',
      summary: 'Distinguish organs of UNO, AU, ECOWAS, Commonwealth, and Nigeria’s Non-Aligned and Afrocentric diplomacy since 1960.',
      content:
        '1. United Nations Organization (UNO) Organs:\n' +
        '• General Assembly (deliberative, all members), Security Council (15 members: 5 permanent with veto power — USA, UK, France, Russia, China), ICJ (The Hague), ECOSOC, Secretariat.\n\n' +
        '2. African Union (AU) & ECOWAS:\n' +
        '• OAU (1963) transitioned to AU (2002, Durban) to prioritize economic integration and intervention against unconstitutional changes.\n' +
        '• ECOWAS (Treaty of Lagos, May 28, 1975) promotes free trade/movement in West Africa; ECOMOG peacekeeping.\n\n' +
        '3. Nigeria’s Foreign Policy Core Principle:\n' +
        '• Africa as the centrepiece of Nigeria’s foreign policy, Technical Aid Corps (TAC), non-alignment during Cold War.',
      durationMinutes: 24,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-gov-2a',
          questionText: 'Which United Nations organ holds five permanent veto-wielding members?',
          options: ['General Assembly', 'Security Council', 'Trusteeship Council', 'ECOSOC'],
          correctIndex: 1,
          explanation: 'The UN Security Council comprises 5 permanent veto powers (USA, UK, France, Russia, China) and 10 elected non-permanent members.',
        },
      ],
    },
    {
      id: 'les-eco-1',
      subjectId: 'subj-economics',
      topic: 'Elasticity, Cost Curves & Multiplier',
      title: 'Quantitative Economics: Elasticity, Marginal Analysis, GDP & Multiplier',
      summary: 'Calculate PED/YED/XED, profit maximization (MC = MR), national income identities, and the Keynesian multiplier step-by-step.',
      content:
        '# QUANTITATIVE ECONOMICS\n\n' +
        '**1. Elasticity & Revenue**\n' +
        '• PED = (%ΔQ) / (%ΔP). If |PED| > 1 (elastic), cutting price RAISES total revenue.\n' +
        '• Cross-price elasticity (XED) > 0 => substitutes; XED < 0 => complements.\n\n' +
        '2. Cost & Market Structure Rules:\n' +
        '• TC = TFC + TVC; MC = ΔTC / ΔQ; AC = AFC + AVC. MC cuts AC and AVC at their minimums.\n' +
        '• Profit is maximized where MC = MR and MC is rising.\n' +
        '• Perfect competition long-run equilibrium: P = MR = MC = minimum AC (normal profit only).\n\n' +
        '3. Keynesian Multiplier:\n' +
        '• k = 1 / (1 − MPC) = 1 / MPS. If MPC = 0.8, k = 1/0.2 = 5 -> ₦20m new investment yields ₦100m income rise.',
      durationMinutes: 25,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-eco-1a',
          questionText: 'If Marginal Propensity to Consume (MPC) is 0.75, an injection of ₦40 million raises equilibrium national income by:',
          options: ['₦53.3 million', '₦120 million', '₦160 million', '₦300 million'],
          correctIndex: 2,
          explanation: 'k = 1 / (1 − 0.75) = 1 / 0.25 = 4. Income increase = 4 × ₦40m = ₦160 million.',
        },
      ],
    },
    {
      id: 'les-eco-2',
      subjectId: 'subj-economics',
      topic: 'Money, Banking & International Trade',
      title: 'CBN Monetary Policy Tools, Inflation Control & Terms of Trade',
      summary: 'Distinguish Open Market Operations (OMO), Bank Rate, Cash Reserve Ratio, Balance of Payments, and comparative advantage.',
      content:
        '1. Central Bank (CBN) Quantitative Instruments:\n' +
        '• To curb demand-pull inflation: CBN SELLS treasury bills via OMO, RAISES Cash Reserve Ratio (CRR), and RAISES Monetary Policy Rate (MPR) to shrink commercial bank credit creation.\n' +
        '• Money multiplier = 1 / r (where r is reserve ratio).\n\n' +
        '2. International Trade & Payments:\n' +
        '• Terms of Trade = (Export Price Index / Import Price Index) × 100.\n' +
        '• Balance of Trade covers visible goods only; Balance of Payments records ALL visible, invisible, and capital transactions.',
      durationMinutes: 24,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-eco-2a',
          questionText: 'To combat rising inflation, which Central Bank action contracts commercial bank lending?',
          options: [
            'Lowering the Cash Reserve Ratio',
            'Buying government bonds in Open Market Operations',
            'Selling government treasury bills in Open Market Operations',
            'Reducing the Monetary Policy Rate',
          ],
          correctIndex: 2,
          explanation: 'Selling securities absorbs excess bank reserves, reducing commercial banks’ capacity to create credit.',
        },
      ],
    },
    {
      id: 'les-lit-1',
      subjectId: 'subj-literature',
      topic: 'Prosody, Figures & Unseen Analysis',
      title: 'UTME Literature Appreciation: Metre, Rhyme, Tone & Dramatic Techniques',
      summary: 'Scan iambic/trochaic metre, distinguish synecdoche from metonymy, and evaluate unseen poetry and dramatic irony.',
      content:
        'Beyond set texts, JAMB Literature tests technical mastery of Literary Principles and Unseen Appreciation:\n\n' +
        '1. Prosody & Rhythm:\n' +
        '• Iamb (da-DUM), Trochee (DUM-da), Anapaest (da-da-DUM), Dactyl (DUM-da-da).\n' +
        '• Shakespearean sonnet: 14 lines of iambic pentameter (ABAB CDCD EFEF GG); Petrarchan: octave (ABBAABBA) + sestet (CDECDE/CDCDCD) with a volta.\n\n' +
        '2. High-Frequency Distinctions:\n' +
        '• Metonymy (associated symbol: "The Crown" for monarchy) vs Synecdoche (part for whole: "all hands on deck").\n' +
        '• Oxymoron (adjacent opposites: "bitter sweet") vs Paradox (contradictory statement hiding truth).\n' +
        '• Dramatic irony (audience knows crucial truth character ignores) vs Verbal irony.',
      durationMinutes: 22,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-lit-1a',
          questionText: '"The pen is mightier than the sword" chiefly exemplifies which figure of speech?',
          options: ['Synecdoche', 'Metonymy', 'Oxymoron', 'Apostrophe'],
          correctIndex: 1,
          explanation: 'Both "pen" (writing/ideas) and "sword" (military force) stand by close association for concepts rather than literal parts, making this metonymy.',
        },
      ],
    },
    {
      id: 'les-lit-2',
      subjectId: 'subj-literature',
      topic: 'Tragedy, Narrative Viewpoint & Verse Forms',
      title: 'Aristotelian Tragedy, Narrative Point of View & Poetic Genres',
      summary: 'Master hamartia, catharsis, anagnorisis, third-person omniscient vs limited narration, and elegy/ode/ballad distinctions.',
      content:
        '1. Classical Drama Concepts:\n' +
        '• Hamartia (tragic flaw), Hubris (excessive pride), Peripeteia (reversal of fortune), Anagnorisis (moment of tragic recognition), Catharsis (purgation of pity and fear).\n\n' +
        '2. Poetic Forms:\n' +
        '• Elegy: mournful poem lamenting death; Ode: lofty lyric addressing a person/object; Ballad: narrative folk poem in quatrains; Dramatic Monologue: single speaker revealing character to a silent listener.',
      durationMinutes: 22,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-lit-2a',
          questionText: 'In Aristotelian tragedy, the sudden realization by the hero of the true nature of their actions is:',
          options: ['Catharsis', 'Hamartia', 'Anagnorisis', 'Denouement'],
          correctIndex: 2,
          explanation: 'Anagnorisis is the critical moment of recognition/discovery in a tragedy.',
        },
      ],
    },
    {
      id: 'les-geo-1',
      subjectId: 'subj-geography',
      topic: 'Map Work, Time Zones & Geomorphology',
      title: 'Scale Conversions, Gradient, Local Time & Tropical Landforms',
      summary: 'Calculate RF map area conversions, slope gradients (1 in x), longitude time differences, and fluvial/coastal landforms mentally.',
      content:
        '# MAP WORK, TIME ZONES & GEOMORPHOLOGY\n\n' +
        '**1. Map & Time Calculations**\n' +
        '• 15° longitude = 1 hour (1° = 4 minutes). Moving East adds time (+); moving West subtracts time (−).\n' +
        '• Gradient = Vertical Interval (VI) / Horizontal Equivalent (HE) in identical units, simplified to 1 : n.\n' +
        '• Area scale = (Linear RF scale)². On 1:50,000 (1 cm = 0.5 km), 1 cm² on map = 0.25 km² on ground.\n\n' +
        '**2. Physical & Regional Geography**\n' +
        '• River processes: Upper course (V-shaped valley, potholes, waterfalls), Middle (meanders, river cliffs), Lower (ox-bow lakes, levees, deltas).\n' +
        '• Köppen climates in Nigeria & ECOWAS trade integration.',
      durationMinutes: 24,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-geo-1a',
          questionText: 'On a 1:50,000 map, a rectangular farmland measures 4 cm by 3 cm. What is its actual ground area in km²?',
          options: ['3 km²', '6 km²', '12 km²', '0.75 km²'],
          correctIndex: 0,
          explanation: 'At 1:50,000, 1 cm = 0.5 km. Ground dimensions = (4 × 0.5) km × (3 × 0.5) km = 2 × 1.5 = 3 km².',
        },
      ],
    },
    {
      id: 'les-geo-2',
      subjectId: 'subj-geography',
      topic: 'Weather, Climate & Nigerian Regions',
      title: 'Lapse Rates, Köppen Climate Classification & Nigerian Vegetation Belts',
      summary: 'Compute environmental lapse rates, rainfall graphs, Sahel/Sudan/Guinea savanna transitions, and Nigeria’s mineral belts.',
      content:
        '1. Temperature & Altitude Calculations:\n' +
        '• Normal environmental lapse rate ≈ 6.5°C per 1,000 m ascent.\n' +
        '• Diurnal temperature range = Max − Min; Mean annual rainfall = sum of 12 monthly totals.\n\n' +
        '2. Nigerian Vegetation & Drainage:\n' +
        '• South-to-North sequence: Mangrove Swamp -> Tropical Rainforest -> Derived Savanna -> Guinea Savanna -> Sudan Savanna -> Sahel Savanna.\n' +
        '• Kainji Dam (Niger), Shiroro (Kaduna), Jebba (Niger).',
      durationMinutes: 22,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-geo-2a',
          questionText: 'As you travel northward in Nigeria away from the Gulf of Guinea, which savanna belt immediately succeeds the Guinea Savanna?',
          options: ['Sahel Savanna', 'Sudan Savanna', 'Mangrove Swamp', 'Tropical Rainforest'],
          correctIndex: 1,
          explanation: 'Northward progression moves from Guinea Savanna -> Sudan Savanna -> Sahel Savanna.',
        },
      ],
    },
    {
      id: 'les-agr-1',
      subjectId: 'subj-agric',
      topic: 'Soil Fertility, Agronomy & Farm Math',
      title: 'Plant Population, Fertilizer Calculations, Soil Science & Livestock Health',
      summary: 'Compute seed rates, NPK nutrient weights, plant population per hectare, Mendel breeding crosses, and farm depreciation.',
      content:
        '# SOIL FERTILITY, AGRONOMY & FARM CALCULATIONS\n\n' +
        '**1. Agronomic Calculations**\n' +
        '• 1 hectare = 10,000 m².\n' +
        '• Plant population = (Area in m²) / (Inter-row spacing × Intra-row spacing) × seeds per stand.\n' +
        '• **Worked Example:** Maize at 0.8 m × 0.5 m (0.4 m²/stand), 2 seeds/stand on 1 ha => (10,000 / 0.4) × 2 = **50,000 plants**.\n' +
        '• NPK 15:15:15 fertilizer contains 15% N, 15% P₂O₅, 15% K₂O -> 100 kg bag supplies 15 kg of each nutrient.\n\n' +
        '**2. Soil & Animal Production**\n' +
        '• Distinguish soil texture (irreversible mineral particle proportions) from soil structure (crumb/platy/blocky aggregation).\n' +
        '• Ruminant stomach order: Rumen -> Reticulum -> Omasum -> Abomasum (true stomach).',
      durationMinutes: 24,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-agr-1a',
          questionText: 'How many 50 kg bags of NPK 20:10:10 fertilizer are needed to supply 80 kg of Nitrogen to a 1-hectare maize plot?',
          options: ['4 bags', '8 bags', '16 bags', '2 bags'],
          correctIndex: 1,
          explanation: 'Each 50 kg bag of NPK 20:10:10 supplies 20% × 50 kg = 10 kg of N. To supply 80 kg N requires 80 / 10 = 8 bags.',
        },
      ],
    },
    {
      id: 'les-agr-2',
      subjectId: 'subj-agric',
      topic: 'Agricultural Economics & Crop Protection',
      title: 'Farm Depreciation, Demand/Supply Elasticity & Pest Management',
      summary: 'Compute straight-line tractor depreciation, net farm profit, causal pathogens (fungi/virus/bacteria), and crop rotation rules.',
      content:
        '1. Straight-Line Depreciation:\n' +
        '• Annual Depreciation = (Cost Price − Salvage Value) / Useful Life.\n' +
        '• Net Worth = Total Assets − Total Liabilities.\n\n' +
        '2. Crop Diseases & Causal Organisms:\n' +
        '• Cassava mosaic & groundnut rosette = Viral (transmitted by whiteflies & aphids).\n' +
        '• Cocoa black pod & maize smut = Fungal; Cassava bacterial blight = Bacterial.',
      durationMinutes: 22,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-agr-2a',
          questionText: 'A plough bought for ₦250,000 has a salvage value of ₦50,000 after 5 years. What is its annual depreciation?',
          options: ['₦50,000', '₦40,000', '₦60,000', '₦30,000'],
          correctIndex: 1,
          explanation: '(250,000 − 50,000) / 5 = 200,000 / 5 = ₦40,000 per year.',
        },
      ],
    },
    {
      id: 'les-crs-1',
      subjectId: 'subj-crs',
      topic: 'OT Covenants, Synoptics & Epistles',
      title: 'Biblical Themes: Sovereignty, Prophetic Calls, Synoptic Gospels & Pauline Ethics',
      summary: 'Trace exact scriptural narratives across Genesis–Kings, Amos/Hosea/Isaiah/Jeremiah, Matthew/Mark/Luke, Acts, and Romans–1 Peter.',
      content:
        'UTME CRS tests precise comparison across biblical books:\n\n' +
        '1. Old Testament Leadership & Prophetic Contrast:\n' +
        '• Eli’s vs Samuel’s parental responsibility; Saul’s disobedience (Amalekites & unlawful sacrifice) vs David’s repentance.\n' +
        '• Amos (social justice in Northern Israel under Jeroboam II), Hosea (Gomer symbolizing unfaithful Israel), Isaiah (holiness vision & Immanuel), Jeremiah (new covenant on hearts).\n\n' +
        '2. Synoptic Nuances & Early Church:\n' +
        '• Compare Temptation order in Matthew vs Luke; Beatitudes; Council of Jerusalem (Acts 15) conditions for Gentiles.\n' +
        '• Justification by faith (Romans/Galatians) vs faith demonstrated by works (James 2).',
      durationMinutes: 24,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-crs-1a',
          questionText: 'Which prophet prophesied in the Northern Kingdom against social oppression during Jeroboam II’s reign?',
          options: ['Jeremiah', 'Amos', 'Isaiah', 'Ezekiel'],
          correctIndex: 1,
          explanation: 'Amos (a herdsman from Tekoa in Judah) delivered God’s message of social justice to Northern Israel under Jeroboam II.',
        },
      ],
    },
    {
      id: 'les-crs-2',
      subjectId: 'subj-crs',
      topic: 'Missionary Journeys & Christian Living',
      title: 'Acts of the Apostles: Missionary Journeys, Jerusalem Council & Epistles',
      summary: 'Review Paul’s 1st–3rd missionary routes, Philip/Peter Gentile inclusion, civic responsibility (Romans 13), and spiritual gifts.',
      content:
        '1. Acts Key Milestones:\n' +
        '• Seven deacons (Acts 6) including Stephen (first martyr) and Philip (Samaria & Ethiopian eunuch).\n' +
        '• Conversion of Cornelius (Acts 10) opened Gentile mission before the Jerusalem Council (Acts 15, presided by James).\n\n' +
        '2. Epistle Ethics:\n' +
        '• 1 Corinthians 12–13: unity in diversity of spiritual gifts governed by agape love.\n' +
        '• 1 Peter 2 & Romans 13: obedience to civil authorities and endurance under persecution.',
      durationMinutes: 22,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-crs-2a',
          questionText: 'Who presided over the Jerusalem Council (Acts 15) that resolved Gentile circumcision requirements?',
          options: ['Peter', 'Paul', 'James', 'Barnabas'],
          correctIndex: 2,
          explanation: 'James delivered the concluding judgment of the Jerusalem Council (Acts 15:13–21).',
        },
      ],
    },
    {
      id: 'les-com-1',
      subjectId: 'subj-commerce',
      topic: 'Trade, Finance & Business Law',
      title: 'International Trade Terms, Insurance Principles & Commercial Calculations',
      summary: 'Distinguish FOB/CIF/FAS, subrogation/indemnity/contribution, stock turnover, mark-up vs margin, and Nigerian market structures.',
      content:
        '1. Commercial Formulas (Exact Mental Math):\n' +
        '• Mark-up = Gross Profit / Cost Price; Margin = Gross Profit / Selling Price. (25% mark-up = 1/4 on cost = 1/5 = 20% margin on sales!).\n' +
        '• Rate of Stock Turnover = Cost of Goods Sold / Average Stock.\n' +
        '• Insurance Average Clause: If property worth ₦800k is insured for ₦600k with loss ₦200k: Payout = (Sum Insured / Value) × Loss = (600/800) × 200k = ₦150k.\n\n' +
        '2. Trade & Legal Instruments:\n' +
        '• Bill of Lading (document of title in sea transport), Charter Party, Consignment Note, Proforma Invoice, Certificate of Origin.',
      durationMinutes: 24,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-com-1a',
          questionText: 'A trader marks up goods by 25% on cost price. What is the gross profit margin as a percentage of selling price?',
          options: ['25%', '20%', '16.7%', '33.3%'],
          correctIndex: 1,
          explanation: 'If Cost = 100 and Mark-up = 25, Selling Price = 125. Margin = 25/125 = 1/5 = 20%.',
        },
      ],
    },
    {
      id: 'les-com-2',
      subjectId: 'subj-commerce',
      topic: 'Business Units, Capital Market & Consumerism',
      title: 'Stock Exchange Instruments, Company Formation & Consumer Protection',
      summary: 'Differentiate ordinary vs preference shares, debentures, bulls/bears/stags, CPC/NAFDAC/SON, and contract validity.',
      content:
        '1. Nigerian Capital Market & Speculators:\n' +
        '• Bulls buy expecting price rise; Bears sell expecting price drop; Stags buy new issues to resell quickly.\n' +
        '• Debenture holders are creditors earning fixed interest even if profit is zero; shareholders are owners.\n\n' +
        '2. Regulatory & Consumer Bodies:\n' +
        '• FCCPC (Consumer Protection), SON (Standards Organization of Nigeria), NAFDAC, SEC (Capital Market).',
      durationMinutes: 22,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-com-2a',
          questionText: 'On a stock exchange, an investor who sells shares anticipating a fall in prices is called a:',
          options: ['Bull', 'Bear', 'Stag', 'Jobber'],
          correctIndex: 1,
          explanation: 'A bear anticipates falling market prices, whereas a bull expects prices to rise.',
        },
      ],
    },
    {
      id: 'les-acc-1',
      subjectId: 'subj-accounting',
      topic: 'Control Accounts, Partnerships & Ratios',
      title: 'UTME Financial Accounting: Suspense Errors, Control Accounts & Ratios',
      summary: 'Solve incomplete records, bank reconciliations, goodwill adjustments, manufacturing prime cost, and liquidity/profitability ratios.',
      content:
        'UTME Accounting rewards precision in ledger mechanics:\n\n' +
        '1. Errors & Suspense Accounts:\n' +
        '• Errors NOT affecting trial balance agreement: Omission, Commission, Principle, Original Entry, Complete Reversal, Compensating.\n' +
        '• Errors affecting trial balance (require Suspense Account): Casting errors, Single-sided entries, Posting wrong amount to one side.\n\n' +
        '2. Control Accounts & Incomplete Records:\n' +
        '• Sales Ledger Control (Debtors): Opening Bal + Credit Sales + Dishonoured Cheques − Cash Received − Discounts Allowed − Bad Debts − Returns Inwards = Closing Debtors.\n' +
        '• Manufacturing: Prime Cost = Direct Materials + Direct Labour + Direct Expenses; Factory Cost = Prime Cost + Factory Overheads + Opening WIP − Closing WIP.\n\n' +
        '3. Key Ratios:\n' +
        '• Current Ratio = Current Assets / Current Liabilities; Acid-Test (Quick) = (Current Assets − Closing Stock) / Current Liabilities.',
      durationMinutes: 26,
      sortOrder: 1,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-acc-1a',
          questionText: 'Which of these errors DOES NOT affect the agreement of the Trial Balance?',
          options: [
            'Undercasting the sales day book by ₦5,000',
            'Debiting rent expense to repairs account',
            'Omitting the cash received from the cashbook only',
            'Posting ₦4,200 to cash and ₦2,400 to sales',
          ],
          correctIndex: 1,
          explanation: 'Debiting rent to repairs (error of commission/principle between nominal accounts) preserves equal debits and credits, so the trial balance still agrees.',
        },
      ],
    },
    {
      id: 'les-acc-2',
      subjectId: 'subj-accounting',
      topic: 'Partnerships, Non-Profits & Public Sector',
      title: 'Partnership Goodwill, Receipts & Payments vs Income & Expenditure',
      summary: 'Distinguish club subscriptions/accumulated fund, Garver vs Murray dissolution, appropriation of partnership profits, and government votes.',
      content:
        '1. Non-Profit Organizations:\n' +
        '• Receipts & Payments = Cashbook summary (includes capital receipts & prior-year cash).\n' +
        '• Income & Expenditure = Accruals basis (revenue items ONLY; surplus/deficit replaces net profit; Accumulated Fund replaces Capital).\n\n' +
        '2. Partnerships (Section 24 Partnership Act Defaults):\n' +
        '• Without agreement: Equal profit/loss sharing, NO interest on capital or drawings, NO salaries, 5% interest on partner loans.',
      durationMinutes: 24,
      sortOrder: 2,
      createdAt: now,
      conceptChecks: [
        {
          id: 'cc-acc-2a',
          questionText: 'In the absence of a partnership agreement, how is interest on a partner’s loan above capital treated?',
          options: ['No interest allowed', '5% per annum', '10% per annum', 'Proportional to capital'],
          correctIndex: 1,
          explanation: 'Under the Partnership Act default rules, advances/loans by partners carry 5% per annum interest, while capital earns 0%.',
        },
      ],
    },
  ];
}
