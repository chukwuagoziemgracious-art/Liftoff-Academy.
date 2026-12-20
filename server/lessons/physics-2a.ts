import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_2A: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-41': {
    title: 'Simple Harmonic Motion (SHM)',
    outline: 'a = −ω²x, T = 2π√(L/g), spring period, energy exchange',
    body: `**1. Defining Condition of Simple Harmonic Motion**
Many physical systems oscillate back and forth about a resting (mean/equilibrium) position: a swinging pendulum, a mass hanging on a coiled spring, a plucked guitar string, or a floating cork bobbing on water. **Simple Harmonic Motion (SHM)** is the special type of periodic motion defined by one exact mathematical law:
*The acceleration (and restoring force) of the body is **directly proportional to its displacement from the equilibrium position** and is **always directed TOWARD the equilibrium position**.*
**a = −ω²x**
Here **x** is displacement from the centre, **ω = 2πf = 2π / T** is angular frequency (rad/s), and the **minus sign (−)** tells us acceleration always points **opposite** to displacement (pulling the body back home).

**2. Key Displacement, Velocity & Acceleration Equations**
Let **A** be the **amplitude** (maximum displacement on either side of the centre):
• **Period (T)** = time for 1 complete cycle = **1 / f = 2π / ω**.
• **Velocity at displacement x:** **v = ±ω √(A² − x²)**.
  – At **equilibrium (centre, x = 0):** **v_max = ωA** (**fastest!**).
  – At **extreme ends (x = ±A):** **v = 0** (stops momentarily to reverse direction!).
• **Acceleration at displacement x:** **a = −ω²x**.
  – At **equilibrium (x = 0):** **a = 0** (zero net force!).
  – At **extreme ends (x = ±A):** **a_max = ω²A** (largest restoring pull!).
• **Period of a Simple Pendulum:** **T = 2π √(L / g)** *(depends on **length L and gravity g**, NOT bob mass!)*.
• **Period of a Loaded Helical Spring:** **T = 2π √(m / k)** *(where **k** is spring constant in N/m — depends on **m and k**, **NOT g**, so it oscillates at the exact same period on the Moon!)*.

**3. Energy Transformation in SHM**
Ignoring air resistance and friction (undamped SHM), **total mechanical energy E** stays constant at every point in the oscillation:
**E = KE + PE = ½mω²A² = ½kA²** (note energy scales with **amplitude squared**!).
• At the **centre (x = 0):** **KE = MAX**, **PE = 0**.
• At the **extreme ends (x = ±A):** **PE = MAX**, **KE = 0**.
• Between centre and extremes, KE and PE continuously convert back and forth into each other. *(At **x = A / √2**, KE = PE = ½E!)*

**4. Damping & Resonance**
In real life, air resistance gradually shrinks amplitude (**damped oscillation**). Driving a system with an external periodic force whose frequency equals the system’s **natural frequency** produces **resonance** — amplitude builds up dramatically (helpful in radio tuning and musical instruments; dangerous in bridges and shaking machinery!).

**Worked Example 1 — Vertical Spring Oscillator**
*Problem:* A **0.4 kg** mass hangs from a light helical spring of force constant **k = 10 N/m**. It is pulled down slightly and released. Taking **π = 3.14**, calculate (a) its period of oscillation **T** and (b) its angular frequency **ω** and frequency **f**.
*Solution:*
1. **(a) Period:** T = 2π √(m / k) = 2(3.14) × √(0.4 ÷ 10) = 6.28 × √0.04 = 6.28 × 0.2 = **1.256 s**.
2. **(b) Frequency:** f = 1 / T = 1 ÷ 1.256 ≈ **0.80 Hz**. Angular frequency **ω = √(k/m) = √25 = 5.0 rad/s**.

**Worked Example 2 — Maximum Speed & Acceleration in SHM**
*Problem:* A particle executes SHM with amplitude **5.0 cm** and angular frequency **4.0 rad/s**. Calculate (a) its maximum speed **v_max**, (b) its maximum acceleration **a_max**, and (c) its speed when displaced **3.0 cm** from the centre.
*Solution:*
1. First convert amplitude to metres: **A = 0.05 m**, **x = 0.03 m**.
2. **(a) v_max = ωA** = 4.0 × 0.05 = **0.20 m/s**.
3. **(b) a_max = ω²A** = (4.0)² × 0.05 = 16 × 0.05 = **0.80 m/s²**.
4. **(c) v = ω√(A² − x²)** = 4.0 × √(0.05² − 0.03²) = 4.0 × 0.04 = **0.16 m/s**. *(3–4–5 triangle shortcut!)*`,
    traps: [
      'At the **mean (centre) position**: **velocity & KE are MAX**, while **acceleration, force & PE are ZERO**!',
      'At the **extreme ends**: **velocity & KE are ZERO**, while **acceleration, force & PE are MAX**!',
      'A **spring oscillator** period depends on **m and k** (NOT **g**); a **simple pendulum** depends on **L and g** (NOT **m**)!',
      'Always convert amplitude from **cm to m** before computing **v_max** or **a_max** in SI units.',
    ],
  },

  'syl-ibass-physics-42': {
    title: 'Gravitational Field, Weight & Escape Velocity',
    outline: 'Newton’s law, g = GM/R², potential, escape velocity, orbits',
    body: `**1. Newton’s Law of Universal Gravitation**
Every object in the universe attracts every other object along the line joining their centres. *The gravitational force of attraction between two point masses is **directly proportional to the product of their masses** and **inversely proportional to the square of the distance between their centres***:
**F = G (m₁m₂) / r²**
where **G = 6.67 × 10⁻¹¹ N·m²·kg⁻²** is the Universal Gravitational Constant (same everywhere in the universe!). Because of the **inverse-square law (1 / r²)**, doubling the distance cuts the force to **¼**, and tripling the distance cuts it to **1/9**.

**2. Gravitational Field Strength (g) & Potential (V)**
A **gravitational field** is the region of space around any mass where another mass experiences a gravitational pull.
• **Gravitational Field Intensity (g):** Force per unit mass placed at a point: **g = F / m = GM / r²** (unit: **N/kg**, identical to **m/s²**).
  – At Earth’s surface (radius **R**): **g₀ = GM / R² ≈ 9.8 m/s²**.
  – At altitude **h** above the surface (total distance from centre = **R + h**): **g_h = g₀ [R / (R + h)]²**.
• **Gravitational Potential (V):** Work done in bringing a **unit mass (1 kg)** from **infinity** to that point in the field:
  **V = −GM / r** *(unit: **J/kg**, **scalar**!)*.
  Notice potential is **always negative**, rising toward its **maximum value of zero at infinity** (because gravity is strictly attractive — work must be done *by us* to escape to infinity!).

**3. Satellite Orbits & Escape Velocity**
• **Orbital Speed (v_o):** For a satellite orbiting close to a planet’s surface (radius R), gravity supplies centripetal force: GMm / R² = mv_o² / R →
  **v_o = √(GM / R) = √(gR)** *(near Earth, v_o ≈ **7.9 km/s**)*.
• **Geostationary (Parking) Satellite:** Orbits directly above the **equator** in the **same west-to-east direction** as Earth’s spin with a period of **exactly 24 hours**, so it appears permanently fixed above one spot on Earth (used for satellite TV, telecoms, and weather forecasting).
• **Escape Velocity (v_e):** Minimum launch speed required for an object to leave a planet’s gravitational field permanently without falling back (neglecting air drag). Setting launch KE = magnitude of surface gravitational PE: ½mv_e² = GMm / R →
  **v_e = √(2GM / R) = √(2gR) = √2 × v_o**.
  On Earth, **v_e ≈ 11.2 km/s**! Notice the rocket’s mass **m cancels out** — a pebble and a spacecraft require the exact same escape velocity!

**Worked Example 1 — Inverse-Square Law at Altitude**
*Problem:* Two heavy lead spheres attract each other with a force of **160 N** when their centres are **2 m** apart. (a) What is the force when moved to **4 m** apart? (b) If Earth’s surface gravity is **10 m/s²**, what is **g** at an altitude **h = R** (one Earth radius above the surface)?
*Solution:*
1. **(a)** Doubling separation (2 m → 4 m) divides force by **2² = 4**: F = 160 ÷ 4 = **40 N**.
2. **(b)** Distance from Earth’s centre is **R + R = 2R** → **g_h = 10 × (R / 2R)² = 10 ÷ 4 = 2.5 m/s²** *(NOT 5 m/s²!)*.

**Worked Example 2 — Calculating Earth’s Escape Velocity**
*Problem:* Given **g = 10 m/s²** and Earth’s radius **R = 6.4 × 10⁶ m**, calculate (a) the orbital speed of a low-Earth satellite and (b) the escape velocity from Earth.
*Solution:*
1. **(a) v_o = √(gR)** = √(10 × 6.4 × 10⁶) = √(6.4 × 10⁷) = **8.0 × 10³ m/s (8.0 km/s)**.
2. **(b) v_e = √2 × v_o** = 1.414 × 8.0 km/s ≈ **11.3 km/s**.`,
    traps: [
      '**Escape velocity is independent of the object’s mass** — only planet mass **M** and radius **R** (or **g** and **R**) matter!',
      'At an altitude **h = R** above the surface, distance from the **centre** is **2R**, so **g** drops to **g₀ / 4**, NOT g₀ / 2!',
      '**v_e = √2 × v_o** (escape speed is ~1.414 times orbital speed, **11.2 km/s vs 7.9 km/s** on Earth).',
      'A **geostationary satellite** must orbit directly above the **equator**, from **west to east**, with a period of **24 hours**.',
    ],
  },

  'syl-ibass-physics-44': {
    title: 'Moments, Torque & Principle of Moments',
    outline: 'Moment = F×d, clockwise = anticlockwise, couple & torque',
    body: `**1. Turning Effect of a Force (Moment of a Force)**
A force does not only push or pull objects in straight lines — applied away from a pivot (fulcrum), it also makes objects **turn or rotate**. Think of opening a door: pushing near the handle turns it easily, whereas pushing near the hinges takes huge effort.
The **moment (torque) of a force** about a pivot is defined as the **product of the force and the perpendicular distance from the pivot to the line of action of the force**:
**Moment = F × d⊥** *(SI unit: **newton-metre, N·m**; vector — either **clockwise [CW]** or **anticlockwise [ACW]**)*.
If a force is inclined at angle **θ** to a rod of length **L**, only the perpendicular component counts: **Moment = F L sin θ**.

**2. The Principle of Moments**
*When a rigid body is in **rotational equilibrium**, the **sum of clockwise moments** about any chosen pivot equals the **sum of anticlockwise moments** about that same pivot:*
**ΣM_CW = ΣM_ACW**.
In addition, for **vertical equilibrium** on supports: **Sum of upward forces = Sum of downward forces**.
**Crucial exam tip for uniform rods & metre rules:** A **uniform** bar has its weight distributed evenly, so its entire weight **W** acts vertically downward right at its **exact midpoint** (the **50 cm mark** on a 100 cm metre rule!). Always draw that arrow when the rule is pivoted off-centre!

**3. Couple & Torque**
A **couple** consists of **two equal, parallel, and opposite forces** whose lines of action **do not coincide** (they are separated by a perpendicular distance **d**). Examples: turning a car steering wheel with both hands, unscrewing a bottle cap, or turning a water tap. Because the two forces are equal and opposite, their **net linear force is zero** — a couple produces **pure rotation only**!
**Torque (Moment) of a Couple = Magnitude of ONE force × Perpendicular distance between the two forces (F × d)**.

**Worked Example 1 — Finding the Weight of a Uniform Metre Rule**
*Problem:* A uniform metre rule is balanced horizontally on a knife-edge placed at the **30 cm mark** by hanging a **40 N** mass at the **10 cm mark**. Calculate (a) the weight **W** of the metre rule and (b) the upward reaction force exerted by the knife-edge.
*Solution:*
1. The rule’s weight **W** acts downward at its midpoint (**50 cm**). Distance of **W** to the right of pivot = 50 − 30 = **20 cm** (causes a **clockwise** moment).
2. The **40 N** force hangs to the left of pivot at distance = 30 − 10 = **20 cm** (causes an **anticlockwise** moment).
3. **(a)** Principle of Moments: 40 × 20 = W × 20 → **W = 40 N**.
4. **(b)** Upward reaction = sum of downward forces = 40 + 40 = **80 N**.

**Worked Example 2 — Simply Supported Bridge Beam**
*Problem:* A uniform wooden plank **4.0 m** long weighing **100 N** rests horizontally on two concrete supports placed at its ends **A** and **B**. A boy weighing **60 N** stands **1.0 m** from end **A**. Calculate the upward reaction forces **R_A** and **R_B** at the two supports.
*Solution:*
1. The plank’s own weight (**100 N**) acts at its midpoint (**2.0 m** from A).
2. Take moments about **A** (so **R_A** has zero distance and disappears!):
   Anticlockwise = Clockwise → **R_B × 4.0 = (60 × 1.0) + (100 × 2.0) = 60 + 200 = 260** → **R_B = 65 N**.
3. Total upward = Total downward → **R_A + R_B = 100 + 60 = 160 N** → **R_A = 160 − 65 = 95 N**. *(Notice A carries more load because the boy stands closer to A!)*`,
    traps: [
      'A **uniform** metre rule’s weight ALWAYS acts at the **50 cm mark** — never forget it when the pivot is shifted off-centre!',
      'Always use **perpendicular distance** from the pivot to the line of action of the force, never a slanted beam length.',
      'Write the unit of moment as **N·m** — **never "joule (J)"**, even though both equal N×m! Joules are strictly reserved for work/energy.',
      'For a **couple**, multiply **ONE force** by the **full perpendicular distance between the two forces** (do not multiply by 2F!).',
    ],
  },

  'syl-ibass-physics-45': {
    title: 'Equilibrium of Rigid Bodies & Resolution of Forces',
    outline: 'Static vs dynamic, 2 conditions, Lami’s rule, triangle of forces',
    body: `**1. Static vs Dynamic Equilibrium**
A body is in **equilibrium** when it experiences **zero linear acceleration** and **zero rotational acceleration**. There are two types:
• **Static Equilibrium:** The body is completely **at rest** (e.g., a parked car, a signboard hanging from two chains).
• **Dynamic Equilibrium:** The body is **moving at a constant velocity** in a straight line (e.g., a car cruising at steady 80 km/h on a flat road where engine thrust equals drag, or a raindrop falling at **terminal velocity**!).

**2. Two Necessary & Sufficient Conditions for Complete Equilibrium**
For any rigid body subject to coplanar forces to be in equilibrium, **BOTH** conditions must hold simultaneously:
1. **Translational Equilibrium (No sliding/accelerating):** The vector sum of all forces is zero → **ΣF_x = 0** (left = right) AND **ΣF_y = 0** (up = down).
2. **Rotational Equilibrium (No spinning/toppling):** The algebraic sum of moments about **any point** is zero → **ΣM_CW = ΣM_ACW**.
*(Why do we need both? A **couple** has ΣF = 0 yet STILL spins furiously because ΣM ≠ 0!)*

**3. Three Coplanar Forces in Equilibrium**
When exactly **three coplanar forces** hold a body in equilibrium, two powerful geometric rules apply:
• Their lines of action must either be **parallel** OR **pass through a single common point (concurrent)** — otherwise they create a net turning moment!
• When drawn **head-to-tail**, the three force vectors form a **closed triangle of forces** (zero resultant!).
• **Lami’s Theorem (Sine Rule for 3 Concurrent Forces):** If three forces **F₁, F₂, F₃** act at a point in equilibrium with **α, β, γ** being the angles **directly opposite** F₁, F₂, F₃ respectively:
  **F₁ / sin α = F₂ / sin β = F₃ / sin γ**.

**4. Forces on an Inclined Plane (Angle θ to Horizontal)**
For a block of weight **W = mg** sitting on a slope inclined at angle **θ**, resolve **W** parallel and perpendicular to the plane:
• **Component pulling DOWN the slope:** **W_∥ = mg sin θ**.
• **Component pressing INTO the slope (balanced by normal reaction N):** **N = mg cos θ**.

**Worked Example 1 — Traffic Light Suspended by Two Cables**
*Problem:* A **100 N** traffic light hangs symmetrically from two taut cables, each making an angle of **30°** with the horizontal beam above. Calculate the tension **T** in each cable. (sin 30° = 0.5)
*Solution:*
1. Horizontal equilibrium: left and right components **T cos 30°** cancel each other automatically.
2. Vertical equilibrium (ΣF_y = 0): Total upward pull = downward weight → **T sin 30° + T sin 30° = 100**.
3. 2T(0.5) = 100 → **T = 100 N**. *(Notice that flattening the cables to a tiny angle makes tension shoot far higher than 100 N — why power lines always sag slightly!)*

**Worked Example 2 — Block Held on a Smooth Inclined Plane**
*Problem:* A **50 N** block rests in equilibrium on a frictionless wooden ramp inclined at **30°** to the horizontal, held by a string running parallel up the slope. Find (a) the string tension **T** and (b) the normal reaction **N** from the ramp. (sin 30° = 0.5, cos 30° = 0.866)
*Solution:*
1. **(a) Parallel to slope:** T = W sin 30° = 50 × 0.5 = **25 N**.
2. **(b) Perpendicular to slope:** N = W cos 30° = 50 × 0.866 = **43.3 N**.`,
    traps: [
      'A skydiver or raindrop falling at **constant terminal velocity** IS in **dynamic equilibrium** (ΣF = 0, weight = air drag)!',
      'On an inclined plane at angle **θ**: down-slope component = **mg sin θ**; normal force = **mg cos θ** — never swap sin and cos!',
      'Zero resultant force (**ΣF = 0**) alone does **NOT** guarantee equilibrium — a **couple** has zero net force yet still rotates!',
      'In **Lami’s theorem**, each force is divided by the sine of the angle **OPPOSITE** that force, not adjacent to it.',
    ],
  },

  'syl-ibass-physics-46': {
    title: 'Centre of Gravity & Stability',
    outline: 'CG of shapes, stable/unstable/neutral, design rules',
    body: `**1. Meaning of Centre of Gravity (CG)**
Every small particle inside a solid body is pulled downward by gravity. The **centre of gravity (CG)** is the **single fixed point through which the entire resultant weight of the body appears to act**, regardless of how the body is turned or oriented. (In a uniform gravitational field, CG coincides with the **centre of mass**.)

**2. Centre of Gravity of Common Shapes**
For **uniform regular objects**, CG lies at their geometric centre:
• **Uniform rod / metre rule:** Exact midpoint (**L / 2**).
• **Square, rectangle, or parallelogram lamina:** Point of intersection of the two **diagonals**.
• **Circular disc, ring, or solid sphere:** Geometric **centre** *(notice for a hollow **ring**, the CG lies in empty air inside the centre — a CG does NOT have to lie inside the material itself!)*.
• **Triangular lamina:** The **centroid** — intersection of the three medians, lying **⅓ of the vertical height above any base**.
• **Uniform solid cone:** On the central axis, **¼ of the height above the flat base** *(hollow cone: ⅓ of height!)*.
• **Irregular Flat Lamina (Plumb-Line Method):** Punch 2 or 3 small holes near the edge. Hang the card freely from a nail through hole 1 along with a weighted string (**plumb line**) and trace the vertical line. Repeat from hole 2 and hole 3. The exact point where the traced lines **intersect** is the **CG**.

**3. Three States of Equilibrium**
Consider what happens to a body’s **centre of gravity** when given a small sideways tilt or push:
• **Stable Equilibrium:** Tilting **RAISES the CG**. The vertical line through the CG still falls **inside the supporting base**, creating a restoring moment that pulls the object **back to its original position**. Examples: **cone resting on its broad circular base**, racing car, weighted bottom doll.
• **Unstable Equilibrium:** Tilting **LOWERS the CG**. The vertical line through the CG quickly shifts **outside the base**, creating a toppling moment so the object **falls over** into a lower-energy position. Examples: **cone balanced on its sharp tip**, tall bottle balanced on its cap, pencil standing on its point.
• **Neutral Equilibrium:** Pushing moves the object sideways while keeping the **CG at the exact same height**. It stays calmly in its new position. Examples: **cone lying on its slanted side on a flat table**, billiard ball on a level table, rolling cylinder.

**4. Two Golden Engineering Rules to Increase Stability**
1. **Lower the Centre of Gravity:** Place the heaviest components as close to the ground as possible (e.g., engines low in **Formula-1 cars**, heavy luggage in the lower belly of luxury buses instead of piled on the roof!).
2. **Widen the Base Area:** Spread supports outward (e.g., camera tripods, Bunsen burner wide heavy bases, wide stance of wrestlers and footballers).

**Worked Example 1 — Toppling Condition of a Tilted Box**
*Problem:* A tall wooden crate rests on the flat bed of a lorry driving around a rough tilted ramp. At what exact moment does the crate **topple over** rather than stay resting?
*Solution:*
1. Draw a vertical arrow straight downward from the crate’s **centre of gravity (CG)**.
2. As long as this vertical line strikes **inside the crate’s base of support**, gravity exerts a **restoring moment** pulling it upright.
3. The exact instant the tilt moves that **vertical line outside the edge of the base**, gravity exerts a **toppling moment** and the crate tips over!

**Worked Example 2 — Designing a Stable Bus vs Top-Heavy Lorry**
*Problem:* Explain in terms of CG and moments why a double-decker bus passes a tilt test **empty on the upper deck and loaded below**, yet fails if heavy crates are stacked on its roof.
*Solution:*
1. Packing heavy mass on the roof **raises the overall CG** sharply, reducing the maximum angle the bus can tilt before the vertical line from CG crosses outside the wheels (base edge). Keeping mass low keeps CG low and maximises stability.`,
    traps: [
      'A **cone lying on its side** on a flat table is in **NEUTRAL equilibrium** — its CG stays at a constant height!',
      'In **stable equilibrium**, tilting **RAISES** the CG; in **unstable equilibrium**, tilting **LOWERS** the CG (students frequently swap these!).',
      'The **CG does not have to lie inside the solid material** — for a hollow ring, L-shaped bar, or doughnut, it sits in empty space.',
      'For a **triangular lamina**, CG sits **⅓ height from the base** (NOT ½ height!).',
    ],
  },
};
