import type { RevisionItem } from '../src/types/app.ts';
import { getExtraSubjectFlashcards } from './flashcards-extra-seed.ts';

export type CompactFlashcardTuple = [
  id: string,
  subjectId: string,
  topic: string,
  title: string,
  front: string,
  back: string,
  hook: string,
];

const STEM_AND_ENGLISH_FLASHCARDS: CompactFlashcardTuple[] = [
  // =====================================
  // USE OF ENGLISH (25 Flashcards)
  // =====================================
  ['fc-eng-1', 'subj-english', 'Question Tags', 'Negative Adverb Question Tag', 'What question tag completes: "She scarcely visits her cousins, _____?"', 'DOES SHE? — "Scarcely" (like hardly, seldom, barely) already carries negative sense, so it takes a positive tag.', 'Secret negative adverbs take positive tags.'],
  ['fc-eng-2', 'subj-english', 'Concord', 'Neither / Nor Proximity', 'Which verb agrees in: "Neither the principal nor the teachers (was / were) informed"?', 'WERE — With neither...nor or either...or, the verb agrees with the nearest subject ("teachers").', 'Match the noun closest to the blank.'],
  ['fc-eng-3', 'subj-english', 'Concord', 'A Number vs The Number', 'Which takes a singular verb: "A number of girls" or "The number of girls"?', '"The number of girls" takes a SINGULAR verb (e.g. IS rising); "A number of girls" takes a PLURAL verb (ARE here).', '"THE" locks one figure; "A" means many.'],
  ['fc-eng-4', 'subj-english', 'Prepositions', 'Comprise vs Consist', 'Spot the error: "The committee comprises of five directors."', 'Remove "OF" — say "comprises five directors" or "consists of five directors".', 'Consist takes OF; Comprise flies solo.'],
  ['fc-eng-5', 'subj-english', 'Unreal Past', 'High Time + Subject Rule', 'Choose correctly: "It is high time we (go / went) home."', 'WENT — Phrases like "It is high time + subject" require Simple Past tense.', 'High time + subject = instant past tense.'],
  ['fc-eng-6', 'subj-english', 'Adjective Order', 'Order of Adjectives', 'Arrange correctly: (leather / black / new / nice) bag.', 'A nice new black leather bag — Opinion → Age → Colour → Material (OSASCOMP).', 'Age always comes before Colour.'],
  ['fc-eng-7', 'subj-english', 'Vowels', 'Misleading Vowel Spellings', 'What vowel sound appears in "quay", "bury", and the first syllable of "women"?', 'quay = /iː/ (like key); bury = /e/ (like berry); women = /ɪ/ (like bit).', 'Never judge English vowels by spelling alone.'],
  ['fc-eng-8', 'subj-english', 'Emphatic Stress', 'Emphatic Stress Strategy', 'How do you solve: "AYO drove the new bus to Ibadan"?', 'Pick the question that contradicts ONLY "AYO" (e.g. "Did Bello drive the new bus to Ibadan?").', 'Keep every non-capitalized word true.'],
  ['fc-eng-9', 'subj-english', 'Correlatives', 'No Sooner Partner', 'Complete: "No sooner had we entered _____ the rain began."', 'THAN — "No sooner" always pairs with "than"; "Hardly/Scarcely" pairs with "when".', 'Sooner = comparative = THAN.'],
  ['fc-eng-10', 'subj-english', 'Gerunds', 'Look Forward To', 'Complete: "I look forward to (hear / hearing) from you."', 'HEARING — In "look forward to" and "object to", "to" is a preposition requiring -ing.', 'To + -ing after "look forward to".'],
  ['fc-eng-11', 'subj-english', 'Preferences', 'Prefer vs Would Rather', 'Fill in: "I prefer tea ___ coffee" vs "I would rather stay ___ leave."', 'Prefer X TO Y; Would rather A THAN B.', 'Prefer → TO; Rather → THAN.'],
  ['fc-eng-12', 'subj-english', 'Conditionals', 'Third Conditional Pattern', 'Complete: "If Ada had trained harder, she _____ the medal."', 'WOULD HAVE WON — If + had + V₃ pairs with would have + V₃.', 'Unfulfilled past takes had + V₃.'],
  ['fc-eng-13', 'subj-english', 'Concord', 'As Well As / Together With', 'Choose: "The captain, as well as the players, (is / are) ready."', 'IS — Bracket out "as well as the players"; the verb agrees with "The captain".', 'Ignore parenthetical "with" phrases.'],
  ['fc-eng-14', 'subj-english', 'Uncountable Nouns', 'UTME Uncountable Nouns', 'Correct the phrase: "many furnitures and useful advices".', '"Much furniture and useful advice" (or "pieces of advice") — never pluralise uncountables.', 'Information, equipment, luggage never take -s.'],
  ['fc-eng-15', 'subj-english', 'Pronouns', 'Between You and Me', 'Which is grammatical: "between you and I" or "between you and me"?', 'BETWEEN YOU AND ME — "Between" is a preposition, so it takes the object pronoun "me".', 'Prepositions always take object pronouns.'],
  ['fc-eng-16', 'subj-english', '2-Syllable Stress', 'Noun vs Verb Shift', 'How does stress differ in REcord (noun) vs reCORD (verb)?', 'Noun = 1st syllable (RE-cord); Verb = 2nd syllable (re-CORD).', 'Name first (1); Act second (2).'],
  ['fc-eng-17', 'subj-english', 'Silent Letters', 'Silent Consonants', 'Identify the silent letter in: plumber, castle, sword, gnaw.', 'b (plumber), t (castle), w (sword), g (gnaw).', 'Test pronunciation mentally before answering rhymes.'],
  ['fc-eng-18', 'subj-english', 'Phrasal Verbs', 'Put Off vs Put Out', 'Distinguish "put off", "put out", and "put up with".', 'Put off = postpone; Put out = extinguish; Put up with = tolerate.', 'Off = delay; Out = quench fire.'],
  ['fc-eng-19', 'subj-english', 'Lexis & Structure', 'Hardly Ever + Negative', 'Spot the error: "He did not hardly say a word."', 'Double negative! Say "He hardly said a word."', 'Hardly, barely, scarcely reject "not".'],
  ['fc-eng-20', 'subj-english', 'Prepositions', 'Congratulate & Accuse', 'Which prepositions follow: congratulate, accuse, comply, differ?', 'Congratulate ON; Accuse OF; Comply WITH; Differ FROM.', 'Never write "congratulate for".'],
  ['fc-eng-21', 'subj-english', 'Wounds to Wings', 'Core Novel Theme', 'What transforms pain into growth in the 2027 novel Wounds to Wings?', 'Resilience, moral courage, mentorship, and forgiving without losing dignity.', 'Scars become the fuel for flight.'],
  ['fc-eng-22', 'subj-english', 'Indefinite Pronouns', 'Each / Everyone Agreement', 'Choose: "Everyone in the two halls (has / have) a form."', 'HAS — Each, every, everyone, everybody, nobody always take singular verbs.', 'Each/Every = strictly one by one.'],
  ['fc-eng-23', 'subj-english', 'Reported Speech', 'Backshift on Reporting Verb', 'Convert: He said, "I will travel tomorrow."', 'He said that he WOULD travel THE NEXT DAY (or the following day).', 'Will → would; tomorrow → the next day.'],
  ['fc-eng-24', 'subj-english', 'Consonant Clusters', 'Plosive Voicing Pairs', 'Pair voiceless plosives /p, t, k/ with their voiced partners.', '/p/ ↔ /b/, /t/ ↔ /d/, /k/ ↔ /g/.', 'Touch your throat: /b, d, g/ vibrate.'],
  ['fc-eng-25', 'subj-english', 'Vocabulary', 'Eminent vs Imminent', 'Distinguish "eminent", "imminent", and "immanent".', 'Eminent = famous/distinguished; Imminent = about to happen soon; Immanent = inherent.', 'Eminent = Elite; Imminent = Immediate.'],

  // =====================================
  // MATHEMATICS (25 Flashcards)
  // =====================================
  ['fc-math-1', 'subj-math', 'Quadratics', 'Sum & Product of Roots', 'For ax² + bx + c = 0 with roots α and β, find α + β and αβ.', 'α + β = −b/a and αβ = c/a.', 'Minus sign belongs to sum: −b/a.'],
  ['fc-math-2', 'subj-math', 'Quadratics', 'Symmetric Root Identity', 'Express α² + β² in terms of (α + β) and αβ.', 'α² + β² = (α + β)² − 2αβ.', 'Expand (α + β)² and subtract 2αβ.'],
  ['fc-math-3', 'subj-math', 'Quadratics', 'Discriminant Conditions', 'When does ax² + bx + c = 0 have equal real roots?', 'When the discriminant b² − 4ac = 0.', '> 0 distinct real; < 0 no real roots.'],
  ['fc-math-4', 'subj-math', 'Sequences', 'AP nth Term & Sum', 'State the nth term Tₙ and sum Sₙ of an Arithmetic Progression.', 'Tₙ = a + (n − 1)d; Sₙ = (n/2)[2a + (n − 1)d].', 'Difference d = T₂ − T₁.'],
  ['fc-math-5', 'subj-math', 'Sequences', 'GP Sum to Infinity', 'State S∞ of a Geometric Progression and when it converges.', 'S∞ = a / (1 − r), valid only when |r| < 1.', 'Diverges if |r| ≥ 1.'],
  ['fc-math-6', 'subj-math', 'Indices', 'Fractional Power Rule', 'Rewrite a^(p/q) in radical form.', 'a^(p/q) = (q√a)ᵖ = q√(aᵖ).', 'Denominator q is the root index.'],
  ['fc-math-7', 'subj-math', 'Logarithms', 'Change of Base & Self Log', 'What are logₐ(a), logₐ(1), and logₐ(b) × log_b(a)?', 'logₐ(a) = 1; logₐ(1) = 0; logₐ(b) × log_b(a) = 1.', 'Reciprocal bases multiply to 1.'],
  ['fc-math-8', 'subj-math', 'Trigonometry', 'Special Angle Exact Values', 'Recall sin 30°, cos 30°, sin 45°, and tan 60°.', 'sin 30° = ½; cos 30° = √3/2; sin 45° = √2/2; tan 60° = √3.', '√0/2 to √4/2 gives sin 0°–90°.'],
  ['fc-math-9', 'subj-math', 'Trigonometry', 'CAST Quadrant Signs', 'In which quadrant is tangent positive while sine & cosine are negative?', 'The 3rd quadrant (180° < θ < 270°), where reference angle is θ − 180°.', 'All · Sin · Tan · Cos.'],
  ['fc-math-10', 'subj-math', 'Coordinate Geometry', 'Perpendicular Gradients', 'If line L₁ has gradient m₁ = 2/3, what is the gradient of line L₂ ⊥ L₁?', 'm₂ = −3/2 (since m₁ · m₂ = −1).', 'Flip fraction and negate sign.'],
  ['fc-math-11', 'subj-math', 'Coordinate Geometry', 'Distance & Midpoint', 'Write the distance and midpoint formulas between (x₁,y₁) and (x₂,y₂).', 'd = √[(x₂−x₁)² + (y₂−y₁)²]; M = ((x₁+x₂)/2, (y₁+y₂)/2).', 'Pythagoras on coordinate differences.'],
  ['fc-math-12', 'subj-math', 'Differentiation', 'Second Derivative Test', 'If dy/dx = 0 at x = c, how do you tell a minimum from a maximum?', 'd²y/dx² > 0 ⇒ Minimum; d²y/dx² < 0 ⇒ Maximum.', 'Positive curves upward like a smile (min).'],
  ['fc-math-13', 'subj-math', 'Integration', 'Integral of xⁿ and sin x', 'Find ∫xⁿ dx (n ≠ −1) and ∫sin x dx.', '∫xⁿ dx = xⁿ⁺¹/(n+1) + C; ∫sin x dx = −cos x + C.', 'S-I-N integrates to MINUS cos.'],
  ['fc-math-14', 'subj-math', 'Matrices', '2×2 Inverse Matrix', 'Write the inverse of A = [[a, b], [c, d]] when det = ad − bc ≠ 0.', 'A⁻¹ = (1/(ad − bc)) × [[d, −b], [−c, a]].', 'Swap a,d; negate b,c; divide by det.'],
  ['fc-math-15', 'subj-math', 'Matrices', 'Singular Matrix Condition', 'What makes a 2×2 matrix singular (non-invertible)?', 'Its determinant equals zero: ad − bc = 0.', 'Zero determinant ⇒ division by zero.'],
  ['fc-math-16', 'subj-math', 'Sets', 'Two-Set Union Formula', 'State the cardinality formula for n(A ∪ B).', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', 'Subtract the overlap so it is not counted twice.'],
  ['fc-math-17', 'subj-math', 'Mensuration', 'Cube Volume & Diagonal', 'For a cube of side a, give Volume, Surface Area, and Space Diagonal.', 'V = a³; TSA = 6a²; Space Diagonal = a√3.', '3D Pythagoras: √(a² + a² + a²) = a√3.'],
  ['fc-math-18', 'subj-math', 'Mensuration', 'Cone & Sphere Volumes', 'State the volume of a cone and of a sphere of radius r.', 'Cone: V = ⅓πr²h; Sphere: V = ⁴⁄₃πr³.', 'Cone = one-third of matching cylinder.'],
  ['fc-math-19', 'subj-math', 'Polygons', 'Interior & Exterior Angles', 'For a regular n-sided polygon, what is each exterior angle?', 'Exterior angle = 360° / n; Interior = 180° − Exterior.', 'Exterior angles of ANY convex polygon sum to 360°.'],
  ['fc-math-20', 'subj-math', 'Sine & Cosine Rules', 'When to Use Cosine Rule', 'Write the Cosine Rule for side a in ΔABC.', 'a² = b² + c² − 2bc cos A.', 'Use for SAS or all 3 sides (SSS).'],
  ['fc-math-21', 'subj-math', 'Statistics', 'Effect of Adding Constant on SD', 'If 5 is added to every score in a dataset, what happens to Mean and SD?', 'Mean increases by 5; Standard Deviation stays UNCHANGED.', 'Shifting all data moves centre, not spread.'],
  ['fc-math-22', 'subj-math', 'Variation', 'Inverse & Joint Variation', 'Write y varies directly as x and inversely as √z.', 'y = kx / √z (find constant k from given initial values).', 'Always solve for k first.'],
  ['fc-math-23', 'subj-math', 'Number Bases', 'Base Validity Rule', 'Can the number 354 exist in base 5?', 'No! Every digit in base b must be strictly less than b (0 to b−1).', 'Highest digit in base 5 is 4.'],
  ['fc-math-24', 'subj-math', 'Probability', 'Independent Events', 'If A and B are independent, find P(A and B) and P(A or B).', 'P(A ∩ B) = P(A)·P(B); P(A ∪ B) = P(A) + P(B) − P(A ∩ B).', 'Mutually exclusive means P(A ∩ B) = 0.'],
  ['fc-math-25', 'subj-math', 'Surds', 'Rationalising a Conjugate', 'How do you rationalise 1 / (√5 − √2)?', 'Multiply top & bottom by conjugate (√5 + √2) to get (√5 + √2) / 3.', '(a − b)(a + b) = a² − b² removes roots.'],

  // =====================================
  // PHYSICS (25 Flashcards)
  // =====================================
  ['fc-phy-1', 'subj-physics', 'Projectiles', 'Velocity at Maximum Height', 'What are vertical and horizontal velocities at a projectile’s peak?', 'v_y = 0, while horizontal velocity v_x = u cos θ stays constant (non-zero).', 'Gravity acts only vertically.'],
  ['fc-phy-2', 'subj-physics', 'Projectiles', 'Range & Angle for Max Range', 'Give Range formula R and the launch angle for maximum horizontal range.', 'R = u² sin(2θ) / g; maximum range occurs at θ = 45°.', 'Complementary angles (30° & 60°) give equal range.'],
  ['fc-phy-3', 'subj-physics', 'Scalars & Vectors', 'Scalar vs Vector Traps', 'Classify Work Done, Electric Current, Momentum, and Pressure.', 'Work, Current, Pressure = SCALARS; Momentum = VECTOR.', 'Current has direction in wires yet adds as a scalar.'],
  ['fc-phy-4', 'subj-physics', 'Gas Laws', 'Temperature Unit Rule', 'If gas at 27°C has volume V, what Kelvin temperature doubles V at fixed P?', '27°C = 300 K → double to 600 K = 327°C (NOT 54°C!).', 'Always add 273 before gas ratios.'],
  ['fc-phy-5', 'subj-physics', 'Calorimetry', 'Latent Heat vs Specific Heat', 'Distinguish Q = mcΔθ from Q = mL.', 'Q = mcΔθ changes temperature; Q = mL changes state (melt/boil) at constant T.', 'Phase change happens flat at constant T.'],
  ['fc-phy-6', 'subj-physics', 'Electricity', 'EMF & Internal Resistance', 'Relate EMF E, terminal PD V, current I, external R, and internal r.', 'E = I(R + r) = V + Ir; lost volts = Ir.', 'When I = 0 (open circuit), V = E.'],
  ['fc-phy-7', 'subj-physics', 'Resistors', 'Parallel Resistor Property', 'Compare total resistance R_p of resistors in parallel vs individual values.', '1/R_p = 1/R₁ + 1/R₂ + ...; R_p is ALWAYS less than the smallest resistor.', 'Parallel branches share the same voltage.'],
  ['fc-phy-8', 'subj-physics', 'Optics', 'Lens Sign Convention', 'In Real-is-Positive convention, state the signs of f and v for real vs virtual images.', 'Converging lens/concave mirror: +f; Diverging/convex: −f. Real image: +v; Virtual: −v.', 'Real = +v & inverted; Virtual = −v & erect.'],
  ['fc-phy-9', 'subj-physics', 'Refraction', 'Total Internal Reflection', 'State the two conditions required for Total Internal Reflection (TIR).', '1) Light travels from denser to less dense medium; 2) Incidence angle i > critical angle C (sin C = 1/n).', 'Used in optical fibres and periscopes.'],
  ['fc-phy-10', 'subj-physics', 'Transformers', 'Why DC Fails in Transformers', 'State the ideal transformer ratio and why transformers need AC.', 'Vp/Vs = Np/Ns = Is/Ip. Transformers require changing magnetic flux, which steady DC cannot create.', 'Laminating core reduces Eddy Current heating.'],
  ['fc-phy-11', 'subj-physics', 'AC Circuits', 'RLC Series Resonance', 'What happens at resonance frequency f₀ = 1/(2π√LC) in an RLC circuit?', 'Inductive reactance X_L equals capacitive X_C; impedance Z = R (minimum), so current I is MAXIMUM.', 'Voltage across L and C cancel in phase.'],
  ['fc-phy-12', 'subj-physics', 'Nuclear Physics', 'Half-Life Formula', 'If a radioactive sample starts at 80 g with T½ = 4 days, how much remains after 12 days?', '10 g — n = 12/4 = 3 half-lives; N = 80 × (½)³ = 10 g.', 'Divide mass by 2 for each half-life.'],
  ['fc-phy-13', 'subj-physics', 'Radioactivity', 'Alpha & Beta Decay Shifts', 'How do mass number A and atomic number Z change after α and β⁻ emission?', 'α (⁴₂He): A − 4, Z − 2; β⁻ (⁰₋₁e): A unchanged, Z + 1.', 'γ ray changes neither A nor Z.'],
  ['fc-phy-14', 'subj-physics', 'Machines', 'Efficiency, MA & VR', 'Write the efficiency formula and state what Velocity Ratio depends on.', 'Efficiency = (MA / VR) × 100%. VR depends strictly on machine geometry (never friction).', 'For pulleys, VR = number of pulleys.'],
  ['fc-phy-15', 'subj-physics', 'Hooke’s Law', 'Elastic Potential Energy', 'Give the energy stored in a stretched spring of constant k and extension e.', 'E = ½Fe = ½ke².', 'Area under Force-Extension triangle.'],
  ['fc-phy-16', 'subj-physics', 'Momentum', 'Newton’s 2nd Law & Impulse', 'Relate Force, change in momentum, and collision time.', 'F = Δp / Δt; Impulse = FΔt = mv − mu.', 'Airbags lengthen Δt to lower impact force F.'],
  ['fc-phy-17', 'subj-physics', 'Simple Harmonic Motion', 'Pendulum Period Factors', 'Does doubling the mass of a pendulum bob change its period T = 2π√(L/g)?', 'No! Period T depends only on length L and gravity g, NOT bob mass.', 'Quadruple length L → doubles period T.'],
  ['fc-phy-18', 'subj-physics', 'Waves', 'Longitudinal vs Transverse', 'Which wave type can be polarised: Sound or Light?', 'Light (transverse) can be polarised; Sound (longitudinal) CANNOT be polarised.', 'Only transverse vibrations polarise.'],
  ['fc-phy-19', 'subj-physics', 'Waves', 'Node-to-Node Spacing', 'What is the distance between two adjacent nodes in a stationary wave?', 'Half a wavelength (λ / 2).', 'Node to nearest antinode is λ / 4.'],
  ['fc-phy-20', 'subj-physics', 'Capacitors', 'Series vs Parallel Capacitors', 'How do capacitors add in parallel vs series (compare with resistors)?', 'Parallel: C_total = C₁ + C₂; Series: 1/C_total = 1/C₁ + 1/C₂ (opposite to resistors!).', 'Energy stored = ½CV².'],
  ['fc-phy-21', 'subj-physics', 'Gravitation', 'Inverse Square Gravity', 'If an orbiting satellite doubles its distance r from Earth’s centre, what happens to gravity?', 'Force and g drop to ¼ of their original value (g ∝ 1/r²).', '2² = 4 in denominator.'],
  ['fc-phy-22', 'subj-physics', 'Thermal Expansion', 'Area & Volume Expansivity', 'Relate linear (α), area (β), and cubic/volume (γ) expansivities.', 'β = 2α and γ = 3α (ratio 1 : 2 : 3).', 'Real expansivity = apparent + vessel.'],
  ['fc-phy-23', 'subj-physics', 'Fluids', 'Archimedes & Flotation', 'State the Principle of Flotation.', 'A floating body displaces its OWN WEIGHT of the fluid in which it floats.', 'Upthrust = Weight of fluid displaced.'],
  ['fc-phy-24', 'subj-physics', 'Meters', 'Ammeter & Voltmeter Shunt/Multiplier', 'How do you convert a galvanometer into an ammeter vs a voltmeter?', 'Ammeter: low-resistance SHUNT in parallel; Voltmeter: high-resistance MULTIPLIER in series.', 'Ideal ammeter R = 0; ideal voltmeter R = ∞.'],
  ['fc-phy-25', 'subj-physics', 'Sound', 'Overtones in Pipes', 'What harmonics exist in a closed pipe vs an open pipe?', 'Closed pipe (node at closed end): ODD harmonics only (f₀, 3f₀, 5f₀); Open pipe: ALL harmonics (f₀, 2f₀, 3f₀).', 'Closed pipe fundamental f₀ = v / (4L).'],

  // =====================================
  // CHEMISTRY (25 Flashcards)
  // =====================================
  ['fc-chem-1', 'subj-chemistry', 'Stoichiometry', '4 Mole Conversion Formulas', 'Give 4 ways to calculate moles n.', 'n = mass/Mr = C·V(dm³) = V_gas(dm³)/22.4 (s.t.p.) = N / (6.02×10²³).', 'Divide cm³ by 1000 to get dm³.'],
  ['fc-chem-2', 'subj-chemistry', 'Titration', 'Molarity Titration Equation', 'Write the titration formula for acid + base.', '(C_A · V_A) / (C_B · V_B) = n_A / n_B.', 'Use coefficients from balanced equation!'],
  ['fc-chem-3', 'subj-chemistry', 'Acids & pH', 'pH of Dibasic H₂SO₄', 'Find the pH of 0.05 M H₂SO₄.', 'pH = 1 — H₂SO₄ is dibasic, so [H⁺] = 2 × 0.05 = 0.1 M = 10⁻¹ M.', 'Always multiply molarity by basicity.'],
  ['fc-chem-4', 'subj-chemistry', 'Electrolysis', 'Faraday’s First Law', 'Write Faraday’s electrolysis mass equation and value of 1 F.', 'm = (Q·M) / (n·F) = (I·t·M) / (n·F); 1 F = 96,500 C/mol e⁻.', 'Cu²⁺ needs n = 2; Al³⁺ needs n = 3.'],
  ['fc-chem-5', 'subj-chemistry', 'Electrolysis', 'Cathode vs Anode Signs', 'In an electrolytic cell, which electrode is negative and where does reduction occur?', 'Cathode is NEGATIVE (PANIC) and is where REDUCTION (gain of e⁻) always occurs.', 'Red Cat (Reduction at Cathode), An Ox.'],
  ['fc-chem-6', 'subj-chemistry', 'Equilibrium', 'Effect of Catalyst on Kc', 'Does adding Iron catalyst in Haber Process shift equilibrium yield or Kc?', 'Neither! A catalyst speeds forward & reverse rates equally, reaching equilibrium faster with the same yield.', 'Only TEMPERATURE changes Kc.'],
  ['fc-chem-7', 'subj-chemistry', 'Equilibrium', 'Pressure Shift Rule', 'When pressure rises on N₂(g) + 3H₂(g) ⇌ 2NH₃(g), which way does it shift?', 'Right (forward) — higher pressure favours the side with fewer gas moles (4 moles → 2 moles).', 'No effect if Δn_gas = 0.'],
  ['fc-chem-8', 'subj-chemistry', 'Periodicity', 'Trends Across Period 3', 'How do atomic radius, ionisation energy, and electronegativity change left-to-right?', 'Atomic radius DECREASES (higher nuclear pull); Ionisation energy & Electronegativity INCREASE.', 'Fluorine is the most electronegative element.'],
  ['fc-chem-9', 'subj-chemistry', 'Gas Drying', 'Drying Ammonia & H₂S', 'Which drying agents dry NH₃(g) and H₂S(g) safely?', 'NH₃ → Quicklime (CaO); H₂S → Fused CaCl₂ (conc. H₂SO₄ reacts with both!).', 'Dry basic gas with basic CaO.'],
  ['fc-chem-10', 'subj-chemistry', 'Gas Laws', "Graham's Law of Diffusion", 'Compare diffusion rates of H₂ (Mr=2) and O₂ (Mr=32).', 'R(H₂) / R(O₂) = √(32/2) = √16 = 4 — Hydrogen diffuses 4× faster.', 'Lighter gas moves faster.'],
  ['fc-chem-11', 'subj-chemistry', 'Oxides', 'Amphoteric Oxides Trio', 'Name the 3 classic amphoteric oxides in UTME Chemistry.', 'ZnO, Al₂O₃, and PbO (react with both acids and strong alkalis).', 'ZAP = Zinc, Aluminium, Lead.'],
  ['fc-chem-12', 'subj-chemistry', 'Water Hardness', 'Permanent Hardness Removal', 'How do you soften permanent water hardness (CaSO₄ / MgSO₄)?', 'Add washing soda (Na₂CO₃), use ion-exchange resin, or distil (boiling only removes temporary Ca(HCO₃)₂).', 'Temporary = boil; Permanent = Na₂CO₃.'],
  ['fc-chem-13', 'subj-chemistry', 'Organic Chemistry', 'Terminal Alkyne Test', 'How do you distinguish ethyne (C₂H₂) from ethene (C₂H₄)?', 'Both decolourize Br₂ water, but only ethyne gives a red ppt with ammoniacal Cu₂Cl₂ (or white with AgNO₃).', 'Terminal ≡CH has weakly acidic H.'],
  ['fc-chem-14', 'subj-chemistry', 'Organic Chemistry', 'Esterification Reaction', 'What forms when ethanoic acid reacts with ethanol + conc. H₂SO₄?', 'Ethyl ethanoate (sweet fruity ester) + water.', 'Conc. H₂SO₄ acts as catalyst & dehydrating agent.'],
  ['fc-chem-15', 'subj-chemistry', 'Cation Tests', 'Copper & Iron with NaOH(aq)', 'State the precipitate colours of Cu²⁺, Fe²⁺, and Fe³⁺ with NaOH(aq).', 'Cu²⁺ = Blue; Fe²⁺ = Dirty green; Fe³⁺ = Reddish-brown (all insoluble in excess).', 'Zn²⁺, Al³⁺, Pb²⁺ white ppts dissolve in excess NaOH.'],
  ['fc-chem-16', 'subj-chemistry', 'Anion Tests', 'Sulfate vs Chloride Test', 'How do you confirm SO₄²⁻ vs Cl⁻ ions in solution?', 'SO₄²⁻ + BaCl₂ + dil. HCl → white insoluble ppt; Cl⁻ + AgNO₃ + dil. HNO₃ → white ppt (soluble in NH₃(aq)).', 'Acidify first to eliminate CO₃²⁻ interference.'],
  ['fc-chem-17', 'subj-chemistry', 'Thermochemistry', 'Spontaneity Equation', 'When is a chemical reaction thermodynamically spontaneous?', 'When Gibbs free energy ΔG = ΔH − TΔS < 0.', 'Negative ΔG drives spontaneity.'],
  ['fc-chem-18', 'subj-chemistry', 'Bonding', 'Hydrogen Bonding Effects', 'Why does H₂O have a much higher boiling point than H₂S?', 'Strong intermolecular HYDROGEN BONDS in H₂O (O is strongly electronegative; H₂S has only weak dipole forces).', 'H-bonds form with N, O, or F.'],
  ['fc-chem-19', 'subj-chemistry', 'Hybridisation', 'Carbon Geometry Summary', 'Match sp³, sp², and sp carbon shapes and bond angles.', 'sp³ = Tetrahedral (109.5°); sp² = Trigonal planar (120°); sp = Linear (180°).', 'Count sigma regions around carbon.'],
  ['fc-chem-20', 'subj-chemistry', 'Extraction', 'Cryolite in Aluminium', 'Why is bauxite (Al₂O₃) dissolved in molten cryolite (Na₃AlF₆)?', 'To lower the melting point from ~2045°C down to ~950°C and boost conductivity.', 'Graphite anodes burn away to CO₂.'],
  ['fc-chem-21', 'subj-chemistry', 'Industrial', 'Contact Process Catalyst', 'Name the catalyst and key step in the Contact Process for H₂SO₄.', 'Vanadium(V) oxide (V₂O₅) oxidises SO₂ → SO₃; SO₃ dissolves in conc. H₂SO₄ to form oleum.', 'Adding SO₃ straight to water makes acid mist.'],
  ['fc-chem-22', 'subj-chemistry', 'Nuclear/Atomic', 'Isotopes vs Allotropes', 'Define isotopes vs allotropes with one example each.', 'Isotopes: same atomic number, different mass number (³⁵Cl, ³⁷Cl). Allotropes: different structural forms of same element (Diamond, Graphite).', 'Isotope = atoms; Allotrope = element structures.'],
  ['fc-chem-23', 'subj-chemistry', 'Polymers', 'Addition vs Condensation', 'Distinguish polythene from nylon-6,6.', 'Polythene = addition polymerisation of ethene (no by-product); Nylon = condensation polymer (eliminates small molecule like H₂O/HCl).', 'Plastics & rubbers vs polyamides/polyesters.'],
  ['fc-chem-24', 'subj-chemistry', 'Redox', 'Oxidising vs Reducing Agent', 'In Zn + Cu²⁺ → Zn²⁺ + Cu, identify the reducing agent.', 'Zn is the reducing agent (it gets oxidised from 0 to +2 by losing 2e⁻).', 'Reducing agent gives electrons away.'],
  ['fc-chem-25', 'subj-chemistry', 'Solubility', 'Solubility Curve Reading', 'How do you find mass of salt crystallising when saturated solution cools from 60°C to 20°C?', 'Subtract solubility at 20°C from solubility at 60°C, then scale to solvent mass.', 'Gases become LESS soluble as water warms!'],

  // =====================================
  // BIOLOGY (25 Flashcards)
  // =====================================
  ['fc-bio-1', 'subj-biology', 'Osmosis', 'Hypotonic vs Hypertonic', 'What happens to a red blood cell and a plant cell in distilled water?', 'RBC swells and bursts (haemolysis); plant cell becomes TURGID (cell wall prevents bursting).', 'Hypertonic shrinks animal cells (crenation) and plasmolyses plants.'],
  ['fc-bio-2', 'subj-biology', 'Cell Organelles', 'Mitochondria & Ribosomes', 'Match ATP production, protein synthesis, packaging, and autophagy to organelles.', 'Mitochondria = ATP; Ribosome = Protein; Golgi body = Packaging/secretion; Lysosome = Digestion.', 'Chloroplast = photosynthesis in plants only.'],
  ['fc-bio-3', 'subj-biology', 'Genetics', 'Mendelian F₂ Ratios', 'Give F₂ phenotypic ratios for monohybrid and dihybrid crosses.', 'Monohybrid F₂ = 3:1 (genotypic 1:2:1); Dihybrid F₂ = 9:3:3:1.', 'Test cross with recessive gives 1:1.'],
  ['fc-bio-4', 'subj-biology', 'Blood Groups', 'Universal Donor & Recipient', 'Which ABO blood group is universal donor and why?', 'Group O (genotype ii) — its RBCs lack A and B surface antigens.', 'Group AB lacks anti-A/anti-B plasma antibodies.'],
  ['fc-bio-5', 'subj-biology', 'Sex Linkage', 'Colour-Blind Father Cross', 'Can a colour-blind father pass the trait directly to his biological son?', 'No! Fathers give Y chromosome to sons and X chromosome (carrier) to ALL daughters.', 'X-linked traits skip via carrier mothers.'],
  ['fc-bio-6', 'subj-biology', 'Cell Division', 'Mitosis vs Meiosis', 'Compare chromosome number and daughter cell count in mitosis vs meiosis.', 'Mitosis: 2 identical diploid (2n) cells; Meiosis: 4 genetically distinct haploid (n) gametes.', 'Crossing-over in Prophase I boosts variation.'],
  ['fc-bio-7', 'subj-biology', 'Circulation', 'Pulmonary Artery Exception', 'Which artery carries deoxygenated blood and which vein carries oxygenated blood?', 'Pulmonary ARTERY (right ventricle → lungs) is deoxygenated; Pulmonary VEIN (lungs → left atrium) is oxygenated.', 'Artery = Away; Vein = Into heart.'],
  ['fc-bio-8', 'subj-biology', 'Circulation', 'Hepatic Portal Vein', 'Where does the hepatic portal vein carry absorbed nutrients?', 'From the small intestine villi straight to the LIVER (for glucose regulation & detoxification).', 'Bypasses systemic circulation first.'],
  ['fc-bio-9', 'subj-biology', 'Photosynthesis', 'Source of Released O₂', 'In photosynthesis, does O₂ gas come from CO₂ or H₂O?', 'From photolysis (splitting) of WATER (H₂O) during the light stage in thylakoid grana.', 'CO₂ builds the glucose in the Calvin stroma stage.'],
  ['fc-bio-10', 'subj-biology', 'Respiration', 'Aerobic vs Anaerobic ATP', 'Compare ATP yield and end products of aerobic vs muscle anaerobic respiration.', 'Aerobic = 38 ATP (CO₂ + H₂O); Muscle anaerobic = 2 ATP + Lactic Acid (oxygen debt).', 'Yeast produces Ethanol + CO₂.'],
  ['fc-bio-11', 'subj-biology', 'Plant Hormones', 'Auxin, Ethylene & ABA', 'State the roles of Auxin, Ethylene, and Abscisic Acid (ABA).', 'Auxin: phototropism & cell elongation; Ethylene: fruit ripening; ABA: stomatal closure & dormancy.', 'Gibberellin breaks seed dormancy & lengthens stems.'],
  ['fc-bio-12', 'subj-biology', 'Digestion', 'Role of Bile', 'Does bile contain digestive enzymes? What does it do?', 'No enzymes! Bile salts EMULSIFY fats into tiny droplets and neutralise acidic chyme in the duodenum.', 'Produced by liver, stored in gall bladder.'],
  ['fc-bio-13', 'subj-biology', 'Excretion', 'Bowman Capsule vs Tubules', 'Name the two main urine-formation processes in the kidney nephron.', 'Ultrafiltration in Bowman’s capsule; Selective reabsorption (glucose, water, salts) in tubules.', 'ADH controls water reabsorption.'],
  ['fc-bio-14', 'subj-biology', 'Nervous System', 'Cerebellum vs Medulla', 'Distinguish Cerebrum, Cerebellum, and Medulla Oblongata.', 'Cerebrum = memory/thinking; Cerebellum = balance & posture; Medulla = involuntary breathing & heartbeat.', 'Spinal cord handles quick reflex arcs.'],
  ['fc-bio-15', 'subj-biology', 'Sense Organs', 'Myopia vs Hypermetropia', 'What lens corrects short-sightedness (myopia) vs long-sightedness?', 'Myopia (image forms BEFORE retina) → Concave (diverging) lens; Hypermetropia → Convex lens.', 'Astigmatism needs cylindrical lenses.'],
  ['fc-bio-16', 'subj-biology', 'Ecology', '10% Energy Transfer Rule', 'Why are food chains usually limited to 4 or 5 trophic levels?', 'Only ~10% of energy passes to the next level; ~90% is lost via respiration, heat, and excretion.', 'Energy pyramid is ALWAYS upright.'],
  ['fc-bio-17', 'subj-biology', 'Plant Transport', 'Xylem vs Phloem', 'Contrast what Xylem and Phloem transport and their flow directions.', 'Xylem (dead lignified vessels): water & mineral salts UP only; Phloem (living sieve tubes): sugars UP & DOWN (translocation).', 'Ringing bark blocks phloem first.'],
  ['fc-bio-18', 'subj-biology', 'Pathogens', 'Mosquito & Fly Vectors', 'Match female Anopheles, Aedes, Tsetse fly, and Blackfly to diseases.', 'Anopheles → Malaria; Aedes → Yellow Fever; Tsetse → Sleeping sickness; Blackfly → River blindness.', 'Housefly spreads typhoid & cholera mechanically.'],
  ['fc-bio-19', 'subj-biology', 'Joints', 'Tendon vs Ligament', 'State the difference between a tendon and a ligament.', 'Tendon attaches MUSCLE to BONE; Ligament attaches BONE to BONE across a joint.', 'Synovial fluid lubricates movable joints.'],
  ['fc-bio-20', 'subj-biology', 'Reproduction', 'Double Fertilisation', 'In flowering plants, what do the 2 male nuclei fuse with?', 'One fuses with the egg cell → diploid zygote (2n); the second fuses with polar nuclei → triploid endosperm (3n).', 'Ovule → Seed; Ovary → Fruit.'],
  ['fc-bio-21', 'subj-biology', 'Food Tests', 'Biuret vs Benedict Test', 'What reagents test for Starch, Protein, and Reducing Sugar?', 'Starch = Iodine (blue-black); Protein = Biuret (purple/violet); Reducing sugar = Benedict’s heated (brick-red).', 'Fats give translucent spot or Sudan III red.'],
  ['fc-bio-22', 'subj-biology', 'Hormones', 'Insulin vs Glucagon', 'How do Insulin and Glucagon regulate blood glucose?', 'Insulin lowers high blood sugar (glucose → glycogen in liver); Glucagon raises low sugar back up.', 'Secreted by Islets of Langerhans in pancreas.'],
  ['fc-bio-23', 'subj-biology', 'Vitamins', 'Fat-Soluble & Deficiencies', 'Which vitamins are fat-soluble, and what prevents Scurvy and Rickets?', 'Fat-soluble = A, D, E, K. Vitamin C prevents Scurvy; Vitamin D (+ Calcium) prevents Rickets.', 'Vitamin K is essential for blood clotting.'],
  ['fc-bio-24', 'subj-biology', 'Evolution', 'Homologous vs Analogous', 'Distinguish homologous from analogous organs with examples.', 'Homologous = same origin/pentadactyl plan, diff function (whale flipper & human arm); Analogous = diff origin, same function (bird vs insect wing).', 'Darwin proposed Natural Selection.'],
  ['fc-bio-25', 'subj-biology', 'Plant Adaptation', 'Xerophyte Adaptations', 'List 4 adaptations of desert xerophytes (like Cactus) to cut water loss.', 'Thick waxy cuticle, reduced leaves/spines, sunken stomata, fleshy water-storing stem.', 'Swamp mangroves use aerial pneumatophores.'],
];

export function buildFlashcardsFromTuples(
  tuples: CompactFlashcardTuple[],
  now = new Date().toISOString(),
): RevisionItem[] {
  return tuples.map(([id, subjectId, topic, title, front, back, hook]) => ({
    id,
    subjectId,
    type: 'flashcard',
    topic,
    title,
    summary: topic,
    flashcardFront: front,
    flashcardBack: back,
    memoryHook: hook,
    difficulty: 'high_yield',
    createdAt: now,
  }));
}

export function getExpandedFlashcards(now = new Date().toISOString()): RevisionItem[] {
  return [
    ...buildFlashcardsFromTuples(STEM_AND_ENGLISH_FLASHCARDS, now),
    ...getExtraSubjectFlashcards(now),
  ];
}
