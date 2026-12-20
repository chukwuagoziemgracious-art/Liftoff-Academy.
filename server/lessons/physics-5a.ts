import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_5A: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-82': {
    title: 'Dispersion of Light & Colours',
    outline: 'ROYGBIV, refractive order, additive RGB vs subtractive pigments',
    body: `**1. Dispersion of White Light Through a Glass Prism**
Sunlight and white bulb light are **NOT** single pure colours — they are mixtures of all visible wavelengths. **Dispersion** is the separation of white light into its constituent **seven-colour spectrum** (**Red, Orange, Yellow, Green, Blue, Indigo, Violet — ROYGBIV**) when passing through a glass prism.
*Why does glass split white light?* Because in glass, **each colour travels at a slightly different speed** (different refractive index **n**!):
• **RED:** **Longest wavelength (~700 nm)**, travels **FASTEST in glass**, has the **SMALLEST refractive index n**, and is **DEVIATED LEAST**!
• **VIOLET:** **Shortest wavelength (~400 nm)**, travels **SLOWEST in glass**, has the **LARGEST refractive index n**, and is **DEVIATED MOST**!
*(Recombining the spectrum with a second inverted prism recreates white light!)*
• **Rainbows:** Natural dispersion caused by **refraction, dispersion, AND total internal reflection** of sunlight inside millions of tiny spherical raindrops!

**2. Pure vs Impure Spectrum**
• **Impure spectrum:** Colours **overlap** fuzzy borders (single prism + wide slit).
• **Pure spectrum:** Each colour comes to its **own sharp focus with zero overlap** (requires a **narrow slit + collimating lens + prism at minimum deviation + focusing lens + screen**!).

**3. Additive Mixing (Coloured LIGHTS) vs Subtractive Mixing (PAINTS/PIGMENTS)**
• **Additive Mixing — Coloured LIGHT (TV screens, stage lamps):**
  – **Primary Colours of Light:** **RED, GREEN, BLUE (RGB)**. Adding all three produces **WHITE light**!
  – **Secondary Colours of Light:**
    * Red + Green = **YELLOW**
    * Green + Blue = **CYAN**
    * Red + Blue = **MAGENTA**
  – **Complementary Colours:** Any two light colours summing to **white**: **Yellow + Blue**, **Cyan + Red**, **Magenta + Green**!
• **Subtractive Mixing — Paints / Pigments / Inks:** Pigments work by **absorbing** some wavelengths and reflecting others!
  – Primary pigments (printers): **Cyan, Magenta, Yellow** (traditionally taught in school art as red, blue, yellow). Mixing yellow paint + blue paint gives **GREEN** because yellow absorbs blue while blue absorbs red — **only green is reflected by both!**

**4. Appearance of Objects & Colour Filters**
An opaque object looks a certain colour because it **reflects that colour** and **absorbs all others**. A **colour filter** transmits its own colour and absorbs all others!
*(If an object contains **NO** component matching the illuminating light, it absorbs everything and appears **BLACK**!)*

**Worked Example 1 — Stage Lighting Appearance**
*Problem:* A dancer wears a **yellow** dress (reflects red and green) and a **cyan** scarf (reflects green and blue). What colour does each appear under (a) **pure red light**, (b) **pure green light**, and (c) **pure blue light**?
*Solution:*
1. **(a) Pure red light:** Yellow dress reflects **RED**; Cyan scarf absorbs red → **BLACK**!
2. **(b) Pure green light:** Both yellow and cyan reflect **GREEN**!
3. **(c) Pure blue light:** Yellow dress absorbs blue → **BLACK**; Cyan scarf reflects **BLUE**!

**Worked Example 2 — Double Colour Filter**
*Problem:* White light passes through a **red glass filter** followed immediately by a **green glass filter**. What colour exits?
*Solution:*
1. Red filter transmits **red light only**. Green filter absorbs red light → **NO light exits (appears completely BLACK)**!`,
    traps: [
      '**RED** deviates **LEAST** (longest λ, fastest in glass); **VIOLET** deviates **MOST** (shortest λ, slowest in glass)!',
      'Primary colours of **LIGHT** are **Red, Green, and Blue (RGB)** — **NOT yellow** (yellow is a secondary light colour and a primary pigment)!',
      'Mixing **red + green LIGHT** gives **YELLOW** — don’t confuse it with mixing paints!',
      'A **green leaf** under pure **red light** appears **BLACK** because it reflects no red.',
    ],
  },

  'syl-ibass-physics-83': {
    title: 'The Electromagnetic Spectrum',
    outline: '7 bands ordered by λ & f, c = fλ, uses & hazards',
    body: `**1. Nature & Exact Order of the Electromagnetic (EM) Spectrum**
All **electromagnetic waves** consist of mutually perpendicular oscillating **electric and magnetic fields**. They are **ALL transverse**, **carry energy & momentum**, obey **reflection, refraction, diffraction, interference, and polarisation**, require **NO material medium**, and **ALL travel through a vacuum at the EXACT SAME speed: c = 3.0 × 10⁸ m/s**!
They obey the universal wave equation **c = f × λ**, and photon energy is **E = hf**.

Memorise the **seven bands in order** from **LONGEST wavelength / LOWEST frequency** to **SHORTEST wavelength / HIGHEST frequency (energy)**:
**Radio → Microwaves → Infrared (IR) → Visible Light → Ultraviolet (UV) → X-Rays → Gamma (γ) Rays**
*(Mnemonic: **R**ich **M**en **I**n **V**egas **U**se **X**pensive **G**adgets!)*

**2. Sources, Detection, Uses & Hazards of Every Band**
1. **Radio Waves (λ > 0.1 m):** Produced by oscillating currents in aerials. *Uses:* AM/FM radio, TV broadcasting, police comms, **radar**, astronomy. *Safe (non-ionising).*
2. **Microwaves (1 mm – 10 cm):** Produced by magnetrons/klystrons. *Uses:* **Microwave ovens** (make water molecules resonate & heat food!), satellite TV, Wi-Fi, mobile networks, speed traps. *Hazard:* Internal tissue heating.
3. **Infrared (IR, 700 nm – 1 mm):** Emitted by **all warm/hot objects**! *Uses:* **TV remote controls**, **night-vision cameras**, thermal imaging, physiotherapy lamps, drying car paint. *Hazard:* Skin burns.
4. **Visible Light (400 nm – 700 nm):** Red (longest λ) → Violet (shortest λ). *Uses:* Vision, photography, photosynthesis, **optical fibre comms**.
5. **Ultraviolet (UV, 10 – 400 nm):** Sun, mercury-vapour lamps, electric arcs. *Uses:* **Vitamin D production**, **sterilising water/surgical tools**, **detecting forged banknotes** (fluorescence!), forensic blood checks. *Hazards:* **Sunburn, premature ageing, skin cancer, eye cataracts** (blocked by ozone layer!).
6. **X-Rays (0.01 – 10 nm):** Fast electrons slamming into **tungsten metal targets**! *Uses:* **Medical bone/dental radiographs**, airport baggage scanners, industrial weld-crack checks, crystallography. *Hazards:* **Ionising** — kills/mutates cells (shield with **lead aprons**!).
7. **Gamma (γ) Rays (< 0.01 nm):** Emitted from **unstable radioactive nuclei**! *Uses:* **Destroying cancer cells (radiotherapy)**, sterilising syringes & packaged food, detecting pipe leaks. *Hazards:* Most penetrating & dangerous ionising radiation (needs thick **lead or concrete**!).

**Worked Example 1 — Radio Wave Wavelength Calculation**
*Problem:* A Nigerian FM radio station broadcasts at **100 MHz** (**1 MHz = 10⁶ Hz**). Taking **c = 3.0 × 10⁸ m/s**, calculate the wavelength of its radio waves.
*Solution:*
1. Convert frequency: **f = 100 × 10⁶ = 1.0 × 10⁸ Hz**.
2. λ = c ÷ f = (3.0 × 10⁸) ÷ (1.0 × 10⁸) = **3.0 m**.

**Worked Example 2 — Comparing Frequencies & Photon Energies**
*Problem:* Arrange *{X-rays, microwaves, ultraviolet, infrared, gamma rays}* in order of **increasing wavelength**, and state which carries the **highest photon energy**.
*Solution:*
1. Increasing wavelength (highest f → lowest f): **Gamma rays < X-rays < Ultraviolet < Infrared < Microwaves**.
2. Highest photon energy (**E = hf**): **Gamma rays** (highest frequency!).`,
    traps: [
      '**ALL electromagnetic waves** travel at the **EXACT SAME speed (3 × 10⁸ m/s) in a vacuum** — X-rays do NOT travel faster than radio waves!',
      '**Gamma rays** have the **shortest λ and highest f/energy**; **radio waves** have the **longest λ and lowest f/energy**!',
      'Never include **sound waves** or **alpha/beta particles** inside the EM spectrum — none of them are electromagnetic waves!',
      '**UV** detects **counterfeit banknotes** (causes fluorescence); **IR** drives **TV remotes and night vision**!',
    ],
  },

  'syl-ibass-physics-84': {
    title: 'Electrostatics, Coulomb’s Law & Electric Fields',
    outline: 'Gold-leaf electroscope, F = kq₁q₂/r², E = F/q, V = W/q',
    body: `**1. Electric Charge, Charging Methods & Gold-Leaf Electroscope**
Matter contains positive **protons** and negative **electrons** (**e = 1.6 × 10⁻¹⁹ C**). **Like charges repel; unlike charges attract.** Solids become charged **only by transferring electrons** (protons stay locked inside nuclei!).
• **Three charging methods:**
  1. **Friction:** Rubbing insulators (glass rod rubbed with silk becomes **+**; ebonite/polythene rubbed with fur becomes **−**).
  2. **Contact:** Touching a neutral conductor directly transfers the **same sign** of charge.
  3. **Induction (with earthing):** Brings a charged rod *near* (no touch!), momentarily earths the conductor, then removes earth before removing rod → leaves an **OPPOSITE charge**!
• **Gold-Leaf Electroscope:** Detects presence of charge (leaf diverges!), **sign of charge** (if already charged, bringing the *same* sign causes **further divergence**, opposite sign causes leaf to **collapse** — *only divergence is a conclusive sign test!*), and distinguishes **conductors** (leaf collapses immediately when touched) from **insulators** (leaf stays open!).
• **Point Action & Lightning Conductor:** Charge piles up sharpest at **pointed tips**, creating huge electric fields that ionise air (**corona discharge**). A **lightning arrestor** has sharp copper spikes on roofs connected by thick copper tape to ground, safely discharging thunderclouds!

**2. Coulomb’s Law & Electric Field Quantities**
• **Coulomb’s Law:** Force between two point charges **q₁, q₂** separated by distance **r**:
  **F = (1 / 4πε₀) × (q₁ q₂) / r² = k (q₁ q₂) / r²**
  where **k = 9.0 × 10⁹ N·m²·C⁻²**. *(Inverse-square law: doubling **r** cuts F to **¼**!)*
• **Electric Field Strength (Intensity, E):** Force per unit **positive test charge** (VECTOR — arrows run **AWAY from +**, **TOWARD −**!):
  **E = F / q = kQ / r² = V / d** *(unit: **N/C = V/m**)*.
  Inside any **hollow charged metal conductor**, **E = 0** and **V = constant** (**Faraday cage shielding** — why a car protects occupants from lightning!).
• **Electric Potential (V):** Work done moving a **unit positive charge** from **infinity** to that point (SCALAR!):
  **V = W / q = kQ / r** *(unit: **volt, V = J/C**)*.
  Work done moving charge **q** across potential difference **V**: **W = q × V**.

**Worked Example 1 — Uniform Field Between Parallel Plates**
*Problem:* Two parallel metal plates separated by **2.0 cm** have a potential difference of **400 V** across them. Calculate (a) the electric field strength **E** between the plates and (b) the electrostatic force on an electron (**q = 1.6 × 10⁻¹⁹ C**) placed between them.
*Solution:*
1. Convert distance to metres: **d = 2.0 cm = 0.02 m**.
2. **(a) E = V / d** = 400 ÷ 0.02 = **20,000 V/m (2.0 × 10⁴ N/C)**.
3. **(b) F = q × E** = (1.6 × 10⁻¹⁹) × (2.0 × 10⁴) = **3.2 × 10⁻¹⁵ N**.

**Worked Example 2 — Coulomb Force Calculation**
*Problem:* Two point charges **+2 μC** and **−4 μC** sit **0.30 m** apart in air (**k = 9 × 10⁹ N·m²/C²**). Calculate the magnitude and nature of the force between them.
*Solution:*
1. F = (9 × 10⁹) × (2 × 10⁻⁶) × (4 × 10⁻⁶) ÷ (0.30)² = (72 × 10⁻³) ÷ 0.09 = **0.80 N** (**attractive**, since charges are opposite!).`,
    traps: [
      'A **neutral object** can ALSO make a charged electroscope leaf collapse slightly — only **FURTHER DIVERGENCE** proves two charges have the **exact same sign**!',
      'Inside a **hollow charged metal sphere**, **electric field E = 0**, while **electric potential V is constant and non-zero** (equal to surface value!).',
      'Watch units: **μC = 10⁻⁶ C**, **nC = 10⁻⁹ C**, and **cm → m** in **E = V/d**!',
      'In solids, **only electrons move** during charging — **protons never move**!',
    ],
  },

  'syl-ibass-physics-85': {
    title: 'Capacitors & Capacitance',
    outline: 'C = Q/V = εA/d, series vs parallel, energy ½CV²',
    body: `**1. What Is a Capacitor?**
A **capacitor** is an electronic component (usually two conducting plates separated by an insulating gap called a **dielectric**) designed to **store electric charge and electrical potential energy** temporarily. Common uses include **camera flashes, radio tuning circuits, AC-to-DC ripple smoothing, starter motors in ceiling fans/ACs, and filtering signals**!
• **Capacitance (C):** Ratio of charge stored on one plate to the potential difference between plates:
  **C = Q ÷ V** *(SI unit: **farad, F = C/V**; practical sizes: **1 μF = 10⁻⁶ F**, **1 nF = 10⁻⁹ F**, **1 pF = 10⁻¹² F**)*.

**2. Factors Affecting Parallel-Plate Capacitance**
**C = (ε₀ ε_r A) ÷ d**
Capacitance **INCREASES** when you:
1. **Increase the overlapping plate area (A)**.
2. **Decrease the separation distance (d)** between plates.
3. **Insert a dielectric insulator** (paper, mica, glass, ceramic, oil with relative permittivity **ε_r > 1**) instead of air/vacuum!

**3. Capacitors in Parallel vs Series (EXACT OPPOSITE of Resistors!)**
• **Parallel Connection:** Every capacitor shares the **exact SAME voltage V**, and total charge adds (**Q = Q₁ + Q₂ + Q₃**):
  **C_total = C₁ + C₂ + C₃** *(increases total capacitance!)*.
• **Series Connection:** Every capacitor holds the **exact SAME charge Q**, and voltages add (**V = V₁ + V₂ + V₃**):
  **1 / C_total = 1 / C₁ + 1 / C₂ + 1 / C₃** *(for two capacitors: **C_total = (C₁ × C₂) ÷ (C₁ + C₂)** — always **smaller** than the smallest capacitor!)*.

**4. Energy Stored in a Charged Capacitor**
Because voltage builds linearly from 0 to V as charge rises from 0 to Q, energy stored equals the **area of the triangle under the Q–V graph**:
**E = ½ Q V = ½ C V² = Q² ÷ (2C)** *(SI unit: **joules, J**)*!

**Worked Example 1 — Parallel & Series Combinations**
*Problem:* Two **6.0 μF** capacitors are connected across a **10 V** battery. Calculate (a) total capacitance and energy stored when connected in **parallel**, and (b) total capacitance and charge stored on each when connected in **series**.
*Solution:*
1. **(a) Parallel:** C_p = 6.0 + 6.0 = **12.0 μF = 1.2 × 10⁻⁵ F**.
   Energy **E = ½ C V²** = ½ × (1.2 × 10⁻⁵) × 10² = **6.0 × 10⁻⁴ J**.
2. **(b) Series:** C_s = (6.0 × 6.0) ÷ (6.0 + 6.0) = 36 ÷ 12 = **3.0 μF**.
   Total charge **Q = C_s V** = 3.0 μF × 10 V = **30 μC** (each series capacitor holds **30 μC**, with **5 V** across each!).

**Worked Example 2 — Effect of Inserting a Dielectric**
*Problem:* A **4.0 μF** air-filled capacitor is connected to a **12 V** battery. If a mica dielectric (**ε_r = 5**) completely fills the gap while still connected to the battery, find its new capacitance and charge.
*Solution:*
1. New capacitance **C' = ε_r × C** = 5 × 4.0 = **20.0 μF**.
2. Battery holds **V = 12 V** constant → new charge **Q' = C' V = 20.0 μF × 12 V = 240 μC**!`,
    traps: [
      'Capacitor combination formulas are the **EXACT OPPOSITE of resistor formulas** — **parallel adds directly (C₁ + C₂)**!',
      'Always convert **μF → 10⁻⁶ F** (and **pF → 10⁻¹² F**) before calculating energy in **joules**!',
      'Energy stored is **½CV²** (NOT CV² — the other half is lost as heat in connecting wires while charging!).',
      'In **series**, all capacitors carry the **same charge Q**; in **parallel**, all share the **same voltage V**.',
    ],
  },
};
