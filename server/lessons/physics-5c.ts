import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_5C: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-91': {
    title: 'Electromagnetic Induction, Faraday & Lenz’s Laws',
    outline: 'Φ = BA, E = −NΔΦ/Δt, Lenz, AC/DC generator, transformers',
    body: `**1. Electromagnetic Induction, Faraday’s Law & Lenz’s Law**
In 1831, Michael Faraday discovered that **a changing magnetic field linked with a coil induces an EMF (and current if the circuit is closed)**! Stationary magnets inside stationary coils induce **zero** current — relative motion or changing flux is mandatory!
• **Magnetic Flux (Φ):** **Φ = B × A × cos θ** *(unit: **weber, Wb**; **1 Wb = 1 T·m²**)*.
• **Faraday’s Law:** *The magnitude of the induced EMF is **directly proportional to the rate of change of magnetic flux linkage***:
  **E = −N × (ΔΦ ÷ Δt)** *(where **N** = number of turns in the coil)*.
• **Lenz’s Law (Explains the Minus Sign!):** *The direction of the induced current is always such that it **opposes the change producing it**.* Push a **North pole** toward a coil → the near face becomes a **North pole** to repel it! Pull it away → becomes a **South pole** to pull it back! This directly obeys the **Law of Conservation of Energy** (mechanical work must be done to produce electrical energy!).
• **Fleming’s Right-Hand Rule (GENERATORS):** **Thumb = Motion**, **First finger = Field (N → S)**, **Second finger = Induced Current**!

**2. A.C. vs D.C. Generators (Dynamos)**
Both convert **mechanical energy → electrical energy** by rotating a coil inside a magnetic field:
• **A.C. Generator:** Uses two complete continuous **slip rings** → output reverses direction every half-turn (smooth sinusoidal alternating current!).
• **D.C. Generator:** Uses a **split-ring commutator** → reverses external connection every half-turn so output pulses in **one single direction** (unidirectional D.C.)!

**3. Transformers (Work on A.C. ONLY!)**
A transformer steps alternating voltage **UP** or **DOWN** via **mutual induction** between a **primary coil (N_p)** and a **secondary coil (N_s)** wound around a closed **laminated soft-iron core**. *(Does **NOT** work on steady D.C. because steady current creates zero changing flux!)*
• **Voltage-Turns Ratio:** **V_s ÷ V_p = N_s ÷ N_p**.
  – **Step-up transformer:** **N_s > N_p** → raises voltage, lowers current (**cuts I²R line losses** on the national grid!).
  – **Step-down transformer:** **N_s < N_p** → drops 11 kV grid voltage safely to 240 V for homes!
• **Efficiency (η):** **η = (Power Out ÷ Power In) × 100% = (V_s I_s ÷ V_p I_p) × 100%**. *(For an ideal 100% transformer: **V_p I_p = V_s I_s**!)*
• **Four Transformer Energy Losses & Fixes:**
  1. **Eddy currents in core** → **laminate the soft-iron core** into thin insulated sheets!
  2. **Hysteresis loss** (repeated magnetising/demagnetising) → use **soft iron** (narrow hysteresis loop)!
  3. **Copper (I²R) heating in coils** → wind coils with **thick, low-resistance copper wire**!
  4. **Magnetic flux leakage** → use a **closed E- or ring-shaped core** keeping coils close together!

**Worked Example 1 — Non-Ideal Step-Up Transformer**
*Problem:* A step-up transformer has **200** primary turns and **1,000** secondary turns. It is connected to a **240 V, 5.0 A** A.C. supply and operates at **80% efficiency**. Calculate (a) the secondary voltage **V_s**, (b) the input power, (c) the output power, and (d) the secondary current **I_s**.
*Solution:*
1. **(a) V_s = V_p × (N_s / N_p)** = 240 × (1,000 ÷ 200) = 240 × 5 = **1,200 V**.
2. **(b) P_in = V_p I_p** = 240 × 5.0 = **1,200 W**.
3. **(c) P_out = η × P_in** = 0.80 × 1,200 = **960 W**.
4. **(d) I_s = P_out ÷ V_s** = 960 ÷ 1,200 = **0.80 A**.

**Worked Example 2 — Faraday’s Law Induced EMF**
*Problem:* A **100-turn** coil experiences a magnetic flux drop from **0.05 Wb** to **0.01 Wb** in **0.20 s**. Find the magnitude of the induced EMF.
*Solution:*
1. ΔΦ = 0.05 − 0.01 = **0.04 Wb**.
2. **E = N (ΔΦ / Δt)** = 100 × (0.04 ÷ 0.20) = 100 × 0.20 = **20.0 V**.`,
    traps: [
      'A transformer **NEVER works on steady D.C.** — there is no changing magnetic flux, so **secondary voltage = 0 V** (and primary coil may overheat and burn out!).',
      '**Laminating** the iron core specifically cuts **eddy-current loss** — **thick copper wire** cuts **I²R coil loss** — **soft iron** cuts **hysteresis loss**!',
      '**Lenz’s law** is a direct consequence of the **Law of Conservation of Energy**!',
      '**A.C. generator** = **slip rings**; **D.C. generator** = **split-ring commutator**!',
    ],
  },

  'syl-ibass-physics-92': {
    title: 'Inductance (Self & Mutual Inductance)',
    outline: 'E = −L(dI/dt), henry H, energy ½LI², induction coil',
    body: `**1. Concept of Self-Inductance (L)**
When the current flowing through a coil (solenoid) suddenly **increases or decreases**, the coil’s own magnetic field changes simultaneously! By Faraday’s and Lenz’s laws, that changing self-flux induces an opposing **back-EMF** right inside the *very same coil* trying to fight the change in current! This electromagnetic inertia is called **self-inductance (L)**:
**E = −L × (ΔI ÷ Δt)**
• **SI Unit of Inductance:** **henry (H)** = **1 V·s/A = 1 Wb/A**! *(One henry means a current change of 1 A/s induces a back-EMF of 1 V.)*
• **Factors Increasing L:** More turns (**L ∝ N²**!), larger cross-sectional area, shorter length, and inserting a **soft-iron core**!
• **Energy Stored in an Inductor’s Magnetic Field:**
  **U = ½ × L × I²** *(SI unit: **joules, J** — compare directly with capacitor electric-field energy **½ C V²**!)*.
*(Inductors are called **choke coils** in A.C. circuits and fluorescent lamps because they limit A.C. current with negligible wasted heat!)*

**2. Mutual Inductance (M)**
Place two separate coils close together without any electrical wire touching between them. Changing the current in the **primary coil (1)** changes the magnetic flux linking the **secondary coil (2)**, inducing an EMF across coil 2:
**E₂ = −M × (ΔI₁ ÷ Δt)** *(unit: **henry, H**)*.
This is the exact working principle behind **transformers** and the **Ruhmkorff induction coil**!

**3. The Induction Coil (Spark Generator)**
Produces **very high pulsed voltage sparks** from a low-voltage D.C. battery (historically used in **car spark plugs** and discharge tubes!):
• Thick low-resistance **primary coil** wrapped around soft iron + **make-and-break interrupter** repeatedly snaps current ON and OFF sharply!
• Huge rapid collapse of flux (**large ΔI/Δt**) induces **thousands of volts** across the **many-turn fine-wire secondary coil**!
• A **capacitor** connected across the interrupter contact absorbs the back-EMF surge, **preventing sparking at the break** and making the flux collapse *even faster* for a bigger secondary spark!

**Worked Example 1 — Self-Induced EMF & Energy Stored**
*Problem:* The current flowing through a **0.40 H** choke coil falls steadily from **5.0 A** to **1.0 A** in **0.20 s**. Calculate (a) the magnitude of the induced back-EMF and (b) the initial magnetic energy stored in the coil at **5.0 A**.
*Solution:*
1. **(a)** ΔI = 5.0 − 1.0 = **4.0 A**.
   **E = L (ΔI ÷ Δt)** = 0.40 × (4.0 ÷ 0.20) = 0.40 × 20 = **8.0 V**.
2. **(b) U = ½ L I²** = ½ × 0.40 × (5.0)² = 0.20 × 25 = **5.0 J**.

**Worked Example 2 — Mutual Inductance Calculation**
*Problem:* Two neighbouring coils have mutual inductance **M = 0.25 H**. If the current in the primary changes at a rate of **40 A/s**, find the EMF induced in the secondary coil.
*Solution:*
1. **E₂ = M (ΔI₁ / Δt)** = 0.25 × 40 = **10.0 V**.`,
    traps: [
      'Unit of inductance is the **henry (H)** — **NOT farad** (capacitance) and **NOT tesla** (magnetic flux density)!',
      'Energy stored in an **inductor** is **½LI²**; in a **capacitor**, **½CV²**; in a **spring**, **½kx²** — learn all three side by side!',
      'In an **induction coil**, the **capacitor across the break** prevents arcing AND speeds up current collapse to boost output voltage!',
    ],
  },

  'syl-ibass-physics-93': {
    title: 'Eddy Currents & Applications',
    outline: 'Origin, heating/damping, induction furnace, speedometer, lamination',
    body: `**1. How Eddy Currents Are Produced**
So far we considered induced currents flowing inside neat thin wires. What happens if a **solid bulk block or sheet of metal** (like an iron transformer core or swinging aluminium plate) experiences a **changing magnetic flux**? By Faraday’s and Lenz’s laws, closed whirling loops of induced current swirl *inside the body of the metal itself*, resembling water eddies in a river! These are called **eddy currents**.

Because solid metal blocks have very **low electrical resistance**, eddy currents can grow **enormously large**, producing two strong physical effects:
1. **Heavy Joule (I²R) heating** of the metal block.
2. **Strong opposing electromagnetic force (Lenz’s law braking/damping)** resisting the motion that created them!

**2. Harmful Effects & Minimising Eddy Currents**
Inside **transformers, electric motors, A.C. generators, and dynamos**, eddy currents are **harmful** because they convert useful electrical energy into wasted heat, lowering efficiency and overheating insulation!
• **Solution — Lamination:** Slice the solid soft-iron core into **hundreds of thin sheets coated with insulating varnish or oxide**, stacked **parallel to the magnetic field lines**! Each thin insulated sheet **breaks up the big swirling current loops** into tiny weak loops, drastically **increasing total electrical resistance** and slashing **I²R** heat losses without weakening magnetic flux!

**3. Six Important Useful Applications of Eddy Currents**
1. **Electromagnetic Braking (Modern High-Speed Trains & Rollercoasters):** Electromagnets switch on next to spinning steel rails/discs; induced eddy currents produce smooth **contactless braking** with zero brake-pad wear!
2. **Dead-Beat Damping in Moving-Coil Galvanometers:** Winding the copper coil on a lightweight **aluminium frame** creates opposing eddy currents that stop the pointer needle **dead on its true reading without swinging back and forth**!
3. **Induction Furnaces:** High-frequency A.C. coils surround scrap iron/steel inside a crucible — gigantic eddy currents melt the metal cleanly **with no flame or fuel contamination**!
4. **Induction Cookers:** Rapidly alternating magnetic fields induce eddy currents directly inside the **steel/iron pot base** (pot gets scorching hot while the glass stove top stays relatively cool!).
5. **Car Speedometers:** A spinning magnet rotates inside a light aluminium cup, dragging it around proportionally to road speed against a hairspring!
6. **Airport Metal Detectors & Energy Meters (Eddy-Current Discs):** Coins/weapons distort eddy currents inside detector coils, triggering an alarm!

**Worked Example 1 — Why Lamination Reduces Heat Loss**
*Problem:* Explain precisely why slicing a solid transformer core into **20 thin varnished laminations** cuts eddy-current heating dramatically while still allowing the core to carry strong magnetic flux.
*Solution:*
1. Thin insulating varnish layers sit **across the eddy-current path**, splitting wide low-resistance loops into narrow high-resistance paths so current **I** drops sharply and **I²R heating falls drastically**.
2. Because the sheets are stacked **parallel to the magnetic field lines**, flux travels smoothly along each iron strip!

**Worked Example 2 — Slotted Pendulum Experiment**
*Problem:* A solid copper plate swings between the poles of a strong electromagnet and **stops almost instantly**, whereas a copper plate with **comb-like slots cut across it** keeps swinging for much longer. Explain why.
*Solution:*
1. The **slots break the closed conducting loops**, preventing strong eddy currents from flowing — so opposing **Lenz braking force** is greatly reduced!`,
    traps: [
      'Transformer **laminations** are stacked **parallel to the magnetic flux** (perpendicular to the eddy-current loops!) — if placed perpendicular to flux, they would weaken magnetism!',
      '**Eddy currents** are **useful** in **induction furnaces, speedometers, galvanometer damping, and magnetic brakes**, and **harmful** inside **transformer cores and dynamo armatures**!',
      'Notice **slots cut into a metal disc** weaken eddy currents just like **laminations** do!',
    ],
  },
};
