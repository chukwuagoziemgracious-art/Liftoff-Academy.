import type { AuthoredLesson } from './types.ts';

export const CHEMISTRY_PART_2: Record<string, AuthoredLesson> = {
  'syl-ibass-chemistry-110': {
    title: 'Solvents, Colloids, Suspensions & Emulsions',
    outline: 'True solution vs colloid vs suspension, Tyndall effect, emulsions',
    body: `**1. Classification of Solvents**
A **solvent** is the liquid component that dissolves a solute.
• **Polar (Aqueous/Inorganic) Solvents:** Contain polar bonds (e.g., **water, ethanol**). Dissolve **ionic compounds** (NaCl, CuSO₄) and polar covalent molecules (HCl, NH₃, sugar).
• **Non-Polar (Organic) Solvents:** Include **kerosene, petrol, benzene, toluene, tetrachloromethane (CCl₄), turpentine, and propanone (acetone)**. Dissolve **grease, fats, oil paint, rubber, wax, sulphur, and iodine**.
• **Everyday Applications:** Petrol/kerosene removes oil stains; propanone removes nail polish; turpentine thins oil paint; ethanol dissolves herbal extracts (**tinctures**); water dissolves salt, sugar, and medicines (**syrups**).

**2. Comparing True Solutions, Colloids and Suspensions**
The key difference lies in **solute particle diameter**:
• **True Solution (< 1 nm):** Particles are individual **ions or small molecules**. Completely **transparent (clear)**; never settle on standing; pass straight through **both** filter paper and parchment/semipermeable membranes; do **not scatter light** (no Tyndall effect). Examples: salt water, sugar solution, CuSO₄(aq).
• **Colloid / Sol (1 nm – 1000 nm):** Particles are clusters of molecules or giant macromolecules. Appear **translucent or cloudy/milky**; **do NOT settle** on standing (kept aloft by **Brownian motion** and electric charges on surfaces!); pass through **ordinary filter paper** but are **trapped by semipermeable (parchment) membranes** (separated by **dialysis**); **scatter light strongly (Tyndall effect — visible beam of light)**. Examples: starch solution, fog, milk, smoke, jelly, blood, paint.
• **Suspension (> 1000 nm):** Particles are large visible clumps. **Opaque/cloudy**; **settle out rapidly** under gravity; trapped by **ordinary filter paper**; cannot pass through parchment membranes. Examples: muddy water, chalk in water, sand in water, liquid suspensions like misture magnesium hydroxide (Milk of Magnesia).

**3. Types of Colloidal Systems & Emulsions**
• **Sol:** Solid dispersed in liquid (paint, starch paste, muddy clay).
• **Gel:** Liquid trapped inside a solid network (jelly, agar, cheese).
• **Aerosol:** Liquid or solid dispersed in gas (**fog, mist, clouds** = liquid in gas; **smoke, dust** = solid in gas).
• **Foam:** Gas dispersed in liquid (soap lather, shaving cream) or solid (sponge, bread).
• **Emulsion:** **Liquid dispersed in another immiscible liquid** (e.g., **milk** = butterfat in water; **mayonnaise**, **palm oil + water**). Because two immiscible liquids separate quickly into layers, an **emulsifying agent (emulsifier)** — such as **soap, detergent, egg yolk (lecithin), or casein** — is added to coat droplets and stabilise the emulsion.

**4. Coagulation & Dialysis**
Colloidal particles stay suspended because they carry identical electric charges (repelling each other). Adding an **electrolyte** (like **alum** in water treatment, or Ca²⁺ ions where a muddy river meets salty seawater forming a **river delta!**) neutralises their charges so they clump together and settle (**coagulation / flocculation**). **Dialysis** separates small dissolved ions from large colloidal proteins (used in **artificial kidney machines** for patients with kidney failure).

**Worked Example 1 — Identifying a Colloid**
*Problem:* A beam of torchlight passed through liquid X becomes clearly visible inside the liquid, and liquid X passes through ordinary filter paper without leaving residue. What is X?
*Solution:*
1. Scattering light = **Tyndall effect** (rules out a true solution).
2. Passing through ordinary filter paper without settling rules out a suspension.
3. Therefore, liquid X is a **colloid (sol)**.

**Worked Example 2 — Why Soap Cleans Oil**
*Problem:* Explain why water alone fails to wash palm oil off clothes, while soapy water succeeds.
*Solution:*
1. Palm oil is **non-polar** and immiscible with polar water.
2. A soap molecule has a **hydrophobic (non-polar) tail** that dissolves in oil droplets and a **hydrophilic (ionic) head** that stays in water — forming a stable **emulsion** that rinses away.`,
    traps: [
      'A **colloid** passes through **ordinary filter paper** (just like a true solution!) — distinguish it using the **Tyndall effect** or a **semipermeable membrane**.',
      '**Smoke** = solid in gas (aerosol); **fog/mist** = liquid in gas (aerosol); **milk** = liquid in liquid (**emulsion**).',
      '**Brownian motion** (random zig-zag collisions by solvent molecules) helps prevent colloidal particles from settling.',
    ],
  },

  'syl-ibass-chemistry-111': {
    title: 'Environmental Pollution & Control',
    outline: 'Air, water, soil pollutants, acid rain, greenhouse effect, ozone',
    body: `**1. Definition of Pollution**
**Pollution** is the introduction of harmful chemical, physical, or biological substances (**pollutants**) into the air, water, or land in concentrations high enough to harm human health, living organisms, and ecosystems.

**2. Major Air Pollutants, Sources & Effects**
• **Carbon Monoxide (CO):** From **incomplete combustion** of petrol, diesel, generators, charcoal, and firewood. Extremely poisonous because it binds to **haemoglobin ~200–250× more strongly than O₂**, forming stable **carboxyhaemoglobin**, causing oxygen starvation, dizziness, and death!
• **Carbon(IV) Oxide (CO₂) & Methane (CH₄):** From burning fossil fuels, deforestation, livestock, rice paddies, and landfills. Major **greenhouse gases** — trap outgoing infrared heat radiation, causing **global warming** and climate change (rising sea levels, flooding, droughts).
• **Sulphur(IV) Oxide (SO₂) & Oxides of Nitrogen (NO, NO₂):** From burning coal/sulphur-rich fuel and high-temperature car engines. Dissolve in rainwater to form **sulphurous/sulphuric acid and nitric acid → ACID RAIN** (pH < 5.6). Acid rain corrodes limestone/marble buildings and zinc roofs, acidifies lakes (killing fish), damages plant leaves, and leaches soil minerals.
• **Chlorofluorocarbons (CFCs):** Formerly used in **aerosol sprays, refrigerators, and air conditioners**. Release chlorine radicals in the stratosphere that **destroy the ozone layer (O₃)**, allowing harmful **ultraviolet (UV) radiation** to reach Earth (increasing **skin cancer, cataracts**, and damaging crops/plankton).
• **Lead (Pb) Compounds:** From leaded petrol, old paints, and batteries. Causes brain damage and learning deficits in children.
• **Particulate Matter / Soot / Dust:** From flares, Harmattan dust, cement factories, and gas flaring in the Niger Delta; causes **asthma, bronchitis, and lung disease**.

**3. Water & Soil Pollution**
• **Untreated Sewage & Organic Waste:** Microbes consume dissolved O₂ while decomposing waste, raising **BOD (Biochemical Oxygen Demand)** and suffocating fish.
• **Fertilizer Runoff (Nitrates & Phosphates) → Eutrophication:** Excess nutrients cause explosive **algal bloom** covering the water surface → blocks sunlight → submerged plants die → decomposing bacteria exhaust dissolved **O₂** → aquatic life dies!
• **Oil Spills (e.g., Niger Delta):** Oil floats, blocking **oxygen diffusion** and sunlight, coating fish gills and bird feathers, destroying mangrove swamps and fishing livelihoods.
• **Heavy Metals (Hg, Pb, Cd):** Non-biodegradable; build up up the food chain (**bioaccumulation / biomagnification** — mercury causes Minamata neurological disease).
• **Soil Pollutants:** Plastics (non-biodegradable), pesticides (DDT), industrial tailings, and improper e-waste dumping.

**4. Control & Prevention**
• Fit **catalytic converters** in vehicle exhausts (convert CO → CO₂ and NOₓ → N₂).
• Replace CFCs with **HFCs/hydrocarbons**; stop **gas flaring** and use **renewable energy** (solar, hydro, wind).
• **Biodegradable** alternatives, **recycling**, **3 Rs (Reduce, Reuse, Recycle)**, strict sewage/industrial effluent treatment before discharge, and **afforestation** (planting trees absorbs CO₂).

**Worked Example 1 — Distinguishing Three Global Crises**
*Problem:* Match each environmental problem to its primary pollutant: (a) Acid rain, (b) Ozone depletion, (c) Global warming.
*Solution:*
1. **(a) Acid rain:** **SO₂ and NO₂** (react with water and O₂ to form H₂SO₄ and HNO₃).
2. **(b) Ozone depletion:** **CFCs** (chlorofluorocarbons breaking down stratospheric O₃).
3. **(c) Global warming:** **CO₂ and CH₄** (greenhouse gases trapping infrared radiation).

**Worked Example 2 — Why Running a Generator Indoors Kills**
*Problem:* Explain chemically why running a petrol generator in a poorly ventilated room is fatal.
*Solution:*
1. Limited oxygen causes **incomplete combustion**, releasing **CO** instead of CO₂.
2. CO binds tightly to haemoglobin to form **carboxyhaemoglobin**, preventing oxygen transport to brain and heart tissues.`,
    traps: [
      '**Greenhouse effect (global warming)** is caused mainly by **CO₂/CH₄**; **ozone layer depletion** is caused by **CFCs** — examiners swap these constantly!',
      '**CO** poisons via **carboxyhaemoglobin** (not acid rain!).',
      'During **eutrophication**, **high BOD** means **heavily polluted** water with **very little dissolved oxygen**.',
    ],
  },

  'syl-ibass-chemistry-113': {
    title: 'Acids, Bases, Salts, pH & pOH Calculations',
    outline: 'Definitions, strong vs weak, salt prep, pH/pOH, indicators',
    body: `**1. Theories of Acids and Bases**
• **Arrhenius:** Acid yields **H⁺ (H₃O⁺)** in water; Base yields **OH⁻** in water.
• **Brønsted–Lowry:** Acid is a **proton (H⁺) donor**; Base is a **proton (H⁺) acceptor** (gives **conjugate acid–base pairs** differing by one H⁺, e.g., NH₃/NH₄⁺, HCl/Cl⁻).
• **Lewis:** Acid is an **electron-pair acceptor** (e.g., BF₃, AlCl₃, H⁺); Base is an **electron-pair donor** (e.g., NH₃, OH⁻, H₂O).

**2. Strong vs Weak & Basicity**
• **Strong Acid / Base:** **Completely ionises (100%)** in water (acids: **HCl, HNO₃, H₂SO₄**; bases: **NaOH, KOH**).
• **Weak Acid / Base:** **Partially ionises** in water (acids: **CH₃COOH, H₂CO₃, H₃PO₄, citric acid**; base: **NH₃(aq)**).
• **Basicity of an Acid:** Number of **replaceable hydrogen ions (H⁺)** per molecule — **HCl/HNO₃/CH₃COOH** = **monobasic (1)** *(note: CH₃COOH has 4 H atoms, but only 1 ionises!)*; **H₂SO₄/H₂CO₃** = **dibasic (2)**; **H₃PO₄** = **tribasic (3)**.
• **Properties of Acids:** Sour taste, turn **blue litmus red**, pH < 7, react with active metals → salt + **H₂**, with carbonates/HCO₃⁻ → salt + H₂O + **CO₂**, with bases/alkalis → salt + **H₂O** (**neutralisation**).
• **Alkalis** are **soluble bases** (NaOH, KOH, NH₃, Ca(OH)₂). **Amphoteric oxides/hydroxides** react with **both** acids and strong alkalis: **ZnO, Al₂O₃, PbO** (memorise **"ZAP"**!).

**3. Salts: Types & Preparation Methods**
• **Normal Salt:** All replaceable H⁺ replaced (NaCl, Na₂SO₄).
• **Acid Salt:** Partial replacement of H⁺ (NaHSO₄, NaHCO₃ — still reacts with bases!).
• **Basic Salt:** Contains unreacted OH⁻ or O²⁻ (Zn(OH)Cl, Mg(OH)Cl).
• **Double Salt:** Two simple salts crystallised together (e.g., **potash alum**, KAl(SO₄)₂·12H₂O).
• **Preparation rule:**
  1. **Soluble salt of Na, K, NH₄⁺** → **Titration** (acid + alkali).
  2. **Other soluble salts** (CuSO₄, ZnCl₂, MgSO₄) → **Excess insoluble base/carbonate/metal + acid**, filter excess, then **crystallise**.
  3. **Insoluble salts** (BaSO₄, AgCl, PbSO₄, CaCO₃) → **Double decomposition (precipitation)** — mix two soluble salt solutions!
  4. **Anhydrous binary chlorides** (FeCl₃, AlCl₃) → **Direct combination** (metal + dry Cl₂ gas).
• **Salt Hydrolysis (pH of salt solutions):** Strong acid + Strong base (NaCl) → **pH 7 (neutral)**. Strong acid + Weak base (NH₄Cl, CuSO₄, FeCl₃) → **pH < 7 (acidic)**. Weak acid + Strong base (Na₂CO₃, CH₃COONa) → **pH > 7 (alkaline)**.
• **Efflorescence** (loses water of crystallisation to air, e.g., Na₂CO₃·10H₂O), **Deliquescence** (absorbs moisture and dissolves into solution, e.g., NaOH, CaCl₂, FeCl₃), **Hygroscopy** (absorbs moisture without dissolving, e.g., conc. H₂SO₄, CaO — used as drying agents!).

**4. pH & pOH Scale (0 – 14)**
At 25 °C: **K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol²/dm⁶**.
• **pH = −log₁₀[H⁺]** | **pOH = −log₁₀[OH⁻]** | **pH + pOH = 14**.
• pH < 7 = acidic; pH 7 = neutral; pH > 7 = alkaline. (Every 1-unit drop in pH = **10× higher [H⁺]**!)
• **Indicators:** **Litmus** (red acid / blue base); **Methyl orange** (red/pink acid, orange neutral, yellow base — **strong acid titrations**); **Phenolphthalein** (colourless acid, pink base — **weak acid vs strong base titrations**).

**Worked Example 1 — Calculating pH of a Dibasic Acid**
*Problem:* Calculate the pH of **0.005 mol/dm³ H₂SO₄** (completely ionised).
*Solution:*
1. H₂SO₄ → **2H⁺** + SO₄²⁻.
2. [H⁺] = 2 × 0.005 = **0.01 mol/dm³ = 10⁻² mol/dm³**.
3. pH = −log₁₀(10⁻²) = **2.0**.

**Worked Example 2 — Calculating pH of an Alkali**
*Problem:* Calculate the pH of **0.001 mol/dm³ NaOH**.
*Solution:*
1. [OH⁻] = 10⁻³ mol/dm³ → **pOH = −log₁₀(10⁻³) = 3**.
2. pH = 14 − pOH = 14 − 3 = **11**.`,
    traps: [
      '**Ethanoic acid (CH₃COOH)** is **monobasic** (basicity = 1), NOT tetrabasic!',
      'Remember **ZAP** (**ZnO, Al₂O₃, PbO**) for **amphoteric oxides**.',
      'For **0.005 M H₂SO₄**, multiply concentration by **2** to get [H⁺] before taking −log!',
      '**NH₄Cl** dissolves to give an **acidic** solution; **Na₂CO₃** gives an **alkaline** solution (**salt hydrolysis**).',
    ],
  },

  'syl-ibass-chemistry-114': {
    title: 'Oxidation, Reduction (Redox) & Oxidation Numbers',
    outline: 'OIL RIG, oxidation numbers, OA vs RA, balancing & tests',
    body: `**1. Four Definitions of Oxidation and Reduction**
Every redox reaction involves **oxidation and reduction occurring simultaneously**!
• **Oxygen:** Oxidation = **gain of O**; Reduction = **loss of O**.
• **Hydrogen:** Oxidation = **loss of H**; Reduction = **gain of H**.
• **Electrons (OIL RIG):** **O**xidation **I**s **L**oss of e⁻; **R**eduction **I**s **G**ain of e⁻.
• **Oxidation Number (O.N.):** Oxidation = **increase in O.N.**; Reduction = **decrease in O.N.**

**2. Oxidising Agents (OA) vs Reducing Agents (RA)**
• **Oxidising Agent (OA):** Causes oxidation in another substance while **itself being reduced** (gains e⁻; O.N. drops). Common OAs: **KMnO₄ (purple → colourless)**, **K₂Cr₂O₇ (orange → green)**, **O₂, Cl₂, conc. HNO₃, conc. H₂SO₄, Fe³⁺, H₂O₂**.
• **Reducing Agent (RA):** Causes reduction in another substance while **itself being oxidised** (loses e⁻; O.N. rises). Common RAs: **H₂, C, CO, SO₂, H₂S, KI (colourless → brown I₂), Fe²⁺ (green → yellow Fe³⁺), active metals (Na, Mg, Zn)**.
*(Note: **H₂O₂** and **SO₂** can act as BOTH oxidising and reducing agents depending on their partner!)*

**3. Rules for Assigning Oxidation Numbers**
1. Free uncombined element (Na, O₂, S₈, Cl₂): **0**.
2. Monatomic ion: equals its **ion charge** (Na⁺ = +1, Fe³⁺ = +3, Cl⁻ = −1).
3. Group 1 metals = **+1**; Group 2 metals = **+2**; Al = **+3**; F = **−1** (always!).
4. Hydrogen = **+1** (except metal hydrides like NaH = **−1**).
5. Oxygen = **−2** (except peroxides like H₂O₂ = **−1**; OF₂ = **+2**).
6. Sum of oxidation numbers in a **neutral compound = 0**; in a **polyatomic ion = ion charge**.

**4. Naming Compounds Using IUPAC Stock Notation**
Include the oxidation number of variable-valence elements in **Roman numerals inside brackets**: e.g., **FeSO₄** = Iron(II) tetraoxosulphate(VI); **KMnO₄** = Potassium tetraoxomanganate(VII); **K₂Cr₂O₇** = Potassium heptaoxodichromate(VI).

**5. Standard Lab Tests for Oxidising & Reducing Agents**
• **Test for Reducing Agent:** Add **acidified KMnO₄** → **purple decolourises (turns colourless)**; OR add **acidified K₂Cr₂O₇** → **orange turns green**.
• **Test for Oxidising Agent:** Add **KI / starch** → turns **blue-black** (I⁻ oxidised to I₂); OR bubble **H₂S** → **yellow precipitate of sulphur (S)**.

**6. Balancing Half-Equations (Acidic Medium)**
1. Balance the main atom (not O or H).
2. Balance **O** by adding **H₂O**.
3. Balance **H** by adding **H⁺**.
4. Balance **charge** by adding electrons (**e⁻**).
5. Multiply both half-equations so e⁻ lost = e⁻ gained, then add and cancel duplicates!

**Worked Example 1 — Oxidation Number & IUPAC Name**
*Problem:* Find the oxidation number of **chromium (Cr)** in **K₂Cr₂O₇**.
*Solution:*
1. 2(+1) + 2(Cr) + 7(−2) = 0 → 2 + 2Cr − 14 = 0.
2. 2Cr = +12 → **Cr = +6**. (Potassium heptaoxodichromate(VI).)

**Worked Example 2 — Identifying Species in a Redox Reaction**
*Problem:* In **Fe₂O₃ + 3CO → 2Fe + 3CO₂**, identify what is oxidised, what is reduced, the OA, and the RA.
*Solution:*
1. Fe changes **+3 → 0** (decrease = **reduced**) → **Fe₂O₃ is the oxidising agent**.
2. C in CO changes **+2 → +4** (increase = **oxidised**) → **CO is the reducing agent**.`,
    traps: [
      'A substance **cannot** be oxidised without another being reduced; the **OA gets reduced** and the **RA gets oxidised**.',
      'In **acidified KMnO₄**, purple MnO₄⁻ (+7) reduces to colourless **Mn²⁺ (+2)**; in **K₂Cr₂O₇**, orange Cr₂O₇²⁻ (+6) reduces to green **Cr³⁺ (+3)**.',
      'In **peroxides (H₂O₂, Na₂O₂)**, oxygen has O.N. **−1**, NOT −2.',
    ],
  },

  'syl-ibass-chemistry-116': {
    title: 'Electrolysis, Electrochemical Series & Industrial Uses',
    outline: 'Electrodes, preferential discharge, Faraday’s laws, cells',
    body: `**1. Fundamental Terms**
**Electrolysis** is the chemical decomposition of an **electrolyte** (molten or aqueous ionic compound) caused by passing direct current (**d.c.**) through it.
• **Anode (+):** Positive electrode where **anions** migrate and undergo **oxidation** (**An Ox** — lose e⁻).
• **Cathode (−):** Negative electrode where **cations** migrate and undergo **reduction** (**Red Cat** — gain e⁻).
• **Strong Electrolytes** (NaCl, H₂SO₄, NaOH — fully ionised); **Weak Electrolytes** (CH₃COOH, NH₃(aq)); **Non-Electrolytes** (sugar, ethanol, pure water, kerosene — no free ions).

**2. Factors Governing Preferential Discharge (Aqueous Electrolytes)**
1. **Position in the Electrochemical Series (ECS):**
   – **Cations** (lowest = **discharged FIRST** at cathode): K⁺ > Na⁺ > Ca²⁺ > Mg²⁺ > Al³⁺ > Zn²⁺ > Fe²⁺ > Sn²⁺ > Pb²⁺ > **H⁺** > **Cu²⁺** > Hg²⁺ > **Ag⁺** > Au³⁺.
   – **Anions** (lowest = **discharged FIRST** at anode): F⁻ > SO₄²⁻ > NO₃⁻ > Cl⁻ > Br⁻ > I⁻ > **OH⁻**.
2. **Concentration:** Higher concentration favours discharge over an ion close to it in the ECS. Thus in **concentrated NaCl (brine)**, **Cl⁻** is discharged at anode (giving **Cl₂**), whereas in **dilute NaCl**, **OH⁻** is discharged (giving **O₂**)!
3. **Nature of Electrodes (Inert vs Active):** With **copper electrodes** in CuSO₄(aq), **copper anode dissolves** (Cu → Cu²⁺ + 2e⁻) rather than discharging OH⁻ or SO₄²⁻! With **mercury cathode** in brine, **Na⁺** deposits to form **sodium amalgam**.

**3. Key Industrial Applications**
• **Extraction of Active Metals:** Molten **Al₂O₃** (dissolved in **cryolite, Na₃AlF₆**, lowering m.p. from ~2050 °C to ~950 °C) yields Al at cathode; molten **NaCl** (Downs cell) yields Na.
• **Purification (Refining) of Copper:** Impure Cu = **anode**; thin pure Cu = **cathode**; CuSO₄(aq) = electrolyte. Pure Cu deposits on cathode; precious gold/silver fall as **anode sludge**.
• **Electroplating:** Object to be plated = **cathode**; plating metal (Ag, Cr, Ni) = **anode**; soluble salt of plating metal = **electrolyte**.

**4. Faraday’s Laws of Electrolysis**
• **First Law:** Mass deposited/liberated (**m**) is directly proportional to quantity of electricity (**Q = I × t**): **m = ZIt**.
• **Second Law:** When the same charge passes through different electrolytes in series, masses deposited are proportional to their chemical equivalents (**m₁/E₁ = m₂/E₂**).
• **1 Faraday (1 F) = 96,500 C/mol** = charge on **1 mole of electrons**.
  – **1 F** deposits **1 mol** of **Ag⁺** (108 g) or **Na⁺** (23 g).
  – **2 F** deposits **1 mol** of **Cu²⁺** (63.5 g) or liberates **1 mol** of **H₂ / Cl₂**.
  – **3 F** deposits **1 mol** of **Al³⁺** (27 g).
  – **4 F** liberates **1 mol** of **O₂** (4OH⁻ → 2H₂O + O₂ + 4e⁻).

**5. Electrochemical (Galvanic / Voltaic) Cells vs Electrolytic Cells**
In a **galvanic cell** (e.g., **Daniel cell**: Zn | ZnSO₄ || CuSO₄ | Cu), a **spontaneous redox reaction produces electricity**! Note the **opposite signs**: **anode = negative** (more reactive metal **Zn** loses e⁻), **cathode = positive** (less reactive **Cu** gains e⁻). The **salt bridge** (KCl or KNO₃) completes the circuit and maintains electrical neutrality. **E°cell = E°cathode − E°anode** (must be positive for spontaneous reaction).

**Worked Example 1 — Faraday Calculation**
*Problem:* A steady current of **2 A** passes through **CuSO₄(aq)** for **965 seconds**. Find the mass of copper deposited. (Cu = 63.5; 1 F = 96,500 C)
*Solution:*
1. Q = I × t = 2 × 965 = **1,930 C**.
2. Moles of electrons = 1,930 ÷ 96,500 = **0.02 mol e⁻**.
3. Cu²⁺ + 2e⁻ → Cu requires **2 mol e⁻ per mol Cu**, so moles Cu = 0.02 ÷ 2 = **0.01 mol**.
4. Mass of Cu = 0.01 × 63.5 = **0.635 g**.

**Worked Example 2 — Electrolysis Products**
*Problem:* Name the anode and cathode products when **dilute H₂SO₄** is electrolysed using platinum electrodes.
*Solution:*
1. Cathode (−): H⁺ discharged → **Hydrogen gas (H₂)** (2 volumes).
2. Anode (+): OH⁻ discharged (below SO₄²⁻) → **Oxygen gas (O₂)** (1 volume).`,
    traps: [
      'Electrons flow from **anode to cathode** in the external wire in **BOTH** electrolytic and galvanic cells — only the **+/− sign** swaps!',
      'To liberate **1 mole of O₂**, **4 Faradays** (4 × 96,500 C) are needed — NOT 2 Faradays!',
      'In **brine (conc. NaCl)**, anode gives **Cl₂**, cathode gives **H₂**, and **NaOH** remains behind in solution.',
    ],
  },

  'syl-ibass-chemistry-117': {
    title: 'Energy Changes, Enthalpy, Hess’s Law & Entropy',
    outline: 'Exo vs endo, ΔH types, Hess’s law, ΔG = ΔH − TΔS',
    body: `**1. Exothermic vs Endothermic Reactions**
Every chemical reaction involves **breaking old bonds** (absorbs energy, **endothermic**) and **forming new bonds** (releases energy, **exothermic**).
• **Exothermic (ΔH < 0, negative):** Heat is **released to the surroundings** → temperature **rises**. Energy of products < energy of reactants. Examples: **combustion**, **neutralisation**, **respiration**, dissolving conc. H₂SO₄ or NaOH in water, freezing/condensing.
• **Endothermic (ΔH > 0, positive):** Heat is **absorbed from the surroundings** → temperature **falls**. Energy of products > energy of reactants. Examples: **photosynthesis**, thermal decomposition (CaCO₃ → CaO + CO₂), dissolving **NH₄Cl / NH₄NO₃ / KNO₃** in water, melting/boiling.
• **Energy Profile Diagram:** Vertical gap from reactants to peak = **Activation Energy (Eₐ)** (minimum energy required for reaction to start). Vertical gap from reactants to products = **Enthalpy Change (ΔH)**. A **catalyst** lowers **Eₐ** without changing **ΔH**!

**2. Standard Enthalpy Changes (ΔH° at 298 K, 1 atm)**
• **Enthalpy of Formation (ΔH°_f):** Heat change when **1 mole** of a compound forms from its **elements** in their standard states. (ΔH°_f of any pure element = **0**!)
• **Enthalpy of Combustion (ΔH°_c):** Heat **released** when **1 mole** of a substance burns completely in excess oxygen (**always negative!**).
• **Enthalpy of Neutralisation (ΔH°_n):** Heat released when an acid reacts with a base to form **1 mole of water**. For **any strong acid + strong base**, ΔH°_n ≈ **−57.3 kJ/mol**! (Slightly less negative if either is weak, because energy is used to ionise the weak electrolyte.)
• **Enthalpy of Solution (ΔH°_sol):** Heat change when 1 mole dissolves completely in excess solvent.
• **Calorimetry:** **q = m × c × ΔT** (J) → **ΔH = −q ÷ n** (in kJ/mol for exothermic reactions).

**3. Hess’s Law & Bond Energies**
**Hess’s Law:** *The total enthalpy change of a chemical reaction is constant and independent of the route taken, provided initial and final conditions are identical.*
• **Using Enthalpies of Formation:** **ΔH°_rxn = ΣΔH°_f(products) − ΣΔH°_f(reactants)**.
• **Using Bond Energies:** **ΔH = Σ(Bonds broken in reactants) − Σ(Bonds formed in products)**.

**4. Entropy (S) and Gibbs Free Energy (G)**
• **Entropy (S):** Measure of **disorder / randomness** of a system. Order: **Solid < Liquid < Gas** (gas has highest entropy!). Increasing temperature, melting, boiling, or forming more moles of gas **increases entropy (ΔS > 0)**.
• **Gibbs Free Energy Equation:** **ΔG = ΔH − TΔS** (with T in **Kelvin**, and watch units: convert ΔS from **J/K** to **kJ/K** by dividing by 1000!).
  – **ΔG < 0:** Reaction is **spontaneous (feasible)**.
  – **ΔG = 0:** System is at **equilibrium**.
  – **ΔG > 0:** Reaction is **non-spontaneous**.
  – **Always spontaneous** if **ΔH < 0** and **ΔS > 0**. **Never spontaneous** if **ΔH > 0** and **ΔS < 0**.

**Worked Example 1 — Bond Energy Calculation**
*Problem:* Calculate ΔH for **H₂ + Cl₂ → 2HCl** given bond energies: H–H = 436, Cl–Cl = 242, H–Cl = 431 kJ/mol.
*Solution:*
1. Bonds broken (reactants) = 436 + 242 = **678 kJ**.
2. Bonds formed (products) = 2 × 431 = **862 kJ**.
3. ΔH = Broken − Formed = 678 − 862 = **−184 kJ/mol** (exothermic!).

**Worked Example 2 — Checking Spontaneity**
*Problem:* A reaction has ΔH = +40 kJ/mol and ΔS = +100 J/(mol·K). Is it spontaneous at **27 °C (300 K)** or at **227 °C (500 K)**?
*Solution:*
1. Convert ΔS = +100 ÷ 1000 = **+0.10 kJ/(mol·K)**.
2. At 300 K: ΔG = 40 − 300(0.10) = **+10 kJ** (**non-spontaneous**).
3. At 500 K: ΔG = 40 − 500(0.10) = **−10 kJ** (**spontaneous!**).`,
    traps: [
      'Bond-energy formula is **Broken − Formed**; Enthalpy-of-formation formula is **Products − Reactants** — do NOT reverse them!',
      'In **ΔG = ΔH − TΔS**, **ΔH** is usually in **kJ** while **ΔS** is in **J/K** — divide ΔS by **1000** first!',
      'A **catalyst** speeds up reaction by lowering **Eₐ**, but does **NOT** change **ΔH** or the equilibrium yield.',
    ],
  },

  'syl-ibass-chemistry-118': {
    title: 'Rates of Chemical Reaction & Collision Theory',
    outline: 'Collision theory, 5 rate factors, catalysts, Maxwell-Boltzmann',
    body: `**1. Definition & Collision Theory**
The **rate of a chemical reaction** is the change in concentration (or mass/volume) of a reactant or product **per unit time**:
• **Rate = Δ[Product] ÷ Δt = −Δ[Reactant] ÷ Δt** (units: mol·dm⁻³·s⁻¹, g/s, or cm³/s).
According to **Collision Theory**, particles must collide to react — **NOT every collision causes a reaction!** An **effective collision** must satisfy two conditions:
1. Particles must possess kinetic energy **≥ Activation Energy (Eₐ)**.
2. Particles must collide with the **correct spatial orientation**.

**2. Five Factors Affecting Reaction Rate**
1. **Temperature:** Increasing temperature increases average kinetic energy → particles move faster (**more collisions/s**) AND **far more particles now have E ≥ Eₐ** (the dominant effect!). As a rough guide, every **10 °C rise roughly doubles** reaction rate.
2. **Concentration (or Gas Pressure):** Raising concentration (or compressing a gas) packs **more particles per unit volume**, increasing **effective collision frequency**. *(Pressure only affects **gaseous** reactions!)*
3. **Surface Area (Particle Size):** Grinding a solid lump into **powder** exposes far more surface particles to react simultaneously. (Powdered CaCO₃ reacts much faster with HCl than marble chips; flour dust in mills can even explode!)
4. **Catalyst:** Provides an **alternative reaction pathway with a LOWER activation energy (Eₐ)**, so a far greater fraction of collisions succeed. Remains **chemically unchanged in mass** at the end, **cannot start** an impossible reaction, and does **not** alter ΔH or equilibrium position. (Example: MnO₂ for H₂O₂ decomposition; Fe for Haber process; V₂O₅ for Contact process; biological **enzymes**.)
5. **Light (Photochemical Reactions):** Certain reactions require light energy (photons) to break bonds — e.g., **photosynthesis**, **H₂ + Cl₂ → 2HCl** (explodes in bright sunlight!), and darkening of **AgBr** on photographic film.

**3. Interpreting Rate Curves**
Plotting **volume of CO₂ produced vs time** (e.g., CaCO₃ + 2HCl):
• **Steepest gradient** occurs at **t = 0** (highest reactant concentration).
• Gradient gradually **flattens** as reactants are used up.
• When the curve becomes **horizontal**, the reaction has **stopped** (limiting reagent finished!).
• **Higher T / catalyst / powdered solid** produces a **steeper initial curve**, reaching the **same final height** (if limiting reagent mass is unchanged!). Doubling the limiting reagent **doubles the final height**.

**Worked Example 1 — Catalyst Effect**
*Problem:* If MnO₂ is added to H₂O₂, how do (a) initial rate, (b) total O₂ volume produced, and (c) mass of MnO₂ at the end compare?
*Solution:*
1. **(a) Initial rate:** Much **faster** (lower Eₐ).
2. **(b) Total O₂ volume:** **Identical** (same amount of H₂O₂).
3. **(c) Mass of MnO₂:** **Unchanged** (catalysts are not consumed).

**Worked Example 2 — Why Temperature Matters So Much**
*Problem:* Why does a 10 °C rise roughly double a reaction rate even though collision frequency increases by only ~2%?
*Solution:*
1. The **Maxwell–Boltzmann distribution** shifts so the **fraction of molecules with kinetic energy ≥ Eₐ roughly doubles**, which dominates the rate increase.`,
    traps: [
      'Temperature boosts rate **primarily** by increasing the **fraction of particles with E ≥ Eₐ**, NOT just slightly faster speed.',
      'A **powdered solid** or **catalyst** makes the curve **steeper**, NOT **higher** — total product depends strictly on the limiting reagent amount!',
      '**Pressure** affects reaction rate only when at least one reactant is a **gas**.',
    ],
  },

  'syl-ibass-chemistry-119': {
    title: 'Practical Reaction Rate Experiments (Thiosulphate & Marble)',
    outline: 'Disappearing cross, marble chips + HCl, gas syringe & mass loss',
    body: `**1. Classic Experiment 1: Sodium Thiosulphate + Hydrochloric Acid ("Disappearing Cross")**
Reaction: **Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g) + S(s)↓**
• A flask containing Na₂S₂O₃ is placed over a white sheet marked with a bold **black cross (×)**. When HCl is added, **pale yellow colloidal sulphur (S)** precipitates, gradually turning the solution cloudy until the cross **disappears from view**.
• **Measuring Rate:** Record time **t** (seconds) for the cross to vanish. Since the same fixed amount of sulphur hides the cross each run, **Rate ∝ 1/t**.
• **Variables:**
  – *Independent variable:* either **temperature** (water bath) OR **concentration** (dilute Na₂S₂O₃ with water, keeping total volume constant!).
  – *Control variables:* same flask, same cross, same observer, same total volume, same acid volume.
• **Sources of Error:** Subjectivity in deciding when the cross "disappears", heat loss during timing, **toxic SO₂ gas** (work in a well-ventilated lab or fume cupboard!).

**2. Classic Experiment 2: Marble Chips (CaCO₃) + Hydrochloric Acid**
Reaction: **CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑**
Two standard ways to track rate continuously:
• **Method A — Gas Syringe:** Collect CO₂ in a graduated **gas syringe** (preferred over water displacement because **CO₂ is slightly soluble in water**!). Record volume every 10 or 15 seconds.
• **Method B — Mass Loss on Electronic Balance:** Place flask on a balance with a **loose cotton-wool plug** in the neck. The cotton wool allows **CO₂ gas to escape** (so mass falls!) while **preventing acid spray from splashing out**.
• **Typical Comparison:** Repeat with equal masses of **large marble chips** vs **crushed powder** (same acid concentration/temperature). Powder gives a **steeper curve** and finishes sooner, reaching the **exact same final CO₂ volume / mass loss**.

**3. Classic Experiment 3: Catalytic Decomposition of H₂O₂**
**2H₂O₂(aq) → 2H₂O(l) + O₂(g)↑** (catalysed by MnO₂, Fe₂O₃, or liver enzyme **catalase**). Measuring O₂ volume over time tests different catalysts or concentrations.

**Worked Example 1 — Reading 1/t Data**
*Problem:* In the thiosulphate experiment, Run 1 took 25 s and Run 2 took 50 s for the cross to vanish. Which run is faster and by what factor?
*Solution:*
1. Rate₁ ∝ 1/25 = **0.04 s⁻¹**; Rate₂ ∝ 1/50 = **0.02 s⁻¹**.
2. Run 1 is **twice as fast** as Run 2.

**Worked Example 2 — Cotton Wool Plug Purpose**
*Problem:* In the marble-chip mass-loss experiment, why is the flask plugged with cotton wool instead of a rubber stopper?
*Solution:*
1. A **rubber stopper** would trap CO₂ (mass wouldn’t drop and pressure could burst the flask!).
2. **Cotton wool** lets CO₂ escape freely while stopping liquid acid droplets from spraying out and creating a fake mass loss.`,
    traps: [
      'In **Na₂S₂O₃ + HCl**, the solid making the cross vanish is **sulphur (S)** — **NOT NaCl**!',
      'Always plot **1/t** (NOT t) against concentration or temperature to show **rate** increasing upwards.',
      'Use a **gas syringe** (not water displacement) to measure **CO₂** accurately because CO₂ dissolves noticeably in water.',
    ],
  },
};
