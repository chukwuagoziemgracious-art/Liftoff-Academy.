import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_2C: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-51': {
    title: 'Friction: Static, Dynamic & Coefficient μ',
    outline: 'Laws of solid friction, F = μR, angle of friction, pros/cons',
    body: `**1. Nature & Types of Solid Friction**
Whenever two solid surfaces rest or slide against each other, microscopic bumps and molecular adhesions interlock and resist motion. **Friction** is the **contact force** acting **parallel to the surfaces in contact** that opposes relative motion (or the tendency to slide). There are two main types:
• **Static (Limiting) Friction (F_s):** Acts when a body is **at rest** and adjusts to match any small push until it reaches a **peak limiting value** right when the body is on the verge of sliding.
• **Dynamic (Kinetic / Sliding) Friction (F_k):** Acts once the body is **already sliding**. Crucially, **kinetic friction is slightly LESS than limiting static friction (F_k < F_s, so μ_k < μ_s)** — that is why it takes more effort to *get* a heavy wardrobe moving than to *keep* it sliding!

**2. The Four Laws of Solid Friction**
1. Friction always acts in a direction **opposite** to the direction of motion (or attempted motion).
2. Friction is **independent of the apparent area of contact** between surfaces (so long as normal reaction stays the same — a brick lying flat or standing on its narrow end produces the **exact same friction**!).
3. Limiting/kinetic friction is **directly proportional to the normal reaction force (R)** pressing the two surfaces together:
   **F = μ × R** → **μ = F / R**
   where **μ** is the **coefficient of friction** (a pure ratio — **dimensionless, NO units!**), depending strictly on the **nature and roughness of the two surfaces**.
4. Dynamic friction is nearly **independent of the relative sliding speed** (at low/moderate speeds).

**3. Angle of Friction / Angle of Repose (Inclined Plane)**
Place a wooden block on a tilted plank and slowly raise the angle **θ** until the block **just begins to slide** (or slides down at steady speed). Resolving forces:
• Friction up slope: **F = mg sin θ**.
• Normal reaction: **R = mg cos θ**.
Dividing gives the famous JAMB identity: **μ = F / R = (mg sin θ) ÷ (mg cos θ) = tan θ**!

**4. Advantages, Disadvantages & Ways to Reduce Friction**
• **Useful (Advantages):** Enables **walking**, car tyres gripping roads & **braking**, holding **nails/screws/knots**, writing with chalk/pens, striking matchsticks.
• **Harmful (Disadvantages):** **Wears out** shoes, tyres, and engine cylinders; wastes mechanical energy as **unwanted heat**; lowers **efficiency of machines**.
• **Methods of Reducing Friction:** **Lubrication** (engine oil/grease separates metal peaks), **ball or roller bearings** (rolling friction << sliding friction!), **polishing/smoothing** surfaces, **streamlining** cars/aircraft/boats (reduces fluid drag), and **air cushions** (hovercraft).

**Worked Example 1 — Pulling a Box Across a Rough Floor**
*Problem:* A **20 kg** crate rests on a rough horizontal concrete floor where **μ_k = 0.30** (**g = 10 m/s²**). It is pulled horizontally by a **100 N** force. Calculate (a) the normal reaction **R**, (b) the friction force **F**, and (c) the acceleration **a** of the crate.
*Solution:*
1. **(a) Normal reaction:** On level ground with no vertical pull, R = mg = 20 × 10 = **200 N**.
2. **(b) Friction force:** F = μR = 0.30 × 200 = **60 N** (opposing motion).
3. **(c) Net force & acceleration:** F_net = 100 − 60 = **40 N** → a = F_net / m = 40 ÷ 20 = **2.0 m/s²**.

**Worked Example 2 — Coefficient of Friction from Angle of Repose**
*Problem:* A steel block just begins to slide smoothly down a wooden plank when the plank is inclined at **30°** to the horizontal. Calculate the coefficient of static friction **μ_s** between steel and wood. (tan 30° = 0.577)
*Solution:*
1. At the limiting angle of repose, **μ_s = tan θ = tan 30° ≈ 0.58**. *(Notice the block’s mass was not even needed — mass cancels out completely!)*`,
    traps: [
      'Solid friction is **INDEPENDENT of contact surface area** — a broad brick side and a narrow brick edge experience the **exact same friction** on the same floor!',
      '**μ = tan θ** holds **ONLY** when the block is **just about to slide** (or sliding at constant speed), NOT when accelerating rapidly!',
      '**Limiting static friction > kinetic friction** (**μ_s > μ_k**).',
      'Coefficient of friction **μ** has **NO units** (newtons ÷ newtons cancels out).',
    ],
  },

  'syl-ibass-physics-52': {
    title: 'Simple Machines: MA, VR & Efficiency',
    outline: 'MA = L/E, VR, η = MA/VR, levers, pulleys, inclined plane, screw',
    body: `**1. What Is a Simple Machine?**
A **simple machine** is a mechanical device that makes work easier by allowing a **small effort force (E)** applied at one point to overcome a **large load force (L)** at another point (or by changing the direction of the force conveniently). **Important truth:** *No machine can ever create extra energy* — it trades a larger effort **distance** for a smaller effort **force**!

**2. Three Core Performance Ratios**
• **Mechanical Advantage (MA):** Ratio of Load lifted to Effort applied:
  **MA = Load (L) ÷ Effort (E)** *(no unit!)*. Reduced by **friction** and the weight of moving machine parts!
• **Velocity Ratio (VR):** Ratio of distance moved by Effort (**d_E**) to distance moved by Load (**d_L**) in the same time:
  **VR = d_E ÷ d_L** *(no unit!)*. **Depends strictly on the geometry/dimensions of the machine** — unaffected by friction!
• **Efficiency (η):** Percentage of input energy converted into useful output work:
  **η = (Work Output ÷ Work Input) × 100% = (L × d_L) ÷ (E × d_E) × 100% = (MA ÷ VR) × 100%**.
  In every real machine, **η < 100%** (so **MA < VR**) because energy is always lost overcoming **friction** and lifting **moving parts (e.g., lower pulley blocks)**. Only an *ideal* frictionless machine has **η = 100%** (**MA = VR**).

**3. Velocity Ratios of Every Common Simple Machine (Must Know!)**
• **Block-and-Tackle Pulley System:** **VR = Number of pulleys** (more strictly: number of vertical rope sections directly supporting the lower movable load block!).
• **Inclined Plane (length L, vertical height h, angle θ):** **VR = L ÷ h = 1 / sin θ**.
• **Wheel and Axle (wheel radius R, axle radius r):** **VR = R ÷ r**.
• **Screw Jack (pitch p, turning handle radius/arm R):** **VR = (2πR) ÷ p**.
• **Hydraulic Press (large piston radius R, small piston radius r):** **VR = A_load ÷ A_effort = R² ÷ r²**.
• **Gear Wheels:** **VR = Number of teeth on driven wheel ÷ Number of teeth on driving wheel**.
• **Levers (VR = Effort Arm ÷ Load Arm) — The FLE 1-2-3 Rule!**
  Look at whichever item sits in the **MIDDLE**:
  – **1st Class (**F**ulcrum in middle):** Scissors, crowbar, claw hammer, seesaw, pliers.
  – **2nd Class (**L**oad in middle):** **Wheelbarrow**, nutcracker, bottle opener, paper cutter (**always MA > 1!**).
  – **3rd Class (**E**ffort in middle):** **Tweezers, sugar tongs, fishing rod, human forearm** (**MA < 1**, designed for **speed/distance**!).

**Worked Example 1 — 4-Pulley Block and Tackle**
*Problem:* A 4-pulley block-and-tackle system is used to raise a **600 N** engine block using an effort of **200 N**. Calculate (a) the MA, (b) the VR, (c) the efficiency, and (d) the effort distance required to lift the engine **2.0 m**.
*Solution:*
1. **(a) MA = L ÷ E** = 600 ÷ 200 = **3.0**.
2. **(b) VR = number of pulleys** = **4**.
3. **(c) Efficiency η = (MA ÷ VR) × 100%** = (3.0 ÷ 4) × 100% = **75%**.
4. **(d) Effort distance d_E = VR × d_L** = 4 × 2.0 m = **8.0 m**.

**Worked Example 2 — Screw Jack Lifting a Car**
*Problem:* A car screw jack has a thread **pitch of 0.5 cm** and a handle length of **35 cm**. If its efficiency is **40%**, calculate the effort needed to lift a **2,200 N** load. (Take π = 22/7.)
*Solution:*
1. VR = (2πR) ÷ p = (2 × 22/7 × 35) ÷ 0.5 = 220 ÷ 0.5 = **440**.
2. MA = η × VR = 0.40 × 440 = **176**.
3. Effort E = L ÷ MA = 2,200 ÷ 176 = **12.5 N**!`,
    traps: [
      '**Efficiency = (MA ÷ VR) × 100%** — NEVER write VR ÷ MA! (Efficiency cannot exceed 100%!)',
      'Adding oil/lubrication **reduces friction**, which **increases MA and efficiency**, while **VR stays COMPLETELY UNCHANGED**!',
      'Memorise **FLE (1-2-3)**: **1st = Fulcrum middle**, **2nd = Load middle (wheelbarrow)**, **3rd = Effort middle (human forearm/tongs)**!',
      'For a **screw jack**, use **handle length R** as the circle radius in **2πR / p** — and match units of **R** and **p**!',
    ],
  },

  'syl-ibass-physics-53': {
    title: 'Elasticity, Hooke’s Law & Young’s Modulus',
    outline: 'F = ke, stress/strain, Young’s modulus, work stored ½ke²',
    body: `**1. Elasticity & Hooke’s Law**
**Elasticity** is the property of a solid material that allows it to **regain its original size and shape** once the deforming force is removed.
*Hooke’s Law:* **Provided the elastic limit is not exceeded, the extension (e) of an elastic wire or spring is directly proportional to the applied load/force (F).**
**F = k × e**
where **e = Final Length − Original Length** (extension, NOT total length!), and **k** is the **force (spring) constant** (SI unit: **N/m** — larger k means a stiffer spring!).

**2. Load–Extension Graph Key Points**
1. **Proportional Limit (P):** Straight-line region obeying Hooke’s law ends here.
2. **Elastic Limit (E):** Slightly beyond P; maximum load from which the wire **still snaps completely back to its original length** when unloaded.
3. **Yield Point (Y):** Beyond E, atomic planes slip permanently (**plastic deformation** — wire stretches sharply with little extra load and **never returns to zero**!).
4. **Breaking Point (B):** Wire snaps! *(Brittle materials like glass break near E; ductile materials like copper stretch far past Y!)*

**3. Combining Springs in Series & Parallel**
• **Parallel (side by side, sharing the load):** **k_eff = k₁ + k₂** (system is **stiffer**; stretches *less*!).
• **Series (end to end, carrying the same tension):** **1 / k_eff = 1 / k₁ + 1 / k₂** (system is **softer**; stretches *more*!).

**4. Tensile Stress, Tensile Strain & Young’s Modulus (E)**
Whereas **k** depends on a wire’s specific length and thickness, **Young’s Modulus (E)** depends **ONLY on the material itself** (e.g., steel ≈ 2.0 × 10¹¹ Pa, regardless of wire size!):
• **Tensile Stress = Force ÷ Cross-sectional Area = F / A** *(unit: **N/m² or Pa**)*.
• **Tensile Strain = Extension ÷ Original Length = e / L** *(pure ratio — **dimensionless, NO unit!**)*.
• **Young’s Modulus (E) = Stress ÷ Strain = (F × L) ÷ (A × e)** *(unit: **N/m² or Pa**)*.

**5. Elastic Strain Energy Stored**
Stretching a spring from 0 to extension **e** requires work equal to the **area of the triangle under the F–e graph**:
**W = ½ × F × e = ½ × k × e²** *(unit: **joules, J**)*!
Notice that **energy stored per unit volume** = **½ × Stress × Strain**.

**Worked Example 1 — Young’s Modulus of a Steel Wire**
*Problem:* A steel wire of length **2.0 m** and uniform cross-sectional area **1.0 × 10⁻⁶ m²** extends by **1.0 mm** when a **100 N** weight is hung from its end. Calculate (a) the stress, (b) the strain, (c) Young’s modulus **E**, and (d) the elastic energy stored in the wire.
*Solution:*
1. Convert extension to metres: **e = 1.0 mm = 1.0 × 10⁻³ m**.
2. **(a) Stress = F / A** = 100 ÷ 10⁻⁶ = **1.0 × 10⁸ N/m²**.
3. **(b) Strain = e / L** = 10⁻³ ÷ 2.0 = **5.0 × 10⁻⁴** (no unit).
4. **(c) Young’s Modulus E = Stress / Strain** = (1.0 × 10⁸) ÷ (5.0 × 10⁻⁴) = **2.0 × 10¹¹ N/m² (Pa)**.
5. **(d) Elastic energy W = ½Fe** = ½ × 100 × 10⁻³ = **0.05 J**.

**Worked Example 2 — Finding Original Length (Two-Reading Trap!)**
*Problem:* A spring measures **14 cm** when loaded with **20 N**, and **18 cm** when loaded with **40 N**. Find (a) the spring constant **k** and (b) the **unstretched (original) length L₀**.
*Solution:*
1. Adding **20 N** (40 − 20) stretches the spring by **4 cm** (18 − 14 = 0.04 m).
2. **(a) k = ΔF / Δe** = 20 ÷ 0.04 = **500 N/m**.
3. **(b)** At 20 N, extension e = 20 ÷ 500 = 0.04 m = **4 cm** → **L₀ = 14 − 4 = 10 cm**!`,
    traps: [
      'Always use **extension e = Total Length − Original Length** in **F = ke** — NEVER plug in total length!',
      'Energy stored in a stretched spring is **½Fe = ½ke²** (triangle area), **NOT Fe**!',
      '**Tensile strain** has **NO units**; **stress** and **Young’s modulus** both have unit **Pa (N/m²)** and dimensions **[ML⁻¹T⁻²]**.',
      'Two identical springs in **parallel** have **double the stiffness (2k)**; in **series**, **half the stiffness (k/2)**!',
    ],
  },
};
