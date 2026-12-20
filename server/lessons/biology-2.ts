import type { AuthoredLesson } from './types.ts';

export const BIOLOGY_PART_2: Record<string, AuthoredLesson> = {
  'syl-ibass-biology-137': {
    title: 'Support & Movement (Skeletons, Joints & Plant Support)',
    outline: '3 skeleton types, axial vs appendicular, joints, plant support',
    body: `**1. Three Types of Animal Skeletons**
• **Hydrostatic Skeleton:** Fluid trapped inside a closed body cavity under pressure, squeezed by circular and longitudinal muscles (e.g., **earthworm, sea anemone, caterpillar**). Enables peristaltic crawling without hard bones.
• **Exoskeleton:** Hard non-living outer shell made of **chitin** (in **arthropods** — insects, crabs, spiders) or **calcium carbonate** (snail/mussel). Protects soft organs and prevents water loss, **but limits growth** — animals must periodically **moult (ecdysis)**!
• **Endoskeleton:** Living internal framework of **bone** (hardened by Ca/P) and **cartilage** (flexible, absorbs shock) found in **vertebrates**. Grows continuously with the animal, attaches muscles inside, and makes blood cells in bone marrow.

**2. Mammalian Skeleton Divisions**
• **Axial Skeleton (Central Axis):** **Skull** (cranium + jaws), **vertebral column** (**cervical** 7 — **atlas** nods "yes", **axis** shakes "no"!; **thoracic** 12 — long spines for ribs; **lumbar** 5 — thick stout centra supporting weight; **sacral** 5 fused; **caudal** tail), **ribs (12 pairs)** & **sternum**.
• **Appendicular Skeleton (Limbs & Girdles):** **Pectoral girdle** (scapula + clavicle) + forelimbs (**humerus, radius, ulna**); **Pelvic girdle** (ilium, ischium, pubis) + hindlimbs (**femur [longest bone!], tibia, fibula**).

**3. Joints, Ligaments, Tendons & Antagonistic Muscles**
• **Ligament:** Tough slightly elastic band joining **bone to bone** (prevents dislocation).
• **Tendon:** Non-elastic fibrous cord joining **muscle to bone** (transmits pulling force!).
• **Synovial (Freely Movable) Joints:** Lined with smooth **articular cartilage** and filled with oily **synovial fluid** to cut friction!
  – **Ball-and-socket:** Movement in **all planes (360°)** (shoulder, hip).
  – **Hinge joint:** Movement in **one plane (180°)** (elbow, knee, finger joints).
  – **Pivot joint:** Rotation (atlas–axis neck joint).
  – **Gliding joint:** Sliding (wrist carpals, ankle tarsals).
• **Antagonistic Muscles:** Muscles can only **pull (contract)**, never push — so they work in opposing pairs! Bending the arm (**flexion**): **biceps contracts**, **triceps relaxes**. Straightening (**extension**): **triceps contracts**, **biceps relaxes**.

**4. Supporting Tissues in Plants**
• **Turgidity of Parenchyma:** Keeps young herbaceous stems upright (wilting happens when turgor drops!).
• **Collenchyma:** Flexible living support in leaf stalks (petioles) and growing shoots.
• **Sclerenchyma:** Dead **lignified** fibres and sclereids (rigid support).
• **Xylem Vessels:** Thick **lignified** tubes forming wood — strongest support in trees!

**Worked Example 1 — Distinguishing Vertebrae**
*Problem:* How do you tell a **lumbar vertebra** from a **cervical vertebra** in a practical exam?
*Solution:*
1. **Cervical vertebra** uniquely has **vertebrarterial canals** (two holes flanking the neural canal for vertebral arteries).
2. **Lumbar vertebra** has the **largest, thickest centrum** and wide **transverse processes** (no vertebrarterial canal!).

**Worked Example 2 — Ligament vs Tendon**
*Problem:* A footballer tears the tissue anchoring his calf muscle to his heel bone. Name the tissue type.
*Solution:*
1. **Tendon** (connects **muscle to bone** — specifically the Achilles tendon).`,
    traps: [
      '**Tendon = muscle to bone** (inelastic); **Ligament = bone to bone** (elastic).',
      'Only **cervical vertebrae** possess **vertebrarterial canals** (and **atlas** has NO centrum!).',
      '**Atlas** = nodding **"yes"**; **Axis** (has odontoid peg) = shaking **"no"**.',
    ],
  },

  'syl-ibass-biology-138': {
    title: 'Reproduction in Plants & Animals',
    outline: 'Asexual vs sexual, flower, pollination, fertilisation, menstrual cycle',
    body: `**1. Asexual vs Sexual Reproduction**
• **Asexual:** One parent, **mitosis only**, **no gametes**, offspring are genetically identical **clones** (fast, ideal in stable habitats!). Methods: binary fission (*Amoeba*), budding (*yeast, Hydra*), spore formation (*Rhizopus*), fragmentation (*Spirogyra*), **vegetative propagation** (tubers — yam/potato; rhizomes — ginger; bulbs — onion; corms — cocoyam; runners — sweet potato; cuttings — cassava).
• **Sexual:** Two parents (usually), **meiosis produces haploid gametes**, **fusion (fertilisation)** restores diploid zygote → creates **genetic variation**!

**2. Sexual Reproduction in Flowering Plants**
• **Flower Parts:** **Calyx** (sepals — protect bud), **Corolla** (petals — attract insects), **Androecium** (male **stamens** = filament + **anther** making pollen), **Gynoecium/Pistil** (female **carpels** = **stigma** + style + **ovary** containing **ovules**).
• **Insect- vs Wind-Pollinated Flowers:**
  – **Insect:** Large **brightly coloured scented petals**, **nectar**, sticky/spiky heavy pollen, stigma/anthers enclosed inside.
  – **Wind (maize, grass):** Small dull/no petals, no nectar/scent, **light smooth dry pollen in huge quantities**, **long hanging feathery stigmas** and dangling anthers!
• **Double Fertilisation (unique to Angiosperms):** One male nucleus + egg cell → **diploid zygote (embryo)**; second male nucleus + 2 polar nuclei → **triploid endosperm (food store)**. After fertilisation: **ovule → seed**; **ovary → fruit**; **integuments → testa (seed coat)**.
• **Fruit/Seed Dispersal:** **Wind** (light, wings/pappus — cotton, *Tridax*, dandelion), **Water** (fibrous buoyant — coconut), **Animal** (fleshy edible — mango, tomato; hooks — *Desmodium*), **Explosive/Self** (dry twisting pod — cowpea, okra, pride of Barbados).

**3. Reproduction in Mammals & Menstrual Cycle**
• **Male:** Testes (sperm + testosterone), epididymis, vas deferens, accessory glands (seminal vesicles, prostate), urethra, penis.
• **Female:** Ovaries (ova + **oestrogen/progesterone**), **oviduct / Fallopian tube** (**site of fertilisation!**), **uterus** (**implantation**!), cervix, vagina.
• **28-Day Menstrual Cycle:**
  – **Days 1–5:** **Menstruation** (uterine lining sheds; FSH starts rising).
  – **Days 6–13:** **FSH** stimulates follicle growth → **oestrogen** repairs/thickens uterine lining.
  – **Day 14:** Surge of **LH** triggers **ovulation** (egg released!).
  – **Days 15–28:** Empty follicle becomes **corpus luteum** secreting **progesterone** (maintains thick lining for pregnancy). If no fertilisation, corpus luteum degenerates → progesterone drops → lining sheds!
• **Placenta:** Exchanges **O₂, glucose, amino acids, antibodies** (mother → foetus) and **CO₂, urea** (foetus → mother) **without mixing maternal and foetal blood**!

**Worked Example 1 — Seed & Fruit Origins**
*Problem:* After fertilisation in a mango flower, what do the **ovary wall** and **ovule** become?
*Solution:*
1. **Ovary wall** → **pericarp (fruit wall)**; **Ovule** → **seed**.

**Worked Example 2 — Hormones of the Menstrual Cycle**
*Problem:* Which hormone directly triggers **ovulation** on day 14, and which maintains the thick uterine lining afterwards?
*Solution:*
1. **LH (Luteinising Hormone)** triggers **ovulation**.
2. **Progesterone** (from the corpus luteum) maintains the lining.`,
    traps: [
      'In humans, **fertilisation occurs in the oviduct (Fallopian tube)** — **implantation** occurs in the **uterus**!',
      'Coconut is dispersed by **water** (fibrous husk); ***Tridax*** is dispersed by **wind** (parachute pappus).',
      '**Maternal and foetal blood do NOT mix** inside the placenta — exchange happens purely by diffusion/active transport across thin membranes.',
    ],
  },

  'syl-ibass-biology-139': {
    title: 'Growth, Germination & Cell Division',
    outline: 'Mitosis vs meiosis, epigeal vs hypogeal, auxins, tropisms',
    body: `**1. Cell Division: Mitosis vs Meiosis**
• **Mitosis (Somatic / Body cells):** **1 division → 2 genetically identical diploid (2n) daughter cells**. Used for **growth, tissue repair, replacement, and asexual reproduction**. Stages (**PMAT**): **Prophase** (chromosomes condense, spindle forms), **Metaphase** (line up along **equator**!), **Anaphase** (sister chromatids pull to **opposite poles**!), **Telophase** (nuclear membranes reform; cytokinesis splits cell).
• **Meiosis (Reproductive / Gonad cells):** **2 divisions → 4 genetically DIFFERENT haploid (n) gametes**. **Crossing over** (Prophase I) + independent assortment create **genetic variation** and **halve chromosome number** so fertilisation restores 2n!

**2. Seed Germination**
**Conditions required:** **Water** (activates enzymes & swells seed), **Oxygen** (aerobic respiration for ATP), **Suitable temperature** (enzyme optimum). *(Most seeds do **NOT** need light or soil to germinate!)*
• **Epigeal Germination:** **Hypocotyl elongates**, pulling **cotyledons ABOVE the soil** (turn green & photosynthesise briefly!). Examples: **cowpea, bean, groundnut, castor oil, melon**.
• **Hypogeal Germination:** **Epicotyl elongates**, keeping **cotyledons BELOW the soil**! Examples: **maize, rice, wheat, guinea corn, coconut, oil palm**.

**3. Plant Growth Hormones & Tropisms**
Growth in plants is mostly restricted to **meristems** and measured with an **auxanometer**.
• **Auxins (IAA):** Made at shoot/root tips; move away from light (**shaded side!**).
  – In **SHOOTS**, extra auxin **STIMULATES** cell elongation → shoot bends **TOWARD light** (**positive phototropism**) and **AWAY from gravity** (**negative geotropism**).
  – In **ROOTS**, high auxin **INHIBITS** cell elongation → root bends **DOWNWARD** (**positive geotropism**) and **AWAY from light**!
  – Also control **apical dominance** (terminal bud suppresses side buds — pruning removes tip so bush grows sideways!).
• **Other Hormones:** **Gibberellins** (stem elongation, break seed dormancy), **Cytokinins** (cell division, delay aging), **Abscisic Acid (ABA)** (stress hormone — closes stomata, induces dormancy), **Ethene (Ethylene)** (**fruit ripening!**).

**4. Growth Curves**
Typical growth follows an **S-shaped (sigmoid) curve**: lag phase → exponential (log) phase → decelerating phase → stationary plateau. Arthropods show a **stepped curve** (flat between moults, sharp jumps after **ecdysis**!).

**Worked Example 1 — Auxin in a Horizontal Stem**
*Problem:* A young seedling is laid flat on its side in the dark. Which way do its shoot and root curve, and why?
*Solution:*
1. Gravity pulls **auxin to the lower side** of both shoot and root.
2. **Shoot curves UPWARD** (extra auxin stimulates lower-side growth); **Root curves DOWNWARD** (extra auxin **inhibits** lower-side growth, so upper side grows faster!).

**Worked Example 2 — Mitosis vs Meiosis**
*Problem:* A maize root-tip cell has 20 chromosomes. How many chromosomes are in (a) a leaf cell and (b) a pollen grain?
*Solution:*
1. **(a) Leaf cell** (diploid, mitosis): **20**.
2. **(b) Pollen grain** (haploid, meiosis): **10**.`,
    traps: [
      '**Epigeal** = cotyledons **above** soil (most **dicots**: bean, cowpea); **Hypogeal** = cotyledons **below** soil (most **monocots**: maize, rice).',
      'Sunlight does **NOT** trigger germination in most seeds — the three universal requirements are **water, oxygen, and warmth**.',
      '**High auxin concentration** **stimulates** shoot growth **but inhibits** root growth!',
    ],
  },

  'syl-ibass-biology-140': {
    title: 'Co-ordination, Nervous System, Sense Organs & Hormones',
    outline: 'Neurones, reflex arc, brain, eye & ear defects, endocrine glands',
    body: `**1. Nervous System vs Endocrine (Hormonal) System**
• **Nervous:** Electrical impulses along **neurones**; **very fast**, short-lived, targeted effect.
• **Endocrine:** Chemical **hormones** carried in **blood**; **slower**, longer-lasting, widespread effect.

**2. Neurones, Synapse & Reflex Arc**
Three neurone types: **Sensory** (receptor → CNS), **Relay/Intermediate** (inside CNS), **Motor** (CNS → effector muscle/gland). **Myelin sheath** insulates axons for faster impulse jumping. Between two neurones is a tiny gap (**synapse**); chemicals (**neurotransmitters**, e.g., acetylcholine) carry signals across in **one direction only**.
• **Reflex Action:** Automatic, rapid, protective response bypassing conscious thought! **Reflex arc pathway:** **Stimulus → Receptor → Sensory neurone → Relay neurone (spinal cord) → Motor neurone → Effector (muscle/gland) → Response**.

**3. Parts of the Human Brain**
• **Cerebrum:** Largest; **conscious thought, memory, intelligence, speech, voluntary movement, senses**.
• **Cerebellum:** **Balance, posture, fine muscular co-ordination** (damaged by alcohol!).
• **Medulla Oblongata:** **Involuntary vital functions** — **heartbeat, breathing, swallowing, blood pressure**.
• **Hypothalamus:** Homeostasis (**body temperature, thirst, hunger, ADH control**).
• **Pituitary Gland:** **"Master gland"** — controls other glands (GH, TSH, FSH, LH, ADH).

**4. Eye & Ear (Sense Organs)**
• **Eye:** **Cornea** (refracts light), **Iris** (adjusts pupil size — radial muscles dilate in dim light; circular constrict in bright light!), **Lens** (**accommodation** — ciliary muscles contract + suspensory ligaments slacken → **thick/convex lens** for **NEAR objects**; relax + tighten → **thin lens** for **distant objects**!), **Retina** (**rods** = dim light, black/white; **cones** = bright light, colour; **fovea/yellow spot** = sharpest vision; **blind spot** = no rods/cones!).
  – **Short-sightedness (Myopia):** Eyeball too long / lens too thick → image forms **IN FRONT of retina** → corrected with **CONCAVE (diverging) lens**.
  – **Long-sightedness (Hypermetropia):** Eyeball too short → image forms **BEHIND retina** → corrected with **CONVEX (converging) lens**.
  – **Astigmatism:** Uneven cornea → **cylindrical lens**.
• **Ear:** Outer (pinna, eardrum/tympanum) → Middle (**3 ossicles: malleus, incus, stapes** amplify vibrations + **Eustachian tube** equalises air pressure!) → Inner (**cochlea** = **hearing**; **semicircular canals** = **balance/equilibrium**!).

**5. Key Endocrine Glands & Hormones**
• **Thyroid (Thyroxine):** Controls metabolic rate (iodine needed → lack = **goitre**, low in child = **cretinism**).
• **Pancreas (Islets of Langerhans):** **Insulin** lowers blood glucose (glucose → glycogen in liver; lack = **diabetes mellitus**); **Glucagon** raises blood glucose.
• **Adrenal (Adrenaline):** **"Fight or flight"** — increases heartbeat, breathing, blood glucose, redirects blood to muscles.
• **Gonads:** **Testosterone** (male secondary traits), **Oestrogen/Progesterone** (female cycle/pregnancy).

**Worked Example 1 — Eye Defect Correction**
*Problem:* A student can read his textbook clearly but cannot read the chalkboard clearly. Name his defect and the lens needed.
*Solution:*
1. Can see near, blurry far = **myopia (short-sightedness)** (image focuses **in front of** retina).
2. Corrected with a **concave (diverging) lens**.

**Worked Example 2 — Alcohol Effect**
*Problem:* Which part of the brain is strongly affected when a drunk person staggers and loses balance?
*Solution:*
1. The **cerebellum** (controls posture and muscular co-ordination).`,
    traps: [
      '**Myopia (short-sight)** = image **in front** → **concave** lens; **Hypermetropia** = image **behind** → **convex** lens.',
      '**Cochlea** = **hearing**; **semicircular canals** = **balance**!',
      'To view a **near object**, ciliary muscles **CONTRACT** (suspensory ligaments **slacken**), making the lens **thicker**.',
    ],
  },

  'syl-ibass-biology-141': {
    title: 'Ecological Factors & Measuring Instruments',
    outline: 'Abiotic vs biotic, measuring instruments, limiting factors',
    body: `**1. Fundamental Ecological Levels & Terms**
**Ecology** is the study of relationships between living organisms and their surrounding environment. Memorise the exact hierarchy from smallest to largest:
• **Habitat:** The specific physical place where an organism lives naturally (e.g., freshwater pond, mangrove mudflat, guinea savannah).
• **Population:** All individuals of the **same species** occupying a particular habitat at a given time (e.g., all tilapia in a school pond).
• **Community:** **All populations of different species** living and interacting inside one habitat (tilapia + water lilies + algae + kingfishers + snails!).
• **Ecosystem:** A **self-sustaining community interacting with its non-living (abiotic) environment** (living organisms + water, sunlight, soil, minerals, air!).
• **Biosphere:** The entire zone of Earth (land, water, lower atmosphere) supporting life.
• **Ecological Niche:** Not merely *where* an organism lives, but its **exact functional role** — what it eats, when it is active, what eats it, and how it shapes the habitat! (*Two species occupying the exact same niche cannot coexist indefinitely — Competitive Exclusion Principle!*)

**2. Abiotic vs Biotic Ecological Factors**
• **Abiotic (Non-living Physical & Chemical Factors):**
  – *Climatic:* **Rainfall/water**, **temperature**, **light intensity & day length**, **relative humidity**, **wind speed/direction**, **atmospheric pressure**.
  – *Edaphic (Soil):* **Texture, pH, organic matter (humus), moisture, aeration, mineral ions**.
  – *Aquatic:* **Salinity** (saltiness), **dissolved O₂**, **turbidity (cloudiness)**, **water current**, **pH**, **hydrostatic pressure**.
  – *Topographic:* Altitude, slope angle, aspect (direction slope faces).
• **Biotic (Living Factors):** **Competition**, **predation**, **parasitism**, **mutualism**, **commensalism**, **disease**, **food/mate availability**, and **human activities** (burning, farming, logging).
• **Liebig’s Law of the Minimum (Limiting Factor):** Growth or distribution of an organism is restricted by whichever **essential factor is in shortest supply** (e.g., desert plants are limited by water, deep-ocean algae by light!).

**3. Standard Ecological Measuring & Sampling Instruments (Classic JAMB Table!)**
• **Maximum & Minimum Thermometer:** Highest and lowest air, soil, or water temperature over 24 hrs.
• **Hygrometer (Wet-and-Dry Bulb):** **Relative humidity** (difference between dry & wet bulb readings!).
• **Anemometer:** **Wind speed** (rotating cups!). | **Wind vane:** **Wind direction**!
• **Barometer:** **Atmospheric pressure** (predicts weather!).
• **Rain Gauge:** **Amount of rainfall (mm)** — buried partly in **open ground away from trees/buildings** so interception doesn’t falsify readings!
• **Photometer / Light Meter:** **Light intensity** on land.
• **Secchi Disc:** **Water turbidity / light transparency** (lowered until black-and-white quadrants just vanish!).
• **pH Meter / Universal Indicator:** Soil or water acidity/alkalinity.
• **Salinometer / Hydrometer:** Salt concentration / liquid density.
• **Quadrat (1 m × 1 m frame):** Randomly thrown to sample **sessile plants or slow animals** (snails, barnacles) to compute **population density = total count ÷ total sampled area** and **percentage frequency**!
• **Sweep Net:** Captures flying/grass-dwelling insects. | **Plankton Net:** Fine silk tow-net for microscopic aquatic plankton.
• **Pooter:** Gently sucks tiny delicate insects into a jar using a gauze-guarded mouthpiece (stops swallowing bugs!).
• **Tullgren Funnel:** Extracts **soil invertebrates** using overhead bulb heat/light (animals burrow downward away from light/drying and fall into preservative alcohol!).
• **Clinometer / Slope Meter:** Measures **angle/gradient of land slope**.

**Worked Example 1 — Quadrat Population Estimation**
*Problem:* A student throws a **1 m² quadrat** randomly **5 times** on a **200 m²** school field and counts *Tridax* plants: **6, 10, 14, 8, 12**. Calculate **(a) population density**, **(b) total estimated population**, and **(c) % frequency**.
*Solution:*
1. Total counted = 6 + 10 + 14 + 8 + 12 = **50 plants** across 5 m².
2. **(a) Density** = 50 ÷ 5 = **10 plants/m²**.
3. **(b) Total estimated population** = 10 × 200 m² = **2,000 *Tridax* plants**.
4. **(c) % Frequency** = (5 throws containing *Tridax* ÷ 5 total throws) × 100% = **100%**.

**Worked Example 2 — Matching Instruments to Ecological Factors**
*Problem:* State the exact instrument used to measure: (a) relative humidity, (b) water cloudiness, (c) tiny soil arthropods, and (d) wind direction.
*Solution:*
1. **(a) Hygrometer**; **(b) Secchi disc**; **(c) Tullgren funnel**; **(d) Wind vane**.`,
    traps: [
      '**Hygrometer** measures **relative humidity**; **hydrometer** measures **liquid density** — watch that single letter **g vs d**!',
      '**Anemometer** = wind **speed**; **wind vane** = wind **direction**; **Secchi disc** = water **transparency/turbidity** (NOT pond depth!).',
      'Use a **quadrat** for **plants/stationary organisms** only — use **capture–mark–recapture** for fast-moving animals!',
    ],
  },

  'syl-ibass-biology-142': {
    title: 'Symbiotic & Feeding Interactions',
    outline: 'Mutualism, commensalism, parasitism, food chains, pyramids',
    body: `**1. Symbiotic & Inter-Species Relationships**
• **Mutualism (+ / +):** Both species **benefit**! Classic examples: ***Rhizobium* bacteria in legume root nodules** (fixes N₂ for plant; gets shelter + sugars); **lichen** (fungus + alga); **bees & flowers** (pollination + nectar); **cow & tick-bird/oxpecker**; **cellulose-digesting bacteria** in herbivore rumen; **mycorrhizae** (fungi + roots).
• **Commensalism (+ / 0):** One **benefits**, the other is **unharmed and unhelped**! Examples: **remora fish & shark** (free ride + scraps), **epiphytic orchids/ferns** on tall trees (reach sunlight without tapping host sap), **barnacles on whales**.
• **Parasitism (+ / −):** Parasite **benefits**, host is **harmed**! **Ectoparasites** (outside: tick, louse, flea, mosquito) vs **Endoparasites** (inside: **tapeworm, *Ascaris*, *Plasmodium*, liver fluke**). Plant parasites: **mistletoe** (partial — has green leaves, steals water/minerals), **dodder/*Cuscuta*** (total parasite).
• **Predation (+ / −):** Predator kills and eats prey (lion & antelope). Controls population balance!
• **Competition (− / −):** **Intraspecific** (same species — **fiercest**, identical niche!) vs **Interspecific** (different species).
• **Saprophytism:** Fungi/bacteria decompose **dead organic matter**, recycling nutrients.

**2. Food Chains, Food Webs & Energy Flow**
**Producers (autotrophs) → Primary consumers (herbivores) → Secondary consumers (carnivores) → Tertiary consumers → Decomposers**.
• **Energy flows ONE WAY** from Sun → producers → consumers (**NOT recycled!**). Only **~10%** of energy passes to the next trophic level (~90% is lost as **heat from respiration, movement, egestion, excretion**!). That is why food chains rarely exceed **4–5 links**!
• **Nutrients (C, N, P, H₂O) ARE recycled** continuously by decomposers!

**3. Ecological Pyramids**
• **Pyramid of Numbers:** Count of individuals (can be **inverted** — e.g., 1 giant mango tree feeding 1,000 caterpillars!).
• **Pyramid of Biomass:** Total dry mass of living matter (usually upright; can invert briefly in open oceans where phytoplankton multiply rapidly).
• **Pyramid of Energy:** Energy per unit area per year — **ALWAYS UPRIGHT** (because energy is lost at every single step!).

**Worked Example 1 — 10% Energy Rule**
*Problem:* If grass captures 10,000 kJ of energy, how much reaches a **hawk** (tertiary consumer: grass → locust → lizard → hawk)?
*Solution:*
1. Locust (10%) = 1,000 kJ → Lizard (10%) = 100 kJ → Hawk (10%) = **10 kJ**.

**Worked Example 2 — Epiphyte vs Mistletoe**
*Problem:* Distinguish the relationship of an **orchid** vs **mistletoe** growing on a cocoa tree.
*Solution:*
1. **Orchid** = **commensalism** (only perches on bark for light; makes own food/absorbs rain).
2. **Mistletoe** = **parasitism** (inserts **haustoria** into xylem to steal water & minerals!).`,
    traps: [
      '**Epiphyte (fern/orchid)** = **commensalism**; **Mistletoe/dodder** = **parasitism**.',
      '**Energy** flows **one way** (lost as heat); **matter/nutrients** are **recycled**.',
      'Only the **pyramid of energy** can **NEVER be inverted**!',
    ],
  },

  'syl-ibass-biology-143': {
    title: 'Natural Habitats (Aquatic & Terrestrial)',
    outline: 'Marine, estuarine, freshwater, desert, forest, savannah',
    body: `**1. Aquatic Habitats (Water-Based Ecosystems)**
Water covers over **70% of Earth’s surface**. Aquatic habitats are divided by **salinity (salt content)** into three distinct types:
• **Marine (Saltwater — Oceans & Seas; salinity ~3.5%):**
  – *Characteristics:* High dissolved salts, strong **waves, tides, and currents**, **hydrostatic pressure rises steeply with depth**, temperature drops with depth, light penetrates only the upper **photic (euphotic) zone** (~200 m; supports phytoplankton!), leaving the **aphotic zone** dark and cold!
  – *Zonation:* **Splash zone** (spray only) → **Intertidal / Littoral zone** (exposed at low tide, submerged at high tide — harsh drying & wave pounding!) → **Subtidal / Neritic zone** (rich shallow shelf!) → **Pelagic** (open water) → **Benthic** (ocean floor!).
  – *Adaptations:* **Barnacles & limpets** glue tightly to rocks against waves; **seaweeds** have holdfasts & flexible blades; **sharks/tuna** have streamlined bodies & countershading; **deep-sea fish** produce bioluminescence!
• **Estuarine (Brackish Water — River Mouths & Lagoons, e.g., Niger Delta, Lagos Lagoon):**
  – *Characteristics:* Fresh river water mixes with salty seawater → **fluctuating salinity daily with tides**, calm sheltered murky water, **soft oxygen-poor waterlogged mud**! Serves as a **rich breeding nursery** for juvenile fish, shrimps, and crabs!
  – *Classic Mangrove Adaptations:* **Red mangrove (*Rhizophora*)** develops arching **prop/stilt roots** (anchor against tides!) and **viviparous seedlings** (germinate on parent tree like darts so they stab straight into mud when dropped!). **White mangrove (*Avicennia*)** grows vertical **pneumatophores (breathing roots)** sticking up into air to absorb **O₂** from oxygen-starved mud!
• **Freshwater (Rivers, Streams, Lakes, Ponds; salinity <0.05%):**
  – **Lotic (Flowing — streams, rivers):** Higher O₂, strong current → streamlined fish, suckers/hooks on insect larvae (*Simulium*), rooted plants.
  – **Lentic (Still/Stagnant — ponds, lakes):** Thermal layering, lower O₂ → floating **water lily (*Nymphaea*), *Pistia* (water lettuce), duckweed**, tadpoles, tilapia, mosquitoes!
  – *Osmoregulation Challenge:* Pond water is **hypotonic** to cytoplasm → water rushes constantly *into* cells by osmosis! **Freshwater *Amoeba/Paramecium*** expel excess water continuously using **contractile vacuoles**!

**2. Terrestrial Habitats (Land-Based Ecosystems)**
• **Tropical Rainforest:** Year-round warmth (**25–30 °C**), **heavy rainfall (>2,000 mm/yr)**, high humidity, **5 distinct vertical strata** (**emergents → upper canopy → lower understorey → shrub layer → shaded forest floor**). Highest biodiversity on Earth! Plants show **buttress roots** (*anchorage in shallow tropical soil!*), **drip-tip leaves** (*shed excess rain!*), **lianas** (woody climbers), and **epiphytes** (orchids/ferns perching high for light!).
• **Savannah / Tropical Grassland:** Distinct **wet and dry seasons**, frequent dry-season **bushfires**, **tall grasses + scattered fire-resistant trees** (*baobab, acacia, shea butter* with thick corky bark & deep taproots!). Supports herds of grazers (**antelope, zebra, buffalo**) and fast carnivores (**lion, cheetah, hyena**).
• **Desert (Arid Habitat):** **Rainfall <250 mm/yr**, **extreme diurnal temperature swing** (scorching midday, freezing night!). **Xerophytes** (cacti — spines, succulent stems, sunken stomata, deep/wide roots); **animals** (camel — fat hump, wide feet, concentrated urine; **kangaroo rat** — never drinks free water!; nocturnal burrowing rodents!).
• **Arboreal (Tree-Canopy Habitat):** **Monkeys** (prehensile tails, opposable thumbs), **squirrels, chameleons** (grasping zygodactylous feet!), birds, tree snakes!
• **Marsh / Swamp:** Waterlogged freshwater peat/mud dominated by **raffia palms, papyrus, reeds, frogs, mudskippers, crocodiles**.

**Worked Example 1 — Mangrove Survival in Estuaries**
*Problem:* Explain **two specific root adaptations** and **one seed adaptation** enabling mangroves to thrive in Niger Delta tidal swamps.
*Solution:*
1. **Stilt/prop roots:** Anchor trees solidly in soft shifting mud against tidal waves.
2. **Pneumatophores (breathing roots):** Project upward above anoxic mud to absorb atmospheric **O₂** directly for root respiration.
3. **Viviparous germination:** Seeds germinate *while still attached* to the parent tree, dropping like heavy javelins that stick into mud instead of floating away to sea!

**Worked Example 2 — Osmoregulation Contrast**
*Problem:* Why does a freshwater *Paramecium* pump its contractile vacuole rapidly, whereas a marine *Amoeba* scarcely needs one?
*Solution:*
1. Pond water is **hypotonic** to cytoplasm → water continually enters by **osmosis** (would lyse/burst the cell without constant pumping!). Seawater is roughly **isotonic** with marine cytoplasm, so little net water enters!`,
    traps: [
      '**Estuarine = brackish water** with **fluctuating salinity** (NOT pure freshwater or pure seawater!).',
      '**Lotic** = **flowing** water (rivers/streams); **Lentic** = **stagnant/still** water (ponds/lakes)!',
      'Rainforest **buttress roots** provide **mechanical support in shallow nutrient-poor topsoil** — NOT deep water mining!',
    ],
  },

  'syl-ibass-biology-144': {
    title: 'Local (Nigerian) Biomes & Distributions',
    outline: 'Mangrove, rainforest, Guinea/Sudan/Sahel savannah, montane',
    body: `**1. Climatic Pattern Controlling Nigeria’s Biomes**
A **biome** is a large regional ecological community defined by its **dominant climate and climax vegetation**. Across Nigeria, moisture-bearing **SW Monsoon winds** blow off the Atlantic Ocean while dry dusty **NE Trade winds (Harmattan)** blow off the Sahara. As a result, **annual rainfall drops steadily from SOUTH (>3,000 mm/yr along the coast) to NORTH (<500 mm/yr near Lake Chad)** — arranging Nigeria’s biomes into clear **horizontal east–west belts**! *(Plus highland **montane** islands shaped by altitude!)*

**2. Forest Biomes of Southern Nigeria**
• **Mangrove & Freshwater Swamp Forest (Coastal Belt — Rivers, Bayelsa, Delta, Akwa Ibom, Cross River, Lagos, coastal Ondo):**
  – *Climate & Soil:* **2,500–4,000 mm rain/yr**, tidal **brackish/waterlogged mud**, high humidity (>80%), no real dry season.
  – *Dominant Plants:* **Red & white mangroves (*Rhizophora, Avicennia*), raffia palm, screw pine (*Pandanus*), water hyacinth, floating reeds**.
  – *Animals & Crops:* Mudskippers, oysters, crabs, crocodiles, water birds; **swamp rice, fishing, oil/raffia palm tapping**.
• **Tropical Rainforest (Lowland Humid Belt — Ogun, Oyo South, Osun, Ondo, Edo, Anambra, Enugu, Imo, Abia, Cross River):**
  – *Climate:* **1,500–2,500+ mm rain/yr**, short dry season (2–3 months), **uniformly high temperatures (26–30 °C)**, thick layered canopy!
  – *Dominant Trees:* **Iroko (*Milicia*), African mahogany (*Khaya*), obeche, ebony, afara, sapele** (major timber belt!).
  – *Animals & Cash Crops:* Monkeys, chimpanzees, duikers, hornbills, pythons, pangolins; **cocoa, oil palm, rubber, kola nut, plantain, cocoyam, cassava**.

**3. Savannah Biomes (~80% of Nigeria’s Land Area!)**
• **Guinea Savannah — Southern & Northern (**LARGEST biome in Nigeria!** Kwara, Kogi, Oyo North, Benue, Nasarawa, Plateau, Niger, Kaduna, Adamawa, Taraba):**
  – *Climate:* **1,000–1,500 mm rain/yr**, 4–5 dry months.
  – *Vegetation:* **Tall dense elephant grass (*Pennisetum*)** (up to 3 m tall!) + scattered **broad-leaved fire-resistant trees**: **shea butter (*Vitellaria*), locust bean (*Parkia biglobosa*), *Isoberlinia*, silk cotton, *Daniellia***.
  – *Animals & Crops:* Antelopes, baboons, lions, monkeys, termites; Nigeria’s **food basket** (**yam, maize, cassava, soybean, benniseed, citrus**)!
• **Sudan Savannah (Kano, Sokoto, Katsina, Zamfara, Kebbi, Jigawa, Bauchi, Gombe):**
  – *Climate:* **600–1,000 mm rain/yr**, long dry season (6–7 months), harsh Harmattan!
  – *Vegetation:* Shorter **feathery grasses** + fewer drought-hardy trees: **baobab (*Adansonia digitata* — swollen water-storing trunk!), tamarind, dumpalm, acacia, neem**.
  – *Economy:* **Groundnut, cotton, sorghum, millet, onion, tomatoes**, plus **dense cattle, sheep, goat & leather** hubs (**low tsetse fly!**).
• **Sahel Savannah (Extreme NE — Borno, Yobe):**
  – *Climate:* **<500 mm rain/yr**, **8–9 months dry season**, semi-arid sandy soils!
  – *Vegetation:* Sparse thorny shrubs & tussock grasses (**acacia, gum arabic, date palm, *Commiphora***).
  – *Animals & Crops:* **Camels, desert goats, ostriches, gazelles**; hardy **millet** & oasis irrigated farming!

**4. Montane Biome (Highland Plateaus)**
• **Locations:** **Jos Plateau (Plateau State)**, **Mambilla Plateau (Taraba)**, **Obudu Plateau (Cross River)**.
• **Conditions:** High elevation (**1,200–1,800+ m**) brings **cool temperate-like temperatures (15–22 °C)**, rocky rolling grasslands, and mountain gallery forests — uniquely supporting **temperate crops**: **Irish potato, tea, coffee, carrots, strawberries, and exotic dairy cattle**!

**Worked Example 1 — Ordering Nigerian Biomes South → North**
*Problem:* Arrange these biomes strictly from the **Atlantic coast northward to Lake Chad**: Guinea savannah, Mangrove swamp, Sahel savannah, Tropical rainforest, Sudan savannah.
*Solution:*
1. **Mangrove swamp → Tropical rainforest → Guinea savannah → Sudan savannah → Sahel savannah**.

**Worked Example 2 — Matching Crops & Iconic Trees to Biomes**
*Problem:* Identify the exact Nigerian biome matching: **(a) Baobab + groundnut**, **(b) Tall elephant grass + shea butter + yam**, **(c) Tea + Irish potato**, **(d) Cocoa + iroko**.
*Solution:*
1. **(a)** **Sudan savannah**; **(b)** **Guinea savannah**; **(c)** **Montane biome** (Mambilla/Jos); **(d)** **Tropical rainforest**.`,
    traps: [
      '**Guinea Savannah** is the **LARGEST (broadest) biome in Nigeria** — NOT Tropical Rainforest!',
      '**Baobab** (massive water-storing trunk) is iconic of **Sudan savannah**; **locust bean & shea butter + tall elephant grass** mark **Guinea savannah**!',
      '**Montane** crops (**Irish potato, tea**) grow on **Jos, Mambilla, and Obudu Plateaus** due to **altitude cooling**, not latitude!',
    ],
  },
};
