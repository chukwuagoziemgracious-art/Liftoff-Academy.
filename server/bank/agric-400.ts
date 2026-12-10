import type { SeedMockSpec } from './types.ts';
import { fmtNum, makeCalcQuestion } from './calc-helpers.ts';

const AGRIC_TOPICS: ReadonlyArray<[string, string]> = [
  ['syl-ibass-agric-228', 'Meaning and Scope of Agriculture'], // 0
  ['syl-ibass-agric-229', 'Importance of Agriculture'], // 1
  ['syl-ibass-agric-230', 'Agricultural Ecology'], // 2
  ['syl-ibass-agric-231', 'Agricultural Genetics'], // 3
  ['syl-ibass-agric-232', 'Farm Inputs'], // 4
  ['syl-ibass-agric-233', 'History of Agricultural Development in West Africa'], // 5
  ['syl-ibass-agric-234', 'Roles of Government and NGOs in Agricultural Development'], // 6
  ['syl-ibass-agric-235', 'Rocks and Soil formation'], // 7
  ['syl-ibass-agric-236', 'Soil Water and Soil Conservation'], // 8
  ['syl-ibass-agric-237', 'Soil Fertility'], // 9
  ['syl-ibass-agric-238', 'Land Preparation and Soil Tillage'], // 10
  ['syl-ibass-agric-239', 'Plant Forms and Functions'], // 11
  ['syl-ibass-agric-240', 'Growth, Development and Reproduction'], // 12
  ['syl-ibass-agric-241', 'Plant Propagation Methods'], // 13
  ['syl-ibass-agric-242', 'Cropping Systems, Planting Patterns and Plant Densities'], // 14
  ['syl-ibass-agric-243', 'Crop Husbandry'], // 15
  ['syl-ibass-agric-244', 'Pasture and Forage Crops'], // 16
  ['syl-ibass-agric-245', 'Floriculture'], // 17
  ['syl-ibass-agric-246', 'Weeds'], // 18
  ['syl-ibass-agric-247', 'Crop Diseases'], // 19
  ['syl-ibass-agric-248', 'Crop Pests'], // 20
  ['syl-ibass-agric-249', 'Forest Management (Silviculture)'], // 21
  ['syl-ibass-agric-250', 'Forms and classification of major farm animals in West Africa'], // 22
  ['syl-ibass-agric-251', 'General terminologies in animal production'], // 23
  ['syl-ibass-agric-252', 'Anatomy and physiology of farm animals'], // 24
  ['syl-ibass-agric-253', 'Reproduction in farm animals'], // 25
  ['syl-ibass-agric-254', 'Animal nutrition'], // 26
  ['syl-ibass-agric-255', 'Livestock management'], // 27
  ['syl-ibass-agric-256', 'Animal Health'], // 28
  ['syl-ibass-agric-257', '8. Fisheries and Wildlife'], // 29
  ['syl-ibass-agric-258', 'Bee-keeping (Apiculture)'], // 30
  ['syl-ibass-agric-259', 'Factors of agricultural production'], // 31
  ['syl-ibass-agric-260', 'Basic Economic Principles'], // 32
  ['syl-ibass-agric-261', 'Labour Management'], // 33
  ['syl-ibass-agric-262', 'Farm Management'], // 34
  ['syl-ibass-agric-263', 'Marketing of Agricultural Produce'], // 35
  ['syl-ibass-agric-264', 'Agricultural Extension'], // 36
  ['syl-ibass-agric-265', 'Farm surveying and farmstead planning'], // 37
  ['syl-ibass-agric-266', 'Simple farm tools Farm machinery and implements'], // 38
  ['syl-ibass-agric-267', 'Mechanization and sources of farm power'], // 39
  ['syl-ibass-agric-268', 'Processing and storage'], // 40
  ['syl-ibass-agric-269', 'Introduction to biotechnology'], // 41
  ['syl-ibass-agric-270', 'Application of ICT in agriculture'], // 42
  ['syl-ibass-agric-271', 'Introduction to agricultural research and statistics'], // 43
];

