import type { AuthoredLesson } from './types.ts';

export const AGRIC_LESSONS: Record<string, AuthoredLesson> = {
  'syl-ibass-agric-228': {
    title: 'Meaning & Scope of Agriculture',
    outline: 'Definition, branches (crops, livestock, forestry, fisheries, engineering)',
    body:
      '**Agriculture** is the science and art of cultivating soil, growing crops, and rearing animals for human food, clothing, shelter, and income.\n' +
      '**Key Branches:** Agronomy (crops), Horticulture (fruits/vegetables/flowers), Animal Science/Husbandry, **Forestry** (timber & wildlife), **Fisheries/Aquaculture**, Agricultural Economics & Extension, and **Agricultural Engineering** (machinery, irrigation, storage).',
    traps: ['Agriculture goes beyond farming — it includes **processing, storage, marketing, forestry, and beekeeping**!'],
  },
  'syl-ibass-agric-229': {
    title: 'Importance of Agriculture',
    outline: 'Food, jobs, raw materials, foreign exchange, rural income',
    body:
      'Agriculture supplies **food** (carbohydrates, proteins, vitamins), **employment** (largest employer in rural West Africa), **industrial raw materials** (cocoa → chocolate, cotton → textiles, oil palm → soap/margarine, timber → paper), **foreign exchange** (non-oil exports), **income for farmers**, and **shelter/clothing**.',
    traps: ['Always separate **subsistence** (family consumption, small plots, hand tools) from **commercial** (profit/export, large scale, mechanized).'],
  },
  'syl-ibass-agric-230': {
    title: 'Agricultural Ecology & Climate Factors',
    outline: 'Agro-ecological zones, rainfall, temperature, light, biotic factors',
    body:
      '**Climatic Factors:** Rainfall (amount & distribution), temperature (optimum crop growth), light/photoperiod (**short-day** vs **long-day** crops), humidity (high humidity encourages fungal disease!), wind (pollination vs lodging).\n' +
      '**Biotic Factors:** Soil microbes (*Rhizobium* fixes N₂), pests, weeds, pollinators, parasites, diseases.\n' +
      '**Nigeria Agro-Zones:** Rainforest (cocoa, oil palm, cassava, plantain) | Savanna (maize, sorghum, millet, groundnut, cowpea, cattle).',
    traps: ['High **relative humidity** promotes **fungal diseases** (like black pod of cocoa) and slows crop drying!'],
  },
  'syl-ibass-agric-231': {
    title: 'Agricultural Genetics & Crop/Livestock Breeding',
    outline: 'Mendel ratios, selection, hybridization, inbreeding vs outbreeding',
    body:
      '**Breeding Methods:**\n' +
      '• **Introduction:** Importing improved foreign breeds/varieties.\n' +
      '• **Selection:** Picking best-performing parents (mass/pedigree selection).\n' +
      '• **Hybridization (Crossbreeding):** Crossing two distinct lines to achieve **hybrid vigour (heterosis)** — higher yield, disease resistance!\n' +
      '• **Inbreeding:** Mating close relatives (fixes uniform traits, but **reduces vigour** and exposes bad recessive defects).',
    traps: ['**Hybrid vigour (heterosis)** comes from **crossbreeding unrelated lines** — never continuous inbreeding!'],
  },
  'syl-ibass-agric-232': {
    title: 'Farm Inputs (Seeds, Fertilizers, Chemicals & Credit)',
    outline: 'Certified seeds, NPK fertilizers, agrochemicals, irrigation, credit',
    body:
      'Essential farm inputs include **improved/certified seeds**, **fertilizers** (organic manure vs inorganic NPK, urea), **agrochemicals** (herbicides, insecticides, fungicides), **irrigation equipment**, **feed/vaccines**, **machinery**, and **agricultural credit** (Bank of Agriculture, microfinance).',
    traps: ['**NPK 15:15:15** contains 15% N, 15% P₂O₅, and 15% K₂O — in a 50 kg bag, each nutrient weighs **7.5 kg**!'],
  },
  'syl-ibass-agric-233': {
    title: 'History of Agricultural Development in West Africa',
    outline: 'Shifting cultivation, cash crops, colonial marketing boards, reforms',
    body:
      'Evolution moved from **hunting/gathering → subsistence shifting cultivation → settled rotational farming → colonial export cash-crop plantations** (cocoa, rubber, groundnut, palm oil) → **post-independence mechanization & research institutes** (IITA Ibadan, NIFOR Benin, CRIN Ibadan, NRCRI Umudike, NCRI Badeggi, NAPRI Zaria).',
    traps: ['Match Nigerian institutes: **IITA** (tropical crops, Ibadan) | **NIFOR** (oil palm, Benin) | **CRIN** (cocoa, Ibadan) | **NRCRI** (roots/yam/cassava, Umudike).'],
  },
  'syl-ibass-agric-234': {
    title: 'Roles of Government & NGOs in Agriculture',
    outline: 'Subsidies, extension, research, Land Use Act, RBDA, NGOs',
    body:
      '**Government Roles:** Agricultural policies, **input subsidies**, rural roads/dams (River Basin Development Authorities), **extension services** (ADPs), **quarantine & pest control**, soft loans (**Bank of Agriculture**), research institutes, **Land Use Act (1978)**.\n' +
      '**NGOs:** Grassroots training, micro-credit, drought relief, improved seed distribution, women/youth empowerment.',
    traps: ['The **Land Use Act of 1978** vested all land in each Nigerian state in the **State Governor** in trust for the people!'],
  },
  'syl-ibass-agric-236': {
    title: 'Soil Water, Drainage & Conservation',
    outline: 'Gravitational/capillary/hygroscopic water, erosion types, conservation',
    body:
      '**Forms of Soil Water:** **Gravitational** (drains fast, unavailable), **Capillary** (**held in micropores — AVAILABLE to plant roots!**), **Hygroscopic** (tight film on particles — unavailable).\n' +
      '**Erosion Types:** Splash → Sheet → Rill → **Gully** (worst, deep trenches!).\n' +
      '**Control:** Contour ploughing, terracing, strip cropping, **mulching**, cover crops, windbreaks, afforestation, **liming** (fixes acidic soils).',
    traps: ['Plants absorb mainly **capillary water** — gravitational water drains away and hygroscopic water is held too tightly!'],
  },
  'syl-ibass-agric-237': {
    title: 'Soil Fertility & Plant Nutrients',
    outline: 'Macro/micronutrients, NPK roles, deficiency symptoms, manure vs fertilizer',
    body:
      '**Macronutrients:** **N** (leafy growth — lack = **chlorosis/yellowing**), **P** (roots, flowering — lack = **purple leaves**), **K** (disease resistance, tubers, fruiting — lack = **scorched leaf edges**), Ca, Mg, S.\n' +
      '**Micronutrients (trace):** Fe, Zn, Cu, B, Mn, Mo.\n' +
      '**Organic Manure (compost, farmyard, green manure):** Adds humus, improves soil structure, releases slowly. **Inorganic Fertilizer (urea, SSP, NPK):** High exact nutrient concentration, fast acting, **does NOT add humus**.',
    traps: ['Excessive **inorganic fertilizer** alone can lower soil pH (acidify soil) and damage crumb structure — combine with organic manure!'],
  },
  'syl-ibass-agric-238': {
    title: 'Land Preparation & Soil Tillage',
    outline: 'Clearing, stumping, primary (ploughing) vs secondary (harrowing), ridging',
    body:
      'Steps: **Surveying → Land clearing → Stumping → Ploughing (primary tillage — breaks hard pan & buries weeds) → Harrowing (secondary tillage — breaks clods into fine tilth) → Ridging/Mounding**.\n' +
      '**Zero/Minimum Tillage:** Leaves residue undisturbed to preserve moisture and prevent erosion.',
    traps: ['**Ploughing** is *primary* tillage (cuts/inverts big slices); **harrowing** is *secondary* tillage (pulverizes clods to fine seedbed!).'],
  },
  'syl-ibass-agric-239': {
    title: 'Plant Forms & Functions',
    outline: 'Root/stem/leaf/flower functions, monocot vs dicot',
    body:
      '**Roots:** Anchor plant, absorb water/minerals, store food (cassava, carrot). **Stems:** Support leaves/flowers, transport water (xylem) & food (phloem). **Leaves:** Photosynthesis, transpiration, gas exchange. **Flowers:** Sexual reproduction (**ovary → fruit, ovule → seed**).\n' +
      '**Monocots** (maize, rice, oil palm): fibrous roots, parallel veins, 1 cotyledon. **Dicots** (beans, cocoa, mango): taproot, net veins, 2 cotyledons.',
    traps: ['Yam is a modified **stem tuber** (has buds/"eyes"); cassava & sweet potato are **root tubers**!'],
  },
  'syl-ibass-agric-240': {
    title: 'Plant Growth, Development & Reproduction',
    outline: 'Germination conditions, dormancy, pollination, fertilization',
    body:
      'Germination requires **water, oxygen, and suitable temperature**. **Seed dormancy** prevents premature sprouting — broken by scarification, soaking, or cold treatment.\n' +
      '**Pollination** (self vs cross) → **Double fertilization** → fruit/seed formation. **Viability test:** Floating/sinking test or **germination % = (sprouted ÷ tested) × 100%**.',
    traps: ['Good maize/cowpea seed viability for planting should be **≥ 80–85%**.'],
  },
  'syl-ibass-agric-241': {
    title: 'Plant Propagation Methods (Sexual vs Asexual)',
    outline: 'Seeds vs cuttings/budding/grafting/layering/suckers/setts',
    body:
      '• **Sexual (Seeds):** Cheap, stores easily, introduces variation (maize, rice, tomato).\n' +
      '• **Asexual / Vegetative (Clones — true-to-type, faster fruiting!):**\n' +
      '  - **Stem cuttings:** Cassava, sugarcane, sweet potato.\n' +
      '  - **Tubers / Setts / Minisetts:** Yam, Irish potato.\n' +
      '  - **Suckers:** Banana, plantain, pineapple.\n' +
      '  - **Bulbs:** Onion, garlic | **Rhizomes:** Ginger, turmeric.\n' +
      '  - **Budding & Grafting:** Joining a desirable **scion (top shoot/bud)** onto a hardy **rootstock (bottom)** — citrus, mango, cocoa, rubber.',
    traps: ['In budding/grafting, the **rootstock** gives root strength/disease tolerance and the **scion** determines the **fruit quality**!'],
  },
  'syl-ibass-agric-242': {
    title: 'Cropping Systems, Patterns & Plant Population',
    outline: 'Mono/mixed/intercropping, crop rotation, population/hectare math',
    body:
      '• **Cropping Systems:** *Monocropping*, *Mixed cropping* (2+ crops mixed simultaneously — spreads risk), *Intercropping*, *Relay cropping*, **Crop Rotation** (4-yr cycle including **legume** to fix N₂ & break pest cycles!), *Alley cropping*, *Taungya* (crops grown between young forest trees).\n' +
      '• **Plant Population Formula:**\n' +
      '  **1 hectare = 10,000 m²**.\n' +
      '  **Population = (Area in m² ÷ Spacing in m²) × Seeds per stand**.\n' +
      '  Example: Maize spaced **1 m × 0.5 m** (2 seeds/stand) on 1 ha = (10,000 ÷ 0.5) × 2 = **40,000 plants**!',
    traps: ['Always convert spacing from **cm to metres** (÷ 100) before dividing into **10,000 m²**!'],
  },
  'syl-ibass-agric-243': {
    title: 'Crop Husbandry (Cereals, Legumes, Roots & Tree Crops)',
    outline: 'Maize, rice, cowpea, cassava, yam, cocoa, oil palm, rubber',
    body:
      '• **Cereals:** Maize, rice, sorghum, millet (rich in carbs; spacing, weeding, top-dressing with N).\n' +
      '• **Legumes:** Cowpea, groundnut, soybean (rich in protein; **fix atmospheric N₂**!).\n' +
      '• **Roots & Tubers:** Cassava (stem cuttings, drought-tolerant, low nutrient soil), Yam (setts, **staking** raises leaf exposure to sun!).\n' +
      '• **Tree / Beverage Crops:** **Cocoa** (needs **shade** when young, humid forest), **Oil palm** (polybag nursery → field ~9 m triangular spacing), **Rubber** (latex tapping).',
    traps: ['Always provide **shade** for young **cocoa** seedlings (often planted with plantain/banana)!'],
  },
  'syl-ibass-agric-244': {
    title: 'Pasture & Forage Crops',
    outline: 'Natural vs artificial pasture, grasses vs legumes, hay vs silage',
    body:
      '**Common West African Forage Plants**\n' +
      '• **Grasses (energy):** Elephant grass (*Pennisetum purpureum*), Guinea grass (*Panicum maximum*), Giant star grass, Carpet grass.\n' +
      '• **Legumes (protein + N₂):** *Centrosema*, *Stylosanthes* (Stylo), *Pueraria* (Kudzu), *Calopogonium*.\n' +
      '**Conservation:** **Hay** (sun-dried forage), **Silage** (fermented green forage packed airtight in a silo — keeps juice & nutrients!). **Rotational grazing** prevents overgrazing and breaks worm cycles.',
    traps: ['**Silage** is preserved *anaerobically* (no air!) in a pit/silo; **Hay** is preserved simply by *drying*.'],
  },
  'syl-ibass-agric-245': {
    title: 'Floriculture (Ornamental Plants)',
    outline: 'Trees/shrubs/flowers, hibiscus/bougainvillea/ixora, landscaping',
    body:
      '**Floriculture** grows ornamental plants for beauty, shade, erosion control, air purification, and commercial cut-flower income.\n' +
      'Examples: *Hibiscus, Bougainvillea, Ixora, Allamanda, Croton, Royal Palm, Carpet/Bahama grass lawns*. Maintained via pruning, watering, mulching, and pest control.',
    traps: ['Ornamental hedges also act as **windbreaks**, privacy screens, and noise barriers.'],
  },
  'syl-ibass-agric-246': {
    title: 'Weeds: Types, Effects & Control',
    outline: 'Annual/perennial, Striga, mechanical/chemical/biological control',
    body:
      'A **weed** is an unwanted plant growing where it isn’t desired (e.g., *Striga* [witchweed — parasitic on maize/sorghum!], spear grass *Imperata*, Tridax, Siam weed *Chromolaena*).\n' +
      '**Effects:** Compete for water/light/nutrients, harbour pests/diseases, cut yield, lower quality.\n' +
      '**Control:** **Cultural** (mulching, cover crops, crop rotation), **Mechanical** (hoeing, slashing), **Biological** (natural enemies), **Chemical** (herbicides: *pre-emergence* vs *post-emergence*; *selective* vs *non-selective*).',
    traps: ['**Pre-emergence herbicides** are sprayed **after planting but BEFORE crop/weed seedlings sprout**!'],
  },
  'syl-ibass-agric-247': {
    title: 'Crop Diseases (Fungi, Bacteria, Viruses & Nematodes)',
    outline: 'Black pod, cassava mosaic, maize streak, blight, wilt, control',
    body:
      '• **Fungal Diseases:** Cocoa **black pod** (*Phytophthora*), maize rust/smut, groundnut *tikka* leaf spot, rice blast, damping-off. Control: **fungicides**, resistant varieties, spacing/ventilation.\n' +
      '• **Viral Diseases (insect vectors — NO cure!):** **Cassava mosaic** (whitefly), **Maize streak** (leafhopper), **Groundnut rosette** (aphid), Cocoa swollen shoot (mealybug). Control: **roguing (uproot & burn)**, resistant cultivars, vector control.\n' +
      '• **Bacterial:** Bacterial blight/wilt. **Nematodes:** Root-knot galls.',
    traps: ['**Viral crop diseases** cannot be cured by fungicides — destroy infected plants (**roguing**) and control the **insect vector**!'],
  },
  'syl-ibass-agric-248': {
    title: 'Crop Pests: Mouthparts & Control',
    outline: 'Biting/chewing vs piercing/sucking, storage pests, IPM',
    body:
      '• **Biting & Chewing Pests:** Locusts, grasshoppers, beetles, caterpillars, termites (destroy leaves/stems).\n' +
      '• **Piercing & Sucking Pests:** Aphids, whiteflies, mealybugs, capsids/mirids, cotton stainers (suck sap & **transmit viruses**!).\n' +
      '• **Boring Pests:** Stem borers (maize), cocoa pod borers.\n' +
      '• **Storage Pests:** Maize/bean **weevils** (*Sitophilus*, *Callosobruchus*) — prevented by proper drying (<13% moisture), airtight silos/hermetic bags, and safe storage dust.',
    traps: ['Piercing-and-sucking pests cause **double damage**: sap loss AND **viral disease transmission**!'],
  },
  'syl-ibass-agric-249': {
    title: 'Forest Management (Silviculture)',
    outline: 'Afforestation/reforestation, taungya, selective logging, deforestation',
    body:
      '**Silviculture** manages forests sustainably for timber (Iroko, Mahogany, Obeche, Teak), fuelwood, rubber, watershed protection, and climate regulation.\n' +
      '**Key Practices:** **Afforestation** (planting trees where none existed), **Reforestation** (replanting cleared forest), **Selective exploitation** (cutting mature trees only), **Taungya system** (growing arable crops alongside young tree seedlings), firebreaks, strict anti-poaching laws.',
    traps: ['**Afforestation** = new forest on bare land; **Reforestation** = replacing felled forest!'],
  },
  'syl-ibass-agric-250': {
    title: 'Classification of Farm Animals in West Africa',
    outline: 'Ruminants vs non-ruminants, cattle/sheep/goat/pig/poultry breeds',
    body:
      '• **Ruminants (4-chambered stomach: Rumen, Reticulum, Omasum, Abomasum):** Cattle (*White Fulani, Sokoto Gudali, Ndama* — **trypanotolerant!**), Sheep (*Yankasa, Uda, Balami*), Goats (*West African Dwarf [WAD], Sokoto Red*).\n' +
      '• **Non-Ruminants (Monogastric):** Pigs, poultry (chicken, turkey, duck), rabbits, horses (hindgut fermenter).\n' +
      '**Abomasum** = the "true stomach" (secretes acid/enzymes!).',
    traps: ['**Ndama** cattle and **WAD** goats/sheep are famous for **trypanotolerance** (resisting sleeping sickness in tsetse zones)!'],
  },
  'syl-ibass-agric-251': {
    title: 'Terminologies in Animal Production',
    outline: 'Bull/cow/heifer, boar/sow/gilt, buck/doe, capon, gestation/parturition',
    body:
      '• **Cattle:** Bull (male), Cow (mature female), **Heifer** (young female before calving), Calf, Steer (castrated male). Gestation ~**283 days**; *calving*.\n' +
      '• **Sheep:** Ram, Ewe, Lamb, Wether (castrated). ~**150 days**; *lambing*.\n' +
      '• **Goats:** Buck/Billy, Doe/Nanny, Kid. ~**150 days**; *kidding*.\n' +
      '• **Pigs:** Boar, Sow, **Gilt** (young female), Piglet, Barrow. ~**114 days** (3m 3w 3d!); *farrowing*.\n' +
      '• **Poultry:** Cock, Hen, **Capon** (castrated male chicken), **Pullet** (young hen), **Broiler** (meat), **Layer** (eggs). Incubation: **21 days** (chicken)!',
    traps: ['Memorize pig gestation (**114 days** = 3 months, 3 weeks, 3 days) and chicken egg incubation (**21 days**)!'],
  },
  'syl-ibass-agric-252': {
    title: 'Anatomy & Physiology of Farm Animals',
    outline: 'Digestive tract (crop/gizzard/rumen), circulation, respiration',
    body:
      '• **Poultry Digestion (no teeth!):** **Crop** (stores/softens feed) → **Proventriculus** (true glandular stomach) → **Gizzard** (muscular grinder using tiny grit stones!) → Intestine → Cloaca.\n' +
      '• **Ruminant Digestion:** **Rumen** (largest — microbes digest cellulose!) → **Reticulum** (honeycomb) → **Omasum** (absorbs water) → **Abomasum** (true enzymatic stomach!).',
    traps: ['In poultry, the **gizzard** mechanically grinds food; the **proventriculus** secretes digestive juices!'],
  },
  'syl-ibass-agric-253': {
    title: 'Reproduction in Farm Animals',
    outline: 'Oestrus cycle, heat signs, mating, AI, lactation, colostrum',
    body:
      '• **Oestrus (Heat Period):** When the female is receptive and ovulates (signs: restlessness, mounting others, swollen vulva, clear mucus discharge).\n' +
      '• **Artificial Insemination (AI):** Depositing frozen/screened semen from superior bulls into females — spreads top genetics cheaply, cuts STD risk, avoids keeping heavy dangerous bulls.\n' +
      '• **Colostrum:** First thick yellow milk after birth — **rich in antibodies (passive immunity)** & vitamins for newborns!',
    traps: ['Newborns MUST receive **colostrum** within hours of birth for **disease-fighting antibodies**!'],
  },
  'syl-ibass-agric-254': {
    title: 'Animal Nutrition & Ration Formulation',
    outline: 'Nutrients, maintenance vs production ration, FCR, malnutrition',
    body:
      '• **Ration Types:** *Maintenance ration* (keeps animal alive at constant weight) vs *Production ration* (extra nutrients for eggs, milk, growth, pregnancy).\n' +
      '• **Balanced Diet:** Carbs/fats (energy), Proteins (fishmeal, groundnut cake, soybean meal), Vitamins, Minerals (bone meal, oyster shell for **strong eggshells**!), Fibre, Water.\n' +
      '• **Deficiencies:** Rickets (Ca/P/Vit D), Anaemia (Fe), Night blindness (Vit A), Goitre (I), Perosis (Mn).\n' +
      '• **Feed Conversion Ratio (FCR) = Feed consumed (kg) ÷ Weight gain (kg)** (lower FCR = better efficiency!).',
    traps: ['A **lower** FCR (e.g., 1.8 vs 3.2) means the bird/pig converts feed into meat **MORE efficiently**!'],
  },
  'syl-ibass-agric-255': {
    title: 'Livestock Management (Poultry, Cattle, Pigs, Goats)',
    outline: 'Battery cage vs deep litter, brooding, debeaking, castration',
    body:
      '• **Intensive Poultry:** **Deep litter** (wood shavings on floor — lower cost, birds move) vs **Battery cage** (stacked cages — cleaner eggs, no cannibalism/broodiness, easy records, higher cost).\n' +
      '• **Brooding:** Raising day-old chicks with **heat lamp/stove**, clean water, starter mash.\n' +
      '• **Routine Practices:** **Debeaking** (stops pecking/cannibalism), **Castration** (Burdizzo/ring — calmer meat animals, prevents unwanted mating), **Culling** (removing unproductive sick birds), **Dehorning**, **Ear-tagging**.',
    traps: ['**Battery cage** maximizes egg cleanliness & culling accuracy; **deep litter** allows higher movement and lower initial cost.'],
  },
  'syl-ibass-agric-256': {
    title: 'Animal Health, Diseases & Parasites',
    outline: 'Viral/bacterial/protozoan diseases, ticks/worms, vaccination, quarantine',
    body:
      '• **Viral (prevent by VACCINATION — no antibiotic cure!):** **Newcastle disease** (poultry — twisted neck!), **Foot-and-mouth**, **Rinderpest**, **Swine fever**.\n' +
      '• **Bacterial:** **Anthrax**, **Brucellosis**, **Tuberculosis**, **Fowl typhoid**.\n' +
      '• **Protozoan:** **Trypanosomiasis** (*tsetse fly*), **Coccidiosis** (bloody droppings in chicks!), **Babesiosis** (*ticks*).\n' +
      '• **Parasites:** Ectoparasites (ticks, lice, mites — **dipping/spraying**); Endoparasites (tapeworm, liver fluke, roundworm — **deworming/drenching**!).',
    traps: ['**Antibiotics** treat **bacteria**, NOT **viruses** (Newcastle, Foot-and-mouth)! Prevent viral diseases with **vaccines & biosecurity**.'],
  },
  'syl-ibass-agric-257': {
    title: 'Fisheries & Wildlife Management',
    outline: 'Aquaculture, pond construction, liming, stocking, wildlife reserves',
    body:
      '**Fish Pond Steps:** Site selection (clay soil holds water!) → Pond excavation → **Liming** (adjusts pH & kills parasites) → **Fertilization** (manure grows green **plankton** food!) → Stocking fingerlings (catfish *Clarias*, tilapia) → Feeding → Harvesting.\n' +
      '**Wildlife Reserves:** Yankari, Kainji Lake, Cross River, Old Oyo National Parks protect endangered species and boost ecotourism.',
    traps: ['**Liming** a fish pond neutralizes acidity and sanitizes; **fertilizing** grows natural **plankton** feed for fingerlings!'],
  },
  'syl-ibass-agric-258': {
    title: 'Bee-Keeping (Apiculture)',
    outline: 'Worker/queen/drone roles, hives, honey/beeswax, pollination',
    body:
      '**Honeybee Colony Castes:** **Queen** (only fertile egg-layer, 1/hive), **Drones** (males — mate with queen only, no stinger), **Workers** (sterile females — collect nectar/pollen, make honey/wax, defend hive, nurse brood!).\n' +
      '**Products:** Honey, beeswax, propolis, royal jelly. **Huge bonus:** Bees dramatically raise farm yields via **crop pollination**!',
    traps: ['Over **90% of hive bees are sterile female Workers** — they do virtually all labour and guarding!'],
  },
  'syl-ibass-agric-259': {
    title: 'Factors of Agricultural Production',
    outline: 'Land, labour, capital, management — rewards & farm specifics',
    body:
      '• **Land → Rent** (appreciates in value, immobile).\n' +
      '• **Labour → Wages** (family vs hired).\n' +
      '• **Capital → Interest** (*Fixed*: tractors, silos, barns; *Working*: seeds, fuel, feed, cash).\n' +
      '• **Management (Entrepreneur) → Profit** (plans, takes risk, decides crop mix).',
    traps: ['Seeds, feed, and fertilizer are **working (circulating) capital** — tractors and barns are **fixed capital**!'],
  },
  'syl-ibass-agric-260': {
    title: 'Basic Agricultural Economic Principles',
    outline: 'Demand/supply, elasticity, diminishing returns, depreciation',
    body:
      '• Farm produce often faces **inelastic demand & seasonal supply**, causing sharp harvest-time price drops!\n' +
      '• **Straight-Line Depreciation = (Cost − Salvage Value) ÷ Useful Life (years)**.\n' +
      '  Example: Tractor costs ₦5,000,000, salvage ₦1,000,000, life 8 yrs → **₦500,000/yr**!',
    traps: ['Always subtract **salvage (scrap) value** BEFORE dividing by useful years!'],
  },
  'syl-ibass-agric-261': {
    title: 'Farm Labour Management',
    outline: 'Hired/family/communal labour, productivity, supervision',
    body:
      'Labour types: **Family** (unpaid, flexible), **Hired** (casual/permanent wages), **Communal** (shared village work). Boost productivity via **training, fair timely pay, safety gear, clear task targets, and mechanization**.',
    traps: ['Seasonal peak bottlenecks (planting & harvesting) require planning casual labour early to avoid late yield losses.'],
  },
  'syl-ibass-agric-262': {
    title: 'Farm Management, Records & Accounts',
    outline: 'Farm diary, inventory, sales/production records, profit/loss',
    body:
      '**Essential Farm Records:** **Farm diary** (daily events), **Inventory** (list of all assets & values), **Input/Production record** (seeds used, eggs laid, yield/ha), **Sales & Cashbook**, **Labour/Health record**.\n' +
      '**Profit/Loss:** **Net Profit = (Total Revenue + Closing Valuation) − (Total Expenses + Opening Valuation)**.',
    traps: ['An **inventory** lists *both* quantity and current monetary value of every farm asset at a specific date!'],
  },
  'syl-ibass-agric-264': {
    title: 'Agricultural Extension',
    outline: 'Extension agent roles, individual/group/mass teaching methods',
    body:
      '**Agricultural Extension** bridges research institutes and rural farmers, spreading improved practices.\n' +
      '• **Individual Methods:** Farm/home visits, phone calls (most persuasive, costly per farmer).\n' +
      '• **Group Methods:** Demonstrations, field days, farmer cooperatives (**best balance!**).\n' +
      '• **Mass Methods:** Radio, TV, posters, SMS/WhatsApp (widest reach, cheapest per head, lowest personal feedback).',
    traps: ['**Radio/TV** reaches the MOST farmers cheaply; **farm visits** convince individual farmers best!'],
  },
  'syl-ibass-agric-265': {
    title: 'Farm Surveying & Farmstead Planning',
    outline: 'Surveying tools, layout rules (windward/slope/road), drainage',
    body:
      '**Surveying Tools:** Chain/tape, ranging poles, arrows, prismatic compass, Gunter’s chain, theodolite.\n' +
      '**Smart Farmstead Layout:** Place **living quarters upwind** of livestock/manure pens; **fish ponds** on lowest clay soil; **stores/offices** near the main gate/road; **animal pens** away from residential odour and well-drained.',
    traps: ['Always site **poultry/pig pens DOWNWIND** of the farmhouse and downhill from drinking water wells!'],
  },
  'syl-ibass-agric-266': {
    title: 'Simple Farm Tools & Machinery',
    outline: 'Cutlass, hoe, spade, ploughs, harrows, planters, harvesters',
    body:
      '• **Hand Tools:** Cutlass (clearing), hoe (weeding/ridging), rake (levelling), secateurs (pruning), knapsack sprayer (chemicals), burdizzo (castration).\n' +
      '• **Tractor-Coupled Implements:** **Disc/mouldboard plough** (primary tillage), **harrow** (secondary), **ridger**, **seed drill/planter**, **boom sprayer**, **combine harvester** (reaps + threshes + winnows in one pass!).\n' +
      '**Maintenance:** Clean, dry, oil/grease metal blades, tighten bolts, store under shade.',
    traps: ['A **combine harvester** performs **cutting, threshing, and winnowing** simultaneously!'],
  },
  'syl-ibass-agric-267': {
    title: 'Mechanization & Sources of Farm Power',
    outline: 'Human, animal, mechanical, electrical, solar, wind, biogas',
    body:
      '**Power Sources:** Human (cheap, slow, limited), Animal (bulls/camels — savanna), **Mechanical** (tractors/engines — fast, covers big acreage, costly fuel/spares), Electrical (mills, cold rooms, milking), **Solar** (dryers, borehole pumps), Wind, **Biogas** (methane from animal dung!).\n' +
      '**Limits of Mechanization in Nigeria:** Small fragmented plots, high cost of tractors/spare parts, poor technical skill, heavy tree stumps.',
    traps: ['**Animal traction** works best in the **open Savanna** (fewer trees, fewer tsetse flies), NOT the dense Rainforest!'],
  },
  'syl-ibass-agric-268': {
    title: 'Agricultural Processing & Storage',
    outline: 'Silos, cribs, barns, rhumbus, cold storage, value addition',
    body:
      '**Traditional & Modern Storage:** **Silos** (airtight bulk grain), **Maize cribs** (ventilated drying on cob), **Yam barns** (shaded vertical racks preventing rot!), **Rhumbus** (mud granaries in Northern Nigeria), **Cold rooms** (fish, meat, dairy, tomatoes).\n' +
      '**Key Pre-Storage Rule:** Dry grains to **12–13% moisture** to stop mould/aflatoxins and weevils!',
    traps: ['Never store wet grains inside an airtight **silo** — trapped moisture causes rapid heating, **mould, and toxic aflatoxins**!'],
  },
  'syl-ibass-agric-269': {
    title: 'Agricultural Biotechnology',
    outline: 'Tissue culture, GM crops, AI/ET, bio-pesticides',
    body:
      'Applications include **tissue culture** (disease-free yam/banana/oil palm plantlets), **GMO crops** (pest-resistant *Bt* cotton/cowpea, drought-tolerant maize), **Artificial Insemination & Embryo Transfer**, and **bio-fertilizers/bio-pesticides**.',
    traps: ['Tissue culture produces **uniform, disease-free clones** vastly faster than ordinary cuttings!'],
  },
  'syl-ibass-agric-270': {
    title: 'Application of ICT in Agriculture',
    outline: 'Mobile weather/market prices, GPS precision farming, drones, e-extension',
    body:
      'ICT boosts productivity through **mobile apps** (weather alerts, market prices cutting middlemen exploitation), **e-wallet input vouchers**, **GPS/drones** (precise fertilizer/spray mapping, soil sensors), and **SMS/radio e-extension**.',
    traps: ['Real-time mobile **market price data** strengthens farmers’ bargaining power against exploitative middlemen!'],
  },
  'syl-ibass-agric-271': {
    title: 'Agricultural Research & Basic Statistics',
    outline: 'Experimental plots, control group, mean/mode/range, replication',
    body:
      'Good field trials use a **Control plot** (no treatment for comparison), **Replication** (multiple plots to average out soil variation), and **Randomization** (eliminates bias).\n' +
      'Data summary: **Mean = Σx/n**, **Median** (sorted middle), **Mode** (most frequent), **Range = Max − Min**.',
    traps: ['Always include a **Control group** in fertilizer/variety trials — without it, you cannot prove the treatment caused the yield gain!'],
  },
};
