import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_3C: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-63': {
    title: 'Change of State & Latent Heat',
    outline: 'Flat plateau, Q = mL, fusion vs vaporisation, regelation',
    body: `**1. What Is Latent Heat ("Hidden Heat")?**
When you heat a block of ice steadily from −10 °C up to steam at 110 °C and plot temperature against time, the graph contains **two completely flat horizontal plateaus** — one at **0 °C (melting)** and one at **100 °C (boiling)**. Even though the burner keeps supplying heat nonstop, the **thermometer reading stays CONSTANT**!
Where does that energy go? It does **NOT** increase the average kinetic energy of molecules (so temperature stays flat!). Instead, it is absorbed to **break intermolecular bonds** and pull molecules farther apart (**increasing internal potential energy**)! That hidden energy is called **latent heat**.

**2. Specific Latent Heat of Fusion (L_f) vs Vaporisation (L_v)**
• **Specific Latent Heat of Fusion (L_f):** Heat needed to change **1 kg of solid → liquid** at its melting point **without temperature change**:
  **Q = m × L_f** *(ice: **L_f ≈ 3.36 × 10⁵ J/kg**)*.
• **Specific Latent Heat of Vaporisation (L_v):** Heat needed to change **1 kg of liquid → vapour/gas** at its boiling point **without temperature change**:
  **Q = m × L_v** *(steam: **L_v ≈ 2.26 × 10⁶ J/kg**)*.
*(Why is **L_v nearly 7× larger than L_f**? Melting only loosens solid bonds slightly; vaporising must pull molecules **completely apart** against intermolecular attraction AND push back outside atmospheric pressure!)*
**Severe Steam Burn Fact:** Steam at **100 °C** causes far worse skin burns than boiling water at **100 °C** because condensing **1 kg of steam to water at 100 °C** releases an extra **2.26 × 10⁶ J** of latent heat before the water even begins cooling!

**3. Effects of Pressure & Impurities on Melting & Boiling Points**
• **Regelation (Pressure on Ice):** Ice expands on freezing, so **high pressure LOWERS the melting point of ice**! A heavy weighted wire pressed across an ice block melts the ice underneath, passes right through, and the water **refreezes behind the wire** (leaving the ice block in one piece!). Ice skates glide smoothly on a thin film of pressure-melted water!
• **Dissolved Impurities (Salt):** Adding salt **lowers the freezing/melting point** of ice (down to ~−18 °C — used to de-ice snowy roads and chill ice-cream makers!) and **raises the boiling point** of water above 100 °C!
• **External Pressure on Boiling Point:** **Raising pressure** (e.g., **pressure cooker**) **raises boiling point** above 100 °C so food cooks much faster; **lowering pressure** (high mountain tops) **lowers boiling point** below 100 °C!

**Worked Example 1 — Melting Ice & Warming Water**
*Problem:* Calculate the total heat energy required to convert **0.50 kg** of ice at **0 °C** into liquid water at **20 °C** (**L_f = 3.36 × 10⁵ J/kg**, **c_water = 4,200 J·kg⁻¹·K⁻¹**).
*Solution:*
1. **Stage 1 (Melt ice at 0 °C):** Q₁ = m L_f = 0.50 × 336,000 = **168,000 J**.
2. **Stage 2 (Warm liquid water 0 °C → 20 °C):** Q₂ = m c Δθ = 0.50 × 4,200 × 20 = **42,000 J**.
3. **Total heat:** Q = 168,000 + 42,000 = **210,000 J (210 kJ)**.

**Worked Example 2 — Steam Condensing into Water**
*Problem:* How much heat is released when **0.10 kg** of steam at **100 °C** condenses and cools down to water at **50 °C** (**L_v = 2.26 × 10⁶ J/kg**, **c = 4,200 J·kg⁻¹·K⁻¹**)?
*Solution:*
1. Condense at 100 °C: Q₁ = 0.10 × 2.26 × 10⁶ = **226,000 J**.
2. Cool 100 °C → 50 °C: Q₂ = 0.10 × 4,200 × 50 = **21,000 J**.
3. Total heat released = 226,000 + 21,000 = **247,000 J (247 kJ)**!`,
    traps: [
      'During melting or boiling, **temperature remains constant** because supplied heat **breaks intermolecular bonds** (PE increases, average KE stays constant!).',
      '**Steam at 100 °C** delivers **2.26 × 10⁶ J/kg more heat** than boiling water at 100 °C — never assume they burn equally!',
      'Adding **impurities (salt)** **lowers melting point** and **raises boiling point** — opposite directions!',
      'Always split multi-stage problems into **separate Q = mcΔθ** (changing T) and **Q = mL** (changing state) steps!',
    ],
  },

  'syl-ibass-physics-64': {
    title: 'Vapours, Boiling, Evaporation & Humidity',
    outline: 'Evaporation vs boiling, SVP, dew point, relative humidity',
    body: `**1. Evaporation vs Boiling**
Both processes turn liquid into vapour, yet they behave very differently:
• **Evaporation:**
  – Occurs at **ANY temperature** below boiling point.
  – Takes place **only at the liquid’s free surface** (quietly, no bubbles).
  – Always **causes COOLING**! *(Why? Only the **fastest, most energetic molecules** escape from the surface, lowering the **average kinetic energy** of the remaining molecules — how sweating, clay water pots, methylated spirit on skin, and refrigerators cool!)*
  – **Four factors increasing evaporation rate:** **higher temperature**, **larger surface area**, **wind/air draught** (sweeps away vapour), and **lower humidity** (dry air). *(Harmattan air dries wet clothes fast!)*
• **Boiling:**
  – Occurs at **one definite boiling point** for a given pressure — **precisely when Saturated Vapour Pressure (SVP) = External Atmospheric Pressure**!
  – Occurs **throughout the whole liquid volume** (vigorous rising bubbles).
  – Temperature stays steady throughout boiling.

**2. Saturated Vapour Pressure (SVP) & Unsaturated Vapour**
When liquid evaporates inside a closed container, eventually the rate of molecules escaping equals the rate condensing back (**dynamic equilibrium**). The pressure exerted by that maximum equilibrium vapour is the **Saturated Vapour Pressure (SVP)**.
• **Crucial rule:** **SVP depends ONLY on temperature** (rises rapidly with T!). It does **NOT** obey Boyle’s law — compressing a saturated vapour slightly simply condenses some vapour back into liquid at constant pressure!
• **Unsaturated vapour** obeys Boyle’s & Charles’ laws approximately until compressed to saturation.

**3. Dew Point & Relative Humidity (RH)**
• **Dew Point:** The temperature to which air must be cooled (at constant pressure) so that the water vapour already present **saturates the air** and begins condensing into **dew, mist, fog, or clouds**.
• **Relative Humidity (RH):** Measures how damp the air feels:
  **RH = (Mass of water vapour in a given volume ÷ Mass needed to saturate that volume at same T) × 100%**
  Equivalently (tested constantly in JAMB!):
  **RH = (SVP at Dew Point ÷ SVP at Air Temperature) × 100%**.
• **Measuring RH — Wet-and-Dry Bulb Hygrometer:** Contains two thermometers; one bulb is wrapped in wet muslin dipped in water. Evaporation cools the wet bulb!
  – **Large difference** between dry and wet bulbs → rapid evaporation → **DRY air (LOW RH)**!
  – **Tiny or zero difference** → air already saturated → **100% RH (damp/rainy day!)**.

**Worked Example 1 — Relative Humidity from SVP Table**
*Problem:* On a warm afternoon in Port Harcourt (**air temperature = 26 °C**), the dew point is found to be **18 °C**. If the SVP of water is **15.0 mmHg** at 18 °C and **25.0 mmHg** at 26 °C, calculate the relative humidity.
*Solution:*
1. RH = (SVP at dew point ÷ SVP at air temperature) × 100%
2. RH = (15.0 ÷ 25.0) × 100% = **60%**.

**Worked Example 2 — Why Clothes Dry Slowly During Rainy Season vs Harmattan**
*Problem:* Compare drying of wet laundry on a **damp rainy Lagos morning (RH = 92%)** versus a **breezy dry Harmattan afternoon (RH = 25%)**.
*Solution:*
1. On the rainy morning, air is nearly saturated with water vapour, so water molecules return to the cloth almost as fast as they escape (**slow drying!**).
2. During Harmattan, dry wind continuously sweeps escaping vapour away from the cloth surface (**rapid evaporation and fast drying!**).`,
    traps: [
      'Boiling happens **precisely when Saturated Vapour Pressure (SVP) = External Atmospheric Pressure**!',
      'A **saturated vapour** does **NOT** obey Boyle’s law; its SVP depends **strictly on temperature**, NOT container volume!',
      'On a **wet-and-dry bulb hygrometer**, a **BIG gap** between the two readings means **LOW relative humidity (dry air)**!',
      'Evaporation causes cooling because the **highest-KE molecules leave**, dropping the average KE of the remaining liquid.',
    ],
  },

  'syl-ibass-physics-65': {
    title: 'Molecular Nature of Matter, Cohesion & Surface Tension',
    outline: 'Brownian motion, diffusion, cohesion vs adhesion, capillarity',
    body: `**1. Evidence That Matter Consists of Moving Molecules**
• **Brownian Motion:** Under a microscope, tiny smoke particles in air (or pollen grains in water) perform ceaseless, erratic **zig-zag jiggling**. They are knocked randomly from all sides by invisible, much smaller air/water molecules in **continuous random motion**!
• **Diffusion:** Spontaneous net spreading of molecules from **high concentration to low concentration** until evenly mixed (e.g., perfume scent crossing a room, KMnO₄ tinting water). **Fastest in gases**, slower in liquids, negligible in solids. **Lighter molecules diffuse faster** (NH₃ beats HCl!).
• **Oil-Drop Experiment:** Estimates the **diameter/size of a single oil molecule** (~10⁻⁹ m) by dividing drop volume by area of the thin monolayer patch (**t = V ÷ A**).

**2. Cohesive Force vs Adhesive Force**
• **Cohesion:** Force of attraction between **LIKE molecules** (e.g., water–water or mercury–mercury).
• **Adhesion:** Force of attraction between **UNLIKE molecules** (e.g., water–glass or paint–wall).
This simple battle explains **wetting** and **meniscus shapes**:
• **Water in Glass:** **Adhesion > Cohesion** → water **wets glass**, curves upward into a **CONCAVE meniscus**, and **RISES in a narrow capillary tube**!
• **Mercury in Glass:** **Cohesion > Adhesion** → mercury does **NOT wet glass**, curves downward into a **CONVEX meniscus**, and is **DEPRESSED below trough level** in a narrow capillary tube!

**3. Surface Tension & Capillarity**
Deep inside a liquid, each molecule is pulled equally in all directions. At the **free surface**, molecules experience a **net inward downward pull**, causing the surface to behave like a **stretched elastic skin**!
• **Coefficient of Surface Tension (γ):** Force per unit length acting tangentially across a surface line: **γ = F ÷ L** (SI unit: **N/m**).
• **Everyday Effects:** Spherical raindrops/soap bubbles, water striders walking on ponds, a clean sewing needle floating gently on water!
• **Ways to REDUCE Surface Tension:** (1) **Heating** the liquid (hot water washes better!), (2) adding **soap or detergent** (surfactants weaken surface bonds so water spreads into fabric pores — and make a floating needle sink!).
• **Capillary Rise Formula:** **h = (2γ cos θ) ÷ (ρ g r)**. Notice **h ∝ 1 / r** — liquid rises **much higher in narrower tubes**! (Explains blotting paper soaking ink, lamp wicks drawing kerosene, and damp rising up unsealed bricks!)

**Worked Example 1 — Comparing Two Capillary Tubes**
*Problem:* Two clean open glass tubes of internal diameters **1.0 mm** and **2.0 mm** stand vertically in pure water. If water rises **3.0 cm** in the **1.0 mm** tube, how high does it rise in the **2.0 mm** tube?
*Solution:*
1. Since **h ∝ 1 / r** (or **1 / d**), doubling the diameter **halves** the capillary rise:
2. h₂ = 3.0 cm ÷ 2 = **1.5 cm**.

**Worked Example 2 — Estimating Molecular Diameter (Oil Film)**
*Problem:* A tiny oil drop of volume **2.0 × 10⁻⁹ m³** spreads across water to form a circular monolayer patch of area **1.0 m²**. Estimate the diameter (thickness) of one oil molecule.
*Solution:*
1. Volume = Area × Thickness → **t = V ÷ A** = (2.0 × 10⁻⁹) ÷ 1.0 = **2.0 × 10⁻⁹ m (2 nm)**!`,
    traps: [
      '**Mercury** shows a **CONVEX meniscus** and is **DEPRESSED** in glass capillary tubes because **cohesion > adhesion**!',
      '**Soap/detergent** and **heating** both **DECREASE surface tension** — never say they increase it!',
      'In **capillarity**, **narrower tubes** give **higher rise** (**h ∝ 1/r**).',
      'In **Brownian motion**, you see the **smoke/pollen particles** vibrating — **NOT** the individual gas molecules themselves!',
    ],
  },

  'syl-ibass-physics-66': {
    title: 'Kinetic Theory of Matter & Gas Pressure',
    outline: 'Assumptions, solid/liquid/gas, molecular origin of pressure',
    body: `**1. Three States of Matter (Microscopic Picture)**
• **Solids:** Molecules tightly packed in fixed ordered lattices with **very strong intermolecular forces**; only **vibrate** in place → **fixed shape & fixed volume**.
• **Liquids:** Molecules closely packed but free to **slide past one another** with moderate forces → **fixed volume, takes container’s shape**.
• **Gases:** Molecules far apart moving rapidly in **random straight lines** with negligible forces → **no fixed shape or volume** (fills container & easily compressed!).

**2. Five Core Assumptions of the Kinetic Theory of an Ideal Gas**
1. A gas consists of an enormous number of tiny identical molecules moving **continuously and randomly** in straight lines.
2. All collisions between molecules and with container walls are **perfectly elastic** (zero kinetic energy lost!).
3. **Intermolecular forces** are completely negligible except during brief collisions.
4. The **total volume of the molecules themselves** is negligible compared with the volume of the container.
5. The **average translational kinetic energy** of the gas molecules is **directly proportional to the absolute (Kelvin) temperature T**:
   **KE_avg = (3/2) k_B T ∝ T(K)**. *(And root-mean-square speed **v_rms ∝ √T**!)*

**3. Molecular Explanation of Gas Pressure & Gas Laws**
• **Origin of Gas Pressure:** Every time a gas molecule bounces off a container wall, its **momentum reverses**, exerting a tiny impulse/push on the wall. Billions of impacts every second produce a steady **macroscopic force per unit area = pressure**!
• **Explaining Boyle’s Law (Constant T):** Halving volume **V** doubles the number of molecules per unit volume while average speed stays unchanged → molecules hit walls **twice as often** → **pressure P doubles**!
• **Explaining Pressure Law (Constant V):** Heating raises **T**, making molecules move **faster** → they hit walls **BOTH harder AND more frequently** → **pressure P rises**!
• **Explaining Charles’ Law (Constant P):** Heating makes molecules faster; to keep wall bombardment rate (**pressure**) constant, the container **must expand (volume V increases)**!

**4. Real Gases vs Ideal Gases**
No real gas obeys **PV = nRT** perfectly under *all* conditions. Real gases closely approximate ideal behaviour at **HIGH temperature and LOW pressure** (far apart, moving fast!). They **deviate sharply** at **LOW temperature and HIGH pressure**, where molecules crowd close together so **intermolecular attraction and actual molecular volume stop being negligible** (eventually liquefying!).

**Worked Example 1 — Average KE & Temperature Ratio**
*Problem:* An ideal gas sample inside a cylinder is heated from **27 °C** to **327 °C**. Calculate the ratio of its final to initial (a) average molecular kinetic energy and (b) root-mean-square (rms) molecular speed.
*Solution:*
1. Convert to Kelvin first: **T₁ = 27 + 273 = 300 K**; **T₂ = 327 + 273 = 600 K**.
2. **(a) KE ∝ T(K)** → KE₂ / KE₁ = 600 ÷ 300 = **2.0** (average KE **doubles**!).
3. **(b) v_rms ∝ √T** → v₂ / v₁ = √(600 / 300) = **√2 ≈ 1.41**.

**Worked Example 2 — Why Light Gases Escape Faster**
*Problem:* At the exact same temperature, compare the average KE and average speed of **hydrogen (H₂, M = 2)** versus **oxygen (O₂, M = 32)** molecules.
*Solution:*
1. Same temperature → **EXACT SAME average kinetic energy** (**½ m v²** is equal)!
2. Because O₂ is **16× heavier** than H₂, **H₂ must move √16 = 4× faster** than O₂!`,
    traps: [
      'Real gases behave **most like ideal gases** at **HIGH temperature and LOW pressure** — and deviate most at **low T, high P**!',
      'At the same temperature, **ALL gas molecules** (light H₂ or heavy O₂) have the **EXACT SAME average KE** — only their **speeds** differ (**v ∝ 1/√M**)!',
      'Always compare KE and rms speed using **Kelvin (T + 273)**, never °C!',
    ],
  },
};
