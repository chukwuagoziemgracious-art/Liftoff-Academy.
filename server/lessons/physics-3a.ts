import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_3A: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-54': {
    title: 'Atmospheric Pressure & Barometers',
    outline: '1 atm = 760 mmHg, simple barometer, aneroid, siphon & pump',
    body: `**1. Origin & Magnitude of Atmospheric Pressure**
The Earth is wrapped in a deep blanket of air called the **atmosphere**. Because air has mass and weight, gravity pulls it downward so that it presses on every surface in **all directions**. At sea level, standard atmospheric pressure is:
**1 atm = 1.013 × 10⁵ Pa (N/m²) = 760 mmHg = 76 cmHg ≈ 10.3 m of water**.
Why don’t humans feel crushed by **~100,000 N on every square metre**? Because air and blood inside our bodies push outward with the **exact same internal pressure**!
As you climb a high mountain, less air lies overhead, so **atmospheric pressure decreases steadily with altitude** (causing nosebleeds, popping ears, and **water boiling below 100 °C**!).

**2. Measuring Atmospheric Pressure: Barometers**
• **Simple Mercury Barometer (Torricelli’s Experiment):** Fill a long glass tube (~1 m) completely with mercury, invert it carefully into a trough of mercury, and release. The mercury drops slightly and stops when the **vertical height h** above the trough surface equals **76 cm**! The empty space above the mercury contains virtually no air — only tiny mercury vapour — called the **Torricellian vacuum**.
  – **Crucial fact:** Vertical height **h** depends **ONLY on atmospheric pressure** — it is **completely independent of tube diameter, cross-section shape, or tilting the tube**! (If air leaks into the vacuum space, the column falls *below* 76 cm.)
  – **Why mercury instead of water?** Mercury is **13.6 times denser** than water (**13,600 kg/m³**), so **76 cm** of mercury balances the atmosphere, whereas a water barometer would need to be **~10.3 metres tall** — taller than a three-storey building!
• **Aneroid Barometer:** Contains **NO liquid**! Instead, a sealed, partially evacuated corrugated metal box expands when air pressure falls and compresses when air pressure rises, driving levers and a pointer needle. Compact, portable, and widely used as an **altimeter** inside aircraft to measure altitude!
• **Manometer:** A U-shaped glass tube containing water or mercury used to measure **excess gas supply pressure** (e.g., laboratory gas taps).
  – Gas side **lower** than open side: **P_gas = P_atm + ρgh**.
  – Gas side **higher** than open side: **P_gas = P_atm − ρgh**.

**3. Everyday Applications of Atmospheric Pressure**
• **Drinking straw, syringe, dropper & rubber sucker:** Lowering pressure inside creates an imbalance so higher outside atmospheric pressure pushes liquid up or holds the sucker firmly onto smooth glass!
• **Siphon:** A bent tube transfers liquid over a hump from a higher tank to a lower tank continuously — works **only when the outlet sits lower than the source liquid level** (and the hump is less than ~10.3 m above the water surface!).
• **Lift Pump / Force Pump:** Atmospheric pressure pushes water up from a well into the barrel when the piston rises (practical limit ~10 m lift!).

**Worked Example 1 — Converting Barometer Height to Pascals**
*Problem:* On a dry Harmattan morning in Kano, a mercury barometer reads **75.0 cm**. Taking **ρ_Hg = 13,600 kg/m³** and **g = 10 m/s²**, calculate (a) the atmospheric pressure in pascals and (b) the equivalent height of a water column (**ρ_water = 1,000 kg/m³**).
*Solution:*
1. Convert **h = 75.0 cm = 0.75 m**.
2. **(a) P = ρgh** = 13,600 × 10 × 0.75 = **1.02 × 10⁵ Pa (102 kPa)**.
3. **(b) P = ρ_w g h_w → h_w = P ÷ (ρ_w g)** = 102,000 ÷ (1,000 × 10) = **10.2 m of water**.

**Worked Example 2 — U-Tube Manometer Gas Pressure**
*Problem:* A mercury manometer connected to a gas cylinder shows the mercury level in the **open arm is 12 cm HIGHER** than in the gas arm. If atmospheric pressure is **76 cmHg**, find the total gas pressure in cmHg.
*Solution:*
1. Because the gas pushes mercury *down* on its side, gas pressure exceeds atmospheric pressure:
   **P_gas = 76 + 12 = 88 cmHg**.`,
    traps: [
      'Tilting a mercury barometer or using a wider tube leaves the **vertical height h unchanged at 76 cm**!',
      'A **siphon cannot work in a vacuum** (depends on atmospheric pressure!) and **cannot pump liquid higher than its source level**.',
      'A **falling barometer reading** indicates **approaching rain/storm**; a **rising reading** indicates fair dry weather.',
      'Remember **13.6 × 0.76 m ≈ 10.3 m** — the maximum vertical height atmospheric pressure can push pure water!',
    ],
  },

  'syl-ibass-physics-55': {
    title: 'Pressure in Liquids & Pascal’s Principle',
    outline: 'P = ρgh, hydrostatic paradox, hydraulic press F₁/A₁ = F₂/A₂',
    body: `**1. Definition & Liquid Pressure Formula**
**Pressure (P)** is the **normal (perpendicular) force acting per unit area**: **P = F ÷ A** (SI unit: **pascal, Pa = N/m²**). A sharp knife cuts easily and stiletto heels dent wooden floors because a tiny area concentrates force into huge pressure!

Inside a liquid at rest of uniform density **ρ**, at depth **h** below the free surface, the weight of the vertical column of liquid above area **A** is W = mg = ρVg = ρ(Ah)g. Dividing by **A** gives the **hydrostatic pressure equation**:
**P = ρ × g × h** *(gauge pressure due to liquid alone; **absolute pressure = P_atm + ρgh**!)*.

**2. Four Fundamental Laws of Pressure in Liquids**
1. Pressure **increases directly with depth (h)** — which is why **dam walls (like Kainji Dam) are built widest and thickest at the bottom** to withstand huge horizontal thrust!
2. Pressure is **directly proportional to liquid density (ρ)** — seawater (~1,030 kg/m³) presses harder than fresh river water (1,000 kg/m³) at the same depth.
3. At any given depth, pressure acts **equally in ALL directions** (down, up, and sideways).
4. **Hydrostatic Paradox:** Pressure at depth **h** is **completely INDEPENDENT of the container’s shape, width, or total volume of liquid**! A thin tall tube and a giant wide swimming pool of the exact same water depth have the exact same pressure on their bottoms!

**3. Pascal’s Principle & Hydraulic Machines**
*Pascal’s Principle:* **Pressure applied at any point to an enclosed, incompressible fluid is transmitted equally and undiminished in every direction throughout the fluid and to the walls of its container.**

Because liquids cannot be compressed appreciably, Pascal’s principle powers **hydraulic presses, car braking systems, hydraulic jacks, barber chairs, and excavator arms**. Apply a small force **F₁** to a narrow piston of area **A₁**:
**P₁ = P₂ → F₁ / A₁ = F₂ / A₂ → F₂ = F₁ × (A₂ / A₁)**.
For **circular pistons** of diameters **d₁, d₂** (or radii **r₁, r₂**), since **A = πr²**:
**F₂ / F₁ = (r₂ / r₁)² = (d₂ / d₁)²**.
*(Conservation of energy still holds! Volume displaced is equal: **A₁d₁ = A₂d₂**, so the small piston moves a **much longer distance** than the heavy piston rises!)*

**Worked Example 1 — Hydraulic Car Lift**
*Problem:* A mechanic’s hydraulic car lift has a small input piston of area **0.02 m²** and a large output piston of area **0.40 m²**. A force of **50 N** pushes the small piston down **20 cm**. Calculate (a) the pressure transmitted through the oil, (b) the lifting force **F₂**, and (c) how high the car rises.
*Solution:*
1. **(a) Pressure P = F₁ / A₁** = 50 ÷ 0.02 = **2,500 Pa**.
2. **(b) Lifting force F₂ = P × A₂** = 2,500 × 0.40 = **1,000 N**. *(VR = MA = 20 in ideal press!)*
3. **(c) Distance moved d₂:** A₁d₁ = A₂d₂ → 0.02 × 20 = 0.40 × d₂ → **d₂ = 1.0 cm**.

**Worked Example 2 — Total Pressure on a Diver & Circular Piston**
*Problem:* (a) Find the **total (absolute) pressure** on a diver **20 m** below a freshwater lake surface (**P_atm = 1.0 × 10⁵ Pa, ρ = 1,000 kg/m³, g = 10 m/s²**). (b) If a hydraulic jack has piston diameters **2 cm** and **10 cm**, what load balances a **40 N** effort?
*Solution:*
1. **(a)** Liquid pressure = ρgh = 1,000 × 10 × 20 = **2.0 × 10⁵ Pa**. Total pressure = 1.0 × 10⁵ + 2.0 × 10⁵ = **3.0 × 10⁵ Pa**.
2. **(b)** F₂ / F₁ = (d₂ / d₁)² = (10 / 2)² = 5² = **25** → F₂ = 40 × 25 = **1,000 N**!`,
    traps: [
      'For **circular pistons**, force multiplies by **(diameter ratio)² = (d₂/d₁)²** — NOT just d₂/d₁!',
      'A **wide lake** and a **narrow vertical pipe** of the **exact same depth h** exert the **EXACT SAME bottom pressure**!',
      'Read carefully whether a question asks for **liquid pressure alone (ρgh)** or **total/absolute pressure (P_atm + ρgh)**!',
      'Hydraulic fluid must be **incompressible oil** (NOT air — air bubbles make brakes spongy!).',
    ],
  },

  'syl-ibass-physics-56': {
    title: 'Liquids at Rest, Density, Archimedes & Flotation',
    outline: 'Relative density, upthrust = ρVg, flotation law, hydrometer',
    body: `**1. Density & Relative Density (RD)**
• **Density (ρ):** Mass per unit volume: **ρ = Mass ÷ Volume** (SI unit: **kg/m³**; **1 g/cm³ = 1,000 kg/m³**).
• **Relative Density (RD / Specific Gravity):** Ratio comparing a substance’s density to the density of pure water:
  **RD = ρ_substance ÷ ρ_water = Weight in air ÷ Loss of weight in water** *(dimensionless — **NO unit!**)*.
  For a **liquid** tested with the same solid: **RD_liquid = Loss of weight in liquid ÷ Loss of weight in water**. *(Or with a **density bottle**: mass of liquid ÷ mass of equal volume of water!)*

**2. Archimedes’ Principle**
Every swimmer knows your body feels lighter inside water. That upward push is called **upthrust (buoyancy, U)**.
*Archimedes’ Principle:* **When a body is wholly or partially immersed in a fluid (liquid or gas), it experiences an upward thrust equal to the weight of the fluid displaced by it.**
**Upthrust (U) = Weight of displaced fluid = ρ_fluid × V_submerged × g = W_air − W_apparent**.
*(Why does upthrust arise? Because fluid pressure **ρgh** pushes **harder on the deeper bottom face** of the object than on its shallower top face!)*

**3. Principle of Flotation**
Compare the object’s weight **W** with the maximum upthrust **U_max** when completely submerged:
• If **ρ_object > ρ_fluid** (**W > U_max**): object **sinks**!
• If **ρ_object = ρ_fluid** (**W = U_max**): object stays **suspended** at any depth (submarines adjusting ballast tanks!).
• If **ρ_object < ρ_fluid** (**W < U_max**): object rises and **floats**!
*Principle of Flotation:* **A floating body displaces its own total weight of the fluid in which it floats** (**Upthrust = Weight of floating body**!).
For a solid floating in a liquid: **Fraction of volume submerged = ρ_object ÷ ρ_liquid**.
*(Example: Ice has density **0.92 g/cm³** → **92%** of an iceberg stays underwater and only **8%** peeks above!)*

**4. Practical Instruments & Plimsoll Lines**
• **Hydrometer:** Weighted glass bulb with a narrow graduated stem used to measure **relative density of liquids** (e.g., **car battery acid**, milk, alcohol). It **floats DEEPER in LESS dense liquids** — so **smaller RD numbers appear near the TOP** and **larger numbers near the BOTTOM**!
• **Ships & Steel:** Although solid steel (7.8 g/cm³) sinks, a hollow steel ship traps huge air volume so its **average density < 1 g/cm³**, allowing it to float! Crossing from **fresh river water → denser salty seawater**, a ship **rises slightly HIGHER** (needs smaller displaced volume!). **Plimsoll lines** painted on ship hulls show maximum safe loading marks for different seas.

**Worked Example 1 — Finding Relative Density of Solid & Liquid**
*Problem:* A solid stone weighs **50 N** in air, **30 N** when fully immersed in water, and **34 N** when fully immersed in kerosene. Calculate (a) the upthrust in water, (b) the RD of the stone, (c) the RD of kerosene, and (d) the stone’s volume (**g = 10 m/s², ρ_water = 1,000 kg/m³**).
*Solution:*
1. **(a) Upthrust in water** = 50 − 30 = **20 N**; upthrust in kerosene = 50 − 34 = **16 N**.
2. **(b) RD of stone** = W_air ÷ Loss in water = 50 ÷ 20 = **2.5** (density = **2,500 kg/m³**).
3. **(c) RD of kerosene** = Loss in kerosene ÷ Loss in water = 16 ÷ 20 = **0.80** (density = **800 kg/m³**).
4. **(d) Volume of stone:** U = ρ_w V g → 20 = 1,000 × V × 10 → **V = 0.002 m³ (2,000 cm³)**.

**Worked Example 2 — Fraction Submerged**
*Problem:* A wooden block of density **0.60 g/cm³** floats upright in saltwater of density **1.20 g/cm³**. What fraction of the block remains **above** the surface?
*Solution:*
1. Fraction **submerged** = ρ_block ÷ ρ_liquid = 0.60 ÷ 1.20 = **0.50 (½)**.
2. Therefore fraction **above** the surface = 1 − 0.50 = **½ (50%)**!`,
    traps: [
      'Sailing from **fresh river water → salty seawater**, a ship **rises HIGHER** out of the water because seawater is denser (smaller volume needed to equal the ship’s weight)!',
      'On a **hydrometer stem**, **larger RD numbers sit at the BOTTOM** and smaller numbers sit at the TOP!',
      '**Upthrust = Weight in air − Apparent weight**, which equals the **weight of displaced liquid** — independent of depth once completely submerged!',
      '**Relative density (RD)** has **NO units** — watch whether a question asks for RD (**2.5**) or density (**2,500 kg/m³**).',
    ],
  },

  'syl-ibass-physics-57': {
    title: 'Temperature, Heat & Thermometers',
    outline: 'Heat vs temperature, 5 thermometer types, clinical design',
    body: `**1. Heat vs Temperature (Do Not Confuse Them!)**
• **Temperature:** A measure of the **degree of hotness or coldness** of a body. Microscopically, it reflects the **average kinetic energy of the molecules**. It determines the **direction of heat flow** (spontaneously from **higher T → lower T**). SI unit: **kelvin (K)**; everyday unit: **°C**.
• **Heat:** A **form of thermal energy** transferred between two bodies because of a temperature difference. SI unit: **joule (J)**.
*Classic distinction:* A large bucket of warm bathwater (40 °C) contains far **more total heat energy** than a tiny red-hot sewing needle (800 °C), yet the needle has a much **higher temperature** — touch them together and heat flows **from the needle to the water**!

**2. Thermometric Properties & Five Main Thermometer Types**
Every thermometer measures some physical property that **changes smoothly and predictably with temperature**:
1. **Liquid-in-Glass (Mercury vs Alcohol):** Uses **thermal expansion of a liquid** inside a uniform glass capillary tube.
   – **Mercury:** Melting point **−39 °C**, boiling point **357 °C**. **Pros:** opaque shiny silver (easy to read), **does not wet glass**, **good heat conductor** (fast response), uniform expansion, **high temperatures**. **Cons:** poisonous, freezes at −39 °C (useless in polar winters!).
   – **Alcohol (coloured red):** Melting point **−115 °C**, boiling point **78 °C**. **Pros:** cheap, safe, **ideal for very cold/polar climates**! **Cons:** wets glass, poor conductor, **boils at 78 °C** (cannot measure boiling water!).
2. **Clinical Thermometer (Human Body: 35 °C – 42 °C):** Special mercury-in-glass design with:
   – **Narrow constriction (kink)** just above the bulb so mercury **cannot slide back down** before the nurse reads the temperature (shake gently to reset!).
   – **Thin-walled bulb** for fast heat transfer; **very fine bore + large bulb** for high sensitivity (**0.1 °C** divisions); **triangular glass stem** acts as a magnifying lens!
3. **Constant-Volume Gas Thermometer:** Uses **pressure change of a fixed volume of gas**. Extremely accurate across wide ranges — used as a **primary standard** to calibrate other thermometers, though bulky.
4. **Platinum Resistance Thermometer:** Uses change in **electrical resistance of platinum wire** with temperature (very accurate from −200 °C to +1,200 °C).
5. **Thermocouple Thermometer (Seebeck Effect):** Uses **thermoelectric EMF (voltage)** generated between two junctions of **dissimilar metals** (e.g., copper & constantan), one kept at 0 °C. Very **tiny heat capacity** → ideal for **rapidly changing or tiny-object temperatures** and industrial furnaces!

**3. Improving Sensitivity & Responsiveness**
• **Higher sensitivity** (larger mm movement per °C): use a **larger bulb**, a **narrower capillary bore**, or a liquid with **higher expansivity** (alcohol > mercury).
• **Faster response:** use a **thin-walled glass bulb** and a **good-conducting liquid** (mercury).

**Worked Example 1 — Choosing the Right Thermometer**
*Problem:* Select the best thermometer for (a) polar weather station at **−60 °C**, (b) exhaust flame fluctuating rapidly at **900 °C**, and (c) checking a child’s fever.
*Solution:*
1. **(a) Alcohol thermometer** (mercury freezes at −39 °C; alcohol stays liquid down to −115 °C!).
2. **(b) Thermocouple** (tiny junction responds instantly to rapid high-temperature spikes!).
3. **(c) Clinical thermometer** (35–42 °C scale with constriction holds reading steady).

**Worked Example 2 — Why Boiling Water Ruins a Clinical Thermometer**
*Problem:* A student tries to sterilise a clinical thermometer by dropping it into boiling water (**100 °C**). Explain what happens and how it should be sterilised instead.
*Solution:*
1. Its maximum scale mark is **42 °C**; at **100 °C**, mercury expands far beyond the tube and **cracks/bursts the glass bulb**! Always sterilise with **antiseptic/methylated spirit** instead.`,
    traps: [
      'Never sterilise a **clinical thermometer in boiling water** — it bursts because mercury expands beyond 42 °C!',
      '**Alcohol** is used in **very cold climates** (freezes at **−115 °C**), **NOT boiling water** (boils at **78 °C**)!',
      'A **narrower bore + larger bulb** increases **sensitivity**, while a **thin bulb wall** improves **speed of response**.',
      '**Heat** is energy (**joules**); **temperature** determines **direction of heat flow** (**kelvin**).',
    ],
  },

  'syl-ibass-physics-58': {
    title: 'Temperature Scales & Linear Interpolation',
    outline: 'K = °C + 273, Fahrenheit, faulty/uncalibrated scales',
    body: `**1. Fixed Points of a Temperature Scale**
To build any reproducible temperature scale, two easily repeatable reference states (**fixed points**) are chosen at standard atmospheric pressure (**760 mmHg**):
• **Lower Fixed Point (Ice Point):** Temperature of **pure melting ice** (**0 °C = 32 °F = 273 K**).
• **Upper Fixed Point (Steam Point):** Temperature of **steam from pure boiling water** (**100 °C = 212 °F = 373 K**).
*(Note: impurities such as salt alter the boiling point of water, so always place the bulb in **pure steam**, NOT directly inside boiling tap water!)*

**2. Converting Between Celsius, Kelvin & Fahrenheit**
• **Celsius (°C) ↔ Kelvin (K):**
  **T(K) = θ(°C) + 273** *(exact: +273.15)*.
  **Absolute Zero (0 K = −273 °C):** Theoretical lowest possible temperature where **molecular kinetic energy drops to a minimum**. There are **no negative Kelvin temperatures**!
  **Important shortcut:** A **temperature CHANGE (Δθ) of 1 °C equals EXACTLY 1 K** (Δθ in °C = ΔT in K)!
• **Celsius (°C) ↔ Fahrenheit (°F):**
  **F = (9/5) C + 32** | **C = (5/9)(F − 32)**.
  Quick check values: **0 °C = 32 °F** | **100 °C = 212 °F** | **37 °C (body) = 98.6 °F** | **−40 °C = −40 °F** *(the single temperature where both scales read identically!)*.

**3. Linear Interpolation for Uncalibrated or Faulty Thermometers**
If any linear thermometric property **X** (mercury column length **L**, gas pressure **P**, or wire resistance **R**) gives value **X₀** at the **lower fixed point (0 °C)** and **X₁₀₀** at the **upper fixed point (100 °C)**, then at any temperature **θ_C**:
**θ_C / 100 = (X − X₀) ÷ (X₁₀₀ − X₀)**
This single proportion solves **every** faulty thermometer, ungraduated column-length, and platinum-resistance exam question!

**Worked Example 1 — Faulty Thermometer Calibration**
*Problem:* A faulty mercury thermometer reads **2.0 °C** in pure melting ice and **98.0 °C** in steam at 760 mmHg. (a) What is the **true Celsius temperature** when it reads **50.0 °C**? (b) What does it read at **75 °C**?
*Solution:*
1. **(a)** θ_C / 100 = (50 − 2) ÷ (98 − 2) = 48 ÷ 96 = **0.50** → **θ_C = 50.0 °C**! *(Happens to coincide right at the midpoint!)*
2. **(b)** 75 / 100 = (X − 2) ÷ 96 → 0.75 × 96 = X − 2 → 72 = X − 2 → **X = 74.0 °C**.

**Worked Example 2 — Unmarked Mercury Column & Kelvin/Fahrenheit**
*Problem:* (a) The mercury thread of an ungraduated thermometer measures **4.0 cm** in melting ice, **24.0 cm** in boiling steam, and **11.0 cm** in warm water. Find the water’s temperature in °C and Kelvin. (b) Convert **37 °C** to Fahrenheit.
*Solution:*
1. **(a)** Fundamental interval = 24.0 − 4.0 = **20.0 cm**.
   θ_C = [(11.0 − 4.0) ÷ 20.0] × 100 = (7.0 ÷ 20.0) × 100 = **35.0 °C** = 35 + 273 = **308 K**.
2. **(b)** F = (9/5)(37) + 32 = 66.6 + 32 = **98.6 °F**.`,
    traps: [
      'In **Gas Laws** and **thermal radiation (T⁴)**, you **MUST** convert **°C → Kelvin (+273)**! In **Δθ** (like Q = mcΔθ), **Δθ(°C) = ΔT(K)** — do NOT add 273 to a difference!',
      '**−40°** is the unique temperature where **Celsius and Fahrenheit read the exact same number**.',
      'For the **upper fixed point**, suspend the bulb in **steam above boiling water** (not submerged inside water) so dissolved impurities don’t skew 100 °C!',
    ],
  },
};
