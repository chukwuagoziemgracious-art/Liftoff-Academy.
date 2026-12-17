import type { RevisionItem, StickyDiagramKind, StickyNoteColor } from '../src/types/app.ts';
import { getExtraSubjectStickyNotes } from './sticky-notes-extra-seed.ts';

export type CompactStickyTuple = [
  id: string,
  subjectId: string,
  topic: string,
  title: string,
  visualCue: string,
  hook: string,
  color: StickyNoteColor,
  diagramKind?: StickyDiagramKind,
];

const STEM_AND_ENGLISH_STICKY_TUPLES: CompactStickyTuple[] = [
  // =====================================
  // USE OF ENGLISH (25 Crisp Visual Notes)
  // =====================================
  ['sticky-eng-1', 'subj-english', 'Wounds to Wings', 'Central Character Arc', 'Wounds (Pain) → Resilience → Wings (Freedom)', 'Every early betrayal fuels moral courage.', 'amber'],
  ['sticky-eng-2', 'subj-english', 'Question Tags', 'Negative Adverb Flip', 'Hardly / Scarcely / Seldom  →  Positive Tag (+)', 'Hardly = secret minus sign: "He hardly comes, DOES he?"', 'sky'],
  ['sticky-eng-3', 'subj-english', 'Verb + Preposition', 'Zero-Preposition Verbs', 'Discuss Ø about  |  Comprise Ø of  |  Advocate Ø for', 'CONSIST needs OF; COMPRISE flies solo!', 'rose'],
  ['sticky-eng-4', 'subj-english', 'Order of Adjectives', 'OSASCOMP Chain', 'Opinion · Size · Age · Shape · Colour · Origin · Material · Purpose', 'Age BEFORE Colour: "an old brown coat".', 'emerald'],
  ['sticky-eng-5', 'subj-english', 'Unreal Past', "It's High Time + Past", "It's high time + Subject + Simple Past (went / left)", 'High time + subject = instant past tense.', 'violet'],
  ['sticky-eng-6', 'subj-english', 'Pure Vowels', 'Tricky Spellings Sound Map', 'quay = /iː/ (key)  |  bury = /e/ (berry)  |  women = /ɪ/', 'Ignore misleading English spelling in Oral English!', 'teal'],
  ['sticky-eng-7', 'subj-english', 'Concord', 'Neither / Nor Proximity', 'Neither N₁ nor N₂  →  Verb agrees with N₂ (nearest)', 'Look ONLY at the noun right beside the verb.', 'amber'],
  ['sticky-eng-8', 'subj-english', 'Concord', 'A Number vs The Number', 'A number of + Pl. Verb  |  The number of + Sing. Verb', '"THE" locks it singular; "A" makes it many.', 'sky'],
  ['sticky-eng-9', 'subj-english', 'Concord', 'As Well As Trap', 'Subject₁ + as well as / with + N₂  →  Verb matches Subject₁', 'Bracket out the middle phrase before choosing verb!', 'rose'],
  ['sticky-eng-10', 'subj-english', 'Emphatic Stress', 'One-Step Contradiction', 'Pick the question that CONTRADICTS the CAPITALIZED word', 'Everything else in the sentence must stay TRUE.', 'emerald'],
  ['sticky-eng-11', 'subj-english', 'Word Stress', '-tion / -ic / -ity Pull', 'Stress falls on the syllable RIGHT BEFORE -tion, -ic, -ity', 'edu-CA-tion · eco-NO-mic · e-lec-TRI-ci-ty.', 'violet'],
  ['sticky-eng-12', 'subj-english', '2-Syllable Stress', 'Noun vs Verb Stress', 'NOUN = 1st syllable (IM-port)  |  VERB = 2nd syllable (im-PORT)', 'Name it first (Noun = 1); Act it second (Verb = 2).', 'teal'],
  ['sticky-eng-13', 'subj-english', 'Uncountable Nouns', 'Never Add -s or Many', 'information · equipment · furniture · luggage · advice', 'Use "pieces of advice", NEVER "advices"!', 'amber'],
  ['sticky-eng-14', 'subj-english', 'Consonants', 'Silent Letters Watchlist', 'plumber (/m/) · sword (/sɔːd/) · castle (/kɑːsl/) · gnaw (/nɔː/)', 'Never pronounce silent b, w, t, g in rhyme questions!', 'sky'],
  ['sticky-eng-15', 'subj-english', 'Dental Fricatives', '/θ/ vs /ð/ Quick Test', 'bath, think = /θ/ (whisper)  |  bathe, this = /ð/ (buzz)', 'Nouns ending -th whisper; verbs ending -the buzz.', 'rose'],
  ['sticky-eng-16', 'subj-english', 'Correlatives', 'Fixed Partner Lock', 'No sooner ... THAN  |  Hardly / Scarcely ... WHEN', 'No SOONER pairs with THAN (never "when")!', 'emerald'],
  ['sticky-eng-17', 'subj-english', 'Conditionals', '3rd Conditional Formula', 'If + had + V₃  →  would have + V₃', 'Impossible past: "If he HAD studied, he WOULD HAVE passed."', 'violet'],
  ['sticky-eng-18', 'subj-english', 'Idioms', 'White Elephant & Bell the Cat', 'White elephant = costly burden  |  Bell the cat = take risk for all', 'Giant white elephant costs a fortune to feed.', 'teal'],
  ['sticky-eng-19', 'subj-english', 'Prepositions', 'Congratulate, Accuse & Die', 'Congratulate ON · Accuse OF · Die OF (illness) / FROM (wound)', 'Never "congratulate FOR" in standard UTME English.', 'amber'],
  ['sticky-eng-20', 'subj-english', 'Look Forward To', 'To + -ing Gerund Trap', 'look forward to / used to / object to  +  Verb-ING', '"Look forward to SEEING you" (never "to see").', 'sky'],
  ['sticky-eng-21', 'subj-english', 'Prefer & Would Rather', 'Preference Prepositions', 'Prefer X TO Y  |  Would rather V₁ THAN V₂', 'PREFER takes TO; RATHER takes THAN.', 'rose'],
  ['sticky-eng-22', 'subj-english', 'Rhyme Questions', 'Match Vowel + Final Sound', 'great ↔ weight (/eɪt/)  |  rough ↔ stuff (/ʌf/)', 'Trust pronunciation, never spelling.', 'emerald'],
  ['sticky-eng-23', 'subj-english', 'Indefinite Pronouns', 'Each / Everyone / None', 'Each of / Everyone / Nobody  →  Always SINGULAR verb (IS / HAS)', '"Each of the boys HAS a pen" (never HAVE).', 'violet'],
  ['sticky-eng-24', 'subj-english', 'Punctuation', 'Semicolon & Colon', 'Semicolon (;) joins 2 full clauses  |  Colon (:) introduces list', 'Only use ; when both sides can stand alone.', 'teal'],
  ['sticky-eng-25', 'subj-english', 'Register & Cloze', 'Context Collocation Rule', 'Match formal domain words (legal, health, ICT) to surrounding verbs', 'Read the full sentence BEFORE picking the gap word.', 'amber'],

  // =====================================
  // MATHEMATICS (25 Crisp Visual Notes)
  // =====================================
  ['sticky-math-1', 'subj-math', 'Pythagoras & Trig', 'Right Triangle Core', 'A² + B² = C²   |   SOH · CAH · TOA', 'Hypotenuse C is always opposite the 90° box.', 'amber', 'right_triangle'],
  ['sticky-math-2', 'subj-math', 'Indices', 'Zero, Negative & Root Powers', 'a⁰ = 1   |   a⁻ⁿ = 1/aⁿ   |   a^(p/q) = (q√a)ᵖ', 'Bottom denominator q is the ROOT (under the soil).', 'sky'],
  ['sticky-math-3', 'subj-math', '3D Mensuration', 'Cube Volume & Diagonal', 'V = a³   |   Total Surface Area = 6a²   |   Space Diagonal = a√3', 'Cube has 6 equal square faces and 12 edges.', 'emerald', 'cube_3d'],
  ['sticky-math-4', 'subj-math', 'Graphs & Calculus', 'Exponential Growth Curve', 'y = aˣ (a > 1) rises steeply  |  Always passes (0, 1)', 'Growth curve explodes upward for positive x.', 'violet', 'exp_curve'],
  ['sticky-math-5', 'subj-math', 'Trig & Integration', 'Sine Wave & Shaded Area', 'Area = ∫ₐᵇ sin x dx   |   ∫sin x dx = −cos x + C', 'Period of sin x is 360° (2π); crest area = 2.', 'rose', 'sine_wave'],
  ['sticky-math-6', 'subj-math', 'Coordinate Plane', 'Distance & Midpoint', 'd = √[(x₂−x₁)² + (y₂−y₁)²]   |   M = ((x₁+x₂)/2, (y₁+y₂)/2)', 'Distance uses Pythagoras on (Δx, Δy).', 'teal', 'coord_box'],
  ['sticky-math-7', 'subj-math', 'Circle Theorems', 'Centre vs Circumference', 'Angle at Centre = 2 × Circumference   |   Semicircle = 90°', 'Opposite angles in a cyclic quad sum to 180°.', 'amber', 'circle_centre'],
  ['sticky-math-8', 'subj-math', 'Quadratics', 'Sum & Product of Roots', 'α + β = −b/a   |   αβ = c/a   |   α² + β² = (α+β)² − 2αβ', 'Watch the MINUS sign in −b/a!', 'sky'],
  ['sticky-math-9', 'subj-math', 'Quadratics', 'Discriminant Test', 'b² − 4ac = 0 (Equal)   |   > 0 (Distinct)   |   < 0 (No real roots)', 'Tangent to x-axis means b² − 4ac = 0.', 'emerald'],
  ['sticky-math-10', 'subj-math', 'Special Angles', '0°–90° Hand Root Trick', 'sin(0°,30°,45°,60°,90°) = √0/2, √1/2, √2/2, √3/2, √4/2', 'Reverse the sequence for cos θ.', 'violet'],
  ['sticky-math-11', 'subj-math', 'CAST Quadrants', 'Trig Signs by Quadrant', 'Q1: All+  |  Q2 (180−θ): Sin+  |  Q3 (180+θ): Tan+  |  Q4 (360−θ): Cos+', 'All Students Take Chemistry.', 'rose'],
  ['sticky-math-12', 'subj-math', 'Sequences (AP)', 'Arithmetic Progression', 'Tₙ = a + (n−1)d   |   Sₙ = (n/2)[2a + (n−1)d]', 'Common difference d = T₂ − T₁.', 'teal'],
  ['sticky-math-13', 'subj-math', 'Sequences (GP)', 'Geometric & Sum to Infinity', 'Tₙ = arⁿ⁻¹   |   S∞ = a / (1 − r)   (|r| < 1)', 'S∞ only works when |r| < 1.', 'amber'],
  ['sticky-math-14', 'subj-math', 'Logarithms', '3 Core Log Laws', 'log(xy) = log x + log y   |   log(x/y) = log x − log y   |   log(xⁿ) = n log x', 'Base-to-self: logₐ(a) = 1, logₐ(1) = 0.', 'sky'],
  ['sticky-math-15', 'subj-math', 'Straight Lines', 'Parallel vs Perpendicular', 'Parallel: m₁ = m₂   |   Perpendicular: m₁ · m₂ = −1', 'Flip the fraction AND flip the sign for ⊥.', 'emerald'],
  ['sticky-math-16', 'subj-math', 'Differentiation', 'Power Rule & Turning Points', 'd/dx(xⁿ) = n·xⁿ⁻¹   |   Turning point: dy/dx = 0', 'd²y/dx² > 0 = Minimum ☺; d²y/dx² < 0 = Maximum ☹.', 'violet'],
  ['sticky-math-17', 'subj-math', 'Integration', 'Reverse Power Rule', '∫ xⁿ dx = xⁿ⁺¹ / (n+1) + C   (n ≠ −1)', 'Add 1 to power, divide by the NEW power.', 'rose'],
  ['sticky-math-18', 'subj-math', 'Matrices', '2×2 Determinant & Inverse', 'det = ad − bc   |   A⁻¹ = (1/det) [[d, −b], [−c, a]]', 'Swap a & d; negate b & c; singular ⇒ ad−bc = 0.', 'teal'],
  ['sticky-math-19', 'subj-math', 'Combinatorics', 'nPr vs nCr Formula', 'ⁿPᵣ = n! / (n−r)! (Order)   |   ⁿCᵣ = n! / [r!(n−r)!] (Choose)', 'P = Position matters; C = Committee.', 'amber'],
  ['sticky-math-20', 'subj-math', 'Sets', '2-Set Venn Formula', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', 'Always subtract the overlap ONCE.', 'sky'],
  ['sticky-math-21', 'subj-math', 'Mensuration', 'Cylinder & Cone Volumes', 'Cylinder = πr²h   |   Cone = ⅓πr²h   |   Sphere = ⁴⁄₃πr³', 'Cone is exactly one-third of a cylinder.', 'emerald'],
  ['sticky-math-22', 'subj-math', 'Variation', 'Direct, Inverse & Joint', 'Direct: y = kx   |   Inverse: y = k/x   |   Joint: y = kxz', 'Find k first with the initial pair!', 'violet'],
  ['sticky-math-23', 'subj-math', 'Polygon Angles', 'Interior & Exterior Sum', 'Sum of Exterior = 360°   |   Interior Sum = (n − 2) × 180°', 'One regular exterior angle = 360° ÷ n.', 'rose'],
  ['sticky-math-24', 'subj-math', 'Statistics', 'Mean, Variance & SD', 'SD = √Variance   |   Range = Max − Min', 'Adding constant k to all scores keeps SD unchanged!', 'teal'],
  ['sticky-math-25', 'subj-math', 'Number Bases', 'Base Conversion Shortcut', '(abc)ₙ = a·n² + b·n¹ + c·n⁰', 'No digit in base n can equal or exceed n.', 'amber'],

  // =====================================
  // PHYSICS (25 Crisp Visual Notes)
  // =====================================
  ['sticky-phy-1', 'subj-physics', 'Projectiles', 'Trajectory & Peak Zeroes', 'Hmax = u²sin²θ / (2g)   |   R = u²sin(2θ) / g   |   At peak: v_y = 0', 'Only vertical speed stops at peak; v_x = u cos θ continues!', 'sky', 'projectile_arc'],
  ['sticky-phy-2', 'subj-physics', 'SUVAT', '3 Kinematics Equations', 'v = u + at   |   s = ut + ½at²   |   v² = u² + 2as', 'Pick the equation missing the unknown you do not need.', 'amber'],
  ['sticky-phy-3', 'subj-physics', 'Vectors', 'Scalars vs Vectors Pairs', 'Scalars: Speed, Mass, Current, Energy | Vectors: Velocity, Force, Momentum', 'Electric Current & Pressure are SCALARS.', 'emerald'],
  ['sticky-phy-4', 'subj-physics', 'Heat & Gas Laws', 'Kelvin First Rule', 'T(K) = °C + 273   |   P₁V₁ / T₁ = P₂V₂ / T₂', 'NEVER use °C inside Charles or Pressure Law!', 'rose'],
  ['sticky-phy-5', 'subj-physics', 'Calorimetry', 'Sensible vs Latent Heat', 'Temp changes: Q = mcΔθ   |   State changes: Q = mL', 'Boiling/melting happens at CONSTANT temperature.', 'violet'],
  ['sticky-phy-6', 'subj-physics', 'Circuits', 'Series vs Parallel Resistors', 'Series: R = R₁ + R₂ (Same I)   |   Parallel: 1/R = 1/R₁ + 1/R₂ (Same V)', 'Parallel total R is ALWAYS smaller than the smallest branch.', 'teal', 'series_parallel'],
  ['sticky-phy-7', 'subj-physics', 'Internal Resistance', 'Cell EMF & Lost Volts', 'E = I(R + r) = V + Ir   |   Lost Volt = Ir', 'Terminal PD equals EMF only on open circuit (I = 0).', 'amber'],
  ['sticky-phy-8', 'subj-physics', 'Optics', 'Lens & Mirror Sign Rule', '1/f = 1/u + 1/v   |   M = v / u   |   Real = +v, Virtual = −v', 'Converging lens / Concave mirror has +f.', 'sky', 'converging_lens'],
  ['sticky-phy-9', 'subj-physics', 'Refraction', "Snell's Law & Critical Angle", 'n = sin i / sin r = 1 / sin C = Real Depth / Apparent Depth', 'Total internal reflection: dense → less dense & i > C.', 'emerald'],
  ['sticky-phy-10', 'subj-physics', 'Transformers', 'Turns, Voltage & Current', 'Vp / Vs = Np / Ns = Is / Ip   (AC only!)', 'Laminate soft iron core to cut Eddy Current loss.', 'violet'],
  ['sticky-phy-11', 'subj-physics', 'AC Resonance', 'RLC Resonance Condition', 'Z = √[R² + (X_L − X_C)²]   |   At f₀: X_L = X_C, Z = R (min), I = MAX', 'f₀ = 1 / (2π√LC).', 'rose'],
  ['sticky-phy-12', 'subj-physics', 'Modern Physics', 'Photoelectric Effect', 'hf = Φ₀ + ½mv²_max', 'Frequency raises KE; Intensity raises electron count (current).', 'teal'],
  ['sticky-phy-13', 'subj-physics', 'Nuclear Decay', 'Half-Life Curve', 'N = N₀ · (½)^(t / T½)', 'After 3 half-lives, ⅛ of sample remains.', 'amber', 'half_life_decay'],
  ['sticky-phy-14', 'subj-physics', 'Radioactivity', 'Alpha, Beta & Gamma Shifts', 'α: Mass −4, Z −2   |   β⁻: Mass 0, Z +1   |   γ: No change', 'Gamma is neutral EM radiation; deflects nowhere.', 'sky'],
  ['sticky-phy-15', 'subj-physics', 'Dynamics', 'Impulse & Momentum', 'p = mv   |   Impulse = F·t = m(v − u)', 'Crumple zones increase t to reduce impact force F.', 'emerald'],
  ['sticky-phy-16', 'subj-physics', 'Machines', 'MA, VR & Efficiency', 'η = (MA / VR) × 100%   |   Inclined plane VR = 1 / sin θ', 'Pulley VR = number of pulleys / supporting ropes.', 'violet'],
  ['sticky-phy-17', 'subj-physics', 'Elasticity', "Hooke's Law & Energy", 'F = ke   |   Elastic Energy = ½Fe = ½ke²', 'Slope of F-vs-e graph gives stiffness constant k.', 'rose'],
  ['sticky-phy-18', 'subj-physics', 'Pressure & Fluids', 'Hydrostatic & Upthrust', 'P = ρgh   |   Upthrust = Weight of fluid displaced', 'Floating object: Upthrust = Object Weight.', 'teal'],
  ['sticky-phy-19', 'subj-physics', 'Waves', 'Wave Speed & Stationary Nodes', 'v = fλ   |   Adjacent Node-to-Node = λ / 2', 'Sound is longitudinal; Light is transverse EM.', 'amber'],
  ['sticky-phy-20', 'subj-physics', 'Circular Motion', 'Centripetal Force & Period', 'F_c = mv² / r = mω²r   |   v = ωr', 'Acceleration points INWARD toward the centre.', 'sky'],
  ['sticky-phy-21', 'subj-physics', 'Gravitation', 'Inverse Square Law', 'F = GMm / r²   |   g = GM / r²', 'Double distance r → force drops to ¼!', 'emerald'],
  ['sticky-phy-22', 'subj-physics', 'Electric Fields', 'Coulomb & Capacitance', 'F = kq₁q₂ / r²   |   Energy in Capacitor = ½CV² = ½QV', 'Capacitors in PARALLEL add directly: C = C₁ + C₂!', 'violet'],
  ['sticky-phy-23', 'subj-physics', 'Electromagnetism', 'Force on Moving Charge', 'F = BIL sin θ   |   F_charge = Bqv sin θ', 'Right-hand grip / Fleming Left-Hand Motor Rule.', 'rose'],
  ['sticky-phy-24', 'subj-physics', 'SHM', 'Simple Pendulum Period', 'T = 2π √(L / g)', 'Mass of pendulum bob does NOT change period T!', 'teal'],
  ['sticky-phy-25', 'subj-physics', 'Thermal Expansion', 'Linear, Area & Volume', 'α = ΔL / (L₁Δθ)   |   β = 2α   |   γ = 3α', 'Ratio α : β : γ = 1 : 2 : 3.', 'amber'],

  // =====================================
  // CHEMISTRY (25 Crisp Visual Notes)
  // =====================================
  ['sticky-chem-1', 'subj-chemistry', 'Stoichiometry', '4 Mole Hub Formulas', 'n = m/M = C·V(dm³) = V_gas/22.4 = N / 6.02×10²³', 'Always convert cm³ to dm³ (÷ 1000) first!', 'emerald'],
  ['sticky-chem-2', 'subj-chemistry', 'pH & Acidity', 'pH Scale & Water Product', 'pH = −log₁₀[H⁺]   |   pH + pOH = 14', '0.05 M H₂SO₄ is dibasic ⇒ [H⁺] = 0.1 M ⇒ pH = 1.', 'sky', 'ph_scale'],
  ['sticky-chem-3', 'subj-chemistry', 'Electrolysis', 'Electrolytic Cell & Faraday', 'm = (Q·M) / (n·F)   |   1 F = 96,500 C/mol e⁻', 'PANIC: Positive Anode, Negative Is Cathode.', 'rose', 'electrolysis_cell'],
  ['sticky-chem-4', 'subj-chemistry', 'Equilibrium', "Le Chatelier's Shift", '↑Pressure → fewer gas moles   |   ↑Temp → endothermic (+ΔH)', 'Catalyst speeds both ways equally — zero yield change!', 'violet', 'equilibrium_shift'],
  ['sticky-chem-5', 'subj-chemistry', 'Periodicity', 'Periodic Table Trends', 'Across Period →: Radius ↓, IE ↑, EN ↑   |   Down Group ↓: Radius ↑', 'Fluorine (top right) is most electronegative.', 'amber', 'periodic_arrows'],
  ['sticky-chem-6', 'subj-chemistry', 'Titration', 'Acid-Base Ratio Equation', '(C_A · V_A) / (C_B · V_B) = n_A / n_B', 'Balance the equation first to get n_A and n_B!', 'teal'],
  ['sticky-chem-7', 'subj-chemistry', 'Salt Hydrolysis', 'Acidic vs Alkaline Salts', 'Strong Acid + Weak Base (NH₄Cl) → pH < 7  |  CH₃COONa → pH > 7', 'The STRONGER parent wins the salt pH.', 'sky'],
  ['sticky-chem-8', 'subj-chemistry', 'Gas Drying', 'Right Drying Agent Rule', 'Ammonia (NH₃) → CaO (Quicklime)  |  H₂S → Fused CaCl₂', 'NEVER dry NH₃ with H₂SO₄ (they react!).', 'rose'],
  ['sticky-chem-9', 'subj-chemistry', 'Organic Tests', 'Alkene vs Terminal Alkyne', 'Br₂ water decolourizes (C=C & C≡C) | Red Cu₂C₂ ppt (Terminal ≡CH)', 'Only terminal alkynes precipitate with Cu⁺ / Ag⁺.', 'emerald'],
  ['sticky-chem-10', 'subj-chemistry', 'Organic Functional Groups', 'Esterification Formula', 'Alkanoic Acid + Alkanol ⇌ Ester + H₂O (conc. H₂SO₄)', 'Esters have sweet fruity smells (RCOOR′).', 'amber'],
  ['sticky-chem-11', 'subj-chemistry', 'Gas Laws', "Graham's Law of Diffusion", 'R₁ / R₂ = √(M₂ / M₁) = t₂ / t₁', 'Lighter molar mass diffuses FASTER.', 'violet'],
  ['sticky-chem-12', 'subj-chemistry', 'Thermochemistry', 'Exothermic vs Endothermic', 'ΔH < 0 (Exothermic: heat out)   |   ΔH > 0 (Endothermic: heat in)', 'Spontaneous if ΔG = ΔH − TΔS < 0.', 'teal'],
  ['sticky-chem-13', 'subj-chemistry', 'Atomic Structure', 'Quantum Shells & Orbitals', 's (2e⁻) · p (6e⁻) · d (10e⁻) · f (14e⁻)', 'Isotopes = same protons, different neutrons.', 'sky'],
  ['sticky-chem-14', 'subj-chemistry', 'Chemical Bonding', 'Hybridisation Shortcut', 'sp³ (4 single, tetrahedral) · sp² (C=C, 120°) · sp (C≡C, 180°)', 'H₂O is bent (104.5°) due to 2 lone pairs.', 'rose'],
  ['sticky-chem-15', 'subj-chemistry', 'Oxidation Numbers', 'Rules & Redox Checks', 'Free element = 0  |  O = −2 (except H₂O₂: −1)  |  H = +1', 'OIL RIG: Oxidation Is Loss, Reduction Is Gain.', 'emerald'],
  ['sticky-chem-16', 'subj-chemistry', 'Oxides', 'ZAP Amphoteric Oxides', 'ZnO · Al₂O₃ · PbO react with BOTH acids AND alkalis', 'Remember ZAP for Amphoteric!', 'amber'],
  ['sticky-chem-17', 'subj-chemistry', 'Water Hardness', 'Temporary vs Permanent', 'Temp: Ca(HCO₃)₂ (boil!)   |   Perm: CaSO₄ / MgSO₄ (washing soda)', 'Hardness consumes soap to form scum.', 'violet'],
  ['sticky-chem-18', 'subj-chemistry', 'Industrial Chemistry', 'Haber & Contact Catalysts', 'Haber (NH₃): Fe catalyst, 450°C | Contact (H₂SO₄): V₂O₅ catalyst', 'Contact process dissolves SO₃ in H₂SO₄ (oleum).', 'teal'],
  ['sticky-chem-19', 'subj-chemistry', 'Metals Extraction', 'Blast Furnace vs Electrolysis', 'Reactive (Na, Ca, Al) → Electrolysis  |  Fe, Zn → Carbon reduction', 'Bauxite (Al₂O₃) dissolved in molten Cryolite (Na₃AlF₆).', 'sky'],
  ['sticky-chem-20', 'subj-chemistry', 'Hydrocarbons', 'Homologous Series General', 'Alkane: CₙH₂ₙ₊₂  |  Alkene: CₙH₂ₙ  |  Alkyne: CₙH₂ₙ₋₂', 'Isomers share molecular formula, differ in structure.', 'rose'],
  ['sticky-chem-21', 'subj-chemistry', 'Reaction Rates', 'Collision Theory Boosters', '↑Temp · ↑Conc · ↑Surface Area · Catalyst → Faster Rate', 'Smaller solid lumps give larger surface area.', 'emerald'],
  ['sticky-chem-22', 'subj-chemistry', 'Cation Tests', 'NaOH(aq) Precipitate Clues', 'Cu²⁺: Blue  |  Fe²⁺: Dirty green  |  Fe³⁺: Reddish-brown', 'Zn²⁺, Al³⁺, Pb²⁺ dissolve in excess NaOH!', 'amber'],
  ['sticky-chem-23', 'subj-chemistry', 'Anion Tests', 'BaCl₂ / AgNO₃ Confirms', 'SO₄²⁻ + BaCl₂/HCl → White insol. ppt  |  Cl⁻ + AgNO₃ → White ppt', 'NO₃⁻ gives Brown Ring with FeSO₄ + conc. H₂SO₄.', 'violet'],
  ['sticky-chem-24', 'subj-chemistry', 'Air & Gases', 'Noble Gases Uses', 'He: balloons · Ne: ads · Ar: bulbs (inert) · CO₂: fire extinguisher', 'Nitrogen makes up ~78% of dry air.', 'teal'],
  ['sticky-chem-25', 'subj-chemistry', 'Polymers', 'Addition vs Condensation', 'Polythene: addition (ethene) | Nylon / Terylene: condensation', 'Condensation eliminates a small molecule like H₂O.', 'sky'],

  // =====================================
  // BIOLOGY (25 Crisp Visual Notes)
  // =====================================
  ['sticky-bio-1', 'subj-biology', 'Osmosis', 'Hypotonic vs Hypertonic Cells', 'Hypotonic → Plant Turgid / RBC Lysis  |  Hypertonic → Plasmolysis', 'Plant cellulose cell wall prevents bursting!', 'emerald', 'osmosis_cell'],
  ['sticky-bio-2', 'subj-biology', 'Genetics', 'Mendelian Cross Ratios', 'Monohybrid F₂ = 3:1  |  Dihybrid F₂ = 9:3:3:1  |  Test Cross = 1:1', 'Aa × Aa gives 1 AA : 2 Aa : 1 aa.', 'sky', 'punnett_square'],
  ['sticky-bio-3', 'subj-biology', 'Nitrogen Cycle', '4 Nitrogen Microbes Path', 'Rhizobium (N₂→NH₄⁺) → Nitrosomonas (NO₂⁻) → Nitrobacter (NO₃⁻)', 'Pseudomonas denitrifies NO₃⁻ back into N₂ gas.', 'teal', 'nitrogen_cycle'],
  ['sticky-bio-4', 'subj-biology', 'Circulation', '4 Heart Chambers & Vessels', 'Arteries carry AWAY from heart  |  Veins carry INTO heart', 'Pulmonary ARTERY carries deoxygenated blood!', 'rose', 'heart_chambers'],
  ['sticky-bio-5', 'subj-biology', 'Cell Organelles', 'Organelle Job Match', 'Mitochondria = ATP | Ribosome = Protein | Golgi = Packaging', 'Lysosome = intracellular digestion ("suicide bag").', 'amber'],
  ['sticky-bio-6', 'subj-biology', 'Cell Division', 'Mitosis vs Meiosis Contrast', 'Mitosis: 2 identical 2n cells  |  Meiosis: 4 varied n gametes', 'Crossing-over happens in Meiosis Prophase I.', 'violet'],
  ['sticky-bio-7', 'subj-biology', 'Blood Groups', 'ABO & Universal Rules', 'O (ii) = Universal Donor  |  AB (IᴬIᴮ) = Universal Recipient', 'Parents Iᴬi × Iᴮi can produce A, B, AB, and O.', 'sky'],
  ['sticky-bio-8', 'subj-biology', 'Sex-Linked Traits', 'X-Linked Inheritance Rule', 'Father passes X-linked gene ONLY to Daughters (carriers), NOT Sons', 'Examples: Colour blindness & Haemophilia.', 'rose'],
  ['sticky-bio-9', 'subj-biology', 'Photosynthesis', 'Light vs Calvin Stage', 'Light (Thylakoid): H₂O → O₂ + ATP  |  Dark (Stroma): CO₂ → Glucose', 'Oxygen gas comes from WATER, not CO₂!', 'emerald'],
  ['sticky-bio-10', 'subj-biology', 'Respiration', 'Aerobic vs Anaerobic ATP', 'Aerobic = 38 ATP  |  Anaerobic = 2 ATP (Lactic acid in muscle)', 'Yeast ferments glucose into Ethanol + CO₂.', 'amber'],
  ['sticky-bio-11', 'subj-biology', 'Plant Hormones', 'Auxin, ABA & Ethylene', 'Auxin: +Phototropism (shoot)  |  Ethylene: Ripening  |  ABA: Stomata close', 'High auxin promotes shoot growth but inhibits root growth.', 'violet'],
  ['sticky-bio-12', 'subj-biology', 'Digestive Enzymes', 'Enzyme, Substrate & pH', 'Ptyalin (mouth, alkaline) · Pepsin (stomach, acidic) · Trypsin (duodenum)', 'Bile EMULSIFIES fats (contains NO enzymes!).', 'teal'],
  ['sticky-bio-13', 'subj-biology', 'Kidney & Excretion', 'Nephron Filtering Steps', 'Bowman Capsule: Ultrafiltration  |  Tubules: Selective Reabsorption', 'ADH increases water reabsorption in collecting duct.', 'sky'],
  ['sticky-bio-14', 'subj-biology', 'Nervous System', 'Brain Regions & Reflex Arc', 'Cerebrum = Thought · Cerebellum = Balance · Medulla = Breathing/Heart', 'Reflex arc bypasses the brain via spinal cord!', 'rose'],
  ['sticky-bio-15', 'subj-biology', 'Sense Organs', 'Eye Defects & Corrections', 'Myopia (short-sight) → Concave lens  |  Hypermetropia → Convex lens', 'Rods = dim light; Cones = bright colour vision.', 'emerald'],
  ['sticky-bio-16', 'subj-biology', 'Ecology', 'Food Chain Energy Rule', 'Only ~10% of energy transfers up each trophic level', 'Producers (autotrophs) sit at the pyramid base.', 'amber'],
  ['sticky-bio-17', 'subj-biology', 'Plant Transport', 'Xylem vs Phloem', 'Xylem = Water & Minerals UP (dead)  |  Phloem = Sugar Translocation (living)', 'Transpiration pull drives water up the xylem.', 'violet'],
  ['sticky-bio-18', 'subj-biology', 'Microorganisms', 'Vectors & Pathogens', 'Anopheles → Malaria · Tsetse → Sleeping Sickness · Aedes → Yellow Fever', 'Housefly spreads Cholera & Typhoid mechanically.', 'teal'],
  ['sticky-bio-19', 'subj-biology', 'Evolution', 'Lamarck vs Darwin Theory', 'Darwin: Natural Selection of heritable variations', 'Analogous = same function, diff origin (bird vs insect wing).', 'sky'],
  ['sticky-bio-20', 'subj-biology', 'Skeleton & Joints', 'Joint Types & Examples', 'Ball & Socket (Shoulder/Hip) · Hinge (Knee/Elbow) · Pivot (Atlas/Axis)', 'Tendon joins Muscle-to-Bone; Ligament joins Bone-to-Bone.', 'rose'],
  ['sticky-bio-21', 'subj-biology', 'Reproduction', 'Double Fertilisation in Plants', 'Male gamete + Egg → Zygote (2n)  |  Male + Polar nuclei → Endosperm (3n)', 'Ovule becomes Seed; Ovary becomes Fruit.', 'emerald'],
  ['sticky-bio-22', 'subj-biology', 'Food Tests', '4 Lab Reagents Memory', 'Starch → Iodine (Blue-black)  |  Protein → Biuret (Violet)', 'Reducing sugar + Benedict → Brick-red on heating.', 'amber'],
  ['sticky-bio-23', 'subj-biology', 'Endocrine Hormones', 'Gland & Target Match', 'Insulin ↓ Blood Sugar  |  Glucagon ↑ Sugar  |  Adrenaline = Fight/Flight', 'Thyroxine (needs Iodine) controls metabolic rate.', 'violet'],
  ['sticky-bio-24', 'subj-biology', 'Vitamins & Deficiencies', 'Vitamin Deficiency Table', 'Vit A: Night blindness · Vit C: Scurvy · Vit D: Rickets · Vit K: Clotting', 'Kwashiorkor = Protein deficiency in children.', 'teal'],
  ['sticky-bio-25', 'subj-biology', 'Adaptation', 'Xerophytes vs Hydrophytes', 'Xerophyte (dry): Waxy cuticle, sunken stomata, spines', 'Mangrove pneumatophores = breathing roots in swamps.', 'sky'],
];

export function buildStickyItemsFromTuples(
  tuples: CompactStickyTuple[],
  now = new Date().toISOString(),
): RevisionItem[] {
  return tuples.map(([id, subjectId, topic, title, visualCue, hook, color, diagramKind]) => ({
    id,
    subjectId,
    type: 'note',
    topic,
    title,
    summary: visualCue,
    visualCue,
    memoryHook: hook,
    stickyColor: color,
    diagramKind,
    difficulty: 'high_yield',
    createdAt: now,
  }));
}

export function getExpandedStickyNotes(now = new Date().toISOString()): RevisionItem[] {
  return [
    ...buildStickyItemsFromTuples(STEM_AND_ENGLISH_STICKY_TUPLES, now),
    ...getExtraSubjectStickyNotes(now),
  ];
}
