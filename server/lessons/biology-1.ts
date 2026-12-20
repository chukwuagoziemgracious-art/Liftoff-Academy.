import type { AuthoredLesson } from './types.ts';

export const BIOLOGY_PART_1: Record<string, AuthoredLesson> = {
  'syl-ibass-biology-128': {
    title: 'Evolution & Classification Across Living Kingdoms',
    outline: 'Binomial system, 5 kingdoms, plant & animal phyla',
    body: `**1. Taxonomy & Binomial Nomenclature**
Classification (taxonomy) groups living organisms based on shared structural, physiological, and genetic similarities to show evolutionary relationships. **Carolus Linnaeus** introduced **binomial nomenclature**, giving every organism a unique two-part **Latinised scientific name**: **Genus** (capitalised) + **species** (lowercase), written in *italics* or underlined separately (e.g., ***Homo sapiens***, ***Zea mays***, ***Mangifera indica***).
• **Taxonomic Hierarchy (largest → smallest):** **Kingdom → Phylum (Division for plants) → Class → Order → Family → Genus → Species** *(Mnemonic: King Philip Came Over For Good Soup)*. Only members of the same **species** can interbreed naturally to produce **fertile offspring**.

**2. The Five Kingdoms of Life (Whittaker’s System)**
• **Kingdom Monera (Prokaryotes):** Unicellular, **no membrane-bound nucleus** (naked circular DNA in nucleoid), **no membrane-bound organelles** (no mitochondria/chloroplasts). Reproduce by **binary fission**. Examples: **Bacteria** (e.g., *E. coli*, *Rhizobium*) and **blue-green algae (cyanobacteria)**.
• **Kingdom Protista (Protoctista):** Mostly unicellular **eukaryotes** (true nucleus + organelles). Includes **protozoa** (animal-like: ***Amoeba*** moves by pseudopodia; ***Paramecium*** by cilia; ***Plasmodium*** causes malaria; ***Trypanosoma*** causes sleeping sickness) and **algae/flagellates** (plant-like: ***Euglena*** — mixotrophic: has **chloroplasts + eyespot + flagellum**; ***Spirogyra*** — filamentous).
• **Kingdom Fungi:** Eukaryotic, **non-photosynthetic (heterotrophic — saprophytic or parasitic)**, **cell wall made of CHITIN** (NOT cellulose!), store food as **glycogen**, body built of thread-like **hyphae** forming a **mycelium**. Reproduce by **spores**. Examples: **Rhizopus (bread mould)**, **mushroom**, **yeast** (unicellular, buds!).
• **Kingdom Plantae:** Multicellular eukaryotes, **autotrophic (chlorophyll)**, **cellulose cell wall**, store **starch**. Four progressive groups showing **evolution from aquatic to terrestrial life**:
  1. **Thallophyta (Algae):** Simple body (**thallus** — no true roots, stems, or leaves), mostly aquatic.
  2. **Bryophyta (Mosses & Liverworts):** First land colonists; **no vascular tissue (xylem/phloem)**, **no true roots** (use **rhizoids**), **need water for fertilisation** (swimming sperm), dominant **gametophyte**.
  3. **Pteridophyta (Ferns):** True roots, stems (**rhizome**), and leaves (**fronds**); **vascular tissue present**, **NO seeds or flowers** (reproduce by **spores** inside sori); still need water for fertilisation!
  4. **Spermatophyta (Seed Plants):** Produce **seeds** (no water needed for fertilisation!). Divided into **Gymnosperms** (*naked seeds* in cones, needle leaves, e.g., **pine, cycad**) and **Angiosperms** (*flowering plants*, seeds enclosed in **fruits**!).
     – **Monocots:** 1 cotyledon, **parallel veins**, **fibrous roots**, flower parts in **3s**, scattered vascular bundles (maize, rice, grass, oil palm).
     – **Dicots:** 2 cotyledons, **net/reticulate veins**, **taproot**, flower parts in **4s/5s**, vascular bundles in a **ring** (bean, mango, hibiscus).
• **Kingdom Animalia:** Multicellular heterotrophs, **NO cell wall**, store glycogen.
  – **Invertebrates:** **Porifera** (sponges — asymmetric, pores), **Cnidaria/Coelenterata** (*Hydra*, jellyfish — radial symmetry, stinging cells/cnidoblasts, **diploblastic**), **Platyhelminthes** (flatworms — *Taenia* tapeworm, *Fasciola* liver fluke, **acoelomate**, bilateral, **triploblastic**), **Nematoda** (roundworms — *Ascaris*, *Wuchereria*, pseudocoelomate), **Annelida** (segmented worms — **earthworm, leech**, true coelom, chaetae), **Mollusca** (snail, octopus — soft unsegmented body, muscular foot, mantle, often shell), **Arthropoda** (**largest phylum!** jointed legs, **chitin exoskeleton**, open circulation — classes: **Insects** 3 body parts/6 legs; **Arachnids** spider/scorpion 2 parts/8 legs; **Crustaceans** crab/prawn 10+ legs; **Myriapods** centipede/millipede), **Echinodermata** (starfish — marine, pentaradial, spiny skin).
  – **Vertebrates (Chordata):** Dorsal hollow nerve cord + notochord → **Pisces** (fish — scales, gills, 2-chambered heart, cold-blooded), **Amphibia** (frog/toad — moist skin, gills → lungs, 3-chambered heart, **cold-blooded**), **Reptilia** (lizard/snake/crocodile — dry scaly skin, shelled eggs, 3-chambered heart except **crocodile = 4!**), **Aves** (birds — **feathers**, hollow bones, 4-chambered heart, **warm-blooded/homoiothermic**), **Mammalia** (**hair/fur**, **mammary glands**, diaphragm, heterodont teeth, 4-chambered heart, **warm-blooded**).

**Worked Example 1 — Distinguishing Monocots vs Dicots**
*Problem:* A maize plant and a cowpea plant are uprooted. Give three visible differences between them.
*Solution:*
1. **Roots:** Maize = **fibrous**; Cowpea = **taproot**.
2. **Leaf venation:** Maize = **parallel**; Cowpea = **net (reticulate)**.
3. **Cotyledons:** Maize = **1** (monocot); Cowpea = **2** (dicot).

**Worked Example 2 — Kingdom Classification**
*Problem:* Explain why **fungi** are placed in their own kingdom instead of Kingdom Plantae.
*Solution:*
1. Fungi **lack chlorophyll** (cannot photosynthesise — heterotrophic).
2. Their cell walls contain **chitin**, not cellulose.
3. They store food as **glycogen**, not starch.`,
    traps: [
      '**Euglena** shows BOTH plant traits (chloroplasts, paramylum starch) AND animal traits (flagellum, gullet, eyespot, no cell wall).',
      'Fungal cell walls = **chitin** (same material as **arthropod exoskeletons**!), NOT cellulose.',
      'Among vertebrates, **crocodiles** (reptiles) uniquely have a **4-chambered heart**; only **birds and mammals** are **warm-blooded (homoiothermic)**.',
    ],
  },

  'syl-ibass-biology-129': {
    title: 'Structural, Functional & Behavioural Adaptations',
    outline: 'Xerophytes, hydrophytes, parasites, birds, mammals, teeth',
    body: `**1. Meaning of Adaptation**
An **adaptation** is any inherited feature that increases an organism’s chance of **survival and reproduction** in its specific habitat. Adaptations fall into three categories:
• **Structural (Morphological):** Physical body parts (e.g., cactus spines, fish gills, bird beaks, webbed feet).
• **Functional (Physiological):** Internal body processes (e.g., desert kangaroo rat producing concentrated urine, camel storing fat in hump, snakes producing venom, sweating in mammals).
• **Behavioural:** Actions/habits (e.g., **aestivation** in lungfish/snails during dry seasons, **hibernation** in cold winters, nocturnal hunting in owls/bats, migration of birds, lizards basking in morning sun).

**2. Adaptations of Plants to Water Availability**
• **Xerophytes (Dry/Desert Plants — e.g., Cactus, *Opuntia*, *Aloe*, Acacia):**
  – Leaves reduced to **spines/thorns** (lowers transpiration & deters browsers!).
  – Thick **waxy cuticle** and **sunken stomata** (open only at **night** in CAM plants like cactus!).
  – Thick **fleshy succulent stems** that store water and perform photosynthesis.
  – **Deep taproot** (reach water table) OR wide **shallow fibrous roots** (capture brief rain).
• **Hydrophytes (Aquatic Plants — e.g., Water lily, *Pistia*, *Elodea*, *Ceratophyllum*):**
  – Extensive **aerenchyma (air spaces)** in stems/leaves for **buoyancy** and **gas exchange**.
  – **Poorly developed xylem/roots** (water absorbed through whole submerged surface!).
  – **Thin/no cuticle** on submerged leaves; floating leaves (water lily) have **stomata ONLY on the upper surface**!
  – Flexible ribbon-like stems resist tearing by water currents.
• **Mesophytes (Moderate moisture — mango, maize, hibiscus):** Well-developed xylem, broad leaves, stomata mostly on lower epidermis, shed leaves in dry season (deciduous).

**3. Parasitic Adaptations (e.g., Tapeworm *Taenia*, Mistletoe)**
• **Tapeworm (*Taenia*):** Flattened ribbon body (**large surface area** to absorb digested food directly — **no gut needed!**), **hooks and suckers** on scolex to anchor to host intestine, **thick cuticle** resisting host digestive enzymes, **anaerobic respiration**, **hermaphroditic** producing millions of eggs!

**4. Bird Beaks & Feet + Mammalian Dentition**
• **Beaks:** Seed-crusher = short thick cone (**weaver bird**); Flesh-tearer = sharp hooked (**eagle/hawk**); Nectar-sipper = long slender curved (**sunbird**); Mud-filterer = broad flat serrated (**duck**); Fish-catcher = long pointed (**heron/kingfisher**).
• **Feet:** Webbed (duck — swimming); Talons (eagle — gripping prey); Long slender toes (heron — wading); Grasping (2 forward, 2 back — woodpecker/parrot).
• **Teeth (Dental Formula = half upper / half lower):**
  – **Human (adult):** I 2/2, C 1/1, PM 2/2, M 3/3 = **32**.
  – **Herbivore (cow/rabbit):** Large **diastema** (gap replacing canines in rabbit/rat), broad **flat ridged molars/premolars** for grinding cellulose, **open-rooted** continuously growing incisors.
  – **Carnivore (dog/lion):** Sharp **pointed canines** for tearing, **carnassial teeth** (last upper PM + first lower M) acting like scissors to slice flesh and crack bones!

**Worked Example 1 — Explaining Cactus Adaptations**
*Problem:* State two structural adaptations enabling a cactus to survive in the Sahara Desert.
*Solution:*
1. Leaves reduced to **spines** sharply cut surface area for **transpiration** and deter herbivores.
2. Swollen **green succulent stem** stores water and takes over **photosynthesis**.

**Worked Example 2 — Dental Formula Calculation**
*Problem:* A mammal has dental formula I 3/3, C 1/1, PM 4/4, M 2/3. How many total teeth does it have?
*Solution:*
1. Half upper = 3+1+4+2 = **10**; Half lower = 3+1+4+3 = **11**.
2. Full mouth = 2 × (10 + 11) = **42 teeth** (typical dog!).`,
    traps: [
      'Floating hydrophyte leaves (water lily) have **stomata on the UPPER epidermis**, whereas terrestrial dicot leaves have most stomata on the **LOWER epidermis**!',
      'Always **multiply the dental formula sum by 2** to get total teeth — it only shows **one side (half)** of the jaws.',
      '**Aestivation** = dormancy during **hot dry season** (lungfish/snails); **Hibernation** = dormancy during **cold winter**.',
    ],
  },

  'syl-ibass-biology-130': {
    title: 'Adaptive Colouration & Survival Functions',
    outline: 'Camouflage, warning colouration, mimicry, countershading, display',
    body: `**1. Meaning & Evolutionary Importance of Adaptive Colouration**
**Adaptive colouration** is the evolved colour, shade, or surface pattern of an organism that directly increases its **survival and reproductive success** in its habitat. Rather than being decorative, colours are shaped by **natural selection** to serve four vital biological functions: **(1) concealing prey from predators**, **(2) allowing predators to ambush prey**, **(3) advertising danger or toxicity**, **(4) regulating body temperature (melanin absorption vs reflection)**, and **(5) attracting mates or defending territory**.

**2. Major Types of Adaptive Colouration**
• **Cryptic Colouration (Camouflage / Concealing Colouration):** The organism’s colour and texture closely match its resting background so predators or prey fail to detect it.
  – *Examples:* Green **grasshoppers, praying mantises, and caterpillars** resting on green leaves; **stick insects** mimicking dry twigs; **leaf insects** with vein-like wings; **flounder/plaice** matching seabed sand.
  – **Active Colour Change:** **Chameleons, octopuses, squids, and tree frogs** rapidly shift colour by expanding or contracting specialised pigment-containing skin cells called **chromatophores** (controlled by hormones and nerve impulses in response to background, temperature, and mood!).
• **Disruptive Colouration:** Bold high-contrast stripes, bands, spots, or blotches that **break up the continuous outline of the body**, preventing a predator’s brain from locking onto its true shape or size — especially effective when animals move together in a herd!
  – *Examples:* **Zebra** black-and-white stripes (*dazzles lions mid-chase!*), **leopard and cheetah** spots (dappled savannah shade), **tiger** stripes in tall grass, **giraffe** reticulated patches.
• **Countershading (Obliterative Shading):** Possessing a **dark upper (dorsal) surface** and a **pale/silvery lower (ventral) surface**. Natural sunlight illuminates the top brightly and throws the underside into shadow; countershading **cancels out that 3D shadow**, flattening the animal visually!
  – *In water:* A hawk or fish looking **down** sees the dark dorsal back blend into dark mud/deep water; a predator looking **up** sees the pale belly blend against the bright sunlit sky!
  – *Examples:* **Tilapia, mackerel, sharks, tuna, whales, frogs, penguins**.
• **Warning (Aposematic) Colouration:** Bold, unmistakable, high-contrast colours (**bright red, yellow, orange paired with black**) that **deliberately advertise danger** — poison, venom, stings, spines, or foul taste. Predators only need one painful encounter to remember and avoid that pattern for life!
  – *Examples:* **Wasps and honeybees** (yellow/black bands), **poison dart frogs**, **monarch butterflies** (toxic milkweed diet!), **coral snakes**, **ladybird beetles**, **skunks** (black/white).
• **Mimicry (Resembling Another Species for Protection):**
  – **Batesian Mimicry:** A **completely harmless, edible mimic** evolves to resemble a **genuinely dangerous or toxic model**, fooling predators into leaving it alone! *(Model MUST outnumber mimic so predators keep learning the danger!)* Examples: **hoverfly** mimicking a stinging **wasp**; harmless **milk/king snake** mimicking the venomous **coral snake**.
  – **Müllerian Mimicry:** **Two or more genuinely harmful/distasteful species** converge on the **same warning colouration** so predators only need to learn *one* warning signal (mutual protection!). Examples: different species of stinging **wasps, hornets, and bees**; toxic **monarch and viceroy** butterflies.
• **Flash (Startle / Deimatic) Colouration:** Resting quietly camouflaged, then **suddenly flashing hidden bright eye-spots or coloured underwings** when disturbed to momentarily **startle a predator** and buy precious seconds to flee! Examples: **peacock butterfly, hawkmoth, grasshopper hindwings, owl butterflies**.
• **Courtship & Territorial Display Colouration:** Conspicuous bright pigments — usually in **males** during breeding season — signal vigour, health, and dominance to attract females and warn off rival males (e.g., **male agama lizard’s fiery orange head**, **peacock train**, **male weaver bird’s golden plumage**).

**Worked Example 1 — Countershading in Aquatic Animals**
*Problem:* Explain precisely how a tilapia’s dark greyish back and silvery-white belly reduce predation from both birds and larger fish.
*Solution:*
1. This pattern is **countershading**.
2. A **kingfisher/hawk looking downward** sees the dark dorsal back blend against the **dark pond bed**.
3. A **large carnivorous fish looking upward** sees the pale silvery belly blend into the **bright sunlit water surface**.

**Worked Example 2 — Distinguishing Batesian vs Müllerian Mimicry**
*Problem:* Compare a harmless yellow-striped **hoverfly** resembling a wasp with **two stinging species of wasp** that share identical yellow-black stripes.
*Solution:*
1. **Hoverfly → Wasp** is **Batesian mimicry** (harmless mimic gains free protection from a toxic model).
2. **Stinging Wasp A → Stinging Wasp B** is **Müllerian mimicry** (both species are harmful and reinforce the same warning lesson to predators!).`,
    traps: [
      'A **male agama lizard’s bright orange head** is **courtship/territorial display colouration**, NOT camouflage or warning toxicity.',
      '**Countershading** = **dark dorsal (top) + pale ventral (bottom)** surface — classic for fish, penguins, and sharks.',
      '**Warning (aposematic) colouration** makes prey **conspicuous (easy to spot)**, NOT hidden!',
    ],
  },

  'syl-ibass-biology-131': {
    title: 'Nutrition, Enzymes & Digestive Systems',
    outline: 'Autotrophic/heterotrophic, food tests, enzymes, human digestion',
    body: `**1. Modes of Nutrition**
• **Autotrophic:** Organisms make organic food from simple inorganic substances — **Photosynthetic** (green plants, algae: **6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**; light stage in **grana** splits water [photolysis] → O₂ + ATP + NADPH; dark stage/Calvin cycle in **stroma** fixes CO₂ → glucose!) or **Chemosynthetic** (nitrifying bacteria *Nitrosomonas/Nitrobacter*).
• **Heterotrophic:** Depend on pre-made organic food — **Holozoic** (ingest & digest: humans, lion), **Saprophytic** (feed on dead decaying matter: fungi, bacteria), **Parasitic** (feed on living host: tapeworm, dodder), **Symbiotic/Mutualistic** (*Rhizobium* in legumes).
• **Carnivorous/Insectivorous Plants** (pitcher plant, Venus flytrap, sundew): Grow in **nitrogen-poor bog soils**; trap insects specifically to supplement **nitrates/amino acids** (still photosynthesise!).

**2. Six Classes of Food & Standard Food Tests**
• **Carbohydrates** (energy — 17 kJ/g; starch, glycogen, glucose):
  – **Starch test:** Add **iodine solution** → **blue-black**.
  – **Reducing sugar** (glucose, maltose, lactose): Add **Benedict’s/Fehling’s solution + heat** → blue → green → yellow → **brick-red precipitate**.
  – **Non-reducing sugar** (sucrose): Boil with **dilute HCl** first (hydrolyses), neutralise with NaHCO₃, then Benedict’s + heat → **brick-red**.
• **Proteins** (growth & repair; amino acids; deficiency = **kwashiorkor**): **Biuret test** (NaOH + dilute CuSO₄) → **violet/purple** (or **Millon’s test** → brick-red precipitate on heating).
• **Fats & Oils / Lipids** (energy store — 38 kJ/g, insulation, membranes): **Sudan III** → **red ring/stain**; **Translucent spot test** on paper → greasy permanent translucent mark.
• **Vitamins** (deficiencies: **A** night blindness; **B₁** beriberi; **B₃** pellagra; **C** scurvy [bleeding gums]; **D** rickets [soft bent bones]; **K** poor blood clotting).
• **Mineral Salts** (**Fe** anaemia/haemoglobin; **I** goitre/thyroxine; **Ca/P** rickets/teeth/clotting; **Na/K** nerve impulses).
• **Water & Roughage (Fibre):** Prevents constipation and aids peristalsis.

**3. Properties of Enzymes**
Biological catalysts (**proteins**) that speed up reactions by **lowering activation energy**:
• **Substrate-specific** ("lock and key" model — active site matches one substrate).
• Sensitive to **temperature** (human optimum ~**37 °C**; **denatured** permanently above ~60 °C — active site loses shape!).
• Sensitive to **pH** (pepsin = **pH 2**; salivary amylase = **pH 6.8–7**; trypsin/pancreatic amylase = **pH 8**!).
• **Reusable** (unchanged after reaction); reversible; work in tiny amounts.

**4. Human Alimentary Canal & Enzymes**
1. **Mouth:** **Salivary amylase (ptyalin)** → starch → **maltose** (slightly alkaline/neutral).
2. **Stomach:** Gastric juice — **HCl** (kills germs, activates pepsinogen → pepsin, gives pH 2) + **Pepsin** (protein → peptides/peptones) + **Rennin** (curdles milk protein *casein* in babies).
3. **Duodenum (First part of Small Intestine):**
   – **Bile** (made in **liver**, stored in **gall bladder** — **NO enzymes!**): **emulsifies fats** (large globules → tiny droplets) and **neutralises acidic chyme**.
   – **Pancreatic juice:** **Amylase** (starch → maltose), **Trypsin** (proteins/peptones → polypeptides), **Lipase** (fats → **fatty acids + glycerol**).
4. **Ileum:** **Erepsin/peptidases** (peptides → **amino acids**), **Maltase** (maltose → glucose), **Sucrase**, **Lactase**. **Villi** (1-cell thick wall, dense capillaries + central **lacteal** for fatty acids/glycerol, microvilli) absorb digested food!
5. **Large Intestine (Colon):** Absorbs **water and mineral salts**; faeces stored in rectum.
*(Note: **Deamination** — removing excess amino acid NH₂ to form **urea** — occurs in the **LIVER**, NOT kidneys!)*

**Worked Example 1 — Bile Function**
*Problem:* Does bile chemically digest fats? Explain what happens if the bile duct is blocked.
*Solution:*
1. **No** — bile contains **no enzymes**. It **emulsifies** fats physically, increasing surface area for **pancreatic lipase**.
2. Blocking the bile duct slows fat digestion, causes pale greasy stools, and leads to **jaundice** (yellow skin/eyes from bilirubin build-up).

**Worked Example 2 — Testing for Sucrose**
*Problem:* A student heats cane sugar (sucrose) with Benedict’s solution and it stays blue. Why?
*Solution:*
1. **Sucrose is a non-reducing sugar.** It must first be **hydrolysed by boiling with dilute HCl**, neutralised with NaHCO₃, and then reheated with Benedict’s to turn **brick-red**.`,
    traps: [
      '**Bile** is produced by the **liver** (NOT gall bladder!) and contains **no enzymes**.',
      '**Pepsin** works at **pH 2** (stomach); **trypsin** works at **pH 8** (duodenum) — both digest proteins!',
      'Fatty acids and glycerol enter the **lacteal (lymphatic system)**, whereas glucose and amino acids enter **blood capillaries** inside each villus.',
    ],
  },

  'syl-ibass-biology-132': {
    title: 'Internal Structure of a Flowering Plant',
    outline: 'Tissues, dicot vs monocot stem/root, leaf cross-section, secondary growth',
    body: `**1. Plant Tissue Types**
• **Meristematic Tissue:** Actively dividing unspecialised cells at **root/shoot tips (apical meristem → primary length growth)** and **cambium (lateral meristem → secondary girth/thickness growth)**.
• **Dermal Tissue:** **Epidermis** covered by waterproof **cuticle** (reduces water loss), with **guard cells** flanking **stomata** for gas exchange.
• **Ground Tissue:** **Parenchyma** (thin-walled, stores food/water, photosynthesis in mesophyll), **Collenchyma** (unevenly thickened cellulose corners — **flexible support** in young stems/petioles), **Sclerenchyma** (**thick dead lignified walls** — fibres & stone cells, rigid mechanical strength).
• **Vascular Tissue:** **Xylem** (dead hollow lignified vessels + tracheids — transports **water & mineral salts** upward + mechanical support) and **Phloem** (living **sieve tubes + companion cells** — **translocates** organic food like **sucrose** both upward and downward!).

**2. Comparing Dicot vs Monocot Internal Anatomy**
• **Dicot Root:** Star-shaped **xylem in the centre** with phloem patches between the arms; **wide cortex**; single endodermis (Casparian strip); **pericycle** (origin of lateral roots).
• **Monocot Root:** Ring of alternating xylem & phloem surrounding a **large central pith**.
• **Dicot Stem:** Vascular bundles arranged in a **neat ring** around a central **pith**; **cambium present** between xylem (inner) and phloem (outer) → **capable of secondary thickening**!
• **Monocot Stem:** Vascular bundles **scattered randomly** throughout ground tissue; **NO cambium** (no secondary growth!).

**3. Internal Structure of a Dicot Leaf**
From upper to lower surface:
1. **Waxy Cuticle** (waterproof, transparent).
2. **Upper Epidermis** (single layer, **no chloroplasts** except guard cells).
3. **Palisade Mesophyll** (tall tightly packed cylindrical cells **packed with chloroplasts** — main site of **photosynthesis**!).
4. **Spongy Mesophyll** (loosely packed irregular cells with **large air spaces** for rapid CO₂/O₂ diffusion + **vascular bundles/veins**).
5. **Lower Epidermis** (contains most **stomata**, each controlled by **two bean-shaped guard cells** with chloroplasts!).

**4. Secondary Growth (Woody Dicots)**
Vascular **cambium** divides inward to form **secondary xylem (wood)** and outward to form **secondary phloem**; cork cambium forms protective **bark**. Seasonal growth creates **annual rings** (one light spring ring + one dark dry/autumn ring = **1 year** — count rings to estimate tree age!).

**Worked Example 1 — Identifying Stem vs Root**
*Problem:* Under a microscope, a slide shows a ring of vascular bundles with xylem inside, cambium in the middle, and phloem outside. Identify the organ and plant group.
*Solution:*
1. Ring arrangement + cambium = **dicot stem** (roots have alternating central bundles; monocot stems have scattered bundles without cambium).

**Worked Example 2 — Ringing (Girdling) Experiment**
*Problem:* A ring of bark (including phloem) is cut off a tree trunk while xylem remains intact. What happens above and below the ring?
*Solution:*
1. **Sugars from leaves accumulate above the ring**, causing the stem above the cut to **swell**, while **roots below starve** and eventually die (leaves stay green for a while because **xylem** still supplies water!).`,
    traps: [
      '**Xylem** is **dead and lignified** (water upward only); **phloem** is **living** (sucrose **both ways**).',
      'In **dicot stems**, xylem lies **toward the centre (inner)** and phloem lies **toward the outside (outer)**.',
      'Only **dicots and gymnosperms** have **vascular cambium** for secondary thickening; **monocots** lack cambium.',
    ],
  },

  'syl-ibass-biology-134': {
    title: 'Transport in Plants & Animals',
    outline: 'Heart, vessels, blood cells, ABO/Rh, xylem, transpiration, translocation',
    body: `**1. Mammalian Circulatory System (Double & Closed)**
Blood stays inside vessels (**closed**) and passes through the **heart TWICE** per complete circuit:
• **Pulmonary Circuit:** Right ventricle → **pulmonary artery** (deoxygenated!) → lungs → **pulmonary vein** (oxygenated!) → Left atrium.
• **Systemic Circuit:** Left ventricle (**thickest muscular wall!** — pumps to entire body!) → **aorta** → body tissues → **vena cava** → Right atrium.
• **Valves prevent backflow:** **Tricuspid** (right AV), **Bicuspid/Mitral** (left AV), **Semilunar valves** (base of aorta & pulmonary artery). Heartbeat sound *"lub-dub"* comes from **valves slamming shut**!

**2. Blood Vessels & Blood Composition**
• **Arteries:** Thick muscular elastic walls, **narrow lumen**, **no valves** (except semilunar at heart), high pressure, carry blood **away from heart** (pulsatile).
• **Veins:** Thinner walls, **wide lumen**, **pocket valves present**, low pressure, carry blood **toward heart**.
• **Capillaries:** **1-cell-thick** walls for rapid exchange of O₂, CO₂, glucose, and urea.
• **Blood (55% plasma, 45% cells):**
  – **Plasma:** Water, proteins (albumin, fibrinogen), glucose, hormones, urea, CO₂.
  – **Red Blood Cells (Erythrocytes):** **Biconcave discs**, **no nucleus**, contain **haemoglobin** (iron pigment carrying O₂ as **oxyhaemoglobin**); made in **bone marrow**, destroyed in liver/spleen (~120 days).
  – **White Blood Cells (Leucocytes):** Nucleated; defend against pathogens (**phagocytes** engulf germs; **lymphocytes** make **antibodies**).
  – **Platelets (Thrombocytes):** Cell fragments triggering **blood clotting** (**prothrombin → thrombin** [needs **Ca²⁺ & Vit. K**] → **fibrinogen → insoluble fibrin mesh**!).

**3. Transport in Plants**
• **Water Uptake & Xylem Transport:** Water enters root hairs by **osmosis** down a water potential gradient → crosses cortex → xylem → rises via **transpiration pull** (driven by evaporation through stomata), **cohesion-tension** (H-bonds between water molecules), **adhesion** to xylem walls, and minor **root pressure**.
• **Transpiration:** Loss of water vapour from aerial parts (mostly **stomata**). Measured with a **potometer**! Increased by **high temperature, wind, bright light, low humidity**. Essential for cooling, pulling water, and distributing mineral ions.
• **Translocation:** Active transport of **sucrose & amino acids** in **phloem** from **source** (leaves) to **sink** (roots, fruits, growing tips).

**Worked Example 1 — Pulmonary Vessels**
*Problem:* Which artery carries **deoxygenated** blood and which vein carries **oxygenated** blood?
*Solution:*
1. **Pulmonary artery** carries **deoxygenated** blood (heart → lungs).
2. **Pulmonary vein** carries **oxygenated** blood (lungs → heart).

**Worked Example 2 — Factor Affecting Transpiration**
*Problem:* Explain why a potted plant loses water much faster on a hot windy afternoon than in a humid dark room.
*Solution:*
1. **Light** opens stomata; **heat** speeds evaporation; **wind** blows away the humid boundary layer, maintaining a **steep diffusion gradient**.`,
    traps: [
      '**Arteries** are defined by pumping **away from the heart**, NOT by carrying oxygenated blood (**pulmonary & umbilical arteries** carry deoxygenated blood!).',
      'The **left ventricle** has a much thicker wall than the right ventricle because it pumps blood **to the entire body** against much higher resistance.',
      'A **potometer** technically measures **rate of water uptake**, not exact transpiration (a tiny fraction is used in photosynthesis/turgor!).',
    ],
  },

  'syl-ibass-biology-135': {
    title: 'Respiration: Aerobic, Anaerobic & Gas Exchange',
    outline: 'ATP, aerobic vs anaerobic, breathing mechanism, gills & stomata',
    body: `**1. Cellular Respiration vs Breathing (Ventilation)**
Students frequently confuse these two distinct biological processes:
• **Breathing (External Ventilation):** The **physical, mechanical movement of air or water** into and out of respiratory organs (lungs, gills). It does NOT directly break down glucose or make ATP.
• **Cellular (Internal / Tissue) Respiration:** The **enzyme-controlled chemical oxidation of food substrates (mainly glucose)** inside living cells to release **usable energy stored as ATP (adenosine triphosphate)**! ATP powers muscle contraction, active transport, nerve impulses, cell division, and body warmth. Remember: **cellular respiration happens continuously 24/7 in ALL living cells — plants, animals, fungi, and bacteria!**

**2. Aerobic vs Anaerobic Respiration**
• **Aerobic Respiration (Requires O₂ — inside cytoplasm → MITOCHONDRIA!):**
  **C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~38 ATP (2,880 kJ/mol)**
  – Occurs in stages: **Glycolysis** (in cytoplasm: glucose → 2 pyruvate + 2 ATP), **Krebs cycle** (mitochondrial matrix), and **Electron Transport Chain** (cristae — generates bulk ATP!). Gives **complete oxidation** and **~19× more ATP** than anaerobic respiration!
• **Anaerobic Respiration (NO O₂ — occurs ONLY in cytoplasm!):**
  – **In Yeast & Plant Roots in Waterlogged Soil (Alcoholic Fermentation):**
    **C₆H₁₂O₆ → 2C₂H₅OH (ethanol) + 2CO₂ + 2 ATP** *(basis of bread rising and brewing!)*
  – **In Animal Skeletal Muscles (during violent sprinting — Lactic Acid Fermentation):**
    **C₆H₁₂O₆ → 2C₃H₆O₃ (lactic acid) + 2 ATP** *(produces **NO CO₂**!)*
  – **Oxygen Debt:** Lactic acid builds up in muscle cells, lowering pH and causing **fatigue and cramps**. Heavy rapid panting *after* the race supplies extra O₂ to the **liver**, where lactic acid is **oxidised back to CO₂ + H₂O or reconverted to glycogen**!

**3. Mechanism of Breathing in Mammals & Features of Exchange Surfaces**
• **Inhalation (Inspiration — Active Process!):**
  1. **External intercostal muscles contract** → ribcage lifts **upward and outward**.
  2. **Diaphragm contracts and FLATTENS** downward.
  3. **Thoracic (chest) cavity volume INCREASES** → **air pressure inside lungs DROPS below atmospheric pressure** → air rushes **IN** down a pressure gradient!
• **Exhalation (Expiration — Passive at rest!):**
  1. Intercostal muscles **relax** → ribs drop **down and inward**.
  2. Diaphragm **relaxes and DOMES upward**.
  3. Thoracic volume **decreases** → lung pressure **rises above atmospheric** → air is pushed **OUT**!
• **Five Qualities of Efficient Gas-Exchange Surfaces** (*human alveoli, fish gill lamellae, frog skin, spongy mesophyll*): **(1) Thin (1 cell thick)** for short diffusion path, **(2) Huge surface area** (millions of alveoli!), **(3) Moist film** (gases must dissolve to diffuse!), **(4) Dense capillary blood supply** (maintains steep gradient!), and **(5) Continuous ventilation**.

**4. Gas Exchange Across Other Living Groups**
• **Bony Fish (Gills):** Water enters mouth → swept across thin **gill filaments / lamellae** → exits past **operculum**. Uses **countercurrent exchange**: **blood flows in the OPPOSITE direction to water**, maintaining a steep O₂ diffusion gradient across the **entire gill length** (~80% O₂ extraction!).
• **Insects (Tracheal System):** Air enters side pores (**spiracles**) → branching chitin-lined **tracheae** → fluid-tipped **tracheoles** delivering O₂ **directly to cells** (**insect blood/haemolymph does NOT transport O₂!**).
• **Earthworm / Frog:** Moist vascular **skin** (cutaneous respiration — frog also uses mouth lining and simple lungs!).
• **Flowering Plants:** **Stomata** (leaves), **lenticels** (woody bark), **root hairs** (aerobic root uptake — waterlogged roots suffocate!).

**Worked Example 1 — Oxygen Debt After Sprinting**
*Problem:* Explain why a 100 m sprinter continues panting rapidly for 5 minutes *after* crossing the finish line.
*Solution:*
1. Muscle oxygen demand exceeded blood supply during the sprint, forcing **anaerobic respiration**, which accumulated **lactic acid**.
2. Heavy post-race breathing supplies extra O₂ (**repaying the oxygen debt**) so the **liver** can oxidise lactic acid and restore normal muscle pH!

**Worked Example 2 — Inhaled vs Exhaled Air Composition**
*Problem:* Exhaled air turns limewater milky much faster than atmospheric air and cools a cobalt chloride paper pink. Give approximate % of **O₂**, **CO₂**, and **N₂** in inhaled vs exhaled air.
*Solution:*
1. **O₂:** **21%** inhaled → **16%** exhaled (absorbed into blood!).
2. **CO₂:** **0.04%** inhaled → **4%** exhaled (**~100× higher** — turns limewater milky!).
3. **N₂:** **~78%** unchanged; water vapour rises to **saturated**!`,
    traps: [
      '**Anaerobic respiration in human muscles** produces **lactic acid ONLY — NO CO₂!** Only **yeast and plants** give **ethanol + CO₂**!',
      'During **inhalation**, the diaphragm **contracts and FLATTENS** (NOT domes upward!).',
      'In **insects**, oxygen reaches tissues directly via **tracheae/tracheoles** — **insect blood carries NO haemoglobin/O₂**!',
    ],
  },

  'syl-ibass-biology-136': {
    title: 'Excretion & Osmoregulation',
    outline: 'Organs & wastes, nephron function, ADH, plant excretion',
    body: `**1. Excretion vs Egestion vs Secretion**
• **Excretion:** Removal of **metabolic waste products** made inside body cells (CO₂, urea, uric acid, sweat, excess water/salts) to prevent poisoning.
• **Egestion:** Expulsion of **undigested food (faeces)** from the anus — **NOT excretion** (never entered body cells!).
• **Secretion:** Release of **useful substances** (enzymes, hormones, tears, saliva).

**2. Major Excretory Organs & Wastes**
• **Kidneys:** Water, **urea** (made in **liver** by deamination!), mineral salts (**urine**).
• **Lungs:** **CO₂** and water vapour.
• **Skin:** Sweat (water, urea, NaCl) + cools body!
• **Liver:** **Bile pigments** (bilirubin from broken-down RBCs), urea production.
• **Other Animals:** *Amoeba/Paramecium* (**contractile vacuole** — osmoregulation!); Flatworms (**flame cells**); Earthworm (**nephridia**); Insects (**Malpighian tubules** — uric acid crystals to conserve water!).

**3. Structure & Functioning of the Mammalian Nephron**
Each kidney contains ~1 million **nephrons**. Three key processes form urine:
1. **Ultrafiltration (Glomerulus → Bowman’s Capsule):** High blood pressure (wider **afferent** arteriole entering, narrower **efferent** arteriole leaving!) forces **water, glucose, amino acids, salts, and urea** into Bowman’s capsule. **Blood cells and large plasma proteins stay behind!**
2. **Selective Reabsorption (PCT, Loop of Henle, DCT):** **100% of glucose and amino acids**, plus needed water and salts, are actively/osmotically reabsorbed into peritubular capillaries. *(Finding **glucose in urine** = sign of **diabetes mellitus**; **protein in urine** = damaged glomerulus!)*
3. **Tubular Secretion:** Excess **H⁺, K⁺, drugs, ammonia** actively secreted into DCT.

**4. Osmoregulation & ADH**
Controlled by the **hypothalamus** and **pituitary gland** via **Antidiuretic Hormone (ADH / vasopressin)**:
• **Dehydrated (hot day / salty meal / sweating):** Blood becomes **more concentrated** → pituitary releases **MORE ADH** → **collecting duct becomes MORE permeable to water** → more water reabsorbed → **small volume of dark concentrated urine**!
• **Overhydrated (lots of water drunk):** **LESS ADH** → collecting duct less permeable → **large volume of pale dilute urine**.

**5. Excretion in Plants**
Plants lack specialised excretory organs — they produce far less waste, recycle **CO₂/O₂** between photosynthesis and respiration, and store wastes harmlessly as **tannins, gums, resins, latex, alkaloids (quinine, nicotine), and calcium oxalate crystals** inside bark, vacuoles, or **shed old leaves**.

**Worked Example 1 — Kidney Transplant vs Dialysis**
*Problem:* Compare what passes from blood into the dialysis fluid during kidney dialysis.
*Solution:*
1. **Urea** and excess **salts/water** diffuse out of blood across the **semipermeable tubing** into fresh dialysis fluid, while **glucose** (same concentration in dialysis fluid) and **proteins/RBCs** (too large) remain in blood.

**Worked Example 2 — High Glucose in Urine**
*Problem:* Explain why a diabetic’s urine tests positive with Benedict’s solution.
*Solution:*
1. Blood glucose exceeds the **renal threshold**; the **proximal convoluted tubule** cannot reabsorb all filtered glucose, so the excess spills into urine.`,
    traps: [
      '**Urea** is **MANUFACTURED in the liver** (deamination), NOT in the kidneys — kidneys only **filter and excrete** it!',
      'Excretion **excludes faeces** (that is **egestion**).',
      'Earthworm = **nephridia**; Flatworm = **flame cells**; Insect = **Malpighian tubules**; *Amoeba* = **contractile vacuole**.',
    ],
  },
};
