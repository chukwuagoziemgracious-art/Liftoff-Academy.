import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_1B: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-32': {
    title: 'Errors & Limitations of Experimental Measurements',
    outline: 'Systematic vs random, accuracy vs precision, % error, sig figs',
    body: `**1. Why Every Measurement Has Uncertainty**
No physical instrument is infinitely exact, and no human observer is perfectly consistent. Every measured number therefore contains a small unavoidable uncertainty (called **experimental error**). Good experimental physics means recognising the *type* of error so you know how to minimise it.

**2. Systematic Error vs Random Error**
• **Systematic Error:** A consistent bias that pushes **every single reading in the same direction** — always too high, or always too low.
  – *Common causes:* **Zero error** on a calliper, micrometer, or ammeter; a **faulty or stretched ruler**; constant **heat loss** to the surroundings in calorimetry; viewing a scale consistently from one side (**systematic parallax error**).
  – *How to reduce it:* **Repeating and averaging does NOT fix systematic error!** You must eliminate the cause — subtract the zero error, recalibrate or replace the instrument, lag the calorimeter, or correct your line of sight.
• **Random Error:** Unpredictable small scatter that causes repeated readings to fall **randomly above and below** the true value.
  – *Common causes:* Fluctuating **human reaction time**, vibrations or air currents, slight temperature drifts, and small judgement differences when estimating between two scale marks.
  – *How to reduce it:* **Take several repeated measurements under identical conditions and compute their arithmetic mean (average)**. Positive and negative fluctuations tend to cancel out!

**3. Accuracy vs Precision**
These two words have completely distinct meanings in physics:
• **Accuracy:** How close your measurement is to the **true or accepted value**. High accuracy means **low systematic error**.
• **Precision:** How tightly **repeated measurements agree with each other** (small spread). High precision means **low random error** and usually finer instrument resolution.
*Classic example:* If a standard metal bar is truly **4.80 cm** long and a student using a worn ruler repeatedly measures **5.12 cm, 5.12 cm, 5.13 cm**, those readings are **highly precise** (tightly clustered) but **inaccurate** (biased by +0.32 cm!).

**4. Quantifying & Combining Errors (Propagation Rules)**
• **Absolute Error (Δx):** **|Measured Value − True Value|** (for a single reading on an instrument, taken as **± least count** or **± ½ least count**).
• **Relative (Fractional) Error:** **Δx ÷ x**.
• **Percentage Error (%):** **(Δx ÷ x) × 100%**.
• **Adding or Subtracting (Z = A + B or A − B):** **Add absolute errors**: ΔZ = ΔA + ΔB.
• **Multiplying or Dividing (Z = A·B or A/B):** **Add percentage errors**: %ΔZ = %ΔA + %ΔB.
• **Raising to a Power (Z = Aⁿ):** **Multiply percentage error by |n|**: %ΔZ = |n| × %ΔA.
  *(Very popular JAMB rule: in **g = 4π²L / T²**, **%Δg = %ΔL + 2(%ΔT)**!)*

**5. Significant Figures (s.f.)**
• All non-zero digits count (**472** = 3 s.f.).
• Zeros **between** non-zero digits count (**205** = 3 s.f.; **1.004** = 4 s.f.).
• **Leading zeros** to the left of the first non-zero digit **NEVER** count (**0.0045** = **2 s.f.**).
• **Trailing zeros after a decimal point DO count** (**3.50** = **3 s.f.**; **0.00340** = **3 s.f.**).

**Worked Example 1 — Percentage Error in Density of a Cube**
*Problem:* A student determines the density **ρ = m / L³** of a solid metal cube. The maximum percentage error in measuring its mass **m** is **2%**, and in measuring each side length **L** is **1%**. Calculate the maximum percentage error in **ρ**.
*Solution:*
1. Volume **V = L³** → % error in V = **3 × 1% = 3%**.
2. Density **ρ = m / V** → add percentage errors: %Δρ = %Δm + %ΔV = 2% + 3% = **5%**.

**Worked Example 2 — Single Reading Percentage Uncertainty**
*Problem:* A metre rule (least count **0.1 cm**) is used to measure the length of a pencil as **20.0 cm**. Calculate the percentage uncertainty taking uncertainty as ±0.1 cm. Also state the number of significant figures in **0.00340 m**.
*Solution:*
1. Percentage error = (0.1 ÷ 20.0) × 100% = **0.5%**. *(Notice that measuring a longer object, e.g. 80.0 cm, cuts % error to 0.125%!)*
2. In **0.00340 m**, the three leading zeros are placeholders only; **3, 4, and the trailing 0** are significant → **3 significant figures**.`,
    traps: [
      '**Averaging repeated readings** reduces **random error ONLY** — it can **never** eliminate **systematic/zero error**!',
      'In **T²**, you **DOUBLE** the percentage error of **T** (**2 × %ΔT**), never square it!',
      'Even when subtracting two quantities (**A − B**), their errors **ADD** — errors never cancel out!',
      '**0.00340** has **3 significant figures** (**3, 4, 0**), not 5 and not 2.',
    ],
  },

  'syl-ibass-physics-33': {
    title: 'Position, Distance, Displacement, Speed & Velocity',
    outline: 'Scalar vs vector pairs, average speed, v-t & s-t graphs',
    body: `**1. Describing Motion: Key Kinematic Pairs**
Kinematics describes *how* bodies move without yet asking *why* (forces come later). Always keep the **scalar** and **vector** pairs clearly separated:
• **Position:** Location of an object measured relative to a chosen origin (reference point), specified by distance and direction.
• **Distance (scalar, m):** The **total actual length of path** travelled by an object. It only ever increases or stays constant — it is never negative.
• **Displacement (vector, m):** The **shortest straight-line change in position** measured directly from the **starting point to the finishing point**, including direction. If a runner completes one full lap around a **400 m circular track** and returns to the start line, **distance = 400 m** but **displacement = 0 m**!
• **Speed (scalar, m/s):** Rate of covering distance (**Speed = Distance ÷ Time**). **Average Speed = Total Distance ÷ Total Time** (never simply average two speeds unless the **times** spent at each speed are identical!).
• **Velocity (vector, m/s):** Rate of change of displacement (**Velocity = Displacement ÷ Time**) — i.e. speed in a specified direction. Because velocity is a vector, an object moving around a circle at a **constant speed of 10 m/s** has a **continuously changing velocity** (direction changes!) and is therefore **accelerating**!
• **Acceleration (vector, m/s²):** Rate of change of velocity: **a = (v − u) ÷ t**. Negative acceleration when slowing down is called **deceleration** or **retardation**.

**2. Essential Unit Conversion Shortcut**
Problems frequently mix km/h and m/s. Since **1 km = 1,000 m** and **1 h = 3,600 s**:
• **km/h → m/s:** divide by **3.6** (multiply by **5/18**).
• **m/s → km/h:** multiply by **3.6** (multiply by **18/5**).
Quick mental benchmarks: **36 km/h = 10 m/s** | **72 km/h = 20 m/s** | **108 km/h = 30 m/s**.

**3. Interpreting Motion Graphs (High-Yield JAMB!)**
• **Displacement–Time (s–t) Graph:**
  – **Gradient (slope, Δs / Δt) = Velocity**.
  – Horizontal flat line → **object at rest** (v = 0).
  – Straight sloped line → **uniform (constant) velocity**.
  – Curved line getting steeper → **accelerating**; getting flatter → **decelerating**.
  – Negative slope → moving **back toward the origin** (opposite direction).
• **Velocity–Time (v–t) Graph:**
  – **Gradient (slope, Δv / Δt) = Acceleration** (positive = speeding up; zero flat line = constant velocity; negative = decelerating).
  – **Area under the graph (between curve and time axis) = Total Distance / Displacement**! Split shapes into triangles (**½bh**), rectangles (**bh**), or trapeziums (**½(a + b)h**). *(For displacement, area below the t-axis is negative; for total distance, add all areas positively!)*

**Worked Example 1 — Classic Average Speed Trap**
*Problem:* A commercial bus travels **60 km** from Abeokuta to Ibadan at **30 km/h**, then returns the exact same **60 km** at **60 km/h**. Calculate (a) the average speed and (b) the average velocity for the entire round trip.
*Solution:*
1. Time going = 60 ÷ 30 = **2.0 h**; time returning = 60 ÷ 60 = **1.0 h** → **Total time = 3.0 h**.
2. Total distance = 60 + 60 = **120 km**.
3. **(a) Average speed** = Total Distance ÷ Total Time = 120 ÷ 3.0 = **40 km/h** *(NOT 45 km/h!)*.
4. **(b) Average velocity** = Total Displacement ÷ Total Time = 0 ÷ 3.0 = **0 km/h** (returned to starting point!).

**Worked Example 2 — Reading a Velocity–Time Graph**
*Problem:* A BRT bus accelerates uniformly from rest to **20 m/s** in **10 s**, travels at constant **20 m/s** for **20 s**, then brakes uniformly to rest in **5 s**. Find (a) the acceleration during the first 10 s, (b) the deceleration during the last 5 s, and (c) the total distance travelled.
*Solution:*
1. **(a)** a = (20 − 0) ÷ 10 = **+2 m/s²**.
2. **(b)** a = (0 − 20) ÷ 5 = **−4 m/s²** (deceleration = **4 m/s²**).
3. **(c)** The v–t graph forms a **trapezium**: total base = 10 + 20 + 5 = **35 s**, top parallel side = **20 s**, height = **20 m/s**. Area = ½(35 + 20) × 20 = 55 × 10 = **550 m**.`,
    traps: [
      'Gradient of **s–t graph = velocity**; gradient of **v–t graph = acceleration**; **area under v–t graph = distance/displacement**!',
      'Average speed is **Total Distance ÷ Total Time** — **never** take **(v₁ + v₂)/2** when the **distances** are equal instead of the times!',
      'Returning to your starting point makes **displacement = 0** and **average velocity = 0**, even though total distance and average speed are positive.',
      'Moving in a circle at steady speed **DOES** involve acceleration because the **direction of velocity** changes continuously.',
    ],
  },

  'syl-ibass-physics-34': {
    title: 'Scalars & Vectors (Resultants & Resolution)',
    outline: 'Examples, triangle/parallelogram laws, components, equilibrant',
    body: `**1. Scalars vs Vectors**
• **Scalar Quantities:** Completely specified by **magnitude (size) and unit ONLY** — they follow ordinary arithmetic addition (4 kg + 3 kg = 7 kg). Examples: **mass, length, distance, speed, time, area, volume, density, temperature, work, energy, power, pressure, electric charge, electric current, potential difference (voltage), resistance**.
• **Vector Quantities:** Require **BOTH magnitude AND direction** — they follow geometric vector addition rules. Examples: **displacement, velocity, acceleration, force, weight, momentum, impulse, torque (moment), gravitational field, electric field, magnetic field**.

**2. Resultant of Two Vectors (Magnitudes P and Q, Angle θ Between Tails)**
The **resultant (R)** is the single vector that produces the **exact same effect** as all the original vectors acting together:
• **Same direction (θ = 0°):** Maximum resultant **R_max = P + Q**.
• **Opposite directions (θ = 180°):** Minimum resultant **R_min = |P − Q|**. *(For any two vectors, their resultant always lies between |P − Q| and P + Q!)*
• **Perpendicular (θ = 90°):** By Pythagoras’ theorem, **R = √(P² + Q²)**, at angle **tan α = Q / P** relative to P.
• **Parallelogram Law of Vectors (Any Angle θ):** Represent P and Q as adjacent sides of a parallelogram drawn tail-to-tail. The diagonal from the common tail gives the resultant magnitude:
  **R = √(P² + Q² + 2PQ cos θ)**
  *(Notice the **PLUS sign (+2PQ cos θ)** because θ is the angle between the tails!)*
• **Triangle Law of Vectors:** Draw vectors head-to-tail; the closing side drawn from the **first tail to the last head** is the resultant **R**.
• **Equilibrant:** The single vector equal in **magnitude** to the resultant **R** but acting in the **exact opposite direction (180°)**, bringing the system into equilibrium (**R + E = 0**).

**3. Resolution of Vectors into Perpendicular Components**
A single force **F** inclined at angle **θ** to the horizontal can be split ("resolved") into two independent perpendicular components:
• **Horizontal (adjacent) component:** **F_x = F cos θ**
• **Vertical (opposite) component:** **F_y = F sin θ**
Check: √(F_x² + F_y²) = √[F²(cos²θ + sin²θ)] = **F**.
To combine **three or more** coplanar vectors: (1) resolve every vector into its x- and y-components (keeping **+** for right/up and **−** for left/down), (2) sum **ΣF_x** and **ΣF_y**, (3) compute **R = √(ΣF_x² + ΣF_y²)** and direction **tan α = |ΣF_y| / |ΣF_x|**.

**Worked Example 1 — Parallelogram Law at 60°**
*Problem:* Two forces of **5 N** and **8 N** act simultaneously from a point at an angle of **60°** to each other. Calculate the magnitude of their resultant (cos 60° = 0.5). Also state the minimum and maximum possible resultants for these two forces.
*Solution:*
1. R = √(P² + Q² + 2PQ cos θ) = √(5² + 8² + 2(5)(8)(0.5)) = √(25 + 64 + 40) = √129 ≈ **11.36 N**.
2. Minimum resultant (180°) = 8 − 5 = **3 N**; Maximum resultant (0°) = 8 + 5 = **13 N**. *(Any angle between 0° and 180° gives a resultant strictly between 3 N and 13 N!)*

**Worked Example 2 — Resolving an Inclined Pulling Force**
*Problem:* A student pulls a heavy wooden crate along a level floor with a rope applying **100 N** inclined at **60°** above the horizontal. Calculate (a) the effective horizontal pulling force and (b) the upward lifting force reducing contact pressure on the floor. (cos 60° = 0.5, sin 60° = 0.866)
*Solution:*
1. **(a) Horizontal component:** F_x = 100 cos 60° = 100 × 0.5 = **50 N**.
2. **(b) Vertical component:** F_y = 100 sin 60° = 100 × 0.866 = **86.6 N** upward.`,
    traps: [
      '**Pressure, electric current, energy, and voltage** are **SCALARS** (even though current has an arrow in diagrams!), whereas **weight, momentum, and torque** are **VECTORS**.',
      'Parallelogram law uses **+2PQ cos θ** (PLUS sign!), not −2PQ cos θ.',
      'The **equilibrant** has the **same magnitude** as the resultant **R**, pointed **180° opposite**.',
      'Memorise **3–4–5**, **6–8–10**, and **5–12–13** right triangles for instant mental solutions without a calculator!',
    ],
  },

  'syl-ibass-physics-36': {
    title: 'Relative Motion & Types of Forces',
    outline: 'Relative velocity, contact vs field forces, lifts/elevators',
    body: `**1. Relative Velocity**
All motion is measured relative to an observer (frame of reference). The **relative velocity of A with respect to B** is the velocity A appears to have when viewed by an observer sitting on B:
**v_AB = v_A − v_B** *(vector subtraction!)*
• **Moving in the SAME direction:** **subtract magnitudes**. If a car at **80 km/h east** overtakes a lorry at **60 km/h east**, the lorry driver sees the car pull ahead at only **20 km/h east**.
• **Moving in OPPOSITE directions:** **add magnitudes**. Two buses approaching each other along the Lagos–Ibadan expressway at **70 km/h** and **50 km/h** close the gap between them at **120 km/h**!
• **Perpendicular motion (crossing a river):** A boat aimed straight across a river of width **d** at still-water speed **v_b** while swept downstream by current **v_c** travels diagonally across at resultant speed **v = √(v_b² + v_c²)**. Notice the crucial fact: the **time to cross depends ONLY on width ÷ v_b** (independent of the current speed, though the boat drifts downstream by **v_c × t**!).

**2. Classification of Forces: Contact vs Field Forces**
A **force** is any push or pull capable of changing a body’s state of rest, speed, direction, or shape (SI unit: **newton, N**).
• **Contact Forces (require physical touching between bodies):**
  – **Friction:** Opposes relative sliding between surfaces.
  – **Normal Reaction:** Perpendicular support push from a surface.
  – **Tension:** Pulling force along a taut rope, wire, or cable.
  – **Upthrust (Buoyancy):** Upward push exerted by a liquid or gas on immersed objects.
  – **Air Resistance (Drag) & Viscous Force:** Fluid resistance opposing motion.
  – **Elastic / Spring Force** and direct **Applied Push/Pull**.
• **Field (Non-Contact) Forces (act across empty space without touching):**
  – **Gravitational Force:** Always attractive; acts between all masses.
  – **Electrostatic (Electric) Force:** Attractive or repulsive between electric charges.
  – **Magnetic Force:** Acts between magnets or moving charges.
  – **Nuclear Forces (Strong & Weak):** Very short-range forces acting inside the atomic nucleus.

**3. Apparent Weight Inside a Lift (Elevator)**
A bathroom scale does **not** actually measure your true weight **mg** — it measures the **normal reaction force (R)** pushing upward on your feet! By Newton’s 2nd law (**ΣF = ma**) for a passenger of mass **m** in a lift with acceleration **a**:
• **At rest or moving at constant velocity (a = 0):** **R = mg** (normal reading!).
• **Accelerating UPWARD (or decelerating downward):** R − mg = ma → **R = m(g + a)** (**feels HEAVIER**!).
• **Accelerating DOWNWARD (or decelerating upward):** mg − R = ma → **R = m(g − a)** (**feels LIGHTER**!).
• **Free fall (cable snaps, a = g downward):** R = m(g − g) = **0 N** (**apparent weightlessness**!).

**Worked Example 1 — Trains Passing in Opposite Directions**
*Problem:* Two trains of lengths **100 m** and **150 m** approach each other on parallel tracks at **20 m/s** and **30 m/s** respectively. How long do they take to pass each other completely?
*Solution:*
1. Opposite directions → relative speed **v_rel = 20 + 30 = 50 m/s**.
2. Total distance to clear nose-to-tail = 100 + 150 = **250 m**.
3. Time taken = 250 ÷ 50 = **5.0 s**.

**Worked Example 2 — Apparent Weight in a Moving Lift**
*Problem:* A **60 kg** man stands on a weighing scale inside an elevator (**g = 10 m/s²**). Find the scale reading when the elevator (a) accelerates **upward at 2 m/s²**, (b) descends at a **constant speed of 3 m/s**, and (c) accelerates **downward at 2 m/s²**.
*Solution:*
1. **(a) Accelerating upward:** R = m(g + a) = 60(10 + 2) = **720 N**.
2. **(b) Constant speed (a = 0):** R = mg = 60 × 10 = **600 N**.
3. **(c) Accelerating downward:** R = m(g − a) = 60(10 − 2) = **480 N**.`,
    traps: [
      'Moving **opposite** → **ADD** speeds; moving **same direction** → **SUBTRACT** speeds.',
      'A lift moving downward at **CONSTANT velocity** has **a = 0**, so the scale still reads your normal **mg**!',
      '**Friction, tension, and upthrust** are **contact forces**; **gravity, electric, and magnetic** forces are **field (non-contact) forces**.',
      'A boat crossing a river **straight across** reaches the other bank in the **minimum time (width ÷ v_boat)** even though it lands downstream.',
    ],
  },

  'syl-ibass-physics-37': {
    title: 'Equations of Uniformly Accelerated Linear Motion',
    outline: 'Four SUVAT equations, vertical free fall, stopping distance',
    body: `**1. The Four Kinematic (SUVAT) Equations**
When a body moves along a **straight line** with **CONSTANT (uniform) acceleration a**, five variables describe its motion: **u** (initial velocity), **v** (final velocity), **a** (acceleration), **s** (displacement), and **t** (time). Always list your knowns, identify the missing quantity, and choose the equation that omits it:
1. **v = u + at** *(omits **s** — derived straight from a = (v − u)/t)*
2. **s = ½(u + v)t** *(omits **a** — average velocity × time)*
3. **s = ut + ½at²** *(omits **v** — substitute eq. 1 into eq. 2)*
4. **v² = u² + 2as** *(omits **t** — eliminate t between eq. 1 and eq. 2)*

*(Warning: These equations are strictly **invalid** if acceleration is changing!)*

**2. Essential Problem-Solving Keyword Translations**
• *"Starts from rest"* → **u = 0 m/s**.
• *"Comes to rest / stops"* → **v = 0 m/s**.
• *"Brakes / decelerates / retards at 5 m/s²"* → **a = −5 m/s²**.
• *"Uniform / constant velocity"* → **a = 0**, so **s = ut**.
• *"Dropped / released freely"* → **u = 0**, **a = +g** downward.
• *"Thrown vertically upward"* → choosing upward as **+**, **a = −g** throughout the entire flight! At **maximum height**, instantaneous velocity **v = 0**.
  – Time to reach maximum height: **t_up = u / g**.
  – Total time of flight (back to launch level): **T = 2u / g**.
  – Maximum height reached: **H = u² / (2g)**.

**3. Free Fall & Galileo’s Symmetry**
Neglecting air resistance, **all objects regardless of mass fall with the exact same constant acceleration g ≈ 9.8 or 10 m/s²**! This is proven by the **guinea-and-feather tube experiment**: inside a normal air-filled tube, the light feather flutters behind because of air drag; once air is pumped out to create a **vacuum**, a heavy coin and a delicate feather dropped together strike the bottom at the **exact same instant**. Furthermore, a ball thrown straight up takes the **same time going up as coming down** and passes every height with the **same speed** going down as it had going up.

**4. Braking (Stopping) Distance Law**
When a driver brakes with constant deceleration **−a** to rest (v = 0), **0 = u² − 2as → s = u² / (2a)**. Notice that **stopping distance is proportional to speed squared (s ∝ u²)**! Doubling a car’s speed from 40 km/h to 80 km/h **quadruples (×4)** its braking distance — a vital road-safety principle.

**Worked Example 1 — Emergency Braking Distance**
*Problem:* A car travelling at **72 km/h** brakes uniformly at **−5 m/s²** until it comes to a halt. Calculate (a) its stopping distance and (b) the time taken to stop.
*Solution:*
1. First convert **u = 72 km/h ÷ 3.6 = 20 m/s**. Given: **u = 20, v = 0, a = −5**.
2. **(a) Stopping distance:** Use **v² = u² + 2as** → 0 = 20² + 2(−5)s → 10s = 400 → **s = 40 m**.
3. **(b) Stopping time:** Use **v = u + at** → 0 = 20 − 5t → **t = 4.0 s**.

**Worked Example 2 — Ball Thrown Vertically Upward**
*Problem:* A stone is thrown straight upward with an initial speed of **30 m/s** (**g = 10 m/s²**, ignoring air resistance). Calculate (a) the maximum height reached, (b) the total time in the air before returning to the thrower’s hand, and (c) its height **1.0 s** after launch.
*Solution:*
1. **(a) H = u² / (2g)** = 30² ÷ (2 × 10) = 900 ÷ 20 = **45 m**.
2. **(b) T = 2u / g** = (2 × 30) ÷ 10 = **6.0 s** (3 s rising, 3 s falling).
3. **(c) s = ut − ½gt²** = (30 × 1) − ½(10)(1²) = 30 − 5 = **25 m** above the hand.`,
    traps: [
      'At the **very top** of a vertical throw, **velocity v = 0**, **NOT acceleration**! Acceleration due to gravity **g = 10 m/s² downward** never switches off.',
      'Doubling speed **quadruples (×4)** stopping distance (**s ∝ u²**), not doubles it!',
      'Always convert **km/h to m/s (÷ 3.6)** before using SUVAT equations.',
      'Sign consistency matters: if upward is positive (**+**), then **g = −10 m/s²** during BOTH ascent AND descent.',
    ],
  },
};
