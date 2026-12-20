import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_1A: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-27': {
    title: 'Measurements, Units & Vernier/Micrometer Instruments',
    outline: 'SI base units, metre rule, vernier caliper, micrometer',
    body: `**1. Why Measurement Is the Foundation of Physics**
Physics relies on making quantitative observations that anyone anywhere in the world can reproduce and verify. Every physical measurement has two parts: a **numerical magnitude** and a **standard unit**. Saying a table is "120" means nothing until you specify **120 cm** or **1.20 m**. To avoid confusion between older regional systems (inches, feet, pounds), scientists adopted the **International System of Units (SI)** based on metric powers of ten.

Choosing the correct measuring instrument depends on two practical criteria: the **range** (maximum size it can measure) and the **precision** (determined by the **least count**, meaning the smallest division the instrument can read reliably).

**2. Length-Measuring Instruments & Least Counts**
• **Metre Rule:** Standard classroom ruler calibrated in centimetres and millimetres up to **100 cm (1.0 m)**. Its **least count is 0.1 cm (1 mm)**, giving a typical reading uncertainty of **±0.05 cm** (half the smallest division). To obtain an accurate reading: (a) keep the rule flat against the object, (b) place your eye **vertically above the scale mark** to eliminate **parallax error**, and (c) if the zero end is worn or damaged, start at a clear mark such as **1.0 cm** and subtract 1.0 cm from the final reading.
• **Vernier Callipers:** Used in laboratories and engineering workshops to measure lengths up to about **15 cm** to a much higher precision. It has three features: **lower (external) jaws** for outer diameter or thickness, **upper (internal) jaws** for the inner diameter of a hollow pipe or beaker, and a **sliding depth rod (tail)** for measuring the depth of holes or narrow tubes. Its **least count is 0.01 cm (0.1 mm)** because 10 vernier divisions equal 9 mm on the main scale (difference = 0.1 mm).
  – **Reading Formula:** **Total Reading = Main Scale Reading (MSR, immediately before the vernier zero mark) + (Vernier Coincidence × 0.01 cm)**.
• **Micrometer Screw Gauge:** Designed for **very small dimensions** such as the diameter of a thin copper wire, the thickness of a coin, a glass slide, or a stack of paper sheets. It consists of a fixed **anvil**, a movable **spindle** driven by a precision screw, a **main sleeve scale** marked in **1 mm and 0.5 mm** divisions, a rotating **thimble scale** (usually 50 equal divisions), and a **ratchet knob** that clicks to prevent over-tightening and squashing soft objects. One complete revolution advances the spindle by **0.5 mm (the pitch)**, so each thimble division equals 0.5 ÷ 50 = **0.01 mm (0.001 cm)**.
  – **Reading Formula:** **Total Reading = Sleeve Scale Reading (mm, remembering any visible 0.5 mm line!) + (Thimble Scale Reading × 0.01 mm)**.

**3. Zero Error Correction**
Before recording any experimental measurement, gently close the jaws of a vernier calliper or the anvil and spindle of a micrometer screw gauge (using the ratchet) with nothing inside:
• **No Zero Error:** Both zero marks coincide exactly.
• **Positive Zero Error:** The vernier or thimble zero mark stops **ahead of (past)** the main scale zero. Every reading taken will be **too large**, so you must **SUBTRACT** the zero error.
• **Negative Zero Error:** The vernier or thimble zero mark falls **behind (below)** the main scale zero. Every reading taken will be **too small**, so you must **ADD** the magnitude of the zero error.
*(Single rule to remember: **True Reading = Observed Reading − Zero Error**, keeping the sign of the zero error!)*

**4. Metric Prefixes & Unit Conversions**
In physics problems you must routinely convert lengths and other units into SI base units before substituting into formulas:
• **Giga (G)** = 10⁹ | **Mega (M)** = 10⁶ | **kilo (k)** = 10³
• **centi (c)** = 10⁻² | **milli (m)** = 10⁻³ | **micro (μ)** = 10⁻⁶ | **nano (n)** = 10⁻⁹
Example conversions: **1 m = 100 cm = 1,000 mm**; **1 km = 1,000 m**; **1 cm² = 10⁻⁴ m²**; **1 cm³ = 10⁻⁶ m³**.

**Worked Example 1 — Vernier Callipers with Zero Error**
*Problem:* When closed completely, the zero of a vernier calliper lies behind the main scale zero with the 8th vernier line coinciding (i.e. **negative zero error of −0.02 cm**). When measuring a metal cylinder, the main scale reads **2.4 cm** just before the vernier zero, and the **6th** vernier division aligns exactly with a main scale mark. Find the true diameter of the cylinder.
*Solution:*
1. Observed Reading = MSR + (VC × 0.01 cm) = 2.4 cm + (6 × 0.01 cm) = **2.46 cm**.
2. True Reading = Observed − Zero Error = 2.46 − (−0.02) = 2.46 + 0.02 = **2.48 cm**.

**Worked Example 2 — Micrometer Screw Gauge Reading**
*Problem:* A micrometer screw gauge has a pitch of **0.5 mm** and **50** circular divisions on its thimble. When measuring the diameter of a steel wire, the **3 mm** line and the **0.5 mm** half-division line are both visible on the sleeve, and the **28th** thimble division coincides with the datum line. Assuming zero error of **+0.03 mm**, calculate the true wire diameter.
*Solution:*
1. Sleeve Scale Reading = 3.0 mm + 0.5 mm = **3.50 mm**.
2. Thimble Reading = 28 × 0.01 mm = **0.28 mm**.
3. Observed Diameter = 3.50 + 0.28 = **3.78 mm**.
4. True Diameter = 3.78 − (+0.03) = **3.75 mm**.`,
    traps: [
      'Memorise exact least counts: **Metre rule = 1 mm (0.1 cm)**, **Vernier callipers = 0.1 mm (0.01 cm)**, **Micrometer screw gauge = 0.01 mm (0.001 cm)**.',
      'Always look closely for the **0.5 mm half-mark** on a micrometer sleeve before adding the thimble reading.',
      'For **positive zero error**, **SUBTRACT**; for **negative zero error**, **ADD** — never reverse them.',
      'Remember **1 cm² = 10⁻⁴ m²** and **1 cm³ = 10⁻⁶ m³**, not 10⁻² m²!',
    ],
  },

  'syl-ibass-physics-28': {
    title: 'Mass vs Weight & Beam Balance',
    outline: 'Definitions, units, beam vs spring balance, W = mg',
    body: `**1. Fundamental Difference Between Mass and Weight**
In everyday market conversation in Nigeria, people say "my weight is 65 kilograms." In physics, that mixes up two completely different physical quantities: **mass** and **weight**.
• **Mass (m):** Defined as the **quantity of matter contained in a body**. It is also a measure of a body’s **inertia** — its natural reluctance to start moving when at rest, or to stop or change direction when already moving. Mass is a **scalar quantity** (magnitude only, no direction), its SI unit is the **kilogram (kg)**, and it remains **constant everywhere in the universe** — whether the object sits in Lagos, on top of Mount Everest, on the Moon, or floating in deep space.
• **Weight (W):** Defined as the **gravitational force exerted on a body by the Earth** (or whatever planet/moon it rests on). By Newton’s second law, **W = m × g**, where **g** is the acceleration due to gravity (gravitational field strength). Because it is a force, weight is a **vector quantity** always acting **vertically downward** toward the centre of the planet. Its SI unit is the **newton (N)**. Because **g** varies from place to place, **weight is NOT constant**.

**2. Why g Varies Across the Earth and Space**
On Earth’s surface, **g ≈ 9.8 m/s²** (often approximated as **10 m/s²** in JAMB calculations). However, **g** is not strictly identical everywhere:
• **Latitude / Shape of the Earth:** Earth is an **oblate spheroid** — slightly flattened at the poles and bulging at the equator. Because the poles are closer to Earth’s centre of mass (and **g = GM / R²**), **g is slightly greater at the poles (~9.83 m/s²) than at the equator (~9.78 m/s²)**. In addition, Earth’s daily rotation produces a small outward centrifugal effect that reduces apparent weight slightly at the equator but is zero at the poles.
• **Altitude:** As you climb high mountains or launch satellites, distance from Earth’s centre increases and **g** decreases.
• **Other Worlds:** On the Moon, gravity is roughly **one-sixth** of Earth’s (**g_Moon ≈ 1.6 m/s²**), so an astronaut can jump much higher even though their mass has not changed.

**3. Beam Balance vs Spring Balance**
• **Beam Balance / Chemical Balance / Triple-Beam Balance:** Works on the **principle of moments** by comparing an unknown mass **m₁** against standard calibrated masses **m₂**. At balance, **m₁g = m₂g**. Because **g appears on both sides, it cancels out completely!** Therefore, a beam balance measures **mass** and gives the **exact same reading on the Earth and on the Moon**.
• **Spring Balance:** Works on **Hooke’s law**, where the extension of a coiled spring is directly proportional to the downward pulling force (**F = ke**). Because the pull is **W = mg**, the spring stretches **far less on the Moon** than on Earth. Thus a spring balance measures **weight (in newtons)**.

**4. Related Concept: Density**
Mass combined with volume gives **density (ρ = m / V)**, measured in **kg/m³** in SI units or **g/cm³** in laboratory work. Memorise the conversion: **1 g/cm³ = 1,000 kg/m³**. Pure water has a density of **1,000 kg/m³ (1 g/cm³)** at 4 °C.

**Worked Example 1 — Astronaut on Earth vs Moon**
*Problem:* An astronaut has a mass of **72 kg** on Earth. Taking **g_Earth = 10 m/s²** and **g_Moon = 1.6 m/s²**, find (a) her weight on Earth, (b) her mass on the Moon, and (c) her weight on the Moon.
*Solution:*
1. **(a) Weight on Earth:** W_E = m × g_E = 72 × 10 = **720 N**.
2. **(b) Mass on Moon:** Mass is invariant (independent of gravity) = **72 kg**.
3. **(c) Weight on Moon:** W_M = m × g_M = 72 × 1.6 = **115.2 N**.

**Worked Example 2 — Beam Balance vs Spring Balance Reading**
*Problem:* A rock is carried from Abuja to the Moon. On a **beam balance** in Abuja it balances **12 kg** of standard brass masses; on a **spring balance** it reads **120 N**. State what each instrument reads on the Moon (take g_Moon = 1.6 m/s²).
*Solution:*
1. **Beam balance:** Because **g cancels out**, it still balances **12 kg** of standard masses!
2. **Spring balance:** Measures gravitational pull **W = mg = 12 × 1.6 = 19.2 N**.`,
    traps: [
      'A **beam balance** measures **mass (kg)** and reads identically everywhere; a **spring balance** measures **weight (N)** and changes with gravity.',
      'In zero gravity (deep space), a spring balance reads **0 N**, and a beam balance cannot work at all because there is no weight pulling either pan downward.',
      'Remember **1 g/cm³ = 1,000 kg/m³** — never multiply by 100 or 10.',
      'An object weighs **slightly more at the poles** than at the equator because Earth bulges at the equator.',
    ],
  },

  'syl-ibass-physics-29': {
    title: 'Measurement of Time',
    outline: 'SI unit, stopwatch, simple pendulum period, ticker-timer',
    body: `**1. The Concept of Time & SI Standard**
**Time** is the interval separating two physical events. It is a **scalar quantity** with SI unit the **second (s)**. Common multiples include **1 minute = 60 s**, **1 hour = 3,600 s**, and **1 day = 86,400 s**. Today, the most accurate timekeeping standard is the **caesium-133 atomic clock**, which defines one second precisely from a fixed number of electromagnetic vibrations of caesium atoms.

**2. Everyday & Laboratory Time-Measuring Instruments**
• **Stopwatch and Stopclock:** Widely used in school physics labs and athletics. Analogue stopclocks read to **0.1 s or 0.2 s**, while digital stopwatches read to **0.01 s**. However, the true accuracy of hand-timed experiments is limited by **human reaction time**, which is roughly **0.15 s to 0.20 s** on both starting and stopping.
• **Simple Pendulum:** Consists of a small heavy metal bob attached to a light, inextensible string suspended from a rigid clamp. Displaced slightly to one side (**small angular amplitude, < 10°**) and released, it swings back and forth along a regular arc.
  – **One complete oscillation** is one full round trip — e.g. from the left extreme A → centre B → right extreme C → back through B → left extreme A (or crossing the centre B in the **same direction** twice).
  – **Period (T):** Time taken for **one complete oscillation** (**T = total time t ÷ number of oscillations N**).
  – **Frequency (f):** Number of complete oscillations per second (**f = 1 / T**, unit: **hertz, Hz**).
  – **Period Formula:** **T = 2π √(L / g)**, where **L** is the effective length (from point of suspension to the **centre of mass of the bob**) and **g** is acceleration due to gravity. Squaring both sides gives **T² = (4π² / g) L**. Thus a graph of **T² against L** is a straight line through the origin with slope **4π² / g**.
  – **Crucial Physical Rule:** The period depends **ONLY on length L and gravity g**. For small angles, **T is completely independent of the mass of the bob and the amplitude**!
  – **Reducing Reaction-Time Error:** Never time just 1 swing! Always time **20 or 30 complete oscillations** and divide (**T = t / 20**), because the fixed ~0.2 s human reaction error is then spread over 20 periods (0.01 s error per period).
• **Ticker-Tape Timer:** Used to study moving trolleys in the lab. An electromagnet makes a metal hammer strike carbon paper at the **Nigerian mains A.C. frequency of 50 Hz**, punching **50 dots every second** onto a moving paper tape.
  – Time between **two consecutive dots (1 dot-interval/gap)** = **1 / 50 = 0.02 s**.
  – **Uniformly spaced dots** = constant speed; **dots getting farther apart** = accelerating; **dots getting closer together** = decelerating.
• **Modern Electronic Timing (Light Gates / Photogates):** Used with data loggers to measure split-second events with zero human reaction error (e.g., falling steel balls, air-track gliders).

**Worked Example 1 — Determining g Using a Simple Pendulum**
*Problem:* A student sets a simple pendulum of length **1.00 m** swinging gently and measures **20 complete oscillations** in **40.0 s**. Calculate (a) the period T, (b) the frequency f, and (c) acceleration due to gravity g. (Take **π² = 10**.)
*Solution:*
1. **(a) Period:** T = t / N = 40.0 ÷ 20 = **2.0 s**. *(A pendulum of period 2.0 s is called a **seconds pendulum**.)*
2. **(b) Frequency:** f = 1 / T = 1 ÷ 2.0 = **0.5 Hz**.
3. **(c) Gravity g:** From T² = 4π²L / g → g = 4π²L / T² = (4 × 10 × 1.00) ÷ (2.0)² = 40 ÷ 4 = **10.0 m/s²**.

**Worked Example 2 — Ticker-Tape Timer Average Speed**
*Problem:* A trolley pulls a paper tape through a **50 Hz** ticker-timer. The distance measured between **dot 1 and dot 6** is **15.0 cm**. Calculate the average speed of the trolley in **m/s**.
*Solution:*
1. Number of **gaps (intervals)** between dot 1 and dot 6 = 6 − 1 = **5 intervals** *(NOT 6!)*.
2. Total time elapsed = 5 × 0.02 s = **0.10 s**.
3. Convert distance to metres: 15.0 cm = **0.15 m**.
4. Average speed = 0.15 ÷ 0.10 = **1.5 m/s**.`,
    traps: [
      'Doubling the **mass of a pendulum bob** does **NOT** change its period **T**. To **double T**, you must **quadruple (×4) the length L** because **T ∝ √L**.',
      'Measure pendulum length **L** from the **clamp pivot to the CENTRE of the bob** — not just the string length!',
      'On a **50 Hz ticker tape**, always count **intervals (gaps)** between dots, not the dots themselves: between dot 1 and dot 6 there are **5 gaps** (0.10 s).',
      'Counting one oscillation starts at **zero** when passing the marker, then 1, 2, 3… on each return moving in the **same direction**.',
    ],
  },

  'syl-ibass-physics-30': {
    title: 'Fundamental & Derived Physical Quantities',
    outline: '7 base quantities, derived formulas, SI unit combinations',
    body: `**1. Fundamental (Base) Quantities & Their SI Units**
Every measurable quantity in physics falls into one of two groups: **fundamental** or **derived**. **Fundamental (base) quantities** are the independent building blocks that **cannot be defined in terms of any simpler physical quantities**. There are exactly **seven** SI fundamental quantities, and JAMB expects you to know every one of them along with its unit and symbol:
1. **Length (l)** — **metre (m)**
2. **Mass (m)** — **kilogram (kg)**
3. **Time (t)** — **second (s)**
4. **Electric Current (I)** — **ampere (A)**
5. **Thermodynamic Temperature (T)** — **kelvin (K)** *(Note: NOT degree Celsius!)*
6. **Amount of Substance (n)** — **mole (mol)**
7. **Luminous Intensity (I_v)** — **candela (cd)**

Notice that in mechanics almost everything is built using only the first three (**m, kg, s**), while electricity adds **A**, heat/thermodynamics adds **K**, chemistry/atomic physics adds **mol**, and optics uses **cd**.

**2. Derived Quantities & Their Combinations**
**Derived quantities** are formed by **multiplying or dividing** fundamental quantities according to physical definitions. Many important derived units carry special names honouring famous physicists (such as newton, joule, watt, pascal, coulomb, volt, ohm), yet every single one can be expanded back into fundamental SI base units:
• **Area (L × L):** **m²** | **Volume (L³):** **m³**
• **Density (m / V):** **kg·m⁻³**
• **Speed / Velocity (s / t):** **m·s⁻¹**
• **Acceleration (Δv / t):** **m·s⁻²**
• **Force (F = ma):** **newton (N) = kg·m·s⁻²**
• **Momentum / Impulse (p = mv, J = Ft):** **kg·m·s⁻¹ = N·s**
• **Work / Energy / Heat (W = F × d):** **joule (J) = N·m = kg·m²·s⁻²**
• **Power (P = W / t):** **watt (W) = J·s⁻¹ = kg·m²·s⁻³**
• **Pressure / Stress (P = F / A):** **pascal (Pa) = N·m⁻² = kg·m⁻¹·s⁻²**
• **Frequency (f = 1 / T):** **hertz (Hz) = s⁻¹**
• **Electric Charge (Q = It):** **coulomb (C) = A·s**
• **Potential Difference / EMF (V = W / Q):** **volt (V) = J·C⁻¹ = kg·m²·s⁻³·A⁻¹**
• **Electrical Resistance (R = V / I):** **ohm (Ω) = V·A⁻¹ = kg·m²·s⁻³·A⁻²**
• **Specific Heat Capacity (c = Q / mΔθ):** **J·kg⁻¹·K⁻¹ = m²·s⁻²·K⁻¹**

**3. Why Base-Unit Reduction Helps in Exams**
Even if you forget a formula during an exam, reducing both sides to SI base units tells you immediately whether your chosen equation could possibly be right. For instance, **Force × Distance** gives (kg·m·s⁻²) × m = **kg·m²·s⁻²**, which matches **½mv²** = kg × (m·s⁻¹)² = **kg·m²·s⁻²** — confirming that work and kinetic energy share the exact same unit (**joule**).

**Worked Example 1 — Expressing Derived Units in Fundamental Units**
*Problem:* Express (a) the **watt (W)** and (b) the **pascal (Pa)** strictly in terms of **kg, m, and s**.
*Solution:*
1. **(a) Watt:** W = J / s = (N·m) / s = (kg·m·s⁻² × m) / s = **kg·m²·s⁻³**.
2. **(b) Pascal:** Pa = N / m² = (kg·m·s⁻²) / m² = **kg·m⁻¹·s⁻²**.

**Worked Example 2 — Classifying Fundamental vs Derived Quantities**
*Problem:* Separate the following list into **fundamental** and **derived** quantities: *mass, weight, electric current, electric charge, thermodynamic temperature, area, speed, amount of substance*.
*Solution:*
1. **Fundamental (4):** **mass** (kg), **electric current** (A), **thermodynamic temperature** (K), **amount of substance** (mol).
2. **Derived (4):** **weight** (force, N), **electric charge** (A·s, C), **area** (m²), **speed** (m·s⁻¹).`,
    traps: [
      '**Electric current (ampere, A)** is **FUNDAMENTAL**, whereas **electric charge (coulomb, C = A·s)** is **DERIVED** — one of JAMB’s most frequent trick pairs!',
      '**Mass (kg)** is **fundamental**, whereas **weight (N)** is a **force** and therefore **derived**.',
      'The SI base unit of temperature is the **kelvin (K)**, NOT degree Celsius (°C) or Fahrenheit (°F).',
      'Pressure (**Pa**) = **kg·m⁻¹·s⁻²**; watch the negative exponent on **m**!',
    ],
  },

  'syl-ibass-physics-31': {
    title: 'Dimensions & Dimensional Analysis',
    outline: 'M, L, T dimensions, checking equations, deriving exponents',
    body: `**1. Meaning of Dimensions**
The **dimension** of a physical quantity shows *how* it is constructed from the fundamental quantities of **Mass [M]**, **Length [L]**, and **Time [T]** (plus **[I]** for electric current and **[θ]** for temperature when needed), completely ignoring numerical constants and the specific unit system (cm vs m vs km). Dimensions are enclosed in square brackets.

**2. Essential Dimensional Formulas to Master**
You do not need to memorise blindly — derive any formula from its definition!
• **Area:** [L²] | **Volume:** [L³] | **Density (m/V):** **[ML⁻³]**
• **Velocity (s/t):** **[LT⁻¹]** | **Acceleration (v/t):** **[LT⁻²]**
• **Force (ma):** **[MLT⁻²]** | **Momentum / Impulse (mv, Ft):** **[MLT⁻¹]**
• **Work / Energy / Torque (F × d):** **[ML²T⁻²]**
• **Power (W / t):** **[ML²T⁻³]**
• **Pressure / Stress / Young’s Modulus (F / A):** **[ML⁻¹T⁻²]**
• **Frequency / Angular Velocity (1/T):** **[T⁻¹]**
• **Surface Tension (F / L) / Spring Constant (k = F / x):** **[MT⁻²]**
• **Universal Gravitational Constant G (= Fr² / m₁m₂):** [MLT⁻²][L²] / [M²] = **[M⁻¹L³T⁻²]**
• **Coefficient of Viscosity η (from F = 6πηrv):** [MLT⁻²] / ([L][LT⁻¹]) = **[ML⁻¹T⁻¹]**

**3. Dimensionless Quantities**
Quantities formed by dividing two identical quantities are pure numbers with dimensions **[M⁰L⁰T⁰] = 1** and **no units**: **strain (e/L)**, **relative density**, **refractive index (sin i / sin r)**, **coefficient of friction (μ = F/R)**, **efficiency**, **angles in radians**, and pure numbers such as **½, 2, π, sin θ, cos θ**.

**4. Principle of Homogeneity & Three Uses**
By the **principle of dimensional homogeneity**, any valid physical equation must have the **exact same dimensions in every term** separated by **=**, **+**, or **−** (you can only add metres to metres, never metres to seconds!). This yields three powerful applications:
1. **Checking Equation Correctness:** Compare LHS and RHS term by term. *(Limitation: cannot detect a wrong pure number like **2** instead of **½**!)*
2. **Finding Unknown Constant Dimensions:** Solve algebraically for **[G]**, **[η]**, **[h]**, etc.
3. **Deriving Formula Relationships:** Assume **T = k L^a g^b**, equate powers of M, L, and T on both sides, and solve the simultaneous equations for **a** and **b**.

**Worked Example 1 — Deriving the Simple Pendulum Period Formula**
*Problem:* Suppose the period **T** of a simple pendulum depends on length **L** and acceleration due to gravity **g** as **T = k L^a g^b**, where **k** is dimensionless. Use dimensional analysis to find **a** and **b**.
*Solution:*
1. Write dimensions: **[T] = [L]^a [LT⁻²]^b = [L^(a+b) T^(−2b)]**.
2. Equate powers of **T**: 1 = −2b → **b = −½**.
3. Equate powers of **L**: 0 = a + b → a = −b = **+½**.
4. Therefore **T = k L^(1/2) g^(−1/2) = k √(L / g)**. *(Experiment gives k = 2π.)*

**Worked Example 2 — Checking Homogeneity & Finding Dimensions of Viscosity**
*Problem:* (a) Verify whether **s = ut + ½at²** is dimensionally correct. (b) Find the dimensions of **η** in Stokes’ law **F = 6πηrv**.
*Solution:*
1. **(a)** [s] = **[L]**; [ut] = [LT⁻¹][T] = **[L]**; [½at²] = [LT⁻²][T²] = **[L]**. All three terms equal **[L]** → **dimensionally homogeneous!**
2. **(b)** Drop dimensionless **6π**: **[η] = [F] / ([r][v]) = [MLT⁻²] / ([L][LT⁻¹]) = [ML⁻¹T⁻¹]**.`,
    traps: [
      '**Work/Energy** and **Torque (Moment of Force)** share identical dimensions **[ML²T⁻²]** even though energy is scalar (J) and torque is vector (N·m).',
      '**Pressure, stress, and Young’s modulus** all share **[ML⁻¹T⁻²]**; **surface tension and spring constant** share **[MT⁻²]**.',
      'Dimensional analysis **cannot** tell you whether a missing constant like **½** or **2π** belongs in an equation, nor distinguish **sin θ** from **cos θ**.',
      '**Strain, refractive index, coefficient of friction (μ), and efficiency** are completely **dimensionless**!',
    ],
  },
};
