import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_3B: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-59': {
    title: 'Thermal Expansion of Solids',
    outline: 'α, β = 2α, γ = 3α, bimetallic strip, gaps & sagging',
    body: `**1. Why Solids Expand When Heated**
When a solid is heated, its atoms/molecules gain thermal energy and **vibrate faster with larger amplitude** about their fixed lattice positions. Because the interatomic repulsive force rises more steeply than the attractive force, the **average spacing between atoms increases**, making the solid expand in **every direction** — length, area, and volume!

**2. Linear, Area & Volume Expansivity**
• **Linear Expansivity (α):** Fractional increase in length per unit temperature rise:
  **α = (L₂ − L₁) ÷ [L₁ × (θ₂ − θ₁)] = ΔL ÷ (L₁ Δθ)** *(unit: **K⁻¹ or °C⁻¹**)*.
  Rearranged: **ΔL = α L₁ Δθ** and **L₂ = L₁ (1 + α Δθ)**.
• **Area (Superficial) Expansivity (β):** Fractional increase in surface area per kelvin rise: **β = ΔA ÷ (A₁ Δθ) = 2α**.
• **Volume (Cubic) Expansivity (γ):** Fractional increase in volume per kelvin rise: **γ = ΔV ÷ (V₁ Δθ) = 3α**.
*(Quick check: brass has higher α than steel; invar alloy has almost zero α — ideal for pendulum rods and precision measuring tapes!)*

**3. Everyday Consequences & Applications of Solid Expansion**
• **Expansion Gaps in Railway Tracks & Bridges:** Steel rails expand on blazing sunny afternoons; small **gaps or overlapping expansion joints** prevent dangerous buckling! Concrete roads also include tar-filled gaps.
• **Sagging Overhead Power/Telephone Cables:** Wires are deliberately strung with slight **slack** in hot weather so they don’t snap under huge tension when they **contract during cold Harmattan nights**.
• **Bimetallic Strip (Brass + Iron Riveted Together):** Brass expands **nearly twice as much as iron** for the same temperature rise. When heated, the brass side becomes longer, forcing the strip to **bend toward the IRON side** (the metal with the **smaller α**)! Used in **thermostats** (electric pressing irons, refrigerators, water heaters), **fire alarms**, and indicator flashers.
• **Shrinking-On Steel Tyres / Opening Jammed Metal Lids:** Heat the steel rim (or metal jar lid) so it expands slightly, slip it on (or unscrew effortlessly!).
• **Cracking of Thick Glass:** Hot water poured into a thick glass tumbler expands the inner wall rapidly while the outer wall stays cool (glass is a poor conductor), creating unequal stress that shatters it. **Pyrex (borosilicate) glass** resists cracking because its **α is very small**!

**Worked Example 1 — Railway Track Expansion**
*Problem:* A **20.0 m** steel railway rail has linear expansivity **α = 1.2 × 10⁻⁵ K⁻¹**. If temperature rises from **20 °C** on a cool morning to **45 °C** in the afternoon, calculate (a) the increase in length in mm and (b) its new total length.
*Solution:*
1. Δθ = 45 − 20 = **25 K**.
2. **(a) ΔL = α L₁ Δθ** = (1.2 × 10⁻⁵) × 20.0 × 25 = **6.0 × 10⁻³ m = 6.0 mm**.
3. **(b) L₂ = L₁ + ΔL** = 20.000 + 0.006 = **20.006 m**.

**Worked Example 2 — Volume Expansion of a Brass Cube**
*Problem:* A brass block of volume **500 cm³** has linear expansivity **α = 1.8 × 10⁻⁵ K⁻¹**. Calculate its volume increase when heated by **100 K**.
*Solution:*
1. Cubic expansivity **γ = 3α** = 3 × 1.8 × 10⁻⁵ = **5.4 × 10⁻⁵ K⁻¹**.
2. ΔV = γ V₁ Δθ = (5.4 × 10⁻⁵) × 500 × 100 = **2.7 cm³**.`,
    traps: [
      'Always use **β = 2α** and **γ = 3α** — never square (**α²**) or cube (**α³**) α!',
      'When heated, a **bimetallic strip bends toward the metal with the SMALLER α** (the slower expander); when cooled below room temperature, it bends toward the **larger α**!',
      'A **hole drilled inside a flat metal sheet** **EXPANDS** (gets BIGGER) when heated — just like the rest of the metal!',
      'Pyrex glass resists cracking because of its **low linear expansivity**, NOT because it conducts heat quickly.',
    ],
  },

  'syl-ibass-physics-60': {
    title: 'Thermal Expansion of Liquids & Anomalous Water',
    outline: 'Real vs apparent γ_r = γ_a + γ_g, anomalous 0–4 °C',
    body: `**1. Why Liquids Need a Container (Real vs Apparent Expansion)**
Unlike solids, liquids have no fixed shape and therefore undergo **volume (cubic) expansion only** (about 10–100× greater than solids!). However, you can never heat a liquid without heating its **glass flask or container** too. As the flask warms up:
1. First the flask touches the flame and **expands**, making the liquid level inside **drop slightly**!
2. Then heat reaches the liquid, which expands much more and rises past its original mark.

Because the glass vessel expanded behind the scenes, the expansion we *see* (**apparent expansion**) is always **less** than the liquid’s true expansion (**real / absolute expansion**):
**γ_real = γ_apparent + γ_glass**
where **γ_glass = 3 × α_glass**!
• **Apparent cubic expansivity (γ_a):** **(Mass expelled) ÷ [(Mass remaining) × Δθ]** (measured using a **relative density bottle** or dilatometer!).
• **Note:** **γ_real** depends **only on the liquid itself**, whereas **γ_apparent** depends on both the liquid and the container material!

**2. Anomalous (Unusual) Expansion of Water (0 °C to 4 °C)**
Almost every liquid expands continuously when heated and contracts when cooled. **Water breaks this rule between 0 °C and 4 °C!**
• When ice melts at **0 °C**, water still retains open hexagonal hydrogen-bonded clusters occupying extra space.
• As water warms from **0 °C → 4 °C**, those open clusters collapse, so **water CONTRACTS**, reaching its **MINIMUM volume and MAXIMUM density (1,000 kg/m³ = 1.000 g/cm³) at EXACTLY 4 °C**!
• Above **4 °C**, normal thermal agitation takes over and water **expands** smoothly up to 100 °C.

**3. Ecological & Everyday Consequences of Anomalous Water**
• **Survival of Fish in Frozen Lakes (Hope’s Experiment):** As winter air cools a pond, denser **4 °C** water sinks to the bottom. Once surface water cools further (**3 °C → 2 °C → 0 °C**), it becomes **less dense**, stays **on top**, and freezes into **floating ice (ρ = 0.92 g/cm³)**. Ice insulates the deeper water, keeping **4 °C liquid water** at the bottom so aquatic life survives!
• **Burst Water Pipes & Glass Bottles:** Water expands by ~9% when freezing into ice inside sealed rigid pipes or glass bottles in freezers, cracking them open!
• **Weathering of Rocks (Freeze–Thaw):** Rainwater entering rock cracks freezes and expands, splitting giant boulders apart over winters.

**Worked Example 1 — Real Expansivity of Mercury in Glass**
*Problem:* A liquid has an apparent cubic expansivity of **1.50 × 10⁻⁴ K⁻¹** inside a glass flask whose **linear expansivity α = 8.0 × 10⁻⁶ K⁻¹**. Calculate the **real cubic expansivity γ_r** of the liquid.
*Solution:*
1. First convert glass linear expansivity to **cubic**: γ_g = 3α = 3 × 8.0 × 10⁻⁶ = **2.4 × 10⁻⁵ = 0.24 × 10⁻⁴ K⁻¹**.
2. γ_r = γ_a + γ_g = (1.50 + 0.24) × 10⁻⁴ = **1.74 × 10⁻⁴ K⁻¹**.

**Worked Example 2 — Density Bottle Overflow Calculation**
*Problem:* A glass density bottle holds **100.0 g** of liquid at **20 °C**. When heated to **70 °C**, **1.0 g** of liquid overflows, leaving **99.0 g** inside. Calculate **γ_a**.
*Solution:*
1. Δθ = 70 − 20 = **50 K**.
2. γ_a = Mass expelled ÷ (Mass remaining × Δθ) = 1.0 ÷ (99.0 × 50) = 1.0 ÷ 4,950 ≈ **2.02 × 10⁻⁴ K⁻¹**.`,
    traps: [
      'Always multiply **α_glass by 3** to get **γ_glass** before adding it to **γ_apparent**!',
      'Pure water reaches its **MAXIMUM density** (and minimum volume) at **4 °C** — **NOT 0 °C**!',
      'When heating a liquid in a glass flask, the **liquid level initially drops briefly** because the **glass expands before heat reaches the liquid**.',
      'In the overflow formula for **γ_a**, divide by the **mass REMAINING (99 g)**, NOT the original mass (100 g)!',
    ],
  },

  'syl-ibass-physics-61': {
    title: 'Gas Laws: Boyle, Charles, Pressure & Ideal Gas',
    outline: 'P₁V₁=P₂V₂, V/T, P/T, PV=nRT, absolute zero',
    body: `**1. Fundamental Rule Before Starting ANY Gas Law Problem**
**ALWAYS convert temperature to KELVIN: T(K) = θ(°C) + 273!** Leaving temperature in °C guarantees the wrong answer (and makes division by 0 °C impossible!).
Standard Temperature and Pressure (**STP**): **T = 273 K (0 °C)**, **P = 760 mmHg (76 cmHg = 1.013 × 10⁵ Pa)**.

**2. The Three Classic Gas Laws**
• **Boyle’s Law (Constant Temperature — Isothermal):** *The pressure of a fixed mass of gas is inversely proportional to its volume.*
  **P ∝ 1/V → P₁V₁ = P₂V₂**.
  – Graph of **P vs V:** smooth rectangular hyperbola.
  – Graph of **P vs 1/V:** straight line passing through the origin.
• **Charles’ Law (Constant Pressure — Isobaric):** *The volume of a fixed mass of gas is directly proportional to its absolute (Kelvin) temperature.*
  **V ∝ T → V₁ / T₁ = V₂ / T₂**.
  – Extrapolating a **V vs θ(°C)** straight line backward cuts the temperature axis at **−273 °C (0 K, absolute zero)**, where ideal gas volume theoretically reaches zero!
• **Pressure Law (Gay-Lussac, Constant Volume — Isochoric):** *The pressure of a fixed mass of gas is directly proportional to its absolute temperature.*
  **P ∝ T → P₁ / T₁ = P₂ / T₂**.
  *(Explains why tightly pumped car tyres burst on blazing hot expressways — volume stays fixed, T rises, so P jumps!)*

**3. General Gas Equation & Ideal Gas Equation**
Combining all three laws for a fixed mass of gas gives the **General (Combined) Gas Equation**:
**(P₁ V₁) / T₁ = (P₂ V₂) / T₂**.
For **n moles** of gas, introducing the Universal Molar Gas Constant **R = 8.31 J·mol⁻¹·K⁻¹** gives the **Ideal Gas Equation**:
**P V = n R T** *(where P is in **Pa**, V in **m³**, T in **K**)*.

**Worked Example 1 — Combined Gas Law to STP**
*Problem:* A fixed mass of hydrogen occupies **300 cm³** at **27 °C** and a pressure of **75 cmHg**. Calculate its volume at **STP** (**0 °C, 76 cmHg**).
*Solution:*
1. Convert temperatures to Kelvin: **T₁ = 27 + 273 = 300 K**; **T₂ = 0 + 273 = 273 K**.
2. V₂ = (P₁ V₁ T₂) ÷ (P₂ T₁) = (75 × 300 × 273) ÷ (76 × 300) = (75 × 273) ÷ 76 ≈ **269.4 cm³**.

**Worked Example 2 — Boyle’s Law & Pressure Law**
*Problem:* (a) A sealed syringe holds **40 cm³** of air at **1.0 atm**. Find the new pressure when compressed slowly to **10 cm³** at constant temperature. (b) A rigid gas cylinder at **27 °C** has pressure **2.0 × 10⁵ Pa**. Find its pressure when heated to **327 °C**.
*Solution:*
1. **(a) Boyle’s law:** P₂ = P₁V₁ / V₂ = (1.0 × 40) ÷ 10 = **4.0 atm**.
2. **(b) Pressure law:** T₁ = **300 K**, T₂ = 327 + 273 = **600 K** → P₂ = P₁ (T₂/T₁) = 2.0 × 10⁵ × (600/300) = **4.0 × 10⁵ Pa**!`,
    traps: [
      'Forgetting to convert **°C → Kelvin (+273)** is the #1 fatal gas-law error in JAMB!',
      'At **constant temperature**, doubling pressure **halves** volume (**P₁V₁ = P₂V₂**).',
      'Watch **PV = nRT** units: **R = 8.31** demands **P in Pa (N/m²)** and **V in m³** (divide cm³ by 10⁶!).',
      'Extrapolating **Charles’ law V–θ(°C)** crosses **0 volume at −273 °C**; **V–T(K)** passes straight through **(0, 0)**.',
    ],
  },

  'syl-ibass-physics-62': {
    title: 'Quantity of Heat, Heat Capacity & Calorimetry',
    outline: 'Q = mcΔθ, C = mc, method of mixtures, electrical heating',
    body: `**1. Specific Heat Capacity (c) vs Heat Capacity (C)**
Different materials warm up at wildly different rates even when given the exact same amount of heat!
• **Specific Heat Capacity (c):** The quantity of heat energy required to raise the temperature of **unit mass (1 kg)** of a substance by **1 K (or 1 °C)**.
  **Q = m × c × Δθ** *(SI unit: **J·kg⁻¹·K⁻¹**)*
  – **Water** has an extraordinarily high specific heat capacity: **c_water ≈ 4,200 J·kg⁻¹·K⁻¹** (about **10× higher than copper ~390** and **~5× higher than iron ~460**!).
  – *Practical significance:* Water is the ideal **car radiator coolant**, **central-heating fluid**, and **coastal climate moderator** (coastal towns like Lagos experience smaller day–night temperature swings than inland Kano/Sokoto!).
• **Heat Capacity / Thermal Capacity (C):** The quantity of heat energy needed to raise the temperature of the **entire body** by **1 K**:
  **C = m × c = Q / Δθ** *(SI unit: **J/K** or **J/°C**)*. Notice **C** depends on mass; **c** is a material constant!

**2. Method of Mixtures (Calorimetry)**
Calorimetry experiments use a shiny **copper calorimeter** wrapped inside **lagging (cotton wool or felt)** inside an outer jacket, with a **wooden lid** and **stirrer**.
Assuming negligible heat lost to the surroundings (conservation of energy):
**Heat Lost by Hot Body = Heat Gained by Cold Liquid + Heat Gained by Calorimeter**
**m_h c_h (θ_h − θ_f) = m_w c_w (θ_f − θ_w) + m_cal c_cal (θ_f − θ_w)**
where **θ_f** is the final steady mixture temperature!

**3. Electrical Heating Method & Precautions**
An immersion heater supplied with voltage **V** and current **I** for time **t** delivers electrical heat **Q = I × V × t = P × t**:
**I V t = m c Δθ** *(or **η P t = m c Δθ** if efficiency η is given)*.
Key **precautions** reducing heat-loss errors: **lag** the calorimeter (stops conduction/convection), **polish** inner/outer walls silvery (cuts radiation), use a **lid** (stops evaporation & convection), **stir continuously** for uniform temperature, and transfer hot solids **quickly** without splashing!

**Worked Example 1 — Electric Kettle Heating Time**
*Problem:* A **2,100 W** electric kettle contains **1.0 kg** of water (**c = 4,200 J·kg⁻¹·K⁻¹**) at **20 °C**. Assuming no heat loss, find the minimum time required to bring the water to its boiling point (**100 °C**).
*Solution:*
1. Δθ = 100 − 20 = **80 K**.
2. Q = mcΔθ = 1.0 × 4,200 × 80 = **336,000 J**.
3. Since P = Q / t → **t = Q / P = 336,000 ÷ 2,100 = 160 s** (2 min 40 s).

**Worked Example 2 — Method of Mixtures Final Temperature**
*Problem:* A **0.50 kg** iron block (**c = 460 J·kg⁻¹·K⁻¹**) at **100 °C** is dropped into **0.23 kg** of water (**c = 4,200 J·kg⁻¹·K⁻¹**) at **20 °C** inside a negligible-capacity insulated cup. Find the final equilibrium temperature **θ_f**. *(Simplify using exact rounding!)*
*Solution:*
1. Heat lost by iron = 0.50 × 460 × (100 − θ_f) = **230(100 − θ_f)**.
2. Heat gained by water = 0.23 × 4,200 × (θ_f − 20) = **966(θ_f − 20)**.
3. Equate: 23,000 − 230θ_f = 966θ_f − 19,320 → 1,196θ_f = 42,320 → **θ_f ≈ 35.4 °C**.`,
    traps: [
      'Never confuse **Heat Capacity C (J/K)** with **Specific Heat Capacity c (J·kg⁻¹·K⁻¹)** — **C = m × c**!',
      'In a calorimeter, **cotton-wool lagging** prevents **conduction & convection**, **polished walls** reduce **radiation**, and the **lid** reduces **evaporation**!',
      'When hot and cold bodies mix, the **final temperature θ_f always lies strictly between θ_cold and θ_hot** — check your answer!',
      'Always convert **grams → kg** and **minutes → seconds** in **Pt = mcΔθ**!',
    ],
  },
};
