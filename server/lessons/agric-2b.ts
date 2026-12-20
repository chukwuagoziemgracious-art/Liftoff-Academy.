import type { AuthoredLesson } from './types.ts';

export const AGRIC_PART_2B: Record<string, AuthoredLesson> = {
  'syl-ibass-agric-249': {
    title: 'Forest Management (Silviculture)',
    outline: 'Timber trees, regeneration, taungya, selective exploitation',
    body: `**1. Meaning and Importance of Forests**
**Silviculture** is the scientific **establishment, care, management, and sustainable harvesting of forests and timber trees**. Beyond timber, Nigeria’s forest reserves (e.g., Omo, Shasha, Okomu, Cross River, Sapoba) provide:
• **Economic products:** Timber/lumber (**Iroko, Mahogany, Obeche, Teak, Gmelina, Mansonia, Afara, Ebony**), firewood/charcoal, **gum arabic**, rubber, raffia, resins, dyes, honey, bushmeat, and medicinal herbs.
• **Ecological services:** **Watershed protection** (prevents flooding & keeps rivers flowing!), **erosion control**, **windbreaks/shelterbelts** (slows Sahel desertification!), **carbon sink** (absorbs CO₂, lowers global warming!), **wildlife habitat**, and **soil fertility** (leaf litter → humus).

**2. Major Forest Management Practices**
• **Forest Regulations & Reserves:** Licensing timber fellers, banning illegal logging/bush burning, minimum **girth-size cutting limits** (only mature trees felled!), and protecting designated forest reserves.
• **Selective Exploitation (Selective Logging):** Harvesting **ONLY mature, marketable trees** while leaving younger saplings and seed-bearing trees intact to regenerate naturally. Far better than clear-felling!
• **Regeneration (Replacing Harvested Trees):**
  – *Natural Regeneration:* Letting remaining mother trees drop seeds or stump-sprout (**coppicing**) naturally. Slow, unpredictable species mix.
  – *Artificial Regeneration:* Raising seedlings in a **nursery** and transplanting them deliberately (**Reforestation** = replanting a cleared/cut forest; **Afforestation** = planting trees on land **never previously forested**, e.g., grassland/semi-arid north!).
• **Taungya System (Classic JAMB Agroforestry!):** Farmers are granted temporary permission to **grow arable food crops** (maize, yam, cowpea, cassava) **between rows of young planted timber trees** (e.g., teak, *Gmelina*) during the first 2–4 years until tree canopies close!
  – *Benefits:* **Lowers forestry weeding cost**, gives landless farmers **food & income**, protects soil with crop cover, and ensures young trees get tended!
• **Shelterbelts & Alley Farming:** Planting rows of drought-tolerant trees (neem, eucalyptus, acacia) across prevailing northern winds to halt desertification and wind erosion.

**3. Effects of Deforestation**
Uncontrolled clearing triggers **sheet/gully erosion**, **loss of soil fertility & organic matter**, **siltation of dams/rivers**, **loss of biodiversity & wildlife extinction**, **desert encroachment**, and **reduced local rainfall / rising temperatures**.

**Worked Example 1 — Afforestation vs Reforestation**
*Problem:* Distinguish **afforestation** from **reforestation** using Nigerian geographical examples.
*Solution:*
1. **Afforestation:** Planting **neem/acacia trees on open arid grasslands** in Sokoto or Yobe that were **never dense forest** (e.g., Great Green Wall shelterbelt).
2. **Reforestation:** Replanting **teak/*Gmelina* seedlings inside a logged timber block** in Omo or Ondo Forest Reserve where forest previously existed.

**Worked Example 2 — Why Forestry Departments Favour Taungya**
*Problem:* Explain why foresters allow food-crop farmers inside newly planted teak estates for the first 3 years only.
*Solution:*
1. Farmers **clear weeds and protect young teak seedlings** free of charge while harvesting maize/cowpea; after ~3 years, **tree canopy shades out crops**, so farmers move to a new block.`,
    traps: [
      '**Taungya system** mixes **young timber trees + arable food crops** temporarily inside a **forest reserve** until the canopy closes!',
      '**Afforestation** = brand-new forest on **non-forest land**; **Reforestation** = **replanting** a cleared forest.',
      '**Selective exploitation** cuts only **mature trees above minimum girth** so younger stock sustains future timber yields.',
    ],
  },

  'syl-ibass-agric-250': {
    title: 'Classification of Farm Animals in West Africa',
    outline: 'Habitat, digestive tract (ruminant vs non-ruminant), breeds',
    body: `**1. Three Main Ways Farm Animals Are Classified**
• **By Habitat:** **Terrestrial** (land: cattle, goats, sheep, pigs, poultry, rabbits, camels) vs **Aquatic** (water: tilapia, catfish, prawns, oysters).
• **By Major Use:** **Meat** (beef cattle, broilers, pigs), **Dairy/Milk** (White Fulani, Friesian), **Eggs** (layers), **Work/Draught** (bulls, donkeys, camels), **Wool/Leather** (Sokoto Red goat — famous *Morocco leather*!), **Guard/Pets** (dogs).
• **By Digestive System (Most Important in JAMB!):**
  – **Ruminants (Polygastric — 4-Chambered Stomach):** **Cattle, Sheep, Goats, Camels (pseudo-ruminant), Buffaloes**. Chew the cud (**regurgitation**)! Stomach chambers: **Rumen** (*largest — microbial fermentation of cellulose!*), **Reticulum** (*honeycomb — traps nails/hardware, forms cud balls!*), **Omasum** (*manyplies — squeezes out water!*), **Abomasum** (*true stomach — secretes HCl & enzymes!*).
  – **Non-Ruminants (Monogastric — Simple Single Stomach):** **Pigs, Poultry (chickens, turkeys, ducks), Horses, Donkeys, Rabbits, Dogs**. **Cannot chew the cud!** *(Rabbits & horses digest some cellulose in an enlarged **caecum**!)*

**2. Key Indigenous vs Exotic Livestock Breeds in Nigeria**
• **Cattle (*Bos indicus* humped Zebu vs *Bos taurus* humpless):**
  – *White Fulani (Bunaji):* White coat, lyre horns — **largest Nigerian population**, dual-purpose (milk + beef + work).
  – *Sokoto Gudali:* Creamy-white, short horns, heavy dewlap — excellent beef/milk.
  – *Red Bororo (Rahaji):* Reddish-brown, long horns — nomadic, hardy, low milk.
  – ***N’Dama* & *Muturu* (West African Shorthorn):** **Humpless, small, TRYPANOTOLERANT** (naturally **resist trypanosomiasis** from tsetse flies in southern rainforests!).
  – *Exotic:* **Holstein-Friesian** (world’s top dairy milk!), **Jersey** (rich butterfat), **Hereford / Aberdeen Angus** (prime beef).
• **Goats:** **West African Dwarf (WAD)** (small, hardy, **trypanotolerant**, twins often — south!), **Red Sokoto / Maradi** (prized **Morocco leather skin!** — north!), **Sahel goat** (tall, slim, desert).
• **Sheep:** **Yankasa** (white with black eye-rings/ears — commonest!), **Uda** (distinctive **bicolour**: black/brown front, white rear!), **Balami** (large white ram, Borno), **West African Dwarf (WAD)** (south).
• **Pigs:** **Exotic** — **Large White (Yorkshire)** (most prolific white pig), **Landrace** (long body, floppy ears — bacon!), **Duroc** (reddish), **Hampshire** (black with white belt).
• **Poultry:** **Broilers** (meat — ready in 6–8 weeks!), **Layers** (eggs — *Isa Brown, Lohmann, White Leghorn*), **Cockerels**, **Noilers**, local indigenous chickens.

**Worked Example 1 — Ruminant vs Non-Ruminant Stomach**
*Problem:* Trace the exact order of food flow through a cow’s four stomach compartments and identify the **"true stomach"**.
*Solution:*
1. **Mouth → Rumen → (regurgitated & chewed as cud) → Reticulum → Omasum → Abomasum**.
2. **Abomasum** is the **true glandular stomach** (secretes HCl, pepsin, rennin).

**Worked Example 2 — Selecting Cattle for Ondo State Rainforest**
*Problem:* Why would a livestock farmer in Ondo State (heavy tsetse-fly zone) choose ***N’Dama*** or ***Muturu*** cattle over **Red Bororo**?
*Solution:*
1. ***N’Dama* and *Muturu*** are **trypanotolerant** (genetically resistant to **trypanosomiasis** spread by tsetse flies), whereas humped zebu (**Red Bororo**) quickly fall sick and die in humid forests!`,
    traps: [
      'A cow’s **true stomach** is the **ABOMASUM** — the **rumen** is the fermentation vat packed with cellulose-digesting microbes!',
      '***N’Dama*, *Muturu*, and *WAD goats/sheep*** are **trypanotolerant** (southern tsetse zone); **White Fulani & Sokoto Gudali** are **humped Zebu** (northern savannah).',
      '**Uda sheep** = **two-toned** (black/brown front, white back); **Sokoto Red goat** = world-famous **red leather skins**!',
    ],
  },

  'syl-ibass-agric-251': {
    title: 'Terminologies in Animal Production',
    outline: 'Male/female/young/castrated/parturition across 5 species',
    body: `**1. Why Animal Production Terminologies Are Tested Every Year**
JAMB routinely asks straight identification questions on exact scientific/farming terms for **adult male, adult female, young, castrated male, birthing (parturition), meat, and mating** across cattle, sheep, goats, pigs, rabbits, and poultry. **Do not guess — memorise the exact table below!**

**2. Complete Master Terminology Table**
• **Cattle (*Bos* spp.):**
  – Adult male: **Bull** | Adult female: **Cow** | Young (either sex): **Calf** (young female = **heifer** until first calf!)
  – Castrated male: **Steer / Bullock** (ox when used for work!)
  – Birthing (parturition): **Calving** | Meat: **Beef** (*calf meat = veal*) | Mating: **Service / Serving** | Group: **Herd**.
• **Sheep (*Ovis aries*):**
  – Adult male: **Ram (tup)** | Adult female: **Ewe** | Young: **Lamb**
  – Castrated male: **Wether**
  – Birthing: **Lambing** | Meat: **Mutton** (*young = lamb*) | Mating: **Tupping** | Group: **Flock**.
• **Goats (*Capra hircus*):**
  – Adult male: **Buck / Billy** | Adult female: **Doe / Nanny** | Young: **Kid**
  – Castrated male: **Wether** (sometimes *buckling* if uncastrated young)
  – Birthing: **Kidding** | Meat: **Chevon** | Mating: **Service** | Group: **Herd / Flock**.
• **Pigs / Swine (*Sus scrofa*):**
  – Adult male: **Boar** | Adult female: **Sow** (*young unbred female = **gilt**!*) | Young: **Piglet**
  – Castrated male: **Barrow / Hog**
  – Birthing: **Farrowing** | Meat: **Pork** (*cured belly/back = **bacon / ham***) | Mating: **Service** | Group: **Herd / Drove / Sounder**.
• **Rabbits (*Oryctolagus cuniculus*):**
  – Adult male: **Buck** | Adult female: **Doe** | Young: **Kit / Kitten / Bunny**
  – Birthing: **Kindling** | Meat: **Rabbit meat** | Group: **Colony / Warrens**.
• **Poultry / Chickens (*Gallus domesticus*):**
  – Adult male: **Cock / Rooster** (*young male = cockerel*) | Adult female: **Hen** (*young female = **pullet**!*) | Young: **Chick**
  – Castrated male: **Capon** *(surgical caponisation makes meat tender & heavier!)*
  – Birthing/laying: **Hatching** (after 21 days incubation!) | Meat: **Poultry / Chicken** | Group: **Flock**.

**3. Key Husbandry Action Terms**
• **Castration:** Removing/disabling testes of young males not kept for breeding (makes animals **docile**, fattens meat faster, stops unwanted mating/foul boar taint!). Done with **Burdizzo** (bloodless crush), **elastrator rubber ring**, or scalpel.
• **Culling:** Removing **unproductive, sick, old, or defective** animals from the herd/flock to save feed!
• **Weaning:** Separating young animals permanently from mother’s milk onto solid feed.
• **Flushing:** Feeding **extra high-energy/protein diet** before mating to boost **ovulation & twinning rate**!
• **Steaming Up:** Extra nutritious feeding during **late pregnancy** to prepare mother for strong birth and high milk yield.
• **Candling:** Holding a hatching egg against a bright light to check **fertility/embryo development**.

**Worked Example 1 — Identifying Exact Terms**
*Problem:* Give the correct term for: (a) a young female pig before her first litter, (b) a castrated rooster, (c) the act of giving birth in rabbits, and (d) goat meat.
*Solution:*
1. **(a)** **Gilt**; **(b)** **Capon**; **(c)** **Kindling**; **(d)** **Chevon**.

**Worked Example 2 — Flushing vs Steaming Up**
*Problem:* A sheep farmer increases concentrate feed for ewes **two weeks BEFORE introducing rams**, and again **four weeks BEFORE lambing**. Name each practice.
*Solution:*
1. Before mating = **Flushing** (increases ovulation/twinning!).
2. Late pregnancy = **Steaming up** (supports rapid foetal growth and colostrum/milk production!).`,
    traps: [
      '**Gilt** = young female **pig**; **Heifer** = young female **cow**; **Pullet** = young female **chicken**!',
      '**Chevon** = **goat** meat; **Mutton** = **sheep** meat; **Beef** = **cattle** meat; **Pork** = **pig** meat.',
      '**Farrowing** = pigs; **Kindling** = rabbits; **Kidding** = goats; **Lambing** = sheep; **Calving** = cattle!',
    ],
  },

  'syl-ibass-agric-252': {
    title: 'Anatomy & Physiology of Farm Animals',
    outline: 'Avian digestive tract, ruminant gut, lactation, blood',
    body: `**1. Avian (Poultry) Digestive System — Unique Adaptations**
Birds have **NO teeth** and **NO lips** — instead, evolution gave them specialised organs adapted for rapid flight-weight digestion:
**Beak** (picks grain/insects) → **Oesophagus** → **Crop** (*soft pouch storing and **moistening/softening** grain!*) → **Proventriculus** (*true glandular stomach — secretes **HCl + pepsin**!*) → **Gizzard (Ventriculus)** (*thick muscular walls containing swallowed **grit/small stones** that **mechanically GRIND** hard grain in place of teeth!*) → **Small Intestine / Duodenum** (*bile + pancreatic enzymes digest & absorb!*) → **Caeca (pair)** (*minor microbial fibre breakdown & water absorption*) → **Large Intestine** → **Cloaca (Vent)** (*single common exit for faeces, urine [white **uric acid**!], and eggs!*).

**2. Ruminant Digestive System & Microbial Symbiosis**
Ruminants swallow coarse fibrous grass almost unchewed straight into the **Rumen** (**~80% of stomach capacity!**). Billions of symbiotic **bacteria, protozoa, and fungi** inside the warm oxygen-free rumen:
1. Secrete **cellulase** enzyme to break down tough **cellulose** (impossible for mammals alone!) into **volatile fatty acids (VFAs)** — the cow’s main **energy source**!
2. Synthesise **B-complex vitamins & Vitamin K** and convert cheap non-protein nitrogen (**urea**) into **microbial protein**!
3. Produce **CO₂ & methane (CH₄)** gases (eructated/belched out — blockage causes deadly **bloat**!).
Later, the **reticulum** forms soft balls (**cud**) pushed back to the mouth (**rumination / chewing the cud**). Re-swallowed cud bypasses into **omasum** (absorbs water/minerals) → **abomasum** (true stomach — digests microbes + protein with HCl/pepsin!).

**3. Lactation (Milk Production) & Heat Regulation**
• **Milk Synthesis:** Mammary gland alveoli build milk from blood nutrients. **Prolactin** stimulates milk **production**; **oxytocin** triggers milk **let-down** (ejection) when calf suckles or milker massages the udder! *(Stress/adrenaline **blocks oxytocin**, holding milk back!)*
• **Colostrum:** First thick yellowish milk produced for **2–4 days after birth** — **packed with maternal antibodies**, protein, and Vitamin A. *Calves/kids MUST drink colostrum within hours for passive immunity!*
• **Thermoregulation:** Farm animals are **warm-blooded (homoiothermic)**. In hot Nigerian weather, cattle/pigs **lack heavy sweating** (pigs wallow/pant; chickens pant with wings spread — **drop in feed intake & egg production!**). Provide shade, cross-ventilation, and cool clean water!

**4. Blood & Circulatory Highlights**
Blood (plasma + RBCs, WBCs, platelets) transports **O₂, nutrients, hormones, CO₂, and urea**, defends against infection, and regulates body heat. Normal poultry body temperature (~**41 °C**) is higher than cattle (~**38.5 °C**) or pigs (~**39 °C**).

**Worked Example 1 — Explaining the Gizzard & Grit**
*Problem:* A poultry farmer raises layers in battery cages without providing coarse sand or granite **grit**. Explain which organ malfunctions and how digestion suffers.
*Solution:*
1. The **gizzard (ventriculus)** relies on swallowed **grit/stones** as *"millstones"* to **mechanically grind** whole grain. Without grit, food passes **poorly crushed**, cutting nutrient digestion and feed efficiency!

**Worked Example 2 — Why Colostrum Cannot Be Skipped**
*Problem:* Explain why a newborn calf separated from its dam before drinking **colostrum** frequently dies of infections within weeks.
*Solution:*
1. Cattle placentas transfer **few antibodies before birth**. **Colostrum** delivers vital **ready-made antibodies (passive immunity)**, plus laxative minerals to clear the gut!`,
    traps: [
      'In poultry, the **proventriculus** is the **chemical/true stomach**; the **gizzard** does **mechanical grinding** (with grit)!',
      '**Oxytocin** causes **milk let-down**; **prolactin** drives **milk synthesis**; **fright/adrenaline blocks oxytocin**!',
      'Birds excrete **solid white uric acid** (conserves water) together with faeces through the **cloaca**!',
    ],
  },

  'syl-ibass-agric-253': {
    title: 'Reproduction in Farm Animals',
    outline: 'Oestrus cycle, heat signs, gestation lengths, artificial insemination',
    body: `**1. Reproductive Terminology & Hormones**
• **Puberty:** Age at which an animal becomes sexually mature and produces viable gametes (e.g., cattle ~8–15 mths, sheep/goats ~5–8 mths, pigs ~6–8 mths).
• **Oestrus Cycle (Heat Cycle):** Regular recurring hormonal cycle in non-pregnant female mammals controlled by **FSH** (follicle growth), **Oestrogen** (triggers **heat/oestrus** behaviour!), **LH** (causes **ovulation**!), and **Progesterone** (maintains pregnancy!).
• **Oestrus (Heat Period):** Brief window (**12–24 hrs** in cows; **2–3 days** in sows!) when the female is **sexually receptive** and allows mounting (**standing heat** — best moment to mate or perform **AI**!).

**2. Signs of Heat (Oestrus) in Farm Animals**
1. **Standing still to be mounted** by other females or males *(most reliable sign!)*.
2. **Restlessness, frequent bellowing/bleating**, drop in appetite and milk yield.
3. **Swollen, reddened vulva** with **clear stringy mucus discharge**.
4. **Mounting other herd mates** and tail-wagging.

**3. Exact Gestation Periods & Cycle Lengths (Classic JAMB!)**
Memorise this compact table — tested almost every single year:
• **Cow (Cattle):** Oestrus cycle = **21 days** | Gestation = **~280–283 days (~9 months)**!
• **Ewe (Sheep):** Oestrus cycle = **17 days** | Gestation = **~147–150 days (~5 months)**!
• **Doe (Goat):** Oestrus cycle = **21 days** | Gestation = **~147–150 days (~5 months)**!
• **Sow (Pig):** Oestrus cycle = **21 days** | Gestation = **~114 days (3 months, 3 weeks, 3 days!)**!
• **Doe (Rabbit):** Induced ovulator (mates anytime) | Gestation = **~30–32 days (~1 month)**!
• **Poultry (Chicken egg incubation):** **21 days** *(duck/turkey = **28 days**!)*.

**4. Parturition & Artificial Insemination (AI)**
• **Signs of Approaching Birth:** Udder swells tight and fills with colostrum, **pelvic ligaments relax** (sunken flanks), nesting/isolation behaviour, restlessness, breaking of **water bag**.
• **Artificial Insemination (AI):** Collecting semen via artificial vagina from a **genetically superior bull**, inspecting motility, diluting, freezing in **liquid nitrogen (−196 °C)**, and inserting into the uterus/cervix of a cow on heat using a sterile catheter.
  – *Pros:* **One top bull sires thousands**; eliminates buying/feeding dangerous bulls; stops **venereal diseases** (brucellosis); enables international imports of top dairy genetics!
  – *Cons:* Needs **trained technicians**, **accurate heat detection**, reliable cold-chain liquid nitrogen!

**Worked Example 1 — Calculating Expected Calving Date**
*Problem:* A White Fulani cow is successfully served on **March 1**. Using the standard **283-day gestation period**, estimate when she should calve.
*Solution:*
1. 283 days ≈ **9 months + 10 days**.
2. March 1 + 9 months = December 1; add ~10 days → **approximately December 10–11**!

**Worked Example 2 — Pig Gestation Memory Rule**
*Problem:* A sow is mated on **May 1**. Use the classic farming rule to predict her **farrowing date**.
*Solution:*
1. Pig gestation = **3 months, 3 weeks, 3 days (114 days)**.
2. May 1 + 3 months = August 1 → + 24 days = **~August 24–25**!`,
    traps: [
      'Memorise **Gestation:** Cow **~283 d (9 m)**; Goat/Sheep **~150 d (5 m)**; Pig **114 d (3m 3w 3d)**; Rabbit **~31 d (1 m)**; Chicken incubation **21 d**!',
      'The **AM–PM Rule** for AI in cows: heat noticed in **morning** → inseminate **evening**; heat noticed in **evening** → inseminate **next morning**!',
      '**Standing still to be mounted** is the **single surest sign** of heat — not merely vocalising.',
    ],
  },
};
