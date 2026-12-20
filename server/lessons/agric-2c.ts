import type { AuthoredLesson } from './types.ts';

export const AGRIC_PART_2C: Record<string, AuthoredLesson> = {
  'syl-ibass-agric-254': {
    title: 'Animal Nutrition & Ration Formulation',
    outline: '6 nutrients, maintenance vs production ration, Pearson square',
    body: `**1. Six Essential Nutrient Classes & Feedstuff Sources**
• **Carbohydrates (Energy):** Maize, guinea corn (sorghum), millet, cassava peel/chips, wheat offal, molasses.
• **Proteins (Growth, Meat, Eggs, Milk, Repair):** **Groundnut cake (GNC)**, **soybean meal (SBM)**, **fish meal**, **blood meal**, **cottonseed cake**, *palm kernel cake (PKC)*, legume hay.
• **Fats & Oils (Concentrated Energy & Insulation):** Palm oil, groundnut oil, full-fat soy (over **2× energy of carbs!**).
• **Vitamins:** Green forage, premixes, yellow maize (Vit. A); **Vit. D** (sunlight + Ca/P → prevents rickets!), **Vit. E** (fertility), **Vit. K** (clotting).
• **Minerals:** **Bone meal / oyster shell / dicalcium phosphate** (**Ca & P** for bones & **eggshells!**), **common salt (NaCl)**, trace licks (Fe, Cu, Zn, I).
• **Water:** ~70% of animal body — regulates heat, transports nutrients, **largest single daily need!**

**2. Types of Feedstuffs & Rations**
• **Concentrates:** **High nutrient density, LOW fibre (<18%)** — grains (maize), oilseed cakes (GNC/SBM), fish meal. Fed heavily to **poultry & pigs**!
• **Roughages:** **HIGH crude fibre (>18%), bulky** — fresh grass, hay, silage, straw. Fed mostly to **ruminants** (cattle, sheep, goats)!
• **Maintenance Ration:** Just enough feed to keep a non-producing animal alive at **constant body weight** (zero gain, zero loss!).
• **Production Ration:** Extra nutrients supplied **on top of maintenance** for **growth, milk, eggs, fattening, pregnancy, or work!**
• **Balanced Ration:** Contains **all 6 nutrients in exact right proportions** for 24 hours.
• **Malnutrition Diseases:** **Rickets** (Vit. D/Ca/P deficiency — bent legs), **Night blindness** (Vit. A), **Anaemia** (Fe in piglets!), **Goitre** (Iodine), **Perosis/slipped tendon** (Mn), **Soft-shelled eggs** (low Ca!).

**3. Pearson Square Method (Guaranteed JAMB Calculation!)**
Used to blend **two feed ingredients** (one **higher** and one **lower** than desired **% Crude Protein [CP]**):
1. Write **Target %CP** in the **centre** of the square.
2. Write **Ingredient A %CP** (top-left) and **Ingredient B %CP** (bottom-left).
3. Subtract **diagonally** (always *larger − smaller* → positive **parts**!):
   – **Parts of A = |Target − B|** (top-right)
   – **Parts of B = |A − Target|** (bottom-right)
4. Total parts = **Parts A + Parts B** → convert each to **%** or **kg**!

**Worked Example 1 — Pearson Square Ration Calculation**
*Problem:* Formulate **100 kg** of a **16% CP** poultry mash using **Maize (10% CP)** and **Groundnut Cake (40% CP)**.
*Solution:*
1. Diagonal subtraction around target **16%**:
   – **Parts of Maize** = |40 − 16| = **24 parts**.
   – **Parts of GNC** = |16 − 10| = **6 parts**.
2. Total parts = 24 + 6 = **30 parts**.
3. **Maize needed** = (24 ÷ 30) × 100 kg = **80 kg**.
4. **GNC needed** = (6 ÷ 30) × 100 kg = **20 kg**.
5. *Quick check:* (0.80 × 10%) + (0.20 × 40%) = 8% + 8% = **16% CP**!

**Worked Example 2 — Maintenance vs Production Ration**
*Problem:* A dairy cow consumes 15 kg dry matter daily — 9 kg simply keeps her body weight steady and 6 kg supports 14 litres of milk. Identify both rations.
*Solution:*
1. **9 kg** = **maintenance ration**; **6 kg** = **production ration** (milk synthesis!).`,
    traps: [
      'In the **Pearson Square**, **always subtract diagonally** — and verify the ingredient value matches the **SAME horizontal row** on the right!',
      '**Roughages** are high-fibre (>18%) for **ruminants**; **concentrates** are energy/protein-dense (<18% fibre) for **monogastrics & high-yield dairy**.',
      '**Soft-shelled eggs** indicate **calcium or Vitamin D** deficiency — add crushed **oyster shell / bone meal**!',
    ],
  },

  'syl-ibass-agric-255': {
    title: 'Livestock Management (Poultry, Cattle, Pigs, Goats)',
    outline: 'Extensive/semi/intensive, deep litter vs battery cage, brooding',
    body: `**1. Three Systems of Livestock Management**
• **Extensive (Free-Range / Nomadic) System:** Animals roam freely finding their own feed (e.g., Fulani nomadic cattle, village scavenging chickens/goats). *Pros:* **Very low capital/housing/feed cost**, natural exercise. *Cons:* **Slow growth/low yield**, high **parasite/disease exposure**, theft, predators, **farmer–herder crop damage**!
• **Semi-Intensive System:** Animals roam/graze fenced paddocks **by day** and return to **sheltered housing at night** for water, feed supplements, and protection. Balances low cost with reasonable control!
• **Intensive (Zero-Grazing / Confined) System:** Animals stay **permanently indoors** inside specialised pens/cages, fed balanced commercial rations with strict veterinary biosecurity. *Pros:* **Highest yield & feed efficiency**, easy record-keeping, full protection from weather/thieves/predators. *Cons:* **Very high capital, feed, labour & disease-outbreak risk**!

**2. Poultry Housing: Deep Litter vs Battery Cage**
• **Deep Litter System:** Birds move freely on a **concrete floor covered 10–15 cm deep** with **dry wood shavings, rice husks, or sawdust** (absorbs droppings; turned regularly to prevent ammonia & coccidiosis!). Ideal for **broilers, growers, and breeders**. *Cheaper upfront*, birds exercise naturally — *drawback:* **dirty/cracked eggs, egg eating, cannibalism, worm/coccidiosis risk** if litter gets wet!
• **Battery Cage System:** Layers kept in **elevated tiered wire cages** with sloped floors (eggs roll gently out to trays!). **Best commercial system for LAYERS!** *Pros:* **Clean eggs, exact individual culling records, zero cannibalism/egg eating, low coccidiosis, high stocking density!** *Cons:* **High capital cost**, cage fatigue/foot sores, **unsuitable for heavy broilers**!

**3. Brooding Day-Old Chicks (First 4–6 Weeks)**
Day-old chicks **cannot regulate their own body heat**!
• Prepare **clean disinfected brooder house** 24 hrs early, warm hover/charcoal pot/heat lamp to **32–35 °C** (drop ~**3 °C/week** until ambient ~21 °C!).
• Watch **chick behaviour** (*the best thermometer!*): **Huddled tightly under lamp** = **TOO COLD**; **Spread far from lamp panting** = **TOO HOT**; **Crowded to one side** = **DRAUGHT/WIND**; **Evenly spread & chirping** = **JUST RIGHT!**
• Provide **chick starter mash (22–24% CP)**, **clean glucose/vitamin water**, **footbath disinfectant**, and **strict vaccination schedule** (Newcastle, Gumboro, Fowl pox!).

**4. Cattle, Pig & Goat Essentials**
• **Cattle:** **Dipping/spraying** weekly against ticks, **deworming**, **dehorning**, **castration**, rotational grazing, mineral salt licks.
• **Pigs:** Concrete easily washed pens with **wallows** (cooling!), **farrowing crates** (prevents sow crushing piglets!), **iron injection** at day 3 (**prevents piglet anaemia!**), **teeth clipping** (prevents udder bites).
• **Goats:** **Raised slatted wooden floors** (keeps hooves dry — prevents **foot rot** and worms!).

**Worked Example 1 — Reading Brooder Chick Behaviour**
*Problem:* On day 2, all chicks cluster tightly directly beneath the heat lamp, chirping loudly. Diagnose the problem and state the immediate fix.
*Solution:*
1. **Temperature is too cold** (chicks are chilled and risk smothering each other!).
2. **Fix:** Lower the heat lamp / add another heat source, seal draught cracks, and check brooder temperature (~33–34 °C).

**Worked Example 2 — Why Iron Injections Matter for Piglets**
*Problem:* Piglets raised on concrete floors quickly turn pale and lethargic at 2 weeks unless injected with iron dextran. Why?
*Solution:*
1. **Sow’s milk is naturally low in iron**, and concrete prevents piglets from rooting in soil for iron — causing **baby-pig anaemia** without Day-3 iron injection!`,
    traps: [
      '**Battery cage** is ideal for **egg-laying hens** (NOT broilers — causes breast blisters!).',
      '**Wet deep litter** triggers **coccidiosis** and high **ammonia gas** — always keep shavings dry and fix leaking drinkers immediately!',
      '**Huddling under lamp** = **too cold**; **hugging corners away from lamp** = **too hot**; **clustering on one side** = **cold draught**!',
    ],
  },

  'syl-ibass-agric-256': {
    title: 'Animal Health, Diseases & Parasites',
    outline: 'Foot-and-mouth, Newcastle, trypanosomiasis, ticks, worms',
    body: `**1. General Signs of Health vs Disease**
• **Healthy animal:** Bright clear eyes, alert ears, glossy smooth coat, normal appetite & cud chewing, firm normal droppings, moist muzzle (cattle), steady breathing.
• **Sick animal:** Drooping head/ears, dull ruffled coat/feathers, **isolation from herd**, loss of appetite, **diarrhoea/bloody stool**, nasal/eye discharge, fever, **drop in egg/milk yield**, limping.

**2. Major Livestock Diseases in Nigeria (JAMB Core Table!)**
• **Viral Diseases (NO antibiotic cure — prevent with VACCINES & biosecurity!):**
  – **Foot-and-Mouth Disease (FMD)** (*cattle, sheep, goats, pigs*): **Fever, drooling, painful blisters on mouth, tongue, and hooves** (limping!). Highly contagious!
  – **Newcastle Disease** (*poultry — #1 killer!*): **Greenish diarrhoea, gasping, twisted neck (*torticollis*), paralysis**, sudden massive death! *Prevent:* **Lasota / Hitchner B₁ vaccines**.
  – **Gumboro (Infectious Bursal Disease)** (*young chicks 3–6 wks*): Swollen bursa, ruffled feathers, **whitish diarrhoea**, destroys immunity!
  – **Rinderpest** (*cattle plague — eradicated globally!*): Fever, ulcers, bloody diarrhoea.
  – **African Swine Fever (ASF)** (*pigs*): High fever, purple skin blotches, **~100% mortality** — *NO vaccine yet; strict slaughter/quarantine!*
• **Bacterial Diseases (treatable with ANTIBIOTICS + vaccines!):**
  – **Anthrax** (*cattle/sheep — **zoonotic!** spreads to humans!*): Sudden death, **tarry dark unclotted blood from nose/mouth/anus!** *Never open carcass — burn/bury deep in lime!*
  – **Brucellosis** (*cattle — **zoonotic!**): **Contagious abortion** in late pregnancy!
  – **Tuberculosis**, **Fowl Cholera**, **Mastitis** (swollen hot udder, clotted milk!).
• **Protozoan Diseases (Spread by vectors or wet litter!):**
  – **Trypanosomiasis (Nagana)** (*cattle*): **Vector = Tsetse fly (*Glossina*)!** Weakness, anaemia, emaciation, swollen lymph nodes, death! *Use trypanotolerant **N’Dama/Muturu** + clear bush + fly traps!*
  – **Coccidiosis** (*poultry/rabbits — *Eimeria**): **Bloody diarrhoea**, drooping wings, wet litter! *Control:* **Coccidiostats (Amprolium)** + **dry litter!**
  – **Babesiosis (Redwater)** (*cattle*): **Vector = Tick!** Reddish-brown urine, fever, anaemia!

**3. Ectoparasites vs Endoparasites**
• **Ectoparasites (Outside body):** **Ticks** (suck blood, transmit **redwater/heartwater**, damage hides!), **lice, mites, fleas, tsetse flies**. *Control:* **Acaricide dipping/spraying**, clearing bush, rotational grazing.
• **Endoparasites (Inside body):** **Tapeworms (*Taenia*)**, **roundworms (*Ascaris*)**, **liver flukes (*Fasciola* — intermediate host = **water snail!**)**! *Cause:* Pot-belly, stunting, anaemia, condemned livers! *Control:* **Regular deworming (anthelmintics)**, draining swampy snail ponds, **rotational grazing**!

**4. Biosecurity Essentials**
**Quarantine** new stock (2–4 wks), **footbaths** at pen doors, **disinfecting** pens between batches, restricting visitors, **isolating sick animals**, proper **carcass disposal** (burning/deep burial), and **timely vaccination**!

**Worked Example 1 — Emergency Response to Suspected Anthrax**
*Problem:* A bull drops dead suddenly with dark unclotted blood oozing from its nostrils. State what the farmer MUST NOT do and what he MUST do.
*Solution:*
1. **MUST NOT:** **Do NOT open/slaughter/eat the carcass** (air triggers lethal **anthrax spores** that infect humans and contaminate soil for decades!).
2. **MUST DO:** **Isolate the herd, call a vet immediately**, and **burn or bury the carcass 2 m deep covered in quicklime**.

**Worked Example 2 — Breaking the Liver Fluke Cycle**
*Problem:* Cattle grazing marshy riverbanks suffer pale gums and swollen bottle-jaw from liver flukes. Explain how draining the swamp controls the parasite.
*Solution:*
1. Liver flukes require **freshwater mud snails** as their **intermediate host**; draining the swamp kills the snails and **breaks the fluke lifecycle**!`,
    traps: [
      '**Antibiotics** kill **BACTERIA**, NOT **viruses** (Newcastle, FMD, Gumboro, ASF)!',
      '**Tsetse fly** transmits **trypanosomiasis**; **tick** transmits **babesiosis (redwater)**; **water snail** is intermediate host for **liver fluke**!',
      '**Anthrax** = sudden death + **unclotted dark blood from orifices** — **never cut open the carcass**!',
    ],
  },

  'syl-ibass-agric-257': {
    title: 'Fisheries & Wildlife Management',
    outline: 'Aquaculture, pond setup, liming, fertilising, wildlife parks',
    body: `**1. Meaning & Types of Fisheries**
**Fisheries** cover both **capture fishing** (catching wild fish from rivers, lakes, lagoons, oceans) and **aquaculture (fish farming)** — rearing aquatic species deliberately in **earthen ponds, concrete/tarpaulin tanks, or cages** under controlled feeding and water quality.
• **Common Farmed Fish in Nigeria:** **African Catfish (*Clarias gariepinus*)** — top commercial choice (*hardy, air-breather, tolerates crowding, grows fast!*), **Tilapia (*Oreochromis niloticus*)** (*plant/plankton feeder, breeds fast!*), **Common carp**.

**2. Essential Steps in Establishing an Earthen Fish Pond**
1. **Site Selection:** **Water-retaining clay soil** (prevents seepage!), gentle slope (for gravity draining!), reliable **unpolluted water source**, safe from flooding & theft, near market.
2. **Construction:** Build **dykes/embankments**, install **inlet & outlet pipes** fitted with **wire screens** (blocks wild predator fish & stops stocked fish escaping!), and a **monk/drainage pipe** for easy total harvest.
3. **Liming (Agricultural Lime — CaCO₃ / CaO):** Applied to empty pond bottom! **Raises acidic pH** to ideal **6.5–8.5**, **kills parasites/bacteria**, settles muddy water, and releases soil nutrients!
4. **Pond Fertilisation (Organic Manure / NPK):** Stimulates bloom of **green phytoplankton & zooplankton** (*natural fish food!* — turns water **healthy greenish**, NOT muddy brown!).
5. **Stocking (Fingerlings):** Acclimatise plastic bags gently to pond temperature before releasing healthy **uniform-sized fingerlings** (overstocking stunts fish; avoid mixing big & tiny catfish — **cannibalism!**).
6. **Feeding & Water Quality:** Feed **floating pelleted feed** twice daily (don’t overfeed — rotting feed strips **dissolved oxygen!**); monitor **DO (>5 mg/L)**, **pH**, and **temperature**.
7. **Harvesting & Preservation:** Total draining or **seine netting**. Since fish spoils in hours, preserve by **smoking, sun-drying, salting, freezing/icing, or canning**.

**3. Fisheries Conservation Laws**
Ban **small-mesh nets** (spares baby fingerlings!), ban **chemical/poison fishing (*Gamalin 20*) and dynamite**, enforce **closed breeding seasons**, protect **mangrove nurseries**, and curb **oil spills**.

**4. Wildlife Conservation & Nigerian National Parks**
**Wildlife management** protects undomesticated animals and habitats for **biodiversity, eco-tourism revenue, education, genetic research, and ecological balance**.
• **Major Nigerian National Parks:** **Yankari** (*Bauchi* — elephants, warm springs), **Gashaka-Gumti** (*Taraba/Adamawa* — largest!), **Kainji Lake** (*Niger/Kwara*), **Cross River** (*gorillas/chimpanzees!*), **Okomu** (*Edo*), **Old Oyo** (*Oyo*), **Kamuku** (*Kaduna*), **Chad Basin** (*Borno/Yobe*).

**Worked Example 1 — Why Lime & Fertilise a New Fish Pond?**
*Problem:* Distinguish the exact purpose of adding (a) **agricultural lime** and (b) **poultry manure** before stocking tilapia fingerlings.
*Solution:*
1. **(a) Lime:** Corrects **acidity (raises pH to 6.5–8.5)**, kills pathogens/parasites, and clarifies cloudy water.
2. **(b) Poultry manure:** Adds **N, P, K** to stimulate **plankton blooms** — cheap natural food for tilapia!

**Worked Example 2 — Why Use Wire Mesh on Pond Inlets?**
*Problem:* State two reasons every fish-pond inlet and outlet must carry a **screen**.
*Solution:*
1. Prevents **wild predatory fish/frogs/snakes** from entering and eating stocked fingerlings.
2. Stops **farmed fish from escaping** during heavy rain or draining.`,
    traps: [
      '**Clay soil** (NOT sand!) is required for earthen fish ponds to **prevent water seepage**!',
      '**Lime** corrects **acidic pH**; **fertiliser/manure** grows **plankton (green water)** — do NOT swap them!',
      '**Catfish** are hardy air-breathers but **cannibalistic** — always **sort/grade** fish by size regularly!',
    ],
  },

  'syl-ibass-agric-258': {
    title: 'Bee-Keeping (Apiculture)',
    outline: 'Queen/worker/drone castes, products, hive equipment, safety',
    body: `**1. Meaning & Importance of Apiculture**
**Apiculture (bee-keeping)** is the **managed rearing of honeybees (*Apis mellifera*)** inside artificial hives to harvest valuable hive products and harness **crop pollination**. Honeybees are social insects living in highly organised **colonies of 30,000–60,000 bees**!
• *Economic & Ecological Benefits:* **Boosts crop yields by 30–80%** through **pollination** (cocoa, mango, cashew, citrus, oil palm, melon!), creates **rural youth/women jobs** with little land needed, **produces exportable honey/wax**, and requires no daily feeding (bees forage free nectar/pollen!).

**2. Three Honeybee Castes (Memorise Exact Roles!)**
• **Queen (1 per colony — fertile female!):** Largest long abdomen, **fed royal jelly all her life**, mates once in flight with drones, lays **1,500–2,000 eggs daily**, secretes **pheromones** uniting the colony! Lives **3–5 years**.
• **Workers (Thousands — sterile females!):** **Smallest bees**, carry **pollen baskets** on hind legs, **barbed stinger** (die after stinging mammals!). Do **ALL colony work**: clean cells, feed larvae (**nurse bees**), secrete **beeswax** & build combs, guard entrance, **fan wings** to cool hive & evaporate honey, **forage nectar/pollen/water/propolis**! Live only **~6 weeks** in peak season!
• **Drones (Few hundred — fertile males!):** Stout rounded body, **huge eyes, NO stinger, NO pollen baskets!** Sole job: **mate with a virgin queen** during her nuptial flight (die right after mating; driven out during dry-season food scarcity!).

**3. Valuable Products of Apiculture**
• **Honey:** Sweet energy-rich food, medicine, cough remedy, wound antiseptic (ripened from flower nectar by enzymes + water evaporation!).
• **Beeswax:** Candles, polishes, cosmetics, lip balms, batik cloth, grafting wax.
• **Royal Jelly:** Nutrient-rich queen-larva food (health supplements!).
• **Propolis:** Sticky tree-resin sealant used to patch hive cracks — natural **antimicrobial**!
• **Bee Pollen** (protein supplement) & **Bee Venom** (arthritis therapy).

**4. Bee-Keeping Equipment & Safe Harvesting**
• **Hives:** Traditional hollow log/calabash (cheap, hard to inspect, destroys brood!) vs **Modern hives** — **Kenya Top-Bar Hive (KTBH)** (widely used in Nigeria!) and **Langstroth Hive** (movable frames, **highest honey yield**!).
• **Safety & Inspection Tools:** **Bee suit/overall + veil + gloves + boots** (always **white/light colours** — dark colours/perfumes provoke stings!), **Smoker** (**calms bees!** smoke makes them gorge honey instead of stinging & masks alarm pheromone!), **Hive tool** (pries glued propolis frames apart), **Bee brush**, **Honey extractor** (centrifuge spins honey out leaving combs reusable!).
• **Site Selection:** Quiet shady area **away from noisy roads/homes/schools**, near **flowering trees/crops** and **clean water**, clear of ants/termites (grease/oil hive stand legs!).

**Worked Example 1 — How Smoke Protects a Beekeeper**
*Problem:* Explain **two biological reasons** a beekeeper puffs cool white smoke gently into a hive before opening it.
*Solution:*
1. Smoke **masks alarm pheromones** released by guard bees, stopping mass stinging attacks!
2. Smoke tricks bees into thinking a bushfire is near, so they **fill their stomachs with honey** and become calm and reluctant to curl their abdomens to sting!

**Worked Example 2 — Matching Bee Castes**
*Problem:* Name the bee caste that (a) **has no stinger**, (b) **produces beeswax & collects nectar**, and (c) **lays all fertilised eggs**.
*Solution:*
1. **(a) Drone** (male).
2. **(b) Worker** (sterile female).
3. **(c) Queen** (fertile female).`,
    traps: [
      '**Workers** (NOT drones!) are **sterile females** that build combs, guard the hive, and **collect nectar/pollen**!',
      '**Drones** have **NO stinger** and exist solely to **mate with the queen**.',
      'Always wear **light-coloured protective gear** (avoid strong perfumes/alcohol) and inspect hives calmly with a **cool smoker**!',
    ],
  },
};
