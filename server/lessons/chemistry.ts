import type { AuthoredLesson } from './types.ts';

export const CHEMISTRY_LESSONS: Record<string, AuthoredLesson> = {
  'syl-ibass-chemistry-102': {
    title: 'Separation of Mixtures & Purification Techniques',
    outline: 'Pure vs impure, filtration, distillation, chromatography, crystallization',
    body:
      '**Pure Substances vs Mixtures**\n' +
      'A **pure substance** (element or compound) has a fixed composition and a **sharp melting and boiling point** (for example, pure water boils at exactly 100 °C at 1 atm). A **mixture** combines substances physically without chemical bonding, so it has variable composition and melts/boils over a **temperature range**. Impurities always **lower the melting point** and **raise the boiling point** of a liquid.\n\n' +
      '**Key Separation Techniques (and When to Use Each)**\n' +
      '• **Filtration / Decantation:** Separates an **insoluble solid** from a liquid (e.g., sand from water). Decanting pours off the clear liquid; filtration uses filter paper to trap the *residue* while the *filtrate* passes through.\n' +
      '• **Evaporation vs Crystallization:** Both recover a soluble solid from a liquid. Evaporation drives off all liquid rapidly (best for thermally stable salts like NaCl). **Crystallization** evaporates gently until saturation and then cools slowly so pure crystals form — essential for hydrated salts (CuSO₄·5H₂O) or heat-sensitive solids like sugar that decompose on strong heating.\n' +
      '• **Simple Distillation:** Recovers a liquid solvent from a non-volatile solute (e.g., pure water from salty sea water) by boiling and condensing.\n' +
      '• **Fractional Distillation:** Separates **miscible liquids** with different boiling points (e.g., ethanol 78 °C and water 100 °C, crude oil fractions, liquid air). The **fractionating column** provides repeated condensation/vaporization cycles so the lower-boiling liquid distills off first.\n' +
      '• **Separating Funnel:** Separates **immiscible liquids** of different densities (e.g., kerosene/oil and water). The denser bottom layer is tapped out first.\n' +
      '• **Sublimation:** Separates a solid that turns directly from solid to vapour on heating (e.g., **iodine, ammonium chloride NH₄Cl, naphthalene, dry ice CO₂, camphor**) from non-subliming solids like NaCl.\n' +
      '• **Magnetization:** Separates magnetic solids (**iron, nickel, cobalt**) from non-magnetic ones like sulphur.\n' +
      '• **Chromatography (Paper):** Separates tiny amounts of dissolved coloured substances (inks, dyes, chlorophyll, amino acids) based on differences in **solubility and adsorption** as the solvent moves up the paper.\n' +
      '  Formula: **R_f = (distance travelled by spot) / (distance travelled by solvent front)** (always between 0 and 1).\n\n' +
      '**Purity Check:** Test melting point or boiling point, or run chromatography — a single spot means one pure component.',
    traps: [
      'Do NOT use evaporation to dryness for CuSO₄·5H₂O or sugar — strong heat drives off water of crystallization or chars the sugar. Use crystallization.',
      'Fractional distillation works only for MISCIBLE liquids; immiscible liquids (oil + water) require a separating funnel.',
    ],
  },
  'syl-ibass-chemistry-103': {
    title: 'Chemical Combination, Stoichiometry & Laws of Proportion',
    outline: 'Chemical laws, mole concept, empirical & molecular formulas',
    body:
      '**Fundamental Laws of Chemical Combination**\n' +
      '• **Law of Conservation of Mass (Lavoisier):** Matter is neither created nor destroyed in a chemical reaction; total mass of reactants = total mass of products.\n' +
      '• **Law of Definite (Constant) Proportions (Proust):** All pure samples of the same chemical compound always contain the same elements combined in the same fixed mass ratio (e.g., pure water from Lagos or London is always 1 : 8 by mass H : O).\n' +
      '• **Law of Multiple Proportions (Dalton):** When two elements form more than one compound (e.g., CO and CO₂, or Cu₂O and CuO), the masses of one element that combine with a fixed mass of the other are in a **simple whole-number ratio** (in CO vs CO₂, 16 g : 32 g = 1 : 2).\n' +
      '• **Gay-Lussac’s Law of Combining Volumes:** Gases react in simple whole-number volume ratios at the same temperature and pressure (e.g., 2 vol H₂ + 1 vol O₂ → 2 vol H₂O vapour).\n' +
      '• **Avogadro’s Law:** Equal volumes of all gases at the same T and P contain the **same number of molecules** (1 mole of any gas = **22.4 dm³ at STP** = 6.02 × 10²³ particles).\n\n' +
      '**The Mole Concept & Core Formulas**\n' +
      '• **n = m / M** (moles = mass in g ÷ molar mass in g/mol)\n' +
      '• **n = C × V** (moles = concentration in mol/dm³ × volume in dm³; divide cm³ by 1000!)\n' +
      '• **n = V_gas / 22.4** (at STP: 0 °C, 1 atm)\n' +
      '• **n = N / (6.02 × 10²³)** (number of particles)\n' +
      '• **Molar mass of gas = 2 × Vapour Density (VD)**\n\n' +
      '**Empirical vs Molecular Formula**\n' +
      '1. Divide each element’s % (or mass) by its relative atomic mass A_r.\n' +
      '2. Divide every result by the **smallest** mole ratio to get whole numbers (multiply all by 2 if you see 0.5, or 3 if you see 0.33).\n' +
      '3. Find multiplier **n = (Relative Molecular Mass) ÷ (Empirical Formula Mass)**, then multiply every subscript by n.\n' +
      'Example: CH₂O (mass 30) with RMM = 180 gives n = 180/30 = 6 → molecular formula **C₆H₁₂O₆**.',
    traps: [
      'Always check if a question asks for molecules vs atoms — 1 mole of O₂ contains 6.02×10²³ molecules but 2 × 6.02×10²³ oxygen atoms.',
      'Convert volume from cm³ to dm³ (÷ 1000) before using n = CV.',
    ],
  },
  'syl-ibass-chemistry-105': {
    title: 'Atomic Structure, Periodicity & Chemical Bonding',
    outline: 'Subatomic particles, shells, periodic trends, ionic/covalent/metallic bonds',
    body:
      '**Atomic Structure & Isotopes**\n' +
      'An atom has a dense positive nucleus containing **protons (+1, mass 1)** and **neutrons (0, mass 1)**, surrounded by **electrons (−1, mass ≈ 1/1840)** arranged in shells (K=2, L=8, M=8/18...).\n' +
      '• **Atomic number (Z)** = number of protons (= electrons in a neutral atom).\n' +
      '• **Mass number (A)** = protons + neutrons. Neutrons = **A − Z**.\n' +
      '• **Isotopes:** Atoms of the same element with the same Z but different A (different neutron counts), e.g., ³⁵Cl and ³⁷Cl. They have **identical chemical properties** (same electron configuration) but slightly different physical properties (mass, density). Chlorine’s RAM is 35.5 because ³⁵Cl is ~75% and ³⁷Cl is ~25%: (35×0.75) + (37×0.25) = 35.5.\n' +
      '• **Orbital Filling:** s holds 2e⁻, p holds 6e⁻, d holds 10e⁻, f holds 14e⁻. Follow **Aufbau** (lowest energy first: 1s 2s 2p 3s 3p 4s 3d), **Pauli Exclusion** (max 2 opposite spins per orbital), and **Hund’s Rule** (fill degenerate orbitals singly before pairing).\n\n' +
      '**Periodic Table Trends**\n' +
      '• **Across a Period (Left → Right):** Nuclear charge increases while shielding stays roughly constant → **atomic radius decreases**, **ionization energy increases**, **electronegativity increases**, character shifts from metallic → non-metallic.\n' +
      '• **Down a Group (Top → Bottom):** More electron shells are added → **atomic radius increases**, **ionization energy decreases**, **electronegativity decreases**. Metals (Group 1) get **more reactive** down the group; non-metals (Group 7 halogens) get **less reactive** down the group.\n\n' +
      '**Types of Chemical Bonding**\n' +
      '• **Ionic (Electrovalent):** Complete transfer of electrons from metal to non-metal (e.g., NaCl, MgO). High melting/boiling points, crystalline solids, conduct electricity **when molten or aqueous** (not solid), usually soluble in water.\n' +
      '• **Covalent:** Sharing of electron pairs between non-metals (e.g., H₂, O₂, CH₄, CO₂). Low melting/boiling points (except giant covalent networks like **diamond, graphite, SiO₂**), generally poor conductors.\n' +
      '• **Dative (Coordinate) Covalent:** Both shared electrons come from **one** atom (e.g., NH₄⁺ where N donates its lone pair to H⁺; H₃O⁺; CO).\n' +
      '• **Metallic:** Lattice of positive metal ions in a "sea" of delocalized electrons — explains electrical/thermal conductivity, malleability, and ductility.\n' +
      '• **Hydrogen Bonding:** Strong intermolecular attraction between H bonded to **F, O, or N** and a lone pair on another F, O, or N — explains why H₂O, NH₃, and HF have unexpectedly high boiling points and why ice floats on water.',
    traps: [
      'Solid NaCl does NOT conduct electricity — its ions are locked in a crystal lattice. It conducts only when molten or dissolved in water.',
      'Across Period 3, Mg → Al and P → S show tiny dips in ionization energy because of filled 3s² and half-filled 3p³ subshell stability.',
    ],
  },
  'syl-ibass-chemistry-106': {
    title: 'Nuclear Chemistry & Radioactivity',
    outline: 'Alpha/beta/gamma decay, half-life, fission vs fusion',
    body:
      '**Types of Radioactive Emissions**\n' +
      'Unstable nuclei spontaneously emit radiation to become stable:\n' +
      '• **Alpha (α, ⁴₂He nucleus):** Charge **+2**, heavy, very **high ionizing power**, very **low penetration** (stopped by a sheet of paper or skin). Parent loses 4 from mass number and 2 from atomic number: ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂He.\n' +
      '• **Beta (β, ⁰₋₁e fast electron):** Charge **−1**, moderate ionization, moderate penetration (stopped by a thin aluminium sheet). A neutron converts into a proton + electron: mass number stays same, **atomic number increases by +1**.\n' +
      '• **Gamma (γ, electromagnetic wave):** Charge **0**, mass **0**, **highest penetration** (needs thick lead/concrete), lowest ionizing power. Emitted with no change in A or Z.\n' +
      'In an electric field: **α deflects slightly toward the negative plate**, **β deflects strongly toward the positive plate**, **γ goes straight**.\n\n' +
      '**Half-Life (t₁/₂)**\n' +
      'The time taken for half of the radioactive nuclei in a sample to decay. It is independent of temperature, pressure, or chemical state.\n' +
      'Formula: **N = N₀ × (1/2)^n**, where **n = (total time) ÷ t₁/₂**.\n' +
      'Example: 80 g of a radioisotope has t₁/₂ = 5 days. After 15 days, n = 15/5 = 3 half-lives → 80 → 40 → 20 → **10 g** left.\n\n' +
      '**Nuclear Fission vs Nuclear Fusion**\n' +
      '• **Fission:** Splitting a heavy nucleus (e.g., ²³⁵U) with a slow neutron into lighter nuclei + more neutrons + huge energy. Used in **nuclear reactors** and atomic bombs.\n' +
      '• **Fusion:** Joining two light nuclei (e.g., deuterium + tritium → helium) at extremely high temperatures. Powers the **Sun and stars** and releases even more energy per nucleon with minimal long-lived radioactive waste.',
    traps: [
      'Beta emission INCREASES the atomic number by 1 (not decreases!) because a neutron turns into a proton.',
      'Chemical reactions (heating, reacting with acid) NEVER alter radioactive half-life — radioactivity is purely a nuclear event.',
    ],
  },
  'syl-ibass-chemistry-107': {
    title: 'Air, Composition & Noble Gases',
    outline: 'Composition of dry air, fractional distillation, noble gases',
    body:
      '**Composition of Clean Dry Air (by volume)**\n' +
      '• **Nitrogen (N₂):** ~**78%**\n' +
      '• **Oxygen (O₂):** ~**21%**\n' +
      '• **Argon (Ar) & other noble gases:** ~**0.93%–1%**\n' +
      '• **Carbon dioxide (CO₂):** ~**0.03%–0.04%**\n' +
      'Variable components: water vapour, dust, and local pollutant gases.\n\n' +
      '**Proof Air is a Mixture (Not a Compound)**\n' +
      '1. Composition varies slightly from place to place (e.g., more CO₂ in cities).\n' +
      '2. Components retain their individual properties (O₂ still supports combustion; CO₂ still turns limewater milky).\n' +
      '3. Components can be separated by **physical means** — **liquefaction followed by fractional distillation** (N₂ boils at −196 °C, Ar at −186 °C, O₂ at −183 °C).\n' +
      '4. No heat or light change occurs when mixing air’s components in their natural ratios.\n\n' +
      '**Active vs Inactive Air & Combustion**\n' +
      '• **Oxygen** is the *active* fraction (supports burning and respiration). Passing air over heated copper removes O₂ (forming black CuO) leaving mainly N₂ + Ar (~79%).\n' +
      '• **Nitrogen** dilutes oxygen so fires do not burn explosively.\n\n' +
      '**Noble Gases (Group 0 / Group 18) & Uses**\n' +
      'Have complete outer valence shells (duplet for He, octet for others) → **monoatomic, colourless, odourless, chemically unreactive**.\n' +
      '• **Helium (He):** Airships/weather balloons (light and **non-flammable**, safer than H₂), deep-sea diving mixes.\n' +
      '• **Neon (Ne):** Bright orange-red advertising signs.\n' +
      '• **Argon (Ar):** Inert gas inside incandescent light bulbs and welding shields (prevents filament oxidation).\n' +
      '• **Krypton/Xenon:** High-intensity camera flashes and lasers. **Radon:** Radioactive (used in cancer radiotherapy).',
    traps: [
      'When dry air is passed over heated copper, ~21% is removed (O₂). Passing through NaOH removes CO₂; passing through conc. H₂SO₄ removes water vapour.',
      'Helium is preferred over hydrogen in balloons NOT because it is lighter (H₂ is lighter!) but because He is non-flammable and inert.',
    ],
  },
  'syl-ibass-chemistry-108': {
    title: 'Water, Hardness & Treatment',
    outline: 'Hard vs soft water, temporary/permanent hardness, purification steps',
    body:
      '**Properties & Tests for Water**\n' +
      'Pure water is neutral (pH 7), boils at 100 °C, freezes at 0 °C, and reaches **maximum density at 4 °C** (so ice expands and floats, protecting aquatic life below). Chemical tests:\n' +
      '• Turns **white anhydrous CuSO₄ → blue**.\n' +
      '• Turns **blue anhydrous CoCl₂ paper → pink**.\n\n' +
      '**Hard Water vs Soft Water**\n' +
      '**Soft water** lathers readily with soap. **Hard water** resists lathering and forms an insoluble white *scum* with soap because dissolved **Ca²⁺ or Mg²⁺ ions** precipitate soap (sodium stearate).\n' +
      '• **Temporary Hardness:** Caused by dissolved **calcium/magnesium hydrogen carbonate** — **Ca(HCO₃)₂ or Mg(HCO₃)₂**. Removed simply by **boiling** (precipitates insoluble CaCO₃ "fur" in kettles), adding **calculated slaked lime Ca(OH)₂** (Clark’s process), or washing soda.\n' +
      '• **Permanent Hardness:** Caused by dissolved **sulphates or chlorides of Ca²⁺ and Mg²⁺** (CaSO₄, MgCl₂, CaCl₂). **NOT removed by boiling!** Removed by adding **washing soda (Na₂CO₃)**, **caustic soda**, **ion-exchange resin (permutit/zeolite)**, or **distillation**.\n\n' +
      '**Town Water Purification Steps (Order Matters!)**\n' +
      '1. **Coagulation / Flocculation:** Add **alum** (potassium aluminium sulphate) to clump fine suspended clay particles.\n' +
      '2. **Sedimentation:** Heavy flocs settle to the bottom.\n' +
      '3. **Filtration:** Pass through sand and gravel beds.\n' +
      '4. **Disinfection (Chlorination):** Add chlorine to kill harmful bacteria/microbes.\n' +
      '5. **pH Adjustment & Fluoridation:** Add slaked lime to neutralize acidity from alum; trace fluoride helps prevent tooth decay.\n\n' +
      '**Efflorescence, Deliquescence & Hygroscopy**\n' +
      '• **Efflorescent:** Loses water of crystallization to air (e.g., Na₂CO₃·10H₂O).\n' +
      '• **Deliquescent:** Absorbs moisture from air and dissolves into a solution (e.g., NaOH, CaCl₂, FeCl₃).\n' +
      '• **Hygroscopic:** Absorbs moisture from air without dissolving (e.g., conc. H₂SO₄, CaO, CuO — great drying agents).',
    traps: [
      'Boiling removes ONLY temporary hardness (HCO₃⁻) — never permanent hardness (SO₄²⁻ / Cl⁻).',
      'Alum removes suspended dirt (coagulation), while chlorine kills germs (disinfection). Do not confuse them!',
    ],
  },
  'syl-ibass-chemistry-109': {
    title: 'Solubility, Saturation & Solubility Curves',
    outline: 'Saturated solutions, solubility calculations, crystallization curves',
    body:
      '**Key Definitions**\n' +
      '• **Solubility** of a solid at a given temperature = maximum **moles (or grams)** of solute that dissolve in **1 dm³ (1000 cm³)** of solvent (or sometimes per 100 g of water — always read the unit!) to form a saturated solution.\n' +
      '• **Unsaturated:** Can still dissolve more solute at that temperature.\n' +
      '• **Saturated:** Contains the maximum dissolved solute in equilibrium with undissolved solid at that temperature.\n' +
      '• **Supersaturated:** Temporarily holds more solute than normal saturation (unstable — adding one seed crystal triggers instant crystallization).\n\n' +
      '**Core Solubility Calculation Formula**\n' +
      '• **Solubility (mol/dm³) = (moles of solute ÷ volume of solvent in cm³) × 1000**.\n' +
      'Example: 10.1 g of KNO₃ (M = 101 g/mol) saturates 50 cm³ of water at 25 °C.\n' +
      '1. Moles = 10.1 ÷ 101 = **0.1 mol**.\n' +
      '2. Scale to 1000 cm³: 0.1 × (1000 ÷ 50) = **2.0 mol/dm³**.\n\n' +
      '**Effect of Temperature & Pressure**\n' +
      '• Most solid solutes (e.g., KNO₃, NH₄Cl) become **more soluble** as temperature rises. Steep curves (KNO₃) yield large crystal masses when cooled; flat curves (NaCl) show little change on cooling. A few solids like **Ca(OH)₂** and **CaSO₄** become *less* soluble when heated.\n' +
      '• **Gases (CO₂, O₂, NH₃):** Solubility **decreases** as temperature rises and **increases** with pressure (why warm fizzy drinks go flat fast).',
    traps: [
      'When cooling a saturated solution from T₂ to T₁, crystal deposited = Solubility(T₂) − Solubility(T₁), scaled to the ACTUAL volume of water in the question (not automatically 1 dm³!).',
    ],
  },
  'syl-ibass-chemistry-110': {
    title: 'Solvents, Colloids, Suspensions & Emulsions',
    outline: 'True solutions vs colloids vs suspensions, Tyndall effect, solvents',
    body:
      '**Comparing True Solutions, Colloids & Suspensions**\n' +
      '• **True Solution** (salt in water): Particle size < 1 nm, transparent, passes through filter paper, never settles, **no Tyndall effect**.\n' +
      '• **Colloid (Sol/Gel/Emulsion/Aerosol)** (milk, starch solution, fog, paint): Particle size 1–1000 nm, cannot be filtered by normal paper, stays dispersed (Brownian motion), **scatters light (Tyndall effect)**.\n' +
      '• **Suspension** (chalk in water, muddy water): Particle size > 1000 nm, opaque, trapped by filter paper, **settles on standing**.\n\n' +
      '**Types of Colloids**\n' +
      '• **Sol:** Solid in liquid (paint, starch). **Gel:** Liquid in solid network (jelly). **Emulsion:** Liquid droplets in liquid (milk, mayonnaise — stabilized by an emulsifier like soap or egg yolk). **Aerosol:** Liquid/solid in gas (fog, smoke). **Foam:** Gas in liquid (lather).\n\n' +
      '**Common Industrial & Household Solvents**\n' +
      'Rule: **"Like dissolves like."** Polar solvents (water, ethanol) dissolve ionic & polar substances. Non-polar solvents dissolve non-polar fats, oils, rubber, and paints:\n' +
      '• **Turpentine / Kerosene / White spirit:** Oil-based paints and varnish.\n' +
      '• **Petrol / Benzene / Tetrachloromethane:** Fats, greases, and dry-cleaning stains.\n' +
      '• **Ethanol / Methylated spirit:** Chlorophyll, iodine, perfumes, resins.\n' +
      '• **Propanone (Acetone):** Nail polish and cellulose acetate.',
    traps: [
      'A colloid passes right through ordinary filter paper just like a true solution — use the **Tyndall effect** (shining a beam of light) or **dialysis** to tell them apart.',
    ],
  },
  'syl-ibass-chemistry-111': {
    title: 'Environmental Pollution & Control',
    outline: 'Air/water/soil pollutants, acid rain, greenhouse effect, eutrophication',
    body:
      '**Major Air Pollutants & Their Effects**\n' +
      '• **Carbon Monoxide (CO):** From incomplete combustion of petrol/generators/charcoal. Binds irreversibly to haemoglobin forming **carboxyhaemoglobin**, starving tissues of oxygen (silent killer!).\n' +
      '• **Sulphur Dioxide (SO₂) & Nitrogen Oxides (NOₓ):** From burning coal/diesel and car engines. Dissolve in rainwater to form **acid rain** (H₂SO₄ / HNO₃), which corrodes limestone/marble buildings, damages crops, and kills fish.\n' +
      '• **Carbon Dioxide (CO₂) & Methane (CH₄):** Trap outgoing infrared radiation → **enhanced greenhouse effect & global warming**.\n' +
      '• **Chlorofluorocarbons (CFCs):** From old fridges and aerosols. Destroy the **ozone layer (O₃)** in the stratosphere, letting harmful UV light reach Earth.\n' +
      '• **Lead Compounds & Particulates (soot):** Damage the nervous system (especially children) and cause respiratory disease.\n\n' +
      '**Water & Soil Pollution**\n' +
      '• **Eutrophication:** Excess nitrate/phosphate fertilizers wash into lakes → massive algal bloom → algae die and bacteria consume all dissolved O₂ → fish suffocate.\n' +
      '• **Oil Spills (e.g., Niger Delta):** Form surface slicks blocking oxygen diffusion and sunlight, destroying aquatic food webs.\n' +
      '• **Non-Biodegradable Plastics & Heavy Metals (Hg, Pb):** Persist in soil/water and **bioaccumulate** up the food chain.\n\n' +
      '**Control Measures:** Unleaded petrol, catalytic converters, sewage treatment before discharge, controlled fertilizer use, recycling, and clean renewable energy.',
    traps: [
      'Do NOT mix up greenhouse gases (CO₂, CH₄ → global warming) with CFCs (→ ozone depletion) or SO₂/NO₂ (→ acid rain). JAMB tests those three pairs separately all the time!',
    ],
  },
  'syl-ibass-chemistry-113': {
    title: 'Acids, Bases, Salts, pH & pOH Calculations',
    outline: 'Strong vs weak, pH/pOH math, salt hydrolysis, indicators',
    body:
      '**Acids, Bases & Salts**\n' +
      '• **Acid (Arrhenius/Brønsted-Lowry):** Produces **H⁺/H₃O⁺** in water (proton donor). Strong acids (HCl, H₂SO₄, HNO₃) **ionize completely**; weak acids (CH₃COOH, H₂CO₃, citric acid) ionize partially.\n' +
      '• **Base / Alkali:** Proton acceptor / neutralizes acid to form salt + water. Soluble bases are **alkalis** (NaOH, KOH, NH₃(aq), Ca(OH)₂).\n' +
      '• **Basicity of an Acid:** Number of replaceable H⁺ ions per molecule (HCl = monobasic, H₂SO₄ = dibasic, H₃PO₄ = tribasic; CH₃COOH = **monobasic** — only the −COOH hydrogen ionizes!).\n\n' +
      '**The pH & pOH Scale (at 25 °C)**\n' +
      '• **pH = −log₁₀[H⁺]**   |   **pOH = −log₁₀[OH⁻]**   |   **pH + pOH = 14**\n' +
      '• pH < 7 = acidic | pH = 7 = neutral | pH > 7 = alkaline.\n' +
      '• Because it is a log scale, **a drop of 1 pH unit = 10× more acidic** (pH 2 is 100× more acidic than pH 4).\n' +
      'Example: What is the pH of **0.005 M H₂SO₄**? H₂SO₄ is dibasic, so [H⁺] = 2 × 0.005 = **0.01 = 10⁻² M** → **pH = 2**, **pOH = 12**.\n\n' +
      '**Indicators (Acid → Alkaline Colours)**\n' +
      '• **Litmus:** Red → Blue  |  **Methyl Orange:** Red/Pink → Yellow  |  **Phenolphthalein:** Colourless → Pink.\n' +
      'Choice of indicator for titration: Strong acid + Weak base → **Methyl orange**. Weak acid + Strong base → **Phenolphthalein**. Strong + Strong → either!\n\n' +
      '**Salt Hydrolysis ("Strong Parent Wins")**\n' +
      '• Strong acid + Strong base (NaCl, KNO₃) → **neutral (pH 7)**.\n' +
      '• Strong acid + Weak base (NH₄Cl, FeCl₃, CuSO₄) → **acidic (pH < 7)**.\n' +
      '• Weak acid + Strong base (Na₂CO₃, CH₃COONa) → **alkaline (pH > 7)**.',
    traps: [
      'CH₃COOH has 4 hydrogens but is MONOBASIC (basicity = 1), not tetrabasic. Only the H attached to O ionizes.',
      'For dibasic H₂SO₄, ALWAYS multiply molarity by 2 to get [H⁺] before taking −log₁₀!',
    ],
  },
  'syl-ibass-chemistry-114': {
    title: 'Oxidation, Reduction (Redox) & Oxidation Numbers',
    outline: 'OIL RIG, oxidation numbers, oxidizing/reducing agents, balancing',
    body:
      '**Four Definitions of Redox (Use OIL RIG)**\n' +
      '• **Oxidation:** Gain of oxygen, loss of hydrogen, **Loss of Electrons (OIL)**, or **increase** in oxidation number.\n' +
      '• **Reduction:** Loss of oxygen, gain of hydrogen, **Gain of Electrons (RIG)**, or **decrease** in oxidation number.\n' +
      '• **Oxidizing Agent (OA):** Gets **reduced** (electron acceptor). Common OAs: KMnO₄, K₂Cr₂O₇, Cl₂, HNO₃, conc. H₂SO₄, H₂O₂.\n' +
      '• **Reducing Agent (RA):** Gets **oxidized** (electron donor). Common RAs: H₂, CO, C, H₂S, SO₂, Fe²⁺, I⁻, metals (Zn, Mg).\n\n' +
      '**Quick Oxidation Number Rules**\n' +
      '1. Free element = **0** (Na, O₂, Cl₂).\n' +
      '2. Simple monoatomic ion = its charge (Mg²⁺ = +2, Cl⁻ = −1).\n' +
      '3. **H = +1** (except metal hydrides like NaH where H = −1).\n' +
      '4. **O = −2** (except peroxides like H₂O₂ where O = −1, and OF₂ where O = +2).\n' +
      '5. Sum of oxidation numbers = **0** (neutral compound) or **ion charge**.\n' +
      'Example: Find Mn in KMnO₄: (+1) + Mn + 4(−2) = 0 → Mn − 7 = 0 → **Mn = +7**.\n' +
      'Example: Find Cr in Cr₂O₇²⁻: 2Cr + 7(−2) = −2 → 2Cr = +12 → **Cr = +6**.\n\n' +
      '**Classic Colour-Change Redox Tests**\n' +
      '• Acidified **KMnO₄** (OA): **Purple → Colourless** when reduced.\n' +
      '• Acidified **K₂Cr₂O₇** (OA): **Orange → Green** when reduced.\n' +
      '• **Fe²⁺** (pale green) oxidized to **Fe³⁺** (yellow-brown); **2I⁻** (colourless) oxidized to **I₂** (brown / blue-black with starch).',
    traps: [
      'A species that undergoes oxidation is the REDUCING agent — and a species that undergoes reduction is the OXIDIZING agent. Never swap those labels!',
    ],
  },
  'syl-ibass-chemistry-116': {
    title: 'Electrolysis, Electrochemical Series & Industrial Uses',
    outline: 'Anode/cathode rules, preferential discharge, Faraday’s laws, electroplating',
    body:
      '**Core Setup & Sign Rules**\n' +
      'An **electrolyte** conducts electricity when molten or aqueous by mobile ions. Mnemonic: **PANIC** (**P**ositive **A**node, **N**egative **I**s **C**athode) and **An Ox / Red Cat** (Oxidation at Anode, Reduction at Cathode).\n' +
      '• Cations (+) move to the **cathode (−)** and **gain electrons** (reduction).\n' +
      '• Anions (−) move to the **anode (+)** and **lose electrons** (oxidation).\n\n' +
      '**Three Factors Controlling Preferential Discharge**\n' +
      '1. **Position in Electrochemical Series:** Lower cation (less electropositive: Au⁺, Ag⁺, Cu²⁺, H⁺) discharges more easily than higher ones (K⁺, Na⁺, Ca²⁺, Mg²⁺, Al³⁺). Lower anion discharges more easily: **OH⁻ > I⁻ > Br⁻ > Cl⁻ > NO₃⁻ > SO₄²⁻**.\n' +
      '2. **Concentration:** In *concentrated* NaCl (brine), **Cl⁻** discharges instead of OH⁻, producing **Cl₂** gas at the anode (H₂ at cathode, NaOH stays in solution).\n' +
      '3. **Nature of Electrode:** Using a **copper anode** with CuSO₄ solution causes the copper anode itself to dissolve (Cu → Cu²⁺ + 2e⁻) rather than O₂ evolving.\n\n' +
      '**Faraday’s Laws & Calculations**\n' +
      '• **Q = I × t** (charge in coulombs = current in A × time in **seconds**).\n' +
      '• **1 Faraday (F) = 96,500 C** deposits 1 mole of electrons (e.g., 1 mol Ag requires 1F, 1 mol Cu²⁺ requires 2F, 1 mol Al³⁺ requires 3F).\n' +
      '• **Industrial Uses:** **Electroplating** (object to be plated = **cathode**; plating metal = **anode**), purification of copper (impure Cu = anode, pure thin Cu = cathode), extraction of Al (Hall-Héroult) & Na (Downs cell), manufacture of NaOH & Cl₂.',
    traps: [
      'Always convert time from minutes/hours to SECONDS before computing Q = I × t.',
      'In electrolysis, the anode is POSITIVE and cathode NEGATIVE — the opposite of an electrochemical/galvanic cell!',
    ],
  },
  'syl-ibass-chemistry-117': {
    title: 'Energy Changes, Enthalpy, Hess’s Law & Entropy',
    outline: 'Exo vs endo, ΔH = Σbonds broken − formed, Hess’s law, ΔG = ΔH − TΔS',
    body:
      '**Exothermic vs Endothermic Reactions**\n' +
      '• **Exothermic (ΔH < 0, negative):** Heat is **released** to surroundings; container feels **warm**; products have lower energy than reactants (e.g., combustion, neutralization, respiration).\n' +
      '• **Endothermic (ΔH > 0, positive):** Heat is **absorbed** from surroundings; container feels **cold**; products have higher energy (e.g., photosynthesis, dissolving NH₄NO₃, thermal decomposition).\n' +
      '• **Activation Energy (E_a):** Minimum energy needed for collisions to start a reaction. A **catalyst** lowers E_a without changing ΔH.\n\n' +
      '**Calculating Enthalpy Change (ΔH)**\n' +
      '• **From calorimetry:** **q = m × c × ΔT** (then ΔH = −q / n for exothermic).\n' +
      '• **From bond energies:** **ΔH = Σ(bonds broken in reactants) − Σ(bonds formed in products)**.\n' +
      '• **From Hess’s Law:** The total enthalpy change for a reaction is the same regardless of the route taken: **ΔH_rxn = ΣΔH_f°(products) − ΣΔH_f°(reactants)**.\n\n' +
      '**Entropy (ΔS) & Spontaneity (Gibbs Free Energy)**\n' +
      '• **Entropy (S)** measures disorder: **Solid < Liquid < Gas**. Increasing moles of gas means ΔS > 0.\n' +
      '• **ΔG = ΔH − TΔS** (T in **Kelvin**; convert ΔS from J to kJ by dividing by 1000!).\n' +
      '• Reaction is **spontaneous when ΔG < 0**, at **equilibrium when ΔG = 0**, and non-spontaneous when ΔG > 0.',
    traps: [
      'In ΔG = ΔH − TΔS, ΔH is almost always in kJ/mol while ΔS is given in J/(K·mol) — divide ΔS by 1000 first or your answer will be off by 1000×!',
      'Bond-breaking is ENDOTHERMIC (+) and bond-making is EXOTHERMIC (−).',
    ],
  },
  'syl-ibass-chemistry-118': {
    title: 'Rates of Chemical Reaction & Collision Theory',
    outline: 'Collision theory, temperature, surface area, catalysts, rate graphs',
    body:
      '**Collision Theory**\n' +
      'For a reaction to occur, reactant particles must collide with:\n' +
      '1. **Energy ≥ Activation Energy (E_a)**, and\n' +
      '2. **Correct orientation**.\n' +
      'Rate = (change in concentration, volume, or mass) ÷ time. On a product-vs-time graph, the **steepest slope** is the fastest rate (usually at t = 0) and the curve flattens when the limiting reactant runs out.\n\n' +
      '**Five Factors That Increase Reaction Rate**\n' +
      '1. **Higher Concentration (solutions) / Higher Pressure (gases):** More particles per unit volume → more frequent effective collisions.\n' +
      '2. **Higher Temperature:** Increases kinetic energy so particles move faster AND a much larger fraction exceeds E_a (roughly **doubles rate per 10 °C rise**).\n' +
      '3. **Larger Surface Area (crushing/powdering solids):** More exposed particles react simultaneously.\n' +
      '4. **Catalyst:** Provides an **alternative pathway with lower E_a**; speeds up reaction **without being permanently used up** and **without changing total product yield or ΔH**.\n' +
      '5. **Light (photochemical reactions):** e.g., photosynthesis, H₂ + Cl₂ explosion, AgBr photography.',
    traps: [
      'A catalyst increases how FAST equilibrium or completion is reached, NOT the total mass/volume of product formed!',
      'Adding excess solid or catalyst changes the initial slope (speed), NOT the final plateau height when the acid/limiting reactant is fixed.',
    ],
  },
  'syl-ibass-chemistry-119': {
    title: 'Practical Reaction Rate Experiments (Thiosulphate & Marble)',
    outline: 'Na₂S₂O₃ + HCl disappearing cross, CaCO₃ + HCl mass loss/gas',
    body:
      '**Experiment 1: Disappearing Cross (Na₂S₂O₃ + 2HCl)**\n' +
      'Equation: **Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g) + S(s)↓**\n' +
      'Fine yellow **sulphur precipitate** gradually turns the mixture cloudy until a cross drawn under the flask disappears.\n' +
      '• **Rate ∝ 1 / t** (shorter time t = faster rate!).\n' +
      '• Doubling [Na₂S₂O₃] halves the time t (faster collision frequency). Warming the flask dramatically reduces t.\n' +
      '• **Control variables:** Keep total volume constant (add distilled water when diluting Na₂S₂O₃), same flask, same observer, same cross mark.\n\n' +
      '**Experiment 2: CaCO₃ + 2HCl (Measuring CO₂ or Mass Loss)**\n' +
      'Equation: **CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑**\n' +
      '• Powdered marble reacts **much faster** than large marble chips (greater surface area), producing a steeper initial gas-volume curve — **yet both reach the SAME final CO₂ volume** if the limiting reactant (acid or marble mass) is identical.\n' +
      '• Using a cotton wool plug on the balance allows CO₂ gas to escape while preventing acid spray from splashing out (which would falsely exaggerate mass loss).',
    traps: [
      'In rate experiments, a SMALLER time (e.g., 20 s vs 60 s) means a FASTER rate (Rate ∝ 1/t). Watch graphs carefully for whether the y-axis is "time" or "1/time"!',
    ],
  },
  'syl-ibass-chemistry-120': {
    title: 'Chemical Equilibrium & Le Chatelier’s Principle',
    outline: 'Dynamic equilibrium, K_c/K_p, Le Chatelier shifts, Haber & Contact',
    body:
      '**Dynamic Equilibrium**\n' +
      'In a reversible reaction inside a **closed system**, equilibrium occurs when **forward rate = reverse rate** and concentrations of reactants and products remain **constant** (not necessarily equal!).\n\n' +
      '**Le Chatelier’s Principle**\n' +
      'If a system at equilibrium is disturbed (by changing T, P, or concentration), the equilibrium shifts to **oppose the change**:\n' +
      '• **Add reactant / remove product:** Shifts **forward (right)** to make more product.\n' +
      '• **Increase Pressure (gases only):** Shifts to the side with **FEWER moles of gas**. (No shift if Δn_gas = 0, e.g., H₂ + I₂ ⇌ 2HI.)\n' +
      '• **Increase Temperature:** Shifts in the **ENDOTHERMIC (+ΔH)** direction to absorb heat. Lowering T shifts in the exothermic (−ΔH) direction.\n' +
      '• **Catalyst:** **NO shift in equilibrium position or K_c** — only speeds up reaching equilibrium!\n\n' +
      '**Equilibrium Constant (K_c)**\n' +
      'For **aA + bB ⇌ cC + dD**: **K_c = ([C]^c [D]^d) / ([A]^a [B]^b)**.\n' +
      'Include ONLY gases (g) and aqueous species (aq) — **omit pure solids (s) and pure liquids (l)**. **Only temperature changes the value of K_c!**\n\n' +
      '**Key Industrial Compromises**\n' +
      '• **Haber Process (NH₃):** N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92 kJ/mol). 4 moles gas → 2 moles gas. Optimal conditions: **450 °C**, **200 atm**, **finely divided Fe catalyst**.\n' +
      '• **Contact Process (H₂SO₄):** 2SO₂ + O₂ ⇌ 2SO₃ (ΔH < 0). Optimal: **450 °C**, **1–2 atm**, **V₂O₅ catalyst**.',
    traps: [
      'A catalyst does NOT increase equilibrium yield — it only makes you get the same yield faster.',
      'Never include pure solids (like CaCO₃ or CaO) inside a K_c expression.',
    ],
  },
  'syl-ibass-chemistry-121': {
    title: 'Non-Metals: Hydrogen, Oxygen, Carbon, Sulphur & Halogens',
    outline: 'Lab prep, drying agents, allotropes, halogen reactivity, tests',
    body:
      '**Hydrogen (H₂):** Lightest gas; prepared from Zn + dilute HCl; tested with a **lighted splint → "pop" sound**. Reduces heated CuO to pink-brown Cu.\n' +
      '**Oxygen (O₂):** Prepared from 2H₂O₂ → 2H₂O + O₂ (MnO₂ catalyst) or thermal decomposition of KClO₃. Relights a **glowing splint**. Forms acidic oxides with non-metals (CO₂, SO₂) and basic oxides with metals (Na₂O, MgO); Al₂O₃, ZnO, PbO are **amphoteric**.\n' +
      '**Carbon & Its Allotropes:**\n' +
      '• **Diamond:** Tetrahedral giant covalent, hardest natural substance, **does NOT conduct** electricity (all 4 valence e⁻ bonded).\n' +
      '• **Graphite:** Hexagonal layers with weak van der Waals forces between them, soft/lubricant, **conducts electricity** (1 delocalized e⁻ per carbon).\n' +
      '• **CO₂:** Denser than air, extinguishes fires, turns **limewater milky** (CaCO₃), excess clears it (soluble Ca(HCO₃)₂).\n' +
      '**Sulphur & Compounds:** Yellow solid; allotropes **rhombic** (stable < 96 °C) and **monoclinic** (> 96 °C). Extracted by **Frasch process**. **SO₂** bleaches temporarily by **reduction** (unlike Cl₂ which bleaches permanently by oxidation!). Conc. **H₂SO₄** is a dehydrating agent (chars sugar to black carbon), drying agent (NOT for NH₃ or H₂S!), and strong oxidizing agent.\n' +
      '**Halogens (Group 7: F, Cl, Br, I):** Diatomic molecules. Down the group: colour darkens (pale yellow → yellow-green → red-brown → purple-black), state changes (gas → gas → liquid → solid), **reactivity decreases**. More reactive halogen displaces less reactive halide (e.g., Cl₂ + 2KBr → 2KCl + Br₂). **Cl₂** turns damp blue litmus **red then bleaches it white**.',
    traps: [
      'Conc. H₂SO₄ CANNOT dry NH₃ (reacts to form (NH₄)₂SO₄) or H₂S (oxidizes it to sulphur). Use quicklime (CaO) to dry ammonia!',
      'Cl₂ bleaches permanently (oxidation); SO₂ bleaches temporarily (reduction — colours slowly return in air).',
    ],
  },
  'syl-ibass-chemistry-122': {
    title: 'Hydrogen Chloride (HCl) & Hydrochloric Acid',
    outline: 'Lab prep, fountain experiment, chloride test, dry HCl vs aq HCl',
    body:
      '**Laboratory Preparation**\n' +
      'Gently heat **rock salt (NaCl)** with **concentrated H₂SO₄**:\n' +
      '**NaCl(s) + H₂SO₄(conc) → NaHSO₄(s) + HCl(g)↑**\n' +
      '• **Drying:** Passed through **concentrated H₂SO₄** (acidic drying agent).\n' +
      '• **Collection:** By **downward delivery (upward displacement of air)** because HCl is denser than air and extremely soluble in water (so cannot be collected over water!).\n\n' +
      '**Properties: Dry HCl Gas vs Aqueous HCl**\n' +
      '• Dry HCl gas is **covalent** — it does **NOT** turn dry blue litmus red and does **NOT** conduct electricity (no H⁺ ions).\n' +
      '• Dissolved in water, it **ionizes completely** (HCl + H₂O → H₃O⁺ + Cl⁻) becoming a **strong monobasic acid**.\n' +
      '• **Fountain Experiment:** Proves HCl (and NH₃) is **extremely soluble in water** — partial vacuum pulls blue litmus water up the jet (turns **red** for HCl, **blue** for NH₃).\n' +
      '• Forms **dense white fumes of NH₄Cl** when brought near a glass rod dipped in concentrated **ammonia (NH₃)**.\n\n' +
      '**Test for Chloride Ions (Cl⁻):** Acidify with dilute **HNO₃** (to remove CO₃²⁻/SO₃²⁻ interference), then add **AgNO₃(aq)** → **white curdy precipitate of AgCl**, soluble in excess aqueous NH₃.',
    traps: [
      'Why is HNO₃ added before AgNO₃? To destroy carbonate ions — otherwise Ag₂CO₃ gives a false white precipitate!',
      'Dry HCl dissolved in methylbenzene (toluene) does NOT ionize — it stays covalent and fails to react with carbonates or blue litmus.',
    ],
  },
  'syl-ibass-chemistry-123': {
    title: 'Nitrogen, Ammonia & The Nitrogen Cycle',
    outline: 'Nitrogen fixation, nitrification, denitrification, ammonia tests',
    body:
      '**Nitrogen (N₂) & Its Inertness**\n' +
      'N₂ has a very strong **triple covalent bond (N≡N)**, making it unreactive at room temperature. Used to provide inert atmospheres and preserve food.\n\n' +
      '**Ammonia (NH₃)**\n' +
      '• **Lab Prep:** Heat Ca(OH)₂ + 2NH₄Cl → CaCl₂ + 2H₂O + **2NH₃↑**. Dried over **CaO (quicklime)** and collected by **upward delivery** (lighter than air!).\n' +
      '• Only common **alkaline gas** — turns damp red litmus **blue**, forms dense white fumes with HCl.\n' +
      '• **Industrial Prep:** **Haber process** (N₂ + 3H₂ ⇌ 2NH₃). Used to make fertilizers (urea, (NH₄)₂SO₄, NH₄NO₃) and nitric acid (Ostwald process).\n\n' +
      '**Key Steps of the Nitrogen Cycle**\n' +
      '1. **Nitrogen Fixation:** Converts atmospheric N₂ → ammonia/nitrates. Done by **Rhizobium** bacteria in legume root nodules, free-living **Azotobacter**, lightning (NOₓ → rain → HNO₃), and the Haber process.\n' +
      '2. **Ammonification:** Decomposers break down dead proteins/urea into **NH₄⁺**.\n' +
      '3. **Nitrification (aerobic):** *Nitrosomonas* converts **NH₄⁺ → NO₂⁻** (nitrite); *Nitrobacter* converts **NO₂⁻ → NO₃⁻** (nitrate, absorbed by plants).\n' +
      '4. **Denitrification (anaerobic):** *Pseudomonas* in waterlogged soils converts **NO₃⁻ → N₂ gas** back to the atmosphere (reduces soil fertility!).',
    traps: [
      'Remember the exact bacteria order: **Rhizobium** (fixation in legumes) → **Nitrosomonas** (NH₄⁺ to NO₂⁻) → **Nitrobacter** (NO₂⁻ to NO₃⁻) → **Pseudomonas** (denitrification back to N₂).',
    ],
  },
  'syl-ibass-chemistry-124': {
    title: 'Metals, Extraction & Reactivity Series',
    outline: 'Reactivity series, extraction methods, Fe/Al/Na/Cu, alloys, rusting',
    body:
      '**The Reactivity Series (Most → Least Reactive)**\n' +
      'Mnemonic: **K > Na > Ca > Mg > Al > (C) > Zn > Fe > Sn > Pb > (H) > Cu > Hg > Ag > Au**.\n' +
      '• Above Carbon (**K, Na, Ca, Mg, Al**): Extracted **only by electrolysis** of molten ores (e.g., **Al from bauxite Al₂O₃** dissolved in molten **cryolite Na₃AlF₆** to lower melting point from 2050 °C to ~950 °C).\n' +
      '• Below Carbon (**Zn, Fe, Sn, Pb**): Extracted by **reduction with carbon / CO** in a furnace (e.g., **Blast Furnace for Iron** from haematite Fe₂O₃ using coke, limestone CaCO₃ to remove SiO₂ as slag CaSiO₃, and hot air).\n' +
      '• Unreactive (**Cu, Ag, Au**): Often found free or roasted from sulphides.\n\n' +
      '**Key Alloys & Composition**\n' +
      '• **Brass:** Cu + Zn (decorations, musical instruments)\n' +
      '• **Bronze:** Cu + Sn (statues, coins)\n' +
      '• **Steel:** Fe + C (construction, tools)\n' +
      '• **Stainless Steel:** Fe + C + Cr + Ni (cutlery, surgical tools)\n' +
      '• **Solder:** Pb + Sn (low melting point — joining wires)\n' +
      '• **Duralumin:** Al + Cu + Mg + Mn (aircraft bodies)\n\n' +
      '**Rusting & Prevention**\n' +
      'Iron rusts only when **BOTH water AND oxygen** are present (forming hydrated iron(III) oxide, Fe₂O₃·xH₂O). Prevented by painting/oiling, **galvanizing** (coating with **zinc** — sacrificial protection works even when scratched!), tin-plating, alloying, or sacrificial Mg/Zn blocks on ships.',
    traps: [
      'Aluminium is high in the reactivity series yet resists corrosion because it instantly forms a tough, impervious surface oxide film (Al₂O₃).',
      'Cryolite in Al extraction is added to LOWER the melting point and improve conductivity — it does NOT reduce the ore.',
    ],
  },
  'syl-ibass-chemistry-125': {
    title: 'Organic Chemistry: Hydrocarbons & Functional Groups',
    outline: 'Homologous series, alkanes/alkenes/alkynes, alcohols, acids, esters',
    body:
      '**Homologous Series & Isomerism**\n' +
      'Members share the same **general formula**, same **functional group**, similar chemical properties, and differ by **−CH₂− (14 g/mol)** with gradual physical trend changes (boiling point increases with chain length).\n' +
      '• **Alkanes (CₙH₂ₙ₊₂):** Saturated single bonds. Undergo **substitution** (with Cl₂ in UV light) and combustion.\n' +
      '• **Alkenes (CₙH₂ₙ):** Double bond (C=C). Unsaturated — undergo **addition** reactions! **Decolourize bromine water (brown → colourless)** and cold acidified KMnO₄.\n' +
      '• **Alkynes (CₙH₂ₙ₋₂):** Triple bond (C≡C), e.g., ethyne (C₂H₂). Terminal alkynes form white precipitate with ammoniacal AgNO₃ and red-brown precipitate with ammoniacal CuCl.\n' +
      '• **Alkanols / Alcohols (−OH, CₙH₂ₙ₊₁OH):** Made by fermentation of glucose (yeast, ~30 °C) or hydration of ethene. Primary → **alkanal → alkanoic acid** on oxidation (K₂Cr₂O₇ orange → green); secondary → alkanone; tertiary resists oxidation.\n' +
      '• **Alkanoic Acids (−COOH):** Weak acids; react with carbonates to fizz CO₂.\n' +
      '• **Esters (−COO−):** Sweet-smelling fruity liquids made by **esterification**: Alcohol + Acid ⇌ Ester + H₂O (conc. H₂SO₄ catalyst). Hydrolysing fats/oils with **NaOH** gives **soap + glycerol (saponification)**.\n\n' +
      '**Isomers:** Same molecular formula, different structural arrangements (e.g., butane and 2-methylpropane both = C₄H₁₀; ethanol and methoxymethane both = C₂H₆O).\n' +
      '**Polymers:** **Addition polymerization** joins unsaturated monomers without losing small molecules (ethene → polythene, PVC). **Condensation polymerization** eliminates H₂O/HCl (nylon, terylene, starch, proteins).',
    traps: [
      'Alkanes do NOT rapidly decolourize bromine water in the dark — only unsaturated alkenes/alkynes do!',
      'Watch isomer naming: always pick the LONGEST continuous carbon chain, even if bent around a corner on the exam diagram.',
    ],
  },
  'syl-ibass-chemistry-126': {
    title: 'Chemistry & Industry (Petrochemicals, Biotechnology & Heavy Chemicals)',
    outline: 'Crude oil refining, cracking, fertilizers, plastics, soap/cement',
    body:
      '**Fractional Distillation of Crude Oil (Petroleum)**\n' +
      'Crude oil is separated by boiling range (bottom = heaviest/highest BP, top = lightest/lowest BP):\n' +
      '• **Refinery gas (C₁–C₄):** LPG cooking gas.\n' +
      '• **Petrol/Gasoline (C₅–C₁₀):** Motor fuel.\n' +
      '• **Kerosene (C₁₀–C₁₆):** Jet fuel & lamps.\n' +
      '• **Diesel (C₁₄–C₂₀):** Heavy trucks & generators.\n' +
      '• **Lubricating oil / Wax:** Engine oils & candles.\n' +
      '• **Bitumen:** Road surfacing.\n' +
      '**Cracking** breaks large, less-useful heavy hydrocarbons into smaller high-demand petrol + **alkenes** using high heat/pressure (thermal) or catalyst (SiO₂/Al₂O₃, catalytic). **Octane number** measures anti-knock petrol quality (branched alkanes & aromatics knock less than straight chains).\n\n' +
      '**Major Industrial Chemical Products in Nigeria**\n' +
      '• **Heavy Chemicals:** H₂SO₄ (Contact), NH₃ (Haber), NaOH (electrolysis of brine), HNO₃ (Ostwald), cement (limestone + clay).\n' +
      '• **Fine Chemicals:** Drugs, dyes, perfumes, food additives (produced in smaller pure batches).\n' +
      '• **Soap vs Detergents:** Soaps (salts of long-chain fatty acids) form *scum* with hard water; synthetic detergents do **not** form scum in hard water.\n' +
      '• **Biotechnology:** Fermentation (ethanol, yogurt, bread, biogas CH₄) using yeast and bacteria.',
    traps: [
      'Cracking ALWAYS produces at least one alkene alongside a shorter alkane (e.g., C₁₀H₂₂ → C₈H₁₈ + C₂H₄) — verify carbon and hydrogen counts balance!',
    ],
  },
};
