import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_5B: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-86': {
    title: 'Electric Cells: Primary, Secondary & Defects',
    outline: 'Simple cell, local action, polarisation, Leclanché, lead-acid',
    body: `**1. EMF, Terminal PD & Internal Resistance**
Every electric cell converts **chemical energy into electrical energy**.
• **Electromotive Force (EMF, E):** Total energy supplied per coulomb of charge around the **entire circuit** (equals voltmeter reading on **open circuit**, when I = 0!).
• **Internal Resistance (r):** Resistance offered by the electrolyte and electrodes inside the cell itself.
When driving an external load resistor **R**:
**E = I(R + r) = V + Ir → V = E − Ir**
where **V = IR** is the **terminal potential difference** and **Ir** is the **lost volts** dissipated inside the cell! Thus whenever current flows, **V < E**.

**2. Primary Cells (Non-Rechargeable)**
Chemical reactions are irreversible — discarded once exhausted:
• **Simple Voltaic Cell (Zinc [−] + Copper [+] in dilute H₂SO₄, ~1.0 V):** Famous for **two classic defects**:
  1. **Local Action:** Tiny **impurities (iron, carbon)** inside commercial zinc form microscopic short-circuited mini-cells that **eat away the zinc rod even when the switch is OPEN**!
     – **Remedy:** **Amalgamate the zinc** (rub with **mercury** to form a smooth protective coating covering impurities!).
  2. **Polarisation:** Bubbles of **hydrogen gas (H₂)** collect on the copper plate, **insulating it** from the electrolyte and rapidly causing voltage to drop (plus setting up an opposing back-EMF)!
     – **Remedy:** Add an oxidising **depolariser** (e.g., **manganese(IV) oxide, MnO₂**, or **potassium dichromate, K₂Cr₂O₇**) to oxidise H₂ into water!
• **Leclanché Cell / Dry Cell (~1.5 V):** Torch/remote battery! **Zinc can (−)**, **carbon rod (+)**, **ammonium chloride (NH₄Cl) paste** electrolyte, **MnO₂ + powdered carbon** depolariser (still suffers slow polarisation on continuous heavy drain, recovers when rested!).

**3. Secondary Cells (Rechargeable Accumulators)**
Reversible chemical reactions — recharged by passing **D.C. backward** through them!
• **Lead-Acid Car Battery (~2.0 V per cell; 6 cells in series = 12 V):** **Spongy lead (Pb, −)**, **lead(IV) oxide (PbO₂, +)**, **dilute H₂SO₄** electrolyte. Very **low internal resistance** → delivers huge surge currents to start car engines!
  – **State of charge** checked with a **hydrometer**: fully charged **RD ≈ 1.25 – 1.30**; discharged **RD < 1.15** (top up with **distilled water**, NOT tap water!).
• **Nickel-Iron (NIFE) / Lithium-Ion Cells:** Lighter, longer-lasting (phones, laptops, solar inverters!).

**4. Cells in Series vs Parallel**
• **Series (unlike terminals joined):** **E_total = E₁ + E₂**, **r_total = r₁ + r₂** (higher voltage!).
• **Identical Cells in Parallel:** **E_total = E**, **r_total = r ÷ n** (lower internal resistance, lasts longer!).

**Worked Example 1 — Internal Resistance & Lost Volts**
*Problem:* A cell of **EMF = 2.0 V** and internal resistance **r = 0.5 Ω** is connected across a **3.5 Ω** external resistor. Calculate (a) the circuit current **I**, (b) the terminal PD **V**, and (c) the lost volts.
*Solution:*
1. **(a) I = E ÷ (R + r)** = 2.0 ÷ (3.5 + 0.5) = 2.0 ÷ 4.0 = **0.50 A**.
2. **(b) Terminal PD: V = IR** = 0.50 × 3.5 = **1.75 V**.
3. **(c) Lost volts = Ir** = 0.50 × 0.5 = **0.25 V**. *(Check: 1.75 + 0.25 = 2.00 V = EMF!)*

**Worked Example 2 — Two-Load Simultaneous Equation**
*Problem:* A battery drives **1.0 A** through a **4 Ω** resistor and **0.5 A** through a **10 Ω** resistor. Find its **EMF (E)** and **internal resistance (r)**.
*Solution:*
1. E = 1.0(4 + r) = 4 + r; also E = 0.5(10 + r) = 5 + 0.5r.
2. Equate: 4 + r = 5 + 0.5r → 0.5r = 1 → **r = 2.0 Ω**, so **E = 4 + 2 = 6.0 V**!`,
    traps: [
      '**Local action** (zinc eaten away) → fixed by **amalgamating zinc with mercury**; **Polarisation** (H₂ bubbles on copper) → fixed by **MnO₂ depolariser**!',
      'A **lead-acid accumulator** stores **CHEMICAL energy** (NOT electrical charge directly!) and is recharged using **D.C. only**, never A.C.!',
      'Top up a car battery with **distilled water** only (acid doesn’t evaporate — only water does!).',
      '**Terminal PD = EMF** only on **open circuit** (zero current); under load, **V = E − Ir**!',
    ],
  },

  'syl-ibass-physics-88': {
    title: 'Electrical Energy, Power & House Wiring',
    outline: 'P = IV = I²R = V²/R, kWh billing, fuse, earth & ring main',
    body: `**1. Electrical Energy & Power Equations**
When electric current **I** flows through a resistor **R** across potential difference **V** for time **t**:
• **Energy / Heat Dissipated (Joule’s Law):** **E = I V t = I² R t = (V² ÷ R) t** *(joules, J)*.
• **Electric Power:** **P = I V = I² R = V² ÷ R** *(watts, W = J/s)*.
*(Quick comparison: for **constant voltage** [Nigerian 240 V mains], **P = V²/R** → a **lower-resistance** appliance draws **more power**! For **series** resistors [same I], **P = I²R** → **higher R** dissipates more heat!)*

**2. Commercial Electricity Billing (NEPA / DISCO Unit)**
Power companies charge by **energy consumed**, measured in **kilowatt-hours (kWh)** (called **1 Unit** on prepaid meters!):
**1 kWh = 1,000 W × 3,600 s = 3.6 × 10⁶ J (3.6 MJ)**.
**Energy (kWh) = Power (kW) × Time (hours)**
**Total Bill = Energy (kWh) × Tariff (₦ per kWh)**.

**3. Safe Domestic House Wiring (220–240 V A.C.)**
• **Connected in PARALLEL (Ring Main):** Every lamp, TV, and fridge receives the **full 240 V** mains supply and operates **independently** (one blowing out doesn’t kill the whole house!).
• **Three Colour-Coded Wires (Modern Standard):**
  – **Live Wire (Brown / older Red):** Carries alternating high voltage (+/−240 V). **Switches, circuit breakers (MCBs), and FUSES must ALWAYS be wired into the LIVE wire** so turning them off isolates the appliance from danger!
  – **Neutral Wire (Blue / older Black):** Completes the return path back to the substation (~0 V).
  – **Earth Wire (Green/Yellow):** Safety wire connecting the **outer metal casing** of appliances (iron, fridge, washing machine) to a metal rod buried deep in the ground! If a loose live wire touches the casing, a huge fault current rushes safely to earth and **melts the fuse instantly**, saving lives!
• **Choosing a Fuse Rating:** Choose a fuse rated **slightly ABOVE** the appliance’s normal working current (**I = P ÷ V**). Common standard fuses: **3 A, 5 A, 10 A, 13 A**.

**Worked Example 1 — Monthly Prepaid Meter Bill**
*Problem:* A family uses a **2,000 W (2.0 kW)** electric iron for **3.0 hours daily** and five **20 W** LED bulbs for **6.0 hours daily** over **10 days**. At **₦60 per kWh**, calculate the total electricity cost.
*Solution:*
1. Iron energy = 2.0 kW × (3 × 10) h = **60.0 kWh**.
2. Five bulbs total power = 5 × 20 W = 100 W = **0.10 kW** → Energy = 0.10 kW × (6 × 10) h = **6.0 kWh**.
3. Total energy = 60.0 + 6.0 = **66.0 kWh** → Cost = 66.0 × ₦60 = **₦3,960**.

**Worked Example 2 — Fuse Selection & Heating Element Resistance**
*Problem:* An electric kettle is rated **"2,400 W, 240 V"**. Calculate (a) its normal operating current, (b) the correct fuse to fit from {3 A, 5 A, 10 A, 13 A}, and (c) the resistance of its heating coil.
*Solution:*
1. **(a) I = P ÷ V** = 2,400 ÷ 240 = **10.0 A**.
2. **(b) Fuse:** Never pick 10 A (would blow on tiny surge!) — pick the next standard size up: **13 A fuse**!
3. **(c) R = V² ÷ P** = 240² ÷ 2,400 = **24.0 Ω**.`,
    traps: [
      'Switches, MCBs, and **fuses MUST ALWAYS sit in the LIVE wire**, never the neutral wire!',
      '**1 kWh = 3.6 × 10⁶ J** — it is a unit of **ENERGY**, NOT power!',
      'Always pick a fuse rated **slightly HIGHER** than normal working current (e.g. 10 A appliance → **13 A fuse**).',
      '**Plastic-cased** (double-insulated) appliances like phone chargers do **not** require an earth wire.',
    ],
  },

  'syl-ibass-physics-89': {
    title: 'Magnets, Magnetic Fields & Earth’s Magnetism',
    outline: 'Field lines, making/destroying, declination, dip/inclination',
    body: `**1. Magnetic Materials: Soft Iron vs Hard Steel**
Only **ferromagnetic** substances (**iron, steel, nickel, cobalt**) are strongly attracted by magnets. **Like poles repel; unlike poles attract** — remember, **REPULSION is the ONLY sure test for a magnet** (a magnet attracts both an opposite pole *and* unmagnetised iron!).
• **Soft Iron:** Magnetises **easily** and **loses magnetism immediately** when the coil switches off (**temporary magnet**) → ideal for **electromagnets, electric bells, relays, and transformer cores**!
• **Hard Steel:** Harder to magnetise, **retains magnetism permanently** → ideal for **bar magnets, compass needles, and loudspeakers**!

**2. Magnetic Field Lines & Making/Destroying Magnets**
Magnetic field lines map the direction a north pole would move: they always point **from NORTH to SOUTH OUTSIDE** the magnet (south → north inside, forming **closed loops**!), **never cross each other**, and are **crowded closest at the poles** (strongest field!).
• **Magnetising Methods:** **Stroking** (single/divided touch), **electrical method** (direct current **D.C.** inside a solenoid — **right-hand grip rule** shows the North pole!), and **induction**.
• **Demagnetising Methods:** (1) **Heating above the Curie point** (red hot!), (2) **hammering/dropping repeatedly** while aligned **East–West**, (3) **slowly withdrawing from a solenoid carrying A.C. current** *(best laboratory method!)*. Store bar magnets in pairs with **unlike poles beside each other + soft-iron keepers**!

**3. The Earth’s Magnetic Field**
Earth acts as if it contains a giant tilted bar magnet with its **magnetic SOUTH pole near the geographic North Pole** (which attracts the **North-seeking pole** of every compass needle!). Three **magnetic elements** describe Earth’s field at any city:
1. **Angle of Declination (Variation):** Angle between **true geographic North** and **magnetic North** (crucial for pilots and ship navigators!).
2. **Angle of Dip (Inclination, δ):** Angle the Earth’s **total magnetic field (B)** makes with the **horizontal plane** (measured with a **dip circle**!):
   – At the **magnetic equator:** needle rests **horizontally → δ = 0°**!
   – At the **magnetic poles:** needle hangs **vertically → δ = 90°**!
3. **Horizontal Component (B_H):** **B_H = B cos δ**; **Vertical Component:** **B_V = B sin δ**; **tan δ = B_V ÷ B_H**.

**Worked Example 1 — Earth’s Magnetic Field Components**
*Problem:* At a certain town in Nigeria, the horizontal component of Earth’s magnetic field is **B_H = 3.0 × 10⁻⁵ T** and the angle of dip is **δ = 30°**. Calculate (a) the vertical component **B_V** and (b) the total magnetic flux density **B**. (cos 30° = 0.866, tan 30° = 0.577)
*Solution:*
1. **(a) B_V = B_H tan δ** = (3.0 × 10⁻⁵) × 0.577 ≈ **1.73 × 10⁻⁵ T**.
2. **(b) B = B_H ÷ cos δ** = (3.0 × 10⁻⁵) ÷ 0.866 ≈ **3.46 × 10⁻⁵ T**.

**Worked Example 2 — Neutral Point & Soft Iron Core**
*Problem:* (a) Define a **neutral point** in a magnetic field. (b) Why does inserting a **soft-iron bar** inside a solenoid vastly strengthen an electromagnet?
*Solution:*
1. **(a)** A point where the **resultant magnetic field is ZERO** because two opposing magnetic fields cancel completely (e.g., magnet field balancing Earth’s field!).
2. **(b)** Soft iron concentrates magnetic field lines strongly (high permeability) and loses its magnetism instantly when D.C. switches off!`,
    traps: [
      '**Repulsion** — NOT attraction — is the **only conclusive test** that an object is a permanent magnet!',
      'Use **soft iron** for **electromagnets & transformers**, and **steel** for **permanent magnets**!',
      'Angle of dip **δ = 0°** at the **magnetic equator** and **90°** at the **magnetic poles**!',
      'To **magnetise**, use **D.C.**; to **demagnetise**, use **A.C.** and slowly withdraw the bar!',
    ],
  },

  'syl-ibass-physics-90': {
    title: 'Force on Current-Carrying Conductor & Motors',
    outline: 'F = BIL sin θ, Fleming’s Left-Hand Rule, DC motor, galvanometer',
    body: `**1. Magnetic Force on a Current-Carrying Wire (The Motor Effect)**
A straight wire of length **L** carrying steady current **I** inside a uniform magnetic field of flux density **B** (unit: **tesla, T**) experiences a perpendicular mechanical force:
**F = B × I × L × sin θ**
where **θ** is the angle between the wire and the magnetic field lines.
• **Maximum force (θ = 90°, perpendicular):** **F_max = BIL**.
• **Zero force (θ = 0° or 180°, parallel):** **F = 0**!
• **Fleming’s Left-Hand Rule (MOTORS — finding FORCE direction):** Hold thumb, first finger, and second finger of your **LEFT hand** mutually perpendicular (**90°**):
  – **First finger:** Magnetic **F**ield (**N → S**).
  – **Second finger:** Conventional **C**urrent (**+ → −**).
  – **Thumb:** **M**otion / **T**hrust (direction of **Force**!).
• **Force Between Two Parallel Current-Carrying Wires:** Currents in the **SAME direction ATTRACT**; currents in **OPPOSITE directions REPEL**! *(Opposite of electric charges!)*

**2. The Direct-Current (D.C.) Electric Motor**
Converts **electrical energy → mechanical rotational energy**. Its coil sits between strong N–S poles and receives current through **carbon brushes** rubbing against a **split-ring commutator**.
*Why is the split-ring commutator essential?* Every **half-revolution (180°)**, it **reverses the direction of current inside the coil** so that the torque keeps pushing the coil round **continuously in the same direction**!
*(Ways to make a motor spin faster/stronger: **stronger magnet**, **larger current**, **more coil turns**, or a **soft-iron core**!)*

**3. Moving-Coil Galvanometer Conversions (High-Yield JAMB!)**
A sensitive galvanometer has coil resistance **R_g** and full-scale deflection current **I_g** (very tiny, e.g. 1 mA or 10 mA!):
• **Convert to an AMMETER (reads up to large current I):** Connect a **very LOW resistance called a SHUNT (R_s) in PARALLEL** so excess current bypasses the delicate coil!
  Voltage across shunt = Voltage across coil: **(I − I_g) R_s = I_g R_g → R_s = (I_g R_g) ÷ (I − I_g)**.
• **Convert to a VOLTMETER (reads up to high voltage V):** Connect a **very HIGH resistance called a MULTIPLIER (R_m) in SERIES** so total current never exceeds I_g!
  **V = I_g (R_g + R_m) → R_m = (V ÷ I_g) − R_g**.

**Worked Example 1 — Converting a Galvanometer to Ammeter & Voltmeter**
*Problem:* A galvanometer has resistance **R_g = 10 Ω** and gives full-scale deflection at **I_g = 0.01 A (10 mA)**. Find the resistor needed to convert it into (a) a **0 – 1.0 A ammeter** and (b) a **0 – 50 V voltmeter**.
*Solution:*
1. **(a) Ammeter (Shunt in PARALLEL):**
   R_s = (I_g R_g) ÷ (I − I_g) = (0.01 × 10) ÷ (1.0 − 0.01) = 0.10 ÷ 0.99 ≈ **0.101 Ω in parallel**.
2. **(b) Voltmeter (Multiplier in SERIES):**
   R_m = (V ÷ I_g) − R_g = (50 ÷ 0.01) − 10 = 5,000 − 10 = **4,990 Ω in series**.

**Worked Example 2 — Force on a Conductor in a Magnetic Field**
*Problem:* A **0.40 m** copper wire carries **5.0 A** at **30°** to a uniform magnetic field of **0.50 T**. Calculate the force on the wire. (**sin 30° = 0.5**)
*Solution:*
1. F = BIL sin θ = 0.50 × 5.0 × 0.40 × 0.5 = **0.50 N** (perpendicular to both wire and field!).`,
    traps: [
      '**Fleming’s LEFT-Hand Rule = MOTOR** (force from current); **RIGHT-Hand Rule = GENERATOR** (induced current from motion)!',
      '**Shunt** = tiny resistor in **PARALLEL** (makes **ammeter**); **Multiplier** = huge resistor in **SERIES** (makes **voltmeter**)!',
      'Two parallel wires carrying current in the **SAME direction ATTRACT** — never confuse with like electric charges!',
      'A **D.C. motor** uses a **split-ring commutator**; an **A.C. generator** uses **slip rings**!',
    ],
  },
};
