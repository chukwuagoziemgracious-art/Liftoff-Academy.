import type { AuthoredLesson } from './types.ts';

export const CHEMISTRY_PART_3: Record<string, AuthoredLesson> = {
  'syl-ibass-chemistry-120': {
    title: 'Chemical Equilibrium & Le Chatelier’s Principle',
    outline: 'Dynamic equilibrium, Kc/Kp, Le Chatelier, Haber & Contact processes',
    body: `**1. Reversible Reactions & Dynamic Equilibrium**
A **reversible reaction** (symbol **⇌**) proceeds in both forward and backward directions (e.g., **N₂ + 3H₂ ⇌ 2NH₃**). When conducted in a **closed system**, it eventually reaches **dynamic equilibrium**, characterised by:
1. **Rate of forward reaction = Rate of reverse reaction** (both keep occurring continuously — not stopped!).
2. **Macroscopic properties** (concentrations, pressure, colour, temperature) remain **constant** — *NOT necessarily equal*!
3. Attainable from either side (reactants or products).

**2. Equilibrium Constant (Kc)**
For **aA + bB ⇌ cC + dD**:
**K_c = ([C]^c [D]^d) ÷ ([A]^a [B]^b)** *(omit pure solids and pure liquids — include gases and aqueous species only!)*.
• Large K_c (>> 1): equilibrium lies far to the **right** (mostly products).
• Small K_c (<< 1): equilibrium lies far to the **left** (mostly reactants).
• **ONLY temperature changes the numerical value of K_c!** (Concentration, pressure, and catalysts do NOT change K_c.)

**3. Le Chatelier’s Principle**
*If a system at equilibrium is subjected to a change in concentration, temperature, or pressure, the equilibrium shifts in the direction that **opposes/relieves** the applied change.*
• **Concentration:** Adding a reactant shifts equilibrium **right** (uses it up). Removing a product shifts equilibrium **right** (replaces it).
• **Pressure (gases ONLY):** Increasing pressure shifts equilibrium toward the side with **FEWER moles of gas**. If gas moles are equal on both sides (e.g., **H₂(g) + I₂(g) ⇌ 2HI(g)**), pressure has **NO effect**!
• **Temperature:** Increasing temperature favours the **ENDOTHERMIC (+ΔH)** direction (absorbs added heat). Decreasing temperature favours the **EXOTHERMIC (−ΔH)** direction.
• **Catalyst:** **NO effect** on equilibrium position or yield! It speeds up **both** forward and reverse reactions equally so equilibrium is reached **faster**.

**4. Industrial Applications: Compromise Conditions**
• **Haber Process (Ammonia):** **N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ/mol** (4 mol gas → 2 mol gas).
  – Ideal for max yield: low T + very high P.
  – **Industrial compromise:** **~450 °C** (reasonable rate), **~200 atm** (safe, affordable steel), **finely divided iron (Fe) catalyst** (with K₂O/Al₂O₃ promoter). Liquefying NH₃ removes it, shifting equilibrium right.
• **Contact Process (Sulphuric Acid):** **2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −197 kJ/mol** (3 mol gas → 2 mol gas).
  – **Industrial compromise:** **~450 °C**, **1–2 atm** (already >98% conversion!), **V₂O₅ (vanadium(V) oxide) catalyst**. SO₃ is absorbed into **conc. H₂SO₄** (forming **oleum, H₂S₂O₇**), then diluted — *never* dissolved directly in water (violent acidic mist!).

**Worked Example 1 — Predicting Shifts**
*Problem:* For **2NO₂(g, brown) ⇌ N₂O₄(g, colourless), ΔH = −57 kJ/mol**, what happens when (a) pressure rises, (b) temperature rises?
*Solution:*
1. **(a) Pressure rises:** 2 mol gas → 1 mol gas; shifts **right** (fewer moles) → **colour fades paler**.
2. **(b) Temperature rises:** shifts in **endothermic (reverse/left)** direction → **turns darker brown**.

**Worked Example 2 — Writing Kc**
*Problem:* Write the K_c expression for **CaCO₃(s) ⇌ CaO(s) + CO₂(g)**.
*Solution:*
1. Omit pure solids (CaCO₃, CaO). Therefore **K_c = [CO₂]**.`,
    traps: [
      'At equilibrium, forward and reverse **rates are equal**, NOT reactant and product **concentrations**!',
      'A **catalyst** gives **faster** equilibrium, **NOT** a higher percentage yield.',
      '**Only temperature** changes the value of **K_c**; pressure and concentration only shift position to restore K_c.',
    ],
  },

  'syl-ibass-chemistry-121': {
    title: 'Non-Metals: Hydrogen, Oxygen, Carbon, Sulphur & Halogens',
    outline: 'Lab prep, properties, allotropes, bleaching, gas tests',
    body: `**1. Hydrogen (H₂)**
• **Lab prep:** **Zn + 2HCl → ZnCl₂ + H₂** (avoid HNO₃ — strong oxidising agent giving NO₂!). Dried with anhydrous CaCl₂ (or conc. H₂SO₄); collected **over water** or by **upward delivery** (least dense gas!).
• **Test:** Burning splint gives a **squeaky "pop" sound**.
• **Uses:** Haber process (NH₃), **hydrogenation** of vegetable oil to margarine (Ni catalyst), rocket fuel.

**2. Oxygen (O₂) & Ozone (O₃)**
• **Lab prep:** Thermal decomposition of **KClO₃** with **MnO₂ catalyst** (2KClO₃ → 2KCl + 3O₂), OR catalytic decomposition of **H₂O₂** (2H₂O₂ → 2H₂O + O₂, no heating needed!). Collected over water.
• **Test:** **Rekindles (relights) a glowing splint**.
• **Ozone (O₃):** Pale blue triatomic **allotrope** of oxygen; formed in the stratosphere by UV light on O₂; absorbs lethal UV rays.

**3. Carbon (C) & Its Oxides**
• **Crystalline Allotropes:**
  – **Diamond:** Tetrahedral giant covalent (each C bonded to **4** others); **hardest natural substance**, **non-conductor**, high refractive index (jewellery, glass cutters, drill bits).
  – **Graphite:** Hexagonal layers (each C bonded to **3** others, **1 delocalised e⁻**); **soft/slippery** (weak Van der Waals between layers → dry lubricant, pencils), **good electrical conductor** (electrodes!).
• **Amorphous Carbon:** Charcoal (adsorption in gas masks/sugar decolourisation), coke (blast furnace reducing agent), soot/carbon black (tyres, ink).
• **CO₂ (acidic oxide):** Lab prep: **marble chips + dilute HCl** (avoid H₂SO₄ with CaCO₃ — forms insoluble **CaSO₄ coat** stopping reaction!). Collected by **downward delivery** (denser than air). **Test:** turns **limewater (Ca(OH)₂) milky** (forms CaCO₃↓), turning clear again in excess (soluble Ca(HCO₃)₂). Used in **fire extinguishers**, fizzy drinks, **dry ice** (cooling).
• **CO (neutral, toxic oxide):** Reducing agent in blast furnace; burns with a **pale blue flame** to CO₂.

**4. Sulphur (S) & Its Compounds**
• Extracted by **Frasch process** (superheated water + compressed air melts underground sulphur).
• **Allotropes:** **Rhombic (α)** — stable **below 96 °C** (octahedral); **Monoclinic (β)** — stable **above 96 °C** (needle-shaped). **96 °C = transition temperature!**
• **SO₂:** Acidic, reducing gas; **bleaches by REDUCTION** (temporary — fades back on exposure to air/O₂, safe for **silk/wool/straw**!). Turns **acidified K₂Cr₂O₇ orange → green**.
• **H₂S:** Rotten-egg smell; poisonous reducing agent; precipitates black CuS/PbS (**test: blackens wet lead(II) ethanoate paper**).
• **Conc. H₂SO₄:** Oily liquid; strong dibasic acid, **hygroscopic dehydrating agent** (turns sugar black charcoal; blue CuSO₄·5H₂O → white CuSO₄), **oxidising agent** when hot.

**5. Halogens (Group 17: F, Cl, Br, I)**
Exist as diatomic molecules; state/colour trends down the group: **F₂** (pale yellow gas) → **Cl₂** (greenish-yellow gas) → **Br₂** (reddish-brown liquid) → **I₂** (shiny purple-black solid that sublimes). **Reactivity & oxidising power DECREASE down the group** (a stronger halogen **displaces** a weaker halide: Cl₂ + 2KBr → 2KCl + Br₂!).
• **Chlorine (Cl₂) lab prep:** MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂ (or KMnO₄ + conc. HCl). **Bleaches by OXIDATION** (via **HOCl**, **permanent** bleaching, destroys silk/wool!). **Test:** turns damp blue litmus **red, then bleaches it white**; turns starch-iodide paper **blue-black**.

**Worked Example 1 — Comparing Bleaching Agents**
*Problem:* Compare the bleaching actions of **Cl₂** and **SO₂** in moist air.
*Solution:*
1. **Cl₂** reacts with water to form **HOCl**, bleaching by **oxidation** (permanent; weakens delicate silk/wool).
2. **SO₂** forms **H₂SO₃**, bleaching by **reduction** (temporary; colour returns when re-oxidised by air!).

**Worked Example 2 — Why Not H₂SO₄ + Marble for CO₂?**
*Problem:* Why is dilute HCl preferred over dilute H₂SO₄ when preparing CO₂ from marble chips (CaCO₃)?
*Solution:*
1. H₂SO₄ forms **insoluble calcium sulphate (CaSO₄)** which coats the chips and immediately stops the reaction.`,
    traps: [
      '**Cl₂ bleaches permanently by OXIDATION**; **SO₂ bleaches temporarily by REDUCTION**.',
      'Rhombic ⇌ Monoclinic sulphur transition temperature is **96 °C**.',
      'Do **NOT** test CO₂ with a flame alone — confirm it specifically by turning **limewater milky**!',
    ],
  },

  'syl-ibass-chemistry-122': {
    title: 'Hydrogen Chloride (HCl) & Hydrochloric Acid',
    outline: 'Lab prep, fountain experiment, dry gas vs acid properties',
    body: `**1. Laboratory Preparation of Dry HCl Gas**
Reaction: **NaCl(s) + H₂SO₄(conc.) → NaHSO₄(s) + HCl(g)** (gentle warming; uses **rock salt**, NaCl, and **concentrated H₂SO₄**).
• **Drying agent:** **Conc. H₂SO₄** ONLY! *(Do NOT use CaO — basic, reacts with acidic HCl!)*
• **Collection:** By **downward delivery (upward displacement of air)** because HCl is denser than air (**Mᵣ = 36.5** vs air ~29). Cannot be collected over water because it is **extremely soluble**.

**2. Physical Properties & The Fountain Experiment**
Colourless gas with a **sharp choking smell**, **fumes in moist air** (dissolves in water droplets forming tiny acid droplets).
• **Fountain Experiment:** Proves HCl is **extremely soluble in water** and **acidic** (water containing blue litmus rushes violently up the jet tube into the inverted dry flask of HCl and turns **red**!). *(Same fountain experiment works for **NH₃**, except red litmus turns **blue**!)*

**3. Dry HCl Gas vs Aqueous Hydrochloric Acid**
A classic JAMB distinction!
• **Dry HCl gas dissolved in dry organic solvent (toluene/methylbenzene):** Remains **covalent HCl molecules** — **NO H⁺ ions!** Does **NOT** turn dry litmus red, does **NOT** conduct electricity, and does **NOT** react with Mg or CaCO₃!
• **HCl dissolved in water:** **Ionises completely** (**HCl + H₂O → H₃O⁺ + Cl⁻**), forming **hydrochloric acid** — turns blue litmus **red**, **conducts electricity**, reacts with active metals (**H₂**), carbonates (**CO₂**), and bases (**salt + H₂O**).

**4. Chemical Tests for HCl / Chloride Ion (Cl⁻)**
1. **With ammonia gas (NH₃):** Brings glass rod dipped in conc. NH₃ near HCl → produces **dense white fumes of solid ammonium chloride (NH₄Cl)**!
2. **With AgNO₃(aq) + dilute HNO₃:** Gives a **curdy white precipitate of AgCl**, which is **insoluble in dilute HNO₃** but **soluble in excess aqueous NH₃** (forms [Ag(NH₃)₂]⁺) and darkens in sunlight!

**5. Uses of Hydrochloric Acid**
Pickling steel (removing rust Fe₂O₃ before galvanising), manufacturing PVC/dyes/gelatine, adjusting swimming-pool pH, and natural **stomach acid** (activates pepsin & kills ingested microbes).

**Worked Example 1 — Explaining Toluene Solution**
*Problem:* A solution of HCl gas in dry methylbenzene fails to light a bulb or react with zinc. Explain.
*Solution:*
1. Methylbenzene is **non-polar** — HCl stays as **covalent molecules** without ionising into **H⁺ and Cl⁻**, so there are no free ions to conduct current or react with zinc.

**Worked Example 2 — Preparing Acid Safely**
*Problem:* Why is an **inverted funnel** dipping just beneath water used when dissolving HCl gas in water?
*Solution:*
1. Because HCl dissolves so fast, a straight tube causes **suck-back** of water into the hot flask (cracking it). An inverted funnel gives a **large surface area** and prevents suck-back.`,
    traps: [
      'Dry HCl + **dry** methylbenzene = **NO acid properties** (no H⁺ ions)!',
      'Always acidify with **dilute HNO₃** (NOT HCl!) before adding **AgNO₃** to test for **Cl⁻** — white AgCl dissolves in **excess NH₃(aq)**.',
      'Use an **inverted funnel** to prevent **suck-back** when dissolving HCl or NH₃ in water.',
    ],
  },

  'syl-ibass-chemistry-123': {
    title: 'Nitrogen, Ammonia & The Nitrogen Cycle',
    outline: 'N₂ inertness, NH₃ prep, Haber & Ostwald processes, NO₂',
    body: `**1. Nitrogen (N₂)**
Makes up **78%** of dry air. Very **unreactive** at room temperature because the two N atoms are held by an **extremely strong triple covalent bond (N≡N, bond energy 945 kJ/mol)**.
• **Lab prep:** Gently warming **NH₄Cl + NaNO₂** (or directly heating **NH₄NO₂** — dangerous, decomposes too vigorously!). Also from air by removing CO₂ (NaOH) and O₂ (heated Cu).
• **Industrial prep:** Fractional distillation of **liquid air** (−196 °C).
• **Uses:** Making **NH₃ (Haber)**, inert atmosphere for food packaging/oil tankers, **liquid N₂** for cryogenic freezing of semen/blood/tissue.

**2. Ammonia (NH₃)**
• **Lab prep:** Gently heat **slaked lime, Ca(OH)₂** + **ammonium chloride (NH₄Cl)**:
  **2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑**
  – **Drying agent:** **Quicklime (CaO)** ONLY! *(Never conc. H₂SO₄ or fused CaCl₂ — both react chemically with basic NH₃!)*
  – **Collection:** **Upward delivery** (lighter than air, Mᵣ = 17 vs ~29). Cannot collect over water (extremely soluble).
• **Properties:** Colourless, **pungent choking smell**, **only common alkaline gas** (turns **damp red litmus blue**), gives **dense white fumes with HCl (NH₄Cl)**, reduces hot black **CuO → reddish-brown Cu** (+ N₂ + H₂O). Shows **fountain experiment** (turns red litmus **blue**!).
• **Haber Process:** **N₂ + 3H₂ ⇌ 2NH₃** (450 °C, 200 atm, Fe catalyst).
• **Ammonium Salts Test:** Warm ANY ammonium salt with **NaOH(aq)** → releases **NH₃ gas** (turns damp red litmus blue!).

**3. Oxides of Nitrogen & Trioxonitrate(V) Acid (HNO₃)**
• **N₂O (laughing gas):** Sweet smell, anaesthetic, relights glowing splint.
• **NO:** Colourless, turns **reddish-brown NO₂** immediately on contact with air!
• **NO₂:** **Reddish-brown pungent acidic gas**, major air pollutant / acid rain contributor.
• **Ostwald Process (HNO₃ manufacture):** Catalytic oxidation of **NH₃** over **platinum-rhodium gauze (~850 °C)** → **NO** → oxidised to **NO₂** → absorbed in water + air → **HNO₃**.
• **Brown-Ring Test (for NO₃⁻ ion):** Add freshly prepared **FeSO₄(aq)** to test solution, then carefully pour **conc. H₂SO₄ down the side** of the tilted tube → a **brown ring** forms at the junction of the two layers!
• **Nitrogen Cycle:** **Fixation** (*Rhizobium* bacteria in legume root nodules + lightning + Haber) → **Nitrification** (*Nitrosomonas*: NH₄⁺ → NO₂⁻; *Nitrobacter*: NO₂⁻ → NO₃⁻) → **Assimilation** (plants build proteins) → **Ammonification** (decomposers) → **Denitrification** (*Pseudomonas* converts NO₃⁻ back to N₂).

**Worked Example 1 — Drying Ammonia**
*Problem:* Explain why calcium oxide (CaO) is used to dry NH₃ instead of conc. H₂SO₄.
*Solution:*
1. NH₃ is a **base** and conc. H₂SO₄ is a strong **acid** — they react to form **(NH₄)₂SO₄**, destroying the gas! **CaO** is also basic, so it absorbs water without reacting with NH₃.

**Worked Example 2 — Action of Heat on Nitrates**
*Problem:* Compare products of heating (a) **NaNO₃**, (b) **Pb(NO₃)₂**, and (c) **AgNO₃**.
*Solution:*
1. **(a) K/Na nitrates:** → nitrite + O₂ (2NaNO₃ → 2NaNO₂ + **O₂**).
2. **(b) Ca–Cu nitrates:** → oxide + **NO₂ (brown)** + O₂ (2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂).
3. **(c) Hg/Ag nitrates:** → **pure metal** + NO₂ + O₂ (2AgNO₃ → 2Ag + 2NO₂ + O₂).`,
    traps: [
      'Dry **NH₃** with **CaO (quicklime)** ONLY — never conc. H₂SO₄ or fused CaCl₂!',
      'Dry **HCl** with **conc. H₂SO₄** — never CaO!',
      'The **Brown-Ring Test** detects **NO₃⁻**, using **fresh FeSO₄ + conc. H₂SO₄** poured carefully down the tube wall.',
    ],
  },

  'syl-ibass-chemistry-124': {
    title: 'Metals, Extraction & Reactivity Series',
    outline: 'Reactivity series, extraction methods, Fe/Al/Na/Cu, alloys',
    body: `**1. Physical & Chemical Properties of Metals**
Metals lose valence electrons to form **cations (+)** (**electropositive**). They are **lustrous, malleable, ductile, sonorous**, and good conductors of heat and electricity (mobile delocalised electrons). Their oxides are generally **basic** (except amphoteric **ZnO, Al₂O₃, PbO**).

**2. The Reactivity Series & Extraction Method**
Mnemonic: **K, Na, Ca, Mg, Al, (C), Zn, Fe, Sn, Pb, (H), Cu, Hg, Ag, Au**
• **Very reactive metals (K, Na, Ca, Mg, Al):** Strong stable ores → extracted ONLY by **electrolysis of molten ore** (carbon cannot reduce them!).
• **Moderately reactive metals (Zn, Fe, Sn, Pb):** Extracted by **thermal reduction with carbon / CO** in a blast furnace.
• **Least reactive metals (Cu, Hg, Ag, Au):** Roasting sulphide ores in air (Cu, Hg) or found **native / uncombined** (Ag, Au).

**3. Major Industrial Extractions**
• **Sodium (Downs Cell):** Electrolysis of **molten NaCl** (+ **CaCl₂** to lower m.p. from 801 °C to ~600 °C). Steel gauze diaphragm separates **Na** (cathode) from **Cl₂** (anode).
• **Aluminium (Hall–Héroult Process):** Ore = **bauxite (Al₂O₃·2H₂O)** (purified using hot NaOH). Dissolved in **molten cryolite (Na₃AlF₆)** to lower m.p. (~950 °C) and improve conductivity. **Al** collects at carbon **cathode**; **O₂** forms at **carbon anodes** (burning them to CO₂, so anodes are replaced regularly!). Light, strong, **corrosion-resistant** (self-sealing **Al₂O₃** oxide coat!).
• **Iron (Blast Furnace):** Raw materials = **haematite (Fe₂O₃)**, **coke (C)**, **limestone (CaCO₃)**, and **hot air**.
  – Coke burns: C + O₂ → CO₂; CO₂ + C → **2CO** (main reducing agent!).
  – Reduction: **Fe₂O₃ + 3CO → 2Fe + 3CO₂** (molten **pig/cast iron** tapped at bottom).
  – Impurity removal: CaCO₃ → CaO + CO₂; **CaO + SiO₂ (sand) → CaSiO₃ (molten slag)** — floats on iron, protecting it from re-oxidation!
• **Tin (Sn):** Ore = **cassiterite (SnO₂)** (Jos Plateau, Nigeria), reduced by coke.

**4. Corrosion (Rusting) & Alloys**
Rusting of iron requires **BOTH water AND oxygen** (forming hydrated iron(III) oxide, **Fe₂O₃·xH₂O**). Prevented by painting, oiling, **galvanising (coating with Zn — sacrificial protection)**, tin-plating, or alloying.
• **Important Alloys & Composition:**
  – **Brass:** Cu + **Zn** (musical instruments, locks).
  – **Bronze:** Cu + **Sn** (statues, coins, bells).
  – **Steel:** Fe + **C** (stainless steel adds **Cr + Ni**!).
  – **Duralumin:** Al + Cu + Mg + Mn (aircraft bodies).
  – **Solder:** Pb + **Sn** (low m.p., joining electrical wires).

**Worked Example 1 — Role of Limestone in Blast Furnace**
*Problem:* Write two equations explaining how limestone removes silica (**SiO₂**) in the blast furnace.
*Solution:*
1. Thermal decomposition: **CaCO₃(s) → CaO(s) + CO₂(g)**.
2. Acid-base neutralisation: **CaO(s, basic) + SiO₂(s, acidic) → CaSiO₃(l, slag)**.

**Worked Example 2 — Sacrificial Protection**
*Problem:* Why does a scratched **galvanised** iron roof stay rust-free longer than a scratched **tin-plated** iron can?
*Solution:*
1. **Zinc is MORE reactive** than iron, so Zn corrodes preferentially (**sacrifices itself**) to protect exposed iron.
2. **Tin is LESS reactive** than iron — once scratched, **iron rusts even faster**!`,
    traps: [
      '**Cryolite (Na₃AlF₆)** lowers melting point in **Al** extraction; **CaCl₂** lowers melting point in **Na** extraction (Downs cell).',
      'In the blast furnace, the **main reducing agent** is **CO** (carbon(II) oxide), formed from coke + CO₂.',
      '**Brass = Cu + Zn**; **Bronze = Cu + Sn** — do not swap them!',
    ],
  },

  'syl-ibass-chemistry-125': {
    title: 'Organic Chemistry: Hydrocarbons & Functional Groups',
    outline: 'Homologous series, isomerism, alkanes/alkenes/alkynes, alcohols, esters',
    body: `**1. Carbon’s Uniqueness & Key Definitions**
Carbon forms millions of organic compounds due to **catenation** (ability to form long chains/rings with itself) and **tetravalency** (4 covalent bonds).
• **Homologous Series:** Family sharing the same **functional group**, **general formula**, similar chemical properties, successive members differing by **−CH₂− (mass 14)**, and gradually increasing boiling points.
• **Isomerism:** Compounds with the **same molecular formula** but **different structural formulae** (e.g., butane and 2-methylpropane, both C₄H₁₀; ethanol CH₃CH₂OH and methoxymethane CH₃OCH₃, both C₂H₆O!).

**2. Hydrocarbons (Compounds of C and H Only)**
• **Alkanes (CₙH₂ₙ₊₂):** **Saturated** (single C–C bonds only). Undergo **substitution** with Cl₂/Br₂ in **UV light** and **combustion**. (CH₄ methane, C₂H₆ ethane, C₃H₈ propane, C₄H₁₀ butane.) Do **NOT** decolourise bromine water rapidly in the dark!
• **Alkenes (CₙH₂ₙ):** **Unsaturated** (one **C=C double bond**). Undergo **addition reactions** (+ H₂ hydrogenation → alkane; + Br₂ → **decolourises reddish-brown bromine water immediately!**; + H₂O hydration → alcohol; **polymerisation** → polythene/PVC). Turn purple KMnO₄ colourless!
• **Alkynes (CₙH₂ₙ₋₂):** **Unsaturated** (one **C≡C triple bond**; e.g., **ethyne, C₂H₂** — oxy-acetylene welding flame!). Test for **terminal alkynes (e.g., ethyne)**: react with ammoniacal **AgNO₃ → white precipitate** or ammoniacal **CuCl → reddish-brown precipitate**.
• **Aromatic (Benzene, C₆H₆):** Flat hexagonal ring with **delocalised π electrons**; despite appearing unsaturated, prefers **substitution** (to keep ring stability!) rather than addition.

**3. Crude Oil Refining & Cracking**
Fractional distillation separates petroleum by boiling point (top → bottom): **Refinery gases → Petrol (gasoline) → Naphtha → Kerosene (paraffin) → Diesel → Lubricating oil → Bitumen**.
• **Cracking** breaks **long-chain heavy alkanes** into **smaller useful alkanes (petrol) + alkenes** (using high heat/catalyst).
• **Octane Number:** Measures petrol’s resistance to **engine knocking** (*isooctane = 100, heptane = 0*). Improved by **reforming** (straight → branched chains) and **catalytic cracking**.

**4. Major Oxygen-Containing Functional Groups**
• **Alkanols / Alcohols (R–OH, CₙH₂ₙ₊₁OH):** Ethanol prepared by **fermentation** of glucose (**yeast zymase**, 25–35 °C, **anaerobic**): C₆H₁₂O₆ → **2C₂H₅OH + 2CO₂**; OR **hydration of ethene**. **Primary alcohol** oxidises → **alkanal (aldehyde)** → **alkanoic acid**; **secondary** → **alkanone (ketone)**; **tertiary** resists oxidation!
• **Alkanoic (Carboxylic) Acids (R–COOH):** Weak acids (e.g., ethanoic acid CH₃COOH, vinegar); react with NaHCO₃/Na₂CO₃ evolving **CO₂** (effervescence!).
• **Esters (R–COO–R’):** **Sweet fruity smells** (perfumes, flavourings). Formed by **esterification** (acid + alcohol ⇌ ester + water, **conc. H₂SO₄ catalyst**, reversible!). Hydrolysis of **fats/oils** with **hot NaOH** = **saponification** (produces **soap + glycerol**!).
• **Polymerisation:** **Addition** (alkenes join with NO byproduct, e.g., polythene, PVC, polystyrene) vs **Condensation** (monomers join eliminating **H₂O/HCl**, e.g., **nylon, terylene/polyester, starch, proteins**).

**Worked Example 1 — Naming & Identifying Functional Group**
*Problem:* Distinguish **ethanol** from **ethanoic acid** using a single chemical reagent.
*Solution:*
1. Add **solid/aqueous Na₂CO₃ (or NaHCO₃)**.
2. **Ethanoic acid** gives **brisk effervescence of CO₂** (turns limewater milky).
3. **Ethanol** gives **no effervescence**.

**Worked Example 2 — Ester Naming**
*Problem:* Name the ester formed from **propanoic acid** and **ethanol**.
*Solution:*
1. Alkyl part from **alcohol** first (**ethyl**), acid stem ending **-oate** second (**propanoate**) → **ethyl propanoate**.`,
    traps: [
      'Alkanes undergo **SUBSTITUTION** (need UV light); alkenes/alkynes undergo **ADDITION** (decolourise Br₂ water instantly).',
      'In **ester names**, the **alcohol** supplies the first word (*-yl*) and the **acid** supplies the second (*-oate*)!',
      '**Saponification** = alkaline hydrolysis of **fats/oils → soap + glycerol** (distinct from reversible esterification!).',
    ],
  },

  'syl-ibass-chemistry-126': {
    title: 'Chemistry & Industry (Petrochemicals, Biotechnology & Heavy Chemicals)',
    outline: 'Raw materials, industrial sectors, biotechnology, recycling',
    body: `**1. Role of the Chemical Industry & Raw Materials**
The chemical industry converts cheap, abundant **natural raw materials** — crude oil, natural gas, air (N₂, O₂, Ar), water, limestone (CaCO₃), common salt (NaCl), sand (SiO₂), sulphur, plant biomass, and metal ores — into valuable consumer and industrial products. Products fall into two major categories:
• **Heavy Chemicals:** Manufactured in **hundreds of thousands to millions of tonnes annually**, usually at moderate commercial purity and low unit cost, serving as feedstocks for other industries. Examples: **H₂SO₄** (world’s most widely used chemical!), **NH₃, NaOH, Cl₂, HNO₃, Na₂CO₃ (soda ash), CaO, cement, and fertilisers**.
• **Fine Chemicals:** Manufactured in **smaller batches** at **extremely high purity** (strict quality control) and higher cost per kilogram. Examples: **pharmaceutical drugs, analytical reagents, food flavours, dyes, perfumes, cosmetics, and photographic chemicals**.

**2. Key Chemical Industries in Nigeria & West Africa**
• **Petrochemical & Refining Industry (Port Harcourt, Warri, Kaduna, Eleme, Dangote Lekki):** Separates crude oil and processes natural gas (methane/ethane/propane) into **fuels, polyethylene, polypropylene, PVC, synthetic fibres, detergents, solvents, carbon black, and nitrogenous fertilisers (urea & ammonia — Indorama Eleme, Notore Onne, Dangote Fertiliser)**.
• **Cement Industry (Ewekoro, Ibese, Obajana, Ashaka, Calabar):** Heats crushed **limestone (CaCO₃) + clay (aluminosilicates)** inside a rotary kiln at **~1,450 °C** to produce hard grey **clinker** (calcium silicates/aluminates). Clinker is finely ground with **2–5% gypsum (CaSO₄·2H₂O)** specifically to **retard (slow down) setting time**, allowing builders time to mix and lay concrete before it hardens!
• **Glass & Ceramics Industry:** Fuses pure **silica sand (SiO₂)** + **soda ash (Na₂CO₃ — lowers melting point!)** + **limestone (CaCO₃ — makes glass insoluble in water!)**. Adding **boron(III) oxide (B₂O₃)** produces heat-shock-resistant **borosilicate glass (Pyrex)** for lab flasks!
• **Soap & Detergent Industry:** **Soaps** (sodium/potassium salts of long-chain fatty acids made by **saponification** of palm/coconut oil with NaOH/KOH) are **biodegradable** *but* **form insoluble grey scum** with Ca²⁺/Mg²⁺ in hard water. **Synthetic detergents** (alkylbenzene sulphonates derived from petrochemicals) form **soluble calcium/magnesium salts**, so they **lather freely in hard water** without scum!
• **Solvay Process (Na₂CO₃ / Soda Ash):** Uses **brine (NaCl)**, **ammonia (NH₃ — recycled!)**, and **limestone (CaCO₃)** to manufacture washing soda for glass, soap, and paper industries.
• **Chlor-Alkali Industry:** Electrolysis of **concentrated brine (NaCl)** yields three high-value heavy chemicals simultaneously: **Cl₂** (bleach, PVC, water treatment), **NaOH** (soap, alumina refining, paper), and **H₂** (margarine, Haber process).
• **Biotechnology in Industry:** Applies microbes and enzymes for **fermentation** (brewing, baking, yoghurt, industrial ethanol), **biogas (CH₄)** generation from livestock dung/organic waste, **biodegradable bioplastics**, **antibiotic & recombinant insulin synthesis**, and biological **wastewater treatment**.

**3. Factors Governing Siting of a Chemical Industry & Pollution Control**
Engineers weigh six factors before building a plant: **(1)** close proximity to **raw materials** (reduces haulage cost), **(2)** abundant **water supply** (solvent, steam, cooling), **(3)** reliable **energy/power** (natural gas, hydro, electricity), **(4)** good **transport links** (ports, pipelines, rail, highways), **(5)** **market & skilled workforce**, and **(6)** **environmental safety** — siting plants downwind of homes with **effluent treatment, catalytic scrubbers, and recycling** to prevent acid rain, river eutrophication, and heavy-metal poisoning!

**Worked Example 1 — Soap vs Synthetic Detergent in Hard Water**
*Problem:* A student washes a shirt in borehole hard water containing Ca²⁺ and Mg²⁺ ions using bar soap and then liquid detergent. Explain the difference observed.
*Solution:*
1. **Bar soap** reacts with **Ca²⁺ and Mg²⁺** to precipitate insoluble grey **scum**, wasting soap and dulling white fabric.
2. **Synthetic detergent** forms **soluble** Ca²⁺/Mg²⁺ sulphonates, producing rich lather and cleaning efficiently without scum.

**Worked Example 2 — Heavy vs Fine Chemicals**
*Problem:* Classify **sulphuric acid** and **paracetamol** as heavy or fine chemicals and give two distinguishing features of each.
*Solution:*
1. **Sulphuric acid:** **Heavy chemical** — produced in vast tonnage (~millions of tonnes) at moderate purity for fertilisers, car batteries, and refining.
2. **Paracetamol:** **Fine chemical** — produced in smaller quantities at **extremely high pharmaceutical purity** under strict safety standards.`,
    traps: [
      '**Gypsum (CaSO₄·2H₂O)** is added to cement clinker specifically to **retard (slow down) the setting time**, NOT to strengthen it directly.',
      '**Heavy chemicals** = large tonnage (H₂SO₄, NH₃, NaOH, cement); **fine chemicals** = high purity, small volume (drugs, perfumes, laboratory reagents).',
      'Soaps **form scum** in hard water (biodegradable); detergents **do not form scum** (older branched detergents resisted biodegradation).',
    ],
  },
};
