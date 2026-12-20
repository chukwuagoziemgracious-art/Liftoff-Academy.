import type { AuthoredLesson } from './types.ts';

export const FLAGSHIP_PHYSICS_1: Record<string, AuthoredLesson> = {
  'les-phy-1': {
    title: 'Kinematics, Motion Graphs & Projectile Motion in Two Dimensions',
    outline: 'Equations of motion, v-t graphs, free fall, projectiles',
    body: `## 1. Chapter Opening & Learning Objectives

Watch an outfielder in a school football match in Benin City boot a clearing kick high downfield, or trace an orange falling straight from a tree while a crosswind pushes light leaves sideways. To an untrained eye, the flying ball follows one mysterious curve; to a physicist, that curved trajectory splits effortlessly into **two independent straight-line motions**: constant horizontal drifting at steady velocity and uniform vertical acceleration downward under Earth’s gravity. Before calculating ranges or maximum heights, however, every student must understand **why** the four SUVAT equations hold only when acceleration is constant, how areas and slopes extract physics from **velocity-time graphs**, and why a heavy stone and a steel marble dropped together in vacuum hit the floor at the exact same instant.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) distinguish scalar distance/speed from vector displacement/velocity and resolve 2D vectors orthogonally; (b) derive all four uniformly accelerated equations of motion from a velocity-time graph; (c) interpret slopes and areas of *s–t*, *v–t*, and *a–t* graphs; (d) solve vertical free-fall and upward-throw problems cleanly; and (e) derive and compute time of flight, maximum height, horizontal range, and instantaneous velocity components of projectiles launched horizontally or at an angle *θ*.

## 2. Core Exposition: First-Principles Mechanics of Motion

### 2.1 Displacement, Speed, Velocity & Acceleration

**Key Definition — Displacement (*s*) vs Distance (*d*):** **Distance** is the total path length covered by a moving object regardless of direction (a **scalar**, SI unit **m**). **Displacement** is the straight-line change in position measured from start to finish in a **specified direction** (a **vector**, SI unit **m**).

If a student walks **40 m East** along a hostel corridor and turns **30 m North**, total distance is **40 + 30 = 70 m**, whereas the magnitude of displacement by Pythagoras is **√(40² + 30²) = 50 m** at bearing **N 53.1° E**. Similarly, **average speed = total distance ÷ total time**, whereas **average velocity = net displacement ÷ total time**. If a runner completes one full lap of a circular **400 m** track in **50 s**, average speed is *400/50 = **8 m/s***, while average velocity is **0 m/s** because net displacement around a closed loop is zero!

**Key Definition — Acceleration (*a*):** Acceleration is the **rate of change of velocity with time**: **a = (v − u) / t** (SI unit: **m/s²** or **m s⁻²**). Negative acceleration opposing motion (slowing down) is **deceleration (retardation)**. Because velocity is a vector (*magnitude + direction*), an object moving around a roundabout at constant **speed** is still accelerating because its **direction** changes continuously!

### 2.2 Deriving the Four Equations of Uniformly Accelerated Motion (SUVAT)

Wait—these four equations work **ONLY when acceleration *a* is strictly constant**! Let us derive them cleanly from a **velocity–time (*v–t*) graph** where velocity increases linearly from initial velocity **u** at *t = 0* to final velocity **v** at time *t*:

1. **First Equation (From Slope of *v–t* Graph):**
   Gradient = acceleration *a = (v − u) / t* ⇒ rearrange:
   **v = u + at**   *(Equation 1)*
2. **Second Equation (From Area Under *v–t* Trapezium):**
   Displacement *s* equals the area of the trapezium bounded by parallel vertical sides *u* and *v* and width *t*:
   **s = ½(u + v) t**   *(Equation 2)*
3. **Third Equation (Eliminating *v*):**
   Substitute *v = u + at* from Eq. 1 into Eq. 2:
   *s = ½[u + (u + at)] t = ½(2u + at)t* ⇒
   **s = ut + ½at²**   *(Equation 3)*
4. **Fourth Equation (Eliminating *t*):**
   From Eq. 1, *t = (v − u)/a*. Substitute into Eq. 2:
   *s = ½(v + u)(v − u)/a = (v² − u²)/(2a)* ⇒
   **v² = u² + 2as**   *(Equation 4 — indispensable whenever time *t* is unknown!)*

**Graph Rules Summary (Check Axes First!):**
• **Displacement–Time (*s–t*):** **Gradient = velocity**; horizontal line = stationary (*v = 0*); straight sloping line = constant velocity; curving upward = accelerating.
• **Velocity–Time (*v–t*):** **Gradient = acceleration**; **Area under curve = displacement** (subtract negative areas below the time axis for net displacement; add magnitudes for total distance!). Horizontal line = constant velocity (*a = 0*).

### 2.3 Free Fall Under Gravity

Every body falling freely near Earth’s surface (neglecting air resistance) experiences constant downward gravitational acceleration **g ≈ 9.8 m/s²** (**10 m/s²** in JAMB problems), completely independent of its mass! Replace *a* with **−g** (taking upward as positive) or **+g** (taking downward as positive):
• **Dropped from rest (*u = 0*):** *v = gt*, *h = ½gt²*, *v² = 2gh*.
• **Thrown vertically upward at speed *u*:** At the highest point, **instantaneous velocity v = 0**, while acceleration remains **g = 10 m/s² downward** (never zero at the peak!).
  – Time to reach peak: **t_up = u / g**.
  – Maximum height reached: **H_max = u² / (2g)**.
  – Total flight time back to launch level: **T = 2u / g** (motion is symmetrical!).

### 2.4 Two-Dimensional Projectile Motion & Exact Formulas

**Key Definition — Projectile:** Any body given an initial launch velocity and thereafter moving solely under the influence of gravity (air resistance neglected), tracing a curved **parabolic trajectory**.

Resolve initial speed **u** launched at elevation angle **θ** above the horizontal into two completely independent orthogonal axes (**Galileo’s Independence Principle**):
• **Horizontal Axis (*x*):** Zero horizontal acceleration (**a_x = 0**)! Thus horizontal velocity stays **constant** throughout flight:
  **u_x = v_x = u cos θ**   and   **x = (u cos θ) t**.
• **Vertical Axis (*y*):** Constant downward acceleration (**a_y = −g**)! Initial vertical velocity is **u_y = u sin θ**:
  **v_y = u sin θ − gt**   and   **y = (u sin θ)t − ½gt²**.

Applying our vertical free-fall results directly to *u_y = u sin θ* derives all three cornerstone projectile equations without memorisation guesswork:
1. **Time to Maximum Height (*t_p*):** Put *v_y = 0*:
   **t_p = (u sin θ) / g**
2. **Total Time of Flight (*T*) on Level Ground:** By symmetry (*y = 0*):
   **T = 2 t_p = (2u sin θ) / g**
3. **Maximum Height (*H*):** Use *v_y² = u_y² − 2gH* with *v_y = 0*:
   **H = (u² sin² θ) / (2g)**
4. **Horizontal Range (*R*):** Horizontal speed multiplied by total flight time (*R = u_x × T*):
   *R = (u cos θ) × (2u sin θ / g) = u²(2 sin θ cos θ)/g*. Using the trig identity **sin 2θ = 2 sin θ cos θ**:
   **R = (u² sin 2θ) / g**
   • **Maximum Horizontal Range (*R_max*):** Since the maximum value of *sin 2θ* is **1** (when *2θ = 90°*), maximum horizontal range occurs at **θ = 45°**, giving **R_max = u² / g**!
   • **Complementary Angles:** Any two launch angles summing to 90° (**θ** and **90° − θ**, e.g. **25° and 65°**, or **30° and 60°**) satisfy *sin(2(90° − θ)) = sin(180° − 2θ) = sin 2θ*, producing **identical horizontal range R** on level ground! (Notice the smaller angle gets there faster with a lower arc, while the steeper angle flies higher and longer.)
5. **Horizontal Projection from a Cliff of Height *h*:** When fired horizontally (*θ = 0°*) from height *h*, **u_y = 0** initially! Drop time depends ONLY on height: **h = ½gt² ⇒ t = √(2h/g)**, and horizontal range from the cliff base is **R = u × t = u√(2h/g)**.

**Nigerian Context — Sports & Hydraulic Engineering:** Javelin and shot-put athletes on synthetic tracks in Abuja target near-45° release angles (actually slightly under 45° when released above ground level), while firefighting hose nozzles use the steep vs shallow complementary angle principle either to clear tall compound walls (**θ > 45°**) or reach far along open tarmac (**45°**).

**UTME Tip — Velocity at Peak Height Is NOT Zero:** At maximum height of an angled projectile, only **v_y = 0**; the projectile still moves horizontally at **v = u cos θ** with nonzero kinetic energy **½m(u cos θ)²**!

## 3. Illustrated Worked Examples

**Worked Example 1 — Motion Under Uniform Braking & Reaction Distance**
*Problem:* A bus travelling at **30 m/s** along the Lagos–Ibadan Expressway spots a stalled lorry ahead. The driver reacts in **0.5 s** before slamming brakes, decelerating uniformly at **6 m/s²** until rest. Calculate the **total stopping distance**.
**Step-by-Step Solution:**
1. **Thinking (Reaction) Distance *s₁* (constant velocity):**
   *s₁ = u × t_react = 30 × 0.5 = **15 m***.
2. **Braking Distance *s₂* (*u = 30 m/s, v = 0, a = −6 m/s²*):**
   Use *v² = u² + 2as₂*:
   *0 = 30² + 2(−6)s₂ ⇒ 12 s₂ = 900 ⇒ s₂ = 900 ÷ 12 = **75 m***.
3. **Total Stopping Distance:** *s = s₁ + s₂ = 15 + 75 = **90 m***.
**Final Answer:** **90 m** *(Notice omitting the 0.5 s reaction phase gives 75 m—a common trap!)*

**Worked Example 2 — Interpreting a Velocity–Time Graph**
*Problem:* A car starts from rest, accelerates uniformly for **10 s** to reach **20 m/s**, maintains **20 m/s** for **30 s**, and then decelerates uniformly to rest in **5 s**. Find **(a) initial acceleration**, **(b) braking deceleration**, and **(c) total distance covered**.
**Step-by-Step Solution:**
1. **(a) Initial acceleration:** Gradient of first segment = *(20 − 0) / 10 = **2 m/s²***.
2. **(b) Braking deceleration:** Magnitude of last slope = *(20 − 0) / 5 = **4 m/s²*** (*a = −4 m/s²*).
3. **(c) Total distance = Area of trapezium** (top flat base = *30 s*, bottom total base = *10 + 30 + 5 = 45 s*, height = *20 m/s*):
   *s = ½(a + b)h = ½(30 + 45) × 20 = 75 × 10 = **750 m***.
**Final Answer:** **(a) 2 m/s²; (b) 4 m/s²; (c) 750 m**

**Worked Example 3 — Angled Projectile Full Calculations**
*Problem:* A stone is projected at **40 m/s** at **30°** to the horizontal (*g = 10 m/s²*). Calculate **(a) time of flight *T***, **(b) maximum height *H***, **(c) horizontal range *R***, and **(d) speed at highest point**.
**Step-by-Step Solution:**
1. **(a) Time of Flight:** *T = (2u sin θ) / g = (2 × 40 × sin 30°) / 10 = (80 × 0.5) / 10 = 40 / 10 = **4.0 s***.
2. **(b) Maximum Height:** *H = (u² sin² θ) / (2g) = (40² × (0.5)²) / (2 × 10) = (1600 × 0.25) / 20 = 400 / 20 = **20 m***.
3. **(c) Horizontal Range:** *R = u_x × T = (40 cos 30°) × 4.0 = 40 × (√3/2) × 4.0 = **80√3 m** (≈ 138.6 m)*.
   *(Check via formula: u² sin 60° / g = 1600(√3/2)/10 = 80√3 m.)*
4. **(d) Speed at Peak:** Only horizontal component survives: *v = u cos 30° = 40 × √3/2 = **20√3 m/s** (≈ 34.6 m/s)*.
**Final Answer:** **(a) 4.0 s; (b) 20 m; (c) 80√3 m; (d) 20√3 m/s**

**Worked Example 4 — Cliff Horizontal Projectile (Speed on Impact)**
*Problem:* A relief parcel is dropped horizontally at **30 m/s** from a plane flying level at altitude **80 m** (*g = 10 m/s²*). Find **(a) time to reach the ground**, **(b) horizontal distance travelled**, and **(c) resultant speed on impact**.
**Step-by-Step Solution:**
1. **(a) Vertical fall time (*u_y = 0*):** *h = ½gt² ⇒ 80 = ½(10)t² = 5t² ⇒ t² = 16 ⇒ **t = 4.0 s***.
2. **(b) Horizontal advance:** *x = u_x · t = 30 × 4.0 = **120 m***.
3. **(c) Resultant speed:** Vertical impact speed *v_y = gt = 10 × 4 = 40 m/s*; horizontal speed remains *v_x = 30 m/s*. Combine orthogonally (3-4-5 triangle!):
   *v = √(v_x² + v_y²) = √(30² + 40²) = √2500 = **50 m/s***.
**Final Answer:** **(a) 4.0 s; (b) 120 m; (c) 50 m/s**

## 4. Chapter Summary

• **Vectors vs Scalars:** Distance/speed (scalars) track full path; displacement/velocity/acceleration (vectors) track net directed change.
• **SUVAT (Constant *a* only):** *v = u + at*, *s = ½(u + v)t*, *s = ut + ½at²*, *v² = u² + 2as*.
• **Graph Tools:** Slope of *s–t* = velocity; Slope of *v–t* = acceleration; Area under *v–t* = displacement.
• **Projectiles (*a_x = 0, a_y = −g*):** *T = 2u sin θ / g*, *H = u² sin²θ / (2g)*, *R = u² sin 2θ / g*; maximum range at **45°** (*R_max = u²/g*); equal range for complementary angles **θ** and **90° − θ**.

## 5. Graded Exercises

### Section A: Structured Theory Problems (WAEC / NECO Standard)
1. Using a clearly described velocity–time graph, derive **s = ut + ½at²** and **v² = u² + 2as** from first principles.
2. State why two stones dropped from the same height in a vacuum reach the ground simultaneously despite having unequal masses, and explain why air resistance alters this result for a feather.
3. A ball is projected at **50 m/s** at **37°** (*sin 37° = 0.6, cos 37° = 0.8, g = 10 m/s²*). Calculate (a) time of flight, (b) maximum height, (c) horizontal range, and (d) kinetic energy at the highest point if mass = *0.5 kg*.

### Section B: JAMB UTME CBT Practice Questions
1. A particle starts from rest and accelerates uniformly at **4 m/s²**. What distance does it cover during the **5th second** alone?
   (A) 50 m (B) 18 m (C) 32 m (D) 20 m
2. For a fixed launch speed, which elevation angle gives the **same horizontal range** as **22°** on level ground?
   (A) 44° (B) 45° (C) 68° (D) 78°
3. A stone is thrown vertically upward with speed **30 m/s** (*g = 10 m/s²*). At the highest point of its flight:
   (A) Both velocity and acceleration are zero
   (B) Velocity is 30 m/s and acceleration is zero
   (C) Velocity is zero and acceleration is 10 m/s² downward
   (D) Velocity is 10 m/s and acceleration is downward
4. The maximum horizontal range of a projectile is **160 m** (*g = 10 m/s²*). Find its launch speed *u*.
   (A) 16 m/s (B) 40 m/s (C) 80 m/s (D) 20 m/s
5. From the top of a **45 m** tower, a ball is projected horizontally at **12 m/s** (*g = 10 m/s²*). How far from the base of the tower does it strike the ground?
   (A) 36 m (B) 54 m (C) 27 m (D) 60 m

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. See Section 2.2: plot straight line from *(0, u)* to *(t, v)*; slope gives *v = u + at*, trapezium area gives *s = ½(u + v)t*, substituting *v* yields *s = ut + ½at²*, and eliminating *t = (v − u)/a* yields *v² = u² + 2as*.
2. Downward gravitational force *F = mg*; by Newton’s 2nd law *a = F/m = mg/m = g*, so mass cancels completely. Air resistance depends on surface area and speed rather than mass, exerting large upward drag relative to a light feather’s tiny weight.
3. *u_y = 50(0.6) = 30 m/s*; *u_x = 50(0.8) = 40 m/s*. (a) *T = 2(30)/10 = **6.0 s***; (b) *H = 30²/(20) = **45 m***; (c) *R = 40 × 6.0 = **240 m***; (d) At peak, *v = u_x = 40 m/s*, so *KE = ½(0.5)(40)² = **400 J***.

**Section B Answers:**
1. **(B) 18 m** — Distance in 5th second = *s(5) − s(4) = ½(4)(5²) − ½(4)(4²) = 50 − 32 = **18 m**!* *(Never compute total 5 s = 50 m when asked "during the 5th second"!)*
2. **(C) 68°** — Complementary angle = *90° − 22° = **68°***.
3. **(C) Velocity is zero and acceleration is 10 m/s² downward** — Gravity never turns off at the apex!
4. **(B) 40 m/s** — *R_max = u²/g ⇒ u² = 160 × 10 = 1600 ⇒ **u = 40 m/s***.
5. **(A) 36 m** — Fall time from *45 = ½(10)t² ⇒ t² = 9 ⇒ t = 3 s*. Horizontal distance = *12 × 3 = **36 m***.`,
    traps: [
      'At the **highest point** of a vertical throw, *v = 0* but **g = 10 m/s²**; at the peak of an **angled projectile**, **v = u cos θ ≠ 0**.',
      '**Distance in the nth second** = *s(n) − s(n − 1)*, NOT *s(n)*.',
      'Total distance from a *v–t* graph **adds** absolute areas; net displacement **subtracts** negative areas.',
    ],
  },

  'les-phy-2': {
    title: 'Current Electricity: Ohm’s Law, Resistor Networks, EMF, Internal Resistance & Circuits',
    outline: 'Ohm’s law, series/parallel, EMF and r, electrical power',
    body: `## 1. Chapter Opening & Learning Objectives

Switch on the headlamps of a car in Jos whose battery is slightly weak: the bulbs glow normally at idle until the driver turns the ignition starter motor, at which point the headlamps immediately dim! Why does a **12 V car battery** fail to hold a steady **12 V** across the headlamps the moment a large starter current flows? Explaining that everyday mystery requires moving beyond naive *V = IR* to understand **electromotive force (EMF)**, **internal resistance (r)** inside chemical cells, and **lost volts (Ir)** dropped across the battery itself. Current electricity forms one of the highest-weighted pillars of both SS3 WAEC practicals/theory and JAMB UTME Physics.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) define current, potential difference, resistance, and resistivity from charge and energy first principles; (b) distinguish Ohmic conductors from non-Ohmic devices and compute series vs parallel equivalent resistance; (c) distinguish terminal potential difference from EMF using **E = V + Ir = I(R + r)**; (d) solve electrical power, heating, fuse rating, and Nigerian PHCN/kWh electricity tariff problems; and (e) apply Wheatstone bridge and potentiometer zero-current principles accurately.

## 2. Core Exposition: Charge Flow, Resistance & Circuit Laws

### 2.1 Charge, Current, Potential Difference & Resistance

**Key Definition — Electric Current (*I*):** Electric current is the **rate of flow of electric charge** passing any cross-section of a conductor: **I = Q / t** (unit: **ampere, A = C/s**). Charge **Q = It** (1 coulomb = charge carried by 1 A in 1 s, equal to ~6.25 × 10¹⁸ electrons). Conventional current points from **positive (+) to negative (−)** terminal, opposite to electron drift.

**Key Definition — Potential Difference (*V*):** Potential difference between two points is the **electrical energy converted into other forms (heat, light, mechanical work) per unit charge** moving between them: **V = W / Q** (unit: **volt, V = J/C**). An **ammeter** (very low internal resistance) is always wired **in series** with the branch measured; a **voltmeter** (very high internal resistance) is wired **in parallel** across the component.

**Key Definition — Ohm’s Law:** Provided **temperature and physical conditions remain constant**, the current *I* through a metallic conductor is directly proportional to the potential difference *V* across its ends:
**V = I · R**   (or **R = V / I**, unit: **ohm, Ω**)

Conductors obeying straight-line *I–V* proportionality through the origin are **Ohmic** (pure metals like copper, constantan at steady T). **Non-Ohmic conductors** (filament lamp—curves as tungsten heats up; semiconductor diode—conducts sharply in forward bias only; electrolytes; thermistors) violate linearity.

**Resistivity (*ρ*):** For a uniform wire of length *L* and cross-sectional area *A*:
**R = ρL / A**   (unit of resistivity *ρ*: **Ω·m**)
• **Stretching-Wire Volume Conservation Trap:** If a copper wire of length *L* is drawn/stretched to **twice its length (2L)** at constant volume (*V = A₁L₁ = A₂L₂*), its area halves (**A/2**), so its new resistance multiplies by **2 / (1/2) = 4 times (n²R)**!

### 2.2 Series vs Parallel Combinations & Kirchhoff’s Conservation Rules

1. **Resistors in Series (Single Path):**
   • **Same current *I*** flows through every resistor (conservation of charge).
   • Total p.d. splits proportionally: **V = V₁ + V₂ + V₃**.
   • Combined resistance: **R_T = R₁ + R₂ + R₃** (always **larger** than the largest individual resistor).
2. **Resistors in Parallel (Branched Paths):**
   • **Same voltage *V*** appears across every parallel branch.
   • Main current splits inversely to resistance (conservation of charge): **I = I₁ + I₂ + I₃** (smaller resistor draws larger current!).
   • Combined resistance: **1 / R_T = 1 / R₁ + 1 / R₂ + 1 / R₃**.
   • Fast two-resistor rule: **R_T = (R₁ · R₂) / (R₁ + R₂)**; *N* identical *R* in parallel give **R / N** (always **smaller** than the smallest branch resistor!).

### 2.3 EMF, Internal Resistance & Cell Combinations

**Key Definition — Electromotive Force (EMF, *E*):** The **total electrical energy supplied per coulomb of charge** by a source across the **entire circuit** (external + internal), equal to the terminal voltmeter reading on an **open circuit (when I = 0)**.

Inside every dry cell, accumulator, or generator, electrolyte and electrodes oppose current with an **internal resistance *r***. By energy conservation:
**E = V + Ir = I(R + r)**   ⇒   **I = E / (R + r)**   and   **V = IR = E − Ir**

Here **V = IR** is the **terminal potential difference** across the external load *R*, while **Ir** is the **lost volts** wasted heating the inside of the cell!
• **Determining *E* and *r* Graphically (WAEC Practical!):** Rearrange **V = −rI + E**. Plotting terminal voltage **V** (y-axis) against current **I** (x-axis) yields a straight line sloping downward: **y-intercept = EMF (E)**, and **slope = −r**! Alternatively, plotting **1/I** vs **R** (*1/I = (1/E)R + r/E*) gives **slope = 1/E** and **x-intercept = −r**.
• **Maximum Power Transfer:** A cell delivers **maximum useful power** to an external load *R* strictly when **load resistance equals internal resistance (R = r)**!
• **Series vs Parallel Identical Cells (*n* cells each of EMF *E*, internal resistance *r*):**
  – **Series (correctly aided):** *E_total = nE*, *r_total = nr*. (If **one cell is reversed**, total EMF drops by **2E**: *E_net = (n − 2)E* while *r_total* STILL adds as *nr*!)
  – **Parallel:** *E_total = E* (unchanged!), *r_total = r / n* (lower internal drop, longer battery life!).

### 2.4 Electrical Energy, Power & Domestic Billing (kWh)

Combining *W = QV* with *Q = It* and *V = IR* gives three equivalent electrical power equations:
**P = IV = I²R = V²/R**   (unit: **watt, W = J/s**)   and   **Energy E = Pt = IVt = I²Rt = (V²/R)t** (joules).
• Use **P = I²R** when current *I* is shared (transmission power loss along cables = *I²R_line* — explaining why stepped-up **high voltage** lowers *I* and slashes grid losses along Kainji–Lagos lines!).
• Use **P = V²/R** when supply voltage *V* is fixed (domestic appliances wired in parallel!).
• **Commercial Electricity Unit (Kilowatt-hour, kWh):** **1 kWh = 1,000 W × 3,600 s = 3.6 × 10⁶ J**. Cost = *(Total kW × Hours) × Rate per kWh*.

**Nigerian Context — Domestic Wiring & Earthing:** Household sockets in Nigeria supply ~**220–240 V, 50 Hz AC** in **parallel** so each fan, refrigerator, and bulb receives full mains voltage and operates independently. Live wire (brown/red) feeds the fuse and switch (**NEVER put switch or fuse on neutral!**); Neutral (blue/black) returns current at ~0 V; Earth (green/yellow) protects metal casings from electrocution.

### 2.5 Wheatstone Bridge & Potentiometer Mastery

• **Balanced Wheatstone Bridge (Metre Bridge):** Null galvanometer deflection (*I_G = 0*) occurs strictly when **R₁ / R₂ = R₃ / R₄** (on a uniform 100 cm metre bridge wire, **R_x / R_std = l₁ / (100 − l₁)**).
• **Potentiometer Advantage Over Voltmeter:** Measures true EMF at **exact balance point (*zero current drawn*)**, avoiding any *Ir* terminal voltage drop error! At balance lengths *l₁, l₂*: **E₁ / E₂ = l₁ / l₂**.

## 3. Illustrated Worked Examples

**Worked Example 1 — Mixed Parallel–Series Network with EMF & Internal Resistance**
*Problem:* Two resistors **6 Ω** and **3 Ω** connected in **parallel** are wired in **series** with a **4 Ω** resistor and a cell of **EMF 12 V** and **internal resistance 2 Ω**. Calculate **(a) total external resistance**, **(b) main circuit current**, **(c) current through the 6 Ω resistor**, and **(d) terminal potential difference**.
**Step-by-Step Solution:**
1. **(a) Parallel block first:** *R_p = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω*.
   Add series *4 Ω* resistor: *R_ext = 2 + 4 = **6 Ω***.
2. **(b) Main circuit current:** *I = E / (R_ext + r) = 12 / (6 + 2) = 12 / 8 = **1.5 A***.
3. **(c) Voltage across parallel pair:** *V_p = I × R_p = 1.5 × 2 = 3.0 V*.
   Current in *6 Ω* branch: *I₆ = V_p / 6 = 3.0 / 6 = **0.5 A***. *(Remaining 1.0 A flows through 3 Ω!)*
4. **(d) Terminal p.d.:** *V = I × R_ext = 1.5 × 6 = **9.0 V*** (check: *E − Ir = 12 − 1.5(2) = 9.0 V*!).
**Final Answer:** **(a) 6 Ω; (b) 1.5 A; (c) 0.5 A; (d) 9.0 V**

**Worked Example 2 — Determining E and r from Two Load Measurements**
*Problem:* A battery supplies **0.5 A** when connected to a **10 Ω** resistor and **1.0 A** when connected to a **4 Ω** resistor. Calculate **(a) its internal resistance r** and **(b) its EMF E**.
**Step-by-Step Solution:**
1. Set up two simultaneous equations using *E = I(R + r)*:
   – Case 1: *E = 0.5(10 + r) = 5 + 0.5r*
   – Case 2: *E = 1.0(4 + r) = 4 + r*
2. Equate both expressions for *E*:
   *5 + 0.5r = 4 + r ⇒ 1 = 0.5r ⇒ **r = 2 Ω***.
3. Substitute *r = 2 Ω* back into Case 2: *E = 4 + 2 = **6.0 V***.
**Final Answer:** **r = 2 Ω; E = 6.0 V**

**Worked Example 3 — Nigerian Prepaid Meter Billing & Fuse Selection**
*Problem:* A hostel uses four **15 W** LED bulbs for **6 hours/day**, one **1,500 W** electric iron for **40 minutes/day**, and one **120 W** TV for **5 hours/day**. Find the **30-day energy bill** at **₦75 per kWh**, and determine whether a **5 A fuse** suffices for the iron alone on a **240 V** mains socket.
**Step-by-Step Solution:**
1. Daily energy (convert watts to kW and minutes to hours!):
   – Bulbs: *4 × 0.015 kW × 6 h = 0.36 kWh*
   – Iron: *1.5 kW × (40/60) h = 1.00 kWh*
   – TV: *0.12 kW × 5 h = 0.60 kWh*
   – Total daily = *0.36 + 1.00 + 0.60 = **1.96 kWh/day***.
2. 30-day cost: *1.96 × 30 × ₦75 = 58.8 × ₦75 = **₦4,410***.
3. Iron current: *I = P / V = 1500 / 240 = **6.25 A***. A **5 A fuse will blow immediately**—use a **10 A or 13 A fuse** instead!
**Final Answer:** **₦4,410 monthly; 5 A fuse blows (draws 6.25 A)**

**Worked Example 4 — Bulb Brightness vs Resistance Rating**
*Problem:* Two filament lamps rated **100 W, 220 V** and **40 W, 220 V** are wired **(a) in parallel** and **(b) in series** across a **220 V** mains supply. State which lamp glows **brighter** in each case!
**Step-by-Step Solution:**
1. Compute lamp resistances from *R = V² / P*:
   *R₁₀₀ = 220² / 100 = 484 Ω*; *R₄₀ = 220² / 40 = 1,210 Ω*. Notice the **40 W bulb has HIGHER resistance**!
2. **(a) In Parallel:** Both share *220 V* (**P = V²/R**). Lower resistance draws more power → **100 W lamp glows brighter** (normal rating).
3. **(b) In Series:** Both carry identical current *I* (**P = I²R**). Higher resistance dissipates more power → **40 W lamp glows brighter!** *(Classic UTME conceptual trap!)*
**Final Answer:** **(a) 100 W brighter in parallel; (b) 40 W brighter in series**

## 4. Chapter Summary

• **Core Relations:** *I = Q/t*, *V = W/Q = IR*, *R = ρL/A* (stretching length *n×* multiplies *R* by *n²*).
• **Networks:** Series adds (*R = ΣRᵢ*, same *I*); parallel sums reciprocals (*1/R = Σ1/Rᵢ*, same *V*).
• **Cell Circuit Equation:** *E = V + Ir = I(R + r)*; terminal *V = E − Ir* drops linearly with current *I*.
• **Power & Billing:** *P = IV = I²R = V²/R*; *1 kWh = 3.6 × 10⁶ J*; max power transfer at *R = r*.
• **Null Instruments:** Balanced metre bridge satisfies *R₁/R₂ = l₁/(100 − l₁)*; potentiometer measures true EMF with zero current draw.

## 5. Graded Exercises

### Section A: Structured Theory Problems (WAEC / NECO Standard)
1. Distinguish carefully between **electromotive force (EMF)** and **terminal potential difference**, explaining mathematically why terminal p.d. equals EMF only on open circuit.
2. A cylindrical copper wire of resistance **3.0 Ω** is melted and redrawn uniformly to **three times** its original length. Assuming resistivity stays constant, calculate its **new resistance**.
3. Three identical cells, each of **EMF 1.5 V** and **internal resistance 0.5 Ω**, are joined in **series** with one cell accidentally **reversed**, and connected across a **2.5 Ω** external resistor. Find the circuit current.

### Section B: JAMB UTME CBT Practice Questions
1. A cell of EMF **3.0 V** and internal resistance **1 Ω** drives a **5 Ω** external resistor. What is the terminal potential difference?
   (A) 0.5 V (B) 2.5 V (C) 3.0 V (D) 2.0 V
2. Two resistors of **12 Ω** and **4 Ω** are connected in parallel. What is their equivalent resistance?
   (A) 16 Ω (B) 8 Ω (C) 3 Ω (D) 6 Ω
3. How much heat energy is dissipated in **2 minutes** by a **10 Ω** heating coil carrying **3 A**?
   (A) 180 J (B) 5,400 J (C) 10,800 J (D) 900 J
4. In a balanced metre bridge, an unknown resistor **X** in the left gap balances a **20 Ω** standard resistor in the right gap at **40 cm** from the left end. Calculate **X**.
   (A) 30.0 Ω (B) 13.3 Ω (C) 8.0 Ω (D) 50.0 Ω
5. Why is electric power transmitted over the Nigerian national grid at **330 kV** rather than **240 V**?
   (A) High voltage decreases cable resistance
   (B) High voltage reduces current for a given power, cutting *I²R* heat loss
   (C) Low voltage cannot travel through aluminium cables
   (D) High voltage speeds up electrons to light speed

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. EMF is total energy supplied per coulomb across the whole circuit (*E = I(R + r)*), while terminal p.d. is work done per coulomb across the external load alone (*V = IR = E − Ir*). When *I = 0* (open circuit), *Ir = 0*, so *V = E*.
2. Constant volume: *A₂ = A₁/3* when *L₂ = 3L₁*. Thus *R₂ = ρ(3L₁)/(A₁/3) = 9(ρL₁/A₁) = 9 × 3.0 = **27.0 Ω***.
3. Net EMF of 3 cells with 1 reversed: *E_net = 1.5 + 1.5 − 1.5 = **1.5 V*** (reversed cell cancels one forward cell!). **Crucial:** internal resistances STILL add normally: *r_total = 3 × 0.5 = **1.5 Ω***. Current *I = 1.5 / (2.5 + 1.5) = 1.5 / 4.0 = **0.375 A***.

**Section B Answers:**
1. **(B) 2.5 V** — *I = 3.0 / (5 + 1) = 0.5 A*; *V = IR = 0.5 × 5 = **2.5 V***.
2. **(C) 3 Ω** — *R = (12 × 4)/(12 + 4) = 48/16 = **3 Ω***.
3. **(C) 10,800 J** — Convert *t = 2 min = 120 s*; *H = I²Rt = 3² × 10 × 120 = 90 × 120 = **10,800 J***.
4. **(B) 13.3 Ω** — *X / 20 = 40 / (100 − 40) = 40 / 60 = 2/3 ⇒ X = 40/3 = **13.3 Ω***.
5. **(B) High voltage reduces current for a given power, cutting *I²R* heat loss** — Since *P = IV*, boosting *V* reduces *I* proportionally, slashing *I²R* losses by the square of the voltage step-up ratio.`,
    traps: [
      'When **1 of n identical series cells is reversed**, net EMF drops to **(n − 2)E**, while internal resistance STILL sums to **nr**.',
      'Stretching a wire to **n× length** multiplies resistance by **n²** (area shrinks by *n*).',
      'Fuses and switches are wired exclusively on the **LIVE wire**, never the neutral wire.',
    ],
  },
};