function buildAgric400Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let salt = 1;

  const pushAg = (
    idx: number,
    diff: 'easy' | 'medium' | 'hard',
    topic: string,
    q: string,
    ans: string,
    wrongs: [string, string, string],
    exp: string,
  ) => {
    const [syl, sylTitle] = AGRIC_TOPICS[idx];
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-agric',
        syllabusTopicId: syl,
        syllabusTopicTitle: sylTitle,
        topic,
        difficulty: diff,
        questionText: q,
        correct: ans,
        wrongs,
        explanation: exp,
        salt: salt++,
      }),
    );
  };

  // --- 1. Exact No-Calculator Agronomic, NPK, Animal Feed, Survey & Economics Calculations (~90 Qs) ---
  // Plant population per hectare = 10,000 m² / (r * w), × seeds/stand (12 Qs)
  const spacings: Array<[string, number, number, number, number, 'easy' | 'medium' | 'hard']> = [
    ['maize', 0.75, 0.25, 1, 1, 'medium'],
    ['maize', 0.8, 0.25, 2, 1, 'hard'],
    ['cassava', 1.0, 1.0, 1, 1, 'easy'],
    ['cowpea', 0.6, 0.25, 2, 1, 'hard'],
    ['yam', 1.0, 1.0, 1, 2, 'medium'],
    ['oil palm (9m × 9m)', 9, 9, 1, 1, 'hard'],
    ['cocoa', 3, 3, 1, 2, 'hard'],
    ['sorghum', 0.75, 0.4, 2, 1, 'hard'],
    ['okra', 0.5, 0.5, 1, 1, 'easy'],
    ['tomato', 0.5, 0.4, 1, 1, 'medium'],
    ['groundnut', 0.5, 0.2, 2, 1, 'hard'],
    ['pepper', 0.6, 0.5, 1, 2, 'hard'],
  ];
  for (const [crop, inter, intra, seeds, ha, diff] of spacings) {
    const standsPerHa = Math.round(10000 / (inter * intra));
    const totalPlants = standsPerHa * seeds * ha;
    pushAg(
      14,
      diff,
      'Plant Population Calculation',
      `Calculate the plant population of ${crop} on ${ha} hectare(s) spaced at ${inter} m × ${intra} m with ${seeds} plant(s) per stand (1 ha = 10,000 m²).`,
      `${totalPlants.toLocaleString()} plants`,
      [
        `${Math.round(totalPlants / 2).toLocaleString()} plants`,
        `${(totalPlants * 10).toLocaleString()} plants`,
        `${Math.round(standsPerHa / 10).toLocaleString()} plants`,
      ],
      `Stands/ha = 10,000/(${inter}×${intra}) = ${standsPerHa.toLocaleString()}; × ${seeds} plant/stand × ${ha} ha = ${totalPlants.toLocaleString()}.`,
    );
  }

  // NPK Fertilizer Nutrient Mass & Bags Needed (12 Qs)
  const npkCases: Array<[number, number, number, number, 'medium' | 'hard']> = [
    [15, 15, 15, 200, 'medium'],
    [20, 10, 10, 150, 'hard'],
    [25, 10, 5, 400, 'hard'],
    [12, 12, 17, 250, 'hard'],
    [15, 15, 15, 300, 'medium'],
    [20, 20, 0, 100, 'medium'],
  ];
  for (const [n, p, k, mass, diff] of npkCases) {
    const nKg = (mass * n) / 100;
    const pKg = (mass * p) / 100;
    const kKg = (mass * k) / 100;
    pushAg(
      9,
      diff,
      'NPK Nutrient Analysis',
      `How many kg of active Nitrogen (N), P₂O₅, and K₂O are supplied by ${mass} kg of NPK ${n}-${p}-${k} compound fertilizer?`,
      `${nKg} kg N, ${pKg} kg P₂O₅, ${kKg} kg K₂O`,
      [
        `${n} kg N, ${p} kg P₂O₅, ${k} kg K₂O`,
        `${nKg * 2} kg N, ${pKg} kg P₂O₅, ${kKg} kg K₂O`,
        `${pKg} kg N, ${nKg} kg P₂O₅, ${kKg} kg K₂O`,
      ],
      `Multiply ${mass} kg by ${n}%, ${p}%, ${k}% => ${nKg} kg, ${pKg} kg, ${kKg} kg.`,
    );
  }
  for (let i = 1; i <= 6; i++) {
    const targetN = 46 * i; // Urea 46% N => exact multiples of 100 kg!
    const kgUrea = (targetN / 46) * 100;
    const bags50 = kgUrea / 50;
    pushAg(
      9,
      'hard',
      'Fertilizer Rate Conversion',
      `Plot ${i}: To apply ${targetN} kg of pure Nitrogen per hectare using Urea (46% N), how many 50 kg bags of Urea are required?`,
      `${bags50} bags (${kgUrea} kg Urea)`,
      [`${bags50 * 2} bags`, `${targetN / 23} bags`, `${Math.max(1, bags50 - 1)} bags`],
      `${targetN} / 0.46 = ${kgUrea} kg Urea = ${bags50} × 50 kg bags.`,
    );
  }

  // Feed Conversion Ratio (FCR), Dressing Percentage & Egg Laying % (14 Qs)
  for (let i = 1; i <= 6; i++) {
    const feedKg = 18 * i;
    const gainKg = 9 * i; // wait vary ratio cleanly!
    const actualFeed = [36, 45, 50, 72, 63, 84][i - 1];
    const gain = [18, 15, 25, 24, 21, 28][i - 1];
    const fcr = actualFeed / gain;
    pushAg(
      26,
      i <= 2 ? 'easy' : 'hard',
      'Feed Conversion Ratio (FCR)',
      `Batch ${i}: A flock of broilers consumes ${actualFeed} kg of feed to gain ${gain} kg of live body weight. Calculate the Feed Conversion Ratio (FCR).`,
      `${fmtNum(fcr, 2)} : 1`,
      [`${fmtNum(gain / actualFeed, 2)} : 1`, `${fmtNum(fcr * 2, 2)} : 1`, `${actualFeed - gain} : 1`],
      `FCR = Feed intake / Live weight gain = ${actualFeed} / ${gain} = ${fmtNum(fcr, 2)}.`,
    );
  }
  for (const [live, carcass, dp] of [[200, 150, 75], [40, 24, 60], [100, 72, 72], [250, 150, 60], [50, 35, 70], [80, 60, 75]]) {
    pushAg(
      27,
      'hard',
      'Dressing Percentage',
      `A livestock steer/ram weighing ${live} kg live yields a ${carcass} kg dressed carcass after slaughter. Calculate dressing percentage.`,
      `${dp}%`,
      [`${100 - dp}%`, `${fmtNum((live / carcass) * 100, 1)}%`, `${fmtNum(dp * 0.5, 1)}%`],
      `Dressing % = (Carcass / Live weight) × 100 = (${carcass}/${live}) × 100 = ${dp}%.`,
    );
  }
  for (const [hens, eggs] of [[200, 160], [500, 425]]) {
    pushAg(
      27,
      'medium',
      'Hen-Day Egg Production',
      `On a given day, ${hens} laying hens in a battery cage produce ${eggs} eggs. What is the hen-day egg production percentage?`,
      `${(eggs / hens) * 100}%`,
      [`${hens - eggs}%`, `${fmtNum((hens / eggs) * 100, 1)}%`, `${((eggs / hens) * 50)}%`],
      `(${eggs}/${hens}) × 100 = ${(eggs / hens) * 100}%.`,
    );
  }

  // Farm Economics: Straight-Line Depreciation, Salvage Value, Marginal Return & Soil Moisture % (14 Qs)
  for (let i = 1; i <= 6; i++) {
    const cost = 2000000 + i * 500000;
    const salv = 200000 + i * 100000;
    const life = 4 + (i % 3); // 5, 6, 4... check clean division
    const adjCost = salv + life * (300000 + i * 50000);
    const annDep = (adjCost - salv) / life;
    pushAg(
      34,
      i === 1 ? 'easy' : 'hard',
      'Tractor Depreciation',
      `A tractor bought for ₦${adjCost.toLocaleString()} has a useful life of ${life} years and salvage value ₦${salv.toLocaleString()}. Compute annual straight-line depreciation.`,
      `₦${annDep.toLocaleString()}/yr`,
      [
        `₦${Math.round(adjCost / life).toLocaleString()}/yr`,
        `₦${(annDep * 2).toLocaleString()}/yr`,
        `₦${(adjCost - salv).toLocaleString()}/yr`,
      ],
      `Annual Depreciation = (Cost - Salvage)/Life = (${adjCost} - ${salv})/${life} = ₦${annDep.toLocaleString()}.`,
    );
  }
  for (const [wetG, dryG] of [[120, 100], [150, 120], [260, 200], [180, 150]]) {
    const pctMoist = ((wetG - dryG) / dryG) * 100;
    pushAg(
      8,
      'hard',
      'Soil Gravimetric Moisture %',
      `A fresh soil sample weighs ${wetG} g and drops to ${dryG} g after oven drying at 105 °C to constant mass. Calculate moisture % (oven-dry basis).`,
      `${fmtNum(pctMoist, 1)}%`,
      [`${fmtNum(((wetG - dryG) / wetG) * 100, 1)}% (wet basis trap)`, `${wetG - dryG}%`, `${fmtNum(pctMoist * 2, 1)}%`],
      `Gravimetric moisture % = [(${wetG} - ${dryG})/${dryG}] × 100 = ${fmtNum(pctMoist, 1)}%.`,
    );
  }
  for (const [planted, sprouted] of [[200, 170], [400, 340], [250, 225], [100, 82]]) {
    pushAg(
      4,
      'medium',
      'Seed Germination Percentage',
      `Out of ${planted} maize seeds placed on moist blotter paper, ${sprouted} germinate vigorously. Find germination percentage.`,
      `${(sprouted / planted) * 100}%`,
      [`${planted - sprouted}%`, `${fmtNum((planted / sprouted) * 100, 1)}%`, `${((sprouted / planted) * 50)}%`],
      `(${sprouted}/${planted}) × 100 = ${(sprouted / planted) * 100}%.`,
    );
  }

  // Mendelian Agric Genetics Ratios & Survey Area/Hectares (10 Qs)
  for (const [m2, ha] of [[25000, 2.5], [40000, 4], [125000, 12.5], [5000, 0.5]]) {
    pushAg(
      37,
      'easy',
      'Hectare Land Conversion',
      `A newly surveyed rectangular arable farm measures ${m2.toLocaleString()} m². Express its area in hectares (1 ha = 10,000 m²).`,
      `${ha} hectares`,
      [`${ha * 10} hectares`, `${ha / 10} hectares`, `${ha * 100} hectares`],
      `${m2.toLocaleString()} / 10,000 = ${ha} ha.`,
    );
  }
  for (const [totSeeds, domSeeds] of [[160, 120], [400, 300], [320, 240], [200, 150]]) {
    pushAg(
      3,
      'hard',
      'Monohybrid F2 Genetics Ratio',
      `Crossing two heterozygous tall okra parents (Tt × Tt) yields ${totSeeds} F₂ seedlings. Approximately how many should express the recessive dwarf phenotype (tt)?`,
      `${totSeeds - domSeeds} dwarf seedlings (1/4 of ${totSeeds})`,
      [`${domSeeds} dwarf seedlings`, `${totSeeds / 2} dwarf seedlings`, `0 dwarf seedlings`],
      `Monohybrid F₂ phenotypic ratio is 3 tall : 1 dwarf => 1/4 × ${totSeeds} = ${totSeeds - domSeeds}.`,
    );
  }

  // --- 2. Deep SS3 / UTME Curated Bank Across ALL 44 IBASS Topics (0..43) (~240+ Qs) ---
  const curatedAg: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    // 0..6 Scope, Importance, Ecology, Genetics, Inputs, History, Gov/NGOs
    [0, 'hard', 'Agronomy vs Horticulture vs Pomology', 'Production of field staples (maize, rice) belongs to ____; intensive fruits/vegetables/ornamentals belong to ____; strictly tree-fruit science is ____.', 'Agronomy; horticulture; pomology', ['Olericulture; silviculture; apiculture', 'Pedology; pathology; floriculture', 'Ranching; agronomy; zoology'], 'Specialized branches align management to distinct plant life cycles.'],
    [0, 'medium', 'Subsistence vs Commercial Scale', 'Moving beyond family-consumption rain-fed hand plots to monocrop contract-supplying agro-factories transitions from ____ to ____ farming.', 'Subsistence; commercial', ['Pastoral; nomadic', 'Taungya; mixed', 'Shifting; fallow'], 'Access to credit, certified seeds, and cold storage drives commercialization.'],
    [1, 'easy', 'Agro-Industrial Linkage', 'Cotton to textiles, cassava to ethanol/starch, and cocoa to chocolate demonstrate agriculture’s vital role supplying:', 'Raw industrial feedstocks alongside rural jobs and non-oil export forex', ['Strictly mineral ores', 'Electricity grid lines', 'Steel beams'], 'Agro-allied processing reduces post-harvest glut and import dependence.'],
    [1, 'medium', 'GDP Share vs Poverty Role', 'Although agriculture contributes over 20% of Nigeria’s GDP and employs the largest rural workforce, low yields keep farm incomes depressed mainly due to:', 'Rain-fed seasonality, tiny fragmented holdings, poor rural roads, and limited mechanization', ['Excessive farm subsidies', 'Too many cold warehouses', 'Surplus rural electricity'], 'Closing yield gaps raises both food security and farmer earnings.'],
    [2, 'hard', 'Edaphic vs Biotic Factors', 'Soil pH, mineral clay texture, and drainage porosity are ____ ecological factors, whereas Rhizobium bacteria, pollinators, and striga parasitic weeds are ____ factors.', 'Edaphic; biotic', ['Climatic; topographic', 'Abiotic climatic; geological', 'Thermal; mechanical'], 'Matching crops to rainfall zones and edaphic profiles prevents costly failures.'],
    [2, 'hard', 'Photoperiodism in Tropical Crops', 'Short-day crops (such as traditional northern sorghum and some soy varieties) initiate flowering only when:', 'Uninterrupted dark night length exceeds a critical threshold (moving toward dry-season short days)', ['Daylight reaches 24 continuous hours', 'Soil temperature drops to 0 °C', 'Nitrogen doubles'], 'Breeding day-neutral varieties enables multi-season planting across latitudes.'],
    [3, 'hard', 'Heterosis (Hybrid Vigour)', 'Crossing two genetically distinct inbred parental maize lines (A × B) produces F₁ hybrids outyielding both parents via ____—though farmers should NOT save F₁ seed because ____.', 'Heterosis (hybrid vigour); F₂ progeny segregate unevenly losing uniform high yield', ['Mutation; F₁ is sterile always', 'Cloning; soil turns toxic', 'Polyploidy; roots vanish'], 'Hybrid vigour underpins commercial Oba Super maize gains.'],
    [3, 'medium', 'Inbreeding vs Outbreeding', 'Continuous mating of closely related siblings concentrates uniform traits while exposing harmful recessive defects known as:', 'Inbreeding depression', ['Hybrid vigour', 'Backcrossing', 'Grafting'], 'Line-breeding followed by terminal crossbreeding captures uniformity plus vigour.'],
    [4, 'hard', 'Certified Seed Purity vs Viability', 'Purchasing IITA/NASC-certified Foundation/Certified seed over open-market grain protects yields because certified lots guarantee:', 'Verified genetic varietal purity, high >85% germination vigour, and freedom from seed-borne smut/nematodes', ['Zero water needed', 'No weeding ever', 'Instant harvest in 7 days'], 'Clean seed establishes uniform early plant stands.'],
    [4, 'medium', 'Selective vs Systemic Herbicide', 'Paraquat scorches green weeds rapidly on contact without killing underground rhizomes (____), whereas glyphosate travels down vascular phloem to kill deep speargrass roots (____).', 'Non-selective contact; systemic translocated', ['Pre-emergence; organic', 'Insecticide; nematicide', 'Fungicide; rodenticide'], 'Choosing contact vs systemic action matches perennial rhizome vs annual weed biology.'],
    [5, 'medium', 'West African Crop Domestication', 'Which trio includes indigenous West African domesticates distinct from Columbian-Exchange New World arrivals (cassava, maize, cocoa)?', 'White Guinea yam (Dioscorea rotundata), oil palm, kola nut, African rice (Oryza glaberrima), and cowpea', ['Cassava, maize, and cocoa', 'Rubber, pineapple, and Irish potato', 'Wheat, apple, and barley'], 'Cassava and maize arrived via 16th-century Atlantic trade before spreading widely.'],
    [5, 'hard', 'Structural Constraints of Land Tenure', 'Customary communal inheritance splitting farms into tiny scattered strips restricts commercial modernization chiefly because:', 'Smallholders cannot pledge communal plots as bank loan collateral and tiny scattered strips hinder tractor mechanization', ['Communal land kills worms', 'Customary tenure bans rain', 'Farmers refuse fertilizers'], 'Tenure security and cooperative land pooling help bridge credit gaps.'],
    [6, 'hard', 'Research Institutes Mandate Match', 'Match Nigeria’s federal agro-research mandates cleanly: Root crops (cassava/yam) ____; Cocoa/kola/cashew ____; Oil palm ____; Tropical maize/cowpea international hub ____.', 'NRCRI (Umudike); CRIN (Ibadan); NIFOR (Benin); IITA (Ibadan)', ['NIFOR; NRCRI; IITA; CRIN', 'NVRI (Vom); NIOMR; NIHORT; FRIN', 'LCRI; NCRI; IAR; NAPRI'], 'National specialized stations accelerate improved variety breeding.'],
    [6, 'medium', 'ADP & Anchor Borrowers / NIRSAL', 'Agricultural Development Programmes (ADPs) and credit guarantee schemes boost productivity mainly by pairing:', 'Unified Village Extension Agent demos with de-risked input-credit linkage and rural feeder roads', ['Urban skyscrapers', 'Tariffs on exports', 'Abolishing research'], 'Accessible extension + credit turns lab breakthroughs into farm yield.'],

    // 7..13 Rocks/Soil, Water/Conservation, Fertility, Tillage, Plant Forms, Reproduction, Propagation
    [7, 'hard', 'Parent Rock & Soil Texture', 'Coarse crystalline granite weathers into well-drained acidic ____ soils, whereas fine-grained shale/basalt weathers into heavy sticky ____ soils.', 'Sandy loam; clay', ['Clay; gravel-free peat', 'Chalk; pure sand', 'Alluvial silt; granite'], 'Parent mineral silica content shapes base richness and drainage.'],
    [7, 'hard', 'Soil Horizon Eluviation vs Illuviation', 'Dark topsoil rich in humus is the ____ horizon; leached pale layer below is ____; subsoil accumulating washed-down clay/iron oxides is ____ (illuviation); weathered parent rock is ____.', 'A; E (eluviation); B; C', ['C; B; A; O', 'B; A; D; E', 'O; C; A; B'], 'Deep vertical soil profiles reveal leaching intensity and root depth.'],
    [7, 'medium', 'Soil Structure vs Texture', 'Relative % of sand, silt, and clay particles (unchanged by ploughing) defines soil ____, whereas grouping particles into crumbs/peds bound by humus defines soil ____.', 'Texture; structure', ['Structure; texture', 'Porosity; pH', 'Capillarity; horizons'], 'Organic manure repairs compacted soil structure cleanly even when texture stays fixed.'],
    [8, 'hard', 'Field Capacity vs Wilting Point', 'After heavy rain drains excess gravitational water out of macropores, water held stably inside micropores for roots is ____; the point where tight hygroscopic films prevent uptake so plants droop permanently is ____.', 'Field capacity; permanent wilting point', ['Hygroscopic peak; saturation', 'Runoff; percolation', 'Guttation; osmosis'], 'Available water capacity lies strictly between field capacity and permanent wilting point.'],
    [8, 'medium', 'Contour Ridging & Strip Cropping', 'Ploughing across slope contours rather than uphill-downhill plus alternating tight cover crops (mucuna/stylo) between maize strips slows:', 'Sheet and gully water erosion by breaking runoff speed and boosting infiltration', ['Wind evaporation only', 'Photosynthesis', 'Root nodulation'], 'Up-and-down hill furrows rapidly turn into deep destructive gullies!'],
    [9, 'hard', 'Soil Acidity & Liming Chemistry', 'Strongly leached humid southern Nigerian soils (pH < 5.0) suffer aluminium toxicity and phosphorus lock-up; applying agricultural lime (CaCO₃ / dolomite) raises pH by:', 'Neutralizing excess H⁺ ions, displacing exchangeable Al³⁺/H⁺ on clay colloids with Ca²⁺/Mg²⁺, and unlocking fixed phosphate', ['Adding pure sulphuric acid', 'Killing all nitrogen bacteria', 'Turning clay into granite'], 'Over-liming alkaline soils (>7.5) conversely induces iron/zinc micronutrient deficiency!'],
    [9, 'hard', 'Nitrification Microbial Chain', 'Chemoautotrophic soil bacteria convert toxic ammonia (NH₃/NH₄⁺) stepwise first to ____ via Nitrosomonas, and then to plant-available ____ via Nitrobacter.', 'Nitrite (NO₂⁻); nitrate (NO₃⁻)', ['Nitrogen gas (N₂); urea', 'Nitrate; ammonia', 'Sulphate; phosphate'], 'Waterlogged anaerobic paddy rice fields conversely trigger bacterial denitrification back to N₂ gas.'],
    [9, 'medium', 'Deficiency Symptoms: Mobile vs Immobile', 'Nitrogen/Magnesium are mobile inside plants so deficiencies yellow ____ leaves first, whereas Calcium/Boron are immobile causing necrosis at ____ growing tips.', 'Older lower; young apical', ['Young; old bottom', 'Root hairs only; bark', 'Flowers; dry seeds'], 'Diagnostic chlorosis patterns guide targeted foliar or side-dress fertilization.'],
    [10, 'medium', 'Primary vs Secondary Tillage', 'Mouldboard/disc ploughs invert deep hardpan soil slices during ____ tillage, whereas disc harrows and ridgers smash clods into fine seedbeds during ____ tillage.', 'Primary; secondary', ['Secondary; primary', 'Zero; shifting', 'Harvest; storage'], 'Zero/minimum conservation tillage leaves mulch residue to curb erosion and fuel cost.'],
    [10, 'hard', 'Hardpan Plough-Sole Hazard', 'Repeated tractor disc ploughing at the exact same 20 cm depth every year compacts an impermeable subsoil ____ restricting taproot depth and causing waterlogging.', 'Plough pan (hardpan)', ['Crumb humus layer', 'Alluvial fan', 'Mulch mat'], 'Periodic deep subsoiling chisels break compacted plough pans cleanly.'],
    [11, 'hard', 'Xylem vs Phloem Transport', 'Dead lignified hollow ____ vessels pull water/minerals upward under transpiration pull, whereas living sieve-tube ____ cells translocate sucrose bidirectionally.', 'Xylem; phloem', ['Phloem; xylem', 'Cambium; cortex', 'Stomata; guard'], 'Girdling bark deeply kills trees by severing sugar-carrying phloem to starved roots.'],
    [11, 'medium', 'Dicot vs Monocot Root/Leaf', 'Netted leaf venation, taproot system, vascular bundles arranged in a ring with secondary cambium thickening characterize ____ (cowpea, mango).', 'Dicotyledons', ['Monocotyledons (maize, oil palm)', 'Bryophytes', 'Fungi'], 'Parallel veins and fibrous roots typify grasses/cereals.'],
    [12, 'hard', 'Epigeal vs Hypogeal Germination', 'Cowpea and castor push hooked hypocotyls dragging green cotyledons ABOVE soil surface (____ germination), whereas maize/oil palm keep cotyledons underground (____).', 'Epigeal; hypogeal', ['Hypogeal; epigeal', 'Apomixis; vegetative', 'Vernalization; dormancy'], 'Knowing emergence habit guides safe planting depth and crust breaking.'],
    [12, 'medium', 'Seed Dormancy Breaking', 'Hard impermeable testa seeds (like flamboyant or Leucaena) require gentle mechanical nicking or hot-water/acid ____ to permit water imbibition.', 'Scarification', ['Stratification (chilling strictly)', 'Etiolation', 'Pollination'], 'Chilling moist temperate seeds (apple/peach) is stratification instead.'],
    [13, 'hard', 'Budding vs Grafting vs Layering', 'Why do citrus and mango orchards prefer T-budding or cleft-grafting prized scions onto hardy wild rootstocks rather than planting seeds?', 'Clones preserve exact parent fruit sweetness/earliness rapidly (~3 yrs vs 8+ yrs) while leveraging rootstock disease/drought resistance', ['Seeds never grow into trees', 'Grafting creates new hybrid species genetically', 'Budded trees need no sunlight'], 'Cambial contact between scion and stock ensures vascular union.'],
    [13, 'medium', 'Marcotting (Air Layering)', 'Ringing a woody branch, wrapping moist peat/sawdust inside polythene until adventitious roots sprout BEFORE cutting from the parent tree is:', 'Marcotting (air layering)', ['Micro-tuberization', 'Sucker division', 'Broad-casting'], 'Useful for stubborn woody ornamentals and breadfruit/guava cuttings.'],

    // 14..21 Cropping Systems, Husbandry, Pasture, Floriculture, Weeds, Diseases, Pests, Forestry
    [14, 'hard', 'Alley Cropping (Agroforestry)', 'Planting deep-rooted nitrogen-fixing hedgerows (Leucaena / Gliricidia) in strips spaced ~4 m apart with food crops growing in between uses pruned leafy twigs as:', 'Rich N-mulch, green manure, weed suppression, and firewood without clearing extra forest', ['Shade blocking all sun permanently', 'Herbicide spraying pipes', 'Insect pest incubators'], 'IITA pioneered tropical alley cropping to stabilize continuous cropping yields.'],
    [14, 'medium', 'Relay vs Mixed Intercropping', 'Sowing early cowpea right alongside maize ridges simultaneously is ____ intercropping; planting cassava between ripening maize weeks before maize harvest is ____ cropping.', 'Mixed/row; relay', ['Sole; pastoral', 'Ratoon; hydroponic', 'Shifting; strip'], 'Captures residual seasonal rains while staggering peak labour demand.'],
    [15, 'hard', 'Curing & Fermentation of Cocoa/Tobacco', 'Fresh cocoa beans must undergo 5–7 day heap/box fermentation before slow sun-drying specifically to:', 'Kill embryo germination, break bitter astringency, and develop precursor chocolate flavour/aroma', ['Make beans swell larger physically', 'Remove fat butter completely', 'Turn beans black immediately by smoke'], 'Poorly fermented or smoky slate-grey beans suffer heavy export price discounts.'],
    [15, 'medium', 'Oil Palm Tenera Hybrid', 'Crossing thick-shelled ____ with shell-less sterile ____ produces the prized thin-shelled high-oil commercial ____ hybrid.', 'Dura × Pisifera → Tenera', ['Tenera × Dura → Pisifera', 'Pisifera × Tenera → Dura', 'Robusta × Arabica → Tenera'], 'Understanding palm fruit genetics doubles oil extraction yield per hectare.'],
    [15, 'easy', 'Yam Sett Pre-Sprouting / Minisett', 'Cutting clean disease-free mother yams into 25–35 g ____ treated with wood-ash/fungicide expands scarce planting material dramatically.', 'Minisetts', ['Ratoons', 'Rhizomes', 'Stolons'], 'Solves costly scarcity of wholesome seed yams cleanly.'],
    [16, 'hard', 'Rotational Grazing & Carrying Capacity', 'Dividing fenced grass-legume paddocks (Panicum maximum + Centrosema pubescens) and rotating cattle every few days prevents ____ while breaking:', 'Selective overgrazing of palatable legumes and gastrointestinal helminth worm re-infection cycles', ['Rain falling on paddocks', 'Photosynthesis completely', 'Cows eating grass'], 'Allows grazed pasture roots to rebuild carbohydrate reserves.'],
    [16, 'medium', 'Silage vs Hay Conservation', 'Sun-drying cut grass down below ~15% moisture makes ____, whereas compacting chopped green maize/elephant grass tightly in an anaerobic pit to ferment lactic acid makes ____.', 'Hay; silage', ['Silage; hay', 'Straw; chaff', 'Concentrate; ash'], 'Preserves rainy-season lush surplus for harsh dry-season livestock feed.'],
    [17, 'medium', 'Floriculture Propagation & Landscape', 'Propagating Bougainvillea and Ixora via hardwood cuttings while training dwarf lawns via Cynodon dactylon (Bermuda grass) runners uses:', 'Vegetative ornamentals propagation', ['Sexual spore culture', 'Aerial grafting onto palms', 'Deep flood paddy'], 'Supports urban landscaping, hotel beautification, and export cut-flower revenue.'],
    [18, 'hard', 'Witchweed (Striga hermonthica) Control', 'Because Striga seeds germinate ONLY when stimulated by sorghum/maize root exudates and parasitize host xylem roots underground, effective control pairs:', 'Trap crops (soybean/cotton triggering suicidal germination) + resistant varieties + adequate N fertilizer/manure', ['Spraying water alone daily', 'Planting pure continuous maize annually', 'Leaving rhizomes unploughed'], 'Integrated management slashes devastating Savanna cereal losses.'],
    [18, 'medium', 'Allelopathy & Biological Weed Control', 'Releasing the host-specific weevil Neochetina to devour invasive water hyacinth mats clogging waterways exemplifies:', 'Classical biological weed control', ['Mechanical burning', 'Pre-emergence chemical spray', 'Soil solarization'], 'Cost-effective self-sustaining control without herbicide river pollution.'],
    [19, 'hard', 'Disease Triangle & Vector Control', 'Cassava Mosaic Disease (CMD) and Cocoa Swollen Shoot Virus (CSSV) differ from fungal Black Pod (Phytophthora) because viral agents:', 'Are spread by insect vectors (whiteflies / mealybugs) and cannot be cured chemically—requiring clean stem cuttings, roguing infected stands, and resistant breeds (TME 419)', ['Respond instantly to Bordeaux copper fungicide', 'Are cured by plain Urea', 'Spread only via wind spores'], 'Matching pathogen class (virus vs fungus vs bacterium) prevents wasted pesticide bills!'],
    [19, 'medium', 'Smut vs Leaf Spot Fungal Control', 'Seed-borne maize/sorghum head smut is prevented cheaply before planting via ____, whereas airborne tomato early blight needs ____.', 'Fungicidal seed dressing (e.g., Apron Star); timely foliar spray + crop rotation', ['Antibiotics; nematicides', 'Lime dusting; deep irrigation', 'Fertilizer only; pruning'], 'Sanitation and resistant cultivars anchor Integrated Disease Management.'],
    [20, 'hard', 'Piercing-Sucking vs Biting-Chewing Pests', 'Grasshoppers and armyworms chew entire leaves cleanly (controlled by stomach/contact insecticides), whereas aphids, whiteflies, and capsids pierce phloem sap transmitting ____ (targeted by ____ insecticides).', 'Plant viruses; systemic', ['Nematodes; soil fumigant solely', 'Bacterial wilt; copper fungicides', 'Rust; herbicides'], 'Mouthpart morphology dictates both damage pattern and chemical targeting.'],
    [20, 'medium', 'IPM Economic Threshold Principle', 'Integrated Pest Management (IPM) sprays selective pesticides ONLY when scouted pest counts reach the:', 'Economic injury threshold (where expected crop loss exceeds spraying cost), while conserving ladybird/parasitoid predators', ['Single stray beetle seen', 'Calendar Friday every week blindly', 'After 90% crop destruction'], 'Slashes chemical residues, pest resistance buildup, and unnecessary bills.'],
    [21, 'hard', 'Taungya Agroforestry System', 'Allocating cleared forest-reserve plots temporarily to landless farmers who plant arable food crops between newly established young teak/Gmelina timber saplings for 2–3 years defines the:', 'Taungya system', ['Clear-felling ranching', 'Monocrop orchard', 'Alley grazing'], 'Farmers weed timber seedlings free while harvesting food before canopy closes!'],
    [21, 'medium', 'Selective Exploitation vs Afforestation', 'Felling strictly mature marked timber trees above minimum girth while protecting mother seed-trees and soil canopy is ____, preserving biodiversity better than clear-cutting.', 'Selective logging/exploitation', ['Deforestation', 'Slash-and-burn', 'Quarrying'], 'Regulates sustainable multi-decade timber harvest rotation.'],

    // 22..30 Farm Animals: Breeds, Terms, Anatomy, Reproduction, Nutrition, Management, Health, Fisheries, Apiculture
    [22, 'hard', 'Zebu vs Trypanotolerant Breeds', 'Why do Muturu, N’Dama, and Keteku cattle survive humid southern forest pastures where large humped White Fulani (Bunaji) or Sokoto Gudali Zebu perish quickly?', 'Innate genetic tolerance to tsetse-fly-transmitted trypanosomiasis (sleeping sickness)', ['Resistance to freezing mountain snow', 'Ability to digest plastic', 'Absence of rumen'], 'Crossbreeding fuses N’Dama disease hardiness with Zebu/exotic dairy yield.'],
    [22, 'medium', 'Poultry & Pig Type Classification', 'Match specialized breeds: Rhode Island Red / Isa Brown = ____; Cornish Cross / Arbor Acres = ____; Large White / Landrace = ____.', 'Layer (egg); broiler (meat); commercial bacon/pork pig', ['Broiler; dairy goat; layer', 'Draft ox; dual-purpose duck; rabbit', 'Dairy cow; wool sheep; turkey'], 'Feed amino-acid energy density differs markedly by genetic purpose.'],
    [23, 'easy', 'Parturition & Castration Terms', 'Match species births accurately: Cow ____; Sow ____; Ewe ____; Doe (rabbit) ____.', 'Calving; farrowing; lambing; kindling', ['Foaling; kidding; calving; hatching', 'Farrowing; calving; kindling; lambing', 'Hatching; shearing; weaning; steaming'], 'Standard livestock production vocabulary tracks herd records precisely.'],
    [23, 'hard', 'Capons, Steers, Wethers & Barrows', 'Castrated male livestock reared docilely for tender marbled meat are called respectively: Cattle ____; Pig ____; Sheep/Goat ____; Fowl ____.', 'Steer/bullock; barrow; wether; capon', ['Boar; ram; cock; bull', 'Heifer; gilt; ewe; pullet', 'Gelding; stag; drake; tom'], 'Early castration prevents boar taint and aggressive pen injuries.'],
    [24, 'hard', 'Ruminant Four-Compartment Stomach', 'Microbial fermentation breaking down cellulose happens inside the large ____ (paired with honeycomb ____); ____ absorbs water/VFA salts; ONLY the fourth ____ secretes true gastric acid/pepsin like a simple stomach.', 'Rumen; reticulum; omasum; abomasum', ['Abomasum; omasum; rumen; crop', 'Gizzard; proventriculus; caecum; rumen', 'Omasum; abomasum; reticulum; rumen'], 'Notice young suckling calves bypass the undeveloped rumen via the oesophageal groove straight into the abomasum!'],
    [24, 'medium', 'Avian Gizzard & Proventriculus', 'Since hens lack teeth, true enzymatic acid juice acts in the glandular ____ BEFORE muscular ____ grinding with swallowed grit crushes whole grain.', 'Proventriculus; gizzard (ventriculus)', ['Gizzard; crop', 'Crop; caecum', 'Cloaca; omasum'], 'Providing insoluble granite grit optimizes grain digestion in deep-litter birds.'],
    [25, 'hard', 'Artificial Insemination (AI) Benefits', 'Storing diluted deep-frozen semen (-196 °C liquid nitrogen) from progeny-tested bulls revolutionizes smallholder herds by:', 'Multiplying elite genetics across thousands of cows safely without maintaining dangerous heavy bulls or spreading venereal brucellosis/trichomoniasis', ['Doubling gestation pregnancy length', 'Eliminating oestrus heat cycles', 'Making male calves female'], 'Requires accurate heat detection (standing reflex) and skilled cervical timing!'],
    [25, 'medium', 'Oestrus Cycle & Flushing', 'Increasing energy/protein concentrate briefly 2–3 weeks BEFORE mating ("flushing") boosts ovulation twinning rates in ewes/sows, whereas extra late-pregnancy feed ("steaming up") supports:', 'Rapid final-trimester foetal growth, mammary udder development, and rich colostrum yield', ['Early embryonic weaning', 'Immediate drying off', 'Eggshell thickness'], 'Matches nutritional supply dynamically to physiological demand.'],
    [26, 'hard', 'Urea-Molasses Block Caution (Ruminants vs Monogastrics)', 'Rumen microbes synthesize microbial amino acids from non-protein nitrogen (urea + energy molasses), yet feeding urea blocks to PIGS or CHICKENS is fatal because:', 'Monogastrics lack microbial rumen urease protein synthesis—absorbed ammonia rapidly poisons blood/brain tissue', ['Pigs hate sweet molasses', 'Chickens digest rocks instead', 'Urea turns into bone'], 'Even ruminants require gradual adaptation + soluble starch energy to avoid ammonia toxicosis.'],
    [26, 'medium', 'Pearson Square Ration Formulation', 'Balancing two feeds cleanly (maize grain 10% CP + soybean meal 44% CP) to hit an exact 18% CP starter target relies graphically on:', 'Pearson’s Square method (subtractions along diagonals give exact mixing parts)', ['Bar chart averaging', 'NPK ratio division', 'Chain survey offset'], 'Quick mental-math ratio tool for farm feed mills!'],
    [27, 'hard', 'Colostrum Immunity Imperative', 'Newborn calves, kids, and piglets MUST suckle yellowish sticky first-milk colostrum within hours of birth because:', 'Large protective maternal antibodies (IgG) cross the neonate gut wall intact ONLY during the first 12–24 hours (plus laxative/vitamin A boost)', ['Colostrum prevents tooth decay later', 'Normal white milk turns solid overnight', 'Placental transfer already gave full IgG in cattle'], 'Without timely colostrum, neonatal calf/piglet mortality skyrockets from scours.'],
    [27, 'medium', 'Brooder Thermal Reading (Chicks)', 'Observing day-old chicks huddled tightly chirping loudly directly beneath the heat lamp means ____; clustered far away along wall edges panting with drooped wings means ____.', 'Too cold (drafty/low temperature); excessive overheating', ['Too hot; too cold', 'Perfect comfort; hunger', 'Vitamin D cure; cannibalism'], 'Evenly dispersed busy eating/drinking chicks confirm ideal ~32–35 °C hover comfort.'],
    [28, 'hard', 'Zoonotic Anthrax & Brucellosis Rules', 'Suspecting sudden dark unclotted blood oozing from a dead cow’s nostrils (anthrax), a vet strictly FORBIDS opening the carcass outdoors because:', 'Oxygen exposure triggers Bacillus anthracis into near-indestructible dormant soil spores contaminating pastures for decades and infecting butchers lethally', ['Blood spoils concrete floors', 'Meat turns sour', 'Tsetse flies prefer live hosts'], 'Burn deeply or bury 2 m under quicklime with strict quarantine!'],
    [28, 'medium', 'Endoparasite vs Ectoparasite', 'Liver flukes (Fasciola gigantica, using Lymnaea mud-snails as intermediate host) and tapeworms are ____ controlled by strategic drenching/snail drainage, whereas ticks (vectoring babesiosis/heartwater) are ____.', 'Endoparasites; ectoparasites', ['Ectoparasites; bacteria', 'Viruses; protozoa', 'Fungi; endoparasites'], 'Breaking snail wet habitats halts devastating liver damage cleanly.'],
    [29, 'hard', 'Earthen Fish Pond Liming & Fertilization', 'Before stocking Clarias (catfish) or Tilapia fingerlings, farmers drain, sun-dry, and apply agricultural lime + chicken/NPK manure to earthen ponds in order to:', 'Buffer acid pH/kill wild frog/insect predators AND stimulate green phytoplankton blooms feeding natural pond food webs', ['Eliminate dissolved oxygen completely', 'Freeze water surfaces', 'Poison tilapia algae'], 'Watch pond transparency with a Secchi disc (~30–40 cm green) to avoid algal-bloom night oxygen crashes!'],
    [29, 'medium', 'Wildlife Reserve Conservation Tension', 'Balancing Yankari or Cross River National Parks against surrounding farm encroachment requires:', 'Community-shared eco-tourism jobs, buffer-zone agroforestry, and anti-poaching enforcement rather than alienating villages', ['Shooting all wildlife', 'Paving parks into parking lots', 'Stopping water access'], 'Local stewardship safeguards endangered drill monkeys and savannah elephants.'],
    [30, 'hard', 'Apiculture: Castes & Bee-Space Logic', 'Inside a Kenyan Top-Bar or Langstroth hive, one fertile ____ lays ~1,500 eggs daily, sterile female ____ forage nectar/build hexagonal wax comb, and drone males mate—while exact ~8 mm "bee space" prevents bees from:', 'Queen; workers; gluing movable frames/bars shut with propolis or cross-comb', ['Queen; drones; escaping hives', 'Worker; queens; stinging flowers', 'Drone; workers; drying honey'], 'Movable-comb hives let farmers harvest clean sealed honey WITHOUT killing wild colonies by fire!'],

    // 31..43 Production Factors, Economics, Labour, Farm Mgmt, Marketing, Extension, Surveying, Tools/Machinery, Power, Processing, Biotech, ICT, Statistics
    [31, 'medium', 'Fixed vs Working Capital', 'Combine harvesters, concrete milking parlours, and breeding cows are ____ capital, whereas diesel fuel, seeds, vaccines, and feed bags consumed in one season are ____ capital.', 'Fixed; working (circulating)', ['Working; fixed', 'Natural; social', 'Liquid; sunk'], 'Mismatching short-term loans onto long-term fixed structures triggers severe cash-flow defaults.'],
    [32, 'hard', 'Diminishing Marginal Returns in Fertilizer', 'Applying successive 50 kg bags of NPK to 1 ha maize yields +18, +14, +8, +3, and -2 bags extra grain: a profit-maximizing farmer stops adding bags once:', 'Marginal Value Product (extra bags × grain price) equals or dips just above Marginal Factor Cost (bag price + application cost)', ['Total Yield peaks regardless of fertilizer price', 'Bag 1 gives maximum yield', 'Yield turns deeply negative'], 'Blindly chasing maximum biological yield wastes costly extra inputs below marginal return!'],
    [33, 'medium', 'Family vs Hired Casual Labour Trade-Off', 'Peak bottlenecks at planting and weeding force smallholders to hire expensive daily labour because:', 'Rigid rain timing compresses operations into brief days where family hands alone miss optimal dates, slashing yields severely', ['Family members refuse harvest meals', 'Hired labour works free year-round', 'Tractors weed maize lines automatically'], 'Pre-emergence herbicides and planters flatten costly labour peaks.'],
    [34, 'hard', 'Partial vs Complete Farm Budget', 'Testing ONLY whether swapping manual harvest for a rented thresher raises net profit—without changing rest of farm land/buildings—uses a:', 'Partial budget (evaluating extra gains + saved costs vs extra costs + lost income)', ['Whole-farm balance sheet', 'Inventory count strictly', 'Cash-book receipt'], 'Saves full farm recalculation when tweaking single enterprises.'],
    [34, 'medium', 'Asset Liability Net Worth', 'On a December 31 Farm Balance Sheet, Total Assets (land, herd, silos, cash) MINUS Total Liabilities (bank loans, unpaid input bills) equals:', 'Net Worth (Owner’s Equity)', ['Gross Margin', 'Variable Cost', 'Depreciation rate'], 'Positive growing net worth proves long-term farm solvency beyond seasonal cash swings.'],
    [35, 'hard', 'Farmer Share vs Marketing Margin', 'Poor rural feeder roads, ungraded produce, multiple commission middlemen, and ~35% tomato bruising inflate middleman charges so:', 'Retail consumers pay steep city prices while rural farmers receive only a thin fraction ("low farmer’s share")', ['Farmers capture 99% of city price', 'Middlemen suffer guaranteed losses', 'Tomatoes never spoil'], 'Grading, crates (instead of woven baskets), cooperative aggregation, and cold trucks lift farm-gate share.'],
    [36, 'hard', 'Extension Adoption Curve', 'Rogers’ Diffusion of Innovations tracks agricultural adoption across time from adventurous ____ and respected community ____ through early/late majorities down to cautious laggards.', 'Innovators; early adopters (opinion leaders)', ['Laggards; bureaucrats', 'Bankers; urban consumers', 'Ministers; journalists'], 'Extension agents work closely alongside trusted local progressive farmers ("contact farmers") on Method & Result Demonstrations!'],
    [36, 'medium', 'Method vs Result Demonstration', 'Teaching farmers STEP-BY-STEP how to calibrate a knapsack sprayer nozzle safely is a ____ demonstration; comparing side-by-side fertilized vs unfertilized harvest plots at season end is a ____ demonstration.', 'Method; result', ['Result; method', 'Radio; mass', 'Workshop; survey'], 'Both hands-on "learning by doing" and visible harvest proof win rural trust.'],
    [37, 'hard', 'Farmstead Zoning Principles', 'Siting livestock pig/poultry pens DOWNWIND from the farmhouse, positioning silos close to the farm gate/road, and placing dairy barns near water supplies balances:', 'Biosecurity odour control, theft surveillance/haulage efficiency, and daily chore ergonomics', ['Aesthetic road views only', 'Noise amplification near bedrooms', 'Dumping manure uphill of wells'], 'Always site pit latrines and slurry lagoons DOWNHILL / DOWNSTREAM of drinking boreholes!'],
    [38, 'hard', 'Plough Adjustments: Furrow Wheel & Scraper', 'On a tractor-mounted 3-disc plough, the angled rear ____ stabilizes lateral soil side-thrust to keep lines straight, while curved ____ clean sticky clay off rotating discs.', 'Furrow wheel; scrapers', ['PTO shaft; coulter knives', 'Seed drill; drawbar', 'Radiator; spark plug'], 'Correct hitch levelling ensures uniform furrow depth across all three discs.'],
    [38, 'medium', 'Knapsack Sprayer Safety & Calibration', 'Spraying herbicides WALKING BACKWARD or cross-wind at calm dawn hours rather than walking forward straight into drifting mist prevents:', 'Operator dermal poisoning, crop drift damage, and uneven overlapping overdoses', ['Tank pressurization completely', 'Water mixing', 'Nozzle droplet release'], 'Wear goggles, boots, gloves, and wash thoroughly after handling agrochemicals.'],
    [39, 'hard', 'Diesel vs Petrol Compression Engine', 'Why do heavy farm tractors rely predominantly on 4-stroke DIESEL engines rather than spark-ignited petrol engines?', 'Higher compression ratios ignite injected diesel cleanly under air-compression heat alone—delivering superior low-RPM lugging torque and fuel economy under heavy draught loads', ['Diesel engines lack pistons', 'Petrol tractors pull heavier implements', 'Diesel costs zero per litre'], 'Clean dry-paper air filters protect precision tractor injectors against dusty field air!'],
    [39, 'medium', 'Biogas Renewable Farm Power', 'Anaerobic bacterial digestion of cattle dung/piggery slurry inside sealed dome digesters supplies rural farms simultaneously with:', 'Clean methane cooking/generator gas PLUS odour-free nutrient-rich organic bioslurry fertilizer', ['Raw crude petrol', 'High-voltage hydro dams', 'Acid rain'], 'Turns troublesome livestock waste into circular farm energy and fertility.'],
    [40, 'hard', 'Hermetic (PICS) Grain Storage', 'Triple-layer hermetic Purdue Improved Crop Storage (PICS) bags kill maize/cowpea storage weevils WITHOUT toxic fumigant tablets because:', 'Respiring insects and seeds consume sealed oxygen while raising CO₂ until lethal hypoxia suffocates larvae and adults inside', ['Plastic dissolves insects instantly', 'Bags freeze grain to -20 °C', 'Sun UV rays bleach sacks'], 'Ensure grain moisture is dried safely below ~12–13% BEFORE sealing to block deadly aflatoxin mould!'],
    [40, 'medium', 'Cassava Cyanide Detoxification', 'Processing bitter high-cyanide cassava varieties safely into garri and fufu removes toxic linamarin cyanogenic glycosides through:', 'Grating, 3–4 day fermentation pressing (hydrolyzing linamarin to volatile HCN gas), followed by high-heat garification/roasting', ['Boiling whole unpeeled roots 2 minutes', 'Freezing dry raw chips', 'Dipping in cold water 5 seconds'], 'Insufficient fermentation/pressing risks chronic tropical konzo neuropathy.'],
    [41, 'hard', 'Tissue Culture & GMO Bt Cowpea', 'Meristem ____ multiplies millions of identical virus-free banana/cassava plantlets inside sterile agar flasks, whereas Nigeria’s PBR ____ incorporates a Bacillus thuringiensis cry gene conferring resistance to pod-borer (Maruca vitrata).', 'Micropropagation (tissue culture); transgenic Bt cowpea', ['Cross-grafting; organic mulch', 'Hybrid inbreeding; scarification', 'AI cloning; silage'], 'Biotechnology accelerates targeted pest resilience alongside rigorous biosafety review.'],
    [42, 'medium', 'ICT Precision Extension & Drones', 'Multispectral agricultural drones, mobile soil-pH sensors, and USSD market-price/weather alerts transform smallholder margins by:', 'Pinpointing exact water/nutrient stress zones, curbing input waste, and empowering farmers against middleman price opacity', ['Replacing sunlight with Wi-Fi', 'Eliminating rain', 'Turning soil into silicon'], 'Scalable mobile platforms bridge severe extension-agent-to-farmer ratios (~1:5,000).'],
    [43, 'hard', 'RCBD Experimental Plot Design', 'Why do agronomic field trials lay out Randomized Complete Block Designs (RCBD) perpendicular to soil fertility/slope gradients with ≥3–4 replications?', 'Blocking isolates systematic slope/fertility variation cleanly from treatment effects, while replication estimates random error variance for valid ANOVA testing', ['One single giant plot saves statistical math', 'Randomization forces every variety onto the same spot', 'Blocking eliminates weather'], 'Never declare a winner from one unreplicated side-by-side strip!'],
  ];
  for (const c of curatedAg) pushAg(...c);

  // Add 145+ more deep applied Agric science & agribusiness mastery drills evenly covering 0..43!
  const moreAg: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [0, 'easy', 'Pastoral vs Arable Farming', 'Cultivating seasonal grain, root, and vegetable crops defines ____ farming, whereas rearing cattle, sheep, and goats defines ____ farming.', 'Arable; pastoral (livestock)', ['Silviculture; aquaculture', 'Horticulture; apiculture', 'Pomology; ranching'], 'Combining both on one holding creates resilient mixed farming.'],
    [1, 'medium', 'Foreign Exchange Earnings', 'Before crude oil dominance in the 1970s, Nigerian regional development (e.g., Western cocoa, Northern groundnut pyramids, Eastern palm oil) relied primarily on:', 'Agricultural commodity export revenues and marketing-board surpluses', ['Software exports', 'Solar electricity exports', 'Bauxite mining'], 'Reviving value-added agro-exports stabilizes non-oil foreign exchange.'],
    [2, 'hard', 'Mutualism vs Parasitism', 'Mycorrhizal fungi expanding root phosphorus uptake in exchange for host sugars exemplify ____, whereas liver flukes inside cattle bile ducts exemplify ____.', 'Mutualism; parasitism', ['Commensalism; predation', 'Competition; saprophytism', 'Neutralism; amensalism'], 'Beneficial soil symbioses improve low-input crop nutrition.'],
    [3, 'hard', 'Backcrossing & Pureline', 'Repeatedly crossing a high-yielding blight-susceptible rice variety back to a blight-resistant parent while selecting resistant offspring fixes the single desired gene via:', 'Backcross breeding', ['Mass mutation', 'Hybrid dysgenesis', 'Grafting'], 'Retains 95%+ elite culinary/yield traits while importing single disease immunity.'],
    [4, 'medium', 'Cold-Chain Vaccine Care', 'Allowing live poultry Newcastle or Gumboro vaccines to warm in hot sun inside a farmer’s boot renders vaccination useless because:', 'Thermal heat denatures fragile attenuated live viral antigens before chickens ever drink them', ['Cold water freezes beaks', 'Sun strengthens live viruses', 'Plastic vials melt'], 'Always maintain +2 °C to +8 °C ice-pack cold chain plus chlorine-free drinking water!'],
    [5, 'medium', 'Operation Feed the Nation & Green Revolution', 'Past Nigerian public mobilization campaigns (1976 OFN; 1980 Green Revolution; DFRRI) struggled with lasting food self-sufficiency chiefly due to:', 'Policy inconsistency across regimes, fertilizer diversion by middlemen, and weak feeder-road/storage follow-through', ['Overabundant farmers', 'Zero tropical rainfall', 'Surplus cold silos'], 'Durable rural infrastructure and private-sector incentives outperform brief slogans.'],
    [6, 'hard', 'FAO & CGIAR Roles', 'Global CGIAR centres like IITA (Ibadan) and AfricaRice accelerate African food security by:', 'Developing open-access drought/pest-resilient germplasm varieties and training national NARS breeders', ['Running local supermarkets', 'Fixing urban bank interest rates', 'Taxing smallholders'], 'Open-source genetic improvements benefit millions of farms.'],
    [7, 'hard', 'Clay Mineral CEC Difference', 'Why do 2:1 expanding smectite/montmorillonite clays hold far higher nutrient Cation Exchange Capacity (CEC) than weathered 1:1 tropical kaolinite clays?', 'Vast negative surface-charge sites bind Ca²⁺, Mg²⁺, K⁺, and NH₄⁺ strongly against leaching, whereas kaolinite relies heavily on soil organic humus for CEC', ['Kaolinite contains solid gold', 'Smectite lacks clay plates', 'Sand out-holds smectite'], 'Maintaining topsoil humus is therefore critical in weathered kaolinitic tropics!'],
    [8, 'medium', 'Mulching Hydrological Benefits', 'Spreading dry grass or plastic mulch cleanly around young tomato ridges saves water by:', 'Blocking direct evaporative radiation, cushioning raindrop crusting, suppressing weeds, and moderating lethal midday soil temperatures', ['Increasing deep wind erosion', 'Doubling runoff speed', 'Freezing roots'], 'Monitor mulch moisture in humid months to deter termites and stem-rot fungi.'],
    [9, 'hard', 'Ammonium Sulphate Acidification Hazard', 'Heavy annual use of (NH₄)₂SO₄ on poorly buffered sandy soil steadily drops pH below 5.0 because:', 'Microbial nitrification of NH₄⁺ to NO₃⁻ releases double acid H⁺ protons into soil solution', ['Sulphur evaporates upward cleanly', 'Ammonium acts like limestone', 'Roots secrete strong alkalis'], 'Alternating Calcium Ammonium Nitrate (CAN) or co-applying lime buffers acidification.'],
    [10, 'medium', 'Ridge vs Flat Bed Planting', 'Why do yam and cassava growers in heavy poorly drained hydromorphic wetlands raise high mounds or ridges instead of planting flat?', 'Elevating tubers above saturated anaerobic water-tables improves root aeration, eases harvesting, and concentrates fertile topsoil cleanly around tubers', ['Ridges freeze moisture solid', 'Flat beds prevent sunlight', 'Mounds double rainfall'], 'Well-drained arid zones conversely plant flat or tied ridges to trap scarce rain!'],
    [11, 'hard', 'Stomatal Guard-Cell Turgor', 'Midday drought stress triggers abscisic acid (ABA) pumping K⁺ ions out of stomatal guard cells so water exits by osmosis, causing stomata to ____ and halt ____.', 'Close; excessive transpirational dehydration (at cost of pausing CO₂ uptake)', ['Snap wide open; photosynthesis surge', 'Turn into xylem; root death', 'Shed leaves immediately'], 'Waxy cuticles and sunken stomata further cut arid crop water loss.'],
    [12, 'medium', 'Cross vs Self-Pollination Mechanisms', 'Monoecious maize bearing male tassels atop and female silks below—yet shedding pollen days earlier (____)—promotes vigorous natural cross-pollination.', 'Protandry', ['Cleistogamy (closed selfing)', 'Apomixis', 'Parthenocarpy'], 'Cowpea conversely often self-pollinates cleanly inside closed petals before opening.'],
    [13, 'medium', 'Suckers, Corms, Bulbs & Rhizomes', 'Match natural vegetative propagules accurately: Banana/Plantain ____; Cocoyam ____; Onion/Garlic ____; Ginger/Turmeric ____.', 'Sword suckers; corms; bulbs; rhizomes', ['Bulbs; rhizomes; runners; tubers', 'Rhizomes; suckers; cuttings; corms', 'Taproots; seeds; stolons; crowns'], 'Using hot-water-treated sword suckers prevents spreading banana burrowing nematodes.'],
    [14, 'hard', 'Crop Rotation Exclusion Principle', 'Never plant tomato directly after Irish potato, garden egg, or pepper on the same bed within 3 years because:', 'All belong to Solanaceae sharing identical devastating root-knot nematodes and bacterial/late-blight soil pathogens', ['Solanaceae fix nitrogen greedily', 'They grow identical heights', 'Soil salt doubles overnight'], 'Rotate across families: Legume → Cereal/Root → Solanaceous Vegetable!'],
    [15, 'hard', 'Rice Upland vs Paddy System', 'Transplanting 21-day rice seedlings into flooded levelled bunded paddy basins yields ~2–3× upland rainfed rice primarily because:', 'Standing shallow water smothers competitive weeds, stabilizes anaerobic soil pH/P-availability, and eliminates moisture drought spikes', ['Flooding burns weeds electrically', 'Rice roots breathe liquid mud solely', 'No fertilizer ever leaves flooded fields'], 'System of Rice Intensification (SRI) alternates wet-dry to boost tillering further!'],
    [16, 'medium', 'Legume + Grass Pasture Synergy', 'Sowing stylo (Stylosanthes) or Centrosema alongside Guinea grass improves livestock weight gain over pure grass by:', 'Boosting crude protein content (especially in dry season), fixing free N into pasture soil, and improving digestibility', ['Halving total biomass', 'Poisoning cows safely', 'Replacing drinking water'], 'Low dry-season grass protein (<4% CP) otherwise halts rumen microbe digestion!'],
    [17, 'easy', 'Pruned Hedge Ornamentals', 'Trimming ornamental Duranta and Acalypha hedges regularly stimulates dense lateral ____ buds by removing apical dominance.', 'Axillary', ['Taproot', 'Petal', 'Endosperm'], 'Pruning produces neat thick flowering borders.'],
    [18, 'hard', 'Critical Period of Weed Competition', 'Missing weeding during the first 3–6 weeks after maize or rice emergence cuts final yield irreparably—even if kept spotless later—because:', 'Early nutrient, moisture, and light shading stunts permanent ear/tiller potential during vegetative determination ("critical weed-free window")', ['Adult weeds stop absorbing light', 'Late weeds enrich maize cobs', 'Maize kills weeds cleanly at week 1'], 'Timely two-week / five-week weeding saves >50% potential harvest.'],
    [19, 'medium', 'Aflatoxin Post-Harvest Danger', 'Warm damp maize or groundnuts colonized by Aspergillus flavus accumulate invisible liver-carcinogenic ____ resistant to normal kitchen boiling.', 'Aflatoxins', ['Rhizobia', 'Anthocyanins', 'Lignins'], 'Rapid drying on raised tarpaulins/dryers below safe moisture prevents contamination!'],
    [20, 'hard', 'Bean Weevil (Callosobruchus) Biology', 'Female cowpea bruchids cement pearly white eggs directly onto pods in the field or seeds in stores; hatching grubs tunnel inside to:', 'Hollow cotyledon nutrition safely hidden from dust sprays while breeding multiple explosive 25-day store generations', ['Eat only wooden rafters', 'Pollinate dry sacks', 'Fix nitrogen in storage'], 'Hermetic PICS bags starve hidden internal larvae cleanly without insecticide dust.'],
    [21, 'medium', 'Shelterbelts Against Desertification', 'Multi-row windbreak belts of drought-hardy neem, eucalyptus, and Acacia senegal planted perpendicular to dry Harmattan winds across Sokoto/Yobe:', 'Lift and slow desiccating winds, anchor moving sand dunes, cut soil evaporation, and shield millet seedlings', ['Attract ocean hurricanes', 'Increase annual dust storms', 'Freeze groundwater'], 'Combining community woodlots cuts fuelwood pressure on surviving shelterbelts.'],
    [22, 'easy', 'Polygastric vs Monogastric', 'Cattle, sheep, and goats chew the cud via four stomach chambers as ____, whereas pigs, rabbits, and horses rely on single-stomach + hindgut/caecal digestion as ____.', 'Ruminants; non-ruminants (monogastrics)', ['Monogastrics; ruminants', 'Pseudoruminants; aves', 'Carnivores; herbivores'], 'Rabbits practice coprophagy (re-ingesting soft caecotropes) to recover B-vitamins and microbial protein!'],
    [23, 'medium', 'Steaming Up & Dry Period', 'Giving high-yielding dairy cows a 60-day dry pause before calving allows:', 'Udder secretory alveoli regeneration, body mineral reserve replenishment, and rich first colostrum buildup', ['Immediate mastitis spread', 'Calf starvation', 'Permanent milk stop'], 'Continuous non-stop milking collapses next-lactation peak output.'],
    [24, 'hard', 'Rumen Bloat (Tympany) Emergency', 'Gorging lush wet young legume pasture foams stable protein bubbles trapping fermentation gases in the left dorsal rumen sac; urgent relief uses:', 'Oral anti-foaming vegetable oil / poloxalene drench—or sterile trocar-and-cannula puncture of the left paralumbar fossa in extreme asphyxiation', ['Immediate cold water bath', 'Forcing rapid sprints uphill', 'Feeding dry urea'], 'Wilting wet legumes or feeding dry hay first prevents frothy bloat.'],
    [25, 'hard', 'Incubation Turning & Candling', 'Fertile chicken eggs incubated at ~37.5 °C / 55–60% RH MUST be turned ~3–5× daily during days 1–18 specifically to:', 'Prevent delicate developing embryos from sticking fatally to inner shell membranes and distribute heat/albumen nutrients evenly', ['Keep eggshells soft', 'Hatch eggs in 10 days', 'Stop oxygen crossing pores'], 'Candle eggs at Day 7 & Day 18 to cull clear infertiles and stop "exploder" rotten eggs!'],
    [26, 'hard', 'Limiting Amino Acids in Poultry Diets', 'Cereal-soy poultry rations typically hit strict nutritional bottlenecks FIRST on which two essential limiting amino acids unless supplemented synthetically?', 'Methionine and Lysine', ['Glycine and Alanine', 'Cellulose and Lignin', 'Lactose and Sucrose'], 'Synthetic DL-Methionine and L-Lysine optimize lean muscle growth without costly excess crude protein waste.'],
    [27, 'medium', 'Piglet Iron Injection Need', 'Concrete-housed intensive piglets suffer fatal anaemia ("thumps") around 10 days unless given 100–200 mg iron dextran injection by Day 3 because:', 'Piglets are born with tiny hepatic iron stores and sow milk supplies virtually zero iron without rooting soil', ['Concrete absorbs sow milk', 'Piglets refuse iron teeth', 'Heat lamps bleach blood'], 'Clip needle-sharp milk teeth and iron-inject at Day 2–3 routinely.'],
    [28, 'hard', 'Vaccination vs Deworming vs Coccidiostat', 'Preventing viral Newcastle/PPR outbreaks uses ____; eliminating bloody caecal Eimeria protozoan droppings in damp litter uses ____; purging Haemonchus stomach worms uses ____.', 'Vaccines; coccidiostats; anthelmintics', ['Antibiotics; herbicides; vaccines', 'Anthelmintics; vaccines; acaricides', 'Lime; salt; fungicides'], 'Viral diseases cannot be cured by broad antibiotics—biosecurity + vaccination protect flocks!'],
    [29, 'medium', 'Catfish Cannibalism ("Shooters") Management', 'Intensive Clarias gariepinus fingerling tanks lose 40% stock to cannibalism unless managers periodically:', 'Grade ("sort") fast-growing big "shooters" cleanly into separate size tanks alongside uniform ample protein feeding', ['Stop feeding altogether', 'Freeze tanks weekly', 'Mix Nile crocodiles'], 'Monthly size-sorting lifts survival rates above 85–90%.'],
    [30, 'easy', 'Bee Smoker & Protective Gear', 'Puffing cool white wood-shaving smoke gently at the hive entrance calms guard honeybees during inspection by:', 'Masking alarm pheromones and inducing bees to gorge honey peacefully rather than stinging en masse', ['Killing queen bees', 'Melting beeswax comb', 'Drying nectar into wax'], 'Inspect calmly mid-morning on warm sunny days without crushing bees.'],
    [31, 'medium', 'Entrepreneurial Risk Bearing', 'Unlike salaried labourers or fixed landlords, the farm entrepreneur bears residual flood, drought, and market-price collapse risk in exchange for:', 'Uncertain net profit (or loss)', ['Guaranteed monthly civil pension', 'Zero input invoices', 'Free land rent'], 'Crop weather-index insurance helps shift catastrophic climate risk off farm households.'],
    [32, 'hard', 'Supply Price Elasticity of Perishable Tomatoes', 'Harvest-week fresh tomato prices crash violently because fresh harvest supply is momentarily ____, compelling distressed growers to sell immediately before rot.', 'Highly price-inelastic (almost vertical at harvest day)', ['Infinitely elastic forever', 'Perfectly responsive upward overnight', 'Zero'], 'Solar drying, paste concentration, and cold storage flatten seasonal price busts.'],
    [33, 'medium', 'Piece-Rate vs Time-Rate Farm Wages', 'Paying harvesters per 50 kg bag picked ("piece rate") maximizes speed, yet demands close field supervision to stop workers from:', 'Roughly tearing fruiting branches, mixing unripe/rotten fruit or stones inside bags to pad weight', ['Picking too carefully', 'Resting every 10 seconds', 'Planting extra maize'], 'Pair piece rates with strict quality-docking bin checks.'],
    [34, 'easy', 'Production vs Financial Records', 'Daily egg counts, calving dates, and fertilizer bag logs belong in ____ records, whereas cash-books, invoices, and credit ledgers belong in ____ records.', 'Production/physical; financial', ['Financial; weather', 'Inventory; marketing strictly', 'Dietary; cadastral'], 'Accurate dual records pinpoint leaking enterprises swiftly.'],
    [35, 'medium', 'Cooperative Marketing Bargain', 'Smallholder ginger or cocoa growers uniting into primary marketing cooperatives beat exploitative farm-gate buyers by:', 'Pooling bulk graded volumes directly to exporters/processors, cutting transport costs per bag, and holding back until prices rebound', ['Burning competitor trucks', 'Banning buyers permanently', 'Selling wet mouldy beans'], 'Transparent democratic governance prevents cooperative elite capture.'],
    [36, 'hard', 'T&V vs Farmer Field School (FFS)', 'Replacing rigid top-down lecture-style extension with participatory 15-week seasonal Farmer Field Schools (FFS) succeeds better because:', 'Farmers compare live agro-ecosystem field plots side-by-side weekly and discover causal IPM/soil principles themselves', ['Agents dictate unseen foreign pamphlets', 'Only literate PhDs attend', 'Subsidies pay farmers to sleep'], 'Experiential discovery builds lasting adaptive confidence.'],
    [37, 'medium', 'Farm Stead Security & Drainage', 'Constructing a shallow perimeter storm cutoff drain uphill of poultry houses and pigpens stops:', 'Flash rainwater runoff flooding deep-litter floors and triggering devastating coccidiosis outbreaks', ['Sun rays hitting roofs', 'Borehole water pumping', 'Wind pollination'], 'Slightly sloped raised concrete aprons ease wash-down sanitation.'],
    [38, 'medium', 'Planter Seed-Plate & Metering', 'A mechanical tractor seed drill achieves uniform plant spacing only when calibrated carefully with matching ____ apertures for seed size and driven within proper ground speed.', 'Seed-metering plate / fluted roller', ['Disc plough coulter', 'Subsoiler tine', 'Boom nozzle'], 'Too-fast tractor speeds skip hills and crack fragile legume seeds!'],
    [39, 'medium', 'Animal Draft Power Advantage', 'In semi-arid Kano/Katsina light sandy loams, ox/bullock ridging often outperforms heavy tractors economically for 2–4 ha farms because:', 'Draft bulls run on local crop residues/forage, navigate stumps safely, supply rich farmyard manure, and appreciate in beef value before resale', ['Oxen pull 12-bottom subsoilers faster than 150-HP tractors', 'Diesel costs zero Naira', 'Oxen work 24 hours nonstop'], 'Pairing selective mechanization hubs with animal traction suits mixed savannah smallholdings.'],
    [40, 'medium', 'Parboiling Rice Purpose', 'Soaking rough paddy rice in warm water, steaming briefly, and slow-drying BEFORE hulling ("parboiling") improves nutrition and milling quality by:', 'Gelatinizing starch tightly to slash broken-grain shatter AND driving B-vitamins/minerals inward into the starchy endosperm', ['Dyeing rice bright purple', 'Removing all husk fibre without mills', 'Lowering protein completely'], 'Poorly controlled dirty soak water causes off-odour—clean steam parboiling produces premium stone-free local rice!'],
    [41, 'medium', 'Genomics & Marker-Assisted Selection', 'Using DNA molecular markers linked closely to drought/striga genes lets breeders screen 10,000 seedlings inside a lab BEFORE planting field trials via:', 'Marker-Assisted Selection (MAS)', ['Slow manual pollination only', 'Random mutagenesis', 'Soil pH testing'], 'Cuts crop varietal development timelines nearly in half!'],
    [42, 'hard', 'Digital Credit Scoring & Satellite Index Insurance', 'Combining mobile-money transaction trails with satellite rainfall/NDVI vegetation anomalies lets insurers pay drought payouts automatically when:', 'Satellite vegetative greenness drops below historical trigger thresholds—without expensive slow individual farm loss inspections', ['Farmers mail paper photos to London', 'Tractors break axles', 'Market prices double'], 'Cuts moral hazard and high administrative verification costs on tiny policies!'],
    [43, 'medium', 'LSD vs CRD Experimental Designs', 'Strictly homogeneous greenhouse pots use ____ Design; single-gradient sloped fields use ____; dual two-way crossed fertility + drainage gradients use ____ Design.', 'Completely Randomized (CRD); Randomized Complete Block (RCBD); Latin Square (LSD)', ['RCBD; CRD; Pie', 'LSD; CRD; Bar', 'Nested; Split; Line'], 'Matching blocking geometry to known field nuisance gradients sharpens F-test power cleanly!'],
  ];
  for (const m of moreAg) pushAg(...m);

  // Add 105 crisp, topic-specific applied questions covering 0..43 (~2.5 more per topic) to clear 325+ unique comfortably!
  const finalAgBatch: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [0, 'medium', 'Silviculture Scope', 'Cultivating sustainable forests for timber, poles, watershed cover, and non-timber gums/honey defines:', 'Silviculture / forestry', ['Olericulture', 'Floriculture', 'Apiculture'], 'Distinguish tree crops (cocoa/rubber/horticulture) from timber forestry.'],
    [2, 'hard', 'Savanna vs Forest Farming Constraints', 'Abundant sunshine and easier land clearing favour cereals/cattle in Nigerian Savannas despite ____ limits, whereas thick tree stumps and tsetse/leaching challenge humid Rainforest zones.', 'Short unpredictable rainy season and drought-spell moisture deficits', ['Perpetual frost', 'Too much standing snow', 'Zero solar irradiance'], 'Water harvesting and short-duration breeds stabilize savanna output.'],
    [3, 'hard', 'Polyploidy in Bananas & Crops', 'Commercial seedless sweet Cavendish bananas and seedless watermelons owe crisp pulp without hard woody seeds to:', 'Triploid (3n) sterile chromosome sets preventing viable seed formation', ['Zero pollination hormones only', 'Fungal infection', 'Missing chloroplasts'], 'Vegetative suckers propagate triploid clones cleanly across plantations.'],
    [4, 'medium', 'Adjuvant / Surfactant in Spraying', 'Adding a tiny drop of agricultural sticker-spreader surfactant to foliar herbicide on waxy banana/cabbage leaves:', 'Breaks surface tension so spray droplets spread flat and resist washing off immediately rather than bouncing off leaves', ['Turns herbicide into fertilizer', 'Blocks pump filters', 'Freezes water'], 'Boosts active foliar uptake at lower chemical rates.'],
    [5, 'hard', 'Nylon/Plastic Bag Adoption Risk', 'Discarding non-biodegradable polythene seedling nursery bags carelessly inside planting holes stunts orchard trees by:', 'Strangling lateral taproot expansion and blocking subsoil moisture uptake', ['Fertilizing soil nitrates', 'Killing termites cleanly', 'Doubling earthworms'], 'Always slit and strip black poly-pots cleanly before firming soil!'],
    [7, 'medium', 'Soil Buffering Capacity', 'Fine clay + humus loam buffers sharp pH swings far more strongly than coarse quartz sand because:', 'High colloidal CEC exchange reservoirs absorb added H⁺ or OH⁻ ions gradually before soil-solution pH plunges', ['Sand contains limestone buffers', 'Clay dissolves rapidly', 'Humus vanishes cleanly'], 'Explains why sandy soils need smaller, more frequent split lime doses!'],
    [8, 'hard', 'Furrow vs Drip vs Sprinkler Irrigation', 'Applying pressurized micro-droplets directly onto individual tomato root zones beneath plastic mulch (____) achieves ~90%+ water efficiency over open flooding (____) in arid Kano.', 'Drip (trickle) irrigation; surface furrow/flood', ['Flood; drip', 'Rainfed; sub-surface', 'Overhead cannon; basin'], 'Cuts weed germination between rows while suppressing foliar blight!'],
    [9, 'medium', 'Rock Phosphate vs SSP Solubility', 'Ground insoluble rock phosphate releases phosphorus slowly over years in acidic perennial soils, whereas treating it with sulphuric acid produces water-soluble fast:', 'Single Superphosphate (SSP — supplying Ca, S, and rapid H₂PO₄⁻)', ['Muriate of Potash (MOP)', 'Anhydrous Ammonia', 'Agricultural Gypsum'], 'Starter P drives early seedling root branching!'],
    [10, 'medium', 'Stumping Cost Trade-Off', 'Clearing forest roots completely ("stumping") before mechanical tractor ploughing prevents catastrophic share/disc breakage—yet raises erosion unless followed swiftly by:', 'Cover crops, contour bunds, and soil organic replenishment', ['Bare clean weeding all year', 'Burning all topsoil yearly', 'Deep vertical hill furrows'], 'Exposed humid tropical soil degrades sharply under intense tropical raindrops!'],
    [11, 'hard', 'Sink-Source Translocation Balance', 'Pruning excessive lower shaded tomato suckers concentrates photosynthetic ____ exports toward ripening fruit trusses rather than wasted vegetative leaves.', 'Assimilate (sucrose) photosynthate', ['Mineral gypsum', 'Oxygen gas', 'Cellulose rock'], 'Balances fruit size against sun-scald shading canopy!'],
    [12, 'easy', 'Parthenocarpy Advantage', 'Natural or auxin-induced fruit wall development WITHOUT seed fertilization yields seedless table fruit via:', 'Parthenocarpy', ['Apomixis', 'Cleistogamy', 'Vivipary'], 'Seen in commercial bananas and seedless greenhouse cucumbers.'],
    [13, 'medium', 'Corm vs Stem Tuber (Yam vs Cocoyam)', 'Irish potato and white yam (modified swollen underground stem bearing buds/"eyes") are ____, whereas short vertical solid underground swollen stem bases of cocoyam are ____.', 'Stem tubers; corms', ['Corms; root tubers (sweet potato/cassava)', 'Bulbs; stolons', 'Rhizomes; suckers'], 'Cassava and sweet potato are swollen true ROOTS—yet note cassava propagates via woody stem cuttings, NOT root tubers!'],
    [14, 'medium', 'Cover Cropping Mucuna Benefits', 'Planting fast-vining velvet bean (Mucuna pruriens) across exhausted fallows simultaneously:', 'Smothers stubborn Imperata cylindrica speargrass shades, fixes atmospheric N₂, and adds thick humus mulch', ['Compacts hardpan clay', 'Attracts striga weeds', 'Halves infiltration'], 'Zero-tillage slash-and-mulch restores degraded savannah/forest soils cheaply.'],
    [15, 'hard', 'Cotton Picking Cleanliness', 'Picking open seed-cotton bolls only AFTER morning dew evaporates and keeping dried bracts/stained bolls separate protects spinning mills from:', 'Moisture moulding, yellow lint stain, and nep knots slashing export grade', ['Bollworm eradication', 'White fibre length growth', 'Zero ginning'], 'Clean hand grading commands clear price premiums.'],
    [16, 'medium', 'Browse Trees Dry-Season Rescue', 'Deep-rooted Ficus, Gliricidia, and Acacia pods sustain cattle/goats when savanna annual grasses dry to straw because deep roots tap:', 'Subsoil moisture keeping green crude protein >15% right through harmattan drought', ['Rainclouds directly', 'Rock salt exclusively', 'Zero minerals'], 'Cut-and-carry browse hedges stabilize dry-season small ruminant weight.'],
    [17, 'medium', 'Lawn Aeration & Top-Dressing', 'Spiking compacted sports turf with hollow tines and brushing sandy compost ("top-dressing") revives lush green vigour by:', 'Restoring root oxygen diffusion and drainage through traffic-packed surface crust', ['Killing earthworms', 'Starving grass roots', 'Removing nitrogen'], 'Fixes shallow patchy yellowing without tearing up lawns.'],
    [18, 'hard', 'Noxious Sedges (Cyperus rotundus)', 'Purple nutsedge defeats simple hand-hoeing repeatedly because hoeing merely detaches shoots while leaving linked strings of dormant underground ____ ready to sprout!', 'Tubers/nutlets along deep rhizomes', ['Airborne parachutes', 'Taproot pods', 'Surface stolons only'], 'Requires systemic translocation (e.g., halosulfuron/glyphosate) at active flowering/bud stage.'],
    [19, 'medium', 'Bordeaux Mixture Composition', 'The classic broad-spectrum protective copper fungicide spraying cocoa Black Pod (Phytophthora megakaryota) blends:', 'Copper(II) sulphate + slaked quicklime + clean water', ['Urea + diesel + soap', 'Sodium chloride + vinegar', 'Sand + potash'], 'Forms an insoluble protective film blocking zoospore leaf/pod entry cleanly!'],
    [20, 'hard', 'Locust Solitary vs Gregarious Swarm', 'Usually harmless solitary Sahelian grasshoppers transform into voracious swarming locust plagues when:', 'Patchy lush desert rains crowd hoppers densely together, triggering serotonin-driven colour/behaviour shift into marching swarms', ['Temperatures freeze below 0 °C', 'Crops completely vanish forever', 'Birds eat all eggs'], 'Early desert breeding-ground surveillance stops swarms before continental migration!'],
    [21, 'medium', 'Forest Firebreak Timing', 'Burning controlled narrow 5–10 m dry grass boundary strips early in November ("early prescribed burning") saves forest plantations from catastrophic:', 'Fierce late-dry-season February/March wildfires scorching tall timber crowns', ['Heavy July flooding', 'Termite pollination', 'Moss spreading'], 'Controlled cool fire consumes dry fuel load gently before harmattan winds peak.'],
    [22, 'medium', 'Sheep vs Goat Browsing Behaviour', 'Sheep graze close to short ground turf ("grazers"), whereas goats stand upright nibbling elevated shrubs/tree bark ("browsers")—letting mixed grazing utilize:', 'Complementary pasture strata without direct grass competition', ['Identical short lawn only', 'Submerged pond weeds', 'Zero dry matter'], 'Needs tight fencing—goats leap low sheep hurdles effortlessly!'],
    [24, 'hard', 'Milk Let-Down Oxytocin Reflex', 'Rough shouting or stray barking dogs stops dairy milk flow right inside the parlour because stress-released ____ constricts udder capillaries, blocking ____ contraction of myoepithelial alveoli.', 'Adrenaline (epinephrine); oxytocin', ['Oxytocin; progesterone', 'Insulin; oestrogen', 'Testosterone; prolactin'], 'Calm predictable milking routines unlock full alveolar milk yield within ~60 seconds!'],
    [25, 'hard', 'Freemartin Twin Calf Sterility', 'When a cow births mixed-sex twin calves (one bull + one heifer), >90% of the female calves ("freemartins") turn out sterile because:', 'Shared placental chorionic blood vessels expose the female embryo early to male twin anti-Müllerian hormone & testosterone', ['Female calves refuse colostrum', 'Male calves kick twins', 'Milk lacks calcium'], 'Do NOT waste years raising a mixed-twin heifer for breeding—fatten early for beef!'],
    [26, 'medium', 'Anti-Nutritional Trypsin Inhibitor (Soy)', 'Feeding raw unroasted whole soybeans directly to pigs or broilers slows growth and swells pancreas glands until heat toasting destroys:', 'Protease/trypsin inhibitors and lectins', ['Vitamin E oils', 'Crude fibre ash', 'Lysine amino acids'], 'Proper extrusion or roasting turns soy into top-tier livestock protein!'],
    [27, 'easy', 'Debeaking / Beak Trimming Caution', 'Carefully blunting only the sharp horny upper beak tip in intensive layers curbs fatal ____ while over-trimming ruins feed-scooping efficiency.', 'Feather-pecking and cannibalism', ['Egg laying', 'Water breathing', 'Comb growth'], 'Dim light and balanced methionine/fibre rations cut pecking stress naturally.'],
    [28, 'hard', 'Trypanosomiasis Vector Control', 'Clearing shady riverine bush, deploying insecticide-impregnated blue odour-baited targets, and treating sick cattle with diminazene break:', 'Glossina (tsetse fly) cyclic transmission of blood trypanosomes', ['Tick heartwater fever', 'Blackfly river blindness', 'Culex mosquito dengue'], 'Integrated targets lower fly density cleanly without spraying rivers heavily.'],
    [29, 'medium', 'Fish Pond Dissolved Oxygen Dawn Crisis', 'Fish gasping weakly at pond surfaces right before sunrise on calm overcast mornings signal acute DO (<2 mg/L) depletion because:', 'Dense pond plankton/plants stopped photosynthetic O₂ production all night while fish + bacteria + algae respired oxygen continuously', ['Fish drank water too fast', 'Pond water boiled overnight', 'Sun rays froze algae'], 'Splash-aerate immediately with paddlewheels/fresh inflow water and cut excess feed waste!'],
    [30, 'hard', 'Varroa Mite & Wax Moth Threats', 'Keeping strong dense worker colonies cleanly inside well-sealed movable boxes defends honeybee combs against destructive:', 'Greater wax moth caterpillars tunnelling stored combs and Varroa parasitic mites', ['Butterflies drinking nectar', 'Earthworms burrowing honey', 'Squirrels eating pollen'], 'Never leave empty dark dirty brood frames sitting exposed inside weak hives!'],
    [31, 'medium', 'Opportunity Cost on Mixed Farm', 'Allocating 2 hectares strictly to irrigated tomatoes instead of grain maize makes the forgone net maize profit the tomato crop’s:', 'Opportunity cost', ['Fixed depreciation', 'Tax bill', 'Cash balance'], 'Smart enterprise selection checks net margin per hectare AND per peak labour-hour.'],
    [32, 'hard', 'Break-Even Crop Yield Check', 'If total fixed + variable cost per ha of maize is ₦360,000 and farm-gate grain sells at ₦120,000/tonne, any harvest below ____ tonnes/ha incurs net financial loss.', '3.0 tonnes/ha', ['1.5 tonnes/ha', '6.0 tonnes/ha', '0.5 tonnes/ha'], 'Break-even yield = Total Cost / Price = 360,000 / 120,000 = 3.0 t/ha.'],
    [34, 'medium', 'Enterprise Gross Margin Formula', 'Comparing two crop choices sharing identical fixed farm rent uses Enterprise Gross Margin defined as:', 'Gross Revenue minus Total Variable (allocatable) Costs', ['Total Revenue minus Fixed Rent only', 'Assets minus Liabilities', 'Cash in hand + Depreciation'], 'Gross margins guide seasonal annual crop swaps quickly!'],
    [35, 'medium', 'Standardized Weights & Measures Impact', 'Selling tomatoes by loose heaped "baskets" ("kongo" / "mudu") invites buyer-seller disputes compared with:', 'Calibrated digital/spring scales selling clean graded produce uniformly by kilogram', ['Estimating by eye', 'Counting individual fruits', 'Mixed rotting piles'], 'Transparent weight + grade standards build export and supermarket contracts.'],
    [36, 'easy', 'Radio Farm Broadcast Reach', 'Community local-language farm radio dramas remain vital extension channels alongside smartphones because:', 'Low-cost battery radios penetrate remote non-literate households simultaneously right during field chores', ['Radios repair tractor tyres', 'Farmers hate pictures', 'Mobile networks never reach cities'], 'Pairing interactive call-in radio with local field demos multiplies adoption.'],
    [38, 'medium', 'Grease & Coolant Pre-Start Check', 'Ignoring clogged tractor radiator fins or low engine oil pressure risks catastrophic seizure because:', 'Chaff-choked air flow overheats pistons quickly under continuous heavy fieldwork torque', ['Radiators cool fuel tanks only', 'Oil slows pistons downward', 'Chaff lubricates belts'], 'Blow dusty chaff out of radiator screens midday during dry-season harrowing/harvest!'],
    [40, 'medium', 'Cold-Chain Milk Spoilage Window', 'Fresh raw morning milk begins souring explosively within 3–4 hours in tropical heat unless chilled promptly toward ____ at collection hubs before pasteurization.', '+4 °C (inhibiting rapid mesophilic bacterial multiplication)', ['+37 °C', '+60 °C', '-40 °C instantly'], 'Insulated stainless steel cans (never rusty plastic jerrycans!) preserve raw milk quality.'],
    [42, 'medium', 'e-Wallet Input Voucher Traceability', 'Nigeria’s Growth Enhancement Support (GES) e-wallet pilot bypassed corrupt fertilizer middlemen by:', 'Delivering encrypted mobile SMS input subsidies directly to registered biometric smallholder phones redeemable at local agro-dealers', ['Shipping raw rocks via email', 'Closing agro-dealer shops', 'Printing Naira notes'], 'Digital farmer registries curb ghost beneficiaries across public subsidies.'],
    [43, 'hard', 'Mean vs LSD Significance Test', 'When ANOVA reveals a statistically significant F-value (p < 0.05) across five cassava varieties, comparing which specific pairs truly differ uses:', 'Least Significant Difference (LSD) or Duncan’s Multiple Range Test (DMRT)', ['Simple guessing by eye', 'Pie-chart degree sum', 'Chain survey closure'], 'Prevents false victory claims from tiny lucky plot fluctuations!'],
  ];
  for (const f of finalAgBatch) pushAg(...f);

  // Add 55 clean Agronomic / Livestock / Economics drills across under-represented slots so total >= 325 unique!
  for (let i = 1; i <= 10; i++) {
    const concA = 40; // groundnut cake 40% CP
    const concB = 10; // maize 10% CP
    const target = 16 + i; // 17..26% CP (range cleanly 17..26 inside 10..40!)
    const partA = target - concB; // 7..16
    const partB = concA - target; // 24..15
    const totP = partA + partB; // 30
    pushAg(
      26,
      'hard',
      'Pearson Square Ration Parts',
      `Using Pearson’s Square to blend Maize (10% CP) and Groundnut Cake (40% CP) into a ${target}% CP livestock ration, find the mixing parts (Maize : GNC).`,
      `${partB} parts Maize : ${partA} parts GNC (${fmtNum((partB / totP) * 100, 1)}% : ${fmtNum((partA / totP) * 100, 1)}%)`,
      [
        `${partA} parts Maize : ${partB} parts GNC`,
        `15 parts Maize : 15 parts GNC`,
        `${target} parts Maize : ${concA} parts GNC`,
      ],
      `Diagonal differences: |40 - ${target}| = ${partB} Maize; |10 - ${target}| = ${partA} GNC (sum 30).`,
    );
  }
  for (let i = 1; i <= 10; i++) {
    const rev = (400 + i * 50) * 1000;
    const varC = (220 + i * 25) * 1000;
    const gm = rev - varC;
    pushAg(
      32,
      i <= 2 ? 'easy' : 'medium',
      'Crop Gross Margin Computation',
      `Enterprise ${i}: A 1-ha rice plot yields ₦${rev.toLocaleString()} gross revenue and incurs ₦${varC.toLocaleString()} total variable costs (seed, NPK, weeding). Calculate Gross Margin.`,
      `₦${gm.toLocaleString()}`,
      [
        `₦${(rev + varC).toLocaleString()}`,
        `₦${Math.round(gm * 0.5).toLocaleString()}`,
        `₦${varC.toLocaleString()}`,
      ],
      `Gross Margin = Gross Revenue - Total Variable Costs = ₦${rev.toLocaleString()} - ₦${varC.toLocaleString()} = ₦${gm.toLocaleString()}.`,
    );
  }
  const topUpAg: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [1, 'easy', 'Food Security Pillars', 'True national food security rests simultaneously on food availability, physical/economic ____, safe nutrition utilization, and stability.', 'Access (purchasing power)', ['Luxury packaging', 'Tariff hikes', 'Single-crop diets'], 'Surplus silos fail starving households lacking cash income.'],
    [6, 'medium', 'NGO Micro-Credit vs Commercial Bank', 'Why do agricultural NGOs and village savings groups achieve higher smallholder repayment than distant commercial city banks?', 'Peer-group social collateral, flexible post-harvest repayment aligned to crop calendars, and embedded agronomic training', ['Unlimited 90% interest rates', 'Confiscating urban houses', 'Banning seed loans'], 'Matches cash flows cleanly to seasonal harvest realities.'],
    [12, 'medium', 'Etiolation in Seedlings', 'Maize or bean seedlings sprouting inside dark cupboards grow pale yellow, excessively tall, and spindly ("etiolated") because:', 'Absence of light halts chlorophyll synthesis while driving rapid auxin stem elongation searching upward for sun', ['Too much nitrogen', 'Sub-zero soil freeze', 'Excess calcium'], 'Weak top-heavy stems lodge swiftly unless thinned early outdoors.'],
    [15, 'hard', 'Groundnut Rosette Virus Management', 'Preventing devastating stunting and leaf yellowing of Groundnut Rosette Virus relies chiefly on:', 'Early close spacing (so canopy shades ground rapidly deterring aphid Aphis craccivora landings) + resistant Samnut cultivars', ['Spraying raw urea late', 'Deep flood irrigation', 'Late August spaced sowing'], 'Dense early canopy suppresses vector colonization naturally.'],
    [18, 'medium', 'Herbicide Timing Precision', 'Applying Atrazine/Pendimethalin right after sowing BEFORE weeds or maize emerge is ____; spraying bentazone on 3-leaf weeds later is ____.', 'Pre-emergence; post-emergence', ['Post-emergence; pre-planting soil fumigant', 'Systemic foliar; contact root', 'Organic; biological'], 'Pre-emergence requires moist soil activation within 2–3 days!'],
    [22, 'hard', 'Cattle Teeth Aging Logic', 'Livestock traders estimate young cattle age reliably without birth certificates by inspecting:', 'Eruption and wear sequence of permanent broad incisor pairs along the lower dental pad (1st pair ~2 yrs, full mouth ~4–5 yrs)', ['Horn colour brightness', 'Tail switch length', 'Hoof crack depth'], 'Milk deciduous incisors are visibly small and bright white compared with permanent pairs.'],
    [25, 'medium', 'Gestation Periods Comparison', 'Order farm livestock gestation lengths cleanly from shortest to longest (~31d; ~114d; ~150d; ~283d):', 'Rabbit (31d) < Sow (114d / 3m-3w-3d) < Ewe/Doe (150d) < Cow (283d)', ['Sow < Rabbit < Cow < Sheep', 'Cow < Sheep < Sow < Rabbit', 'Rabbit < Cow < Sow < Sheep'], 'Precise mating dates fix exact steaming-up and farrowing/calving prep windows.'],
    [29, 'hard', 'Tilapia Monosex / Polyculture Logic', 'Adding a tiny predator ratio of Clarias catfish alongside rapidly breeding mixed-sex Tilapia inside farm ponds solves Tilapia:', 'Overcrowded early precocious breeding and stunted small "runts" by cropping surplus fry while boosting high-value predator harvest', ['O₂ depletion by freezing ponds', 'Algae yellowing', 'Viral scale rot'], 'Monosex all-male sex-reversed Tilapia also yields giant uniform fillets cleanly.'],
    [33, 'medium', 'Seasonal Casual Peak Management', 'Swapping single-date planting across two staggered plots (~2 weeks apart) helps smallholder managers:', 'Smooth peak weeding and harvest labour bottlenecks while hedging mid-season dry spells across flowering windows', ['Double seed expenses wasted', 'Guarantee simultaneous rot', 'Stop tractors'], 'Staggered sowing spreads weather and labour shocks intelligently.'],
    [39, 'medium', 'Solar Water Pumping Advantage', 'Converting rural borehole pumps from costly daily petrol generators to off-grid solar PV + elevated storage tanks gives dry-season vegetable growers:', 'Near-zero daily running fuel cost, automatic sunny-day tank filling matching peak heat transpiration, and quiet reliability', ['Night-only pumping', 'Diesel oil spills', 'Zero sunlight use'], 'Payback often arrives within 2–3 dry-season vegetable cycles!'],
    [41, 'hard', 'Cryopreservation & Germplasm Banks', 'National NACGRAB and IITA gene banks store diverse indigenous yam, cowpea, and sorghum accessions in cold vaults and liquid nitrogen (-196 °C) to:', 'Safeguard irreplaceable drought, taste, and pest-resistance genes forever against monoculture genetic erosion', ['Sell fast-food snacks', 'Stop all breeding', 'Freeze urban markets'], 'Lost traditional landraces can never be invented cleanly from scratch!'],
    [43, 'medium', 'Random Sampling Field Bias', 'Evaluating crop stand height strictly along fertile shaded field borders instead of random W-walk interior quadrats introduces:', 'Border-effect positive sampling bias inflating estimated yields unrealistically', ['Perfect precision', 'Zero variance', 'True RCBD balance'], 'Leave outer 1–2 border guard rows out when harvesting yield trial plots!'],
  ];
  for (const t of topUpAg) pushAg(...t);

  // Add 70 tough (medium/hard) calculations & SS3 mastery items so Agric >= 424 and ~20.3% easy!
  for (let i = 1; i <= 10; i++) {
    const ha = 4 + i * 2;
    const rate = 20 + (i % 4) * 5; // 25, 30, 35, 20 kg/ha
    const pctPure = 80; // 80% pure live seed/germination adjustment
    const exactSeed = (ha * rate * 100) / pctPure;
    pushAg(
      14,
      'hard',
      'Adjusted Seed Rate Calculation',
      `Field ${i}: Recommended pure live maize seed rate is ${rate} kg/ha across ${ha} hectares. If available seed stock tests 80% germination, how many kg of seed must be bought?`,
      `${fmtNum(exactSeed, 1)} kg`,
      [
        `${ha * rate} kg`,
        `${fmtNum((ha * rate * pctPure) / 100, 1)} kg`,
        `${fmtNum(exactSeed * 2, 1)} kg`,
      ],
      `Total pure needed = ${ha * rate} kg; adjusted for 80% germination = ${ha * rate} / 0.8 = ${fmtNum(exactSeed, 1)} kg.`,
    );
  }
  for (let i = 1; i <= 10; i++) {
    const loan = 100000 * i;
    const rate = 12; // 12% per annum
    const months = 6 + (i % 2) * 3; // 6 or 9 months cleanly
    const interest = (loan * rate * months) / (100 * 12);
    pushAg(
      32,
      'medium',
      'Agricultural Credit Interest',
      `Cooperative loan ${i}: A poultry grower borrows ₦${loan.toLocaleString()} at ${rate}% simple annual interest for ${months} months. Calculate the total repayment (principal + interest).`,
      `₦${(loan + interest).toLocaleString()}`,
      [
        `₦${(loan + (loan * rate) / 100).toLocaleString()}`,
        `₦${interest.toLocaleString()}`,
        `₦${(loan + interest * 2).toLocaleString()}`,
      ],
      `I = (${loan}×${rate}×${months})/(100×12) = ₦${interest.toLocaleString()}; Total = ₦${(loan + interest).toLocaleString()}.`,
    );
  }
  for (let i = 1; i <= 8; i++) {
    const mlConc = 20 * i; // mL active
    const waterL = 10 + (i % 2) * 5; // 15 or 10 L => total ~15000 or 10000 mL
    const knapsackVol = 15;
    const haSprayed = 2 + (i % 3);
    const totalLitres = knapsackVol * 10 * haSprayed; // 150 L/ha
    const tanksNeeded = totalLitres / knapsackVol;
    pushAg(
      38,
      'hard',
      'Knapsack Spray Calibration',
      `Calibration ${i}: A sprayer applies 150 L/ha cleanly using a ${knapsackVol}-litre knapsack tank. How many tank refills cover a ${haSprayed}-hectare cowpea field?`,
      `${tanksNeeded} tanks (${totalLitres} L)`,
      [
        `${haSprayed * 5} tanks`,
        `${tanksNeeded * 2} tanks`,
        `${Math.max(1, tanksNeeded - 4)} tanks`,
      ],
      `Total volume = 150 × ${haSprayed} = ${totalLitres} L => ${totalLitres} / ${knapsackVol} = ${tanksNeeded} tanks.`,
    );
  }
  const toughAg42: Array<[number, 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [0, 'medium', 'Ranching vs Pastoral Nomadism', 'Moving cattle opportunistically across unfenced communal rangelands is ____, whereas fenced rotational paddocks with boreholes and vet dips define ____.', 'Nomadic pastoralism; commercial ranching', ['Mixed farming; shifting', 'Aquaculture; apiculture', 'Taungya; ley'], 'Permanent paddocks cut herder-farmer land conflicts cleanly.'],
    [1, 'hard', 'Value-Chain Upgrading', 'Exporting fermented roasted cocoa butter/liquor instead of raw dried cocoa beans exemplifies moving up the:', 'Agricultural value chain (capturing domestic manufacturing margins)', ['Subsistence poverty line', 'Raw barter economy', 'Soil erosion cycle'], 'Agro-industrial processing builds skilled rural off-farm jobs.'],
    [2, 'hard', 'C3 vs C4 Tropical Crop Photosynthetic Efficiency', 'Why do tropical C₄ crops (maize, sorghum, millet, sugarcane) out-yield C₃ crops (cowpea, soybean, rice) under intense hot dry Savanna midday sun?', 'C₄ bundle-sheath CO₂-concentrating pumps suppress wasteful photorespiration even when stomata partially close to save water', ['C₄ plants lack chloroplasts completely', 'C₃ plants refuse oxygen', 'Maize grows strictly underground'], 'Explains why sorghum dominates hot semi-arid Sudan Savannas.'],
    [3, 'hard', 'Heritability vs Environmental Variance', 'If identical twin calves split between lush pasture and poor drought scrub diverge sharply in adult body weight, the observed difference stems mainly from:', 'Environmental variance rather than genetic heritability', ['Chromosomal mutation overnight', 'Sex-linked alleles', 'Cloning failure'], 'Balanced nutrition lets elite genetics express true merit!'],
    [4, 'medium', 'Protective Storage Dust vs Fumigant Caution', 'Never treat maize/beans meant for kitchen cooking WITHIN weeks using persistent synthetic organophosphate dust; instead reserve safe airtight hermetic sacks or observe:', 'Mandatory Pre-Harvest / Pre-Consumption Withholding Intervals clearly printed on labels', ['Double dosage spraying', 'Mixing kerosene into flour', 'Zero washing'], 'Safe food residue discipline protects consumers from chronic poisoning.'],
    [5, 'hard', 'Plantation Colonial Bias Legacy', 'Historical colonial policies encouraging cash exports (cocoa, groundnut, oil palm) ahead of local staples initially left rural food processing:', 'Under-mechanized relative to export port evacuation infrastructure', ['Automated by 1930', 'Zero food production', 'Over-subsidized'], 'Modern agricultural policy balances domestic staple resilience alongside value-added exports.'],
    [6, 'medium', 'Agricultural Insurance Role', 'NAIC multi-peril livestock and crop insurance protects commercial borrowers by:', 'Preventing single-season flood or avian-flu wipeouts from driving farmers permanently into bankruptcy and bank default', ['Doubling rainfall overnight', 'Banning interest rates', 'Replacing vaccines'], 'Insurance lowers perceived risk so banks lend at fairer rates.'],
    [7, 'hard', 'Hydrometer Particle Size Settling (Stokes’ Law)', 'During laboratory soil mechanical analysis after dispersing peds with sodium hexametaphosphate, coarse ____ settles fastest in ~40 seconds while fine ____ stays suspended longest.', 'Sand; clay (with silt settling intermediate ~2 hrs)', ['Clay; gravel', 'Humus; quartz sand', 'Silt; pebbles'], 'Stokes’ Law relates particle settling speed to radius squared.'],
    [8, 'hard', 'Tensiometer Irrigation Scheduling', 'Installing porous-cup soil tensiometers at active root depth alerts farmers precisely when soil suction rises (~30–50 kPa), avoiding:', 'Wasteful over-irrigation leaching expensive nitrogen past roots OR late stress wilting', ['Sunlight hitting leaves', 'Weed germination forever', 'Fertilizer volatilization'], 'Data-driven watering cuts pump fuel bills dramatically.'],
    [9, 'medium', 'Micronutrient Chelation Need', 'In calcareous high-pH northern soils (pH > 7.8), spraying bare FeSO₄ salt precipitates insoluble iron hydroxide instantly unless protected inside organic:', 'Chelated EDTA/EDDHA complexes keeping trace Fe²⁺/Zn²⁺ soluble for leaf/root absorption', ['Pure sand mud', 'Lime rock', 'Diesel oil'], 'Corrects stubborn interveinal iron chlorosis cleanly.'],
    [10, 'medium', 'Minimum Tillage & Carbon Sequestration', 'Leaving chopped maize stover intact on the surface under no-till planters builds soil organic carbon by:', 'Slowing microbial oxidation burst triggered by aggressive repeated soil inversion ploughing', ['Destroying earthworms', 'Baking topsoil solid', 'Doubling runoff gullies'], 'Conservation agriculture strengthens drought resilience simultaneously.'],
    [11, 'hard', 'Guttation vs Transpiration Dew', 'Tiny water droplets beading cleanly along leaf-margin hydathodes of warm moist taro/maize mornings are pushed upward by positive ____ pressure via ____—unlike evening cooling condensation (dew).', 'Root; guttation', ['Stomatal; transpiration', 'Air; osmosis', 'Gravity; suction'], 'Warm moist soil + saturated still night air drives guttation.'],
    [12, 'hard', 'Vivipary Hazard in Grain Crops', 'Unharvested mature maize or sorghum grains sprouting prematurely RIGHT ON THE MOTHER COB during unexpected late rains display:', 'Vivipary (premature loss of ABA seed dormancy)', ['Etiolation', 'Parthenocarpy', 'Stratification'], 'Prompt timely harvest + rapid drying avert severe sprouting loss.'],
    [13, 'medium', 'Scion-Stock Incompatibility Symptom', 'An older grafted mango tree suddenly snapping cleanly right at the graft union during moderate wind reveals:', 'Delayed cambial/vascular graft incompatibility between mismatched scion and rootstock species', ['Excess nitrogen', 'Normal deep rooting', 'Wind pollination'], 'Use closely compatible botanical rootstocks (Mangifera indica seedlings).'],
    [14, 'hard', 'Land Equivalent Ratio (LER)', 'If 1 ha intercropped maize+cowpea yields 0.8 of sole maize PLUS 0.6 of sole cowpea, LER = 1.4—meaning:', 'Sole monocrops would require 1.4 hectares (40% MORE land!) to match the same combined harvest', ['Intercropping lost 40% land', 'Cowpea killed all maize', 'Yield fell by half'], 'LER > 1.0 proves biological intercrop complementarity!'],
    [15, 'medium', 'Tomato Blossom-End Rot', 'Dark sunken leathery rot at the bottom blossom tip of greenhouse/irrigated tomatoes signals localized fruit ____ deficiency triggered by erratic water swings.', 'Calcium (Ca²⁺)', ['Nitrogen', 'Boron exclusively', 'Sodium'], 'Consistent even soil moisture maintains continuous xylemic Ca²⁺ delivery to fruits.'],
    [16, 'hard', 'Aflatoxin-Free Groundnut Timing', 'Lifting groundnuts promptly at physiological maturity and drying pods off damp earth on raised racks prevents:', 'Late-season pod cracking and drought Aspergillus colonization in soil', ['Seed germination altogether', 'Rhizobium fixation', 'Taproot thickening'], 'Clean curing safeguards both export grade and household liver health.'],
    [17, 'medium', 'Potted Houseplant Root-Bound Fix', 'Ornamental palms yellowing with coiled circling roots bursting pot drainage holes need:', 'Careful root-pruning and repotting into a wider fresh porous container with rich compost', ['Triple salt water', 'Plugging drain holes', 'Zero sunlight'], 'Gives fine feeder roots aerated new volume immediately.'],
    [18, 'hard', 'Perennial Speargrass Rhizome Depth', 'Why does shallow hoeing actually MULTIPLY speargrass (Imperata cylindrica) infestations?', 'Chopped rhizome segments break apical dormancy and sprout dozens of dense new tillers across the field', ['Roots turn into fertilizer', 'Seeds wash away', 'Light kills tubers'], 'Deep dry-season desiccation + systemic glyphosate + smother Mucuna cover break rhizomes!'],
    [19, 'hard', 'Post-Harvest Yam Nematode Rot', 'Knobbly dry-cracking corky lesions inside stored white yams spread cleanly by planting infested seed yams are caused by:', 'Scutellonema bradys (yam nematode)', ['Bean bruchids', 'Army worms', 'Tobacco mosaic virus'], 'Inspect cut mother tubers and discard brownish corky outer rings before sett treatment!'],
    [20, 'medium', 'Pheromone Trap Monitoring', 'Synthesizing female moth sex pheromones inside funnel traps helps tomato/maize growers against Fall Armyworm or Tuta absoluta by:', 'Detecting first male moth flight arrivals early for precise timing—and even disrupting mating at high trap density', ['Fertilizing tomatoes directly', 'Attracting goats', 'Killing soil microbes'], 'Minimizes blind broad-spectrum spraying saving natural wasp parasitoids.'],
    [21, 'hard', 'Coppicing Timber Forestry Advantage', 'Trees like Gmelina arborea, Tectona grandis (teak), and Eucalyptus sprout vigorous fast straight new poles directly from cut stumps without replanting via:', 'Coppicing (shooting from dormant stump adventitious buds)', ['Seed scarification', 'Bud grafting', 'Tillage'], 'Established deep root systems double early pole regrowth rates cheaply!'],
    [22, 'medium', 'Dual-Purpose vs Dairy Crosses', 'Crossing indigenous heat/tick-hardy Bunaji cattle with high-yielding Holstein-Friesian sires (F₁ 50:50 crossbreds) gives smallholder peri-urban dairies:', 'Tripled daily milk yields while preserving vital tropical heat tolerance and local tick resistance', ['Pure cold Arctic immunity only', 'Zero milk yield', 'Loss of rumen'], '100% temperate exotics frequently collapse under Nigerian summer heat + babesiosis!'],
    [23, 'medium', 'Progeny Testing vs Pedigree Selection', 'Evaluating a young dairy bull slowly by measuring milk records of 30+ daughters across multiple herds (____) is more accurate for low-heritability traits than checking only his famous dam (____).', 'Progeny testing; pedigree selection', ['Mass selection; culling', 'Inbreeding; outcrossing', 'Clonal grafting; castration'], 'Essential where bulls themselves never express milk or egg traits!'],
    [24, 'hard', 'Uricotelism Water Saving in Poultry', 'Unlike urea-excreting cattle, chickens excrete nitrogenous waste cleanly as white semi-solid pasty ____ crystals in droppings to:', 'Conserve vital body water and lighten flight weight (no heavy liquid urinary bladder)', ['Dissolve calcium eggshells', 'Cool down eggs', 'Prevent digestion'], 'High poultry-manure nitrogen requires composting before fresh seedling application!'],
    [25, 'hard', 'Oestrus Synchronization Prostaglandin Logic', 'Injecting cycling beef/dairy cows twice 11 days apart with prostaglandin F₂α (PGF₂α) regresses active ____ cleanly so whole herds come into heat together for fixed-time AI.', 'Corpus luteum (dropping progesterone sharply)', ['Pituitary gland', 'Placenta', 'Mammary alveoli'], 'Batch calving aligns pasture flush cleanly with peak lactation demand!'],
    [26, 'hard', 'Calorie : Protein Ratio in Broiler Phases', 'Moving broilers from 23% CP Starter (~2,950 kcal/kg) to 19% CP Finisher (~3,150 kcal/kg) mirrors biology because:', 'Young rapid frame/muscle chicks need dense dietary amino acids, whereas older birds deposit economical juicy carcass weight on higher energy ratios', ['Adult birds stop growing fat', 'Starter feed poisons adult gizzards', 'Protein turns toxic at day 30'], 'Wrong phase feeding bloats feed cost or leaves birds stunted!'],
    [27, 'medium', 'Deep Litter Ventilation Management', 'Strong pungent ammonia (>25 ppm) inside poorly ventilated damp poultry pens blinds/burns chicks’ corneas and predisposes flocks to:', 'Chronic Respiratory Disease (CRD / Mycoplasma) and E. coli airsacculitis', ['Faster egg laying', 'Clean litter drying', 'Higher colostrum'], 'Fix leaky nipple drinkers promptly and turn/top caked damp litter with dry wood shavings!'],
    [28, 'hard', 'Quarantine vs Culling Outbreak Rule', 'When Foot-and-Mouth Disease (FMD) or African Swine Fever (ASF — zero effective vaccine!) hits a nearby district, strict ____ of new purchases for 21–30 days plus disinfecting vehicle tyres stops:', 'Quarantine biosecurity; catastrophic airborne/fomite herd wipeout', ['Routine antibiotic drinking water; zero spread', 'Mixing pigs freely in markets; virus immunity', 'Opening farm tours; rapid cure'], 'Never feed untreated restaurant swill scraps to pigs without boiling 30+ minutes (ASF survival risk!).'],
    [29, 'medium', 'Catfish Spawning Pituitary Induction', 'Because pond-reared Clarias catfish withhold ovulation without flood-river cues, hatcheries inject mature broodstock females with Ovaprim/pituitary extract to:', 'Synchronize final egg maturation cleanly for gentle dry-method stripping and artificial fertilization onto kakaban mats', ['Freeze eggs indefinitely', 'Turn fry into tilapia', 'Eliminate male milt'], 'Clean hatchery seed revolutionized commercial African aquaculture.'],
    [30, 'medium', 'Honey Harvest Ripeness Test', 'Wait to uncap and extract honeycombs ONLY when worker bees have sealed cells over with white beeswax cappings (≥75% capped) because:', 'Uncapped thin nectar exceeds ~20% moisture and will ferment/sour rapidly inside storage jars!', ['Uncapped honey turns solid rock', 'Wax caps kill yeast forever even at 40% water', 'Queen bees lay eggs in capped honey'], 'Refractometer check (<18.6% water) guarantees shelf-stable Grade-A honey.'],
    [31, 'hard', 'Law of Variable Proportions Stage Check', 'Rational farm planning operates strictly inside ____ of the classical production function (between maximum Average Physical Product and maximum Total Physical Product).', 'Stage II', ['Stage I (increasing returns waste unused fixed land)', 'Stage III (negative marginal product)', 'Zero input'], 'Stage I leaves fixed land under-used; Stage III actively loses yield per extra sack!'],
    [32, 'medium', 'Elasticity of Demand for Staple Garri/Rice', 'Because food staples satisfy urgent biological survival with few total substitutes, bumper national grain harvests sometimes slash total farmer cash revenue when:', 'Percentage price drops far exceed percentage demand increases (inelastic food demand |PED| < 1)', ['Consumers triple daily meals instantly', 'Export tariffs drop to zero', 'Food rots before harvest'], 'Strategic national buffer grain reserves stabilize both farmer incomes and lean-season consumer prices!'],
    [33, 'medium', 'Labour Efficiency Supervision', 'Paying fair timely wages paired with clear daily plot task benchmarks ("task-work") boosts productivity over unmonitored hourly gangs by:', 'Rewarding steady brisk completion while preserving quality inspection before afternoon dismissal', ['Cutting breaks to zero', 'Replacing workers daily', 'Dropping tools'], 'Ergonomic sharp tools also halve worker fatigue per hectare!'],
    [34, 'hard', 'Working Capital Cash-Flow Crunch', 'Even a profitable piggery or orchard fails mid-year ("insolvent cash trap") if owners tie up 100% of cash inside land/buildings leaving nothing for:', 'Daily rolling feed bills, urgent vaccines, fuel, and harvest casual labour', ['Decorating farm gates', 'Buying extra tractors blindly', 'Annual audit fees'], 'Maintain liquid operating buffers matched to harvest sales inflows.'],
    [35, 'hard', 'Spot vs Forward Contract Farming', 'Signing pre-season outgrower contracts fixing minimum guaranteed price + certified inputs with reputable agro-processors shields farmers against:', 'Spot harvest-week middleman price gluts while guaranteeing processors steady graded factory throughput', ['Guaranteed sunlight', 'Natural pests', 'Tractor wear'], 'Clear arbitration prevents opportunistic side-selling when spot prices spike briefly!'],
    [36, 'medium', 'Extension Agent Credibility Ethics', 'Why must village extension agents avoid serving simultaneously as coercive tax collectors or loan police?', 'Policing destroys farmer openness and trust required for voluntary honest technical troubleshooting and innovation sharing', ['Farmers hate free advice', 'Agents run out of pens', 'Banks close branches'], 'Separating advisory coaching from debt enforcement sustains long-term impact.'],
    [37, 'medium', 'Chain Survey Perpendicular Check', 'To drop an accurate 90° offset from a fence corner onto the main chain line without optical squares cleanly in the field, farm surveyors use:', 'A simple 3–4–5 triangle tape layout (Pythagorean right angle)', ['Guessing by shadow', 'Hanging plumb weights horizontally', 'Barometers'], 'Simple mental geometry ensures true square farm buildings and rectangular trial blocks!'],
    [38, 'medium', '3-Point Hitch PTO Safety Shield', 'Rotating unguarded tractor Power-Take-Off (PTO) shafts whipping at 540–1,000 rpm inflict fatal entanglements instantly unless fitted with:', 'Intact yellow tubular PTO plastic safety shields while operators avoid loose baggy clothing', ['Oiled leather straps', 'Long open scarves', 'Loose chains'], 'Disengage PTO and drop hydraulic implements flat onto the ground BEFORE leaving tractor cab!'],
    [39, 'hard', 'Solar Drying Advantage Over Roadside Sun-Drying', 'Raised enclosed solar cabinet/tent dryers outperform spreading sliced cassava/pepper flat beside dusty roads by:', 'Reaching higher hygienic trapped airflow temperatures faster (~50–65 °C) while blocking dogs, goats, road dust, rain showers, and aflatoxin mould', ['Turning crops radioactive', 'Freezing moisture inside', 'Burning crops to charcoal'], 'Doubles clean shelf-stable spice/chip export value cheaply!'],
    [40, 'medium', 'Cured Hide / Leather Salting', 'Sprinkling clean coarse salt heavily onto fresh wet abattoir cattle hides within 2 hours of flaying preserves export leather quality by:', 'Osmotically dehydrating bacterial rot rapidly before slip-hair/putrefaction weakens collagen grain', ['Dyeing leather green', 'Softening horns', 'Washing bones'], 'Clean flaying free of deep butcher knife gouges preserves full leather sheet price!'],
    [41, 'medium', 'Biofertilizer Inoculant Handling', 'Coating cowpea/soybean seeds cleanly with Rhizobium peat inoculant right BEFORE sowing in shaded mornings protects living N-fixing bacteria against:', 'Lethal solar UV radiation and hot dry fertilizer salts (never mix dry inoculant straight inside acidic NPK hopper!)', ['Moist topsoil', 'Cool morning shade', 'Root hairs'], 'Nodules sliced open inside healthy plants show pink-red leghaemoglobin—proving active nitrogen fixation!'],
    [43, 'hard', 'Coefficient of Variation (CV) Check', 'An agronomic field report showing exceptionally high Coefficient of Variation (CV > 30%) warns researchers that:', 'Uncontrolled plot heterogeneity, animal damage, or technician measurement mistakes masked true treatment differences', ['The new variety yielded 100% perfectly', 'Statistical precision was extraordinary', 'Zero variance occurred'], 'Well-managed upland maize/cowpea trials typically target clean CV below 12–15%!'],
  ];
  for (const [idx, diff, topic, q, ans, wrongs, exp] of toughAg42) {
    pushAg(idx, diff, topic, q, ans, wrongs, exp);
  }

  return qs;
}

export const AGRIC_400_EXPANSION: SeedMockSpec[] = buildAgric400Expansion();
