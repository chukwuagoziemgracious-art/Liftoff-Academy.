import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_6B: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-98': {
    title: 'Electroplating & Discharge Through Gases',
    outline: 'Plating setup, low-pressure discharge, cathode rays & CRO',
    body: `**1. Electroplating: Practical Setup & Uses**
**Electroplating** is the process of coating a cheap or easily rusted metal object (e.g., an iron spoon, steel car bumper, or wristwatch) with a thin, smooth, attractive layer of another metal (**silver, gold, nickel, or chromium**) using electrolysis.
**Mandatory Electroplating Setup:**
• **Cathode (−):** The **clean object to be plated** (so positive metal ions migrate *onto* it and gain electrons!).
• **Anode (+):** A pure bar/sheet of the **plating metal** (dissolves steadily to keep electrolyte concentration constant!).
• **Electrolyte:** An aqueous solution of a **soluble salt of the plating metal** (e.g., **silver nitrate / argento-cyanide** for silver plating; **CuSO₄** for copper plating; **NiSO₄** for nickel plating!).
• **Conditions for smooth coat:** Use a **low steady D.C. current**, keep the object thoroughly cleaned/degreased, and rotate it gently!
*Main purposes:* **(1)** Prevents **rusting/corrosion**, **(2)** improves **appearance (shininess)**, and **(3)** increases surface **hardness/wear resistance** (chromium taps!).

**2. Conduction of Electricity Through Gases (Discharge Tube)**
At **normal atmospheric pressure (760 mmHg)**, air and gases are **excellent insulators** because gas molecules collide so frequently that ions cannot gain enough speed to ionise neighbours.
Reduce pressure inside a glass **discharge tube** connected to a high-voltage induction coil:
• **~10 mmHg:** Thin crackling purple sparks appear.
• **~1 mmHg:** Bright **glow discharge** fills the tube (basis of **neon advertising signs** and **fluorescent lamps**!).
• **~0.01 mmHg (very low pressure):** The glow vanishes and the glass wall opposite the cathode begins to **fluoresce green** — produced by invisible beams of **fast-moving electrons** called **CATHODE RAYS** shot straight from the cathode!

**3. Properties of Cathode Rays & The Cathode Ray Oscilloscope (CRO)**
• **Nature:** Streams of **fast negatively charged electrons** (NOT electromagnetic waves!).
• Travel in **straight lines** (cast sharp shadow of a **Maltese cross**!).
• **Deflected toward the POSITIVE plate** in an electric field and **curved** in a magnetic field (obeys Fleming’s Left-Hand Rule!).
• Cause **fluorescence** on zinc-sulphide/glass screens (basis of old TVs & **CRO**!).
• Carry kinetic energy → **heat targets** and spin a light paddle wheel inside the tube!
• Produce **X-rays** when abruptly stopped by a heavy high-melting metal target (**tungsten**)!
*(**CRO parts:** Electron gun [heated cathode emitting electrons by **thermionic emission** + accelerating anode], **X- & Y-deflection plates** [Y = input voltage waveform; X = time-base sawtooth!], and **fluorescent screen**!)*

**Worked Example 1 — Designing a Silver-Plating Circuit**
*Problem:* A student wants to **silver-plate** a brass teaspoon. Name the correct **(a) cathode**, **(b) anode**, and **(c) electrolyte**, and explain why the spoon must be washed with grease solvent first.
*Solution:*
1. **(a) Cathode (−):** The **brass teaspoon**. **(b) Anode (+):** A **pure silver strip**. **(c) Electrolyte:** Aqueous **silver salt** (e.g., potassium argentocyanide / dilute AgNO₃).
2. Degreasing ensures the silver deposit **sticks evenly without peeling or flaking off**!

**Worked Example 2 — Why Neon Signs Glow Only at Low Pressure**
*Problem:* Why does a fluorescent tube or neon sign require **low gas pressure** instead of normal atmospheric pressure to conduct and glow?
*Solution:*
1. At low pressure, gas molecules are **spaced farther apart**, giving free electrons a **long mean free path** to accelerate and gain enough KE between collisions to **ionise and excite** gas atoms so they emit light!`,
    traps: [
      'Always make the **item to be electroplated** the **CATHODE (−)** — putting it at the anode dissolves it away!',
      '**Cathode rays** are **fast electrons** (deflected by BOTH electric AND magnetic fields!), **NOT** electromagnetic waves like X-rays or gamma rays!',
      'Inside a **CRO**, **Y-plates** move the beam **vertically** (display voltage amplitude), while **X-plates** sweep it **horizontally** (time base!).',
    ],
  },

  'syl-ibass-physics-99': {
    title: 'Modern Physics: Bohr’s Atom, Photoelectric Effect & X-Rays',
    outline: 'E = hf, Einstein equation, work function, X-ray production',
    body: `**1. Quantised Atomic Energy Levels & Photons**
In classical physics, orbiting electrons should radiate energy continuously and spiral into the nucleus. In 1913, **Niels Bohr** explained atomic stability and sharp **line spectra**:
• Electrons occupy only discrete, fixed **energy levels (shells: n = 1, 2, 3…)** without radiating.
• An electron **absorbs** a photon to jump **UP** to a higher shell, and **emits** a photon when dropping **DOWN** from E₂ to E₁:
  **ΔE = E₂ − E₁ = h × f = (h × c) ÷ λ**
  where **Planck’s constant h = 6.63 × 10⁻³⁴ J·s**, **c = 3.0 × 10⁸ m/s**, and **1 electron-volt (1 eV) = 1.6 × 10⁻¹⁹ J**!

**2. The Photoelectric Effect (Einstein, 1905)**
**Photoelectric emission** is the ejection of electrons (**photoelectrons**) from a clean metal surface when illuminated by light (or UV) of sufficiently **high frequency**. Classical wave theory failed completely to explain it — **Einstein** proved light arrives as discrete energy packets called **photons (E = hf)**!
• **Threshold Frequency (f₀):** Minimum frequency needed just to free an electron from the metal surface (depends strictly on the metal!).
• **Work Function (W₀ = h f₀):** Minimum energy required to liberate an electron with zero leftover kinetic energy!
• **Einstein’s Photoelectric Equation:**
  **h f = W₀ + KE_max = h f₀ + ½ m v_max² = h f₀ + e V_s**
  where **V_s** is the **stopping potential** (minimum reverse voltage stopping even the fastest electron!).
• **Three Crucial Experimental Laws (JAMB Gold!):**
  1. If **f < f₀**, **ZERO electrons** are emitted — *no matter how blindingly bright the light is*!
  2. Above **f₀**, increasing **intensity (brightness)** increases the **number of electrons emitted per second (photoelectric current)**, **NOT** their speed/KE!
  3. Increasing **frequency (f)** increases the **maximum kinetic energy (KE_max)** and **stopping potential (V_s)** of emitted electrons!

**3. Production & Properties of X-Rays**
Inside a Coolidge X-ray tube, electrons boiled off a hot filament (**thermionic emission**) are accelerated across a huge voltage **V** (20–100 kV) and slammed into a heavy **tungsten anode** embedded in a cooling copper block:
• ~99% of electron KE becomes **HEAT** (needs cooling fins/oil!); ~1% converts into **X-rays**!
• **Shortest wavelength / max frequency:** **e V = h f_max = (h c) ÷ λ_min**.
• **Soft X-rays** (lower voltage, longer λ, less penetrating — **soft tissues/medical bone imaging**).
• **Hard X-rays** (higher voltage, shorter λ, highly penetrating — **cancer therapy & steel weld inspection**).

**Worked Example 1 — Photoelectric KE_max & Stopping Potential**
*Problem:* Ultraviolet photons of energy **4.5 eV** strike a clean sodium surface whose **work function is 2.3 eV**. Calculate (a) the maximum kinetic energy **KE_max** in **eV** and **joules**, and (b) the **stopping potential V_s**. (**e = 1.6 × 10⁻¹⁹ C**)
*Solution:*
1. **(a)** KE_max = hf − W₀ = 4.5 − 2.3 = **2.2 eV**.
   Convert to joules: 2.2 × (1.6 × 10⁻¹⁹) = **3.52 × 10⁻¹⁹ J**.
2. **(b)** Since **e V_s = KE_max (in joules)** → **V_s = 2.2 V**! *(In eV units, stopping potential equals KE_max numerically!)*

**Worked Example 2 — Shortest X-Ray Wavelength**
*Problem:* An X-ray tube operates at **50 kV (5.0 × 10⁴ V)**. Calculate the maximum frequency of the X-rays emitted (**e = 1.6 × 10⁻¹⁹ C, h = 6.63 × 10⁻³⁴ J·s**).
*Solution:*
1. **f_max = (e V) ÷ h** = (1.6 × 10⁻¹⁹ × 5.0 × 10⁴) ÷ (6.63 × 10⁻³⁴) = (8.0 × 10⁻¹⁵) ÷ (6.63 × 10⁻³⁴) ≈ **1.21 × 10¹⁹ Hz**.`,
    traps: [
      'Making light **brighter (higher intensity)** increases **photoelectric CURRENT** (more electrons/s), **NOT electron speed/KE** — only **higher FREQUENCY** raises **KE_max**!',
      'Always convert **eV → J (× 1.6 × 10⁻¹⁹)** before computing velocity **v** or wavelength **λ**!',
      'In an X-ray tube, **~99%** of electron energy turns into **heat** — only **~1%** becomes X-rays! (Higher tube voltage makes **harder, shorter-λ** X-rays.)',
      'X-rays are **electromagnetic waves** (NOT deflected by electric or magnetic fields!).',
    ],
  },

  'syl-ibass-physics-100': {
    title: 'Wave-Particle Duality & de Broglie Wavelength',
    outline: 'λ = h/mv, evidence of both natures, Heisenberg uncertainty',
    body: `**1. Wave–Particle Duality of Light**
One of the deepest discoveries of 20th-century physics is that **light does NOT fit strictly into either the "wave" box or the "particle" box** — it exhibits *both* natures depending on the experiment you perform:
• **Experiments proving light behaves as a WAVE:** **Interference** (Young’s double-slit fringes), **diffraction**, **polarisation**, **refraction**, and **reflection**. *(Wave nature dominates as light travels through space!)*
• **Experiments proving light behaves as a PARTICLE (Photon):** **Photoelectric effect**, **Compton scattering** (photon–electron billiard collisions!), **blackbody radiation**, **X-ray sharp cutoff**, and **atomic emission/absorption line spectra**. *(Particle nature dominates whenever light interacts with matter!)*

**2. de Broglie Matter Waves (Wave Nature of Particles)**
In 1924, **Louis de Broglie** proposed a bold symmetry: if light waves can act like particles, then **every moving particle of mass m and velocity v must also have an associated matter wavelength (λ)**!
**λ = h ÷ p = h ÷ (m × v)**
where **p = mv** is linear momentum and **h = 6.63 × 10⁻³⁴ J·s**.
For an electron accelerated through voltage **V** (where ½mv² = eV → p = √(2meV)):
**λ = h ÷ √(2 m e V)**.
*Experimental Proof (1927):* **Davisson–Germer** and **G.P. Thomson** fired a beam of electrons through a thin nickel crystal / graphite sheet and observed **circular concentric diffraction rings** — unmistakable proof that **electrons diffract like waves**! *(This underpins the **electron microscope**, which achieves far higher resolution than optical microscopes because fast electrons have tiny wavelengths ~0.004 nm!)*

*Why don’t we notice people or footballs diffracting through doorways?* Because their mass **m** is trillions of times larger than an electron, making **λ = h/mv ≈ 10⁻³⁵ m** — impossibly tiny compared with any doorway!

**3. Heisenberg’s Uncertainty Principle**
Because a tiny particle spreads out like a wave packet, **it is fundamentally impossible to measure both its exact position (Δx) AND its exact momentum (Δp) simultaneously with infinite precision**:
**Δx × Δp ≥ h ÷ (4π)**   (and similarly for energy & time: **ΔE × Δt ≥ h ÷ (4π)**).
The more precisely you pin down where an electron sits (tiny Δx), the wilder the uncertainty in its momentum/velocity (huge Δp)! This is **NOT** a flaw in our instruments — it is a built-in law of nature!

**Worked Example 1 — de Broglie Wavelength of an Electron**
*Problem:* An electron of mass **9.1 × 10⁻³¹ kg** moves at a speed of **1.0 × 10⁶ m/s**. Calculate its de Broglie wavelength (**h = 6.63 × 10⁻³⁴ J·s**).
*Solution:*
1. Momentum **p = m × v** = (9.1 × 10⁻³¹) × (1.0 × 10⁶) = **9.1 × 10⁻²⁵ kg·m/s**.
2. **λ = h ÷ p** = (6.63 × 10⁻³⁴) ÷ (9.1 × 10⁻²⁵) ≈ **7.29 × 10⁻¹⁰ m (0.73 nm)**. *(Right in the X-ray size range — ideal for crystal diffraction!)*

**Worked Example 2 — Comparing Proton vs Electron Wavelength**
*Problem:* An electron and a proton travel at the **exact same speed**. Which has the **longer** de Broglie wavelength?
*Solution:*
1. From **λ = h / (mv)**, since **m_proton ≈ 1,836 × m_electron** and **v** is identical, the **lighter electron** has a wavelength **1,836× LONGER** than the proton!`,
    traps: [
      '**Interference, diffraction, and polarisation** prove **WAVE** nature; **photoelectric effect & Compton effect** prove **PARTICLE** nature!',
      'At the same speed, **heavier particles** have **SHORTER de Broglie wavelength** (**λ ∝ 1/m**)!',
      '**Heisenberg’s uncertainty principle** is a **fundamental law of quantum physics**, NOT caused by clumsy laboratory equipment!',
    ],
  },

  'syl-ibass-physics-101': {
    title: 'Introductory Electronics (Semiconductors, Diodes & Transistors)',
    outline: 'Intrinsic vs extrinsic, p-type vs n-type, diode, rectification',
    body: `**1. Conductors, Insulators & Semiconductors**
Materials fall into three electrical classes based on the **energy gap (band gap)** between valence and conduction bands:
• **Conductors (Metals: Cu, Al, Ag):** Overlapping bands; huge density of free electrons. Heating **increases** resistance.
• **Insulators (Glass, rubber, dry wood):** Enormous band gap; virtually no free charge carriers.
• **Semiconductors (Silicon Si, Germanium Ge — Group 14, 4 valence electrons):** Moderate narrow band gap; electrical conductivity lies **between conductors and insulators**. Crucially, **heating a semiconductor breaks covalent bonds and releases more charge carriers, so its resistance DECREASES sharply with temperature**!

**2. Intrinsic vs Extrinsic (Doped) Semiconductors**
• **Intrinsic Semiconductor:** **Pure** Si or Ge crystal. At room temperature, thermal energy frees a few electrons leaving behind empty positively-behaving vacancies called **holes** (**number of free electrons = number of holes**).
• **Extrinsic (Doped) Semiconductor:** Adding a tiny controlled trace (~1 in 10⁶) of impurity atoms (**doping**) boosts conductivity thousands of times!
  – **n-type Semiconductor:** Doped with a **Group 15 (pentavalent) donor** (**Phosphorus P, Arsenic As, Antimony Sb** — **5** valence e⁻). Four bond with Si; the **5th electron is FREE**! **Majority carriers = ELECTRONS (−)**; minority carriers = holes.
  – **p-type Semiconductor:** Doped with a **Group 13 (trivalent) acceptor** (**Boron B, Aluminium Al, Gallium Ga, Indium In** — **3** valence e⁻). One covalent bond is left short, creating a mobile **HOLE (+)**! **Majority carriers = HOLES (+)**; minority carriers = electrons.
  *(Important fact: **Both p-type and n-type crystals are electrically NEUTRAL overall**, because every added atom brings equal protons and electrons!)*

**3. p–n Junction Diode & Rectification (A.C. → D.C.)**
Joining a p-type and n-type slice forms a **p–n junction diode** with a narrow charge-free **depletion layer** that allows **current to flow in ONE direction ONLY**:
• **Forward-Biased** (**p → battery +, n → battery −**): Depletion layer **shrinks**, **low resistance**, **conducts easily**!
• **Reverse-Biased** (**p → battery −, n → battery +**): Depletion layer **widens**, **very high resistance**, **blocks current**!
• **Rectification (Converting A.C. to D.C. — phone chargers, laptop adapters!):**
  – **Half-wave rectifier (1 diode):** Passes only one half-cycle (positive pulses, gaps between!).
  – **Full-wave bridge rectifier (4 diodes):** Flips negative half-cycles upward — smooth continuous pulsing D.C. using **both** halves!
  – **Smoothing Capacitor** connected in parallel across the load flattens ripples into steady D.C.!

**4. Bipolar Transistors (NPN / PNP) & Logic Gates**
A **transistor** is a three-layer sandwich (**Emitter, Base [very thin & lightly doped!], Collector**) used in two foundational ways: **(1) current/voltage AMPLIFIER** (tiny base current controls large collector current!) and **(2) high-speed electronic SWITCH** inside computer microchips and solar sensors! *(Note: **LEDs** emit light when forward-biased!)*

**Worked Example 1 — Identifying Doping Type & Majority Carriers**
*Problem:* Pure crystalline **germanium (Group 14)** is doped with tiny amounts of (a) **boron (Group 13)** and (b) **arsenic (Group 15)**. State the semiconductor type, majority carrier, and overall electrical charge of each crystal.
*Solution:*
1. **(a) Boron (3 valence e⁻ → leaves holes):** **p-type**; majority carriers = **holes (+)**; overall charge = **NEUTRAL**!
2. **(b) Arsenic (5 valence e⁻ → supplies extra electrons):** **n-type**; majority carriers = **electrons (−)**; overall charge = **NEUTRAL**!

**Worked Example 2 — Forward vs Reverse Bias Test**
*Problem:* A silicon diode is connected in series with a 3 V battery and an LED. In Orientation A, the p-side faces the battery **−** terminal; in Orientation B, the p-side faces the battery **+** terminal. Which orientation lights the LED?
*Solution:*
1. Orientation A is **reverse-biased** (wide depletion layer blocks current → LED **OFF**).
2. Orientation B is **forward-biased** (narrow depletion layer lets current flow → LED **ON**)!`,
    traps: [
      '**Group 15 (P, As, Sb)** → **n-type** (**electrons** majority); **Group 13 (B, Al, Ga, In)** → **p-type** (**holes** majority)!',
      'Both **p-type and n-type** semiconductors are **electrically NEUTRAL** overall — never say n-type has net negative charge!',
      'Heating a **semiconductor** causes its **resistance to DECREASE** (opposite of metals)!',
      '**1 diode = half-wave rectification**; **4 diodes (bridge) = full-wave rectification**; **capacitor = smooths ripples**!',
    ],
  },
};
