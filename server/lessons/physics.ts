import type { AuthoredLesson } from './types.ts';

export const PHYSICS_LESSONS: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-27': {
    title: 'Measurements, Units & Vernier/Micrometer Instruments',
    outline: 'Length instruments, vernier caliper, micrometer, parallax error',
    body:
      '**Length Measuring Instruments & Precision**\n' +
      '• **Metre rule:** Least count **0.1 cm (1 mm)** — suitable for lengths like books or tables.\n' +
      '• **Vernier caliper:** Least count **0.01 cm (0.1 mm)** — measures internal diameter, external diameter, and depth of hollow tubes.\n' +
      '  Reading = **Main scale reading + (Vernier coincidence × 0.01 cm)**.\n' +
      '• **Micrometer screw gauge:** Least count **0.001 cm (0.01 mm)** — measures very thin wires, ball bearings, or sheet thickness.\n' +
      '  Reading = **Main sleeve reading + (Thimble reading × 0.01 mm)**.\n' +
      'Always check for **zero error**: subtract a positive zero error; add a negative zero error.',
    traps: ['Never forget to keep your eye **perpendicular** to the scale mark to prevent **parallax error**.'],
  },
  'syl-ibass-physics-28': {
    title: 'Mass vs Weight & Beam Balance',
    outline: 'Mass vs weight, inertia, beam balance vs spring balance',
    body:
      '**Mass vs Weight**\n' +
      '• **Mass (m):** Quantity of matter in a body (**kg**, scalar). **Constant everywhere** (Earth, Moon, deep space). Measures **inertia**. Measured with a **beam balance / lever balance**.\n' +
      '• **Weight (W = mg):** Gravitational pull on a body (**Newton N**, vector). **Changes with gravity** (on the Moon, g ≈ g_Earth/6, so weight drops to 1/6 while mass stays identical!). Measured with a **spring balance**.',
    traps: ['An object moving from Earth to the Moon has the **same mass** and **1/6 the weight** — never say both change!'],
  },
  'syl-ibass-physics-29': {
    title: 'Measurement of Time',
    outline: 'Stopwatch, simple pendulum, heartbeats, periodic motion',
    body:
      '**Measuring Time**\n' +
      'SI unit: **second (s)**. Devices rely on **regularly repeating (periodic) motion**: simple pendulum, quartz crystal oscillator, ticker-tape timer (50 Hz → 1 dot every 0.02 s), stopwatch.\n' +
      '• **Simple Pendulum Period:** **T = 2π√(L/g)**.\n' +
      '  Period depends on **length L** and **gravity g** — **independent of bob mass or small amplitude**!\n' +
      '• To reduce human reaction-time error, always time **20 oscillations** and divide total time by 20.',
    traps: ['Doubling the mass of a pendulum bob does **NOT** change its period T. Quadrupling length L **doubles** T.'],
  },
  'syl-ibass-physics-30': {
    title: 'Fundamental & Derived Physical Quantities',
    outline: '7 SI base quantities, derived units, metric prefixes',
    body:
      '**Seven Fundamental (Base) SI Quantities**\n' +
      'Length (**m**) | Mass (**kg**) | Time (**s**) | Electric current (**A**) | Temperature (**K**) | Luminous intensity (**cd**) | Amount of substance (**mol**).\n\n' +
      '**Key Derived Quantities & Equivalent Units**\n' +
      '• **Force (N):** kg·m·s⁻²\n' +
      '• **Work / Energy (J):** N·m = kg·m²·s⁻²\n' +
      '• **Power (W):** J·s⁻¹ = kg·m²·s⁻³\n' +
      '• **Pressure (Pa):** N·m⁻² = kg·m⁻¹·s⁻²\n' +
      '• **Charge (C):** A·s | **Potential Difference (V):** J·C⁻¹\n' +
      '• **Prefixes:** kilo (10³), mega (10⁶), milli (10⁻³), micro (10⁻⁶), nano (10⁻⁹).',
    traps: ['**Electric current (A)** is fundamental — **electric charge (C = A·s)** is derived!'],
  },
  'syl-ibass-physics-31': {
    title: 'Dimensions & Dimensional Analysis',
    outline: '[M], [L], [T], checking equations, finding unknown powers',
    body:
      '**Basic Dimensions:** Mass **[M]**, Length **[L]**, Time **[T]**, Current **[I]**.\n' +
      '• Speed = **[LT⁻¹]** | Acceleration = **[LT⁻²]** | Force = **[MLT⁻²]**\n' +
      '• Momentum / Impulse = **[MLT⁻¹]** | Work / Energy / Torque = **[ML²T⁻²]**\n' +
      '• Power = **[ML²T⁻³]** | Pressure = **[ML⁻¹T⁻²]** | Density = **[ML⁻³]**\n\n' +
      '**Uses of Dimensional Analysis**\n' +
      '1. **Verify equations:** Every added/subtracted term must have **identical dimensions**.\n' +
      '2. **Derive formula exponents:** e.g., T = k Lᵃ gᵇ → [T] = [L]ᵃ [LT⁻²]ᵇ → b = −½, a = ½ → T ∝ √(L/g).\n' +
      'Limitation: Cannot find dimensionless constants like 2π or ½.',
    traps: ['**Work/Energy** and **Moment/Torque** share the exact same dimensions [ML²T⁻²], even though one is scalar and the other is a vector!'],
  },
  'syl-ibass-physics-32': {
    title: 'Errors & Limitations of Experimental Measurements',
    outline: 'Systematic vs random error, % error, significant figures',
    body:
      '**Types of Experimental Error**\n' +
      '• **Systematic Error:** Consistently shifts readings in **one direction** (e.g., zero error, uncalibrated meter). Cannot be fixed by averaging — fix the instrument!\n' +
      '• **Random Error:** Fluctuates unpredictably above and below true value (e.g., reaction time, small gusts). Reduced by **taking repeated readings and averaging**.\n' +
      '• **Accuracy** = closeness to true value. **Precision** = closeness of repeated readings to each other.\n' +
      '• **Percentage Error = (|Measured − True| ÷ True) × 100%** (or `least count / reading × 100%` for uncertainty).',
    traps: ['A reading can be very **precise** (repeats 5.12, 5.12, 5.13) yet **inaccurate** if the instrument has a zero error!'],
  },
  'syl-ibass-physics-33': {
    title: 'Position, Distance, Displacement, Speed & Velocity',
    outline: 'Distance vs displacement, speed vs velocity, x–t & v–t graphs',
    body:
      '• **Distance** (scalar): total path length travelled. **Displacement** (vector): straight-line distance from start to finish **with direction** (returning to start = **0 displacement**!).\n' +
      '• **Speed = distance / time** (scalar). **Velocity = displacement / time** (vector).\n' +
      '• **Average Speed** for equal distances at speeds v₁ & v₂ = **2v₁v₂ / (v₁ + v₂)** (harmonic mean — NOT simple average!).\n' +
      '• **Graphs:** Gradient of **displacement–time** = velocity. Gradient of **velocity–time** = acceleration; **area under v–t graph** = total displacement.',
    traps: ['Walking 3 m East then 4 m North gives distance = **7 m**, displacement = **5 m** (Pythagoras!).'],
  },
  'syl-ibass-physics-34': {
    title: 'Scalars & Vectors (Resultants & Resolution)',
    outline: 'Scalar vs vector, resultant force, perpendicular components',
    body:
      '**Scalars** have magnitude only (mass, time, speed, energy, temperature, distance, work, power).\n' +
      '**Vectors** have magnitude **AND direction** (displacement, velocity, acceleration, force, momentum, weight, electric/magnetic field).\n\n' +
      '**Adding Vectors**\n' +
      '• **Same direction (0°):** R = A + B (max). **Opposite (180°):** R = |A − B| (min).\n' +
      '• **Perpendicular (90°):** **R = √(A² + B²)**, angle **tan θ = B / A**.\n' +
      '• **General angle θ:** **R² = A² + B² + 2AB cos θ**.\n' +
      '• **Resolving a force F at angle θ to horizontal:** Horizontal **Fₓ = F cos θ**; Vertical **Fᵧ = F sin θ**.',
    traps: ['Resultant of two forces A and B always lies **between |A − B| and A + B**. E.g., 5 N and 8 N can NEVER produce a resultant of 2 N or 15 N!'],
  },
  'syl-ibass-physics-36': {
    title: 'Relative Motion & Types of Forces',
    outline: 'Relative velocity, contact vs field forces, upthrust/tension',
    body:
      '**Relative Velocity**\n' +
      '• Objects moving in the **same direction:** v_rel = **|v₁ − v₂|**.\n' +
      '• Objects moving in **opposite directions:** v_rel = **v₁ + v₂** (cars pass faster!).\n' +
      '• Boat crossing river perpendicular to current: resultant velocity = √(v_boat² + v_river²).\n\n' +
      '**Contact vs Non-Contact (Field) Forces**\n' +
      '• **Contact Forces** (require physical touch): friction, tension, normal reaction, upthrust, push/pull, air drag.\n' +
      '• **Field Forces** (act at a distance): gravitational force, electrostatic force, magnetic force, nuclear force.',
    traps: ['Two cars moving toward each other at 60 km/h and 40 km/h have relative speed **100 km/h**, not 20 km/h!'],
  },
  'syl-ibass-physics-37': {
    title: 'Equations of Uniformly Accelerated Linear Motion',
    outline: 'v = u + at, s = ut + ½at², v² = u² + 2as, free fall',
    body:
      '**Four SUVAT Equations (Constant Acceleration Only)**\n' +
      '1. **v = u + at**\n' +
      '2. **s = ½(u + v)t**\n' +
      '3. **s = ut + ½at²**\n' +
      '4. **v² = u² + 2as**\n' +
      '**Problem Triggers:** "starts from rest" → **u = 0**; "comes to rest / stops" → **v = 0**; "deceleration" → **a is negative**.\n' +
      '**Vertical Free Fall (g = 10 m/s²):** Going **up**: a = −g, **v = 0 at max height** (**H = u²/2g**, time up = **u/g**). Dropping down: a = +g, u = 0.',
    traps: ['At maximum height of a vertically thrown ball, **velocity = 0** but **acceleration = 10 m/s² downward** (NOT zero!).'],
  },
  'syl-ibass-physics-38': {
    title: 'Projectile Motion',
    outline: 'uₓ & uᵧ, time of flight, max height, horizontal range',
    body:
      'A projectile combines **constant horizontal velocity** (uₓ = u cos θ, **aₓ = 0**) and **vertical free fall** (uᵧ = u sin θ, **aᵧ = −g**), tracing a **parabola**.\n' +
      '• **Time to max height:** t = **(u sin θ) / g**\n' +
      '• **Total Time of Flight:** **T = (2u sin θ) / g**\n' +
      '• **Maximum Height:** **H = (u² sin² θ) / (2g)**\n' +
      '• **Horizontal Range:** **R = (u² sin 2θ) / g** (maximum when **θ = 45°**, where R_max = u²/g!)\n' +
      '• Complementary angles (**θ and 90° − θ**, e.g., 30° & 60°) give **identical range**.',
    traps: ['At the highest point of a projectile, total speed is **u cos θ** (horizontal component) — NOT zero!'],
  },
  'syl-ibass-physics-39': {
    title: 'Newton’s Laws of Motion, Momentum & Impulse',
    outline: '1st/2nd/3rd laws, F = ma, impulse = Ft = Δp, recoil',
    body:
      '• **1st Law (Inertia):** A body stays at rest or constant velocity unless acted on by a net external force.\n' +
      '• **2nd Law:** Net force equals rate of change of momentum: **F = (mv − mu)/t = ma**.\n' +
      '• **3rd Law:** Every action has an **equal and opposite reaction** acting on **different bodies**.\n' +
      '• **Impulse:** **I = F·t = Δp = m(v − u)** (Ns or kg·m/s). Airbags/seatbelts increase **t**, lowering peak impact force **F**.\n' +
      '• **Conservation of Linear Momentum:** Total momentum before collision = total momentum after: **m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂** (gun recoil: **MV = −mv**).',
    traps: ['Action and reaction forces never cancel each other because they act on **two different bodies**!'],
  },
  'syl-ibass-physics-40': {
    title: 'Uniform Circular Motion',
    outline: 'Angular velocity ω, v = rω, centripetal force mv²/r',
    body:
      'A body moving in a circle of radius **r** at constant speed **v** is **accelerating** because its **direction continuously changes**!\n' +
      '• **Angular speed:** **ω = θ/t = 2πf = 2π/T** (rad/s)\n' +
      '• **Linear–angular link:** **v = rω**\n' +
      '• **Centripetal acceleration (toward centre):** **a = v²/r = rω²**\n' +
      '• **Centripetal force (toward centre):** **F = mv²/r = mrω²** (provided by tension, gravity, or road friction).\n' +
      'Roads are **banked** on curves so the normal reaction supplies centripetal force safely.',
    traps: ['If a whirling string snaps, the stone flies off along the **tangent** — NOT radially outward!'],
  },
  'syl-ibass-physics-41': {
    title: 'Simple Harmonic Motion (SHM)',
    outline: 'a = −ω²x, max speed/accel, pendulum & spring period, energy',
    body:
      'Defining condition: **Acceleration is directly proportional to displacement and directed toward equilibrium:** **a = −ω²x**.\n' +
      '• **Velocity at displacement x:** **v = ω√(A² − x²)** (maximum at **centre x = 0**: v_max = ωA; zero at extremes x = ±A).\n' +
      '• **Max acceleration (at extremes x = ±A):** **a_max = ω²A**.\n' +
      '• **Simple pendulum:** **T = 2π√(L/g)** | **Loaded spring:** **T = 2π√(m/k)**.\n' +
      '• **Energy exchange:** Total mechanical energy **½kA²** is constant — **max KE at centre**, **max PE at extremes**.',
    traps: ['At the **extreme ends**, speed = 0 while **acceleration and restoring force are MAXIMUM**!'],
  },
  'syl-ibass-physics-42': {
    title: 'Gravitational Field, Weight & Escape Velocity',
    outline: 'Newton’s law of gravitation, g = GM/r², escape velocity',
    body:
      '• **Newton’s Law of Universal Gravitation:** **F = G·m₁m₂ / r²** (G = 6.67 × 10⁻¹¹ N·m²/kg²).\n' +
      '• **Gravitational Field Strength (g):** Force per unit mass: **g = F/m = GM/r²** (m/s² or N/kg). Falls off with **inverse square of distance** (double r → **g/4**!).\n' +
      '• **Gravitational Potential:** **V = −GM/r** (always negative; zero at infinity).\n' +
      '• **Escape Velocity:** **v_e = √(2gR) = √(2GM/R)** (independent of rocket mass! ≈ 11.2 km/s on Earth).',
    traps: ['Doubling height above Earth’s *centre* cuts gravity to **¼**, NOT ½!'],
  },
  'syl-ibass-physics-44': {
    title: 'Moments, Torque & Principle of Moments',
    outline: 'Moment = F × d⊥, balanced seesaw, couples',
    body:
      '• **Moment of a Force (Torque):** **M = F × d⊥** (unit: **N·m**, where d⊥ is the **perpendicular** distance from the pivot/fulcrum).\n' +
      '• **Principle of Moments:** At rotational equilibrium, **Sum of Clockwise Moments = Sum of Anticlockwise Moments** about any pivot.\n' +
      '• **Couple:** Two equal, parallel, opposite forces not in the same line — produce pure rotation (**Torque = F × separation between forces**). Example: turning a steering wheel or tap.',
    traps: ['For a uniform metre rule of mass m, remember to include its **weight (mg)** acting straight down at the **50 cm mark**!'],
  },
  'syl-ibass-physics-45': {
    title: 'Equilibrium of Rigid Bodies & Resolution of Forces',
    outline: 'ΣFₓ = 0, ΣFᵧ = 0, ΣM = 0, triangle of forces, Lami’s theorem',
    body:
      '**Two Conditions for Complete Static Equilibrium**\n' +
      '1. **Translational equilibrium:** Vector sum of all forces = 0 (**ΣFₓ = 0** and **ΣFᵧ = 0**; upward forces = downward forces).\n' +
      '2. **Rotational equilibrium:** Sum of clockwise moments = Sum of anticlockwise moments (**ΣM = 0**).\n' +
      'For **3 non-parallel coplanar forces** in equilibrium: they are concurrent, form a closed **triangle of forces**, and obey **Lami’s Theorem**: F₁/sin α = F₂/sin β = F₃/sin γ.',
    traps: ['Zero net force alone does NOT guarantee equilibrium — a couple has zero net force yet still spins!'],
  },
  'syl-ibass-physics-46': {
    title: 'Centre of Gravity & Stability',
    outline: 'CG location, stable/unstable/neutral equilibrium',
    body:
      'The **Centre of Gravity (CG)** is the point through which a body’s total weight appears to act.\n' +
      '• **Stable Equilibrium (cone on base):** Slight tilt **raises** CG → falls back to original position.\n' +
      '• **Unstable Equilibrium (cone on tip):** Slight tilt **lowers** CG → topples over.\n' +
      '• **Neutral Equilibrium (sphere / cylinder on side):** Slight push keeps CG at the **same height**.\n' +
      '**How to increase stability:** **Lower the CG** (heavy base) and **widen the base area** (why racing cars are low and wide!).',
    traps: ['Stability drops whenever the vertical line through the CG falls **outside** the object’s base of support.'],
  },
  'syl-ibass-physics-47': {
    title: 'Work, Energy & Power',
    outline: 'W = Fd cos θ, KE = ½mv², PE = mgh, P = W/t = Fv, conservation',
    body:
      '• **Work:** **W = F·d·cos θ** (Joules, scalar). **Zero work** when force is perpendicular to motion (carrying a bucket horizontally, satellite orbiting).\n' +
      '• **Kinetic Energy:** **KE = ½mv²** (double speed → **4× KE**!).\n' +
      '• **Gravitational PE:** **PE = mgh**.\n' +
      '• **Conservation of Energy:** Energy cannot be created or destroyed, only transformed (falling ball: mgh → ½mv²).\n' +
      '• **Power:** **P = W/t = E/t = F·v** (Watts; 1 hp ≈ 746 W; **1 kWh = 3.6 × 10⁶ J**).',
    traps: ['Waiter carrying a tray horizontally at steady speed does **zero physical work against gravity** because force (up) ⊥ displacement (horizontal)!'],
  },
  'syl-ibass-physics-48': {
    title: 'Energy & Society (Renewable vs Non-Renewable)',
    outline: 'Fossil fuels, renewables, energy conservation, environmental impact',
    body:
      '• **Non-Renewable Sources** (finite, deplete & pollute): **coal, crude oil/petrol, natural gas, nuclear uranium**.\n' +
      '• **Renewable Sources** (replenish naturally, low carbon): **solar, hydro (water), wind, biomass/biogas, geothermal, tidal/wave**.\n' +
      '• Most everyday electricity relies on converting chemical/potential/nuclear energy → kinetic turbine energy → electrical energy via generators.',
    traps: ['Nuclear energy produces almost zero CO₂ during operation, yet it is still **non-renewable** because uranium ore is finite!'],
  },
  'syl-ibass-physics-49': {
    title: 'Hydroelectric Dams & Energy Production',
    outline: 'Kainji/Jebba/Shiroro, PE → KE → electrical, head & flow rate',
    body:
      'A hydroelectric dam stores water at height **h** behind a thick concrete wall (thicker at the **base** because liquid pressure **P = ρgh** increases with depth!).\n' +
      '**Energy Chain:** Gravitational **PE** (reservoir) → **KE** (penstock pipes) → Mechanical rotational **KE** (turbines) → **Electrical energy** (generators).\n' +
      '**Max Power:** **P = η × (m/t) × g × h** (η = efficiency).\n' +
      'Nigerian examples: **Kainji Dam, Jebba Dam, Shiroro Dam** (all on the River Niger/Kaduna system).',
    traps: ['Dam walls are built widest at the **bottom** strictly because hydrostatic pressure P = ρgh is highest at greatest depth.'],
  },
  'syl-ibass-physics-50': {
    title: 'Nuclear Energy & Solar Energy',
    outline: 'E = Δmc², solar cells/collectors, advantages & limits',
    body:
      '• **Nuclear Energy:** Mass defect converts to huge energy via **E = Δmc²** (c = 3 × 10⁸ m/s). **Fission** splits ²³⁵U in reactors; **Fusion** joins hydrogen isotopes in the Sun.\n' +
      '• **Solar Energy:** **Photovoltaic (solar) cells** convert sunlight **directly into DC electricity** (semiconductors). **Solar water heaters** absorb thermal infrared using blackened copper pipes.\n' +
      'Pros of solar: clean, silent, abundant in Nigeria; Cons: intermittent (night/rain), high upfront battery/panel cost.',
    traps: ['Solar panels produce **DC (Direct Current)** — an **inverter** is required to power standard AC home appliances!'],
  },
  'syl-ibass-physics-51': {
    title: 'Friction: Static, Dynamic & Coefficient μ',
    outline: 'Limiting friction, F = μR, inclined planes, advantages/reduction',
    body:
      'Friction opposes relative sliding motion between surfaces in contact:\n' +
      '• **Static (Limiting) Friction:** Maximum force just before motion begins (**μ_s R**).\n' +
      '• **Kinetic / Dynamic Friction:** Once sliding starts (**μ_k R**); slightly **smaller than static friction**!\n' +
      '• **Formula:** **F = μR** (on flat ground R = mg; on slope angle θ, R = mg cos θ, and sliding begins when **μ = tan θ**).\n' +
      'Independent of surface **contact area**! Reduced using oil/grease, ball bearings, streamlining, smooth polishing.',
    traps: ['Doubling the contact area of a block of the same weight does **NOT** double friction!'],
  },
  'syl-ibass-physics-52': {
    title: 'Simple Machines: MA, VR & Efficiency',
    outline: 'MA = L/E, VR = d_E/d_L, Efficiency = (MA/VR)×100%, levers/pulleys',
    body:
      '• **Mechanical Advantage (MA) = Load / Effort**\n' +
      '• **Velocity Ratio (VR) = Distance moved by Effort / Distance moved by Load**\n' +
      '• **Efficiency (η) = (MA / VR) × 100% = (Work output / Work input) × 100%** (always < 100% due to friction & weight of moving parts).\n' +
      '**Standard Velocity Ratios:**\n' +
      '  - **Inclined plane (angle θ):** VR = **1 / sin θ = length / height**\n' +
      '  - **Pulley block-and-tackle:** VR = **number of ropes supporting lower block (total pulleys)**\n' +
      '  - **Screw jack (pitch p, arm r):** VR = **2πr / p**\n' +
      '  - **Wheel & axle:** VR = **R / r** | **Gears:** VR = **teeth of driven / teeth of driver**.',
    traps: ['VR depends **only on machine geometry** (never friction!). Friction lowers **MA** and **Efficiency**.'],
  },
  'syl-ibass-physics-53': {
    title: 'Elasticity, Hooke’s Law & Young’s Modulus',
    outline: 'F = ke, stress/strain, Young’s modulus, elastic energy ½Fe',
    body:
      '• **Hooke’s Law:** Within the **elastic limit**, extension **e** is proportional to force **F**: **F = k·e** (k = spring constant in N/m).\n' +
      '• **Stress = F / A** (N/m²) | **Strain = e / L** (no unit!)\n' +
      '• **Young’s Modulus:** **E = Stress / Strain = (F·L) / (A·e)** (Pa or N/m²).\n' +
      '• **Elastic Strain Energy Stored:** **W = ½Fe = ½ke²** (area under force–extension graph).\n' +
      'Key points on curve: **Proportional limit → Elastic limit → Yield point → Breaking point**.',
    traps: ['Two identical springs in **parallel** have stiffness **2k** (half the extension); in **series**, stiffness **k/2** (double extension!).'],
  },
  'syl-ibass-physics-54': {
    title: 'Atmospheric Pressure & Barometers',
    outline: 'P = F/A, mercury barometer, 760 mmHg, siphons, altitude',
    body:
      '• **Pressure = Force / Area** (Pa = N/m²). Smaller area = higher pressure (sharp knife cuts easily!).\n' +
      '• **Standard Atmospheric Pressure:** **1 atm = 1.01 × 10⁵ Pa = 760 mmHg (76 cmHg)**.\n' +
      '• Measured with a **simple mercury barometer** (Torricelli vacuum above column). Altitude **decreases** air pressure (boiling point of water drops on high mountains!).\n' +
      'Applications: drinking straws, syringes, lift pumps (max water lift ~10.3 m!), siphons.',
    traps: ['Tilting a mercury barometer tube does **NOT** change the **vertical** height of mercury (still 760 mm)!'],
  },
  'syl-ibass-physics-55': {
    title: 'Pressure in Liquids & Pascal’s Principle',
    outline: 'P = ρgh, hydrostatic paradox, hydraulic press, U-tube manometer',
    body:
      '• **Liquid Pressure:** **P = ρgh** (depends on **density ρ**, **depth h**, and **g** — **independent of container shape or width!**). Acts equally in all directions at the same depth.\n' +
      '• **Pascal’s Principle:** Pressure applied to an enclosed fluid transmits **equally** everywhere: **F₁/A₁ = F₂/A₂** (hydraulic press & car brakes multiply force!).\n' +
      '• **U-Tube Manometer:** Balances immiscible liquids at same level: **ρ₁h₁ = ρ₂h₂**.',
    traps: ['Total (absolute) pressure at depth h in water = **P_atm + ρgh** — watch whether the question asks for *gauge* pressure or *total* pressure!'],
  },
  'syl-ibass-physics-56': {
    title: 'Liquids at Rest, Density, Archimedes & Flotation',
    outline: 'Density, upthrust = ρVg, relative density, law of flotation',
    body:
      '• **Density:** **ρ = m / V** (kg/m³; water = **1000 kg/m³ = 1 g/cm³**). **Relative Density (RD)** has **no unit**.\n' +
      '• **Archimedes’ Principle:** **Upthrust = Weight of fluid displaced = ρ_fluid × V_submerged × g** = (Weight in air − Apparent weight in fluid).\n' +
      '• **RD of solid:** **W_air / (W_air − W_water)**.\n' +
      '• **Law of Flotation:** A floating body displaces its **own total weight** of liquid! Fraction submerged = **ρ_body / ρ_liquid**. Measured in practice by a **hydrometer**.',
    traps: ['A steel ship floats because its hollow shape lowers its **average density** below that of water!'],
  },
  'syl-ibass-physics-57': {
    title: 'Temperature, Heat & Thermometers',
    outline: 'Temperature vs heat, mercury vs alcohol, clinical thermometer',
    body:
      '• **Temperature:** Measure of average kinetic energy of particles (determines direction of heat flow). **Heat:** Total thermal energy transferred (**Joules**).\n' +
      '• **Mercury vs Alcohol:** Mercury has high BP (357 °C), conducts well, visible opaque meniscus, doesn’t wet glass — freezes at −39 °C. Alcohol measures very **low temps** (down to −115 °C), expands more, cheaper.\n' +
      '• **Clinical Thermometer:** Range **35–42 °C**, narrow **constriction** prevents mercury falling back before reading (shake to reset!).',
    traps: ['Never sterilize a clinical thermometer in boiling water (100 °C) — mercury expands past 42 °C and shatters the bulb!'],
  },
  'syl-ibass-physics-58': {
    title: 'Temperature Scales & Linear Interpolation',
    outline: 'Celsius vs Kelvin, T(K) = θ(°C) + 273, uncalibrated scale math',
    body:
      '• **Celsius ↔ Kelvin:** **T(K) = θ(°C) + 273**. Note: **ΔT (1 °C change) = ΔT (1 K change)**!\n' +
      '• **Absolute Zero (0 K = −273 °C):** Lowest theoretically possible temperature (zero thermal kinetic energy of ideal gas molecules).\n' +
      '• **Custom / Uncalibrated Thermometer Formula:**\n' +
      '  **(θ − 0) / 100 = (X_θ − X_0) / (X_100 − X_0)** (where X is length, pressure, or resistance at ice point 0 °C and steam point 100 °C).',
    traps: ['Never write "°K" — it is simply **K** (kelvin). And **°C → K** adds **273**, never subtracts!'],
  },
  'syl-ibass-physics-59': {
    title: 'Thermal Expansion of Solids',
    outline: 'Linear α, area β = 2α, volume γ = 3α, bimetallic strips',
    body:
      'Solids expand on heating because atomic vibration amplitude increases:\n' +
      '• **Linear:** **ΔL = α·L₁·Δθ**, where α = linear expansivity (K⁻¹).\n' +
      '• **Area (Superficial):** **β = 2α** → ΔA = 2α·A₁·Δθ.\n' +
      '• **Volume (Cubic):** **γ = 3α** → ΔV = 3α·V₁·Δθ.\n' +
      'Applications: gaps on railway tracks & bridges, sagging overhead cables, **bimetallic strip** in electric iron thermostats & fire alarms (brass expands more than iron, bending toward iron!).',
    traps: ['A metal ring heated evenly gets a **BIGGER inner hole** — the hole expands just like the metal around it!'],
  },
  'syl-ibass-physics-60': {
    title: 'Thermal Expansion of Liquids & Anomalous Water',
    outline: 'Real vs apparent expansion, γ_r = γ_a + γ_g, water 0–4 °C',
    body:
      'Because a liquid is always heated inside a container that also expands:\n' +
      '• **Real expansivity (γ_r) = Apparent expansivity (γ_a) + Container cubic expansivity (γ_c)** (**γ_r = γ_a + 3α_container**).\n' +
      '• **Anomalous Expansion of Water (0 °C → 4 °C):** Most liquids expand continuously on warming. Water **contracts** from 0 °C to **4 °C**, giving **MAXIMUM density (1000 kg/m³) at 4 °C** — so ice floats on top while fish survive at 4 °C underneath!',
    traps: ['At **4 °C**, water has **MINIMUM volume** and **MAXIMUM density**!'],
  },
  'syl-ibass-physics-61': {
    title: 'Gas Laws: Boyle, Charles, Pressure & Ideal Gas',
    outline: 'P₁V₁=P₂V₂, V/T=const, P/T=const, PV/T=const (T in Kelvin!)',
    body:
      '**Four Ideal Gas Laws (ALWAYS Use Kelvin T = °C + 273!)**\n' +
      '• **Boyle’s Law (constant T — isothermal):** **P₁V₁ = P₂V₂** (P ∝ 1/V).\n' +
      '• **Charles’s Law (constant P — isobaric):** **V₁/T₁ = V₂/T₂** (V ∝ T).\n' +
      '• **Pressure Law (constant V — isochoric):** **P₁/T₁ = P₂/T₂** (P ∝ T).\n' +
      '• **General Gas Equation:** **P₁V₁/T₁ = P₂V₂/T₂** (and **PV = nRT**).',
    traps: ['Forgetting to add **273** to Celsius temperatures is the #1 error in Gas Laws questions!'],
  },
  'syl-ibass-physics-62': {
    title: 'Quantity of Heat, Heat Capacity & Calorimetry',
    outline: 'Q = mcΔθ, C = mc, method of mixtures, electrical heater',
    body:
      '• **Heat Quantity:** **Q = m·c·Δθ** (c = specific heat capacity in J/(kg·K); water c ≈ **4200 J/(kg·K)** — very high, making water a great coolant!).\n' +
      '• **Heat Capacity (entire body):** **C = m·c = Q/Δθ** (J/K).\n' +
      '• **Electrical heating:** **I·V·t = m·c·Δθ** (or **P·t = mcΔθ**).\n' +
      '• **Method of Mixtures (insulated):** **Heat lost by hot body = Heat gained by cold body + calorimeter**.',
    traps: ['Notice lowercase **c** (specific, per kg: J/kg·K) vs capital **C** (whole object: J/K).'],
  },
  'syl-ibass-physics-63': {
    title: 'Change of State & Latent Heat',
    outline: 'Q = mL, fusion vs vaporization, flat plateaus on heating curve',
    body:
      'During melting or boiling, temperature stays **CONSTANT** while energy breaks intermolecular bonds (increases **potential energy**, NOT average kinetic energy!).\n' +
      '• **Latent heat of fusion (melting/freezing):** **Q = m·L_f** (ice L_f ≈ 3.36 × 10⁵ J/kg).\n' +
      '• **Latent heat of vaporization (boiling/condensing):** **Q = m·L_v** (steam L_v ≈ 2.26 × 10⁶ J/kg — **much larger than L_f**, which is why steam burns hurt far more than boiling water at 100 °C!).\n' +
      '• Impurities **raise BP** (salt in cooking water) and **lower MP**. Increased pressure **raises BP** (pressure cooker!).',
    traps: ['To take ice from −10 °C to steam at 100 °C, add ALL 4 steps: **mcΔθ(ice) + mL_f + mcΔθ(water) + mL_v**!'],
  },
  'syl-ibass-physics-64': {
    title: 'Vapours, Boiling, Evaporation & Humidity',
    outline: 'SVP vs boiling, evaporation cooling, dew point, relative humidity',
    body:
      '• **Evaporation** happens at **any temperature**, from the **surface only**, cools the remaining liquid (faster molecules escape!). Boosted by heat, wind, surface area, dry air.\n' +
      '• **Boiling** happens at a **fixed BP**, throughout the **whole liquid**, when **Saturated Vapour Pressure (SVP) = external atmospheric pressure**.\n' +
      '• **Relative Humidity (RH) = (SVP at dew point ÷ SVP at room temp) × 100%**. Measured with a **wet-and-dry bulb hygrometer** (larger difference = drier air!).',
    traps: ['Adding more liquid into a closed space does **NOT** raise SVP at fixed temperature — SVP depends **only on temperature**!'],
  },
  'syl-ibass-physics-65': {
    title: 'Molecular Nature of Matter, Cohesion & Surface Tension',
    outline: 'Diffusion, Brownian motion, cohesion vs adhesion, capillarity',
    body:
      '• **Brownian Motion:** Random zig-zag jiggling of pollen/smoke particles hit by invisible moving fluid molecules — proves molecules are in constant motion!\n' +
      '• **Cohesion** (like molecules attract: water–water) vs **Adhesion** (unlike attract: water–glass).\n' +
      '  - **Water in glass:** Adhesion > Cohesion → **concave meniscus**, wets glass, **rises** in narrow capillary.\n' +
      '  - **Mercury in glass:** Cohesion > Adhesion → **convex meniscus**, doesn’t wet glass, **depressed** below level!\n' +
      '• **Surface Tension:** Skin-like pull at liquid surface (lets insects walk on water, forms spherical drops); lowered by **heat and soap/detergents**.',
    traps: ['Mercury drops in capillary tubes (**depressed**, convex meniscus) because cohesion > adhesion!'],
  },
  'syl-ibass-physics-66': {
    title: 'Kinetic Theory of Matter & Gas Pressure',
    outline: 'Solid/liquid/gas spacing, molecular KE ∝ T, origin of gas pressure',
    body:
      '• **Solids:** Closely packed, fixed shape/volume, vibrate about fixed spots.\n' +
      '• **Liquids:** Close but slide past each other, fixed volume, take container shape.\n' +
      '• **Gases:** Far apart, negligible intermolecular forces, random high-speed motion.\n' +
      '• **Gas Pressure** arises from **billions of elastic collisions** of molecules with container walls (**P = ⅓ρc²_rms**).\n' +
      '• **Average molecular KE ∝ absolute temperature (T in Kelvin)**.',
    traps: ['Heating a gas at constant volume raises pressure because molecules move **faster** AND strike walls **more frequently and harder**.'],
  },
  'syl-ibass-physics-67': {
    title: 'Modes of Heat Transfer (Conduction, Convection, Radiation)',
    outline: 'Solids vs fluids vs vacuum, Thermos flask, land/sea breezes',
    body:
      '• **Conduction:** Vibration + **free electrons** (why metals conduct best!). Slow in insulators (wood, air, plastic).\n' +
      '• **Convection:** Bulk movement of warm fluid (less dense → **rises**) and cool fluid (sinks). Explains **sea breeze** (day: land hotter → air rises → breeze sea→land) and **land breeze** (night: sea hotter → breeze land→sea).\n' +
      '• **Radiation:** Electromagnetic infrared waves — **only mode needing NO medium** (travels through vacuum of space!). **Black/dull surfaces** = best emitters & absorbers; **shiny/silver** = best reflectors.\n' +
      '• **Vacuum (Thermos) Flask:** Vacuum stops conduction+convection; silvered walls stop radiation; cork/plastic stopper stops evaporation+convection.',
    traps: ['Wear **white** in hot sun to reflect radiation; paint **solar heaters dull black** to absorb maximum radiation!'],
  },
  'syl-ibass-physics-68': {
    title: 'Wave Production, Properties & Equation',
    outline: 'v = fλ, reflection, refraction, diffraction, interference, polarization',
    body:
      'Waves transfer **energy without net transfer of matter**.\n' +
      '• **Wave Equation:** **v = f·λ** (m/s) | **T = 1/f** | **Amplitude** (energy/loudness) | **Phase**.\n' +
      '• **Progressive Wave Equation:** **y = A sin(kx − ωt) = A sin[2π(x/λ − ft)]**.\n' +
      '• **All waves** show **reflection, refraction, diffraction** (bending around gaps, strongest when gap ≈ λ), and **interference** (constructive in-phase / destructive out-of-phase).\n' +
      '• **ONLY TRANSVERSE waves** can be **polarized**!',
    traps: ['During refraction (wave changes medium), **frequency f NEVER changes** — only **speed v** and **wavelength λ** change!'],
  },
  'syl-ibass-physics-69': {
    title: 'Classification of Waves (Mechanical vs EM, Transverse vs Longitudinal)',
    outline: 'Transverse vs longitudinal, stationary waves, nodes & antinodes',
    body:
      '• **Mechanical Waves** (need a medium): sound, water ripples, seismic, rope waves.\n' +
      '• **Electromagnetic (EM) Waves** (travel in vacuum at c = 3 × 10⁸ m/s; **all transverse!**): radio, micro, IR, visible, UV, X-ray, gamma.\n' +
      '• **Transverse:** Vibrations **⊥** wave travel (light, water, plucked string).\n' +
      '• **Longitudinal:** Vibrations **∥** wave travel, with compressions & rarefactions (**sound waves**).\n' +
      '• **Stationary (Standing) Waves:** Formed by equal opposite waves superposing. Distance between **adjacent nodes (N–N) = λ/2**; **node to nearest antinode (N–A) = λ/4**.',
    traps: ['**Sound** is longitudinal and **CANNOT** be polarized; **Light** is transverse and **CAN** be polarized.'],
  },
  'syl-ibass-physics-71': {
    title: 'Propagation & Speed of Sound Waves',
    outline: 'Medium required, speed solid > liquid > gas, echo = 2d/t',
    body:
      'Sound **cannot travel in a vacuum** (proved by the classic bell-jar experiment!).\n' +
      '• **Speed order:** **Solids (~5000 m/s in steel) > Liquids (~1500 m/s in water) > Gases (~330–340 m/s in air)**. Speed in air **increases with temperature** (**v ∝ √T**).\n' +
      '• **Echoes (reflection of sound):** **v = 2d / t** (total path is **there AND back = 2d**!). Minimum distance for a distinct echo ≈ **17 m** (human persistence ~0.1 s). Used in **SONAR** and **ultrasound**.',
    traps: ['Always use **2d = v × t** for echo/SONAR problems — forgetting the factor of 2 halves or doubles your answer!'],
  },
  'syl-ibass-physics-72': {
    title: 'Characteristics of Sound, Resonance & Pipes/Strings',
    outline: 'Pitch/frequency, loudness/amplitude, quality/overtones, closed/open pipes',
    body:
      '• **Pitch** depends on **frequency (f)**. **Loudness** depends on **amplitude²** (intensity). **Quality (Timbre)** depends on **overtones/harmonics** (why a piano sounds different from a violin playing the same note!).\n' +
      '• **Audible range:** **20 Hz – 20,000 Hz**. > 20 kHz = **ultrasound**; < 20 Hz = **infrasound**.\n' +
      '• **Resonance:** Large vibration when driving frequency = natural frequency (**beats: f_beat = |f₁ − f₂|**).\n' +
      '• **Harmonics:**\n' +
      '  - **Stretched string / Open pipe:** **f_n = n·v / (2L)** (all harmonics: f₀, 2f₀, 3f₀…).\n' +
      '  - **Closed pipe (one end closed):** **f_n = n·v / (4L)** (**ODD harmonics only**: f₀, 3f₀, 5f₀…!).',
    traps: ['A **closed** pipe produces **ONLY odd harmonics** (1, 3, 5…), never even harmonics (2f₀, 4f₀)!'],
  },
  'syl-ibass-physics-73': {
    title: 'Sources of Light & Luminous Bodies',
    outline: 'Luminous vs non-luminous, opaque/translucent/transparent',
    body:
      '• **Luminous objects** emit their own light (Sun, stars, burning candle, LED, firefly).\n' +
      '• **Non-luminous objects** reflect light from luminous sources (Moon, books, people).\n' +
      '• **Transparent** (clear glass — lets light pass sharply), **Translucent** (frosted glass, oiled paper — scatters light), **Opaque** (wood, brick — blocks light, casts shadows).',
    traps: ['The **Moon** is **non-luminous** — it only shines by reflecting sunlight!'],
  },
  'syl-ibass-physics-74': {
    title: 'Rectilinear Propagation, Shadows, Eclipses & Pinhole Camera',
    outline: 'Straight-line travel, umbra/penumbra, eclipses, pinhole magnification',
    body:
      'Light travels in **straight lines** in a uniform medium — explains **shadows**, **eclipses**, and the **pinhole camera**.\n' +
      '• **Umbra** (total dark shadow) vs **Penumbra** (partial lighter shadow, from extended light source).\n' +
      '• **Solar Eclipse:** **S – M – E** (Moon between Sun & Earth at New Moon). **Lunar Eclipse:** **S – E – M** (Earth between Sun & Moon at Full Moon).\n' +
      '• **Pinhole Camera:** Forms a **real, inverted** image. **M = h_i / h_o = v / u**. Making the pinhole *wider* makes the image **brighter but blurred**.',
    traps: ['Mnemonic for eclipses: **Solar** = Sun-**Moon**-Earth; **Lunar** = Sun-**Earth**-Moon.'],
  },
  'syl-ibass-physics-75': {
    title: 'Laws of Reflection & Plane Mirror Rules',
    outline: 'i = r, lateral inversion, inclined mirrors N = 360/θ − 1',
    body:
      '• **Laws of Reflection:** (1) Incident ray, reflected ray, and normal lie in the same plane. (2) **Angle of incidence (i) = Angle of reflection (r)** (both measured from the **NORMAL**, not the mirror surface!).\n' +
      '• **Plane Mirror Image:** **Virtual, upright, same size, laterally inverted**, distance behind = distance in front.\n' +
      '• Rotating a mirror by **θ** rotates the reflected ray by **2θ**!\n' +
      '• **Two inclined mirrors at angle θ:** Number of images **N = (360° / θ) − 1** (e.g., 90° → 3 images; 60° → 5 images).',
    traps: ['If a ray strikes a mirror at 30° *to the mirror surface*, then **i = 90° − 30° = 60°** (always measure from the normal!).'],
  },
  'syl-ibass-physics-76': {
    title: 'Applications of Reflection (Periscopes & Curved Mirrors)',
    outline: 'Periscope, kaleidoscope, concave (shaving/headlight), convex (rear-view)',
    body:
      '• **Plane mirror:** Periscopes (two 45° mirrors), kaleidoscopes, dressing mirrors (min height to see full body = **½ your height**!).\n' +
      '• **Concave (Converging) Mirror:** Car **headlights/torches** (bulb at F → parallel beam), **shaving/dentist mirror** (object inside F → magnified upright virtual image), solar cookers.\n' +
      '• **Convex (Diverging) Mirror:** **Car side/rear-view mirrors & shop security mirrors** — ALWAYS gives a **wide field of view, upright, diminished, virtual image**!',
    traps: ['Never pick a concave mirror for a car rear-view mirror — it inverts distant traffic! Use **convex**.'],
  },
  'syl-ibass-physics-77': {
    title: 'Image Formation by Plane, Concave & Convex Mirrors',
    outline: 'Real vs virtual, concave ray positions, 1/f = 1/u + 1/v',
    body:
      '**Mirror Formula (Real-is-Positive):** **1/f = 1/u + 1/v** (**f = r/2**). **Convex mirror: f is NEGATIVE**; virtual image: **v is NEGATIVE**.\n' +
      '**Concave Mirror Key Object Positions:**\n' +
      '• Beyond C → **real, inverted, diminished** (between F & C)\n' +
      '• At C (**u = 2f**) → **real, inverted, SAME size** (at C)\n' +
      '• Between F & C → **real, inverted, magnified** (beyond C)\n' +
      '• At F → image at infinity | Inside F → **virtual, upright, magnified** (behind mirror).',
    traps: ['A **virtual image** can be seen by eye but **CANNOT** be projected onto a screen!'],
  },
  'syl-ibass-physics-78': {
    title: 'Linear & Angular Magnification',
    outline: 'm = v/u = h_i/h_o, m = v/f − 1, angular magnification',
    body:
      '• **Linear Magnification:** **m = h_i / h_o = |v / u|** (no unit!).\n' +
      '  - **m > 1** = magnified | **m = 1** = same size | **m < 1** = diminished.\n' +
      '  - Handy shortcut from 1/f = 1/u + 1/v: **m = (v/f) − 1** and **v = m·u**.\n' +
      '• **Angular Magnification (Magnifying Glass / Telescope):** Ratio of angle subtended by image to angle subtended by object at the unaided eye (**M = D/f + 1** for simple microscope at near point D = 25 cm).',
    traps: ['Always verify sign of **v** for virtual vs real images before computing u from m = |v/u|!'],
  },
  'syl-ibass-physics-79': {
    title: 'Refraction, Snell’s Law, Total Internal Reflection & Lenses',
    outline: 'n = sin i/sin r = c/v = real/apparent, critical angle, 1/f = 1/u + 1/v',
    body:
      '**Refractive Index Formulas**\n' +
      '• **n = sin i / sin r = c / v = λ_air / λ_medium = (Real depth) / (Apparent depth)**.\n' +
      '• Moving **air → glass**: bends **toward** normal (slows down). **Glass → air**: bends **away**.\n' +
      '• **Total Internal Reflection (TIR):** Happens ONLY when light goes **denser → less dense** AND **i > critical angle c**, where **sin c = 1/n**. Powers **optical fibres, periscope prisms, mirages, diamond sparkle**.\n' +
      '• **Thin Lenses:** **1/f = 1/u + 1/v** (**convex f > 0**, **concave f < 0**). **Power P = 1/f (in metres)**, unit = **dioptre (D)**.',
    traps: ['TIR is **impossible** when light travels from air into water/glass — it must start in the **denser** medium!'],
  },
  'syl-ibass-physics-80': {
    title: 'Glass Prism & Minimum Deviation Formula',
    outline: 'A = r₁ + r₂, D = i + e − A, n = sin[(A + D_m)/2] / sin(A/2)',
    body:
      'In a triangular glass prism of refracting angle **A**:\n' +
      '• **Angle of deviation:** **D = (i₁ + i₂) − A** | **A = r₁ + r₂**.\n' +
      '• At **Minimum Deviation (D_m)**, the ray passes **symmetrically** (**i₁ = i₂** and **r₁ = r₂ = A/2**):\n' +
      '  **n = sin[(A + D_m) / 2] ÷ sin(A / 2)**.\n' +
      'Example: For A = 60° and D_m = 60°: n = sin(60°) / sin(30°) = 0.866 / 0.5 = **1.73**.',
    traps: ['Make sure your angle values inside `sin(...)` are divided by **2** AFTER adding `A + D_m`!'],
  },
  'syl-ibass-physics-81': {
    title: 'Optical Instruments (Camera, Eye, Microscope & Telescope)',
    outline: 'Camera vs eye, compound microscope, astronomical telescope, M = f_o/f_e',
    body:
      '• **Human Eye vs Camera:** Eye adjusts focal length (**accommodation** via ciliary muscles); retina = film; iris = diaphragm; pupil = aperture.\n' +
      '• **Compound Microscope:** Uses two short-focal-length convex lenses (objective f_o < eyepiece f_e) → real magnified intermediate image → final **virtual, inverted, greatly magnified** image.\n' +
      '• **Astronomical Telescope (Normal adjustment):** Objective (**long f_o**) + Eyepiece (**short f_e**).\n' +
      '  - **Magnification: M = f_o / f_e** | **Tube length (distance between lenses): L = f_o + f_e**.',
    traps: ['For an astronomical telescope in normal adjustment, **length = f_o + f_e**, and **magnification = f_o ÷ f_e**!'],
  },
  'syl-ibass-physics-82': {
    title: 'Dispersion of Light & Colours',
    outline: 'ROYGBIV, red vs violet deviation, primary/secondary colours',
    body:
      'A prism splits white light into **ROYGBIV** because **violet** travels slowest in glass (highest **n**, **deviates MOST**) while **red** travels fastest (lowest **n**, **deviates LEAST**).\n' +
      '• **Primary Colours of Light (Additive):** **Red, Green, Blue (RGB)** (mix all 3 = **White**).\n' +
      '• **Secondary Colours:** R + G = **Yellow** | G + B = **Cyan** | R + B = **Magenta**.\n' +
      '• **Coloured Objects:** A red shirt under blue light looks **BLACK** (it absorbs blue and has no red to reflect!).',
    traps: ['**Pigments (paints)** subtract light, while **coloured beams** add light — in Physics, RGB are primary **light** colours.'],
  },
  'syl-ibass-physics-83': {
    title: 'The Electromagnetic Spectrum',
    outline: 'Radio → Micro → IR → Visible → UV → X-ray → Gamma, uses',
    body:
      'All EM waves travel at **c = 3 × 10⁸ m/s in vacuum**, are transverse, and obey **c = fλ**.\n' +
      '**Order (Increasing Frequency & Energy / Decreasing Wavelength):**\n' +
      '1. **Radio** (broadcasting, radar) → 2. **Microwave** (cooking, satellite/mobile) → 3. **Infrared (IR)** (heat/remotes/thermal cameras) → 4. **Visible** → 5. **Ultraviolet (UV)** (vitamin D, sterilization, fake note check) → 6. **X-rays** (bone imaging, baggage scan) → 7. **Gamma (γ)** (cancer radiotherapy, sterilizing tools).\n' +
      'Photon energy: **E = hf = hc/λ**.',
    traps: ['**Gamma rays** have the **SHORTEST** wavelength and **HIGHEST** frequency/energy — **Radio** has the longest wavelength!'],
  },
  'syl-ibass-physics-84': {
    title: 'Electrostatics, Coulomb’s Law & Electric Fields',
    outline: 'Charging, electroscope, F = kq₁q₂/r², E = F/q, lightning conductor',
    body:
      '• Like charges **repel**; unlike **attract**. Charging methods: friction, contact, **induction**.\n' +
      '• **Gold-leaf electroscope** detects charge presence, magnitude, and sign (only **repulsion** is the sure test of sign!).\n' +
      '• **Coulomb’s Law:** **F = k·q₁q₂ / r²** (k = 9 × 10⁹ N·m²/C²).\n' +
      '• **Electric Field:** **E = F/q = V/d** (N/C or V/m). Field lines leave **+** and enter **−**.\n' +
      '• **Point discharge (lightning conductor):** Sharp metal spikes concentrate charge, safely leaking thundercloud charge to earth.',
    traps: ['A charged rod attracts BOTH opposite charges AND neutral objects (by induction) — so **REPULSION** is the only conclusive test of like charge!'],
  },
  'syl-ibass-physics-85': {
    title: 'Capacitors & Capacitance',
    outline: 'C = Q/V, parallel vs series, C = εA/d, energy ½CV²',
    body:
      '• **Capacitance:** **C = Q / V** (Farad, F; practical: μF = 10⁻⁶ F). Parallel-plate: **C = ε₀εᵣA / d**.\n' +
      '• **Combinations (OPPOSITE of resistors!):**\n' +
      '  - **Parallel:** **C_T = C₁ + C₂ + …** (same voltage V across each!)\n' +
      '  - **Series:** **1/C_T = 1/C₁ + 1/C₂ + …** (same charge Q on each!)\n' +
      '• **Energy Stored:** **E = ½CV² = ½QV = Q²/(2C)**.\n' +
      'Inserting a **dielectric** increases C (for constant voltage, stores more charge).',
    traps: ['Capacitors add **straight** in **parallel** and **reciprocally** in **series** — exact opposite of resistors!'],
  },
  'syl-ibass-physics-86': {
    title: 'Electric Cells: Primary, Secondary & Defects',
    outline: 'Simple cell defects, Leclanché, lead-acid accumulator, EMF',
    body:
      '• **Primary Cells** (non-rechargeable): Simple voltaic cell (Cu+, Zn−, dil. H₂SO₄) suffers **polarization** (H₂ bubbles → fixed by MnO₂ depolarizer in Leclanché cell!) and **local action** (impure Zn reacts → fixed by **amalgamating** Zn with mercury).\n' +
      '• **Secondary Cells** (rechargeable): **Lead-acid accumulator** (car battery, ~2 V/cell; check charge with hydrometer reading electrolyte density!) and NiFe/lithium-ion cells.\n' +
      '• **Cells in series:** E_T = nE, r_T = nr. **Identical cells in parallel:** E_T = E, r_T = r/n.',
    traps: ['**Polarization** = H₂ bubbles around copper (cured by MnO₂). **Local action** = impurities in zinc (cured by amalgamation with mercury).'],
  },
  'syl-ibass-physics-88': {
    title: 'Electrical Energy, Power & House Wiring',
    outline: 'E = IVt = I²Rt = V²t/R, kWh billing, fuses, earthing',
    body:
      '• **Power:** **P = IV = I²R = V²/R** (Watts). **Energy:** **E = Pt = IVt** (Joules).\n' +
      '• **Commercial Electricity Unit:** **1 kWh = power (kW) × time (hours)** (multiply by ₦ tariff for NEPA/DisCo bill!).\n' +
      '• **Household Safety:** Home appliances are wired in **parallel** (same 220–240 V, independent control). **Fuse / Circuit breaker** goes on the **LIVE wire**! **Earth wire** (green/yellow) directs fault current safely to ground.',
    traps: ['Fuse rating must be **slightly above** normal operating current (e.g., 5 A fuse for a 4 A kettle), wired strictly on the **LIVE** wire!'],
  },
  'syl-ibass-physics-89': {
    title: 'Magnets, Magnetic Fields & Earth’s Magnetism',
    outline: 'Soft iron vs steel, magnetic flux, dip angle, declination',
    body:
      '• **Soft Iron:** Easy to magnetize, **loses magnetism quickly** (temporary — electromagnets, transformer cores).\n' +
      '• **Steel:** Hard to magnetize, **retains magnetism** (permanent magnets).\n' +
      '• Field lines leave **North** and enter **South** (never cross!).\n' +
      '• **Earth’s Magnetism:** **Angle of declination** = angle between magnetic north and true geographic north. **Angle of dip (inclination)** = angle Earth’s field makes with horizontal (**0° at magnetic equator, 90° at magnetic poles**).',
    traps: ['Earth’s **geographic North** is actually near its **magnetic South pole** — that’s why a compass’s N-pole points north!'],
  },
  'syl-ibass-physics-90': {
    title: 'Force on Current-Carrying Conductor & Motors',
    outline: 'F = BIL sin θ, Fleming’s left-hand rule, parallel wires, F = qvB',
    body:
      '• **Motor Force:** **F = B·I·L·sin θ** (max when wire ⊥ field). Direction: **Fleming’s Left-Hand Rule** (**Thumb = Force**, **First = Field**, **Second = Current**).\n' +
      '• **Moving Charge:** **F = q·v·B·sin θ** (magnetic force is ⊥ velocity → circular path, zero work!).\n' +
      '• **Parallel Wires:** **Same direction currents → ATTRACT**; **opposite direction → REPEL**.\n' +
      '• **DC Motor:** Uses a **split-ring commutator** to reverse current every half-turn so coil keeps spinning one way.',
    traps: ['**Fleming’s LEFT hand** = **Motor** (force from current). **RIGHT hand** = **Generator** (current from motion)!'],
  },
  'syl-ibass-physics-91': {
    title: 'Electromagnetic Induction, Faraday & Lenz’s Laws',
    outline: 'E = −NΔΦ/Δt, Lenz’s law, AC generator, transformers',
    body:
      '• **Faraday’s Law:** Induced EMF is proportional to the **rate of change of magnetic flux linkage**: **E = −N·ΔΦ / Δt**.\n' +
      '• **Lenz’s Law:** Induced current always flows to **oppose the change producing it** (conserves energy!).\n' +
      '• **Transformer (AC only!):** **V_s / V_p = N_s / N_p = I_p / I_s** (ideal). **Step-up** (N_s > N_p) raises voltage and lowers current to cut **I²R power loss** on national grid lines!\n' +
      '• **AC Generator** uses **slip rings**; **DC Generator** uses a **split-ring commutator**.',
    traps: ['A transformer does **NOT work with steady DC** — flux must constantly **change** to induce EMF in the secondary coil!'],
  },
  'syl-ibass-physics-92': {
    title: 'Inductance (Self & Mutual Inductance)',
    outline: 'E = −L(ΔI/Δt), Henry, energy ½LI², coils',
    body:
      '• **Self-Inductance (L):** A changing current in a coil induces a **back-EMF** opposing the change: **E = −L·(ΔI / Δt)** (SI unit: **Henry, H**).\n' +
      '• **Mutual Inductance (M):** Changing current in one coil induces EMF in a nearby second coil (principle of **transformers** and induction coils).\n' +
      '• **Energy stored in magnetic field of inductor:** **E = ½·L·I²**.',
    traps: ['An ideal inductor resists sudden *changes* in current — it offers high reactance to high-frequency AC (**X_L = 2πfL**) and ~0 Ω to steady DC!'],
  },
  'syl-ibass-physics-93': {
    title: 'Eddy Currents & Applications',
    outline: 'Loops in bulk metal, lamination loss reduction, induction braking',
    body:
      '**Eddy currents** are swirling loops of induced current created inside **solid bulk conductors** experiencing changing magnetic flux.\n' +
      '• **Unwanted effect:** Causes **wasted I²R heat** in transformer & motor cores — minimized by **laminating the soft-iron core** into thin insulated sheets!\n' +
      '• **Useful applications:** Electromagnetic braking on trains, moving-coil galvanometer damping, metal detectors, induction furnaces (melting scrap steel).',
    traps: ['Laminating a transformer core cuts **eddy current loss** — using **soft iron** cuts **hysteresis loss**!'],
  },
  'syl-ibass-physics-94': {
    title: 'Simple Alternating Current (A.C.) Circuits',
    outline: 'I_rms = I₀/√2, X_L, X_C, impedance Z, resonance, power factor',
    body:
      '• **RMS vs Peak:** **I_rms = I₀ / √2 ≈ 0.707 I₀** | **V_rms = V₀ / √2** (RMS gives equivalent DC heating power!).\n' +
      '• **Reactances:** Inductive **X_L = 2πfL = ωL** | Capacitive **X_C = 1 / (2πfC) = 1/(ωC)**.\n' +
      '• **Series RLC Impedance:** **Z = √[R² + (X_L − X_C)²]** | **V = I·Z**.\n' +
      '• **Resonance:** Occurs when **X_L = X_C** → **Z = R (minimum)**, **current = MAXIMUM**! Resonant frequency **f₀ = 1 / [2π√(LC)]**.\n' +
      '• **Average Power:** **P = I_rms · V_rms · cos φ**, where **power factor cos φ = R / Z**.',
    traps: ['Pure inductors and pure capacitors consume **zero average real power** — only the **resistor R** dissipates heat!'],
  },
  'syl-ibass-physics-95': {
    title: 'Conduction of Electricity Through Liquids',
    outline: 'Electrolytes vs metals, ions, non-electrolytes',
    body:
      '• **Metallic conduction:** By **free electrons** (no chemical change; resistance **increases** with temperature).\n' +
      '• **Electrolytic conduction (liquids):** By **mobile positive & negative ions** (causes chemical decomposition; resistance **decreases** with temperature as ions move faster!).\n' +
      '• **Strong electrolytes** (NaCl(aq), H₂SO₄) ionize fully. **Non-electrolytes** (pure water, sugar, ethanol, kerosene) have no mobile ions.',
    traps: ['Heating an **electrolyte** makes it conduct **BETTER**, whereas heating a **metal wire** makes it conduct **WORSE**!'],
  },
  'syl-ibass-physics-96': {
    title: 'Concept of Electrolysis & Ionic Discharge',
    outline: 'Anode/cathode, cation/anion movement, voltmeter/voltameter',
    body:
      'In a **voltameter** (electrolytic cell): DC current drives **cations (+)** to the **cathode (−)** (reduction: gain e⁻) and **anions (−)** to the **anode (+)** (oxidation: lose e⁻).\n' +
      'Note spelling: **voltmeter** measures voltage; **voltameter** is the vessel for electrolysis!',
    traps: ['**Voltameter** ≠ **Voltmeter**!'],
  },
  'syl-ibass-physics-97': {
    title: 'Faraday’s Laws of Electrolysis',
    outline: 'm = ZIt, ECE, m₁/m₂ = E₁/E₂',
    body:
      '• **1st Law:** Mass deposited **m** is directly proportional to total charge **Q = I·t**: **m = Z·I·t** (Z = electrochemical equivalent in kg/C or g/C).\n' +
      '• **2nd Law:** For the same charge passed through different electrolytes, masses deposited are proportional to their chemical equivalents (molar mass ÷ valency): **m₁/m₂ = (M₁/z₁) ÷ (M₂/z₂)**.\n' +
      'Shortcut: **m = (M × I × t) / (z × 96,500)**.',
    traps: ['Convert time to **seconds** before multiplying `I × t`!'],
  },
  'syl-ibass-physics-98': {
    title: 'Electroplating & Discharge Through Gases',
    outline: 'Electroplating setup, cathode rays, thermionic emission',
    body:
      '• **Electroplating:** Object to be plated = **cathode**; pure coating metal = **anode**; electrolyte contains **ions of the coating metal** (e.g., AgNO₃ for silver plating).\n' +
      '• **Discharge in Gases (low pressure, high voltage):** Produces **cathode rays** (fast streams of electrons!). Properties: travel in straight lines, cast shadows, **deflect toward + electric plate**, carry KE/heat targets, produce **X-rays** when halted suddenly by heavy metal (tungsten).',
    traps: ['Always hang the item you want to plate on the **CATHODE (−)** so metal ions deposit onto it!'],
  },
  'syl-ibass-physics-99': {
    title: 'Modern Physics: Bohr’s Atom, Photoelectric Effect & X-Rays',
    outline: 'Energy levels, E = hf = Φ + KE_max, threshold frequency, radioactivity',
    body:
      '• **Bohr’s Model:** Electrons orbit in discrete energy levels. Jumping down (**E₂ → E₁**) emits a photon: **ΔE = hf = hc/λ**.\n' +
      '• **Photoelectric Effect (Einstein):** Light ejects electrons from metal ONLY if **frequency f ≥ threshold frequency f₀** (independent of brightness!).\n' +
      '  **hf = Φ + KE_max**, where work function **Φ = hf₀**. Higher **intensity** increases *number* of electrons (current), NOT max KE!\n' +
      '• **X-Rays:** High-speed electrons hit tungsten target: **eV = hf_max = hc/λ_min**.\n' +
      '• **Radioactivity:** α (⁴₂He), β (⁰₋₁e), γ (EM). Half-life **N = N₀(½)^(t/t₁/₂)**.',
    traps: ['Increasing light **intensity** never frees electrons if **f < f₀** — only raising **frequency** increases photoelectron speed!'],
  },
  'syl-ibass-physics-100': {
    title: 'Wave-Particle Duality & de Broglie Wavelength',
    outline: 'λ = h/mv = h/p, Heisenberg uncertainty, Compton/diffraction',
    body:
      'Light AND matter exhibit **both wave and particle properties**!\n' +
      '• **Wave nature of light:** interference, diffraction, polarization.\n' +
      '• **Particle nature of light:** photoelectric effect, Compton scattering, blackbody spectra.\n' +
      '• **Wave nature of matter (electron diffraction):** **de Broglie wavelength λ = h / p = h / (m·v)** (h = 6.63 × 10⁻³⁴ J·s).\n' +
      '• **Heisenberg Uncertainty Principle:** Position and momentum cannot both be known exactly at the same time (**Δx·Δp ≥ h/4π**).',
    traps: ['Faster or heavier particles have a **SHORTER** de Broglie wavelength (`λ = h/mv`).'],
  },
  'syl-ibass-physics-101': {
    title: 'Introductory Electronics (Semiconductors, Diodes & Transistors)',
    outline: 'Intrinsic/extrinsic, n/p-type doping, diodes, rectifiers, transistors',
    body:
      '• **Semiconductors (Si, Ge):** Conductivity **increases** with temperature! **n-type** = doped with Group 5 donor (P, As — extra **electrons**). **p-type** = doped with Group 3 acceptor (B, Al — extra **holes**).\n' +
      '• **p–n Junction Diode:** Conducts in **forward bias** (p to +, n to −), blocks in **reverse bias**. Converts AC → DC (**half-wave** = 1 diode; **full-wave bridge** = 4 diodes, doubles ripple frequency to **100 Hz** from 50 Hz mains!).\n' +
      '• **Transistors (npn / pnp):** Used as electronic **switches** and **amplifiers** (Emitter, Base, Collector).\n' +
      '• **Logic Gates:** AND, OR, NOT, NAND, NOR.',
    traps: ['In a semiconductor, heating **lowers** resistance (frees more charge carriers) — exact opposite of copper wire!'],
  },
};
