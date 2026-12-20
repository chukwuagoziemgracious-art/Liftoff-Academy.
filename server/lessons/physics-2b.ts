import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_2B: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-47': {
    title: 'Work, Energy & Power',
    outline: 'W = Fd cos θ, KE/PE, conservation, P = W/t = Fv',
    body: `**1. Scientific Meaning of Work Done**
In everyday language, carrying a heavy box across a room feels like hard "work." In physics, **work is done ONLY when a force causes a displacement in the direction of that force**:
**W = F × d × cos θ**
where **θ** is the angle between the applied force **F** and the displacement **d**. Work is a **scalar quantity** measured in **joules (J)**, where **1 J = 1 N·m** (the work done when a force of 1 N moves a body through 1 m in its direction).
**Two classic zero-work cases:**
• **Zero displacement (d = 0):** Pushing tirelessly against a solid concrete wall does **zero** mechanical work.
• **Perpendicular force (θ = 90°, cos 90° = 0):** A waiter walking horizontally holding a tray does **zero work against gravity**; likewise, a **centripetal force** does **zero work** on an orbiting satellite.

**2. Forms of Mechanical Energy & Conservation**
**Energy** is the **capacity to do work** (also a **scalar**, unit **joule J**). The main mechanical forms are:
• **Kinetic Energy (KE):** Energy possessed by a body due to its **motion**: **KE = ½mv²**. Notice that **doubling speed quadruples (×4) KE**!
• **Gravitational Potential Energy (PE):** Energy stored due to **height/position** above a reference level: **PE = mgh**.
• **Elastic Potential Energy:** Energy stored in a stretched or compressed spring/elastic band: **E_e = ½Fe = ½ke²**.
• **Law of Conservation of Energy:** *Energy can neither be created nor destroyed; it can only be transformed from one form to another, keeping total energy constant.* For a falling stone ignoring air resistance: **PE lost = KE gained → mgh = ½mv² → v = √(2gh)**.
• **Work–Energy Theorem:** The net work done on a body equals its **change in kinetic energy**: **W_net = ½mv² − ½mu²**.

**3. Power (Rate of Doing Work)**
**Power** measures *how fast* work is done or energy is transferred:
**P = Work Done ÷ Time = Energy Transferred ÷ Time = W / t**
When a constant force pushes an object at steady velocity **v**:
**P = (F × d) / t = F × v**
SI unit is the **watt (W)**, where **1 W = 1 J/s**. Larger units: **1 kilowatt (kW) = 1,000 W**; **1 megawatt (MW) = 10⁶ W**; **1 horsepower (hp) ≈ 746 W**.

**Worked Example 1 — Useful Power of a Water Pump**
*Problem:* An electric borehole pump lifts **200 kg** of water vertically through a height of **15 m** in **10 s** (**g = 10 m/s²**). Calculate (a) the work done against gravity, (b) the useful power output in kW, and (c) the input power if the pump is **75% efficient**.
*Solution:*
1. **(a) Work done:** W = mgh = 200 × 10 × 15 = **30,000 J (30 kJ)**.
2. **(b) Output power:** P_out = W / t = 30,000 ÷ 10 = **3,000 W = 3.0 kW**.
3. **(c) Input power:** Efficiency = P_out / P_in → 0.75 = 3.0 / P_in → **P_in = 3.0 ÷ 0.75 = 4.0 kW**.

**Worked Example 2 — Speed of a Falling Coconut & Car Power**
*Problem:* (a) A **2 kg** coconut falls freely from a **20 m** palm tree (**g = 10 m/s²**). Find its speed just before striking the ground. (b) A car engine delivers **24 kW** while cruising steadily at **20 m/s**. Find the total resistive force opposing motion.
*Solution:*
1. **(a)** Conservation of energy: mgh = ½mv² → **v = √(2gh)** = √(2 × 10 × 20) = √400 = **20 m/s**. *(Mass cancels out!)*
2. **(b)** At steady speed, engine thrust **F** equals resistance: **P = Fv → F = 24,000 ÷ 20 = 1,200 N**.`,
    traps: [
      'Carrying a heavy suitcase **horizontally** at steady speed does **ZERO work against gravity** (angle = 90°, cos 90° = 0)!',
      'Doubling a car’s speed multiplies its **kinetic energy by 4** (**KE ∝ v²**) — not 2!',
      'Memorise **P = F × v** (force × constant velocity) — it solves dozens of vehicle and hoist questions in one line.',
      '**1 hp ≈ 746 W** and **1 kW = 1,000 W**; never confuse **energy (joules)** with **power (watts = J/s)**.',
    ],
  },

  'syl-ibass-physics-48': {
    title: 'Energy & Society (Renewable vs Non-Renewable)',
    outline: 'Sources, fossil fuels, renewables, energy crisis & conservation',
    body: `**1. Role of Energy in Modern Society**
Every modern human activity — lighting homes, powering hospitals, running industries, refrigerating food, moving goods, and operating telecommunication masts — depends on reliable conversion of primary energy sources into useful electricity, heat, or mechanical motion. As population and living standards rise, global and Nigerian energy demand grows steadily, creating **energy crisis** challenges when demand outstrips generation or fuel supply.

**2. Non-Renewable vs Renewable Energy Sources**
• **Non-Renewable Sources (Finite — depleted once consumed):** Exist in fixed geological reserves that took **millions of years** to form and cannot be replaced within a human lifetime.
  – **Fossil Fuels:** **Crude oil (petroleum), natural gas, and coal**. High energy density and easy to transport/store, *but* burning them releases **carbon dioxide (CO₂)** driving global warming/climate change, plus **sulphur dioxide (SO₂)** causing acid rain, and soot/particulates causing respiratory illness.
  – **Nuclear Fuel (Uranium / Thorium):** Releases enormous energy per kilogram with **zero CO₂** during operation, yet uranium ore is **finite** and spent fuel produces dangerous **long-lived radioactive waste**.
• **Renewable Sources (Naturally Replenished on Human Timescales):**
  – **Solar Energy:** Sunlight captured by photovoltaic (PV) panels or solar thermal heaters. Clean and abundant; **intermittent** (zero at night, needs batteries!).
  – **Hydroelectric Power (HEP):** Falling river water behind dams driving turbines. Reliable, zero smoke, though vulnerable to droughts.
  – **Wind Energy:** Moving air turning wind-turbine blades. Zero fuel cost; site-dependent and variable.
  – **Biomass / Biogas:** Firewood, crop residues, animal dung fermented into methane gas. Renewable *only* if trees/crops are replanted as fast as they are harvested!
  – **Geothermal Energy:** Natural underground Earth heat (volcanic regions).
  – **Tidal & Wave Energy:** Ocean motion powered by the Moon’s gravity and winds.

**3. Energy Profile of Nigeria & Conservation**
Nigeria possesses major reserves of **crude oil and natural gas** (concentrated in the Niger Delta), **bituminous coal** (Enugu and Kogi), major **hydroelectric dams** (**Kainji, Jebba, Shiroro, Zungeru**), and tremendous **solar irradiance** across northern states such as Sokoto, Kano, and Maiduguri.
**Energy Conservation** means reducing wasted energy through smart habits and technology: switching from incandescent bulbs to **LED bulbs**, unplugging standby appliances, installing solar inverters, using public transport or carpooling, proper thermal insulation of buildings/fridges, and industrial heat recovery.

**Worked Example 1 — Tracing Energy Transformation Chains**
*Problem:* Trace the exact chain of useful energy conversions in (a) a **coal/gas thermal power station**, (b) a **solar-powered streetlight**, and (c) a **rechargeable phone battery in use**.
*Solution:*
1. **(a) Thermal station:** **Chemical** (coal/gas) → **Heat/Thermal** (boiling steam) → **Kinetic** (spinning turbine) → **Electrical** (generator).
2. **(b) Solar streetlight:** **Solar/Light** → **Electrical** (PV panel) → **Chemical** (battery charging) → **Electrical → Light** (LED at night).
3. **(c) Phone battery:** **Chemical** → **Electrical** → **Light + Sound + small Heat**.

**Worked Example 2 — Why Energy Efficiency Saves Money & Fuel**
*Problem:* An old **100 W** filament bulb gives the same brightness as a **12 W** LED bulb. How much electrical energy is saved in **10 hours** by using the LED?
*Solution:*
1. Power saved = 100 W − 12 W = **88 W = 0.088 kW**.
2. Energy saved = P × t = 0.088 kW × 10 h = **0.88 kWh** (about **3.17 MJ**) per single bulb!`,
    traps: [
      '**Nuclear energy (uranium)** is **NON-renewable** because uranium ore is finite — even though reactors emit zero CO₂!',
      '**Firewood/biomass** is considered **renewable ONLY if replanted** sustainably; unchecked deforestation turns it into a depleting resource.',
      'Energy conservation in physics means **zero energy is lost/created**; in society, it means **cutting wasteful conversion into useless heat**.',
      'Be ready to name Nigeria’s major energy locations: **oil/gas (Niger Delta)**, **coal (Enugu)**, **hydro dams (Kainji, Jebba, Shiroro, Zungeru)**.',
    ],
  },

  'syl-ibass-physics-49': {
    title: 'Hydroelectric Dams & Energy Production',
    outline: 'PE → KE → electrical, P = ρgQhη, Kainji/Jebba/Shiroro',
    body: `**1. Principle & Architecture of a Hydroelectric Power (HEP) Station**
Hydroelectric power converts the gravitational potential energy of stored river water into electrical energy on a massive scale. In Nigeria, iconic stations include **Kainji Dam**, **Jebba Dam**, and **Shiroro Dam** (plus **Zungeru**). Every large HEP station follows five clear physical stages:
1. **Dam & Reservoir:** A massive concrete wall blocks a river valley, raising the water surface to a high vertical head **h** above the river below. This traps vast **gravitational potential energy (PE = mgh)**.
2. **Intake & Penstocks:** Sluice gates open to guide water down huge steel/concrete sloping tunnels called **penstocks**. As water drops, **PE converts rapidly into kinetic energy (KE = ½mv²)** at high pressure.
3. **Turbine Blades:** High-speed water strikes curved metal paddles on a giant **turbine wheel**, converting linear water KE into **rotational mechanical energy**.
4. **Electric Generator:** The spinning turbine shaft rotates large electromagnets inside copper stator coils (**Faraday’s law of electromagnetic induction**), converting rotational KE into **alternating current (A.C.) electricity**.
5. **Step-Up Transformer & National Grid:** Electricity leaves the station at very **high voltage** (e.g., 330 kV in Nigeria!) and **low current** so that resistive heat loss along hundreds of kilometres of overhead cables (**P_loss = I²R**) is kept very small.

**2. Master Power Calculation Formula**
If water of density **ρ = 1,000 kg/m³** falls through a vertical height (head) **h (m)** at a volume flow rate **Q (m³/s)**, then the **mass flow rate** is **ṁ = ρ × Q (kg/s)**.
• **Input Hydraulic Power:** **P_in = ṁ g h = ρ Q g h** (watts).
• **Useful Electrical Power Output:** If overall station efficiency is **η** (as a decimal, e.g. 0.80 for 80%):
  **P_out = η × ρ × Q × g × h**.
*(Tip: If flow rate is given in **litres per second**, divide by **1,000** to get **m³/s**!)*

**3. Advantages & Disadvantages of HEP**
• **Advantages:** **Renewable** (recharged by the water cycle), **zero smoke/CO₂/SO₂ pollution**, very **low running cost** once built, fast start-up to meet peak demand, and extra benefits of **flood control, irrigation, fishing, and inland water transport**.
• **Disadvantages:** Very **high upfront construction cost**, **floods fertile farmland and displaces local communities**, traps **silt** reducing reservoir capacity over decades, alters river ecosystems, and **power drops sharply during severe dry seasons/droughts**.

**Worked Example 1 — Calculating Output Power of a Dam**
*Problem:* Water falls through a vertical head of **40 m** at a rate of **5.0 m³/s** onto turbines in a hydroelectric dam operating at **80% overall efficiency**. Taking **ρ = 1,000 kg/m³** and **g = 10 m/s²**, calculate (a) the hydraulic input power, (b) the useful electrical output power in MW, and (c) the wasted power.
*Solution:*
1. **(a) P_in = ρQgh** = 1,000 × 5.0 × 10 × 40 = **2,000,000 W = 2.0 MW**.
2. **(b) P_out = η × P_in** = 0.80 × 2.0 MW = **1.6 MW**.
3. **(c) Wasted power (friction, turbulence, heat):** 2.0 − 1.6 = **0.4 MW (400 kW)**.

**Worked Example 2 — Why High-Voltage Grid Transmission Matters**
*Problem:* A station transmits **100 kW** along cables of total resistance **10 Ω**. Compare power lost as heat (**I²R**) when transmitted at **1,000 V** versus **10,000 V**.
*Solution:*
1. At **1,000 V:** I = P/V = 100,000 ÷ 1,000 = **100 A** → Loss = I²R = 100² × 10 = **100,000 W (100% lost!)**.
2. At **10,000 V (10× higher!):** I = 100,000 ÷ 10,000 = **10 A** → Loss = 10² × 10 = **1,000 W (only 1% lost!)**.`,
    traps: [
      'Always convert flow rate from **litres/s to m³/s** by dividing by **1,000** (and **minutes to seconds** by multiplying by **60**)!',
      'HEP stations transmit at **HIGH voltage and LOW current** specifically to slash **I²R** cable heat losses (raising V by 10× cuts losses by **100×**!).',
      'Don’t forget to multiply by **efficiency η** (as a decimal) when asked for **useful electrical output**!',
    ],
  },

  'syl-ibass-physics-50': {
    title: 'Nuclear Energy & Solar Energy',
    outline: 'E = mc², fission/fusion, PV cells, solar heating',
    body: `**1. Einstein’s Mass–Energy Equivalence**
In ordinary chemical burning, mass changes are too tiny to detect. Inside atomic nuclei, however, binding forces are millions of times stronger. Whenever a nuclear reaction occurs, the products have slightly **less total mass** than the reactants. This vanished mass (**mass defect, Δm**) turns directly into pure energy according to **Einstein’s equation**:
**ΔE = Δm × c²**
where **c = 3.0 × 10⁸ m/s** is the speed of light in vacuum (**c² = 9.0 × 10¹⁶ m²/s²**!). Even a tiny mass defect releases astronomical energy!

**2. Nuclear Fission vs Nuclear Fusion**
• **Nuclear Fission (Used in Power Reactors):** A **heavy unstable nucleus** (such as **uranium-235** or **plutonium-239**) absorbs a **slow (thermal) neutron** and splits into two lighter daughter nuclei, **2–3 extra fast neutrons**, and vast heat energy. Those extra neutrons trigger more fissions — a **chain reaction**!
  – **Inside a controlled reactor:**
    * **Fuel rods:** Enriched **²³⁵U**.
    * **Moderator (graphite or heavy water D₂O):** **Slows down** fast neutrons so they can efficiently split more ²³⁵U nuclei!
    * **Control rods (boron or cadmium):** **Absorb excess neutrons** — push in to slow/stop the reaction, pull out to raise power!
    * **Coolant (water or CO₂):** Carries intense heat to a boiler to make steam that drives turbines.
    * **Concrete/lead biological shield:** Blocks lethal gamma rays and neutrons.
• **Nuclear Fusion (Powers the Sun & Stars):** Two **very light nuclei** (hydrogen isotopes: **deuterium ²H** and **tritium ³H**) fuse together at extreme temperatures (**> 10⁷ K**) to overcome electrostatic repulsion, forming **helium (⁴He)** + a neutron + even *more* energy per unit mass than fission, with minimal radioactive waste!

**3. Solar Energy Technologies**
Almost all renewable energy on Earth — sunlight, wind, rain/hydro, and biomass — originates from **thermonuclear fusion inside the Sun**. Two main devices harvest sunlight directly:
• **Photovoltaic (PV) Solar Panels:** Built from doped **silicon semiconductor** cells that convert sunlight **directly into Direct Current (D.C.) electricity** using the photovoltaic effect (no moving parts, silent, long-lasting). Home systems pair panels with a **charge controller**, **deep-cycle battery**, and an **inverter** (converts D.C. to 240 V A.C. for household appliances!).
• **Solar Thermal Collectors (Solar Water Heaters / Cookers):** Use **dull (matte) black copper pipes** (best absorber of infrared radiation!) covered by a glass pane (**greenhouse trapping**) to warm water directly, or parabolic shiny mirrors concentrating rays to the focal point **F**.

**Worked Example 1 — Mass–Energy Equivalence Calculation**
*Problem:* In a nuclear reaction, a mass defect of **0.002 kg** is completely converted into energy (**c = 3.0 × 10⁸ m/s**). Calculate (a) the energy released in joules and (b) how long a **1,000 MW (10⁹ W)** city power grid could run on that energy alone.
*Solution:*
1. **(a) ΔE = Δm c²** = 0.002 × (3.0 × 10⁸)² = 0.002 × (9.0 × 10¹⁶) = **1.8 × 10¹⁴ J**.
2. **(b) Time t = E / P** = (1.8 × 10¹⁴) ÷ (1.0 × 10⁹) = **1.8 × 10⁵ s = 50 hours** *(from just 2 grams of matter!)*.

**Worked Example 2 — Solar Panel Output Sizing**
*Problem:* Bright sunlight delivers **1,000 W/m²** vertically onto a roof solar panel array of total area **4.0 m²** and **20% conversion efficiency**. Calculate the electrical power output.
*Solution:*
1. Incident solar power = 1,000 × 4.0 = **4,000 W**.
2. Useful electrical power = 0.20 × 4,000 = **800 W**.`,
    traps: [
      'Do **NOT** mix up reactor parts: **Moderator** (graphite/heavy water) **SLOWS neutrons**; **Control rods** (boron/cadmium) **ABSORB neutrons**!',
      'The **Sun’s energy** comes from **nuclear FUSION** (hydrogen → helium), NOT fission and NOT combustion!',
      '**Solar PV panels** output **D.C. electricity** — an **inverter** is needed to change D.C. into household **A.C.**.',
      'In **E = mc²**, always square **c = 3 × 10⁸** to get **9 × 10¹⁶** and keep mass **m in kilograms**!',
    ],
  },
};
