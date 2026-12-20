import type { AuthoredLesson } from './types.ts';

export const FLAGSHIP_CHEMISTRY_1: Record<string, AuthoredLesson> = {
  'les-chem-1': {
    title: 'The Mole Concept, Stoichiometry, Kinetic Theory & Gas Laws',
    outline: 'Mole triangle, reacting masses, gas laws, diffusion',
    body: `## 1. Chapter Opening & Learning Objectives

Inside a pharmaceutical plant in Ikeja or a limestone cement kiln in Ewekoro, chemical engineers never measure atoms individually—a single drop of water contains more molecules than there are grains of sand on every West African beach! Yet if a tablet batch has **even 5% excess active reagent** or a synthesis reactor misses the exact oxygen-to-ammonia volume ratio, the batch fails safety inspection or leaves hazardous unreacted waste. How do chemists count trillions of invisible atoms by simply weighing grams on a balance or reading a gas syringe at room temperature? The bridge between invisible atomic counts and everyday laboratory masses or volumes is **the mole**, paired with the **kinetic molecular theory** and **universal gas laws**.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) compute relative atomic mass from isotopic abundances and interconvert mass, moles, particles, gas volumes, and molar concentration; (b) deduce empirical and molecular formulae from combustion or percentage composition data; (c) identify limiting reagents, theoretical yield, and percentage purity from balanced equations; (d) explain kinetic theory phase changes and derive the Combined and Ideal Gas Equations (*PV = nRT*); and (e) solve Boyle’s, Charles’s, Dalton’s Partial Pressure, Gay-Lussac’s, and Graham’s Diffusion problems without unit traps.

## 2. Core Exposition: Quantitative Chemistry from First Principles

### 2.1 Atomic Mass, Isotopy & the Avogadro Mole Bridge

**Key Definition — Relative Atomic Mass (*Aᵣ*):** The weighted average mass of one atom of a naturally occurring element compared with **1/12th the mass of one atom of carbon-12**. Because natural elements are mixtures of **isotopes** (atoms of the same atomic number *Z* with different neutron counts *N* and mass numbers *A*), *Aᵣ* need not be a whole number (e.g., chlorine: 75% ³⁵Cl and 25% ³⁷Cl gives *Aᵣ = 0.75(35) + 0.25(37) = **35.5***).

**Key Definition — The Mole (mol):** The amount of substance containing **Avogadro’s constant *N_A = 6.02 × 10²³*** elementary particles (atoms, molecules, ions, or electrons)—equal to the exact number of atoms in **12.00 g of carbon-12**. Thus, the **molar mass *M*** of any substance in **g/mol** equals its *Aᵣ* or *Mᵣ* numerically!

All quantitative chemistry revolves around **four interlinked mole equations**:
1. **From Mass (*m*):** **n = m (g) / M (g mol⁻¹)**
2. **From Particle Count (*N*):** **n = N / (6.02 × 10²³)**
3. **From Gas Volume at STP** (0 °C = **273 K**, **1 atm = 760 mmHg = 101.3 kPa**): **n = V (dm³) / 22.4**  *(or V (cm³) / 22,400 — remember **1 dm³ = 1,000 cm³ = 1 litre**!)*
4. **From Solution Molarity (*C* in mol/dm³):** **n = C × V (dm³) = (C × V_cm³) / 1,000**

### 2.2 Chemical Formulae, Limiting Reagents & Purity

1. **Empirical vs Molecular Formula:**
   • **Empirical Formula** gives the **simplest whole-number atomic ratio** (e.g., *CH₂O*). Divide each element’s % or mass by its *Aᵣ*, divide every quotient by the **smallest** mole figure, and scale if decimals appear (*×2 for .5, ×3 for .33/.67, ×4 for .25/.75*).
   • **Molecular Formula** gives the **actual atom count per molecule**: **Molecular Formula = (Empirical Formula) × n**, where **n = Molecular Mass Mᵣ / Empirical Formula Mass**.
   • Recall **Vapour Density (V.D.):** Because *Mᵣ = 2 × V.D.*, multiply given vapour density by **2** immediately to recover *Mᵣ*!
2. **Limiting Reagent, Percentage Yield & Purity:**
   Never compute product mass from an **unbalanced equation**! Convert given reactant masses or volumes into moles, divide each by its stoichiometric coefficient in the balanced equation, and identify the **smallest ratio**—that reactant is the **limiting reagent**, which runs out first and caps maximum theoretical product!
   • **% Yield = (Actual experimental yield ÷ Theoretical calculated yield) × 100%**
   • **% Purity = (Mass of pure substance reacted ÷ Total mass of impure sample) × 100%**

### 2.3 Kinetic Molecular Theory & Gas Laws

**Key Definition — Kinetic Theory Assumptions for an Ideal Gas:** (1) Gas molecules are in continuous, rapid, random straight-line motion; (2) Actual volume of gas molecules is negligible compared with container volume; (3) Intermolecular attractions/repulsions are negligible; (4) All molecular collisions are perfectly elastic; (5) **Average kinetic energy of gas molecules is directly proportional to absolute Kelvin temperature (T)**—at the same temperature, light H₂ molecules and heavy O₂ molecules share identical average kinetic energy, meaning H₂ moves far faster!

Four experimental gas laws merge into one unified ideal gas equation:
1. **Boyle’s Law (Constant *T, n*):** Pressure varies **inversely** with volume (*P ∝ 1/V*):
   **P₁V₁ = P₂V₂**   *(Compression packs more molecular collisions per second onto walls.)*
2. **Charles’s Law (Constant *P, n*):** Volume varies **directly** with **absolute temperature in Kelvin** (*V ∝ T*):
   **V₁ / T₁ = V₂ / T₂**, where **T (K) = θ (°C) + 273**.
   *(UTME Golden Rule: **NEVER plug °C directly into Charles’s Law!** Doubling 27 °C to 54 °C is NOT doubling temperature: 300 K → 327 K!)*
3. **Pressure Law (Constant *V, n*):** **P₁ / T₁ = P₂ / T₂** (tyre pressures rise on hot afternoon Nigerian highways!).
4. **Combined & Ideal Gas Equations:**
   **P₁V₁ / T₁ = P₂V₂ / T₂**   and   **PV = nRT** (where *R = 8.314 J mol⁻¹ K⁻¹* with *P* in **Pa**, *V* in **m³**, or *0.0821 dm³·atm mol⁻¹ K⁻¹*).
5. **Dalton’s Law of Partial Pressures:** Total pressure of non-reacting gases equals the sum of individual partial pressures: **P_total = P₁ + P₂ + … = (x₁ + x₂ + …) P_total**, where mole fraction *xᵢ = nᵢ / n_total*. When collecting gas **over water**, subtract **saturated vapour pressure (SVP)** of water at that temperature: **P_dry gas = P_total − SVP_water**!
6. **Gay-Lussac’s Law & Avogadro’s Law:** At constant *T, P*, reacting gas volumes stand in **simple whole-number ratios** equal to balanced equation mole ratios; equal gas volumes contain equal molecule counts.
7. **Graham’s Law of Diffusion:** At constant *T, P*, rate of diffusion *R* is **inversely proportional to the square root of vapour density (d) or molar mass (M)**:
   **R₁ / R₂ = t₂ / t₁ = √(M₂ / M₁) = √(d₂ / d₁)**
   *(Notice time **t** is inverse to rate **R**: lighter gas diffuses FASTER and takes LESS time!)*

**Nigerian Context — Industrial Gas Economics & Domestic Safety:** Liquefied Natural Gas (NLNG, Bonny Island) compresses methane over 600× into liquid form by lowering temperature and raising pressure so tankers transport vast molar quantities safely. Similarly, domestic LPG cooking cylinders warm inside kitchens; leaving a cylinder near direct fire sharply raises internal gas pressure (*P ∝ T*), risking valve rupture.

## 3. Illustrated Worked Examples

**Worked Example 1 — Isotopic Abundance & Stoichiometric Purity**
*Problem:* Natural copper consists of **⁶³Cu** and **⁶⁵Cu**. If copper’s relative atomic mass is **63.5**, find the percentage abundance of **⁶³Cu**. Then calculate what mass of **80% pure calcium carbonate (CaCO₃)** reacts completely with excess HCl to liberate **4.48 dm³** of CO₂ at STP. (*Ca=40, C=12, O=16, molar volume = 22.4 dm³.*)
**Step-by-Step Solution:**
1. **Part A (Isotope %):** Let % of ⁶³Cu = *x*, so % of ⁶⁵Cu = *100 − x*:
   *[63x + 65(100 − x)] / 100 = 63.5 ⇒ 6500 − 2x = 6350 ⇒ 2x = 150 ⇒ **x = 75% (⁶³Cu)**.*
2. **Part B (Purity):** Write balanced equation: **CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)**.
   – Moles of CO₂ at STP = *4.48 / 22.4 = **0.20 mol***.
   – 1 : 1 mole ratio ⇒ moles pure CaCO₃ required = **0.20 mol**.
   – Molar mass CaCO₃ = *40 + 12 + 48 = 100 g/mol* ⇒ pure mass = *0.20 × 100 = **20.0 g***.
   – Since sample is 80% pure: *0.80 × Sample Mass = 20.0 g ⇒ Sample Mass = 20.0 / 0.80 = **25.0 g***.
**Final Answer:** **75% ⁶³Cu; 25.0 g impure CaCO₃**

**Worked Example 2 — Charles’s & Combined Gas Law with Water Vapour Trap**
*Problem:* **380 cm³** of oxygen is collected over water at **27 °C** and **780 mmHg**. If the saturated vapour pressure of water at 27 °C is **20 mmHg**, calculate the **dry volume of oxygen at STP** (**0 °C, 760 mmHg**).
**Step-by-Step Solution:**
1. Subtract water vapour pressure **first** (Dalton’s Law!):
   *P₁ (dry O₂) = 780 − 20 = **760 mmHg***.
2. Convert temperatures strictly to **Kelvin**:
   *T₁ = 27 + 273 = **300 K***; *T₂ = 0 + 273 = **273 K***.
3. Apply Combined Gas Law *(P₁V₁)/T₁ = (P₂V₂)/T₂*:
   *(760 × 380) / 300 = (760 × V₂) / 273*
   Cancel **760** on both sides cleanly:
   *V₂ = 380 × (273 / 300) = 380 × 0.91 = **345.8 cm³***.
**Final Answer:** **345.8 cm³**

**Worked Example 3 — Empirical & Molecular Formula from Hydrocarbon Combustion**
*Problem:* Complete combustion of **0.28 g** of a gaseous hydrocarbon **Q** produced **0.88 g of CO₂** and **0.36 g of H₂O**. Its vapour density is **28**. Determine its molecular formula. (*C=12, H=1, O=16.*)
**Step-by-Step Solution:**
1. Mass of **C** in CO₂ = *(12 / 44) × 0.88 = **0.24 g*** (moles C = *0.24 / 12 = **0.02 mol***).
2. Mass of **H** in H₂O = *(2 / 18) × 0.36 = **0.04 g*** (moles H = *0.04 / 1 = **0.04 mol***).
   *(Check: 0.24 + 0.04 = 0.28 g — confirms zero oxygen inside hydrocarbon Q!)*
3. Divide by smallest mole (0.02): *C : H = 1 : 2* ⇒ **Empirical Formula = CH₂** (mass = 14).
4. Molecular mass *Mᵣ = 2 × V.D. = 2 × 28 = **56***.
5. Multiplier *n = 56 / 14 = 4* ⇒ **Molecular Formula = (CH₂)₄ = C₄H₈** (butene).
**Final Answer:** **C₄H₈**

**Worked Example 4 — Graham’s Law of Diffusion (Time vs Molar Mass)**
*Problem:* **100 cm³** of hydrogen gas (**H₂ = 2**) diffuses through a porous plug in **20 seconds**. How long will **100 cm³** of oxygen (**O₂ = 32**) take to diffuse under identical temperature and pressure?
**Step-by-Step Solution:**
1. Recall that equal volumes diffusing mean time ratio **t(O₂) / t(H₂) = √[M(O₂) / M(H₂)]**.
2. Substitute: *t(O₂) / 20 = √(32 / 2) = √16 = **4***.
3. Therefore *t(O₂) = 20 × 4 = **80 seconds***. *(Check intuition: O₂ is 16× heavier than H₂, so it diffuses 4× slower and takes 4× longer!)*
**Final Answer:** **80 seconds**

## 4. Chapter Summary

• **Mole Bridges:** *n = m/M = N/(6.02×10²³) = V_STP/22.4 dm³ = C·V(dm³)*.
• **Formula Rules:** Empirical = simplest mole ratio; *Mᵣ = 2 × V.D.*; always check limiting reagent on a **balanced equation**.
• **Gas Equations:** *P₁V₁/T₁ = P₂V₂/T₂*, *PV = nRT*, always **K = °C + 273**, and **P_dry = P_total − SVP** when collected over water.
• **Diffusion:** *R₁/R₂ = t₂/t₁ = √(M₂/M₁)* (for equal volumes).

## 5. Graded Exercises

### Section A: Structured Theory Problems (WAEC / NECO Standard)
1. State **Graham’s Law of Diffusion** and list three kinetic assumptions explaining why real gases deviate from ideal behaviour at very high pressure and very low temperature.
2. **2.3 g** of sodium metal reacts with **500 cm³** of water at STP (**2Na + 2H₂O → 2NaOH + H₂**). Calculate (a) volume of dry H₂ evolved at STP and (b) molar concentration of the resulting NaOH solution. (*Na=23, molar volume = 22.4 dm³.*)
3. A **500 cm³** cylinder holds hydrogen at **2.0 atm** connected by a tap to an evacuated **1,500 cm³** vessel. Calculate the final equilibrium pressure at constant temperature after opening the tap.

### Section B: JAMB UTME CBT Practice Questions
1. How many **oxygen atoms** (not molecules!) are contained in **11.2 dm³** of oxygen gas (**O₂**) at STP? (*N_A = 6.02 × 10²³*)
   (A) 3.01 × 10²³ (B) 6.02 × 10²³ (C) 1.204 × 10²⁴ (D) 1.505 × 10²³
2. A fixed mass of gas occupies **400 cm³** at **27 °C**. At constant pressure, what volume does it occupy at **327 °C**?
   (A) 200 cm³ (B) 484 cm³ (C) 800 cm³ (D) 1,200 cm³
3. What mass of **NaOH** (*Na=23, O=16, H=1*) is required to prepare **250 cm³** of **0.20 mol/dm³** solution?
   (A) 2.0 g (B) 4.0 g (C) 8.0 g (D) 20.0 g
4. Which gas diffuses **slowest** through a narrow aperture at room temperature? (*H=1, C=12, N=14, O=16, S=32.*)
   (A) CH₄ (B) NH₃ (C) CO₂ (D) SO₂
5. **50 cm³** of hydrogen burns completely with **40 cm³** of oxygen to form steam (*2H₂ + O₂ → 2H₂O*), then cooled to room temperature (liquid water occupies negligible volume). What gas remains?
   (A) 15 cm³ O₂ (B) 25 cm³ O₂ (C) 10 cm³ H₂ (D) 50 cm³ O₂

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. At constant *T* and *P*, rate of diffusion of a gas is inversely proportional to the square root of its vapour density/molar mass. Real gases deviate at **high P / low T** because (i) actual molecular volume becomes non-negligible compared to container size and (ii) intermolecular attractive forces pull molecules inward, reducing wall impact pressure.
2. Moles Na = *2.3 / 23 = 0.10 mol*. (a) *2 mol Na → 1 mol H₂*, so moles H₂ = *0.05 mol* ⇒ *V_STP = 0.05 × 22.4 = **1.12 dm³ (1,120 cm³)***. (b) *2 mol Na → 2 mol NaOH*, so moles NaOH = *0.10 mol* in *0.50 dm³* ⇒ *C = 0.10 / 0.50 = **0.20 mol/dm³***.
3. Boyle’s Law (*P₁V₁ = P₂V₂*): *V₂ = 500 + 1500 = 2,000 cm³*. Thus *2.0 × 500 = P₂ × 2000 ⇒ **P₂ = 0.50 atm***.

**Section B Answers:**
1. **(B) 6.02 × 10²³** — *11.2 / 22.4 = 0.5 mol O₂ molecules* = *0.5 × 2 = **1.0 mol of O atoms*** = *6.02 × 10²³ atoms*! *(Watch the "atoms vs molecules" trap!)*
2. **(C) 800 cm³** — Convert to Kelvin: *300 K → 600 K* (doubles!) ⇒ *V₂ = 400 × (600/300) = **800 cm³***.
3. **(A) 2.0 g** — *n = C × V = 0.20 × 0.250 = 0.05 mol*. *M(NaOH) = 40 g/mol* ⇒ *mass = 0.05 × 40 = **2.0 g***.
4. **(D) SO₂** — Heaviest molar mass diffuses slowest: *M(CH₄)=16, M(NH₃)=17, M(CO₂)=44, M(SO₂)=**64***.
5. **(A) 15 cm³ O₂** — *50 cm³ H₂* reacts strictly with *25 cm³ O₂*; liquid steam condenses leaving zero gas volume, so *40 − 25 = **15 cm³ excess O₂*** remains!`,
    traps: [
      'Always convert °C to **Kelvin (+ 273)** before every Charles’s, Pressure, or Combined Gas calculation.',
      'Gas collected over water requires **subtracting water SVP** (*P_dry = P_total − SVP*) before applying gas laws.',
      'Read carefully whether a mole question asks for **molecules** or **atoms** (*0.5 mol O₂ = 1.0 mol O atoms*).',
    ],
  },

  'les-chem-2': {
    title: 'Acids, Bases, Salts, pH Scale, Salt Hydrolysis & Volumetric Titration',
    outline: 'Arrhenius/Bronsted, pH/pOH, salts, indicators, titrations',
    body: `## 1. Chapter Opening & Learning Objectives

Before harvesting cocoa or oil palm in Ogun State, agricultural extension officers dip a probe into soil solution to check whether soil **pH** has dropped below **5.0**—acidic soils lock away vital phosphorus and stunt crop roots until farmers neutralise excess acidity with crushed limestone (*CaCO₃*). Inside your stomach, **hydrochloric acid (~pH 1.5)** activates pepsin to digest meat while excessive acid triggers heartburn relieved by mild weak bases like *Mg(OH)₂* (milk of magnesia), never harsh caustic soda (*NaOH*). Mastering **acids, bases, salts, pH calculations, and acid–base titrations** unlocks one of Ababio’s most heavily tested quantitative and practical sections in WAEC and UTME Chemistry.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) compare Arrhenius, Brønsted–Lowry, and Lewis acid–base definitions and distinguish strength from concentration and basicity; (b) calculate **pH, pOH, [H⁺], and [OH⁻]** across strong monoprotic and diprotic solutions; (c) classify normal, acid, basic, double, and complex salts and predict aqueous **salt hydrolysis pH**; (d) choose appropriate titration indicators (**methyl orange** vs **phenolphthalein**) and solve dilution and volumetric titration stoichiometry; and (e) contrast efflorescent, deliquescent, and hygroscopic behaviour.

## 2. Core Exposition: Acid-Base Theory, pH & Volumetric Analysis

### 2.1 Defining Acids & Bases + Strength vs Concentration vs Basicity

1. **Three Acid–Base Theories (Progressive Generalisation):**
   • **Arrhenius:** Acid produces **H⁺ (H₃O⁺)** ions as the **only positive ion** in water; Base produces **OH⁻** ions in water. (Limited to aqueous solutions!)
   • **Brønsted–Lowry:** Acid is a **proton (H⁺) donor**; Base is a **proton (H⁺) acceptor**. Works in non-aqueous solvents and gases (*HCl(g) + NH₃(g) → NH₄⁺Cl⁻*) and produces **conjugate acid–base pairs** differing by one H⁺ (e.g., *CH₃COOH / CH₃COO⁻*, *NH₄⁺ / NH₃*).
   • **Lewis:** Acid is an **electron-pair acceptor** (e.g., *BF₃, AlCl₃, H⁺*); Base is an **electron-pair donor** (e.g., *NH₃, H₂O, OH⁻*).
2. **Do NOT Confuse Strength, Concentration & Basicity!**
   • **Strength (Ionisation Degree):** A **strong acid** (*HCl, HNO₃, H₂SO₄*) ionises **completely (100%)** in water; a **weak acid** (*CH₃COOH, H₂CO₃, citric acid*) ionises only **partially (< 5%)** in equilibrium. Strong alkalis (*NaOH, KOH, Ca(OH)₂*) dissociate completely; **NH₃(aq)** is a **weak alkali**.
   • **Concentration (Molarity):** Amount of solute per dm³ (*dilute 0.01 M HCl* is still a **strong** acid!).
   • **Basicity of an Acid:** Number of **replaceable hydrogen ions** per molecule of acid:
     – *Monobasic (1):* **HCl, HNO₃, CH₃COOH** *(Wait—ethanoic acid **CH₃COOH** has 4 H atoms total, yet basicity is **1** because only the −COOH proton is ionisable!)*
     – *Dibasic (2):* **H₂SO₄, H₂CO₃, (COOH)₂ (ethanedioic/oxalic acid)**.
     – *Tribasic (3):* **H₃PO₄**.
3. **Oxide Classification:**
   • **Acidic oxides** (non-metal oxides: *CO₂, SO₂, SO₃, NO₂*) react with alkalis to yield salt + water (*CO₂ + 2NaOH → Na₂CO₃ + H₂O*).
   • **Basic oxides** (*Na₂O, K₂O, CaO, CuO, Fe₂O₃*) react with acids to yield salt + water.
   • **Amphoteric oxides** (**ZnO, Al₂O₃, PbO, SnO** — *Remember "ZAP" + Sn!*) react with **BOTH acids AND strong alkalis**!
   • **Neutral oxides** (**CO, NO, N₂O**) react with neither acids nor bases.

### 2.2 The pH Scale, Ionic Product of Water (*K_w*) & Logarithmic Calculations

**Key Definition — pH & pOH:** At **25 °C (298 K)**, pure water self-ionises slightly (*H₂O ⇌ H⁺ + OH⁻*) with ionic product **K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶**. Taking negative base-10 logarithms defines:
**pH = −log₁₀[H⁺]**   |   **pOH = −log₁₀[OH⁻]**   |   **pH + pOH = 14**

• **Pure neutral water (25 °C):** *[H⁺] = [OH⁻] = 10⁻⁷ M* ⇒ **pH = 7**.
• **Acidic:** *[H⁺] > 10⁻⁷ M* ⇒ **pH < 7** (lower pH = stronger acidity; each 1-unit drop in pH multiplies *[H⁺]* by **10×**!).
• **Alkaline / Basic:** *[H⁺] < 10⁻⁷ M* ⇒ **pH > 7**.
• **Diprotic & Dibasic Trap:** For **0.005 M H₂SO₄** (dibasic!), each mole gives **2 moles of H⁺**, so *[H⁺] = 2 × 0.005 = **0.01 M = 10⁻² M*** ⇒ **pH = 2**! Similarly, for **0.05 M Ba(OH)₂**, *[OH⁻] = 2 × 0.05 = 0.1 M = 10⁻¹ M* ⇒ **pOH = 1** ⇒ **pH = 14 − 1 = 13**!

### 2.3 Classification of Salts, Preparation Methods & Hydrolysis

1. **Five Salt Classes:**
   • **Normal Salt:** All replaceable H⁺ replaced by metal/NH₄⁺ (**NaCl, Na₂SO₄, KNO₃**).
   • **Acid Salt:** Only part of ionisable H⁺ replaced (**NaHSO₄, NaHCO₃, KH₂PO₄** — requires a dibasic/tribasic acid!).
   • **Basic Salt:** Incomplete neutralisation leaving OH⁻ or O²⁻ inside crystal (**Zn(OH)Cl, Pb(OH)NO₃**).
   • **Double Salt:** Two simple salts crystallised together dissociating into all original ions in water (**KAl(SO₄)₂·12H₂O alum**, **(NH₄)₂Fe(SO₄)₂·6H₂O Mohr’s salt**).
   • **Complex Salt:** Contains a coordinate complex ion (**K₄[Fe(CN)₆]**, **[Cu(NH₃)₄]SO₄**).
2. **Salt Preparation Rules (Solubility Matters!):**
   • **Insoluble salts** (**BaSO₄, PbSO₄, AgCl, PbCl₂, CaCO₃**) → **Double Decomposition (Ionic Precipitation)**, e.g. *BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ + 2NaCl(aq)*.
   • **Soluble Na⁺, K⁺, NH₄⁺ salts** → **Titration** (acid + alkali) followed by evaporation/crystallisation.
   • **Soluble Zn²⁺, Mg²⁺, Fe²⁺, Cu²⁺ salts** → **Excess metal, oxide, or carbonate + warm dilute acid** (*Note: Cu will NOT react with dil. H₂SO₄ or HCl—use **CuO** or **CuCO₃**!*), filter excess solid, then crystallise!
   • **Anhydrous chlorides (FeCl₃, AlCl₃)** → **Direct synthesis** passing dry Cl₂ over heated metal (cannot crystallise from aqueous solution without hydrolysing!).
3. **Salt Hydrolysis ("Strong Parent Wins" Rule!):**
   • **Strong Acid + Strong Base** (*NaCl, KNO₃, Na₂SO₄*) → Zero hydrolysis → **Neutral (pH = 7)**.
   • **Strong Acid + Weak Base** (*NH₄Cl, AlCl₃, FeCl₃, CuSO₄*) → Cation hydrolyses releasing excess **H⁺** → **Acidic (pH < 7, turns blue litmus red)**!
   • **Weak Acid + Strong Base** (*CH₃COONa, Na₂CO₃, NaHCO₃*) → Anion hydrolyses releasing excess **OH⁻** → **Alkaline (pH > 7, turns red litmus blue)**!
4. **Atmospheric Exposure Behaviour:**
   • **Efflorescence:** Hydrated salt loses water of crystallisation to dry air (*Na₂CO₃·10H₂O → Na₂CO₃·H₂O + 9H₂O*, white powder).
   • **Deliquescence:** Solid absorbs enough atmospheric moisture to **dissolve into liquid solution** (**NaOH pellets, KOH, CaCl₂, FeCl₃, MgCl₂**).
   • **Hygroscopy:** Absorbs moisture **without dissolving** (**conc. H₂SO₄, CaO quicklime, anhydrous CuSO₄, silica gel** — ideal drying agents!).

### 2.4 Volumetric Analysis (Titration) & Indicator Selection

In volumetric analysis, pipette an exact volume (*V_b* or *V_a*, usually **25.0 cm³**) into a conical flask and add titrant from a burette until the end-point colour change matches equivalence:
**(C_a · V_a) / (C_b · V_b) = n_a / n_b**
• **Strong Acid vs Strong Base** (*HCl + NaOH*): Sharp pH jump (3–11) → **Any indicator** (**methyl orange, phenolphthalein, litmus**).
• **Strong Acid vs Weak Base** (*HCl + NH₃ or Na₂CO₃*): Equivalence pH **< 7 (~4.5)** → **Methyl orange ONLY** (*yellow in alkali → orange/pink at end-point*).
• **Weak Acid vs Strong Base** (*CH₃COOH + NaOH*): Equivalence pH **> 7 (~8.8)** → **Phenolphthalein ONLY** (*pink/red in alkali → colourless at end-point*).
• **Weak Acid vs Weak Base**: No sharp pH jump → **No ordinary colour indicator works** (use a pH meter!).

**UTME Tip — Read "pH" vs "pOH" Carefully:** When given a base like **0.01 M NaOH**, finding **−log(0.01) = 2** gives **pOH**, NOT pH! Subtract from 14 (**pH = 14 − 2 = 12**) before clicking an answer!

## 3. Illustrated Worked Examples

**Worked Example 1 — pH of Strong Acid, Dilution & Strong Base**
*Problem:* Calculate the pH of **(a) 0.005 M H₂SO₄**, **(b) 0.01 M KOH**, and **(c)** the new pH when **100 cm³ of 0.1 M HCl** is diluted with distilled water to **1,000 cm³**.
**Step-by-Step Solution:**
1. **(a)** *H₂SO₄ → 2H⁺ + SO₄²⁻* (dibasic!). Thus *[H⁺] = 2 × 0.005 = 0.01 M = 10⁻² M* ⇒ **pH = −log(10⁻²) = 2.0**.
2. **(b)** *KOH → K⁺ + OH⁻* (strong alkali). *[OH⁻] = 0.01 M = 10⁻² M* ⇒ **pOH = 2.0** ⇒ **pH = 14 − 2 = 12.0**.
3. **(c)** Dilution law *C₁V₁ = C₂V₂*: *0.1 × 100 = C₂ × 1000 ⇒ C₂ = 0.01 M = 10⁻² M* ⇒ **pH = 2.0** *(10× dilution increases acid pH by +1 unit!)*.
**Final Answer:** **(a) 2.0; (b) 12.0; (c) 2.0**

**Worked Example 2 — Titration Stoichiometry & Water of Crystallisation**
*Problem:* **25.0 cm³** of a sodium trioxocarbonate(IV) solution made by dissolving **7.15 g of hydrated Na₂CO₃·xH₂O** in **250 cm³** of solution required **25.0 cm³ of 0.20 mol/dm³ HCl** using methyl orange indicator (**Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂**). Calculate **x**, the water of crystallisation! (*Na=23, C=12, O=16, H=1.*)
**Step-by-Step Solution:**
1. Use titration formula *(C_aV_a)/(C_bV_b) = n_a/n_b* where **n_a(HCl) = 2**, **n_b(Na₂CO₃) = 1**:
   *(0.20 × 25.0) / (C_b × 25.0) = 2 / 1 ⇒ C_b = 0.20 / 2 = **0.10 mol/dm³***.
2. Find mass concentration of **anhydrous Na₂CO₃** (*M = 46 + 12 + 48 = 106 g/mol*):
   *C_mass(anhydrous) = 0.10 × 106 = **10.6 g/dm³***.
3. Convert given hydrated mass (*7.15 g in 250 cm³ = 0.25 dm³*) to **g/dm³**:
   *C_mass(hydrated) = 7.15 / 0.25 = **28.6 g/dm³***.
4. Equate molar masses by ratio:
   *(106 + 18x) / 106 = 28.6 / 10.6 = 2.698* (or directly: *moles in 1 dm³ = 0.10 mol*, so molar mass of hydrated crystal = *28.6 / 0.10 = **286 g/mol***!).
   *106 + 18x = 286 ⇒ 18x = 180 ⇒ **x = 10*** (washing soda: **Na₂CO₃·10H₂O**!).
**Final Answer:** **x = 10**

**Worked Example 3 — Predicting Salt Solution pH & Indicator Selection**
*Problem:* State whether aqueous solutions of **(a) AlCl₃**, **(b) K₂SO₄**, and **(c) CH₃COONa** are acidic, neutral, or alkaline, and select the right indicator for titrating **ethanoic acid against KOH**.
**Step-by-Step Solution:**
1. **(a) AlCl₃:** Strong acid (*HCl*) + weak base (*Al(OH)₃*) → **Acidic (pH < 7)**.
2. **(b) K₂SO₄:** Strong acid (*H₂SO₄*) + strong base (*KOH*) → **Neutral (pH = 7)**.
3. **(c) CH₃COONa:** Weak acid (*CH₃COOH*) + strong base (*NaOH*) → **Alkaline (pH > 7)**.
4. Titrating **weak acid (ethanoic) + strong base (KOH)** switches equivalence above pH 7 (~8.8) → use **Phenolphthalein**.
**Final Answer:** **(a) Acidic; (b) Neutral; (c) Alkaline; Phenolphthalein**

**Worked Example 4 — Back-Titration Purity Calculation**
*Problem:* A **1.20 g** impure marble chip (*CaCO₃*) is dropped into **50.0 cm³ of 1.00 mol/dm³ HCl** (excess!). The excess unreacted HCl required **30.0 cm³ of 1.00 mol/dm³ NaOH** for complete neutralisation. Calculate **% purity of CaCO₃** in the marble chip (*CaCO₃ = 100 g/mol*).
**Step-by-Step Solution:**
1. Total moles HCl added initially = *1.00 × (50 / 1000) = **0.050 mol***.
2. Excess HCl titrated by NaOH (1 : 1) = *1.00 × (30 / 1000) = **0.030 mol***.
3. Moles HCl actually consumed by pure CaCO₃ = *0.050 − 0.030 = **0.020 mol***.
4. From *CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂*, moles pure CaCO₃ = *½ × 0.020 = **0.010 mol***.
5. Pure mass = *0.010 × 100 = **1.00 g*** ⇒ **% Purity = (1.00 / 1.20) × 100% = 83.3%**.
**Final Answer:** **83.3%**

## 4. Chapter Summary

• **Definitions:** Brønsted acid = H⁺ donor, base = H⁺ acceptor; basicity of *CH₃COOH* is **1** (only −COOH ionises); amphoteric oxides = **ZnO, Al₂O₃, PbO, SnO**.
• **pH Relations (25 °C):** *pH = −log[H⁺]*, *pOH = −log[OH⁻]*, *pH + pOH = 14*; multiply molarity by **2** for diprotic acids (*H₂SO₄*) or dibasic alkalis (*Ca(OH)₂*).
• **Hydrolysis:** Strong parent determines solution pH (*NH₄Cl* < 7; *NaCl* = 7; *CH₃COONa* > 7).
• **Indicators:** *HCl + Na₂CO₃/NH₃* → **methyl orange**; *CH₃COOH + NaOH* → **phenolphthalein**.

## 5. Graded Exercises

### Section A: Structured Theory Problems (WAEC / NECO Standard)
1. Define **basicity of an acid** and explain why **ethanoic acid (CH₃COOH)** is monobasic despite containing four hydrogen atoms, whereas **H₂SO₄** is dibasic.
2. Explain why an aqueous solution of **copper(II) tetraoxosulphate(VI) (CuSO₄)** turns blue litmus paper red, whereas aqueous **sodium trioxocarbonate(IV) (Na₂CO₃)** turns red litmus paper blue.
3. Briefly state the safest laboratory method to prepare dry pure crystals of **(a) barium tetraoxosulphate(VI)** and **(b) zinc(II) tetraoxosulphate(VI)**, writing a balanced chemical equation for each.

### Section B: JAMB UTME CBT Practice Questions
1. What is the **pH** of a **0.001 mol/dm³** aqueous solution of **NaOH** at 25 °C?
   (A) 3 (B) 10 (C) 11 (D) 13
2. Which indicator is most suitable when titrating **hydrochloric acid** against **aqueous ammonia**?
   (A) Phenolphthalein only (B) Methyl orange (C) Bromothymol red (D) No indicator works
3. Which oxide dissolves in **both** dilute nitric acid and concentrated sodium hydroxide?
   (A) CuO (B) MgO (C) ZnO (D) CO
4. **20.0 cm³** of **0.10 M Na₂CO₃** neutralises **25.0 cm³** of **HNO₃** (*Na₂CO₃ + 2HNO₃ → 2NaNO₃ + H₂O + CO₂*). Find the molarity of HNO₃.
   (A) 0.08 M (B) 0.16 M (C) 0.04 M (D) 0.32 M
5. Which salt is an **acid salt**?
   (A) NaCl (B) Zn(OH)Cl (C) NaHSO₄ (D) CH₃COONa

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. Basicity is the number of replaceable hydrogen ions (*H⁺*) per acid molecule in aqueous reaction. In *CH₃COOH*, three hydrogens are bonded covalently to carbon (*−CH₃*) and never ionise; only the single *-OH* hydrogen detaches as *H⁺*. In *H₂SO₄*, both *-OH* protons ionise completely.
2. *CuSO₄* derives from a strong acid (*H₂SO₄*) and weak base (*Cu(OH)₂*); hydrated *Cu²⁺* ions hydrolyse water producing excess *H⁺* (acidic, turns blue litmus red). *Na₂CO₃* derives from a weak acid (*H₂CO₃*) and strong base (*NaOH*); *CO₃²⁻* accepts *H⁺* from water leaving excess *OH⁻* (alkaline, turns red litmus blue).
3. (a) **Double decomposition (precipitation):** Mix aqueous *BaCl₂* and *Na₂SO₄*, filter insoluble *BaSO₄*, wash, dry: *BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq)*. (b) **Excess base/metal + warm dilute acid:** Add excess *ZnO* (or *Zn*) to warm dil. *H₂SO₄*, filter excess solid, concentrate filtrate, cool to crystallise: *ZnO(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂O(l)*.

**Section B Answers:**
1. **(C) 11** — *[OH⁻] = 10⁻³ M ⇒ pOH = 3 ⇒ pH = 14 − 3 = **11***.
2. **(B) Methyl orange** — Strong acid (*HCl*) + weak base (*NH₃*) has equivalence point in the acidic region (~pH 4–5), matching methyl orange’s transition range (3.1–4.4).
3. **(C) ZnO** — Zinc oxide (*ZnO*) is amphoteric (like *Al₂O₃* and *PbO*).
4. **(B) 0.16 M** — *(C_a × 25) / (0.10 × 20) = 2 / 1 ⇒ 25 C_a = 4.0 ⇒ C_a = 4.0 / 25 = **0.16 M***.
5. **(C) NaHSO₄** — Contains one replaceable acidic hydrogen remaining from dibasic *H₂SO₄*; *Zn(OH)Cl* is a basic salt.`,
    traps: [
      'Always convert **pOH** to **pH = 14 − pOH** for alkalis (*NaOH, KOH, Ca(OH)₂*), and double molarity for **H₂SO₄ / Ca(OH)₂**.',
      '**Ethanoic acid (CH₃COOH)** has basicity **1**, NOT 4!',
      'Memorise **amphoteric oxides**: **ZnO, Al₂O₃, PbO, SnO** — react with BOTH acids and alkalis.',
    ],
  },
};
