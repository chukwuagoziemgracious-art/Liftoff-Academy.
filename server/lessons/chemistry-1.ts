import type { AuthoredLesson } from './types.ts';

export const CHEMISTRY_PART_1: Record<string, AuthoredLesson> = {
  'syl-ibass-chemistry-102': {
    title: 'Separation of Mixtures & Purification Techniques',
    outline: 'Pure vs impure, filtration, distillation, chromatography, tests',
    body: `**1. Introduction: Elements, Compounds and Mixtures**
Matter is classified into **pure substances** (elements and compounds) and **mixtures**. A **pure substance** has a fixed, definite composition, uniform properties, and **sharp melting and boiling points** at standard atmospheric pressure. Pure water, for instance, always boils at **100 °C** and freezes at **0 °C** at 1 atm. A **mixture**, on the other hand, consists of two or more substances physically combined in any proportion; its components retain their individual chemical properties and can be separated by **physical methods** without breaking chemical bonds. Air, crude oil (petroleum), seawater, brass, and muddy water are all mixtures.

Because chemists need pure samples for accurate analysis, drug manufacture, and industrial synthesis, they apply **separation techniques** that exploit differences in physical properties such as **particle size, solubility, boiling point, density, volatility, magnetism, and adsorption rate**.

**2. Techniques Based on Particle Size and Solubility**
• **Sieving:** Separates dry solids of noticeably different particle sizes using a mesh (e.g., separating stones from garri or coarse gravel from sharp sand on construction sites).
• **Filtration:** Separates an **insoluble solid** from a **liquid** using filter paper inside a funnel. The solid trapped on the paper is the **residue**, while the clear liquid passing through is the **filtrate** (e.g., chalk or sand from water). In water-treatment plants, sand beds act as giant filters.
• **Decantation and Centrifugation:** If an insoluble solid is dense and settles quickly (sedimentation), the upper liquid can be carefully poured off (**decantation**). When particles are too fine to settle quickly (such as blood cells in plasma or fat globules in milk), a **centrifuge** spins tubes at high speed so denser particles are forced to the bottom.
• **Magnetic Separation:** Separates magnetic substances (iron, nickel, cobalt, steel) from non-magnetic materials (e.g., iron filings from sulphur powder, or removing scrap iron from municipal refuse).
• **Dissolution Followed by Filtration:** Used for a mixture of a **soluble solid** and an **insoluble solid** (e.g., table salt NaCl + sand). Adding water dissolves only the salt; filtration traps sand as the residue; evaporation recovers salt from the filtrate.

**3. Techniques Based on Boiling Point and Volatility**
• **Evaporation to Dryness:** Recovers a **heat-stable soluble solid** (like NaCl) from a solution by boiling away the solvent completely. It must **never** be used for hydrated salts or heat-sensitive solids like **sugar, CuSO₄·5H₂O, or NH₄Cl** because they char, lose water of crystallisation, or decompose.
• **Crystallisation:** The proper method to obtain **pure, well-shaped crystals** of a heat-sensitive or hydrated salt (e.g., copper(II) sulphate, sugar). The solution is heated to evaporate part of the solvent until **saturated** (tested by dipping a cool glass rod — crystals form on the tip). It is then cooled slowly so pure crystals separate out while soluble impurities remain behind in the **mother liquor**. Crystals are filtered and dried between filter papers.
• **Simple Distillation:** Recovers a **pure liquid solvent** from a solution containing a non-volatile solute (e.g., pure water from seawater), OR separates two miscible liquids whose boiling points differ by **more than 25–30 °C**. The vapour rises into a **Liebig condenser** (cold water enters at the **bottom** and leaves at the **top** to ensure complete cooling) and collects as the **distillate**. **Boiling chips (anti-bumping granules)** are added to prevent violent bumping.
• **Fractional Distillation:** Separates a mixture of **two or more miscible liquids** with close boiling points (differing by less than ~25 °C), such as **ethanol (78 °C) + water (100 °C)** or **crude oil fractions** (petrol, kerosene, diesel, bitumen). A **fractionating column** packed with glass beads provides a large surface area for repeated **condensation and re-evaporation**; the more volatile liquid (lower boiling point) reaches the top first and distils over pure.
• **Sublimation:** Separates a solid that changes directly from **solid to gas on heating** (without melting) from non-subliming solids. Common subliming substances tested in JAMB: **iodine (I₂), ammonium chloride (NH₄Cl), naphthalene (camphor), dry ice (solid CO₂), and anhydrous aluminium chloride (AlCl₃)**.

**4. Techniques Based on Density and Adsorption**
• **Separating Funnel:** Separates **two immiscible liquids** of different densities (e.g., **kerosene/oil + water**, **chloroform + water**). The denser liquid settles at the bottom and is drained first through the tap while the lighter liquid stays on top.
• **Precipitation:** Separates a dissolved ion by adding a reagent that forms an **insoluble solid (precipitate)**, which is then filtered off (e.g., adding AgNO₃ to remove Cl⁻ as white AgCl precipitate).
• **Chromatography:** Separates mixtures of **coloured or colourless dissolved substances** (e.g., ink dyes, plant chlorophyll pigments, amino acids) based on differences in **solubility in the mobile phase (solvent)** and **affinity/adsorption to the stationary phase (paper/silica)**. The sample spot is placed on a **pencil baseline** (never pen ink, which would dissolve and interfere!) just **above** the solvent level. As the solvent climbs by capillary action, the most soluble and least strongly adsorbed component travels farthest.
  – **Retardation Factor (Rf) = Distance travelled by solute ÷ Distance travelled by solvent front**. (Always between 0 and 1; has no unit.)

**5. Tests for Purity**
A solid is pure if it melts sharply at its exact known **melting point**; **impurities lower (depress) the melting point and cause it to melt over a wide range** (that is why salt is sprinkled on icy roads). A liquid is pure if it boils sharply at its exact known **boiling point**; **impurities elevate (raise) the boiling point**. For coloured solutes, a pure substance gives only **one single spot** on a chromatogram.

**Worked Example 1 — Choosing the Best Method**
*Problem:* Describe how to obtain pure dry samples of **ammonium chloride**, **sodium chloride**, and **sand** from a mixture of all three.
*Solution:*
1. Gently heat the dry mixture in an evaporating dish covered with an inverted cool funnel. **Ammonium chloride (NH₄Cl) sublimes** and deposits as white crystals on the cool inner walls — scrape it off pure.
2. Add warm distilled water to the remaining mixture of NaCl and sand and stir. Only **NaCl dissolves**.
3. **Filter** the mixture: **sand** remains as the residue (wash with distilled water and dry).
4. **Evaporate** the filtrate to dryness (since NaCl is heat-stable) to recover pure dry sodium chloride.

**Worked Example 2 — Chromatography Rf Calculation**
*Problem:* On a paper chromatogram, the solvent front moved 12.0 cm from the pencil origin while a green dye spot moved 9.0 cm. Calculate the Rf value of the dye.
*Solution:*
1. Rf = distance travelled by dye ÷ distance travelled by solvent front = 9.0 cm ÷ 12.0 cm = **0.75**.`,
    traps: [
      'Use **crystallisation** (NOT evaporation to dryness) for hydrated salts like **CuSO₄·5H₂O** and **sugar**.',
      'In a Liebig condenser, cold water **enters at the bottom** and **exits at the top** so the water jacket stays completely filled.',
      'Draw the chromatography baseline in **pencil** (graphite is insoluble), never ink; keep the solvent level **below** the pencil line.',
      'Impurities **lower** melting point and **raise** boiling point — never the other way around!',
    ],
  },

  'syl-ibass-chemistry-103': {
    title: 'Chemical Combination, Stoichiometry & Laws of Proportions',
    outline: 'Four laws, mole concept, empirical formula, reacting masses',
    body: `**1. The Four Fundamental Laws of Chemical Combination**
Chemistry became a quantitative science through four classic experimental laws:
• **Law of Conservation of Mass (Lavoisier, 1785):** Matter can neither be created nor destroyed during a chemical reaction; total mass of reactants equals total mass of products. In a sealed vessel, burning magnesium or precipitating BaSO₄ shows zero net change in mass.
• **Law of Definite / Constant Proportions (Proust, 1799):** All pure samples of a given chemical compound always contain the **same elements combined in the same fixed proportion by mass**, regardless of source or preparation method. For example, pure water (H₂O) prepared from rain, well water, or burning H₂ in O₂ always has **H : O = 2 : 16 = 1 : 8 by mass** (11.1% H, 88.9% O).
• **Law of Multiple Proportions (Dalton, 1803):** If two elements **A** and **B** combine to form more than one compound, the different masses of **B** that combine with a **fixed mass of A** stand in a **simple whole-number ratio**. Example: Carbon forms **CO** (12 g C : 16 g O) and **CO₂** (12 g C : 32 g O); the oxygen ratio for fixed 12 g C is **16 : 32 = 1 : 2**. Copper forms **Cu₂O** and **CuO**; oxygen combining with fixed mass of Cu is in ratio **1 : 2**.
• **Law of Reciprocal Proportions (Richter, 1792):** The masses of two different elements **A** and **B** that separately combine with a **fixed mass of a third element C** are either the same as, or simple multiples of, the ratio in which **A** and **B** combine directly with each other. (E.g., C with H gives CH₄, C with O gives CO₂, H with O gives H₂O.)
• **Gay-Lussac’s Law of Combining Volumes:** At constant temperature and pressure, gases react in volumes that bear a **simple whole-number ratio** to one another and to the volume of any gaseous product. Example: **2 H₂(g) + O₂(g) → 2 H₂O(g)** (ratio 2 : 1 : 2).
• **Avogadro’s Law:** Equal volumes of all gases at the same temperature and pressure contain the **same number of molecules**.

**2. Relative Atomic Mass, Relative Molecular Mass and the Mole**
• **Relative Atomic Mass (Aᵣ):** Weighted average mass of one atom of an element compared to **1/12th the mass of one carbon-12 atom**. Chlorine has Aᵣ = 35.5 because it is a mixture of 75% ³⁵Cl and 25% ³⁷Cl: (0.75 × 35) + (0.25 × 37) = 35.5.
• **Relative Molecular / Formula Mass (Mᵣ):** Sum of all relative atomic masses in a formula (e.g., CaCO₃ = 40 + 12 + 3(16) = 100).
• **The Mole (mol):** The amount of substance containing **6.02 × 10²³ elementary particles** (**Avogadro’s constant, Nₐ**).
• **Master Mole Triangle Equations:**
  1. From mass: **n = mass (g) ÷ molar mass (g/mol)**
  2. From particles: **n = number of particles ÷ (6.02 × 10²³)**
  3. From gas volume at **STP** (0 °C, 1 atm): **n = volume (dm³) ÷ 22.4** (or cm³ ÷ 22,400)
  4. From solution concentration: **n = C (mol/dm³) × V (dm³)** = (C × V in cm³) ÷ 1000
• **Dilution Law:** **C₁V₁ = C₂V₂** (moles of solute remain unchanged when adding water).
• **Titration Relation:** **(CₐVₐ) / (C_bV_b) = nₐ / n_b** (where nₐ and n_b are mole coefficients from the balanced equation!).

**3. Percentage Composition, Empirical & Molecular Formula**
• **% by mass of an element** = (Total mass of element in formula ÷ Mᵣ) × 100%.
• **Empirical Formula:** Simplest whole-number ratio of atoms in a compound.
  – Step 1: Write % (or mass) of each element.
  – Step 2: Divide each by its **Aᵣ** to obtain mole ratio.
  – Step 3: Divide all values by the **smallest** mole value.
  – Step 4: If a ratio ends near **.5**, multiply all by **2**; if **.33/.67**, multiply by **3**.
• **Molecular Formula = (Empirical Formula) × n**, where **n = Molecular Mass ÷ Empirical Formula Mass**.
• Remember **Vapour Density (V.D.)**: **Relative Molecular Mass (Mᵣ) = 2 × V.D.**

**4. Stoichiometry, Limiting Reagent & Percentage Yield**
In any balanced equation, coefficients represent **moles** (and **volumes** for gases at constant T and P). The **limiting reagent** is the reactant that runs out **first** and determines the maximum amount of product formed — always check which reactant produces fewer moles of product!
• **Percentage Yield = (Actual Yield ÷ Theoretical Yield) × 100%**.
• **Percentage Purity = (Mass of pure substance ÷ Mass of impure sample) × 100%**.

**Worked Example 1 — Empirical & Molecular Formula**
*Problem:* An organic compound contains 40.0% C, 6.7% H, and 53.3% O by mass. Its vapour density is 30. Determine its empirical and molecular formulae. (C=12, H=1, O=16)
*Solution:*
1. Divide % by Aᵣ: C = 40.0/12 = 3.33; H = 6.7/1 = 6.7; O = 53.3/16 = 3.33.
2. Divide by smallest (3.33): C : H : O = 1 : 2 : 1 → **Empirical Formula = CH₂O** (mass = 12 + 2 + 16 = 30).
3. Mᵣ = 2 × V.D. = 2 × 30 = 60.
4. n = 60 ÷ 30 = 2 → **Molecular Formula = (CH₂O)₂ = C₂H₄O₂** (ethanoic acid / methyl methanoate).

**Worked Example 2 — Reacting Gas Volumes**
*Problem:* 40 cm³ of CO reacts with 30 cm³ of O₂ according to 2CO(g) + O₂(g) → 2CO₂(g). What is the volume of the residual gas mixture after reaction at constant T and P?
*Solution:*
1. Ratio CO : O₂ : CO₂ = 2 : 1 : 2.
2. 40 cm³ of CO needs only 20 cm³ of O₂ (CO is the limiting reagent!).
3. Products/leftovers: **CO₂ formed = 40 cm³**; **excess O₂ left = 30 − 20 = 10 cm³**.
4. Total residual gas volume = 40 + 10 = **50 cm³**.`,
    traps: [
      'Always use **Mᵣ = 2 × Vapour Density** before finding the molecular formula multiplier n.',
      'In gas-volume questions, check for **excess (unreacted) reactant** and whether steam **condenses to liquid** on cooling to room temperature (do NOT include liquid water volume in residual gas!).',
      '1 mole of H₂SO₄ neutralises **2 moles** of NaOH: never forget the balanced ratio nₐ/n_b in titration calculations.',
    ],
  },

  'syl-ibass-chemistry-105': {
    title: 'Atomic Structure, Periodicity & Chemical Bonding',
    outline: 'Subatomic particles, electronic configuration, trends, bond types',
    body: `**1. Historical Models & Subatomic Structure of the Atom**
An atom consists of a dense central **nucleus** containing **protons** (charge +1, relative mass 1) and **neutrons** (charge 0, relative mass 1), surrounded by shells of **electrons** (charge −1, relative mass ~1/1840).
• **Dalton (1808):** Indivisible solid sphere model.
• **J.J. Thomson (1897):** Discovered the **electron** using cathode ray tubes; proposed the "plum pudding" model.
• **Ernest Rutherford (1911):** Gold-foil α-particle scattering experiment — most α-particles passed straight through (atom is mostly **empty space**), a few deflected sharply (small, dense, **positively charged nucleus**).
• **Niels Bohr (1913):** Electrons orbit the nucleus in fixed **quantised energy levels (K, L, M, N shells)**; absorbing a quantum of energy excites an electron to a higher shell, emitting light when it drops back.
• **James Chadwick (1932):** Discovered the uncharged **neutron**.

For any element **ᴬ_Z X**:
• **Atomic Number (Z)** = number of **protons** (also equals electrons in a neutral atom).
• **Mass Number (A)** = protons + neutrons → **Neutrons = A − Z**.
• **Isotopes:** Atoms of the **same element** (same Z) with **different mass numbers (A)** due to different numbers of neutrons (e.g., ¹²C/¹⁴C, ³⁵Cl/³⁷Cl, ¹H/²H/³H). They share **identical chemical properties** (same electrons) but slightly different **physical properties** (density, boiling point, diffusion rate).

**2. Electronic Configuration & Quantum Numbers**
Maximum electrons in shell n = **2n²** (K=2, L=8, M=18, N=32). Subshells: **s** (max 2, 1 orbital), **p** (max 6, 3 orbitals), **d** (max 10, 5 orbitals), **f** (max 14, 7 orbitals).
• **Aufbau Principle:** Fill lowest-energy orbitals first: **1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p**.
• **Pauli Exclusion Principle:** An orbital holds at most **2 electrons**, which must have **opposite spins**.
• **Hund’s Rule:** Electrons occupy degenerate (equal-energy) orbitals **singly with parallel spins** before pairing up (explains why N has 3 unpaired 2p electrons).
• **Transition-metal exceptions:** **Cr (Z=24)** = [Ar] 3d⁵4s¹ (half-filled stability); **Cu (Z=29)** = [Ar] 3d¹⁰4s¹ (fully filled stability).

**3. Periodic Table & Periodic Trends**
Modern Periodic Law (Moseley): *Properties of elements are a periodic function of their **atomic number**.* Rows = **periods** (equal number of electron shells); vertical columns = **groups** (equal number of **valence electrons** → similar chemical properties).
• **Atomic Radius:** **Decreases across a period** (left → right: same shell count, increasing nuclear charge pulls electrons closer); **increases down a group** (new electron shells + shielding).
• **Ionisation Energy (energy to remove 1 mol of outer electrons):** **Increases across a period**; **decreases down a group**. (Tiny dips occur between Group 2 → 13 and Group 15 → 16 due to subshell/half-filled stability.)
• **Electronegativity & Electron Affinity:** **Increase across a period** (F is most electronegative = 4.0); **decrease down a group**.
• **Metallic Character & Basicity of Oxides:** **Decrease across a period** (Na₂O strongly basic → Al₂O₃ amphoteric → SiO₂/P₄O₁₀/SO₂/Cl₂O₇ acidic); **increase down a group**.

**4. Types of Chemical Bonding**
• **Ionic (Electrovalent) Bonding:** Complete **transfer of electrons** from a metal (Groups 1, 2, 3) to a non-metal (Groups 16, 17), forming oppositely charged ions held by strong electrostatic attraction (e.g., NaCl, MgO, CaCl₂). High melting/boiling points, hard brittle crystalline solids, **conduct electricity only when molten or aqueous** (mobile ions!). Soluble in polar solvents like water.
• **Covalent Bonding:** **Mutual sharing of electron pairs** between non-metals (e.g., H₂, O₂, N₂, CH₄, H₂O, CO₂). Simple molecular covalent substances have **low m.p./b.p.** (weak intermolecular forces), do **not conduct electricity**, and dissolve mostly in non-polar solvents. Giant covalent solids (**diamond, graphite, SiO₂**) have **very high melting points**.
• **Coordinate (Dative) Covalent Bonding:** A covalent bond in which **both shared electrons come from one atom** (donor has a lone pair, acceptor has an empty orbital). Examples: **NH₄⁺** (NH₃ → H⁺), **H₃O⁺** (H₂O → H⁺), **CO**, **Al₂Cl₆**, and complex ions like [Cu(NH₃)₄]²⁺.
• **Metallic Bonding:** Positive metal ions (cations) immersed in a **sea of delocalised valence electrons**. Explains high electrical/thermal conductivity, malleability, ductility, and lustre.
• **Intermolecular Forces (weak compared to true bonds):**
  – **Hydrogen Bonding:** Strong dipole-dipole force when **H** is bonded directly to **N, O, or F** (explains water’s unusually high boiling point of 100 °C, ice floating on water, and high solubility of ethanol/ammonia).
  – **Permanent Dipole–Dipole:** Between polar molecules (e.g., HCl, SO₂).
  – **Van der Waals (London Dispersion) Forces:** Weakest; exist between all atoms/molecules (only force in noble gases, N₂, CH₄, I₂). Strength increases with molecular mass.

**5. Molecular Shapes (VSEPR Summary)**
Electron pairs repel to stay as far apart as possible: **Linear** (CO₂, BeCl₂ — 180°), **Trigonal planar** (BF₃ — 120°), **Tetrahedral** (CH₄, NH₄⁺ — 109.5°), **Trigonal pyramidal** (NH₃ — 107°, 1 lone pair), **Bent / V-shaped** (H₂O — 104.5°, 2 lone pairs).

**Worked Example 1 — Subatomic Calculation**
*Problem:* An ion ³²₁₆S²⁻ contains how many protons, neutrons, and electrons?
*Solution:*
1. Protons = Z = **16**.
2. Neutrons = A − Z = 32 − 16 = **16**.
3. Neutral S has 16 electrons; charge **2−** means **2 gained electrons** → 16 + 2 = **18 electrons**.

**Worked Example 2 — Bond Identification**
*Problem:* List all types of bonding present in solid ammonium chloride (**NH₄Cl**).
*Solution:*
1. Between **NH₄⁺** and **Cl⁻**: **Ionic (electrovalent) bond**.
2. Inside **NH₄⁺**: **3 ordinary covalent bonds** (N–H) + **1 dative (coordinate) covalent bond** (lone pair on N donated to H⁺).`,
    traps: [
      'A **neutral atom** has protons = electrons; **cations (+)** LOSE electrons, **anions (−)** GAIN electrons.',
      'Across a period, **atomic radius decreases** while **ionisation energy and electronegativity increase**.',
      '**Diamond** is an insulator (all 4 C electrons bonded); **graphite** conducts electricity (1 delocalised electron per carbon between hexagonal layers).',
    ],
  },

  'syl-ibass-chemistry-106': {
    title: 'Nuclear Chemistry & Radioactivity',
    outline: 'Alpha, beta, gamma, half-life, fission vs fusion, uses',
    body: `**1. Meaning of Radioactivity**
Ordinary chemical reactions rearrange **outer shell electrons** only; the nucleus stays untouched. **Radioactivity** (discovered by **Henri Becquerel** in 1896 and pioneered by **Marie and Pierre Curie**) is the **spontaneous disintegration of an unstable atomic nucleus** accompanied by emission of particles and/or electromagnetic radiation, converting one element into another (**transmutation**). Instability occurs when the **neutron-to-proton (n/p) ratio** is too high or too low, or when Z > 82.

**2. The Three Types of Radioactive Emission**
• **Alpha (α) Particle — ⁴₂He nucleus:**
  – Consists of 2 protons + 2 neutrons (**charge +2, mass 4 u**).
  – Deflected **weakly** toward the **negative** plate in electric fields.
  – **Highest ionising power**, **lowest penetrating power** (stopped by a sheet of **paper** or a few cm of air).
  – Effect on nucleus: **A drops by 4; Z drops by 2** (e.g., ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He).
• **Beta (β) Particle — fast-moving electron (⁰₋₁e):**
  – Produced when a **neutron converts into a proton + electron** inside the nucleus.
  – **Charge −1, negligible mass**. Deflected **strongly** toward the **positive** plate.
  – **Medium ionising**, **medium penetrating** (stopped by a few mm of **aluminium foil**).
  – Effect on nucleus: **A stays unchanged; Z increases by 1** (e.g., ¹⁴₆C → ¹⁴₇N + ⁰₋₁e).
• **Gamma (γ) Ray — high-energy electromagnetic wave:**
  – **Zero mass, zero charge**. **Not deflected** by electric or magnetic fields.
  – **Lowest ionising power**, **highest penetrating power** (requires **thick lead block or metres of concrete** to reduce sharply).
  – Effect on nucleus: **Neither A nor Z changes** — just releases excess nuclear energy.

**3. Balancing Nuclear Equations**
In every nuclear equation, two totals must balance on both sides:
1. **Sum of mass numbers (top numbers)** on left = sum on right.
2. **Sum of atomic numbers (bottom numbers)** on left = sum on right.
Remember also the **neutron (¹₀n)**, **proton (¹₁p)**, and **positron (⁰₊₁e)**.

**4. Half-Life (t₁/₂)**
**Half-life** is the time taken for **half of the radioactive nuclei** in a sample to decay. It is a constant for each radioisotope and is **completely unaffected by temperature, pressure, catalysts, or chemical bonding**.
• After **n half-lives** (where **n = Total Time ÷ t₁/₂**):
  **Remaining Amount = Initial Amount ÷ 2ⁿ = Initial Amount × (1/2)ⁿ**.
• **Fraction decayed** = 1 − (1/2)ⁿ.

**5. Nuclear Fission vs Nuclear Fusion**
• **Nuclear Fission:** Splitting a **heavy unstable nucleus** (e.g., ²³⁵U or ²³⁹Pu) after absorbing a slow neutron into two lighter nuclei + 2–3 extra neutrons + enormous energy (used in **nuclear power stations** and atomic bombs). Extra neutrons sustain a **chain reaction** (controlled in reactors by **graphite/heavy-water moderators** and **boron/cadmium control rods**).
• **Nuclear Fusion:** Joining **two very light nuclei** (e.g., deuterium ²₁H + tritium ³₁H → ⁴₂He + ¹₀n) under **extreme temperature (~10⁷ K) and pressure**. Releases **even more energy per unit mass** than fission with far less long-lived radioactive waste; powers the **Sun and stars** and the hydrogen bomb.

**6. Applications of Radioisotopes**
• **Carbon-14 dating:** Measures age of ancient wood, fossils, and archaeological remains (t₁/₂ ≈ 5,730 years).
• **Cobalt-60:** Radiotherapy to kill cancerous tumours and sterilise medical equipment.
• **Iodine-131:** Diagnosing and treating **thyroid gland** disorders.
• **Industrial gauges & tracers:** Checking pipeline leaks and metal thickness.
• **Chemical vs Nuclear Reactions:** Nuclear reactions involve **nucleons**, release **millions of times more energy**, form **new elements**, and are **insensitive to temperature/catalysts**.

**Worked Example 1 — Balancing Nuclear Decay**
*Problem:* Uranium-238 decays by emitting 2 alpha particles and 2 beta particles. Find the mass number and atomic number of the daughter nucleus.
*Solution:*
1. 2 α decays: ΔA = 2(−4) = −8; ΔZ = 2(−2) = −4.
2. 2 β decays: ΔA = 0; ΔZ = 2(+1) = +2.
3. Final A = 238 − 8 = **230**; Final Z = 92 − 4 + 2 = **90** (Thorium-230, ²³⁰₉₀Th).

**Worked Example 2 — Half-Life Calculation**
*Problem:* A sample of iodine-131 (t₁/₂ = 8 days) starts with 64 g. How much remains after 32 days?
*Solution:*
1. Number of half-lives n = 32 ÷ 8 = **4**.
2. Remaining mass = 64 ÷ 2⁴ = 64 ÷ 16 = **4 g**.`,
    traps: [
      'Do NOT confuse **number of half-lives (n)** with **mass remaining**: 1/8 left means **3 half-lives** (1 → 1/2 → 1/4 → 1/8), NOT 8 half-lives!',
      'Beta emission **increases atomic number Z by 1** because a neutron splits into a proton + electron.',
      'Radioactive decay rate **cannot** be altered by heating, cooling, grinding, or adding a catalyst.',
    ],
  },

  'syl-ibass-chemistry-107': {
    title: 'Air, Composition & Noble Gases',
    outline: '% composition, proof air is mixture, fractional distillation, noble gases',
    body: `**1. Composition of Dry Clean Air**
Air is a **homogeneous mixture** of gases (mostly elements and compounds). Approximate percentages by **volume** of dry air:
• **Nitrogen (N₂):** **78%** (dilutes oxygen, preventing runaway fires; raw material for Haber process).
• **Oxygen (O₂):** **21%** (supports combustion and aerobic respiration).
• **Argon & other noble gases (Ar, Ne, He, Kr, Xe):** **~0.93%–1%** (argon makes up ~0.93%).
• **Carbon(IV) oxide (CO₂):** **0.03%–0.04%** (essential for photosynthesis; minor greenhouse gas).
• **Variable components:** **Water vapour** (depends on humidity/weather), dust, and trace pollutants (SO₂, NO₂, CO).

**2. Five Proofs That Air Is a Mixture (Not a Compound)**
1. Its composition **varies slightly** from place to place (industrial cities have higher CO₂/SO₂ than forests).
2. Its components can be separated by **physical methods** (**fractional distillation of liquid air**).
3. Mixing pure N₂, O₂, CO₂, and Ar in atmospheric proportions produces **no heat, light, or volume change** (no chemical reaction).
4. Each gas **retains its own chemical properties** (O₂ still supports burning; CO₂ still turns limewater milky).
5. Air cannot be represented by a **single fixed chemical formula**.

**3. Fractional Distillation of Liquid Air**
To separate N₂, O₂, and noble gases industrially:
1. Air is **filtered** to remove dust particles.
2. Passed through **NaOH solution** to absorb **CO₂**, and cooled/passed over silica gel to remove **water vapour** (otherwise ice and solid CO₂ would **block the pipes**!).
3. Repeatedly **compressed (~200 atm)** and **cooled/expanded** until it liquefies around **−200 °C**.
4. Gently warmed in a **fractionating column**:
   – **Nitrogen** boils off **first** at **−196 °C** (lowest boiling point).
   – **Argon** boils off next at **−186 °C**.
   – **Oxygen** remains liquid longest and boils off at **−183 °C**.

**4. Determining the % of Oxygen in Air**
Passing a known volume of air repeatedly over **heated copper turnings** (or burning white **phosphorus**) removes only O₂ (2Cu + O₂ → 2CuO). For 100 cm³ of air, volume shrinks to **~79 cm³**, proving **~21% oxygen**. (Using **alkaline pyrogallol** also absorbs O₂.) **Do not use iron rusting if CO₂/water aren't controlled**, though rusting of moist iron wool over water also shows water rising roughly **1/5th (20%)** up the gas jar!

**5. The Noble Gases (Group 18 / Group 0)**
Include **Helium (He), Neon (Ne), Argon (Ar), Krypton (Kr), Xenon (Xe), Radon (Rn — radioactive)**.
• **Why unreactive (inert)?** Complete outer valence shells (**duplet** for He = 2; **octet** for the rest = 8). They exist as **monatomic gases** (single atoms) with very low melting/boiling points that **increase down the group** as Van der Waals forces grow with atomic mass.
• **Key Industrial Uses:**
  – **Helium (He):** Weather balloons and airships (light + **non-flammable**, unlike H₂); mixed with O₂ for **deep-sea divers** (low solubility in blood prevents "the bends").
  – **Neon (Ne):** Bright **red-orange advertising discharge signs**.
  – **Argon (Ar):** Filling **incandescent filament bulbs** (prevents hot tungsten filament from burning/evaporating) and **inert shielding gas** in arc welding.
  – **Krypton/Xenon:** High-speed photographic flash lamps and airport landing lights.
  – **Radon (Rn):** Radiotherapy (cancer treatment).

**Worked Example 1 — Heating Copper in Air**
*Problem:* 150 cm³ of dry air is passed repeatedly over heated copper turnings until no further contraction occurs. What volume of gas remains after cooling?
*Solution:*
1. Heated copper absorbs only **oxygen** (~21% of air).
2. O₂ removed = 0.21 × 150 cm³ = 31.5 cm³.
3. Residual gas (mostly N₂ + Ar) = 150 − 31.5 = **118.5 cm³** (~118–120 cm³ using 1/5 approximation).

**Worked Example 2 — Why Remove CO₂ & H₂O Before Liquefying Air?**
*Problem:* Explain why air must be freed of water vapour and CO₂ before liquefaction.
*Solution:*
1. Both freeze to solid **ice** and **dry ice** well above −200 °C, which would **clog and burst the narrow cooling pipes** of the liquefaction plant.`,
    traps: [
      'During fractional distillation of liquid air, **nitrogen (−196 °C)** comes off **FIRST**, before **argon (−186 °C)** and **oxygen (−183 °C)**.',
      'Gas dissolving in water causes water to hold a **higher % of O₂ (~33%)** than air (21%), which helps fish breathe — a classic proof air is a mixture!',
      '**Helium** is preferred over hydrogen for balloons because He is **non-flammable**, even though H₂ is slightly lighter.',
    ],
  },

  'syl-ibass-chemistry-108': {
    title: 'Water, Hardness & Treatment',
    outline: 'Properties, tests, temporary vs permanent hardness, treatment steps',
    body: `**1. Structure & Unusual Properties of Water (H₂O)**
Water has a **bent (V-shaped) molecular geometry** (bond angle **104.5°**) due to two lone pairs on oxygen. Because oxygen is much more electronegative than hydrogen, water is strongly **polar** and forms extensive **intermolecular hydrogen bonds**. This explains why water:
• Is a **liquid at room temperature** (boiling point 100 °C) while similar-sized H₂S is a gas.
• Acts as the **"universal solvent"** for ionic and polar substances.
• Has **maximum density at 4 °C** — **ice floats** on liquid water because hydrogen bonds hold ice molecules in an open hexagonal lattice (insulating aquatic life below frozen surfaces!).
• Has a very **high specific heat capacity (4.2 J/g·K)**, helping regulate body and climate temperatures.

**2. Chemical Tests for Water**
• **White anhydrous copper(II) sulphate (CuSO₄)** turns **blue** (forms CuSO₄·5H₂O).
• **Blue cobalt(II) chloride paper (CoCl₂)** turns **pink** (forms CoCl₂·6H₂O).
*(Remember: these test for the **presence** of water, NOT its purity! To prove **purity**, verify sharp **boiling point = 100 °C** or **freezing point = 0 °C** at 1 atm.)*

**3. Hard Water vs Soft Water**
**Soft water** forms a rich **lather easily** with soap. **Hard water** refuses to lather easily and instead forms an insoluble greyish **scum** (calcium/magnesium stearate) because dissolved **Ca²⁺, Mg²⁺ (or Fe²⁺)** ions precipitate the soap.
• **Temporary Hardness:** Caused by dissolved **calcium or magnesium hydrogencarbonate**: **Ca(HCO₃)₂** and **Mg(HCO₃)₂** (formed when rainwater containing CO₂ passes over limestone CaCO₃).
  – **Removed simply by BOILING:** Ca(HCO₃)₂(aq) → **CaCO₃(s)↓** (boiler scale/fur) + H₂O(l) + CO₂(g).
  – Also removed by adding calculated **slaked lime, Ca(OH)₂** (**Clark’s process**): Ca(HCO₃)₂ + Ca(OH)₂ → 2CaCO₃↓ + 2H₂O.
• **Permanent Hardness:** Caused by dissolved **chlorides and sulphates** of Ca²⁺/Mg²⁺: **CaSO₄, MgSO₄, CaCl₂, MgCl₂**.
  – **CANNOT be removed by boiling!**
  – Removed by: **(1) Washing soda (Na₂CO₃)** — precipitates insoluble CaCO₃/MgCO₃; **(2) Ion-exchange resin / Permutit (zeolite)** — swaps Ca²⁺/Mg²⁺ for harmless Na⁺ ions; **(3) Distillation** (removes ALL ions, but expensive). *(Note: Washing soda, permutit, and distillation remove **BOTH** temporary and permanent hardness!)*

**4. Advantages & Disadvantages of Hard Water**
• **Advantages:** Better taste (pleasant mineral flavour); **Ca²⁺ strengthens bones and teeth** (and shells of molluscs/birds); **prevents lead poisoning** from old lead pipes by forming an insoluble protective PbCO₃/PbSO₄ lining inside pipes.
• **Disadvantages:** **Wastes soap**; forms **scum** that stains white clothes; deposits **boiler scale/fur (CaCO₃)** inside kettles, pipes, and industrial boilers (wasting fuel and risking explosions); ruins dyes in textile/paper industries.

**5. Municipal (Town) Water Treatment Steps**
1. **Screening / Sedimentation (Coagulation):** Water enters settling tanks; **alum (potassium aluminium sulphate)** is added to clump fine suspended clay particles (**flocculation**) so they sink.
2. **Filtration:** Water passes through **sand and gravel filter beds** to remove suspended solids and some bacteria.
3. **Aeration:** Sprayed in air to remove bad smells/gases (H₂S) and oxidise dissolved Fe²⁺.
4. **Chlorination (Disinfection):** Small controlled dose of **chlorine (Cl₂)** kills harmful pathogenic bacteria (e.g., cholera, typhoid).
5. **Fluoridation (optional):** Trace **NaF** added to prevent tooth decay; **lime (Ca(OH)₂)** adjusts pH if too acidic.

**Worked Example 1 — Explaining Scum Formation**
*Problem:* Why does washing soda (Na₂CO₃) soften permanent hard water containing MgSO₄?
*Solution:*
1. MgSO₄(aq) + Na₂CO₃(aq) → **MgCO₃(s)↓** + Na₂SO₄(aq).
2. Soluble **Mg²⁺** ions are removed as **insoluble magnesium carbonate**, leaving harmless Na⁺ ions that do not react with soap.

**Worked Example 2 — Testing Water Purity**
*Problem:* A clear liquid turns blue cobalt(II) chloride paper pink. Does this prove it is pure water?
*Solution:*
1. **No.** It only proves the liquid **contains water** (it could be salt water or ethanol/water). Measure its boiling point: only a sharp **100 °C** (at 1 atm) confirms purity.`,
    traps: [
      '**Boiling** removes **temporary** hardness ONLY; **washing soda (Na₂CO₃), ion exchange (permutit), and distillation** remove **both** types.',
      'White anhydrous **CuSO₄ → blue** and blue **CoCl₂ → pink** test for **water presence**, NOT purity.',
      'Alum is added in water treatment for **coagulation/flocculation** of suspended clay, NOT to kill germs (**chlorine** kills germs!).',
    ],
  },

  'syl-ibass-chemistry-109': {
    title: 'Solubility, Saturation & Solubility Curves',
    outline: 'Types of solutions, mol/dm³ conversion, solubility curve reading',
    body: `**1. Core Solution Definitions**
A **solution** is a uniform homogeneous mixture of a **solute** (dissolved substance) and a **solvent** (dissolving medium).
• **Unsaturated Solution:** Can dissolve **more solute** at the same temperature.
• **Saturated Solution:** Contains the **maximum amount of solute** it can hold at a given temperature **in the presence of undissolved excess solute** (dynamic equilibrium: rate of dissolving = rate of crystallising).
• **Supersaturated Solution:** Unstable solution holding **more solute than normally possible** at that temperature (prepared by cooling a hot saturated solution very gently without disturbance; adding one tiny seed crystal triggers instant crystallisation!).

**2. Expressing Solubility**
**Solubility** of a solid is the maximum amount (in **moles** or **grams**) of solute required to saturate **1 dm³ (1,000 cm³)** of solvent (or sometimes **100 g of water** — read axis labels carefully!) at a specified temperature.
• **Formula (mol/dm³):**
  **Solubility = (mass of solute in g ÷ molar mass) × (1,000 ÷ volume of solvent in cm³)**.

**3. Factors Affecting Solubility**
• **Nature of Solute and Solvent ("Like dissolves like"):** Polar/ionic solutes (NaCl, sugar, HCl) dissolve in polar solvents (water); non-polar solutes (iodine, wax, petrol, fats) dissolve in non-polar solvents (benzene, CCl₄, kerosene).
• **Temperature:**
  – For **most solids** (e.g., KNO₃, NH₄Cl, CuSO₄): solubility **increases sharply** with temperature (endothermic dissolution).
  – For **NaCl**: solubility increases **very slightly** with temperature.
  – For **Ca(OH)₂ / CaSO₄**: solubility **decreases** slightly with increasing temperature (exothermic).
  – For **ALL gases** (O₂, CO₂, NH₃): solubility **decreases** as temperature rises (warm drinks go flat faster; hot water holds less O₂ for fish!).
• **Pressure:** Affects **gases only** (**Henry’s Law** — solubility of a gas is directly proportional to its pressure above the liquid, e.g., bottled fizzy drinks under CO₂ pressure). Virtually **no effect** on solids or liquids.

**4. Uses of Solubility Curves**
A **solubility curve** plots solubility (y-axis) against temperature (x-axis). From it, chemists can:
1. Read solubility at any temperature (and compare solubilities of two salts).
2. Find the exact **temperature** where a solution becomes saturated.
3. Calculate the **mass of crystals deposited** when a hot saturated solution is cooled:
   **Mass precipitated = Solubility at T₂ − Solubility at T₁** (adjusted for actual solvent volume!).
4. Carry out **fractional crystallisation** to separate two soluble salts (e.g., KNO₃ and NaCl — KNO₃ curve is steep, NaCl curve is nearly flat, so cooling deposits mostly pure KNO₃!).

**Worked Example 1 — Calculating Solubility in mol/dm³**
*Problem:* 12.2 g of KClO₃ saturates 250 cm³ of water at 40 °C. Calculate its solubility in mol/dm³. (K=39, Cl=35.5, O=16)
*Solution:*
1. Molar mass of KClO₃ = 39 + 35.5 + 3(16) = **122.5 g/mol**.
2. Moles in 250 cm³ = 12.2 ÷ 122.5 = 0.0996 ≈ **0.10 mol**.
3. Scale to 1,000 cm³ (1 dm³): 0.10 × (1000 ÷ 250) = **0.40 mol/dm³**.

**Worked Example 2 — Mass Crystallised on Cooling**
*Problem:* At 70 °C, KNO₃ solubility is 140 g per 100 g water; at 20 °C it is 32 g per 100 g water. How many grams of KNO₃ crystallise when a saturated solution in **50 g of water** cools from 70 °C to 20 °C?
*Solution:*
1. Crystals per 100 g water = 140 − 32 = **108 g**.
2. For **50 g** of water (half of 100 g): 108 ÷ 2 = **54 g** of KNO₃ crystals.`,
    traps: [
      'Always check the **actual volume/mass of water** in the question (e.g., 50 g or 250 cm³) — don’t forget to scale up/down from 100 g or 1,000 cm³!',
      '**Pressure** changes solubility of **gases only**, never solids in water.',
      'Increasing temperature makes **solids usually MORE soluble**, but makes **gases LESS soluble**.',
    ],
  },
};
