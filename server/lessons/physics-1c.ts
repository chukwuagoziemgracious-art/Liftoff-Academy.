import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_1C: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-38': {
    title: 'Projectile Motion',
    outline: 'Independence of axes, time of flight, max height, range, 45°',
    body: `**1. The Core Principle: Independent Horizontal and Vertical Motions**
A **projectile** is any object launched into the air and allowed to move solely under the influence of gravity (neglecting air resistance) — examples include a kicked football, a shot arrow, a javelin, or a shell fired from a cannon. Its curved path is a **parabola**.

The secret to mastering every projectile question is recognising that **horizontal motion and vertical motion are completely independent** of each other, linked only by the **same elapsed time t**:
• **Horizontal Motion (Constant Velocity, a_x = 0):** No horizontal force acts (no air drag), so horizontal velocity never changes!
  – **u_x = u cos θ** → **x = (u cos θ) t**.
• **Vertical Motion (Free Fall Under Gravity, a_y = −g):** Acts exactly like a stone thrown straight up at **u_y = u sin θ**!
  – **v_y = u sin θ − gt** | **y = (u sin θ) t − ½gt²**.

**2. The Three Master Formulas (Landing on the Same Horizontal Level)**
From the vertical and horizontal equations, three standard JAMB formulas follow immediately:
1. **Time to Maximum Height (t_max):** Set v_y = 0 → **t_max = (u sin θ) / g**.
2. **Total Time of Flight (T):** Twice the time up → **T = (2u sin θ) / g**.
3. **Maximum Height (H):** Substitute t_max into y → **H = (u² sin² θ) / (2g)**.
4. **Horizontal Range (R):** Horizontal distance covered during T: R = (u cos θ) × (2u sin θ / g). Using the trig identity **2 sin θ cos θ = sin 2θ**:
   **R = (u² sin 2θ) / g**.

**3. Maximum Range & Complementary Launch Angles**
• Since the maximum possible value of **sin 2θ** is **1**, maximum horizontal range occurs when **2θ = 90° → θ = 45°**, giving **R_max = u² / g**!
• **Complementary angles** (two angles adding up to **90°**, such as **30° & 60°**, or **20° & 70°**, or **15° & 75°**) give the **exact same horizontal range** for the same launch speed **u** (because sin(2 × 30°) = sin 60° = sin 120° = sin(2 × 60°)!). The lower angle (**30°**) gives a flat fast shot; the higher angle (**60°**) goes much higher and stays in the air longer.

**4. Horizontal Projection from a Cliff or Aircraft (Height h)**
When an object is launched **purely horizontally** (θ = 0°, so **u_y = 0**, **u_x = u**) from height **h**:
• **Time to strike the ground:** From h = ½gt² → **t = √(2h / g)** (totally independent of horizontal speed **u**!).
• **Horizontal distance (range):** **x = u × t**.
• **Impact speed:** Combine perpendicular velocities **v = √(u² + (gt)²)**.

**Worked Example 1 — Full Angled Projectile Launch**
*Problem:* A Super Eagles striker kicks a football at **20 m/s** at an angle of **30°** above the level pitch. Taking **g = 10 m/s²**, **sin 30° = 0.5**, and **sin 60° = 0.866**, calculate (a) the total time of flight **T**, (b) the maximum height **H**, (c) the horizontal range **R**, and (d) the ball’s speed at its highest point.
*Solution:*
1. **(a) T = 2u sin θ / g** = (2 × 20 × 0.5) ÷ 10 = **2.0 s**.
2. **(b) H = u² sin² θ / (2g)** = (400 × 0.25) ÷ 20 = 100 ÷ 20 = **5.0 m**.
3. **(c) R = u² sin 2θ / g** = (400 × sin 60°) ÷ 10 = (400 × 0.866) ÷ 10 ≈ **34.6 m**.
4. **(d) Speed at highest point:** Vertical speed **v_y = 0**, so total speed equals the constant horizontal component **u cos 30° = 20 × 0.866 ≈ 17.3 m/s**!

**Worked Example 2 — Horizontal Drop from a Cliff**
*Problem:* A stone is thrown horizontally at **15 m/s** from the top of a **45 m** vertical cliff (**g = 10 m/s²**). Find (a) how long it takes to reach the sea below and (b) how far from the base of the cliff it lands.
*Solution:*
1. **(a) Time to fall:** t = √(2h / g) = √(2 × 45 ÷ 10) = √9 = **3.0 s**.
2. **(b) Horizontal range:** x = u × t = 15 × 3.0 = **45 m**.`,
    traps: [
      'At the **highest point** of an angled projectile, **v_y = 0**, NOT total velocity! The projectile is still moving horizontally at speed **u cos θ** (and gravity **g** still pulls downward!).',
      'Watch the difference in trig terms: **H** contains **sin² θ**, while **R** contains **sin 2θ**!',
      'Maximum range occurs at **45°** (**R_max = u² / g**), **ignoring air resistance**. (With air resistance, the optimal angle is slightly less than 45°.)',
      'Two identical balls — one dropped vertically from rest and one fired horizontally from the **same height** — hit flat ground at the **EXACT SAME INSTANT**!',
    ],
  },

  'syl-ibass-physics-39': {
    title: 'Newton’s Laws of Motion, Momentum & Impulse',
    outline: 'Three laws, F = ma, momentum, impulse, collisions, recoil',
    body: `**1. Newton’s Three Laws of Motion**
Dynamics explains *why* objects accelerate using **force** and **momentum**:
• **First Law (Law of Inertia):** *Every body continues in its state of rest or uniform motion in a straight line unless compelled by a net external force to change that state.* Inertia depends directly on **mass** — a heavily loaded danfo bus is far harder to start or stop than an empty bicycle. Seatbelts stop passengers from flying forward through the windscreen when a car stops suddenly.
• **Second Law (Fundamental Law of Force):** *The rate of change of linear momentum is directly proportional to the applied net force and takes place in the direction of that force.*
  Mathematically: **F = Δp / t = (mv − mu) / t = m(v − u) / t = ma**.
  This defines the **newton (N)**: **1 N** is the force that gives a **1 kg** mass an acceleration of **1 m/s²**.
• **Third Law (Action & Reaction):** *To every action there is an equal and opposite reaction.* Action and reaction forces are always **equal in magnitude**, **opposite in direction**, of the **same type**, and act on **two DIFFERENT bodies** — which is why they **never cancel each other out**! This explains walking (foot pushes ground backward, ground pushes foot forward), swimming, rocket propulsion, and **gun recoil**.

**2. Linear Momentum & Impulse**
• **Linear Momentum (p = m × v):** Vector quantity measuring "quantity of motion." SI unit: **kg·m/s** (equivalent to **N·s**).
• **Impulse (J = F × t = Δp = mv − mu):** Equal to the total **change in momentum**, and equal to the **area under a Force–Time (F–t) graph**.
  – *Crucial safety application:* Rearranging gives **F = Δp / t**. Car **airbags, crumple zones, padded boxing gloves, catching a cricket ball by pulling your hands back, and bending your knees on landing** all **increase impact time t**, sharply **reducing the peak force F** that would otherwise cause injury!

**3. Principle of Conservation of Linear Momentum & Collisions**
*When two or more bodies collide or explode in an isolated system (no net external force), the **total linear momentum before equals the total linear momentum after***:
**m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂**.
• **Elastic Collision:** **Both total momentum AND total kinetic energy (KE) are conserved** (e.g., hard billiard balls, ideal gas molecules).
• **Inelastic Collision:** **Total momentum IS conserved**, but **total KE is NOT conserved** — some KE converts into heat, sound, and permanent deformation (real-world car crashes).
• **Perfectly Inelastic Collision:** The bodies **stick together** and move with a single common velocity **v**:
  **m₁u₁ + m₂u₂ = (m₁ + m₂) v**.
• **Gun Recoil / Rocket Separation:** Starting from rest (initial momentum = 0):
  **M_gun V_recoil + m_bullet v_bullet = 0 → V_recoil = −(m_bullet v_bullet) / M_gun**. (The gun recoils **backward** much more slowly than the bullet because M_gun >> m_bullet!)

**Worked Example 1 — Perfectly Inelastic Collision & KE Lost**
*Problem:* A **2 kg** trolley moving at **6 m/s** collides with and sticks to a stationary **4 kg** trolley. Find (a) their common velocity **v** after impact and (b) the kinetic energy lost during the collision.
*Solution:*
1. **(a) Momentum conserved:** (2 × 6) + (4 × 0) = (2 + 4)v → 12 = 6v → **v = 2.0 m/s**.
2. **(b) KE before:** ½(2)(6²) = **36 J**. **KE after:** ½(6)(2²) = **12 J**.
3. **KE lost (converted to sound/heat):** 36 − 12 = **24 J**. *(Notice KE was NOT conserved even though momentum was!)*

**Worked Example 2 — Rebounding Ball Impulse (Sign Trap!)**
*Problem:* A **0.5 kg** football hits a concrete wall horizontally at **10 m/s** and rebounds straight back at **8 m/s**. If contact lasts **0.05 s**, find (a) the impulse on the ball and (b) the average force exerted by the wall.
*Solution:*
1. Choose the **rebound direction as positive (+)**: **u = −10 m/s**, **v = +8 m/s**.
2. **(a) Impulse:** J = m(v − u) = 0.5 × [8 − (−10)] = 0.5 × 18 = **9.0 N·s**.
3. **(b) Average force:** F = J / t = 9.0 ÷ 0.05 = **180 N**.`,
    traps: [
      'When a ball **rebounds**, velocities are in **opposite directions** — subtracting a negative **ADDS** the speeds in **m(v − u)**!',
      'Action and reaction pairs in Newton’s 3rd law **never cancel** because they act on **two DIFFERENT bodies**.',
      '**Momentum is conserved in ALL isolated collisions** (both elastic and inelastic); **kinetic energy is conserved ONLY in elastic collisions**.',
      'A **large mass** gun recoils slowly while a **small mass** bullet shoots forward rapidly — yet **both share the exact same magnitude of momentum**!',
    ],
  },

  'syl-ibass-physics-40': {
    title: 'Uniform Circular Motion',
    outline: 'ω, v = ωr, centripetal acceleration & force, banking',
    body: `**1. Angular Displacement, Angular Velocity & Linear Speed**
When a body travels around a circle of radius **r** at a **constant speed v**, it is **NOT** in uniform velocity! Why? Because velocity is a vector, and its **direction changes continuously** along the tangent to the circle. Therefore, **any body in uniform circular motion is continuously accelerating**.
• **Angular Displacement (θ):** Angle swept out by the radius line, measured in **radians (rad)**. One complete revolution = **360° = 2π rad**.
• **Angular Velocity (ω):** Rate of sweeping out angle:
  **ω = θ / t = 2π / T = 2πf** *(SI unit: **rad/s**, where **T** = period and **f** = frequency in rev/s or Hz)*.
• **Relation Between Linear & Angular Speed:** Since arc length s = rθ, dividing by t gives:
  **v = ω × r**. *(Two children on a spinning merry-go-round have the same **ω**, but the child farther from the centre moves at a much greater **linear speed v**!)*

**2. Centripetal Acceleration & Centripetal Force**
Because the speed stays constant while direction curves inward, the acceleration points **strictly toward the centre of the circle** (along the radius, **90° perpendicular** to instantaneous velocity **v**):
• **Centripetal Acceleration:** **a_c = v² / r = ω²r** *(unit: m/s²)*.
• **Centripetal Force:** By Newton’s second law (**F = ma**):
  **F_c = mv² / r = mω²r** *(unit: N)*.
**Crucial conceptual rule:** *Centripetal force is NOT a separate new kind of force!* It is simply the **name given to whichever real force points toward the centre** to keep the object turning:
– Stone whirled on a string → **Tension** supplies F_c.
– Car turning around a flat circular bend → **Static friction** between tyres and road supplies F_c.
– Planet or satellite in orbit → **Gravitational force** supplies F_c.
– Electron orbiting a nucleus → **Electrostatic attraction** supplies F_c.
Because **F_c** is always **perpendicular (90°)** to the instantaneous displacement, **centripetal force does ZERO work** (W = F·d·cos 90° = 0) and cannot change the speed or kinetic energy of the object!

**3. Practical Applications (JAMB Favourites)**
• **Maximum Safe Speed on a Flat Circular Bend:** Friction must supply F_c: μmg ≥ mv²/r → **v_max = √(μgr)**.
• **Banked Road / Curved Railway Track (angle θ, no friction needed):** Tilting the road makes a component of normal reaction supply centripetal force: **tan θ = v² / (gr)**.
• **Vertical Circle (Bucket of Water Swung Overhead):** At the very top, minimum speed so water does not spill occurs when gravity alone provides F_c: mg = mv²/r → **v_min = √(gr)**.

**Worked Example 1 — Whirling Stone & Angular Speed**
*Problem:* A **0.5 kg** stone tied to a **2.0 m** light string is whirled in a horizontal circle at a constant speed of **4.0 m/s**. Calculate (a) its angular velocity **ω**, (b) its centripetal acceleration **a_c**, (c) the tension in the string, and (d) the time for one complete revolution.
*Solution:*
1. **(a) ω = v / r** = 4.0 ÷ 2.0 = **2.0 rad/s**.
2. **(b) a_c = v² / r** = 16 ÷ 2.0 = **8.0 m/s²** (toward centre).
3. **(c) Tension T = F_c = ma_c** = 0.5 × 8.0 = **4.0 N**.
4. **(d) Period T = 2π / ω** = 2π ÷ 2.0 = **π ≈ 3.14 s**.

**Worked Example 2 — Effect of Doubling Cornering Speed**
*Problem:* A car rounds a circular bend safely at **10 m/s** when tyre friction provides **2,000 N** of centripetal force. What friction force is needed if the driver speeds up to **20 m/s** around the exact same bend?
*Solution:*
1. From **F_c = mv² / r**, for fixed m and r, **F_c ∝ v²**.
2. Doubling speed (×2) multiplies required centripetal force by **2² = 4**:
   F_new = 4 × 2,000 = **8,000 N** *(if tyres cannot supply 8,000 N, the car skids tangentially off the road!)*.`,
    traps: [
      'An object in uniform circular motion has **zero tangential acceleration** yet **NON-zero centripetal acceleration** pointing inward toward the centre!',
      'Centripetal force does **ZERO work** because it always acts at **90°** to the direction of motion.',
      'If a whirling string suddenly **snaps**, the stone flies off **along the tangent** (straight line), NOT radially outward away from the centre!',
      'Remember **1 revolution = 2π radians**, so **f** in revolutions per minute (**rpm**) must be divided by **60** before computing **ω = 2πf**!',
    ],
  },
};
