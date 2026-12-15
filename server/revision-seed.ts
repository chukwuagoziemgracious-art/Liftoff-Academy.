import type {
  Announcement,
  BrainstormingSession,
  RevisionItem,
} from '../src/types/app.ts';

export function getDefaultRevisionItems(now = new Date().toISOString()): RevisionItem[] {
  const items: RevisionItem[] = [
    // =====================================
    // USE OF ENGLISH (subj-english)
    // =====================================
    {
      id: 'rev-eng-note-1',
      subjectId: 'subj-english',
      type: 'note',
      topic: 'Concord & Subject-Verb Agreement',
      title: '10 High-Yield UTME Concord Traps',
      summary:
        'Master tricky singular/plural subject pairings tested every year in Use of English Lexis & Structure.',
      formulaExpression:
        'Neither/Either + N1 + nor/or + N2 -> Verb agrees with N2 (nearest noun)\nA number of + plural noun -> Plural verb | The number of + plural noun -> Singular verb\nSubject + "as well as / together with / along with" -> Verb agrees with the FIRST subject',
      variablesNote:
        'Uncountable nouns in UTME (information, advice, equipment, furniture, luggage, stationery) NEVER take -s or "many".',
      examTrap:
        '"Each of the students ARE" is WRONG — "each/everyone/everybody/none of" takes a singular verb (IS / HAS).',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-eng-note-2',
      subjectId: 'subj-english',
      type: 'note',
      topic: 'Oral English & Emphatic Stress',
      title: 'Emphatic Stress & Vowel Contrast Rule',
      summary:
        'A foolproof way to solve JAMB emphatic stress questions in under 10 seconds per question.',
      formulaExpression:
        'Pick the question option that CONTRADICTS the CAPITALIZED (stressed) word while keeping every other word in the sentence TRUE.',
      variablesNote:
        'Example: "JOHN stole the new car yesterday." -> Question must test WHO stole it ("Did Musa steal the new car yesterday?").',
      examTrap:
        'Never select an option that repeats the capitalized word; the stressed word is the correction/answer to a false claim.',
      difficulty: 'core',
      createdAt: now,
    },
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

    // =====================================
    // MATHEMATICS (subj-math)
    // =====================================
    {
      id: 'rev-math-form-1',
      subjectId: 'subj-math',
      type: 'formula',
      topic: 'Quadratic Equations & Roots',
      title: 'Roots, Discriminant & Symmetric Functions',
      summary: 'All essential quadratic identities for UTME algebra without solving for individual roots.',
      formulaExpression:
        'x = [-b ± √(b² - 4ac)] / (2a)\nα + β = -b/a   |   αβ = c/a\nα² + β² = (α + β)² - 2αβ\n1/α + 1/β = (α + β) / (αβ)\nEqual roots: b² - 4ac = 0   |   Real & distinct: b² - 4ac > 0',
      variablesNote: 'For ax² + bx + c = 0 (a ≠ 0). New equation with roots p, q: x² - (p + q)x + pq = 0.',
      examTrap: 'Watch the MINUS sign in sum of roots: α + β = -b/a, NOT +b/a.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-math-form-2',
      subjectId: 'subj-math',
      type: 'formula',
      topic: 'Sequences & Series (AP & GP)',
      title: 'Arithmetic & Geometric Progression Formulas',
      summary: 'nth term, partial sums, and infinite GP convergence.',
      formulaExpression:
        'AP: Tn = a + (n - 1)d   |   Sn = (n/2)[2a + (n - 1)d] = (n/2)(a + l)\nGP: Tn = ar^(n-1)   |   Sn = a(rⁿ - 1)/(r - 1) or a(1 - rⁿ)/(1 - r)\nSum to infinity S∞ = a / (1 - r), valid ONLY when |r| < 1',
      variablesNote: 'a = first term, d = common difference (T2 - T1), r = common ratio (T2 / T1).',
      examTrap: 'In geometric mean of positive a and c: b = √(ac). Check whether r can be negative too!',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-math-form-3',
      subjectId: 'subj-math',
      type: 'formula',
      topic: 'Trigonometry & Coordinate Geometry',
      title: 'Special Angles, Identities & Straight Line Formulas',
      summary: 'No calculator is needed in UTME when special trig ratios and line formulas are memorized.',
      formulaExpression:
        'sin²θ + cos²θ = 1   |   1 + tan²θ = sec²θ   |   sin(A±B) = sinAcosB ± cosAsinB\nGradient m = (y2 - y1)/(x2 - x1)   |   Perpendicular lines: m1 × m2 = -1\nDistance = √[(x2 - x1)² + (y2 - y1)²]   |   Midpoint = ((x1+x2)/2, (y1+y2)/2)',
      variablesNote: 'Special angles: sin30° = cos60° = 1/2; sin45° = cos45° = √2/2; sin60° = cos30° = √3/2; tan30° = 1/√3, tan60° = √3.',
      examTrap: 'Remember CAST rule: All (Q1), Sin (Q2: 180-θ), Tan (Q3: 180+θ), Cos (Q4: 360-θ) positive.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-math-form-4',
      subjectId: 'subj-math',
      type: 'formula',
      topic: 'Calculus, Matrices & Mensuration',
      title: 'Differentiation, Integration & Determinants',
      summary: 'Core rules for tangents, stationary points, areas, and 2×2 / 3×3 matrices.',
      formulaExpression:
        'd/dx(xⁿ) = n x^(n-1)   |   ∫ xⁿ dx = x^(n+1)/(n+1) + C (n ≠ -1)\nStationary point: dy/dx = 0 (Max if d²y/dx² < 0, Min if d²y/dx² > 0)\n2×2 Matrix A = [[a,b],[c,d]]: det(A) = ad - bc; A⁻¹ = (1/det)[[d,-b],[-c,a]]',
      variablesNote: 'Singular matrix means det(A) = 0 (no inverse exists). Volume of cone = (1/3)πr²h; sphere = (4/3)πr³.',
      examTrap: 'Don’t swap signs wrongly in 2×2 inverse: swap a & d, negate b & c.',
      difficulty: 'tricky',
      createdAt: now,
    },
    {
      id: 'rev-math-note-1',
      subjectId: 'subj-math',
      type: 'note',
      topic: 'Logarithms, Indices & Surds',
      title: 'Logarithm & Index Laws Rapid Reference',
      summary: 'Convert bases cleanly and handle fractional/negative indices without arithmetic slips.',
      formulaExpression:
        'a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^(m/n) = (ⁿ√a)ᵐ\nlog_b(xy) = log_b(x) + log_b(y)   |   log_b(x/y) = log_b(x) - log_b(y)\nlog_b(xᵏ) = k log_b(x)   |   log_a(b) = 1 / log_b(a)',
      variablesNote: 'Always convert log_b(x) = y into exponential form b^y = x when stuck.',
      examTrap: 'log(x + y) is NOT log(x) + log(y). Also reject negative arguments inside log(x)!',
      difficulty: 'core',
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

    // =====================================
    // PHYSICS (subj-physics)
    // =====================================
    {
      id: 'rev-phy-form-1',
      subjectId: 'subj-physics',
      type: 'formula',
      topic: 'Mechanics, Projectiles & Circular Motion',
      title: 'Kinematics, Projectiles & Momentum Sheet',
      summary: 'Complete equations of motion, parabolic trajectories, and Newton’s laws.',
      formulaExpression:
        'v = u + at   |   s = ut + ½at²   |   v² = u² + 2as\nProjectile: T = 2u sinθ / g   |   H = u² sin²θ / (2g)   |   R = u² sin(2θ) / g\nMomentum p = mv   |   Impulse FΔt = m(v - u)\nCentripetal Force Fc = mv² / r = mω²r',
      variablesNote: 'Maximum range occurs at θ = 45°, where R_max = u²/g. Take g = 10 m s⁻² unless stated.',
      examTrap: 'At maximum height of a projectile, vertical velocity vy = 0, but horizontal vx = u cosθ is NOT zero.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-phy-form-2',
      subjectId: 'subj-physics',
      type: 'formula',
      topic: 'Thermal Physics & Gas Laws',
      title: 'Heat Capacity, Latent Heat & Ideal Gas Equations',
      summary: 'Calorimetry and gas expansion equations in SI and Kelvin.',
      formulaExpression:
        'Q = mcΔθ (temp change)   |   Q = mL (phase change at constant temp)\nP1V1 / T1 = P2V2 / T2   |   PV = nRT\nLinear expansivity α = ΔL / (L1 Δθ)   |   β ≈ 2α, γ ≈ 3α',
      variablesNote: 'ALWAYS convert °C to Kelvin (K = °C + 273) BEFORE using any gas law!',
      examTrap: 'Using °C directly in P1V1/T1 = P2V2/T2 is the #1 thermal physics error in UTME.',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-phy-form-3',
      subjectId: 'subj-physics',
      type: 'formula',
      topic: 'Waves, Optics & Electricity',
      title: 'Optics, Ohm’s Law, AC Circuits & Radioactivity',
      summary: 'Lens/mirror equations, EMF/internal resistance, RLC impedance, and nuclear decay.',
      formulaExpression:
        'v = fλ   |   1/f = 1/u + 1/v   |   n = sin i / sin r = 1 / sin C = real depth / apparent depth\nE = I(R + r) = V + Ir   |   P = IV = I²R = V²/R\nAC Impedance Z = √[R² + (XL - XC)²],   XL = 2πfL,   XC = 1/(2πfC)\nHalf-life: N = N0 (1/2)^n where n = t / T½',
      variablesNote: 'Real-is-Positive convention: f > 0 for converging lens/concave mirror, f < 0 for diverging lens/convex mirror.',
      examTrap: 'At resonance in an RLC circuit, XL = XC so Z = R (minimum impedance, maximum current).',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-phy-note-1',
      subjectId: 'subj-physics',
      type: 'note',
      topic: 'Scalars, Vectors & Machines',
      title: 'Mechanical Advantage, Velocity Ratio & Efficiency',
      summary: 'How pulley systems, inclined planes, and screw jacks score easy marks.',
      formulaExpression:
        'Efficiency η = (MA / VR) × 100% = (Work output / Work input) × 100%\nInclined plane: VR = 1 / sinθ   |   Screw jack: VR = 2πr / p   |   Wheel & axle: VR = R / r',
      variablesNote: 'Velocity Ratio (VR) depends strictly on machine geometry (never friction); MA decreases with friction.',
      examTrap: 'For a block-and-tackle pulley system, VR equals the total number of pulleys (ropes supporting the load).',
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

    // =====================================
    // CHEMISTRY (subj-chemistry)
    // =====================================
    {
      id: 'rev-chem-form-1',
      subjectId: 'subj-chemistry',
      type: 'formula',
      topic: 'Stoichiometry, Molarity & Gas Laws',
      title: 'Mole Concept, Titration & Faraday Formulas',
      summary: 'Essential calculations for Quantitative Analysis & Electrolysis in UTME.',
      formulaExpression:
        'n = mass / Mr = C × V(dm³) = V_gas(dm³) / 22.4 (at STP)\nTitration: (Ca Va) / (Cb Vb) = na / nb\npH = -log10[H⁺]   |   pH + pOH = 14\nElectrolysis: m = (M × I × t) / (z × F), where F = 96,500 C mol⁻¹',
      variablesNote: '1 dm³ = 1000 cm³. Convert cm³ to dm³ by dividing by 1000.',
      examTrap: 'In electrolysis of Cu²⁺ -> Cu, z = 2 electrons (2 Faradays deposit 1 mole = 63.5 g Cu); for Al³⁺, z = 3.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-chem-note-1',
      subjectId: 'subj-chemistry',
      type: 'note',
      topic: 'Chemical Equilibrium & Periodic Trends',
      title: 'Le Chatelier’s Principle & Periodic Table Cheat Sheet',
      summary: 'Predict equilibrium shifts and periodic trends instantaneously.',
      formulaExpression:
        'Increase P -> shifts to side with FEWER gas moles\nIncrease T -> shifts in ENDOTHERMIC direction (ΔH > 0)\nCatalyst -> speeds up BOTH forward & reverse equally (NO shift in equilibrium position)\nAcross Period (L->R): Atomic radius DECREASES; Ionization energy & Electronegativity INCREASE',
      variablesNote: 'Acidic oxides = non-metal oxides (SO2, NO2, CO2); Amphoteric = Al2O3, ZnO, PbO ("ZAP").',
      examTrap: 'Changing pressure has ZERO effect if total gas moles on left equals total gas moles on right (e.g. H2 + I2 ⇌ 2HI).',
      difficulty: 'core',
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

    // =====================================
    // BIOLOGY (subj-biology)
    // =====================================
    {
      id: 'rev-bio-note-1',
      subjectId: 'subj-biology',
      type: 'note',
      topic: 'Cell Biology, Enzymes & Transport',
      title: 'Cell Organelles, Osmosis & Mitosis vs Meiosis',
      summary: 'Core cellular functions and transport contrasts asked annually in JAMB Biology.',
      formulaExpression:
        'Plant cell ONLY: Cellulose cell wall, Chloroplasts, Large central vacuole\nAnimal cell ONLY: Centrioles (in most), Small temporary vacuoles\nMitosis: 2 identical diploid (2n) somatic cells | Meiosis: 4 genetically varied haploid (n) gametes',
      variablesNote: 'Plasmolysis occurs when a plant cell is placed in a HYPERTONIC solution and water leaves by osmosis.',
      examTrap: 'Red blood cells BURST (haemolysis) in hypotonic solution because they lack a cell wall; plant cells merely become turgid.',
      difficulty: 'core',
      createdAt: now,
    },
    {
      id: 'rev-bio-note-2',
      subjectId: 'subj-biology',
      type: 'note',
      topic: 'Genetics, Ecology & Hormones',
      title: 'Mendelian Ratios, Blood Groups & Plant Hormones',
      summary: 'High-yield genetics crosses, ABO inheritance, and tropisms.',
      formulaExpression:
        'Monohybrid F2 (Tt × Tt): Phenotypic 3:1 | Genotypic 1:2:1\nDihybrid F2 (TtRr × TtRr): Phenotypic 9:3:3:1\nTest Cross (Tt × tt): 1:1 ratio\nBlood Group O = universal donor (no A/B antigens); AB = universal recipient (no anti-A/anti-B antibodies)',
      variablesNote: 'Auxins promote cell elongation & phototropism; Gibberellins stimulate stem elongation & seed germination; Abscisic acid induces dormancy.',
      examTrap: 'Colour blindness & haemophilia are X-linked RECESSIVE traits — fathers pass them to daughters (carriers), never to sons!',
      difficulty: 'high_yield',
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

    // =====================================
    // GOVERNMENT (subj-government)
    // =====================================
    {
      id: 'rev-gov-note-1',
      subjectId: 'subj-government',
      type: 'note',
      topic: 'Nigerian Constitutional Development',
      title: '1922 Clifford to 1999 Constitution Key Milestones',
      summary: 'Every landmark constitutional feature JAMB Government asks repeatedly.',
      formulaExpression:
        '1922 Clifford: First elective principle (Lagos 3, Calabar 1); NNDP formed\n1946 Richards: Regionalism introduced (North, West, East)\n1951 Macpherson: Quasi-federalism; central Council of Ministers\n1954 Lyttleton: True federalism established\n1963 Republican: Nigerian President (Azikiwe) replaced Queen; Privy Council abolished\n1979 & 1999: Presidential system, bicameral NASS (Senate + Reps)',
      variablesNote: '1976 Local Government Reform (Obasanjo) made LGAs a uniform third tier of government nationwide.',
      examTrap: 'Nigeria’s FIRST executive President was Alhaji Shehu Shagari (1979), while Dr. Nnamdi Azikiwe was the 1963 Ceremonial President.',
      difficulty: 'high_yield',
      createdAt: now,
    },
    {
      id: 'rev-gov-fc-1',
      subjectId: 'subj-government',
      type: 'flashcard',
      topic: 'Pre-Colonial Administration & International Orgs',
      title: 'Hausa/Fulani vs Igbo vs Yoruba Pre-Colonial Systems',
      summary: 'Contrast pre-colonial Nigerian political structures.',
      flashcardFront: 'Compare the Hausa/Fulani Emirate, Yoruba Oyo Empire, and Igbo pre-colonial systems.',
      flashcardBack:
        'Hausa/Fulani: Highly centralized theocratic emirate (Emir, Sharia law, Galadima/Waziri/Madawaki). Yoruba (Oyo): Constitutional monarchy with checks & balances (Alaafin checked by Oyomesi led by Bashorun & Ogboni). Igbo: Decentralized/acephalous ("segmentary") village democracy (Ohanaeze / Age grades / Ozo).',
      memoryHook: 'Hausa = Centralized, Yoruba = Checks & Balances, Igbo = Village Democracy.',
      difficulty: 'core',
      createdAt: now,
    },

    // =====================================
    // ECONOMICS (subj-economics)
    // =====================================
    {
      id: 'rev-eco-form-1',
      subjectId: 'subj-economics',
      type: 'formula',
      topic: 'Elasticity, Cost Curves & National Income',
      title: 'Essential Economics Calculations Sheet',
      summary: 'Formulas tested in UTME Economics numerical & graph problems.',
      formulaExpression:
        'PED = (%ΔQd) / (%ΔP) = (ΔQ / Q1) ÷ (ΔP / P1)\nTC = TFC + TVC   |   AC = TC / Q   |   MC = ΔTC / ΔQ\nMultiplier k = 1 / (1 - MPC) = 1 / MPS\nGDP at market price + Net Factor Income from Abroad = GNP\nDependency Ratio = (Ages 0–14 + 65+) / Working Population (15–64) × 100%',
      variablesNote: 'Perfectly inelastic demand (PED = 0): vertical line. Unitary elastic (PED = 1): rectangular hyperbola.',
      examTrap: 'Marginal Cost (MC) always cuts Average Total Cost (ATC) and Average Variable Cost (AVC) at their MINIMUM points.',
      difficulty: 'high_yield',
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

    // =====================================
    // LITERATURE IN ENGLISH (subj-literature)
    // =====================================
    {
      id: 'rev-lit-note-1',
      subjectId: 'subj-literature',
      type: 'note',
      topic: 'Literary Devices & Prosody',
      title: 'Poetic Devices, Figures of Speech & Drama Terms',
      summary: 'High-yield literary appreciation definitions for unseen prose/poetry.',
      formulaExpression:
        'Oxymoron: Two contradictory words side-by-side ("open secret")\nParadox: Contradictory statement revealing a deeper truth ("The child is father of the man")\nSynecdoche: Part represents whole ("All hands on deck") | Metonymy: Associated object ("The Crown" for King)\nEnjambment: Run-on poetic line without punctuation at the end',
      variablesNote: 'Dramatic irony: audience knows a vital truth that the character on stage does not know.',
      examTrap: 'Distinguish Euphemism (mild expression for harsh reality: "passed away") from Hyperbole (deliberate exaggeration).',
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

    // =====================================
    // GEOGRAPHY (subj-geography)
    // =====================================
    {
      id: 'rev-geo-form-1',
      subjectId: 'subj-geography',
      type: 'formula',
      topic: 'Map Reading, Time & Gradient',
      title: 'Scale, Time Zone, Gradient & Temperature Lapse Rate',
      summary: 'Every calculation JAMB Geography tests on topographic maps and longitude.',
      formulaExpression:
        'Longitude Time: 15° = 1 hour (4 minutes per 1°). East = ADD (+), West = SUBTRACT (-)\nGradient = Vertical Interval (VI) / Horizontal Equivalent (HE) -> expressed as 1 : x\nMap Area Scale: If Linear scale = 1 : S, Area ratio = 1 : S²\nEnvironmental Lapse Rate: Temperature drops ~6.5°C per 1000 m ascent',
      variablesNote: 'Convert map distance using RF (e.g. 1:50,000 means 1 cm on map = 0.5 km on ground).',
      examTrap: 'Gradient numerator MUST be converted to the SAME unit as denominator (e.g. metres to metres) before simplifying to 1 : x.',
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

    // =====================================
    // AGRICULTURAL SCIENCE (subj-agric)
    // =====================================
    {
      id: 'rev-agr-note-1',
      subjectId: 'subj-agric',
      type: 'note',
      topic: 'Soil Science, Fertilizers & Crop Protection',
      title: 'NPK Nutrients, Soil pH & Crop Disease Vectors',
      summary: 'Essential Agronomy & Animal Husbandry revision.',
      formulaExpression:
        'Nitrogen (N): Leafy/vegetative growth (deficiency -> chlorosis / yellowing of lower leaves)\nPhosphorus (P): Root development & flowering/fruiting\nPotassium (K): Stalk strength, disease resistance & tuber formation\nSoil Acidity Correction: Apply Agricultural Lime (CaCO3 / CaO)',
      variablesNote: 'Viral crop diseases & vectors: Cassava Mosaic -> Whitefly; Groundnut Rosette -> Aphids; Cocoa Swollen Shoot -> Mealybugs.',
      examTrap: 'Ammonium sulphate ((NH4)2SO4) increases soil ACIDITY over time; limestone reduces acidity.',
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

    // =====================================
    // CHRISTIAN RELIGIOUS STUDIES (subj-crs)
    // =====================================
    {
      id: 'rev-crs-note-1',
      subjectId: 'subj-crs',
      type: 'note',
      topic: 'Sovereignty, Leadership & Synoptic Gospels',
      title: 'Key Old Testament Prophets, Kings & New Testament Themes',
      summary: 'Connect scriptural episodes to moral lessons and governance tested in UTME CRS.',
      formulaExpression:
        'Saul’s Rejection: Spared King Agag & best Amalekite livestock (1 Sam 15) — "To obey is better than sacrifice"\nElijah on Mt Carmel: Confronted 450 prophets of Baal under Ahab & Jezebel\nAmos: Social justice prophet in Northern Kingdom (Israel) under Jeroboam II\nHosea: Steadfast love despite spiritual unfaithfulness (symbolized by marriage to Gomer)',
      variablesNote: 'Synoptic Gospels = Matthew, Mark, Luke (share similar narrative outline; Mark is shortest/earliest).',
      examTrap: 'King Rehoboam’s harsh refusal of tax/labour relief caused the division of Israel (10 northern tribes under Jeroboam I).',
      difficulty: 'core',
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

    // =====================================
    // COMMERCE (subj-commerce)
    // =====================================
    {
      id: 'rev-com-note-1',
      subjectId: 'subj-commerce',
      type: 'note',
      topic: 'Business Units, Trade & Banking',
      title: 'Documents of Foreign Trade, Cheques & Insurance',
      summary: 'Essential commercial law, marine insurance, and business ownership facts.',
      formulaExpression:
        'Bill of Lading: Document of title + receipt for goods shipped by sea\nLetter of Credit: Bank guarantee of payment to exporter\nPrinciples of Insurance: Utmost Good Faith (Uberrimae Fidei), Insurable Interest, Indemnity, Subrogation, Contribution, Proximate Cause',
      variablesNote: 'Assurance covers events certain to happen (life/death); Insurance covers risks that may or may not happen (fire, burglary).',
      examTrap: 'Endorsement of a cheque turns an order cheque transferable; crossing ("A/C Payee Only") restricts payment to a bank account.',
      difficulty: 'core',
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

    // =====================================
    // PRINCIPLES OF ACCOUNTING (subj-accounting)
    // =====================================
    {
      id: 'rev-acc-form-1',
      subjectId: 'subj-accounting',
      type: 'formula',
      topic: 'Final Accounts, Depreciation & Ratios',
      title: 'Accounting Equation, Depreciation & Financial Ratios',
      summary: 'Core formulas for Ledger, Partnership, Manufacturing & Ratio analysis.',
      formulaExpression:
        'Assets = Capital + Liabilities\nCOGS = Opening Stock + Purchases + Carriage Inwards - Returns Outwards - Closing Stock\nStraight-Line Depreciation = (Cost - Scrap Value) / Useful Life\nCurrent Ratio = Current Assets / Current Liabilities   |   Acid-Test = (CA - Stock) / CL',
      variablesNote: 'Carriage INWARDS adds to Purchases (Trading A/c); Carriage OUTWARDS is an Expense (Profit & Loss A/c).',
      examTrap: 'Provision for Bad Debts INCREASE is debited to P&L (expense); DECREASE is credited to P&L (income).',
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

  return items;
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
    status: 'live',
    responses: [],
    createdAt: now,
  };
}
