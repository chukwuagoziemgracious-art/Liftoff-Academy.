import type { AuthoredLesson } from './types.ts';

export const BIOLOGY_LESSONS: Record<string, AuthoredLesson> = {
  'syl-ibass-biology-128': {
    title: 'Evolution & Classification Across Living Kingdoms',
    outline: 'Monera, Protista, Fungi, Plantae, Animalia evolutionary trends',
    body:
      '**Five Kingdoms of Life & Progressive Complexity**\n' +
      '• **Monera (Prokaryotes):** Bacteria & blue-green algae (cyanobacteria). Unicellular, **no true membrane-bound nucleus** or mitochondria; DNA floats in cytoplasm; cell wall of peptidoglycan. Earliest life forms.\n' +
      '• **Protista (Eukaryotic Unicells):** *Amoeba* (pseudopodia), *Euglena* (flagellum, **both plant-like chloroplasts & animal-like movement**), *Paramecium* (cilia, two nuclei), *Spirogyra* (filamentous green alga). First organisms with a true nucleus.\n' +
      '• **Fungi:** Yeast, *Rhizopus* (bread mould), mushrooms. Eukaryotic, chitin cell walls, **no chlorophyll** — heterotrophic saprophytes/parasites digesting food extracellularly using hyphae.\n' +
      '• **Plantae (Increasing Adaptation to Land):**\n' +
      '  1. **Thallophyta (Algae):** Aquatic, no true roots/stems/leaves.\n' +
      '  2. **Bryophyta (Mosses/Liverworts):** Non-vascular, need water for swimming sperm, dominate damp habitats.\n' +
      '  3. **Pteridophyta (Ferns):** First **vascular tissue** (xylem/phloem), true roots/stems/leaves, still reproduce by spores.\n' +
      '  4. **Gymnosperms (Conifers):** Naked seeds in cones, needle leaves.\n' +
      '  5. **Angiosperms (Flowering Plants):** True flowers & enclosed seeds inside fruits (**monocots** = 1 cotyledon, parallel veins, fibrous roots; **dicots** = 2 cotyledons, net veins, taproot).\n' +
      '• **Animalia (Increasing Body Plan):** Porifera (sponges, no tissues) → Cnidaria (jellyfish, radial) → Platyhelminthes (flatworms, acoelomate) → Nematoda (roundworms) → Annelida (earthworms, segmented) → **Arthropoda** (jointed legs, chitin exoskeleton — largest phylum!) → Mollusca → Echinodermata → **Chordata** (notochord/vertebral column: Fish → Amphibians → Reptiles → Birds → Mammals).',
    traps: [
      'Euglena shows BOTH plant traits (chloroplast, pyrenoid, starch) AND animal traits (eyespot, contractile vacuole, pellicle, flagellum) — a classic JAMB question.',
      'Fungi are NOT plants! They have chitin cell walls and store glycogen (not cellulose and starch).',
    ],
  },
  'syl-ibass-biology-129': {
    title: 'Structural, Functional & Behavioural Adaptations',
    outline: 'Xerophytes, hydrophytes, thermoregulation, foraging & courtship',
    body:
      '**Three Categories of Adaptation**\n' +
      '1. **Structural (Morphological):** Physical body features (e.g., camel’s broad padded feet & hump, duck’s webbed feet, cactus spines).\n' +
      '2. **Functional (Physiological):** Internal body processes (e.g., kangaroo rat producing concentrated urine & metabolic water, sweat glands cooling mammals, venom glands in snakes).\n' +
      '3. **Behavioural:** Actions aiding survival (e.g., lizards basking for warmth, desert rodents estivating/nocturnal feeding, bird migration, courtship displays).\n\n' +
      '**Plant Habitat Adaptations**\n' +
      '• **Xerophytes (Dry deserts — e.g., Cactus, *Acacia*):** Thick waxy cuticle, **sunken stomata**, leaves reduced to **spines** (cuts transpiration), fleshy succulent stems storing water, deep/extensive roots.\n' +
      '• **Hydrophytes (Water — e.g., Water lily, *Pistia*):** Large **aerenchyma air spaces** for buoyancy & O₂ storage, poorly developed xylem & roots, stomata on the **upper leaf surface** only (floating leaves).\n' +
      '• **Halophytes (Salty swamps — e.g., Mangroves):** **Pneumatophores** (breathing roots rising above muddy water), prop/stilt roots for anchorage, salt-excreting glands.\n\n' +
      '**Bird Beak & Foot Adaptations:** Eagle (hooked tearing beak, sharp talons); Duck (flat filtering beak, webbed swimming feet); Weaver/sparrow (short stout seed-cracking beak); Heron (long wading legs, spear-like beak).',
    traps: [
      'Submerged water plants have NO stomata at all, while floating-leaf plants (water lily) have stomata on the UPPER epidermis — never the lower!',
    ],
  },
  'syl-ibass-biology-130': {
    title: 'Adaptive Colouration & Survival Functions',
    outline: 'Camouflage, countershading, warning colours, mimicry',
    body:
      '**Why Colouration Saves Lives**\n' +
      'Adaptive colouration helps prey avoid predators and helps predators sneak up on prey:\n' +
      '• **Cryptic Colouration (Camouflage):** Body colour matches background so organisms blend in (e.g., green grasshopper on grass, chameleon changing skin pigment cells — *chromatophores*, stick insect resembling twigs).\n' +
      '• **Countershading:** **Dark dorsal (upper) surface** and **light ventral (belly) surface** (e.g., tilapia, shark, toad, penguin). Viewed from above, dark back blends with deep water/mud; viewed from below, pale belly blends with bright sky.\n' +
      '• **Disruptive Colouration:** Bold stripes or spots break up body outline (e.g., zebra, leopard, tiger).\n' +
      '• **Warning (Aposematic) Colouration:** Bright contrasting colours (red/black, yellow/black) warn predators that the organism is **poisonous, bitter, or stings** (e.g., wasp, monarch butterfly, poison dart frog, coral snake).\n' +
      '• **Mimicry:** A harmless species copies the warning look of a dangerous one (*Batesian mimicry*, e.g., hoverfly mimicking a wasp) or two harmful species share the same pattern (*Müllerian mimicry*).\n' +
      '• **Seasonal / Flash Colouration:** Sudden bright patch startles predator while escaping (e.g., grasshoppers flashing hind wings).',
    traps: [
      'Do NOT confuse countershading (dark top + pale bottom in fish/toads) with disruptive colouration (stripes/spots breaking outlines in zebras/leopards).',
    ],
  },
  'syl-ibass-biology-131': {
    title: 'Nutrition, Enzymes & Digestive System',
    outline: 'Autotrophic vs heterotrophic, enzymes, photosynthesis, human digestion',
    body:
      '**Modes of Nutrition**\n' +
      '• **Autotrophic:** Organisms make their own food — **photosynthesis** (green plants: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂) or **chemosynthesis** (sulphur/iron bacteria).\n' +
      '• **Heterotrophic:** Holozoic (mammals), **saprophytic** (fungi on dead matter), **parasitic** (tapeworm, *Plasmodium*, dodder), **symbiotic/mutualistic** (*Rhizobium* in legume roots).\n\n' +
      '**Digestive Enzymes & Sites (Mammals)**\n' +
      '• **Mouth (pH ~6.8):** *Salivary amylase (ptyalin)*: Starch → Maltose.\n' +
      '• **Stomach (pH ~2, HCl kills bacteria):** *Pepsin*: Proteins → Peptones/polypeptides. *Rennin*: Clots soluble milk protein (caseinogen → casein) in infants.\n' +
      '• **Duodenum (pH ~8, alkaline bile + pancreatic juice):** *Bile* (NOT an enzyme!) **emulsifies fats** into tiny droplets. *Pancreatic amylase*: Starch → Maltose. *Trypsin*: Proteins → Polypeptides. *Lipase*: Fats → Fatty acids + Glycerol.\n' +
      '• **Ileum (Absorption via Villi):** *Maltase* (maltose → glucose), *Sucrase*, *Lactase*, *Erepsin* (peptides → amino acids). **Villi** provide huge surface area, thin epithelium, rich capillaries (absorb glucose & amino acids), and **lacteals** (absorb fatty acids & glycerol).\n\n' +
      '**Plant Mineral Deficiencies:** Nitrogen (yellowing/chlorosis, stunted), Magnesium (chlorosis — central atom of chlorophyll!), Phosphorus (purple leaves, poor roots), Calcium (weak cell walls, stunted tip growth).',
    traps: [
      'BILE contains NO digestive enzymes — it only emulsifies fats (increases surface area for lipase) and neutralizes stomach acid.',
      'Pepsin works best in ACID (pH 2, stomach); trypsin works best in ALKALI (pH 8, duodenum).',
    ],
  },
  'syl-ibass-biology-132': {
    title: 'Internal Structure of a Flowering Plant',
    outline: 'Root, stem & leaf anatomy, monocot vs dicot, xylem vs phloem',
    body:
      '**Monocot vs Dicot Internal Anatomy**\n' +
      '• **Dicot Stem:** Vascular bundles arranged in a **neat ring** around central pith; **cambium present** (enables secondary growth/thickening).\n' +
      '• **Monocot Stem:** Vascular bundles **scattered** randomly; **no cambium** (no true secondary growth).\n' +
      '• **Dicot Root:** Central **star/cross-shaped xylem** (usually 4–5 arms) with phloem tucked between arms; small/absent pith.\n' +
      '• **Monocot Root:** Ring of alternating xylem & phloem around a **large central pith**.\n\n' +
      '**Leaf Cross-Section (Top → Bottom)**\n' +
      '1. **Waxy Cuticle:** Waterproof barrier minimizing evaporation.\n' +
      '2. **Upper Epidermis:** Transparent protective layer (no chloroplasts).\n' +
      '3. **Palisade Mesophyll:** Tall tightly packed cells rich in **chloroplasts** — main site of photosynthesis.\n' +
      '4. **Spongy Mesophyll:** Loosely packed cells with **air spaces** allowing fast CO₂/O₂ diffusion.\n' +
      '5. **Lower Epidermis & Stomata:** Guard cells (have chloroplasts!) open stomata by **becoming turgid** during daylight and close when flaccid.\n\n' +
      '**Xylem vs Phloem:** **Xylem** (dead hollow lignified tubes) carries water + minerals **upward only** and gives mechanical support. **Phloem** (living sieve tubes + companion cells) carries sucrose & amino acids **both up and down (translocation)**.',
    traps: [
      'Epidermal cells normally lack chloroplasts — **guard cells** are the ONLY epidermal cells containing chloroplasts.',
    ],
  },
  'syl-ibass-biology-134': {
    title: 'Transport in Plants & Animals',
    outline: 'Heart & blood vessels, blood cells, transpiration, translocation',
    body:
      '**Human Circulatory System (Double Circulation)**\n' +
      '• **Right side** pumps **deoxygenated** blood to lungs (*pulmonary artery*). **Left side** (thickest muscular wall!) pumps **oxygenated** blood to the entire body (*aorta*).\n' +
      '• **Arteries:** Carry blood **away** from heart (thick elastic walls, narrow lumen, high pressure, no valves except semilunar). **Veins:** Carry blood **toward** heart (thin walls, wide lumen, **valves** preventing backflow). **Capillaries:** One-cell-thick walls for rapid exchange.\n' +
      '• **Blood Components:** **RBCs (erythrocytes)** — biconcave, **no nucleus** in mammals, haemoglobin carries O₂; **WBCs (leukocytes)** — nuclei, immunity/phagocytosis/antibodies; **Platelets (thrombocytes)** — clotting (fibrinogen → insoluble **fibrin**); **Plasma** — water, hormones, CO₂, urea, nutrients.\n\n' +
      '**Transport in Flowering Plants**\n' +
      '• **Transpiration:** Evaporation of water vapour from leaves via stomata. Driven by **transpiration pull + cohesion-tension** inside xylem. Increases with **higher temp, wind, light**; decreases with **higher humidity**. Measured with a **potometer**.\n' +
      '• **Translocation:** Active transport of manufactured sugars (sucrose) through **phloem** (ringing/girdling a stem causes swelling *above* the ring due to trapped food!).',
    traps: [
      'The PULMONARY ARTERY carries **deoxygenated** blood (away from heart), and the PULMONARY VEIN carries **oxygenated** blood (to heart) — the famous exceptions!',
    ],
  },
  'syl-ibass-biology-135': {
    title: 'Respiration: Aerobic, Anaerobic & Gas Exchange',
    outline: 'Cellular respiration, ATP yield, inhalation/exhalation, gills/trachea',
    body:
      '**Aerobic vs Anaerobic Respiration**\n' +
      '• **Aerobic (uses O₂, mitochondria):** **C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~38 ATP (2880 kJ)**. Complete breakdown.\n' +
      '• **Anaerobic (no O₂, cytoplasm):**\n' +
      '  - In **yeast/plants (fermentation):** Glucose → **Ethanol + CO₂ + 2 ATP**.\n' +
      '  - In **human muscles (oxygen debt):** Glucose → **Lactic acid + 2 ATP** (causes cramps until extra O₂ breaks it down in liver).\n\n' +
      '**Human Breathing Mechanism**\n' +
      '• **Inhalation:** Diaphragm **contracts & flattens**; external intercostal muscles contract pulling ribs **up & out** → chest volume **increases** → lung pressure **drops** below air pressure → air rushes in.\n' +
      '• **Exhalation:** Reverse — diaphragm relaxes (domes up), ribs move down & in, pressure rises, air pushed out.\n\n' +
      '**Respiratory Surfaces Across Animals** (Always **thin, moist, large surface area, rich blood supply**):\n' +
      'Earthworm (moist skin) | Insects (**tracheae & spiracles**) | Fish (**gills** with counter-current flow) | Amphibians (skin + mouth + lungs) | Mammals (**alveoli** in lungs) | Plants (stomata & lenticels).',
    traps: [
      'Respiration is the chemical release of ATP energy inside cells — NOT merely breathing (ventilation)!',
      'Lactic acid fermentation in animals releases NO CO₂, whereas alcoholic fermentation in yeast releases CO₂.',
    ],
  },
  'syl-ibass-biology-136': {
    title: 'Excretion & Osmoregulation',
    outline: 'Kidney nephron, ultrafiltration, reabsorption, ADH, plant wastes',
    body:
      '**Main Excretory Organs & Wastes**\n' +
      '• **Kidneys:** Urea, excess water & salts (urine).\n' +
      '• **Lungs:** CO₂ & water vapour. **Skin (sweat glands):** Water, salts, trace urea.\n' +
      '• **Liver:** Deamination of excess amino acids into **urea** (and breaks down worn-out RBCs).\n' +
      '• **Plants:** O₂ (daytime), CO₂ (night), water (transpiration/guttation), tannins, gums, resins, latex, calcium oxalate crystals stored in bark/old leaves.\n\n' +
      '**How the Kidney Nephron Makes Urine**\n' +
      '1. **Ultrafiltration (Bowman’s Capsule / Glomerulus):** High blood pressure forces water, glucose, urea, salts, and amino acids into the capsule. **Large proteins and blood cells stay inside** the capillary!\n' +
      '2. **Selective Reabsorption (Tubules & Loop of Henle):** **ALL glucose**, needed amino acids, most water, and required salts are reabsorbed back into the blood.\n' +
      '3. **Osmoregulation (ADH):** When blood is too concentrated (dehydrated), pituitary releases **more ADH** → collecting ducts become **more permeable to water** → **less, darker, concentrated urine**. Drinking plenty of water suppresses ADH → lots of pale dilute urine.',
    traps: [
      'Finding **glucose** in urine indicates diabetes mellitus; finding **protein/blood** indicates damaged glomeruli.',
      'Defecation (removing undigested faeces) is **egestion**, NOT excretion!',
    ],
  },
  'syl-ibass-biology-137': {
    title: 'Support & Movement (Skeletons, Joints & Plant Support)',
    outline: 'Axial/appendicular skeleton, joints, antagonistic muscles, plant support',
    body:
      '**Three Types of Skeleton**\n' +
      '• **Hydrostatic:** Fluid under pressure inside body cavity (earthworm, hydra).\n' +
      '• **Exoskeleton:** Hard external chitin covering (arthropods — requires **moulting/ecdysis** to grow!).\n' +
      '• **Endoskeleton:** Internal bone + cartilage framework (vertebrates).\n\n' +
      '**Mammalian Skeleton & Joints**\n' +
      '• **Axial:** Skull, vertebral column (cervical 7, thoracic 12, lumbar 5, sacral 5 fused, caudal), ribs & sternum.\n' +
      '• **Appendicular:** Pectoral/pelvic girdles + limbs.\n' +
      '• **Joints:** **Ball-and-socket** (shoulder, hip — rotates all planes); **Hinge** (knee, elbow — 1 plane); **Pivot** (atlas/axis neck — shaking head "no").\n' +
      '• **Ligaments** join **bone to bone**; **tendons** join **muscle to bone**. **Synovial fluid** lubricates movable joints; **cartilage** absorbs shock.\n' +
      '• **Antagonistic Muscles:** Biceps (flexor) contracts to bend arm while triceps (extensor) relaxes.\n\n' +
      '**Support in Plants:** **Turgor pressure** in herbaceous stems (wilting happens when turgor is lost!), **collenchyma** (flexible thickened corners), **sclerenchyma** (dead lignified fibres), and **xylem vessels/wood** in trees.',
    traps: [
      'Mnemonic: **LBB** (**L**igament = **B**one to **B**one), **TMB** (**T**endon = **M**uscle to **B**one).',
    ],
  },
  'syl-ibass-biology-138': {
    title: 'Reproduction in Plants & Animals',
    outline: 'Asexual/sexual, flower structure, pollination, menstrual cycle, placenta',
    body:
      '**Asexual vs Sexual Reproduction**\n' +
      'Asexual needs 1 parent, uses mitosis, produces genetically identical clones (fast, zero variation: binary fission in *Amoeba*, budding in yeast/*Hydra*, vegetative propagation — yams/tubers, cassava/cuttings, onions/bulbs, banana/suckers). Sexual fuses haploid **gametes** (meiosis → fertilization) generating **genetic variation**.\n\n' +
      '**Flowering Plants: Pollination & Double Fertilization**\n' +
      '• **Insect-pollinated:** Bright petals, scent, nectar, sticky/spiky pollen. **Wind-pollinated:** Dull small petals, feathery stigmas, abundant light smooth pollen.\n' +
      '• After pollination, pollen tube grows down style → enters ovule via **micropyle**: 1st male nucleus fuses with egg → **zygote (2n)**; 2nd fuses with polar nuclei → **endosperm (3n)**. **Ovary → Fruit**, **Ovule → Seed**.\n\n' +
      '**Human Reproduction & Menstrual Cycle (28 days)**\n' +
      '• **FSH** matures follicle; **Oestrogen** rebuilds uterus lining; **LH surge (~Day 14)** triggers **ovulation**; **Progesterone** (from *corpus luteum*) maintains thick uterus wall for implantation.\n' +
      '• **Placenta:** Exchanges O₂, nutrients, antibodies from mother to foetus and removes CO₂/urea **without mixing maternal and foetal blood**.',
    traps: [
      'After fertilization, the **ovary becomes the fruit** and the **ovule becomes the seed** — never swap them!',
      'Ovulation is triggered by the **LH surge** (Day 14), while **progesterone** maintains pregnancy.',
    ],
  },
  'syl-ibass-biology-139': {
    title: 'Growth, Germination & Cell Division',
    outline: 'Mitosis vs meiosis, epigeal vs hypogeal germination, auxins',
    body:
      '**Mitosis vs Meiosis**\n' +
      '• **Mitosis (body/somatic cells):** 1 division → **2 identical diploid (2n) cells**. Used for growth, tissue repair, and asexual reproduction.\n' +
      '• **Meiosis (gonads/gamete organs):** 2 divisions → **4 genetically varied haploid (n) cells**. Crossing over in Prophase I drives variation.\n\n' +
      '**Seed Germination**\n' +
      'Needs **Water, Oxygen, and Suitable Temperature** (most seeds do NOT need light to germinate!).\n' +
      '• **Epigeal Germination (e.g., beans, castor):** Hypocotyl elongates and pushes **cotyledons ABOVE the soil**.\n' +
      '• **Hypogeal Germination (e.g., maize, guinea corn, pea):** Epicotyl elongates so **cotyledons remain BELOW the soil**.\n\n' +
      '**Plant Growth Hormones & Tropisms**\n' +
      '• **Auxins** (made in shoot tips): **Stimulate elongation in shoots** (positive phototropism — bend toward light as auxin migrates to shaded side) and **inhibit elongation in roots** (positive geotropism — roots bend down).\n' +
      '• **Gibberellins** break seed dormancy & lengthen stems; **Abscisic acid** closes stomata & induces dormancy; **Ethylene** ripens fruits.\n' +
      '• **Growth Curve:** Sigmoid (S-shaped): Lag → Exponential/Log → Decelerating → Stationary phase.',
    traps: [
      'High auxin concentration speeds up SHOOT growth but SLOWS down root growth!',
      'Beans = **Epigeal** (cotyledons come UP); Maize = **Hypogeal** (cotyledon stays DOWN).',
    ],
  },
  'syl-ibass-biology-140': {
    title: 'Co-ordination, Nervous System, Sense Organs & Hormones',
    outline: 'Neurons, reflex arc, brain parts, eye/ear defects, hormones',
    body:
      '**Nervous vs Hormonal Co-ordination**\n' +
      'Nervous signals are **electrical impulses** along neurons (fast, brief, localized). Hormones travel in **blood** (slower, longer-lasting, widespread).\n\n' +
      '**The Reflex Arc (Fastest Protective Path)**\n' +
      'Receptor → **Sensory neuron** → **Relay (intermediate) neuron** in spinal cord → **Motor neuron** → Effector (muscle/gland). Brain is informed *after* the withdrawal happens.\n' +
      '**Brain Parts:** **Cerebrum** (memory, speech, thought, voluntary action), **Cerebellum** (balance & posture), **Medulla oblongata** (involuntary heart rate & breathing), **Hypothalamus** (temperature, thirst, homeostasis).\n\n' +
      '**Eye Defects & Corrections**\n' +
      '• **Myopia (Short-sightedness):** Distant image forms **in front** of retina → correct with **concave (diverging) lens**.\n' +
      '• **Hypermetropia (Long-sightedness):** Near image forms **behind** retina → correct with **convex (converging) lens**.\n' +
      '• **Ear:** **Cochlea** = hearing; **Semicircular canals** = balance; **Eustachian tube** = equalizes air pressure.\n\n' +
      '**Key Hormones:** **Insulin** (lowers blood glucose → glycogen); **Glucagon** (raises glucose); **Adrenaline** ("fight or flight" heart rate boost); **Thyroxine** (controls metabolic rate — needs iodine, lack causes goitre); **Pituitary** ("master gland").',
    traps: [
      'Myopia (short-sighted) = Concave lens. Hypermetropia (long-sighted) = Convex lens.',
      'Rods see dim light (black/white); Cones see bright light & colour (concentrated at the fovea).',
    ],
  },
  'syl-ibass-biology-141': {
    title: 'Ecological Factors & Measuring Instruments',
    outline: 'Biotic vs abiotic, ecological instruments, trophic energy flow',
    body:
      '**Abiotic (Non-Living) vs Biotic (Living) Factors**\n' +
      '• **Abiotic:** Temperature, rainfall, light intensity, wind, humidity, pH, salinity, soil texture, turbidity, dissolved oxygen.\n' +
      '• **Biotic:** Competition, predation, parasitism, mutualism, commensalism, human activity.\n\n' +
      '**Key Ecological Instruments (Classic JAMB Questions!)**\n' +
      '• **Thermometer** (temperature) | **Barometer** (air pressure) | **Anemometer** (wind speed) | **Wind vane** (wind direction) | **Hygrometer** (relative humidity) | **Rain gauge** (rainfall) | **Photometer / Light meter** (light intensity) | **Secchi disc** (water turbidity/clarity) | **Quadrat** (stationary plant population) | **Sweep net / Pooter** (insects).\n\n' +
      '**Energy Flow & Food Chains**\n' +
      'Producers (plants) → Primary consumers (herbivores) → Secondary consumers (carnivores) → Decomposers. Only **~10% of energy** transfers to each higher trophic level (90% lost as heat/movement/respiration), which limits food chains to 4–5 links. Energy flows **one-way** (cannot be recycled), while matter (carbon, nitrogen, water) **cycles**.',
    traps: [
      'Do NOT confuse **photometer** (light intensity) with **potometer** (rate of transpiration)!',
      '**Anemometer** measures wind *speed*; **wind vane** shows wind *direction*.',
    ],
  },
  'syl-ibass-biology-142': {
    title: 'Symbiotic & Feeding Interactions',
    outline: 'Mutualism, commensalism, parasitism, predation, competition',
    body:
      '**Comparing Key Ecological Relationships**\n' +
      '• **Mutualism (+ / +):** BOTH species benefit! Examples: *Rhizobium* bacteria & legume roots (N₂ fixation for sugar); lichens (algae + fungus); honeybee & flower; cellulose-digesting bacteria in cow’s rumen; oxpecker & cattle.\n' +
      '• **Commensalism (+ / 0):** One benefits, the other is **neither helped nor harmed**. Examples: remora fish hitching a ride on a shark; epiphytic orchid/fern perched on a tall tree trunk (gets light without stealing sap); cattle egret following cows.\n' +
      '• **Parasitism (+ / −):** Parasite benefits, host is **harmed** (usually slowly, not killed immediately). **Ectoparasites** (outside: ticks, lice, fleas, dodder/mistletoe); **Endoparasites** (inside: tapeworm, *Plasmodium*, *Ascaris* roundworm).\n' +
      '• **Saprophytism:** Fungi/bacteria decompose dead organic matter, recycling minerals back to soil.\n' +
      '• **Predation (+ / −):** Predator hunts & kills prey directly (lion & antelope; keeps prey population healthy!).\n' +
      '• **Competition (− / −):** *Intraspecific* (same species — fiercest because needs are identical!) vs *Interspecific* (different species).',
    traps: [
      'An **epiphyte** (orchid on tree) is **commensalism**, whereas **mistletoe / dodder** (draws sap from host via haustoria) is **parasitism**!',
    ],
  },
  'syl-ibass-biology-143': {
    title: 'Natural Habitats (Aquatic & Terrestrial)',
    outline: 'Marine, estuarine, freshwater, marshes, deserts, forests, savanna',
    body:
      '**Aquatic Habitats**\n' +
      '• **Marine (Sea/Ocean):** High salinity (~3.5%), waves, tides, zones (*splash, intertidal, neritic, benthic, abyssal*). Organisms adapt to salt stress & wave pounding (barnacles, seaweeds, sharks).\n' +
      '• **Estuarine (Brackish Water):** Where rivers meet the sea — **fluctuating salinity** between fresh and salty daily with tides! Dominated by **mangroves**, mudskippers, crabs, oysters.\n' +
      '• **Freshwater (Rivers, Streams, Ponds, Lakes):** Low salinity. Flowing (*lotic*) water has higher oxygen; still (*lentic*) ponds show vertical zones (floating duckweed → rooted water lilies → bottom decomposers).\n\n' +
      '**Terrestrial Habitats**\n' +
      '• **Marsh / Swamp:** Waterlogged soil rich in decomposing organic matter (low O₂). Reeds, water lettuce, frogs, herons.\n' +
      '• **Tropical Rainforest:** Heavy rainfall (>200 cm/yr), tall canopy layers, epiphytes, huge biodiversity.\n' +
      '• **Savanna (Grassland):** Distinct wet and dry seasons; scattered fire-resistant trees (*baobab, acacia*), zebras, cattle, grasses.\n' +
      '• **Arid / Desert:** <25 cm rain/yr, extreme day-night temperature swings, xerophytes & nocturnal burrowers.',
    traps: [
      'Estuaries are uniquely defined by **fluctuating (brackish) salinity**, not constant high salinity!',
    ],
  },
  'syl-ibass-biology-144': {
    title: 'Local (Nigerian) Biomes & Distribution',
    outline: 'Mangrove, rainforest, Guinea/Sudan/Sahel savanna, montane',
    body:
      '**Major Nigerian Biomes (South → North as Rainfall Decreases)**\n' +
      '1. **Mangrove / Coastal Swamp Forest (Niger Delta, Lagos coast):** High salt/brackish water, muddy soil, red & white mangroves with stilt/breathing roots.\n' +
      '2. **Tropical Rainforest (Cross River, Edo, Ogun, Ondo, Enugu):** >2000 mm rain/yr, high humidity, multi-storey canopy (**Iroko, Mahogany, Obeche, Oil palm**), monkeys, chimpanzees, forest elephants.\n' +
      '3. **Guinea Savanna (Middle Belt — Benue, Kogi, Niger, Kwara, Abuja):** Largest biome in Nigeria! Tall lush grasses (elephant grass) with scattered broad-leaved trees (*shea butter, locust bean, iso*).\n' +
      '4. **Sudan Savanna (Kano, Kaduna, Sokoto, Bauchi):** Shorter grasses, sparser thorny trees (**baobab, acacia, tamarind**), longer dry season.\n' +
      '5. **Sahel Savanna (Extreme NE — Borno, Yobe):** Semi-arid, very low rain (<500 mm/yr), sparse thorny shrubs & drought-hardy grasses.\n' +
      '6. **Montane Zone (Obudu, Mambilla, Jos Plateaux):** High altitude, cooler temperatures, temperate-like grasses & dairy farming.',
    traps: [
      'Know the exact south-to-north order: **Mangrove → Rainforest → Guinea → Sudan → Sahel** (rainfall steadily drops as you move north).',
    ],
  },
  'syl-ibass-biology-145': {
    title: 'Ecology of Populations & Succession',
    outline: 'Density, birth/death rates, mark-recapture, primary vs secondary succession',
    body:
      '**Measuring Population Size**\n' +
      '• **Population Density = Total Population ÷ Area (or Volume)**.\n' +
      '• **Quadrat Sampling (plants/slow organisms):** Toss randomly multiple times, average count per m², multiply by total field area.\n' +
      '• **Capture–Mark–Recapture (Lincoln Index for moving animals):** **N = (M₁ × M₂) ÷ R**, where M₁ = marked first, M₂ = caught second, R = recaptured already marked.\n\n' +
      '**Ecological Succession**\n' +
      'Gradual, predictable replacement of one plant/animal community by another until a stable **climax community** forms:\n' +
      '• **Primary Succession:** Starts on **bare rock / brand-new land with NO soil** (e.g., cooled lava). Pioneer species = **lichens & mosses** (weather rock into first thin soil) → grasses → shrubs → climax forest. Very slow.\n' +
      '• **Secondary Succession:** Starts where **soil already exists** after disturbance (e.g., abandoned farmland, bushfire). Much **faster** because seeds and topsoil remain.',
    traps: [
      'Lichens are the classic **pioneer species** in primary succession on bare rock; secondary succession skips straight to grasses/herbs because soil is already present.',
    ],
  },
  'syl-ibass-biology-146': {
    title: 'Soil Components & Types',
    outline: 'Sandy/clay/loam properties, soil air/water/humus, organisms',
    body:
      '**Five Components of Fertile Soil**\n' +
      '1. **Mineral Particles (~45%):** Derived from weathered rock (sand, silt, clay).\n' +
      '2. **Soil Water (~25%):** Dissolves minerals for root uptake.\n' +
      '3. **Soil Air (~25%):** Supplies O₂ for root respiration & soil microbes.\n' +
      '4. **Organic Matter / Humus (~5%):** Dead decayed remains — dark colour, holds moisture & releases nutrients, binds soil into crumbs.\n' +
      '5. **Living Organisms:** Earthworms (aerate & mix), bacteria, fungi, termites.\n\n' +
      '**Sandy vs Clay vs Loamy Soil**\n' +
      '• **Sandy:** Large grains, big air spaces, **fast drainage**, poor water/nutrient retention, low capillarity.\n' +
      '• **Clay:** Tiny sticky particles, poor aeration, **holds excess water (waterlogs easily)**, **highest capillarity**.\n' +
      '• **Loam:** Balanced mix of sand + silt + clay + **humus** — **best agricultural soil** (good drainage + good nutrient/water retention + easy tillage).',
    traps: [
      'Water rises **highest by capillarity** in **CLAY** (narrowest pores), NOT sand — even though water drains *fastest* through sand!',
    ],
  },
  'syl-ibass-biology-147': {
    title: 'Soil Structure, Conservation & Fertility',
    outline: 'Soil profile, erosion causes, mulching, crop rotation, liming',
    body:
      '**Soil Horizons (Profile)**\n' +
      '• **O / A-Horizon (Topsoil):** Dark, humus-rich, roots & organisms — most fertile!\n' +
      '• **B-Horizon (Subsoil):** Lighter, accumulated leached clay/minerals.\n' +
      '• **C-Horizon:** Partially weathered parent rock.\n' +
      '• **D / R-Horizon:** Unweathered solid bedrock.\n\n' +
      '**Loss & Conservation of Soil Fertility**\n' +
      'Soil loses fertility via **erosion** (sheet, rill, gully, wind), **leaching** (heavy rain washes nitrates deep below roots), overgrazing, bush burning, and monocropping.\n' +
      'Conservation methods:\n' +
      '• **Contour ploughing & Terracing:** Slows water runoff on slopes.\n' +
      '• **Mulching:** Covering soil with dry grass/leaves — cuts evaporation, prevents erosion, adds humus.\n' +
      '• **Crop Rotation (with legumes):** Restores nitrogen via *Rhizobium* & breaks pest cycles.\n' +
      '• **Afforestation & Cover Cropping:** Roots bind topsoil.\n' +
      '• **Liming (CaO / CaCO₃):** Neutralizes **acidic soils** and improves crumb structure.',
    traps: [
      'Bush burning may leave temporary ash minerals, but it **destroys humus, kills helpful soil microbes, and exposes soil to erosion**!',
    ],
  },
  'syl-ibass-biology-148': {
    title: 'Humans, Environment & Conservation',
    outline: 'Disease vectors, sewage/pollution, wildlife conservation, renewables',
    body:
      '**Major Human Diseases & Vectors**\n' +
      '• **Malaria:** Protozoan *Plasmodium* — vector: **female *Anopheles* mosquito**.\n' +
      '• **Sleeping Sickness (Trypanosomiasis):** *Trypanosoma* — vector: **Tsetse fly**.\n' +
      '• **River Blindness (Onchocerciasis):** *Onchocerca* — vector: **Blackfly (*Simulium*)**.\n' +
      '• **Yellow Fever / Dengue:** Virus — vector: ***Aedes* mosquito**.\n' +
      '• **Typhoid / Cholera:** Bacteria in contaminated water/food (houseflies act as mechanical vectors).\n' +
      '• **Bilharzia (Schistosomiasis):** Flatworm — intermediate host: **freshwater snail**.\n\n' +
      '**Conservation of Natural Resources**\n' +
      'Protects biodiversity, prevents extinction, preserves soil/water/forests. Methods include **game reserves & national parks** (e.g., Yankari, Cross River), banning bushmeat/poaching, afforestation, fish-mesh size laws, recycling, and **soil/water protection**.',
    traps: [
      'Vector ≠ Pathogen! For malaria, *Plasmodium* is the **pathogen (cause)** and the female *Anopheles* mosquito is the **vector (carrier)**.',
    ],
  },
  'syl-ibass-biology-150': {
    title: 'Heredity, Genetics & Blood Groups',
    outline: 'Alleles, Punnett squares, ABO blood groups, sex-linkage, variation',
    body:
      '**Core Genetic Terms**\n' +
      '• **Gene** (DNA segment) | **Allele** (alternative form, e.g., T vs t) | **Genotype** (genetic makeup: TT, Tt, tt) | **Phenotype** (visible trait).\n' +
      '• **Monohybrid Cross (Tt × Tt):** Genotype ratio **1 TT : 2 Tt : 1 tt** | Phenotype ratio **3 dominant : 1 recessive**.\n' +
      '• **Dihybrid Cross (TtRr × TtRr):** Phenotype ratio **9 : 3 : 3 : 1**.\n' +
      '• **Test Cross:** Cross unknown dominant with **homozygous recessive (tt)** (1:1 offspring = heterozygous; all dominant = homozygous).\n\n' +
      '**Blood Groups & Sex-Linked Traits**\n' +
      '• **ABO Blood Groups (Multiple Alleles + Codominance):** Iᴬ & Iᴮ are **codominant** (IᴬIᴮ = **AB**), both dominant over i (ii = **O**). **O** = universal donor; **AB** = universal recipient. **Rhesus factor (Rh)** matters in pregnancy (Rh⁻ mother + Rh⁺ foetus risks haemolytic disease of newborn).\n' +
      '• **Sex-Linked Recessive (Haemophilia, Red–Green Colour Blindness):** Carried on the **X chromosome** — **more common in males** because males have only one X (XY)!\n' +
      '• **Sickle Cell Anaemia:** Autosomal codominant/recessive Hbˢ allele — **AS carrier** gains resistance against severe malaria!',
    traps: [
      'Read carefully whether a genetics question asks for percentage of **ALL children** vs percentage of **their SONS / DAUGHTERS** — that doubles or halves your answer!',
    ],
  },
  'syl-ibass-biology-151': {
    title: 'Biotechnology, Genetic Engineering & Tissue Culture',
    outline: 'Selective breeding, recombinant DNA, GMOs, cloning, tissue culture',
    body:
      '**Modern Biotechnology Applications**\n' +
      '• **Recombinant DNA (Genetic Engineering):** Cutting a useful human gene (e.g., **insulin gene**) using **restriction enzymes**, pasting it into a bacterial **plasmid** with **DNA ligase**, and letting fast-multiplying bacteria produce pure human insulin.\n' +
      '• **GMOs (Transgenic Crops/Animals):** Pest-resistant cotton/maize (*Bt* crops), vitamin A-enriched **Golden Rice**, drought-tolerant cassava.\n' +
      '• **Cloning & Tissue Culture:** Growing thousands of disease-free identical plants rapidly from a tiny piece of meristem tissue (e.g., oil palm, banana, yam).\n' +
      '• **DNA Fingerprinting:** Identifies individuals uniquely in forensic crime solving and paternity disputes.\n' +
      '• **Fermentation Biotechnology:** Yeast (bread, ethanol), *Lactobacillus* (yogurt/cheese), *Penicillium* fungus (penicillin antibiotic), biogas (CH₄).',
    traps: [
      'Restriction enzymes **cut** DNA; DNA ligase **joins (glues)** DNA fragments together.',
    ],
  },
  'syl-ibass-biology-152': {
    title: 'Theories of Evolution (Lamarck vs Darwin)',
    outline: 'Use & disuse, natural selection, variation, speciation',
    body:
      '**Lamarck’s Theory (Disproved)**\n' +
      'Proposed **Use and Disuse** + **Inheritance of Acquired Characteristics**: e.g., giraffes stretched their necks to reach tall leaves and passed the stretched long neck to offspring. **Why rejected:** Acquired traits (like muscles from gym training or scars) do **NOT** alter gamete DNA and are not inherited!\n\n' +
      '**Darwin & Wallace’s Theory of Natural Selection (Accepted)**\n' +
      '1. **Overproduction:** Organisms produce more offspring than the environment can feed.\n' +
      '2. **Variation:** Individuals naturally differ (mutations, meiosis, sexual reproduction).\n' +
      '3. **Struggle for Existence:** Competition for food, space, mates.\n' +
      '4. **Survival of the Fittest:** Better-adapted individuals survive and **reproduce more**.\n' +
      '5. **Inheritance:** Helpful alleles pass to offspring, gradually shifting the population over generations (e.g., antibiotic-resistant bacteria, dark peppered moths in soot-blackened cities).',
    traps: [
      'Evolution happens to **POPULATIONS over generations** — an individual organism does NOT evolve during its own lifetime!',
    ],
  },
  'syl-ibass-biology-153': {
    title: 'Evidence of Evolution',
    outline: 'Fossils, homologous/analogous structures, embryology, vestigial organs',
    body:
      '**Five Pillars Supporting Evolution**\n' +
      '1. **Fossil Record (Palaeontology):** Deeper rock strata contain older, simpler organisms; upper strata show newer, more complex forms plus transitional fossils (e.g., *Archaeopteryx* linking reptiles and birds).\n' +
      '2. **Comparative Anatomy — Homologous vs Analogous Structures:**\n' +
      '   • **Homologous (Divergent evolution):** Same basic bone plan (pentadactyl limb: human arm, bat wing, whale flipper, horse leg) adapted for **different functions** → **common ancestor**.\n' +
      '   • **Analogous (Convergent evolution):** Different origin/structure but **same function** (bird wing vs butterfly wing) → **NO close common ancestor**.\n' +
      '3. **Vestigial Organs:** Reduced leftover structures with lost original function (human appendix, tailbone/coccyx, whale hip bones).\n' +
      '4. **Comparative Embryology:** Early vertebrate embryos (fish, bird, human) share gill slits and tails, showing shared ancestry.\n' +
      '5. **Molecular / Biochemical Evidence:** Near-identical DNA, genetic code, and cytochrome c proteins across closely related species.',
    traps: [
      '**Homologous** = same ancestry, different function (bat wing & human arm). **Analogous** = different ancestry, same function (bat wing & insect wing).',
    ],
  },
};
