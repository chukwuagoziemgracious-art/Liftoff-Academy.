import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_4A: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-67': {
    title: 'Modes of Heat Transfer (Conduction, Convection, Radiation)',
    outline: 'Solids/fluids/vacuum, thermos flask, sea & land breeze',
    body: `**1. Conduction (Through Solids)**
Heat flows spontaneously from **hotter to cooler** regions by three distinct mechanisms. **Conduction** transfers thermal energy through a material **without bulk movement of the matter itself**.
• In **non-metals**, atoms pass vibrational energy clumsily to neighbours — slow!
• In **metals** (**silver, copper, aluminium**), a sea of **delocalised free electrons** speeds through the lattice carrying kinetic energy rapidly — explaining why metals are **excellent conductors**!
• **Good insulators** (wood, plastic, wool, fibreglass, **trapped air**, water) conduct poorly. A **metal spoon feels colder** than a wooden spoon at the exact same room temperature simply because metal conducts heat *away from your fingers* much faster!

**2. Convection (Through Fluids: Liquids & Gases)**
**Convection** transfers heat by the **actual bulk movement of heated fluid** carrying thermal energy with it. When water at the bottom of a pot or air near the floor is heated, it **expands, becomes less dense, and rises**, while cooler denser fluid sinks to replace it, creating a circulating **convection current**. *(Cannot occur in solids or vacuum!)*
• **Sea Breeze (Daytime):** Land has lower specific heat capacity than water, so land warms much faster under the Sun. Warm air rises over land; cooler denser air blows **from the SEA toward the LAND**.
• **Land Breeze (Nighttime):** Land cools much faster than the sea. Warmer air now rises over the sea; cooler denser air blows **from the LAND toward the SEA**.
• **Room Appliances:** **AC vents** sit near the **ceiling** (cold dense air sinks!); **room heaters** and **kettle elements** sit near the **bottom** (warm less-dense fluid rises!).

**3. Radiation (Electromagnetic Waves — Works in a Vacuum!)**
**Thermal radiation** travels as **infrared electromagnetic waves** at the speed of light (**3.0 × 10⁸ m/s**). It requires **NO material medium** — the **ONLY mode of heat transfer that crosses the vacuum of space** (how the Sun warms Earth!).
Surface finish controls radiation strongly (tested with **Leslie’s cube**!):
• **Dull (matte) black surfaces:** **BEST absorbers AND BEST emitters** of infrared radiation (poorest reflectors!).
• **Shiny silvery / white surfaces:** **BEST reflectors**, **POOREST absorbers**, and **POOREST emitters**! *(Explains white buildings in hot climates, shiny teapots keeping tea hot, and black car radiators/solar collectors!)*

**4. The Thermos (Vacuum) Flask**
Designed to cut **all three modes** of heat transfer at once:
• **Double-walled vacuum** between glass walls → prevents **conduction and convection**.
• **Silvered inner glass surfaces** → reflect **infrared radiation** back inside (keeps hot drinks hot, cold drinks cold!).
• **Plastic/cork stopper & insulating pads** → stop **conduction**, **convection**, and **evaporation** through the neck.

**Worked Example 1 — Explaining AC & Heating Element Placement**
*Problem:* Why is the **heating element** placed at the **bottom** of an electric kettle, whereas the **freezer box** sits at the **top** of a refrigerator?
*Solution:*
1. Hot water near the bottom element becomes **less dense and rises**, letting cool dense water sink down to be heated by **convection currents**.
2. Cold air near the top freezer box becomes **denser and sinks**, pushing warm food air upward to be cooled — chilling the whole fridge efficiently!

**Worked Example 2 — Black vs Silver Kettles**
*Problem:* Two identical kettles — one matte black, one polished silver — are filled with boiling water (**100 °C**) and left on a table. Which cools faster, and why?
*Solution:*
1. The **matte black kettle cools faster** because a dull black surface is a far **better emitter of infrared radiation** than a shiny silver surface!`,
    traps: [
      '**Radiation** is the **ONLY** mode of heat transfer capable of travelling through a **vacuum**.',
      'A **dull black** surface is BOTH the **best absorber** AND the **best emitter** of heat radiation.',
      'In a **vacuum flask**, the **vacuum** stops **conduction & convection**, while the **silvering** stops **radiation**.',
      '**Day = SEA breeze** (sea → land); **Night = LAND breeze** (land → sea)!',
    ],
  },

  'syl-ibass-physics-68': {
    title: 'Wave Production, Properties & Equations',
    outline: 'v = fλ, amplitude, period, 5 wave properties, progressive eq',
    body: `**1. Fundamental Wave Concepts & Equation**
A **wave** is a travelling disturbance that **transfers energy from one place to another without any permanent net transfer of the medium itself** (particles merely vibrate about fixed equilibrium positions!).
• **Amplitude (A, m):** Maximum displacement from equilibrium position. Controls **wave intensity / energy** (**Energy ∝ A²**!).
• **Wavelength (λ, m):** Shortest distance between **two successive crests**, **two successive troughs**, or any two adjacent points vibrating **in phase**.
• **Frequency (f, Hz = s⁻¹):** Number of complete waves passing a fixed point **per second**.
• **Period (T, s):** Time for one complete wave cycle (**T = 1 / f**).
• **Wave Speed Equation:** **v = f × λ = λ / T**.
  *(Golden rule: When a wave crosses from one medium into another — e.g., deep water to shallow water or air to glass — its **FREQUENCY f NEVER CHANGES**! Speed **v** and wavelength **λ** change together proportionally!)*

**2. Progressive Wave Equation**
A sinusoidal wave travelling along the **x-axis** is described by:
**y = A sin [2π (x/λ − ft)]**  or  **y = A sin (ωt − kx)**
where **ω = 2πf** (rad/s) and wave number **k = 2π / λ** (rad/m).
• **Minus sign (ωt − kx):** Wave travels in the **+x (forward/right) direction**.
• **Plus sign (ωt + kx):** Wave travels in the **−x (backward/left) direction**.
• **Phase difference (φ)** between two points separated by distance **Δx**: **φ = (2π / λ) × Δx**.

**3. Five Universal Properties of Waves**
1. **Reflection:** Bouncing off a barrier (**angle of incidence = angle of reflection**; speed, f, and λ stay unchanged).
2. **Refraction:** Bending/change of speed and wavelength entering a new medium (deep → shallow water: **slows down, λ shrinks, bends toward normal**, **f unchanged!**).
3. **Diffraction:** Spreading out of waves after passing through a **narrow opening (aperture)** or around an obstacle. Strongest when **gap width ≈ wavelength λ**! (Explains hearing a voice around a corner while light doesn’t bend noticeably — sound λ is metres, light λ is nanometres!)
4. **Interference:** Superposition of two **coherent** waves (same frequency & constant phase difference).
   – **Constructive Interference (in phase):** Crests meet crests → **max amplitude / bright / loud** (**path difference = nλ**).
   – **Destructive Interference (180° out of phase):** Crests meet troughs → **cancellation / dark / quiet** (**path difference = (n + ½)λ**).
5. **Polarisation:** Restricting wave vibrations to **one single plane**. Occurs in **TRANSVERSE waves ONLY** — key proof that **light is transverse** and **sound is longitudinal**!

**Worked Example 1 — Extracting Parameters from a Progressive Wave Equation**
*Problem:* A progressive wave obeys **y = 0.04 sin(20πt − 4πx)**, where x and y are in metres and t in seconds. Determine (a) amplitude, (b) frequency, (c) wavelength, (d) wave speed, and (e) direction of travel.
*Solution:*
1. Compare with **y = A sin(ωt − kx)**:
2. **(a) Amplitude A = 0.04 m**.
3. **(b)** ω = 2πf = 20π → **f = 10 Hz**.
4. **(c)** k = 2π/λ = 4π → **λ = 0.50 m**.
5. **(d) Wave speed v = fλ** = 10 × 0.50 = **5.0 m/s**.
6. **(e)** Minus sign between ωt and kx → travels in the **+x direction**!

**Worked Example 2 — Phase Difference & Refraction**
*Problem:* A water wave has wavelength **40 cm** and frequency **5 Hz** in deep water. It crosses into shallow water where speed halves. Find its new frequency and wavelength.
*Solution:*
1. Deep speed v₁ = 5 × 0.40 = 2.0 m/s → shallow speed v₂ = **1.0 m/s**.
2. **Frequency stays CONSTANT at 5 Hz** → λ₂ = v₂ / f = 1.0 ÷ 5 = **0.20 m (20 cm)**!`,
    traps: [
      '**ONLY transverse waves** can be **polarised** — **sound waves (longitudinal)** can **NEVER** be polarised!',
      'During **refraction**, **frequency f stays CONSTANT** — only **speed v** and **wavelength λ** change!',
      'Doubling wave **amplitude** multiplies **energy/intensity by 4** (**I ∝ A²**)!',
      'Watch factor **2π** carefully when reading **y = A sin(2πft − 2πx/λ)** vs **y = A sin[2π(ft − x/λ)]**!',
    ],
  },

  'syl-ibass-physics-69': {
    title: 'Classification of Waves (Mechanical vs EM, Transverse vs Longitudinal)',
    outline: 'Transverse vs longitudinal, mechanical vs EM, standing waves',
    body: `**1. Classification by Medium Required**
• **Mechanical Waves:** Require a **material medium** (solid, liquid, or gas) to propagate because energy passes via vibrating particles. **Cannot travel through a vacuum!** Examples: **sound waves, ultrasound, water ripples, seismic waves, waves on strings and coiled springs**.
• **Electromagnetic (EM) Waves:** Consist of oscillating **electric and magnetic fields** perpendicular to each other and to the direction of travel. **Do NOT need any medium** — all travel through a **vacuum at c = 3.0 × 10⁸ m/s**! Examples: **radio, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays**.

**2. Classification by Direction of Particle Vibration**
• **Transverse Waves:** Particles vibrate **PERPENDICULAR (90°)** to the direction of wave propagation. They consist of alternating **crests** (peaks) and **troughs** (valleys).
  – Examples: **ALL EM waves** (light, radio, X-rays), **waves on a plucked guitar string**, **water surface waves**, **S-waves** (seismic secondary).
  – **Can be polarised!**
• **Longitudinal Waves:** Particles vibrate **PARALLEL** (back and forth along the same line) to the direction of wave propagation. They consist of alternating **compressions** (crowded high-pressure regions) and **rarefactions** (stretched low-pressure regions).
  – Examples: **Sound waves**, **ultrasound**, **longitudinal pulses in a slinky spring**, **P-waves** (seismic primary).
  – **Cannot be polarised!** *(One wavelength λ = distance between two consecutive compressions OR two consecutive rarefactions!)*

**3. Progressive Waves vs Stationary (Standing) Waves**
• **Progressive Wave:** Wave profile advances steadily through space, transferring energy continuously away from the source; all particles reach the same amplitude sequentially.
• **Stationary (Standing) Wave:** Formed by the **superposition of two identical waves travelling in OPPOSITE directions** (e.g., wave reflected off a fixed end of a string!). Energy is trapped locally between fixed points:
  – **Nodes (N):** Points of **permanent zero amplitude** (zero vibration).
  – **Antinodes (A):** Points of **maximum vibration amplitude**.
  – **Exact spacing rules (must memorise!):**
    * Adjacent **Node → Node = λ / 2**
    * Adjacent **Antinode → Antinode = λ / 2**
    * Adjacent **Node → Antinode = λ / 4**.

**Worked Example 1 — Standing Wave Wavelength & Speed**
*Problem:* On a taut vibrating string vibrating at **60 Hz**, a student measures the distance between **the 1st node and the 4th node** as **45 cm**. Calculate (a) the wavelength **λ** and (b) the wave speed **v** on the string.
*Solution:*
1. Between node 1 and node 4 there are **3 loops** (N₁–N₂, N₂–N₃, N₃–N₄) → **3 × (λ/2) = 45 cm**.
2. **(a)** λ/2 = 15 cm → **λ = 30 cm = 0.30 m**.
3. **(b) v = f × λ** = 60 × 0.30 = **18.0 m/s**.

**Worked Example 2 — Double Classification**
*Problem:* Classify (a) **sound in air** and (b) **visible sunlight** by *both* medium required and vibration direction.
*Solution:*
1. **(a) Sound:** **Mechanical** (needs air) AND **longitudinal** (parallel compressions/rarefactions).
2. **(b) Visible light:** **Electromagnetic** (crosses vacuum) AND **transverse** (can be polarised!).`,
    traps: [
      'Between **adjacent node and antinode** the distance is **λ / 4**, whereas between **two adjacent nodes** it is **λ / 2**!',
      'Never say **sound waves** are electromagnetic — they are **mechanical AND longitudinal**!',
      'Counting nodes trap: between the **1st and 4th node**, there are **3** half-wavelength loops, **NOT 4**!',
    ],
  },

  'syl-ibass-physics-71': {
    title: 'Propagation & Speed of Sound Waves',
    outline: 'Medium dependence, echo formula v = 2d/t, temperature & wind',
    body: `**1. Production & Nature of Sound**
Sound is a **longitudinal mechanical wave** produced whenever an object **vibrates** (guitar string, loudspeaker cone, vocal cords, tuning fork). Because it is mechanical, it **cannot travel through a vacuum** — proven by the **electric bell-jar experiment**: as air is pumped out of a sealed glass jar holding a ringing bell, the sound fades steadily to complete silence even though you can still clearly see the hammer hitting the gong!

**2. Speed of Sound in Different Media & Factors in Air**
Because tightly bonded particles pass vibrations far faster:
**Speed in Solids (~5,000 m/s in steel) > Liquids (~1,500 m/s in water) > Gases (~330–340 m/s in air at 0–20 °C)**.
Factors affecting the speed of sound **in air**:
• **Temperature (T):** Directly affects speed (**v ∝ √T(K)**; roughly **+0.6 m/s per °C rise**!). Sound travels faster on a hot afternoon than a cool morning.
• **Humidity:** Moist air contains lighter H₂O vapour displacing heavier N₂/O₂, so humid air is slightly **less dense** → sound travels **slightly faster**!
• **Pressure:** At **constant temperature**, changing air pressure changes density proportionally, so **pressure has NO effect on the speed of sound in an ideal gas**!
• **Wind:** Sound travels faster **downwind** (v + v_wind) and slower **upwind** (v − v_wind).
• **Frequency & Loudness:** Do **NOT** change speed of sound in air (all musical notes from an orchestra reach the back row together!).

**3. Audible Range, Ultrasound & Echoes (Sonar)**
• **Human Audible Range:** **20 Hz to 20,000 Hz (20 kHz)**.
  – **Infrasound (< 20 Hz):** Earthquakes, elephant calls.
  – **Ultrasound (> 20 kHz):** Bats, dolphins, **medical pregnancy imaging (safe — no ionising radiation!)**, **sonar seabed depth sounding**, detecting hairline cracks in steel pipelines, cleaning delicate jewellery!
• **Echoes:** Reflection of sound off a hard surface (cliff, tall wall). Because human ears merge two sounds arriving less than **~0.1 s** apart (**persistence of hearing**), you need a minimum wall distance of **d = (340 × 0.1)/2 ≈ 17 m** to hear a distinct echo!
  – **Echo / Sonar Formula:** **v = (2 × d) ÷ t** *(multiply by **2** because sound makes a **round trip** — out and back!)*.

**Worked Example 1 — Cliff Echo & Shooting Between Two Cliffs**
*Problem:* A boy claps loudly facing a steep cliff and hears the echo **1.5 s** later. If speed of sound in air is **340 m/s**, calculate his distance from the cliff.
*Solution:*
1. Sound travels distance **2d** (to cliff + back) in **1.5 s**.
2. d = (v × t) ÷ 2 = (340 × 1.5) ÷ 2 = 510 ÷ 2 = **255 m**.

**Worked Example 2 — Ship Sonar Seabed Depth**
*Problem:* A ship sends an ultrasound pulse straight down to the seabed and detects the reflected echo **0.80 s** later. If speed of sound in seawater is **1,500 m/s**, find the ocean depth.
*Solution:*
1. d = (v × t) ÷ 2 = (1,500 × 0.80) ÷ 2 = 1,200 ÷ 2 = **600 m**.`,
    traps: [
      'Always use **2d = v × t** (round trip!) for echoes and sonar — forgetting the **2** doubles the wrong answer!',
      'At **constant temperature**, changing **atmospheric pressure** has **ZERO effect** on the speed of sound in air!',
      'If a person stands **between two cliffs**, the **first echo** comes from the nearer cliff and the **second echo** from the farther cliff — add their two distances to find cliff separation!',
      'Human hearing range: **20 Hz – 20 kHz**; **ultrasound** uses **safe non-ionising sound waves**, NOT X-rays!',
    ],
  },

  'syl-ibass-physics-72': {
    title: 'Characteristics of Sound, Resonance & Pipes/Strings',
    outline: 'Pitch/loudness/quality, beats, open vs closed pipes, strings',
    body: `**1. Three Musical Characteristics of Sound**
• **Pitch:** How high or low (shrill or deep) a note sounds — determined strictly by **frequency (f)**. (Higher f = higher pitch!)
• **Loudness (Intensity):** Determined by **amplitude (A)** (**Intensity ∝ A²**). Greater amplitude pushes ears harder!
• **Quality (Timbre):** What distinguishes a piano, flute, and violin playing the **exact same musical note** — determined by the **number and relative intensity of overtones (harmonics)** mixed with the fundamental!
• **Noise vs Music:** Music uses regular periodic vibrations; noise consists of erratic irregular frequencies.
• **Beats:** Periodic waxing and waning (loud–soft pulsing) heard when two sound sources of slightly different frequencies (**f₁, f₂**) interfere: **Beat Frequency = |f₁ − f₂|**. *(Used by piano/guitar tuners — beats vanish when perfectly in tune!)*

**2. Vibrating Stretched Strings (Sonometer / Guitar)**
A string of length **L**, tension **T**, and mass per unit length **μ** fixed at both ends forms nodes at both ends (**L = n λ / 2**):
• **Fundamental frequency (n = 1):** **f₀ = (1 / 2L) √(T / μ)**.
• Produces **ALL harmonics**: **f₀, 2f₀, 3f₀, 4f₀…** (1st overtone = **2f₀**, 2nd overtone = **3f₀**).
• **Proportionalities:** **f ∝ 1/L** (halving L doubles f!), **f ∝ √T** (quadrupling T doubles f!), **f ∝ 1/√μ** (thicker/heavier string = lower note!).

**3. Open vs Closed Organ Pipes (Air Columns)**
• **Open Pipe (open at BOTH ends):** Antinodes form at both open ends → **L = n(λ / 2)** →
  – **Fundamental:** **f₀ = v ÷ (2L)**.
  – **Harmonics:** **ALL harmonics (f₀, 2f₀, 3f₀, 4f₀…)** — richer musical tone!
• **Closed Pipe (closed at ONE end, open at the other):** Node at closed end, antinode at open end → **L = (2n − 1)(λ / 4)** →
  – **Fundamental:** **f₀ = v ÷ (4L)** *(half the frequency / one octave lower than an open pipe of the same length!)*.
  – **Harmonics:** **ODD harmonics ONLY (f₀, 3f₀, 5f₀, 7f₀…)**! Thus its **1st overtone = 3rd harmonic = 3f₀**!

**4. Resonance Tube & End Correction (c)**
Because the antinode actually forms a tiny distance **c** (**end correction**) just *above* the open rim of a pipe, use two resonance lengths (**L₁** and **L₂**) with the same tuning fork:
• First resonance: **L₁ + c = λ / 4**.
• Second resonance: **L₂ + c = 3λ / 4**.
Subtracting cancels **c** completely: **L₂ − L₁ = λ / 2 → λ = 2(L₂ − L₁)** → **v = f λ = 2f(L₂ − L₁)**!

**Worked Example 1 — Closed vs Open Organ Pipe**
*Problem:* An organ pipe of length **0.50 m** operates in air where speed of sound is **340 m/s**. Find the **fundamental frequency** and **first overtone** when the pipe is (a) **closed** at one end and (b) **open** at both ends.
*Solution:*
1. **(a) Closed pipe:** f₀ = v / (4L) = 340 ÷ (4 × 0.50) = **170 Hz**. First overtone = **3f₀ = 3 × 170 = 510 Hz** (3rd harmonic!).
2. **(b) Open pipe:** f₀ = v / (2L) = 340 ÷ (2 × 0.50) = **340 Hz**. First overtone = **2f₀ = 2 × 340 = 680 Hz** (2nd harmonic!).

**Worked Example 2 — Finding Speed of Sound from a Resonance Tube**
*Problem:* A **512 Hz** tuning fork gives first resonance at air-column length **15.5 cm** and second resonance at **48.5 cm**. Calculate the speed of sound in air and the end correction **c**.
*Solution:*
1. L₂ − L₁ = 48.5 − 15.5 = **33.0 cm = 0.33 m** → **λ = 2 × 0.33 = 0.66 m**.
2. **v = fλ** = 512 × 0.66 ≈ **337.9 m/s**.
3. End correction: c = (λ/4) − L₁ = (66/4) − 15.5 = 16.5 − 15.5 = **1.0 cm**!`,
    traps: [
      'A **closed pipe** produces **ODD harmonics only (1, 3, 5, 7…)** — its **first overtone is 3f₀**, NOT 2f₀!',
      'To **double the frequency** of a stretched string by tension alone, you must multiply tension by **4** (**f ∝ √T**)!',
      'With a **resonance tube**, always eliminate end correction via **λ = 2(L₂ − L₁)**!',
      '**Quality (timbre)** depends on **overtones/harmonics**, **pitch** on **frequency**, and **loudness** on **amplitude**.',
    ],
  },
};
