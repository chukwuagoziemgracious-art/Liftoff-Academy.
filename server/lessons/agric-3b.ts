import type { AuthoredLesson } from './types.ts';

export const AGRIC_PART_3B: Record<string, AuthoredLesson> = {
  'syl-ibass-agric-266': {
    title: 'Simple Farm Tools & Machinery',
    outline: 'Hand tools, tractor implements, plough/harrow/ridger/sprayers',
    body: `**1. Common Simple Hand Tools & Exact Uses**
Knowing each tool’s exact use and **care rule** is a classic JAMB question:
• **Cutlass (Matchet):** Clearing bush, slashing grass, weeding, harvesting cocoa/maize stalks.
• **Hoe (Indian/West African):** Tilling soil, **making ridges/heaps/mounds**, weeding, earthing up.
• **Spade & Shovel:** **Spade** (flat rectangular blade) = **digging neat pits/trenches & turning soil**; **Shovel** (curved scooped blade) = **loading/lifting loose sand, manure, grain**.
• **Hand Trowel:** **Transplanting delicate seedlings**, potting, applying small compost doses.
• **Garden Fork / Hand Fork:** Loosening compact soil **without slicing roots**; turning compost/manure.
• **Rake:** Levelling seedbeds, gathering dry grass/stones, breaking tiny clods.
• **Mattock / Pickaxe:** Digging **hard rocky soil**, **uprooting tree stumps** (wide adze + pointed pick!).
• **Secateurs / Pruning Shears:** Clean-cutting small branches, budding, harvesting citrus/grapes.
• **Watering Can (with rose):** Gentle irrigation of **tender nursery seedlings** (prevents soil splashing!).
• **Sickle:** Curved serrated blade for **harvesting rice, wheat, guinea corn, and forage grass**.
• **Knapsack Sprayer:** Hand-pumped tank applying **herbicides, insecticides, fungicides** evenly through nozzle.
• *Routine Tool Care:* Clean mud off **immediately**, dry thoroughly, **oil/grease metal blades** against **rust**, sharpen cutting edges, tighten handles, store upright in a **dry locked shed**.

**2. Tractor-Mounted Farm Machinery & Implements**
Connected to a tractor via **three-point linkage** (implements) or **PTO (Power Take-Off) shaft** (rotating machines!):
• **Primary Tillage Implements:**
  – **Disc Plough:** Rotating concave steel discs; **best for stumpy, rocky, sticky tropical soils**!
  – **Mouldboard Plough:** Curved fixed steel share; inverts soil cleanly on **clean, stone-free, stump-free soils**.
• **Secondary Tillage Implements:** **Disc Harrow / Spring-Tooth Harrow** (crushes clods, smooths seedbed, incorporates fertiliser!).
• **Ridger:** Builds uniform parallel ridges for **yam, cassava, maize, groundnut**.
• **Planter / Seed Drill:** Places seeds accurately at **uniform depth & spacing** (some drop fertiliser simultaneously!).
• **Boom Sprayer:** Wide multi-nozzle sprayer for fast chemical application over large commercial blocks.
• **Combine Harvester:** Performs **four operations in one pass** — **cutting (reaping), threshing, winnowing/cleaning, and bagging/collecting** grain (rice, wheat, maize)!
• **Incubator / Milking Machine / Feed Grinder / Hammer Mill:** Specialised livestock machinery.
• *Machinery Care:* Check **engine oil, radiator water, tyre pressure, hydraulic fluid, air filter** daily; grease moving joints; never run implements with loose bolts!

**Worked Example 1 — Spade vs Shovel**
*Problem:* A farmer needs to **(a)** dig a straight-sided 60 cm cocoa planting pit and **(b)** load dry poultry manure into wheelbarrows. Which tool suits each job?
*Solution:*
1. **(a) Digging straight pit:** **Spade** (flat rigid edge cuts clean vertical sides!).
2. **(b) Loading loose manure:** **Shovel** (broad curved scoop carries larger loads efficiently!).

**Worked Example 2 — Why Use a Combine Harvester?**
*Problem:* List the exact four operations combined in one machine pass by a grain **combine harvester**.
*Solution:*
1. **Reaping (cutting)** → **Threshing** (separating grain from heads) → **Winnowing** (blowing off chaff) → **Bagging / tank collection**!`,
    traps: [
      '**Watering can rose** breaks water into fine drops so **tiny nursery seeds are NOT washed away**!',
      '**PTO (Power Take-Off)** shaft drives **rotating** implements (slasher, rotavator, sprayer pump) directly from tractor engine!',
      'Always **wash, dry, and rub light oil** onto iron tools after use to **prevent rusting**!',
    ],
  },

  'syl-ibass-agric-267': {
    title: 'Mechanization & Sources of Farm Power',
    outline: 'Human, animal, mechanical, electrical, solar, pros & cons',
    body: `**1. Five Main Sources of Farm Power**
• **Human Power:** Manual labour using simple tools (hoes, cutlasses). *Pros:* **Intelligent judgment & precision** (selective fruit picking, delicate weeding!), available everywhere, low upfront cost. *Cons:* **Very low power output (~0.07 kW / ~0.1 hp)**, **tires quickly**, slow, expensive at large scale!
• **Animal Power (Draught Power — Bulls, Oxen, Donkeys, Camels):** Widely used across **northern Nigeria** (Kano, Bauchi, Sokoto, Katsina) for ploughing, ridging, and carting! *Pros:* Stronger than humans (~0.5–0.7 hp), **runs on local grass/fodder**, produces **free manure**, cheaper than tractors! *Cons:* **Slow**, suffers **heat/diseases (tsetse fly!)**, needs resting/feeding even off-season, **cannot operate heavy harvesters**!
• **Mechanical Power (Tractors, Diesel Engines, Power Tillers):** Uses **fossil fuels** (diesel/petrol). *Pros:* **Highest mobile output**, **fast & tireless** (ploughs dozens of hectares/day!), beats tight planting windows! *Cons:* **Very high purchase & maintenance cost**, **fuel price spikes**, needs **skilled mechanics & spare parts**, causes **soil compaction** and **exhaust emissions**!
• **Electrical Power (Grid / Generators):** Drives **stationary** farm machines — **irrigation pumps, grain mills, cold rooms, incubators, brooder heaters, milking machines, water heaters**! *Pros:* Clean, quiet, instant switch-on, versatile. *Cons:* **Erratic national grid**, **electrocution risk**, requires cables (cannot roam far!).
• **Solar & Wind / Renewable Power:** **Solar panels** power **borehole water pumps, electric fences, poultry lighting, crop dryers, cold-chain coolers**! **Windmills** pump water & grind grain; **Biogas** turns cow/pig dung into **methane fuel**! *Pros:* **Free abundant energy**, eco-friendly, low running cost! *Cons:* **High initial installation cost**, weather-dependent (night/harmattan cloud/calm wind!), needs **batteries** for storage!

**2. Agricultural Mechanisation: Advantages & Limitations**
• **Advantages:** **Timely operations** (critical for short rainy seasons!), **cultivates larger acreage**, **reduces human drudgery**, **attracts educated youth**, **higher yields & cleaner processing**, **reduces post-harvest losses**!
• **Limitations in Nigeria:** **Small fragmented plots** (inheritance tenure!), **tree stumps/rocky soils**, **high tractor/spare-part cost**, **lack of trained operators & mechanics**, **inadequate credit**, and **risk of displacing unskilled manual labour** (short-term unemployment!).
• *How to Scale Mechanisation:* **Tractor-hiring centres / cooperatives** (share cost!), **land consolidation**, **operator training**, **affordable credit**!

**Worked Example 1 — Why Draught Animals Dominate Northern Nigeria**
*Problem:* State **two ecological and economic reasons** bullock ploughing thrives in Sokoto/Katsina but is rare in Ondo/Rivers.
*Solution:*
1. **Ecological:** **Lower tsetse fly incidence** (less trypanosomiasis!) and **open flat savannah soils** free of giant rainforest roots/stumps!
2. **Economic:** Cheaper than tractors for medium smallholders and **forage is abundant**; bulls also pull carts and supply manure!

**Worked Example 2 — Matching Power Sources to Farm Jobs**
*Problem:* Pick the best farm power source for: (a) **running a 5,000-egg incubator 24/7**, (b) **ploughing 100 ha of flat rice land in 5 days**, and (c) **picking ripe fragile tomatoes**.
*Solution:*
1. **(a) Incubator:** **Electrical power** (steady controlled heat, backup solar/generator!).
2. **(b) 100 ha ploughing:** **Mechanical power** (tractor + plough!).
3. **(c) Fragile ripe tomatoes:** **Human power** (requires delicate sight & judgment!).`,
    traps: [
      'A **single working adult human** generates only about **0.07 kW (~0.1 hp)** — smallest of all power sources!',
      '**Electrical power** suits **stationary indoor jobs** (incubators, mills, cold rooms), NOT mobile field ploughing!',
      '**Farm mechanisation** raises **total output and speed**, **but** increases **soil compaction** and demands **stump-free contiguous land**!',
    ],
  },

  'syl-ibass-agric-268': {
    title: 'Agricultural Processing & Storage',
    outline: 'Goals, drying, silos/rhombus/cribs, PICS bags, post-harvest loss',
    body: `**1. Why Processing & Storage Matter**
Nigeria loses an estimated **30–40% of food harvested** between the farm and the dinner plate due to poor handling, heat, mould, insects, and rodents! **Processing** converts raw perishable harvests into **stable, palatable, safe, higher-value products** (e.g., cassava → *garri*/starch/flour; fresh tomato → paste; fresh palm fruit → palm oil; milk → yoghurt/cheese). **Storage** preserves harvests safely from **harvest glut** until **lean season** — **stabilising prices, guaranteeing food security, preserving seed viability, and boosting farmer profits**!

**2. Key Factors That Spoil Stored Produce**
1. **High Moisture Content** (grains MUST be dried to **≤12–13% moisture** before sealed storage! Wet grain heats up and moulds!).
2. **Temperature & Humidity** (warm damp stores speed up **weevils, bacteria, and fungi!**).
3. **Storage Pests:** **Maize weevil (*Sitophilus*)**, **bean weevil (*Callosobruchus*)**, **flour beetles**, **rats/mice**.
4. **Fungal Contamination & Aflatoxins:** Damp groundnuts and maize grow ***Aspergillus flavus*** fungus, releasing **deadly liver-cancer-causing AFLATOXINS!**

**3. Traditional vs Modern Storage Structures (JAMB Core!)**
• **Barn (Yam Barn):** Shaded airy vertical wooden racks where **yam tubers are tied separately** (never heaped!) so air circulates and rots don’t spread!
• **Rhombus (*Rumbu*):** Traditional **elevated mud-and-thatch circular bin** used widely in **northern Nigeria** to store unthreshed **millet, sorghum, maize**! Raise on stones against damp & rodents!
• **Maize Crib:** Elevated **wire-mesh / bamboo slatted rectangular frame** with wide overhanging roof — **allows wind to dry wet maize cobs right on the cob**!
• **Silos (Modern Metallic/Concrete):** Tall **airtight cylindrical structures** storing **hundreds/thousands of tonnes of dry bulk grain** — **fumigated** with phosphine against weevils, protected from fire, rain, and rats!
• **PICS Bags (Purdue Improved Crop Storage — Hermetic Triple-Layer!):** Two **airtight inner polythene liners** + outer woven sack. **Seals out O₂!** Any trapped **cowpea/maize weevils suffocate & die naturally — ZERO chemical pesticides!**
• **Cold Storage / Refrigerated Rooms:** **0–4 °C** preserves perishable **tomatoes, milk, meat, fish, fruits, eggs**!
• **Canning / Bottling, Smoking, Salting, Drying, Fermentation, Pasteurisation** (mild heating of milk **~72 °C for 15 s** kills pathogens without spoiling taste!).

**Worked Example 1 — How Hermetic PICS Bags Stop Weevils**
*Problem:* A farmer seals completely dry cowpea inside a **triple-layer PICS bag** without adding any chemical insecticide. Explain scientifically why no weevils survive.
*Solution:*
1. The **airtight double polythene liners block outside O₂ from entering**; trapped insects and beans quickly **consume remaining oxygen and emit CO₂**, causing **weevils to suffocate and die** safely!

**Worked Example 2 — Why Store Yams on Vertical Barns?**
*Problem:* Explain why farmers tie yams separately on **shaded vertical poles** instead of piling them on a damp mud floor.
*Solution:*
1. **Air circulation keeps tubers cool and dry**, stops **cross-infection of fungal rot**, deters **termites/rodents**, and makes **regular inspection & sprouting removal easy**!`,
    traps: [
      'Always dry cereal/legume grains to **≤12–13% moisture** *before* sealing inside **silos or PICS bags** — otherwise **mould & aflatoxins** ruin them!',
      '***Aspergillus flavus*** fungus on damp **groundnuts/maize** produces deadly **aflatoxins**!',
      '**Pasteurisation** kills **pathogenic microbes in milk** using mild heat; **sterilisation** kills **all microbes & spores**!',
    ],
  },

  'syl-ibass-agric-269': {
    title: 'Agricultural Biotechnology',
    outline: 'Tissue culture, GM/Bt crops, AI/ET, bio-fertilisers, biosafety',
    body: `**1. Meaning of Agricultural Biotechnology**
**Agricultural biotechnology** applies **living organisms, cells, enzymes, or DNA techniques** to improve crops, livestock, soils, and agro-processing. It spans:
• **Traditional biotechnology** (used for centuries): **Fermentation** (*garri, ogi, iru/dawadawa*, yoghurt, beer), **cheese-making**, **composting**, and **selective breeding**.
• **Modern biotechnology:** **Genetic engineering (recombinant DNA)**, **tissue culture**, **marker-assisted selection**, **bio-fertilisers**, **biogas**, and **assisted livestock reproduction**.

**2. Key Modern Tools & West African Applications**
• **Plant Tissue Culture (Micropropagation):** Tiny sterile **meristem tip** grown on **nutrient agar** containing **auxins & cytokinins** produces **thousands of identical, virus-free plantlets** fast (used by **IITA & NRCRI** for **cassava, yam, banana, plantain, oil palm**!).
• **Genetic Engineering (GMOs / Transgenic Crops):** Inserting a **specific useful gene** from one organism into another using **restriction enzymes** (*molecular scissors*) and **DNA ligase** (*molecular glue*).
  – ***Bt* Cowpea (*PBR Cowpea*, approved in Nigeria!):** Carries ***Bacillus thuringiensis*** gene producing a protein toxic ONLY to ***Maruca* pod borer caterpillars** — cuts pesticide sprays from ~8 down to ~2!
  – ***Bt* Cotton / *Bt* Maize:** Built-in stem-borer/bollworm resistance.
  – **Golden Rice:** Engineered to produce **beta-carotene (Vitamin A)** to combat childhood blindness!
  – **Herbicide-tolerant & Drought-tolerant crops.**
• **Livestock Biotechnology:** **Artificial Insemination (AI)**, **Embryo Transfer (ET)** (one elite cow produces dozens of calves via surrogate cows!), **recombinant vaccines** (NVRI!), **growth diagnostics (PCR)**.
• **Bio-Fertilisers & Bio-Pesticides:** Inoculating legume seeds with live ***Rhizobium*** (fixes N₂ cheaply!) or **mycorrhizal fungi** (boosts P uptake!), and spraying safe **Bt bacteria** or **neem extracts**!

**3. Biosafety, Ethics & Debate**
• **Benefits:** Higher yields with **less chemical pesticide**, **better nutrition** (Vitamin A/iron), **climate resilience** (drought/salt tolerance), rapid clean planting material.
• **Concerns (Regulated in Nigeria by NBMA — National Biosafety Management Agency!):** Potential **allergenicity**, **cross-pollination** with wild relatives (*"superweeds"*), **pest resistance to Bt**, **corporate seed patents** raising costs for smallholders, and **ethical/religious questions**.

**Worked Example 1 — Explaining *Bt* Cowpea to a Farmer**
*Problem:* How does Nigeria’s **PBR (*Bt*) cowpea** reduce insecticide spraying while staying safe for humans?
*Solution:*
1. The inserted ***Bt* gene** produces a crystal protein activated **only inside the alkaline gut of *Maruca* caterpillars** — killing the pest directly while remaining **harmless in the acidic human stomach**!

**Worked Example 2 — Tissue Culture vs Hybrid Seed**
*Problem:* Why does a commercial plantain farm use **tissue culture** instead of traditional **suckers** to start a new 20-hectare plantation?
*Solution:*
1. Traditional suckers carry **hidden nematodes & Black Sigatoka/viruses** and multiply slowly. **Tissue-culture plantlets** are **100% virus-free, uniform in fruiting time, and available in thousands**!`,
    traps: [
      '**Tissue culture** produces **genetically identical CLONES** (asexual — NO new gene inserted!), whereas **genetic engineering (GMO)** inserts **foreign DNA**!',
      '***Bt* cowpea** targets the ***Maruca* pod borer** — it does **NOT** stop storage **weevils** unless sealed in PICS bags!',
      '**Golden Rice** specifically boosts **Vitamin A (beta-carotene)**, NOT iron or protein.',
    ],
  },

  'syl-ibass-agric-270': {
    title: 'Application of ICT in Agriculture',
    outline: 'GPS, drones, SMS alerts, precision farming, e-commerce',
    body: `**1. Meaning of ICT in Agriculture (e-Agriculture / Digital Farming)**
**Information and Communication Technology (ICT)** covers mobile phones, computers, **internet, satellites, GPS, drones, sensors, software, and digital databases** used to make farming **smarter, faster, more accurate, and more profitable** — often called **Precision Agriculture**!

**2. Key ICT Tools & Practical Farm Applications**
• **Mobile Phones, SMS & Voice Alerts:** Low-cost lifeline for Nigerian smallholders! Deliver **real-time weather forecasts** (exact onset of rains!), **pest/disease early warnings**, **market prices** (stops middlemen cheating farmers!), and **extension tips in local languages** (Hausa, Yoruba, Igbo, Pidgin!).
• **GPS (Global Positioning System) & GIS Mapping:** Measures **exact farm acreage & boundaries**, guides **auto-steer tractors** (prevents overlapping fertiliser/seed runs!), maps **soil nutrient zones & erosion risk**!
• **Drones (UAVs — Unmanned Aerial Vehicles):** Equipped with **multispectral cameras & sprayers** to spot **crop stress, waterlogging, disease patches, or Striga** early — AND **spray pesticides/fertilisers precisely** over tall maize or hilly terrain without compacting soil!
• **Soil & Weather Sensors (IoT — Internet of Things):** Automatically measure **soil moisture, pH, temperature, humidity** and trigger **smart drip irrigation pumps** or **poultry ventilation fans** automatically when thresholds cross!
• **E-Wallet & Digital Input Vouchers:** Used in Nigeria to deliver **subsidised seeds & fertilisers directly to registered farmers’ phones**, cutting out corrupt middlemen!
• **E-Commerce & Digital Marketplaces:** Apps connect farmers **directly to urban supermarkets, processors, and export buyers** — plus **mobile banking / digital credit scoring / satellite index crop insurance**!
• **Farm Management Software & Herd RFID Tags:** Tracks **feed conversion, milk yield, calving/vaccination dates, and Profit & Loss accounts** automatically!

**3. Advantages vs Challenges in Rural West Africa**
• *Benefits:* **Lower input waste** (precise fertiliser/water!), **higher yields**, **stronger farmer bargaining power**, **youth attraction** (*agri-tech!*), **faster disaster response**.
• *Barriers:* **Poor rural network/electricity**, **high cost of drones/sensors**, **low digital literacy & language barriers**, **device theft/damage**, and **trust gaps**.

**Worked Example 1 — How SMS Market Info Raises Income**
*Problem:* A yam farmer in Benue always sells cheaply to visiting middlemen because he does not know current Lagos prices. Explain how a **mobile ICT platform** solves this.
*Solution:*
1. Checking **daily wholesale prices via SMS/app** lets the farmer **negotiate fairly**, pool transport with a cooperative, or **sell directly to buyers offering the highest margin**!

**Worked Example 2 — Smart Drip Irrigation with Sensors**
*Problem:* Explain how pairing **IoT soil-moisture sensors** with **drip irrigation** saves water and raises tomato yields.
*Solution:*
1. Sensors trigger pumps **only when root-zone moisture drops below target**, cutting **water, diesel/electricity, and root-rot losses** from over-watering!`,
    traps: [
      '**GPS** gives **exact location/area coordinates**; **GIS** stores, analyses, and **layers spatial maps** (soil, slope, rainfall) for decisions!',
      '**Drones** save labour and cut chemical drift **but are limited by battery life, high cost, and aviation rules**.',
      '**Precision agriculture** means giving the **exact right input, in the right place, at the right time** — NOT blindly pouring more fertiliser!',
    ],
  },

  'syl-ibass-agric-271': {
    title: 'Agricultural Research & Basic Statistics',
    outline: 'Experimental design, control, replication, mean/median/mode',
    body: `**1. Principles of Good Agricultural Field Experiments**
Before recommending a new maize hybrid or fertiliser rate, researchers run **controlled scientific trials** built on **three golden rules (CRR)**:
1. **Control (Check Plot):** A baseline plot receiving **NO new treatment** (e.g., 0 kg NPK / local seed) so researchers can **fairly compare** whether the new treatment truly caused the gain!
2. **Replication:** Repeating every treatment **multiple times** across plots (e.g., 3–4 plots per rate!) so **freak events** (one goat eating a plot or one termite mound) **do not bias results**!
3. **Randomisation:** Assigning treatments **randomly** across plots (e.g., *Randomised Complete Block Design — RCBD*) to eliminate **hidden soil-slope or shade bias**!
• **Independent Variable:** Factor **deliberately varied** by researcher (e.g., urea rate).
• **Dependent Variable:** **Measured outcome** (e.g., grain yield in t/ha).

**2. Basic Descriptive Statistics Used in Farm Data**
Given raw observations **x₁, x₂, …, xₙ**:
• **Mean (Arithmetic Average):** **x̄ = (Sum of all values) ÷ (Total number of values, n)**. Best overall average, *but skewed by extreme outliers!*
• **Median:** **Middle value** when data are **arranged in ascending/descending order!** *(If **even** number of items, average the **two middle values**! Resistant to outliers!)*
• **Mode:** Value appearing **MOST frequently**!
• **Range:** **Highest value − Lowest value** (simplest measure of **spread/dispersion**!).
• **Standard Deviation / Variance:** Measures how tightly data **cluster around the mean** (small SD = uniform reliable yield!).

**3. Presenting Research Data**
Use **bar charts** (comparing discrete varieties/treatments), **histograms/frequency polygons**, **pie charts** (budget/crop shares), and **line graphs** (growth/price trends over time!).

**Worked Example 1 — Complete Farm Statistics Calculation**
*Problem:* Grain yields (in **kg/plot**) from **7 maize plots** are: **14, 18, 12, 16, 18, 22, 19**. Calculate the **(a) Mean, (b) Median, (c) Mode, and (d) Range**.
*Solution:*
1. **Arrange ascending:** **12, 14, 16, 18, 18, 19, 22** (n = 7).
2. **(a) Mean:** (12 + 14 + 16 + 18 + 18 + 19 + 22) ÷ 7 = 119 ÷ 7 = **17 kg/plot**.
3. **(b) Median:** 4th (middle) value = **18 kg/plot**.
4. **(c) Mode:** Most frequent = **18 kg/plot** (appears twice!).
5. **(d) Range:** 22 − 12 = **10 kg/plot**.

**Worked Example 2 — Why Include a Control & Replicates?**
*Problem:* A student tests a new poultry feed on just **1 chicken** with no standard-feed group, and the chicken gains 2 kg. Explain **two scientific flaws** in this experiment.
*Solution:*
1. **No control group:** Cannot prove the gain was caused by the new feed rather than normal growth!
2. **No replication (n = 1):** One individual may have superior genetics — results are **statistically unreliable**!`,
    traps: [
      'ALWAYS **sort data in order** *before* picking the **median** — students constantly lose marks picking the unsorted middle number!',
      '**Replication** cancels **random plot error**; **Randomisation** cancels **systematic bias** (like slope or shade)!',
      'The **Control** plot receives **standard/zero treatment** and acts as the **benchmark for comparison**.',
    ],
  },
};
