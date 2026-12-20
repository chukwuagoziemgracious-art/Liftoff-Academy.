import type { AuthoredLesson } from './types.ts';

export const LITERATURE_GEOGRAPHY_LESSONS: Record<string, AuthoredLesson> = {
  // LITERATURE (4 IBASS Topics)
  'syl-ibass-literature-210': {
    title: 'Prose: Elements, Genres & Narrative Techniques',
    outline: 'Fiction/non-fiction, plot, characterization, point of view, setting',
    body:
      '**Categories of Prose**\n' +
      '• **Fiction:** Novel (long, complex), novella, short story, fable (animals with moral), parable (human moral story), allegory (surface story symbolizing deeper political/moral truth).\n' +
      '• **Non-Fiction:** Autobiography (author writes own life), biography (written by another), memoir, essay, travelogue.\n\n' +
      '**Core Elements of Prose**\n' +
      '• **Plot:** Sequence of causal events — Exposition → Rising Action → **Climax** (peak tension) → Falling Action → **Denouement / Resolution**.\n' +
      '• **Characterization:** **Round** (complex, changes) vs **Flat** (one-dimensional); **Dynamic** vs **Static**; **Protagonist** (hero) vs **Antagonist** (opposer); **Foil** (contrasts protagonist to highlight traits).\n' +
      '• **Narrative Point of View:** **First-person** ("I"), **Third-person Omniscient** (all-knowing God-like narrator), **Third-person Limited** (follows one character’s inner thoughts), **Epistolary** (told via letters/emails).\n' +
      '• **Techniques:** **Flashback** (past jump), **Foreshadowing** (hints at future), **Stream of consciousness** (unfiltered inner thoughts), **Setting** (time + place + social mood).',
    traps: [
      'A **fable** uses talking animals/objects to teach a moral; a **parable** uses realistic human characters.',
    ],
  },
  'syl-ibass-literature-211': {
    title: 'Poetry: Forms, Sound Devices & Imagery',
    outline: 'Lyric/epic/sonnet/ode/elegy, rhyme, metre, tone, mood',
    body:
      '**Major Poetic Forms**\n' +
      '• **Sonnet (14 lines, iambic pentameter):** *Shakespearean* (3 quatrains + rhyming couplet: abab cdcd efef gg); *Petrarchan/Italian* (octave abbaabba + sestet cdecde).\n' +
      '• **Elegy / Dirge:** Mournful poem lamenting death. **Ode:** Elevated lyric praising a person, object, or idea. **Ballad:** Narrative folk song in quatrains with refrain. **Epic:** Long heroic poem (e.g., *Paradise Lost*, *Iliad*). **Pastoral:** Celebrates simple rural/shepherd life. **Satire:** Uses wit/irony to expose folly.\n\n' +
      '**Sound & Structural Devices**\n' +
      '• **Alliteration:** Repeated initial consonant sounds ("**s**ilent **s**ea"). **Assonance:** Repeated vowel sounds inside words. **Onomatopoeia:** Sound-imitating words (*buzz, hiss, bang*). **Enjambment (run-on line):** Sentence continues past line break without punctuation. **Caesura:** Mid-line pause.\n\n' +
      '**Tone vs Mood:** **Tone** = the speaker/poet’s attitude (bitter, ironic, nostalgic, sarcastic). **Mood** = the emotional atmosphere felt by the reader (gloomy, tense, joyful).',
    traps: [
      'Rhyme depends on **sound**, NOT spelling! ("Through" and "though" do NOT rhyme; "weigh" and "day" DO rhyme.)',
    ],
  },
  'syl-ibass-literature-213': {
    title: 'General Literary Terms & Figures of Speech',
    outline: 'Simile/metaphor, irony, metonymy/synecdoche, paradox, oxymoron',
    body:
      '**High-Yield Figures of Speech (Classic JAMB Traps)**\n' +
      '• **Simile** ("like/as") vs **Metaphor** (direct equivalence) vs **Personification** (human qualities to non-human objects) vs **Apostrophe** (addressing absent person or thing directly: "O Death, where is thy sting?").\n' +
      '• **Synecdoche** (a **part** stands for the whole: "all **hands** on deck" = sailors) vs **Metonymy** (a **closely associated item** replaces the thing: "the **Crown**" = monarchy; "the **pen**" = writing).\n' +
      '• **Oxymoron** (two opposite words *side by side*: "bittersweet", "living dead", "open secret") vs **Paradox** (a full statement that seems contradictory yet reveals truth: "The child is father of the man").\n' +
      '• **Hyperbole** (wild exaggeration) vs **Litotes / Understatement** (negative understatement: "not a bad singer" = great!).\n' +
      '• **Euphemism:** Softened phrase for harsh reality ("passed away" for died).\n' +
      '• **Three Ironies:** **Verbal** (saying opposite of meaning), **Situational** (outcome opposite of expectation), **Dramatic** (audience knows a secret the character does NOT!).',
    traps: [
      'Do NOT confuse **oxymoron** (2 opposing adjacent words) with **paradox** (a seeming self-contradictory sentence/truth).',
      'Do NOT confuse **synecdoche** (actual physical part → "wheels" for car) with **metonymy** (associated symbol → "White House" for US government).',
    ],
  },
  'syl-ibass-literature-214': {
    title: 'Practical Literary Appreciation (Unseen Passages)',
    outline: 'Reading unseen prose/poetry, tone, diction, theme, elimination',
    body:
      '**4-Step Method for Unseen Prose & Poetry**\n' +
      '1. **Read Once for Gist (Not Details):** Who is speaking? What just happened? What is the central feeling or tension?\n' +
      '2. **Circle Signal Words for Tone & Diction:** Harsh words (*shattered, bleak, scorn, decay*) signal despair, satire, or bitterness. Gentle words (*dawn, cradle, murmur, gold*) signal hope, nostalgia, or reverence.\n' +
      '3. **Spot Structural Shifts ("But", "Yet", "However"):** The theme or twist in a sonnet or short poem almost always arrives right after a turn (*volta*).\n' +
      '4. **Eliminate Extreme Options:** Wrong UTME choices often sound too exaggerated or contradict the exact mood of the extract. Match the answer strictly to textual evidence inside the excerpt.',
    traps: [
      'In unseen poetry, never confuse the **speaker (persona)** with the **poet** — answer based on what the voice inside the poem says and feels.',
    ],
  },

  // GEOGRAPHY (11 IBASS Topics)
  'syl-ibass-geography-215': {
    title: 'Maps, Types & Scales',
    outline: 'Topographic/thematic maps, RF/statement/linear scales, enlargement',
    body:
      '**Main Types of Maps**\n' +
      '• **Topographic:** Shows natural relief (contours) + human features (roads, towns).\n' +
      '• **Thematic / Distribution:** Focuses on one theme — rainfall, population density, vegetation, minerals.\n' +
      '• **Cadastral:** Property/plot boundaries. **Political:** Countries & capitals.\n\n' +
      '**Three Ways to Express Map Scale**\n' +
      '1. **Statement:** "1 cm represents 1 km."\n' +
      '2. **Representative Fraction (RF):** **1 : 50,000** (both units identical! Note: **1 km = 100,000 cm**, so 1 : 50,000 means 1 cm = 0.5 km, and 2 cm = 1 km).\n' +
      '3. **Linear Scale:** Graphic bar marked in km (stays accurate even if photocopied!).\n\n' +
      '**Enlarging & Reducing Maps:** Large scale (1 : 10,000) shows a **small area in big detail**. Small scale (1 : 1,000,000) shows a **huge area in little detail**. Doubling a map’s linear scale **quadruples (×4)** its area!',
    traps: [
      '1 : 10,000 is **LARGER** than 1 : 100,000 (because the fraction 1/10,000 is bigger than 1/100,000!).',
    ],
  },
  'syl-ibass-geography-217': {
    title: 'Map Reading, Contours, Gradients & Bearings',
    outline: 'Contours, landforms, gradient = VI/HE, compass bearings, drainage',
    body:
      '**Reading Relief from Contour Lines**\n' +
      'Contours connect places of equal height above sea level. **Closely packed** = steep slope; **widely spaced** = gentle slope.\n' +
      '• **Spur:** V-shape pointing toward **lower** ground. **Valley:** V-shape pointing toward **higher** ground.\n' +
      '• **Saddle / Col:** Low dip between two peaks. **Escarpment:** One steep scarp slope + one gentle dip slope.\n' +
      '• **Waterfall / Rapids:** Contours cross a river closely packed.\n\n' +
      '**Gradient Calculation**\n' +
      '**Gradient = Vertical Interval (VI) ÷ Horizontal Equivalent (HE)** (both converted to the **same unit**, e.g., metres!). Express as **1 in X**.\n' +
      'Example: Height rises from 100 m to 300 m (VI = 200 m) over 4 km (HE = 4000 m) → 200/4000 = **1 in 20**.\n\n' +
      '**Drainage & Settlement Patterns**\n' +
      '• **Drainage:** *Dendritic* (tree-like, uniform rock), *Radial* (flows outward from volcanic cone), *Trellis* (alternating hard/soft rock), *Centripetal* (flows inward into a lake/basin).\n' +
      '• **Settlement:** *Linear* (along roads/rivers), *Nucleated* (clustered around junctions/markets), *Dispersed* (scattered farmsteads).',
    traps: [
      'Always convert VI (metres) and HE (km → ×1000 m) to identical units before dividing to find gradient!',
    ],
  },
  'syl-ibass-geography-218': {
    title: 'Statistical Diagrams, Graphs & Climate Charts',
    outline: 'Bar/line graphs, pie charts, climographs, population pyramids',
    body:
      '**Choosing & Reading Geographic Charts**\n' +
      '• **Line Graph:** Continuous change over time (temperature, rainfall trends).\n' +
      '• **Bar / Histogram:** Comparing discrete categories (export earnings, crop yield).\n' +
      '• **Pie Chart:** Shares of a total 100%: **Angle = (Component ÷ Total) × 360°**.\n' +
      '• **Climograph (Temperature + Rainfall):** Line shows temperature; bars show monthly rainfall. Equatorial = high year-round rain + tiny temp range (<3 °C); Tropical Continental (Savanna) = clear wet/dry seasons; Hot Desert = <250 mm rain + huge daily temp range.\n' +
      '• **Choropleth Map:** Shaded regions showing density (e.g., people per km²). **Dot Map:** 1 dot = fixed count.\n' +
      '• **Population Pyramid:** Wide base + narrow top = **young, fast-growing** (Nigeria). Narrow base + wider top = aging/slow growth (Japan, Europe).',
    traps: [
      'On a climograph, if the temperature line dips in **June–July**, the station is in the **Southern Hemisphere** (not Northern!).',
    ],
  },
  'syl-ibass-geography-219': {
    title: 'Elementary Surveying (Chain & Prismatic Compass)',
    outline: 'Chain surveying, offsets, prismatic compass, closing error',
    body:
      '**Chain Surveying (Linear Distance Only)**\n' +
      'Used for small, open, flat areas without major obstacles. Tools: **Gunter’s chain (20 m / 30 m)**, ranging poles (straight alignment), arrows (marking chain lengths), optical square (right-angle offsets), field notebook.\n' +
      '• Divide plot into **triangles** (strongest rigid shape). Measure **offsets** perpendicular from the main survey line to corners/trees.\n\n' +
      '**Prismatic Compass Surveying (Distance + Bearings)**\n' +
      'Measures **whole-circle bearings** clockwise from **Magnetic North (0°–360°)**.\n' +
      '• **Forward vs Back Bearing:** Differ by **exactly 180°**! If forward < 180°, **add 180°**. If forward > 180°, **subtract 180°**.\n' +
      '• **Local Attraction:** Nearby iron/steel poles or cars deflect the compass needle — avoid them!\n' +
      '• **Closing Error:** When plotting a closed traverse fails to return to the start point — fixed via graphic adjustment (Bowditch method).',
    traps: [
      'Back bearing of 065° = 065° + 180° = **245°**. Back bearing of 290° = 290° − 180° = **110°**.',
    ],
  },
  'syl-ibass-geography-220': {
    title: 'Geographic Information System (GIS) & Remote Sensing',
    outline: 'GIS components, raster vs vector, GPS, remote sensing uses',
    body:
      '**What Is GIS?**\n' +
      'A computer system for **capturing, storing, checking, analysing, and displaying spatially referenced data** in stacked map layers (e.g., roads + floodplains + hospitals + population).\n\n' +
      '**Five Core Components of GIS**\n' +
      '1. **Hardware** (computers, GPS receivers, plotters) | 2. **Software** (ArcGIS, QGIS) | 3. **Data** (spatial & attribute) | 4. **People** (analysts/users) | 5. **Methods/Procedures**.\n\n' +
      '**Spatial Data Formats**\n' +
      '• **Vector:** Uses **Points** (wells, schools), **Lines** (rivers, roads), and **Polygons** (states, lakes).\n' +
      '• **Raster:** Grid of **pixels/cells** (satellite photos, elevation models).\n\n' +
      '**Real-World Uses:** Urban planning, flood risk mapping, disease outbreak tracking, precision farming, forest monitoring, telecom mast placement, transport routing.',
    traps: [
      'Vector = points, lines, polygons. Raster = pixel/cell grid (satellite imagery).',
    ],
  },
  'syl-ibass-geography-221': {
    title: 'Volcanism, Earthquakes & Internal Earth Processes',
    outline: 'Plate boundaries, magma/lava, volcanic cones, P/S waves, Richter',
    body:
      '**Volcanism**\n' +
      '**Magma** (molten rock underground) reaching the surface is **lava**.\n' +
      '• **Intrusive landforms** (solidify underground): *Batholith* (huge granite base), *Sill* (horizontal sheet), *Dyke* (vertical cutting across layers), *Laccolith* (dome).\n' +
      '• **Extrusive landforms:** *Shield volcano* (fluid basic lava, gentle slopes), *Composite/Stratovolcano* (alternating ash & viscous acid lava — steep, explosive!), *Caldera* (collapsed crater), *Lava plateau* (Biul/Deccan).\n\n' +
      '**Earthquakes**\n' +
      'Triggered by sudden rock rupture along **faults / plate boundaries** (e.g., Pacific Ring of Fire).\n' +
      '• **Focus (Hypocentre):** Underground point of origin. **Epicentre:** Surface point **directly above focus** (worst shaking!).\n' +
      '• **Seismic Waves:** **P-waves** (fast, longitudinal, pass solids & liquids) arrive first; **S-waves** (transverse, **solids only**); **L-waves** (surface — most destructive!).\n' +
      '• Measured with a **seismograph** on the **Richter scale** (magnitude, logarithmic) or **Mercalli scale** (damage intensity).',
    traps: [
      '**Sill** = horizontal (parallel to strata); **Dyke** = vertical/cross-cutting strata!',
    ],
  },
  'syl-ibass-geography-222': {
    title: 'Denudation, Weathering, Rivers & Landforms',
    outline: 'Weathering, mass wasting, river stages, coastal & desert landforms',
    body:
      '**Denudation** wears down Earth’s surface via **Weathering** (breaking rock in place), **Mass Wasting** (downslope gravity movement: soil creep, landslide, mudflow), **Erosion**, **Transportation**, and **Deposition**.\n\n' +
      '**Weathering Types**\n' +
      '• **Physical/Mechanical:** Exfoliation ("onion peeling" from hot-cold swings in deserts), frost shattering.\n' +
      '• **Chemical (dominant in humid tropics!):** Carbonation (acid rain dissolves limestone → caves/stalactites/stalagmites), oxidation (rusting iron rocks), hydrolysis.\n' +
      '• **Biological:** Tree roots cracking rocks, burrowing animals, lichen acids.\n\n' +
      '**River Landforms by Course**\n' +
      '• **Upper (Erosion):** V-shaped valley, waterfall, plunge pool, gorge, interlocking spurs.\n' +
      '• **Middle:** Meanders, river cliffs, slip-off slopes.\n' +
      '• **Lower (Deposition):** Floodplain, **ox-bow lake**, **levees**, **deltas** (Niger Delta).\n' +
      '**Wind (Arid):** Mushroom rock/zeugen/yardang (erosion); **barchan** (crescent dune) & seif (deposition). **Coast:** Cliff, wave-cut platform, arch, stack (erosion); beach, spit, bar (deposition).',
    traps: [
      'A **stalactite** hangs *tightly* from the cave ceiling; a **stalagmite** grows UP from the floor!',
    ],
  },
  'syl-ibass-geography-223': {
    title: 'Water Bodies: Oceans, Waves, Tides & Currents',
    outline: 'Ocean salinity, continental shelf, tides, warm vs cold currents',
    body:
      '**Ocean Floor Relief:** **Continental shelf** (shallow, sunlit, rich fishing & oil!), continental slope, abyssal plain, deep ocean trenches (Mariana Trench), mid-ocean ridges.\n\n' +
      '**Ocean Salinity (avg ~35 g/L):** Highest in hot, dry, enclosed seas with high evaporation and low river inflow (e.g., **Red Sea, Dead Sea**). Lowest near polar ice melt and large river mouths.\n\n' +
      '**Ocean Currents & Climate Effects**\n' +
      'Driven by prevailing winds, Earth’s rotation (**Coriolis effect**), and temperature/salinity differences:\n' +
      '• **Warm Currents** (e.g., Gulf Stream, Guinea Current): Bring **warmth and rainfall** to nearby coasts.\n' +
      '• **Cold Currents** (e.g., **Benguela Current** off Namibia, Canary Current, Peruvian/Humboldt Current): Cool the coast, **reduce rainfall** (creating coastal deserts like the **Namib & Atacama**!), and boost rich **fishing grounds** via nutrient upwelling.\n\n' +
      '**Tides:** Caused mainly by the **Moon’s gravitational pull** (Sun assists!). **Spring tides** (highest range at **New & Full Moon** when Sun-Earth-Moon align); **Neap tides** (smallest range at quarter moons).',
    traps: [
      'Cold ocean currents cause coastal **deserts** (dry air) AND **rich fisheries** (upwelling plankton).',
    ],
  },
  'syl-ibass-geography-225': {
    title: 'Population Distribution, Density & Dynamics',
    outline: 'Birth/death rates, density factors, migration, overpopulation',
    body:
      '**Key Demographic Terms**\n' +
      '• **Population Density = Total Population ÷ Land Area (km²)**.\n' +
      '• **Natural Increase = Birth Rate − Death Rate** (per 1,000 per year).\n' +
      '• **Net Migration = Immigrants − Emigrants**. Growth = Natural Increase + Net Migration.\n' +
      '• **Dependency Ratio = [(Age 0–14 + 65+) ÷ Working Age 15–64] × 100**.\n\n' +
      '**Why Some Areas Are Densely Populated**\n' +
      'Fertile soils (Nile Delta, Kano plains), flat plains, reliable water, mild climate, jobs/industry (Lagos, Port Harcourt, Tokyo), transport hubs. Sparse areas: Sahara Desert, dense Amazon basin, high mountains, polar ice.\n\n' +
      '**Demographic Transition & Migration:** Push factors (poverty, war, drought, joblessness) vs Pull factors (higher wages, security, good schools/hospitals). Rapid growth strains housing, schools, healthcare, and jobs (**overpopulation**); **underpopulation** lacks workers to exploit abundant resources.',
    traps: [
      'High total population does NOT automatically mean overpopulation — compare population against **available resources and technology** (optimum population).',
    ],
  },
  'syl-ibass-geography-226': {
    title: 'Economic & Human Geography (Nigeria & World)',
    outline: 'Primary/secondary/tertiary, farming, mining, industry, transport',
    body:
      '**Economic Sectors**\n' +
      '• **Primary:** Extracting raw materials (farming, fishing, mining, logging).\n' +
      '• **Secondary:** Manufacturing & processing (textiles, cement, refining, steel).\n' +
      '• **Tertiary:** Services (banking, transport, education, trade, healthcare).\n\n' +
      '**Key Nigerian Mineral & Energy Belts**\n' +
      '• **Crude Oil & Natural Gas:** Niger Delta (Rivers, Bayelsa, Delta, Akwa Ibom).\n' +
      '• **Coal:** Enugu (Udi Hills). **Tin & Columbite:** Jos Plateau.\n' +
      '• **Iron Ore:** Itakpe (Kogi) feeding Ajaokuta. **Limestone:** Ewekoro, Sagamu, Nkalagu, Gboko (cement!).\n' +
      '• **Hydro-Electric Power (HEP):** **Kainji, Jebba, Shiroro** dams.\n\n' +
      '**Transport Modes:** **Road** (most flexible door-to-door); **Rail** (cheap heavy bulk overland); **Water/Sea** (cheapest for bulky international cargo — Apapa, Tin Can, Onne, Port Harcourt ports); **Air** (fastest for high-value/perishable goods & passengers); **Pipeline** (safest continuous transport for oil, gas & water).',
    traps: [
      'Know the classic Nigerian mineral matches: Enugu = Coal | Jos = Tin/Columbite | Itakpe = Iron ore | Ewekoro/Sagamu = Limestone.',
    ],
  },
  'syl-ibass-geography-227': {
    title: 'ECOWAS: Aims, Organs, Achievements & Challenges',
    outline: '1975 Lagos Treaty, Abuja HQ, free movement, achievements, problems',
    body:
      '**Origin & Headquarters**\n' +
      'The **Economic Community of West African States (ECOWAS)** was founded on **28 May 1975** by the **Treaty of Lagos** (spearheaded by Nigeria’s Yakubu Gowon and Togo’s Gnassingbé Eyadéma). Headquarters (Commission): **Abuja, Nigeria**; Community Court: **Abuja**; Bank for Investment & Development: **Lomé, Togo**.\n\n' +
      '**Core Aims**\n' +
      '1. Promote regional trade & establish a **customs union / common market**.\n' +
      '2. Allow **free movement of persons, goods, and capital** (ECOWAS Passport & Brown Card insurance).\n' +
      '3. Harmonize agricultural, industrial, energy (West African Gas Pipeline), and monetary policies.\n' +
      '4. Maintain regional peace and security (**ECOMOG**).\n\n' +
      '**Key Organs:** Authority of Heads of State & Government (highest body), Council of Ministers, ECOWAS Commission, Community Parliament, Community Court of Justice.\n\n' +
      '**Major Challenges:** Language barriers (Anglophone/Francophone/Lusophone), multiple non-convertible currencies, political instability/coups, poor cross-border road/rail links, and members’ over-reliance on similar primary exports.',
    traps: [
      'Signed in **Lagos (1975)**, but the ECOWAS Commission headquarters is in **Abuja** — JAMB loves testing that distinction!',
    ],
  },
};
