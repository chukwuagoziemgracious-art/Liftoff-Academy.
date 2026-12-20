import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_6A: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-94': {
    title: 'Simple Alternating Current (A.C.) Circuits',
    outline: 'RMS values, X_L, X_C, RLC impedance Z, resonance, power factor',
    body: `**1. Alternating Current (A.C.) & Root-Mean-Square (RMS) Values**
Unlike direct current (D.C.) from a battery that flows steadily in one direction, **alternating current (A.C.)** from Nigerian mains (**50 Hz**) reverses direction periodically in a smooth sine wave:
**I = I₀ sin(2πft) = I₀ sin(ωt)**   and   **V = V₀ sin(2πft) = V₀ sin(ωt)**
where **I₀, V₀** are the **peak (maximum) values**.
Because the simple average of a full sine wave is zero, we measure effective size using the **Root-Mean-Square (RMS) value** — defined as the steady D.C. value that produces the **exact same heating effect** in the same resistor:
**I_rms = I₀ ÷ √2 ≈ 0.707 I₀**   |   **V_rms = V₀ ÷ √2 ≈ 0.707 V₀**.
*(All ordinary A.C. ammeters and voltmeters read **RMS values**! Nigeria’s **240 V** mains supply is RMS, meaning its peak voltage swings up to **V₀ = 240√2 ≈ 339 V**!)*

**2. Reactance, Phase Relationship & Impedance (Series RLC Circuit)**
• **Pure Resistor (R):** Current and voltage are **in phase (0°)**.
• **Inductor (L) — Inductive Reactance (X_L):** Opposition to A.C. caused by self-induction:
  **X_L = 2πfL = ωL** *(ohms, Ω — rises with frequency!)*. **Voltage LEADS current by 90°** (current lags V!).
• **Capacitor (C) — Capacitive Reactance (X_C):** Opposition to A.C.:
  **X_C = 1 ÷ (2πfC) = 1 ÷ (ωC)** *(ohms, Ω — falls as frequency rises! Blocks D.C. completely since f = 0!)*. **Current LEADS voltage by 90°**.
  *(Mnemonic **CIVIL**: in **C**, **I** leads **V**; in **I**nductor [L], **V** leads **I**!)*
• **Total Impedance (Z) of Series RLC:** Combines R, X_L, and X_C using a right-angled phasor diagram:
  **Z = √[R² + (X_L − X_C)²]** *(ohms, Ω)*.
  Current obeys A.C. Ohm’s law: **I_rms = V_rms ÷ Z**.
• **Phase Angle (φ):** **tan φ = (X_L − X_C) ÷ R**.
• **Real Average Power & Power Factor:**
  **P = V_rms × I_rms × cos φ = I_rms² × R**
  where **cos φ = R ÷ Z** is the **power factor**. *(Crucial: pure inductors and pure capacitors consume **ZERO average real power** — they borrow and return energy every quarter-cycle!)*

**3. Electrical Resonance (Radio Tuning!)**
At one special frequency called the **resonant frequency (f₀)**, inductive reactance equals capacitive reactance (**X_L = X_C**):
• Impedance drops to its **MINIMUM possible value: Z_min = R** *(NOT zero!)*.
• Circuit current rises to its **MAXIMUM peak: I_max = V ÷ R**.
• Power factor **cos φ = 1** (**φ = 0°**, pure resistive behaviour!).
Setting **2πf₀L = 1/(2πf₀C)** gives:
**f₀ = 1 ÷ (2π √(L C))**. *(Tuning a radio dial changes capacitance C until f₀ matches your desired station!)*

**Worked Example 1 — Series RLC Impedance, Current & Power**
*Problem:* A series RLC circuit contains **R = 30 Ω**, **X_L = 70 Ω**, and **X_C = 30 Ω** connected across a **100 V (rms)** A.C. supply. Calculate (a) the total impedance **Z**, (b) the rms current **I**, (c) the power factor **cos φ**, and (d) the average power dissipated.
*Solution:*
1. **(a) Z = √[R² + (X_L − X_C)²]** = √[30² + (70 − 30)²] = √(900 + 1,600) = √2,500 = **50 Ω**.
2. **(b) I = V ÷ Z** = 100 ÷ 50 = **2.0 A**.
3. **(c) Power factor cos φ = R ÷ Z** = 30 ÷ 50 = **0.60**.
4. **(d) Average power P = V I cos φ** = 100 × 2.0 × 0.60 = **120 W**. *(Check: I²R = 4 × 30 = **120 W**!)*

**Worked Example 2 — Peak Voltage & Resonant Frequency**
*Problem:* (a) Find the peak voltage of a **220 V (rms)** supply. (b) Calculate the resonant frequency of a coil (**L = 1/π² H**) and capacitor (**C = 25 μF**) in series.
*Solution:*
1. **(a) V₀ = V_rms × √2** = 220 × 1.414 ≈ **311 V**.
2. **(b) f₀ = 1 ÷ [2π√(LC)]** = 1 ÷ [2π√(1/π² × 25 × 10⁻⁶)] = 1 ÷ [2π × (5 × 10⁻³ / π)] = 1 ÷ 0.01 = **100 Hz**!`,
    traps: [
      'A.C. meters always display **RMS values** — multiply by **√2** to get peak value (**I₀ = √2 × I_rms**)!',
      'At **resonance (X_L = X_C)**, impedance **Z equals R** (minimum, **NOT zero**!), and current is **MAXIMUM**!',
      'Memorise **CIVIL**: in a **C**apacitor, **I** leads **V**; in an **L** (inductor), **V** leads **I**!',
      'Pure **inductors** and **capacitors** dissipate **ZERO average real power** — only **resistance R** turns electrical energy into heat!',
    ],
  },

  'syl-ibass-physics-95': {
    title: 'Conduction of Electricity Through Liquids',
    outline: 'Ions vs electrons, strong/weak/non electrolytes, voltameter',
    body: `**1. How Liquids Conduct Electricity (Metallic vs Electrolytic Conduction)**
Not all liquids conduct electricity! Pure distilled water, kerosene, petrol, alcohol, and molten sugar are insulators. Liquids that conduct electricity when molten or dissolved in water are called **electrolytes** (acids, alkalis, and soluble salts).
Compare the two mechanisms carefully — a frequent JAMB question:
• **Metallic Conduction (e.g., Copper Wire):**
  – Charge carriers: **delocalised free electrons** moving from − to +.
  – Chemical change: **NONE** (only warms up!).
  – Effect of **heating**: **resistance INCREASES** because vibrating lattice atoms scatter electrons more strongly!
• **Electrolytic Conduction (e.g., CuSO₄(aq), Molten NaCl):**
  – Charge carriers: **mobile positive cations (+)** migrating to the **cathode (−)** AND **negative anions (−)** migrating to the **anode (+)**!
  – Chemical change: **YES — chemical decomposition occurs at the electrodes!**
  – Effect of **heating**: **resistance DECREASES** (conducts *better*!) because viscosity drops and ions move faster!

**2. Strong, Weak & Non-Electrolytes**
• **Strong Electrolytes:** Dissociate **completely (~100%)** into free ions in water; make bulbs glow brightly! Examples: **dilute H₂SO₄, HCl, HNO₃, NaOH, KOH, NaCl(aq), CuSO₄(aq)**.
• **Weak Electrolytes:** Dissociate **only partially** into ions; bulb glows dimly! Examples: **ethanoic acid (CH₃COOH)**, **carbonic acid (H₂CO₃)**, **aqueous ammonia (NH₄OH)**, **ordinary tap water**.
• **Non-Electrolytes:** Exist solely as **neutral covalent molecules** (zero ions!); bulb stays completely dark! Examples: **pure distilled water, sugar (sucrose) solution, ethanol, kerosene, benzene, urea, molten wax**.

**3. The Voltameter Apparatus**
An electrolytic cell containing the electrolyte, two conducting rods (**electrodes** — **anode (+)** connected to battery +, **cathode (−)** connected to battery −), and a **D.C. power supply** is called a **voltameter** (e.g., **copper voltameter** with Cu plates in CuSO₄(aq), **silver voltameter**, or **Hofmann water voltameter** collecting H₂ and O₂ gases!). *(Do NOT confuse **voltameter** [electrolytic cell] with **voltmeter** [measures voltage]!)*

**Worked Example 1 — Explaining Opposite Temperature Effects**
*Problem:* Heating a copper wire **increases** its resistance, whereas heating dilute sulphuric acid **decreases** its resistance. Explain both effects in terms of charge carriers.
*Solution:*
1. In **copper**, higher temperature causes fixed metal ions to vibrate more vigorously, **obstructing and scattering flowing free electrons** → resistance **rises**.
2. In **dilute H₂SO₄**, higher temperature lowers liquid viscosity and increases ion thermal speeds, letting **H⁺ and SO₄²⁻ ions migrate much faster** → resistance **falls**!

**Worked Example 2 — Predicting Bulb Brightness**
*Problem:* Three identical beakers hold equal volumes of **(a) NaCl solution, (b) ethanoic acid, and (c) sucrose solution**. Rank the brightness of a test lamp connected across each.
*Solution:*
1. **(a) NaCl (strong electrolyte)** — **brightest** (abundant free Na⁺ and Cl⁻ ions).
2. **(b) Ethanoic acid (weak electrolyte)** — **dim** (few ions).
3. **(c) Sucrose solution (non-electrolyte)** — **completely OFF** (zero ions!).`,
    traps: [
      '**Pure distilled water** is virtually a **non-electrolyte** — ordinary **tap water** conducts only because of dissolved mineral ions!',
      'Do **NOT** confuse a **voltameter** (electrolytic cell) with a **voltmeter** (voltage meter)!',
      'Heating **lowers** the resistance of an **electrolyte**, unlike metals where heating **raises** resistance.',
    ],
  },

  'syl-ibass-physics-96': {
    title: 'Concept of Electrolysis & Ionic Discharge',
    outline: 'Anode/cathode, ECS priority, concentration, active electrodes',
    body: `**1. Core Terms & Electrode Reactions in Electrolysis**
**Electrolysis** is the **chemical decomposition of a molten or aqueous electrolyte caused by passing a steady DIRECT CURRENT (D.C.)** through it. *(Why D.C. and never A.C.? A.C. swaps anode and cathode 100 times every second, causing zero net deposition or gas separation!)*
• **Anode (connected to battery +):** Attracts **negative anions (−)**. **OXIDATION** occurs here — anions **LOSE electrons** (**AN OX**!).
• **Cathode (connected to battery −):** Attracts **positive cations (+)**. **REDUCTION** occurs here — cations **GAIN electrons** (**RED CAT**!).

**2. Three Factors Controlling Preferential (Selective) Discharge**
In **aqueous solutions**, water supplies competing **H⁺** and **OH⁻** ions alongside the salt ions! Which ion actually discharges at an electrode depends on **three rules in order**:
1. **Position in the Electrochemical Series (ECS):**
   – *Cations (easier to discharge ↓):* K⁺ > Na⁺ > Ca²⁺ > Mg²⁺ > Al³⁺ > Zn²⁺ > Fe²⁺ > Pb²⁺ > **H⁺** > **Cu²⁺** > **Ag⁺** > **Au⁺**. *(Lower ion wins! In NaCl(aq), **H⁺** beats Na⁺ → **H₂ gas** forms!)*
   – *Anions (easier to discharge ↓):* SO₄²⁻ > NO₃⁻ > Cl⁻ > Br⁻ > I⁻ > **OH⁻**. *(In dilute NaCl or H₂SO₄, **OH⁻** wins → **O₂ gas** forms: **4OH⁻ → 2H₂O + O₂ + 4e⁻**!)*
2. **Concentration of Ions:** A **much higher concentration** of an ion overrides a small ECS gap! Classic example: in **concentrated NaCl(aq) (brine)**, **Cl⁻** outnumbers OH⁻ massively and discharges to give **chlorine gas (Cl₂)** at the anode instead of O₂!
3. **Nature of the Electrode (Inert vs Active):**
   – **Inert electrodes (carbon/graphite, platinum)** take no chemical part.
   – **Active electrodes** (e.g., **copper anode in CuSO₄(aq)**): instead of OH⁻ discharging, the **copper anode itself oxidises and dissolves** (**Cu → Cu²⁺ + 2e⁻**), replenishing Cu²⁺ in solution while pure copper plates onto the cathode (**Cu²⁺ + 2e⁻ → Cu**) — the **blue colour of CuSO₄ stays constant**! *(Used to **purify crude copper**!)*

**3. Classic Electrolysis Products Table**
• **Acidified Water (dil. H₂SO₄, Pt electrodes):** Cathode = **H₂ (2 volumes)**; Anode = **O₂ (1 volume)** — exact **2 : 1 ratio**!
• **CuSO₄(aq) with Carbon (Inert) Electrodes:** Cathode = **brown Cu metal**; Anode = **O₂ gas**; **blue colour fades**!
• **CuSO₄(aq) with Copper (Active) Electrodes:** Cathode = **gains mass (Cu)**; Anode = **loses equal mass (dissolves)**; **blue colour unchanged**!
• **Conc. NaCl (Brine):** Cathode = **H₂**; Anode = **Cl₂**; **NaOH left in solution**!

**Worked Example 1 — Electrolysis of Acidified Water**
*Problem:* A student electrolyses acidified water in a Hofmann voltameter using platinum electrodes. If **40 cm³ of hydrogen gas** collects at the cathode, what volume of gas collects at the anode, and why is dilute H₂SO₄ added?
*Solution:*
1. Water splits as **2H₂O → 2H₂ + O₂** → volume ratio **H₂ : O₂ = 2 : 1**.
2. Anode oxygen volume = **40 ÷ 2 = 20 cm³**.
3. Dilute H₂SO₄ is added strictly to **supply free ions** so water conducts electricity easily!

**Worked Example 2 — Copper vs Carbon Anode in CuSO₄(aq)**
*Problem:* Explain why the blue colour of aqueous CuSO₄ **fades** when electrolysed using **graphite electrodes**, yet stays **deep blue** when using **copper electrodes**.
*Solution:*
1. With **graphite (inert)**, Cu²⁺ ions deposit onto the cathode without replacement, depleting Cu²⁺ so blue fades!
2. With **copper (active)**, for every Cu²⁺ deposited at the cathode, one Cu atom dissolves from the anode as Cu²⁺ — keeping [Cu²⁺] constant!`,
    traps: [
      'Remember **AN OX, RED CAT**: **Anode = Oxidation** (loses e⁻); **Cathode = Reduction** (gains e⁻)!',
      'Always use **D.C.** (never A.C.) for electrolysis!',
      'In **acidified water**, **hydrogen (H₂)** at the cathode is **TWICE the volume** of **oxygen (O₂)** at the anode (**2 : 1**)!',
      'With a **copper anode** in **CuSO₄(aq)**, the anode **loses mass** and the **blue colour does NOT fade**.',
    ],
  },

  'syl-ibass-physics-97': {
    title: 'Faraday’s Laws of Electrolysis',
    outline: 'm = ZIt, electrochemical equivalent Z, series ratio m₁/m₂',
    body: `**1. Faraday’s First Law of Electrolysis**
*The mass (**m**) of a substance liberated or deposited at an electrode during electrolysis is **directly proportional to the total quantity of electric charge (Q)** passing through the electrolyte.*
Since **Q = I × t** (current in amperes × time in **seconds**):
**m ∝ Q   →   m = Z × Q = Z × I × t**
where **Z** is the **electrochemical equivalent (ECE)** of the substance — defined as the **mass of substance deposited by 1 coulomb (1 C) of electricity** (SI unit: **kg/C**, often quoted in **g/C**!).
*(Also remember the **Faraday Constant**: **1 Faraday (F) = 96,500 C/mol** — the charge carried by **1 mole of electrons**! So **m = (Q ÷ 96,500) × (Molar Mass ÷ ion charge n)**!)*

**2. Faraday’s Second Law of Electrolysis**
*When the **exact same quantity of electricity (Q)** is passed through **different electrolytes connected in series**, the masses of different elements deposited are **directly proportional to their chemical equivalents** (**Atomic/Molar Mass ÷ Valency**).*
**m₁ ÷ m₂ = (M₁ / n₁) ÷ (M₂ / n₂) = Z₁ ÷ Z₂**.
*(Example: passing **1 Faraday = 96,500 C** deposits **108 g of Ag⁺**, **31.75 g of Cu²⁺ (63.5 ÷ 2)**, and **9.0 g of Al³⁺ (27 ÷ 3)**!)*

**3. Calculating Thickness of an Electroplated Layer**
If mass **m** of metal (density **ρ**) coats a total surface area **A** uniformly, then Volume **V = m ÷ ρ = A × thickness (d)**:
**Thickness d = m ÷ (ρ × A) = (Z I t) ÷ (ρ × A)**.

**Worked Example 1 — Finding Electrochemical Equivalent (Z)**
*Problem:* A steady current of **3.0 A** passes through a copper voltameter for **20 minutes**, depositing **1.98 g** of pure copper on the cathode. Calculate (a) the total charge passed **Q** and (b) the electrochemical equivalent **Z** of copper in **g/C** and **kg/C**.
*Solution:*
1. Convert time to seconds: **t = 20 × 60 = 1,200 s**.
2. **(a) Q = I × t** = 3.0 × 1,200 = **3,600 C**.
3. **(b) Z = m ÷ Q** = 1.98 ÷ 3,600 = **5.5 × 10⁻⁴ g/C = 5.5 × 10⁻⁷ kg/C**.

**Worked Example 2 — Two Voltameters Connected in Series (2nd Law)**
*Problem:* A **silver voltameter (Ag⁺, M = 108)** and a **copper voltameter (Cu²⁺, M = 64)** are connected **in series**. If **1.08 g** of silver is deposited, calculate the mass of copper deposited during the same time.
*Solution:*
1. Equivalent masses: **Ag = 108 ÷ 1 = 108 g**; **Cu = 64 ÷ 2 = 32 g**.
2. By Faraday’s 2nd law: **m_Cu / m_Ag = 32 / 108** → m_Cu = 1.08 × (32 ÷ 108) = **0.32 g**!`,
    traps: [
      'Always convert **time to SECONDS** (**min × 60**, **hours × 3,600**) before computing **Q = It**!',
      'To deposit **1 mole of Mⁿ⁺ ions**, you need **n Faradays (n × 96,500 C)** — e.g., **Al³⁺ needs 3F**, **Cu²⁺ needs 2F**, **Ag⁺ needs 1F**!',
      'Check unit of **Z**: carefully distinguish **g/C** from **kg/C** (factor of **1,000**)!',
    ],
  },
};
