import type { AuthoredLesson } from './types.ts';

export const AGRIC_PART_1C: Record<string, AuthoredLesson> = {
  'syl-ibass-agric-239': {
    title: 'Plant Forms & Functions',
    outline: 'Root/stem/leaf/flower modifications, monocot vs dicot',
    body: `**1. Basic Vegetative and Reproductive Organs**
A flowering crop plant has **two main systems**: the **root system** (usually underground) and the **shoot system** (stems, leaves, buds, flowers, fruits, seeds).
• **Roots:** Anchor the plant securely, absorb **water and mineral salts** (via root hairs), conduct them upward, and in many crops **store food** (cassava, sweet potato, carrot).
  – *Taproot system* (dicots: mango, cowpea, cotton, cocoa) — one thick primary root with smaller lateral branches; reaches deep moisture.
  – *Fibrous root system* (monocots: maize, rice, guinea corn, oil palm) — cluster of equal slender roots from stem base; holds topsoil tightly against erosion!
  – *Modified Roots:* **Prop/brace roots** (maize, sugarcane — extra mechanical support!), **stilt roots** (red mangrove), **tuberous storage roots** (cassava, sweet potato — **no eyes/nodes!**), **pneumatophores** (breathing roots in swamps), **root nodules** (legumes — house *Rhizobium*).
• **Stems:** Support leaves and flowers toward sunlight, conduct water/minerals (**xylem**) and sugars (**phloem**), and green stems photosynthesise.
  – *Modified Underground Stems (ALL have nodes, buds/eyes, and scale leaves — unlike cassava root!):* **Stem tuber** (**yam, Irish potato**), **Rhizome** (**ginger, turmeric, speargrass**), **Corm** (**cocoyam**), **Bulb** (**onion, garlic** — swollen fleshy leaf bases!).
  – *Surface Creeping Stems:* **Stolon/Runner** (sweet potato, bermuda grass) and **Sucker** (banana, plantain, pineapple).
• **Leaves:** Primary site of **photosynthesis**, **transpiration**, and **gas exchange** (via stomata). Broad flat blade (lamina) maximises light capture; veins carry xylem/phloem. Modified leaves: **tendrils** (climbing in cowpea/pumpkin), **spines** (cactus — cut transpiration), **fleshy storage leaves** (onion), **insect traps** (pitcher plant).
• **Flowers:** Reproductive organ producing pollen (**anther/stamen**), egg cells (**ovule/ovary/pistil**), attracting pollinators (**petals + nectar**), and protecting buds (**sepals**).

**2. Monocotyledons vs Dicotyledons (Core Agric Distinction!)**
Knowing whether a crop or weed is monocot or dicot guides **herbicide choice** (e.g., 2,4-D kills dicot weeds inside monocot maize!):
• **Cotyledons (seed leaves):** Monocot = **1** (maize, rice, wheat, sorghum, oil palm, banana, onion); Dicot = **2** (bean, cowpea, groundnut, cocoa, mango, tomato, cotton).
• **Leaf Venation:** Monocot = **parallel**; Dicot = **net / reticulate**.
• **Root System:** Monocot = **fibrous**; Dicot = **taproot**.
• **Stem Vascular Bundles:** Monocot = **scattered, NO cambium** (no secondary thickening!); Dicot = **arranged in a ring WITH cambium** (woody bark growth!).
• **Floral Parts:** Monocot = multiples of **3**; Dicot = multiples of **4 or 5**.
• **Germination Type:** Monocot = mostly **hypogeal** (cotyledon stays underground); Dicot = mostly **epigeal** (cotyledons pushed above soil).

**Worked Example 1 — Distinguishing Root Tuber vs Stem Tuber**
*Problem:* Compare **cassava** and **yam** morphologically to prove which is a **root** and which is a **stem**.
*Solution:*
1. **Yam** is a **stem tuber** — it bears **nodes, buds ("eyes"), and scaly leaves** along its skin and can sprout new shoots from any node.
2. **Cassava** is a **storage root** — it has **no nodes, no buds, and no scale leaves**, so farmers plant **woody stem cuttings**, not the tuber!

**Worked Example 2 — Selective Herbicide Logic**
*Problem:* Why can a farmer spray **2,4-D** safely over a maize field infested with broad-leaved *Aspilia* weeds?
*Solution:*
1. **Maize** is a **monocot** (narrow parallel-veined leaves, protected basal growing point); **2,4-D** is a **selective broad-leaf (dicot) herbicide**, so it kills dicot weeds while sparing monocot maize!`,
    traps: [
      '**Yam & Irish potato** are **stem tubers**; **cassava & sweet potato** are **root tubers**!',
      '**Onion** stores food in **fleshy modified leaves** (bulb), NOT in a root or thickened stem!',
      '**Cocoyam** = **corm**; **ginger** = **rhizome**; **plantain/banana** = **sucker**.',
    ],
  },

  'syl-ibass-agric-240': {
    title: 'Plant Growth, Development & Reproduction',
    outline: 'Germination, pollination, fertilisation, fruit setting, hormones',
    body: `**1. Seed Germination**
**Germination** is the resumption of active growth by a dormant embryo inside a seed, producing a seedling.
• **Three Mandatory Conditions:** **(1) Water/moisture** (softens testa, activates enzymes to digest starch → glucose), **(2) Oxygen** (aerobic respiration releasing ATP), and **(3) Suitable temperature** (20–35 °C for most tropical crops). *(Light and soil are NOT strictly required for initial germination of most seeds!)*
• **Two Types of Germination:**
  – **Epigeal Germination:** **Hypocotyl** elongates quickly, pushing the **cotyledons ABOVE the soil surface** where they turn green briefly (e.g., **cowpea, soybean, groundnut, melon, cotton, castor**).
  – **Hypogeal Germination:** **Epicotyl** elongates, leaving the **cotyledons BELOW the soil surface** (e.g., **maize, rice, sorghum, millet, wheat, oil palm, coconut**).
• **Seed Dormancy:** State where a viable seed fails to germinate despite good moisture and air (caused by hard coat, immature embryo, or chemical inhibitors like ABA). Broken by **scarification** (scratching/acid/hot water), **soaking**, or cold **stratification**.

**2. Pollination and Fertilisation**
• **Pollination:** Transfer of pollen grains from **anther** to **stigma**.
  – *Self-pollination:* Same flower or same plant (cowpea, rice, tomato, groundnut — preserves genetic purity!).
  – *Cross-pollination:* Different plant of same species (maize, oil palm, cocoa, mango — creates variation & vigour!).
  – *Agents:* **Insects** (bees/butterflies — bright scented petals, nectar, sticky pollen), **Wind** (maize, grass — dull petals, light powdery pollen, feathery stigmas), water, birds, bats.
• **Double Fertilisation (Angiosperms):** Pollen grain grows a tube down the style to the ovule. **First male gamete + egg → diploid zygote (embryo)**; **Second male gamete + two polar nuclei → triploid endosperm (food reserve)**.
• **Post-Fertilisation Changes:** **Ovule → Seed**; **Ovary → Fruit**; **Ovary wall → Pericarp**; **Integuments → Testa (seed coat)**.
• **Parthenocarpy:** Development of **seedless fruits WITHOUT fertilisation** (e.g., commercial banana, seedless grapes, navel orange).

**3. Plant Growth Regulators (Hormones) in Agriculture**
• **Auxins (IAA, NAA, IBA):** Promote **rooting of stem cuttings**, **apical dominance**, **fruit setting**, and prevent premature fruit drop; high synthetic auxins (**2,4-D**) act as **selective herbicides**!
• **Gibberellins (GA):** Promote **stem elongation** (sugarcane), **break seed/tuber dormancy**, and produce larger **seedless grapes**.
• **Cytokinins:** Stimulate **cell division**, delay **leaf senescence (yellowing)**, and pair with auxins in **tissue culture** (high cytokinin → shoots; high auxin → roots!).
• **Ethylene (Ethene):** **Gaseous hormone** that **ripens climacteric fruits** (banana, mango, tomato, plantain) and triggers abscission!
• **Abscisic Acid (ABA):** **Stress/inhibitor hormone** — closes stomata during drought and maintains **seed dormancy**.

**Worked Example 1 — Planting Depth for Epigeal vs Hypogeal Crops**
*Problem:* Why should **cowpea** never be planted as deeply as **maize** in heavy soil?
*Solution:*
1. **Cowpea** undergoes **epigeal germination**, meaning its bulky cotyledons must be physically pushed up through the soil; planting too deep exhausts energy and breaks the hypocotyl!
2. **Maize** is **hypogeal** — only its thin pointed coleoptile pushes upward while the seed stays safely below.

**Worked Example 2 — Hormone Application**
*Problem:* A plantain trader stores green bunches in an airtight room with a few ripe bananas. Explain physiologically why the whole batch ripens quickly.
*Solution:*
1. Ripe bananas release **ethylene (ethene) gas**, which triggers starch-to-sugar conversion, chlorophyll breakdown, and softening across all nearby green plantains!`,
    traps: [
      'Most seeds **do NOT need sunlight** to germinate — **water, oxygen, and warmth** are the essential trio.',
      '**Parthenocarpy** yields **seedless** fruits (e.g., banana) without fertilisation; do not confuse with **vegetative propagation**.',
      '**Calcium carbide** is illegally used to mimic **ethylene** for ripening — scientifically, **ethene** is the natural plant hormone!',
    ],
  },

  'syl-ibass-agric-241': {
    title: 'Plant Propagation Methods (Sexual vs Asexual)',
    outline: 'Seeds vs cuttings, layering, budding, grafting, tissue culture',
    body: `**1. Sexual Propagation (By Seeds)**
Uses **true botanical seeds** formed after pollination and fertilisation.
• **Advantages:** Cheap and easy to transport/store, produces **large numbers** quickly, creates **new genetic variations** (basis for crop breeding!), and most **viruses do NOT pass through true seed** (unlike stem cuttings!).
• **Disadvantages:** Offspring may **not be true-to-type** (heterozygous segregation — e.g., mango/citrus seedlings vary wildly!), **takes longer to bear fruit**, some crops produce **few or sterile seeds** (banana, yam, pineapple), and seeds require proper germination conditions.

**2. Asexual (Vegetative) Propagation**
Produces new plants from **vegetative parts** (stem, root, leaf, bud) **without fertilisation** — every offspring is a **genetically identical clone** of the mother plant!
• **Advantages:** **True-to-type uniformity** (guarantees exact fruit sweetness/size!), **early fruiting/maturity**, propagates **seedless crops** (banana, seedless orange, cassava), combines **two superior traits** (budding/grafting!), bypasses seed dormancy.
• **Disadvantages:** **Spreads systemic viruses & diseases** (e.g., Cassava Mosaic Virus via infected cuttings!), **bulky & perishable** planting material, **no genetic variation** (one epidemic can wipe out an entire uniform orchard!), requires **higher technical skill** (grafting/tissue culture).

**3. Major Vegetative Propagation Techniques**
• **Natural Propagules:** **Stem tubers** (yam *setts/minisetts*, Irish potato), **rhizomes** (ginger), **corms** (cocoyam), **bulbs** (onion), **suckers** (banana, plantain, pineapple), **runners/vines** (sweet potato).
• **Cuttings:** Detaching a stem (cassava, sugarcane, rose, hibiscus — **must have 2–3 nodes!**), leaf (*Bryophyllum*), or root (breadfruit). Dip in **auxin (IBA)** for fast rooting!
• **Layering:** Bending a flexible branch down and covering part with moist soil **while still attached to the parent** until roots grow, then cutting free (cocoa, guava, bougainvillea, coffee). *Air layering (marcotting)* wraps moist moss around a girdled stem up in the air!
• **Budding:** Inserting a **single bud (scion)** from a superior variety under a **T-shaped bark flap** of a hardy **rootstock** (standard method for **citrus, rubber, cocoa, rose**!).
• **Grafting:** Joining a **short twig/shoot (scion)** containing several buds onto the cut stem of a rooted **rootstock** so their **vascular cambiums match tightly** (mango, avocado, cashew, citrus!).
• **Tissue Culture (Micropropagation):** Growing tiny sterile **meristem tips** on nutrient agar containing **auxins + cytokinins** to produce **thousands of virus-free identical plantlets** rapidly (banana, plantain, yam, oil palm).

**Worked Example 1 — Why Bud/Graft Sweet Orange?**
*Problem:* An orchard owner wants sweet, juicy **Valencia orange** fruits growing on roots that resist **Phytophthora root rot** in wet clay soil. Which propagation method should he use, and which part forms the **rootstock**?
*Solution:*
1. Use **budding (or grafting)**.
2. **Rootstock:** Hardy, disease-resistant local **rough lemon / sour orange** (anchorage + root-rot tolerance).
3. **Scion (bud):** **Valencia sweet orange** (determines exact **fruit quality & yield**!).

**Worked Example 2 — Key Success Rule in Grafting**
*Problem:* A student grafts a mango scion tightly onto a rootstock, wraps it, yet the scion dries up and dies. State two technical mistakes that cause graft failure.
*Solution:*
1. **Misaligned vascular cambiums** (water/nutrient pipes never fused!).
2. **Loose wrapping or moisture entry/infection** causing **desiccation** (or using **incompatible species**!).`,
    traps: [
      'In grafting/budding, the **SCION** controls **fruit type & quality**, while the **ROOTSTOCK** controls **vigour, soil tolerance, and root-disease resistance**.',
      '**Layering** keeps the branch **attached to the parent** until roots form; **cutting** detaches it **immediately**!',
      'Always align the **vascular cambium** rings of scion and rootstock (must be **botanically compatible** dicots/gymnosperms!).',
    ],
  },

  'syl-ibass-agric-242': {
    title: 'Cropping Systems, Patterns & Plant Population',
    outline: 'Mono/mixed/intercropping, rotation, plant population maths',
    body: `**1. Major Cropping Systems**
• **Monocropping (Sole Cropping):** Growing **one single crop** on a field per season (e.g., 10 ha of sole maize). *Pros:* Easy mechanisation, uniform herbicide/fertiliser/harvesting. *Cons:* Rapid **pest/disease build-up**, total crop-failure risk, faster soil depletion of specific nutrients.
• **Continuous Cropping:** Growing crops on the **same plot year after year** without fallow. Requires heavy **manuring/fertilising and rotation** to prevent exhaustion.
• **Shifting Cultivation / Bush Fallowing:** Cultivating a plot for 2–3 years, then **resting it under bush** to recover naturally. Works only where **land is abundant** and population is low.
• **Mixed Cropping:** Growing **two or more crops simultaneously** on the same plot **without strict row geometry** (e.g., maize + yam + okra + melon scattered). *Insurance against total failure*, maximises land/light use (**Land Equivalent Ratio > 1**), smothers weeds — *hard to mechanise!*
• **Intercropping:** Growing two or more crops **simultaneously in definite alternate rows** (e.g., **2 rows maize : 2 rows cowpea**). Combines nitrogen fixation, weed suppression, and easier weeding/harvesting!
• **Relay Cropping:** Planting a **second crop** shortly **before harvesting the first** (e.g., planting cowpea/melon among maturing maize) to capture residual rain!
• **Strip Cropping / Alley Cropping:** Growing crops in alternating contour strips (controls erosion!) or between pruned rows of N-fixing trees (*Leucaena / Gliricidia*).
• **Mixed Farming:** Combining **crop cultivation AND livestock rearing** on the same farm (**mutually beneficial**: crop residues feed animals → animal dung fertilises crops!).

**2. Crop Rotation (The Classic 4-Year Scheme)**
**Crop rotation** grows **different crop families in a fixed planned sequence** on the same plot over years to **maintain soil fertility**, **break pest/disease cycles**, and **control weeds** (*especially Striga!*).
• **Three Golden Rules:**
  1. Never follow a crop with another from the **same family** (e.g., maize → sorghum repeats stem borers!).
  2. Follow **deep-rooted crops** (yam, cassava) with **shallow-rooted crops** (maize, cowpea).
  3. Always include a **legume** (**cowpea, groundnut, soybean**) to restore **nitrogen** via *Rhizobium*!
• *Classic Nigerian 4-Year Rotation:* **Yr 1: Yam** (heavy feeder, deep) → **Yr 2: Maize** (medium feeder, shallow) → **Yr 3: Cowpea / Groundnut** (legume N-fixer!) → **Yr 4: Cassava** (light feeder, deep, stores well).

**3. Plant Population & Seed-Rate Formula (Guaranteed JAMB Calculation!)**
• **Plant Population = Total Area (m²) ÷ Spacing (m × m) × Number of Stands/Plants per Hole**
• *(Remember: **1 hectare = 10,000 m²**! Convert **cm → m** by dividing by **100**!)*

**Worked Example 1 — Maize Plant Population**
*Problem:* Calculate the total maize plant population on **2 hectares** planted at a spacing of **75 cm × 25 cm**, with **2 seeds per hole** (assume 100% germination).
*Solution:*
1. Area = 2 × 10,000 = **20,000 m²**.
2. Convert spacing to metres: **0.75 m × 0.25 m = 0.1875 m²** per stand.
3. Number of stands = 20,000 ÷ 0.1875 = **106,667 stands**.
4. Plants = 106,667 × 2 plants/hole = **213,333 maize plants**.

**Worked Example 2 — Adjusting for Germination %**
*Problem:* If a farmer needs **40,000 stands/ha** of cowpea and seed germination is **80%**, how many seeds should he sow per hectare (1 plant/stand target)?
*Solution:*
1. Seeds needed = 40,000 ÷ 0.80 = **50,000 seeds/ha**.`,
    traps: [
      '**Mixed farming** = **crops + livestock** on the same farm; **mixed cropping** = **2+ crops only** (no animals!).',
      'Always **convert cm to metres** AND remember **1 ha = 10,000 m²** before dividing in plant population questions!',
      'In **crop rotation**, follow **heavy feeders** (yam/maize) with **legumes** (cowpea/groundnut) — **never** two cereals back-to-back!',
    ],
  },

  'syl-ibass-agric-243': {
    title: 'Crop Husbandry (Cereals, Legumes, Roots & Tree Crops)',
    outline: 'Maize, rice, cowpea, yam, cassava, cocoa, oil palm husbandry',
    body: `**1. Cereals (Grain Grasses — Monocots)**
• **Maize (*Zea mays*):** Propagated by **seeds**; spacing ~**75 cm × 25 cm** (1–2 plants/stand); well-drained fertile **loam**, rainfall **600–1,200 mm**. Apply **NPK + urea top-dressing** at 4–6 weeks. Harvest at **90–120 days** (dry husks, moisture **<13%** for storage!). Pests/Diseases: **stem borers, armyworm, maize streak virus, Striga**.
• **Rice (*Oryza sativa*):** **Upland** (rainfed) vs **Lowland/Swamp** (waterlogged **clay** — bunded paddies!). Nursery → transplant at 3–4 weeks. Control **weaver birds (Quelea)**, rice blast fungus, stem borers. Harvest when panicles turn golden-yellow; **parboil** before milling to harden grain and preserve B-vitamins!

**2. Legumes (Protein & N-Fixing — Dicots)**
• **Cowpea (*Vigna unguiculata*):** Thrives in **Guinea/Sudan savannah**, moderate rainfall (**600–1,000 mm**), spacing **75 cm × 25–30 cm**. Fixes own N₂ via ***Rhizobium***! Major pests: **bean aphid, Maruca pod borer, thrips**, and storage **bean weevil (*Callosobruchus maculatus*)** → store in **PICS hermetic bags**!
• **Groundnut (*Arachis hypogaea*):** Prefers **light sandy-loam** (easy pegging & clean harvesting!). After pollination, flower stalk (**peg**) bends down **into the soil** to form pods underground! Harvest when leaves yellow and inside pod turns dark brown (**groundnut rosette virus** — transmitted by **aphids!**).

**3. Root & Tuber Crops**
• **Yam (*Dioscorea* spp. — *D. rotundata* white yam, *D. alata* water yam):** Propagated by **stem tuber setts / minisetts** (200–500 g, dusted with wood ash/fungicide). Planted on **mounds/heaps or ridges** (~1 m × 1 m), **mulched** against heat, and **staked** so vines catch maximum sunlight! Harvest at **7–9 months** when vines dry. Pest: **yam beetle**.
• **Cassava (*Manihot esculenta*):** Propagated by **hardwood stem cuttings (20–25 cm, 3–5 nodes)** planted slanted or flat (~**1 m × 1 m**). Tolerates poor acidic soil & drought! Harvest at **9–18 months**; **cyanide** in bitter varieties removed by **grating, fermenting & roasting (*garri*)**. Key disease: **Cassava Mosaic Virus** (spread by **whitefly** *Bemisia tabaci*!).

**4. Tree / Export Cash Crops (Rainforest Belt)**
• **Cocoa (*Theobroma cacao*):** **1,500–2,000 mm** rain, deep loamy soil, **young seedlings require shade** (plantain/banana nurse crop!). Spacing **3 m × 3 m**. Processing sequence: **harvest ripe pods → break & extract wet beans → ferment 5–7 days (develops chocolate flavour & kills embryo!) → sun-dry to ~7% moisture**. Major diseases: **Black pod fungus (*Phytophthora*)** & **Swollen shoot virus** (vector: **mealybug!**).
• **Oil Palm (*Elaeis guineensis*):** Best hybrid = ***Tenera*** (*Dura × Pisifera*). **Pre-nursery → main nursery (12–18 months)** → transplant at **9 m × 9 m triangular spacing**! Bears bunches in 3–4 years. Process **within 24 hrs** (steaming/sterilising halts free-fatty-acid [FFA] rise!).

**Worked Example 1 — Cocoa Processing Steps**
*Problem:* Explain why freshly harvested cocoa beans must be **fermented** for 5–7 days *before* sun-drying.
*Solution:*
1. Fermentation **kills the seed embryo** (stops sprouting), breaks down bitter pulp, triggers biochemical changes producing **rich brown colour & chocolate aroma**, and speeds drying.

**Worked Example 2 — Why Groundnut Fails in Heavy Clay**
*Problem:* Give two agronomic reasons **sandy-loam** beats heavy **clay** for groundnut farming.
*Solution:*
1. Fertilised flower **pegs easily penetrate** loose sandy-loam to form pods underground.
2. Harvesting pulls pods cleanly out without **breaking off inside hard waterlogged clay** (and less pod rot!).`,
    traps: [
      '**Cassava Mosaic Virus** is transmitted by **whiteflies**; **Cocoa Swollen Shoot** by **mealybugs**; **Groundnut Rosette** by **aphids**!',
      '**Oil palm** spacing is wide (**9 m × 9 m triangular**); **cocoa** is **3 m × 3 m**; **yam/cassava** is roughly **1 m × 1 m**.',
      '**Parboiling rice** retains vitamins and reduces **broken grains** during milling; **fermenting cocoa** develops chocolate flavour!',
    ],
  },
};
