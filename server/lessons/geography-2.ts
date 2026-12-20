import type { AuthoredLesson } from './types.ts';

export const GEOGRAPHY_PART_2: Record<string, AuthoredLesson> = {
  'syl-ibass-geography-221': {
    title: 'Volcanism, Earthquakes & Internal Earth Processes',
    outline: 'Earth layers, magma vs lava, volcano types, P/S/L waves, faults',
    body: `**1. Internal Structure of the Earth**
Seismic wave studies reveal four concentric layers:
1. **Crust (Lithosphere):** Thin rigid outer shell (**5–70 km**). Splits into **SIAL** (*Silica + Aluminium* — lighter granitic continental crust!) floating above **SIMA** (*Silica + Magnesium* — denser basaltic oceanic crust!).
2. **Mantle (Mesosphere):** Thick (~2,900 km) semi-molten silicate layer (*asthenosphere* drives convection currents moving tectonic plates!).
3. **Outer Core:** **LIQUID** iron and nickel (~2,200 km thick — generates Earth’s magnetic field!).
4. **Inner Core:** **SOLID** dense iron and nickel under crushing pressure (>5,000 °C!).

*(Boundary between Crust & Mantle = **Mohorovičić [Moho] Discontinuity**; between Mantle & Core = **Gutenberg Discontinuity**!)*

**2. Volcanism — Intrusive vs Extrusive Landforms**
**Volcanism** covers all movement of molten rock (**magma** *underground*; called **lava** once it erupts onto Earth’s *surface*!).
• **Intrusive (Plutonic — cools underground slowly!):**
  – **Batholith:** Massive deep dome of granite!
  – **Laccolith:** Mushroom-shaped dome pushing overlying strata upward!
  – **Sill:** **HORIZONTAL sheet** squeezed parallel *between* bedding planes!
  – **Dyke:** **VERTICAL / angled wall** cutting *across* rock layers!
• **Extrusive (Volcanic — cools fast on surface!):**
  – **Shield Volcano:** Broad gentle slopes from runny **basic/basalt lava** (*Hawaii!*).
  – **Composite / Stratovolcano:** Tall steep cone of alternating **ash + viscous acid lava** — violent eruptions (*Mt. Fuji, Mt. Vesuvius!*).
  – **Cinder Cone, Lava Plateau, Crater & Caldera** (*giant collapsed basin!*).

**3. Earthquakes & Seismic Waves**
Sudden snap along crustal **fault lines** releases seismic waves recorded by a **seismograph** (magnitude measured on the **Richter / Moment Magnitude scale**; damage intensity on **Mercalli scale**!):
• **Focus (Hypocentre):** Exact point **underground** where rock ruptures!
• **Epicentre:** Point on Earth’s **surface directly ABOVE the focus** (suffers strongest shaking!).
• **Three Wave Types:**
  1. **P-waves (Primary):** **Fastest**, longitudinal (push–pull), travel through **solids, liquids & gases**!
  2. **S-waves (Secondary):** Slower, transverse (side-to-side), travel through **SOLIDS ONLY!** *(Blocked by liquid Outer Core — proving Outer Core is liquid!)*
  3. **L-waves (Surface — Love/Rayleigh):** Slowest, travel across Earth’s surface → **MOST destructive!**

**4. Folding & Faulting**
• **Compression (forces pushing together):** Bends strata into **anticlines** (*upfolds/ridges*) and **synclines** (*downfolds/valleys*) → **Fold Mountains** (*Himalayas, Alps, Andes, Atlas!*).
• **Tension (forces pulling apart):** Cracks crust along normal faults → central block sinks = **Rift Valley / Graben** (**East African Rift Valley!**); raised side blocks = **Block Mountains / Horst** (*Ruwenzori!*).

**Worked Example 1 — Sill vs Dyke**
*Problem:* Molten magma cuts vertically across horizontal sandstone beds, while a second sheet spreads flat between two shale layers. Name both intrusions.
*Solution:*
1. Vertical crosscutting sheet = **Dyke**.
2. Horizontal parallel sheet = **Sill**.

**Worked Example 2 — Proving the Outer Core Is Liquid**
*Problem:* Why do geophysicists conclude Earth’s Outer Core is liquid rather than solid?
*Solution:*
1. **S-waves (transverse)** cannot pass through liquids — seismic shadow zones reveal **S-waves stop dead at the Outer Core boundary**, whereas **P-waves** refract through!`,
    traps: [
      '**Sill = HORIZONTAL** intrusion; **Dyke = VERTICAL** intrusion cutting across layers!',
      '**S-waves** travel through **solids ONLY** — proving the **Outer Core is liquid**!',
      '**Focus** is deep **underground**; **Epicentre** sits **directly above on the surface**!',
    ],
  },

  'syl-ibass-geography-222': {
    title: 'Denudation, Weathering, Rivers & Landforms',
    outline: 'Weathering types, mass wasting, river stages, desert/karst',
    body: `**1. Denudation, Weathering & Mass Wasting**
**Denudation** is the wearing down of Earth’s crust via **weathering, mass wasting, erosion, and transportation**.
• **Key Distinction:** **Weathering** breaks down rock ***in situ* (in place — NO transport!)**; **Erosion** wears away **AND carries material away**!
• **Three Types of Weathering:**
  1. **Physical / Mechanical:** *Freeze–thaw (frost shattering)* in cold peaks; **exfoliation ("onion-skin peeling")** from intense hot-day/cold-night expansion–contraction in deserts; *salt crystallisation*.
  2. **Chemical (Needs water & heat!):** **Carbonation** (rainwater + CO₂ = weak carbonic acid dissolving **limestone → Karst topography**: *grykes/clints, sinkholes, caves, **stalactites** [hang **TIGHT** from Ceiling!], **stalagmites** [grow **MIGHTILY** from Ground!], pillars!*); **Oxidation** (iron rusting!); **Hydrolysis** (feldspar → clay!); **Solution**.
  3. **Biological:** Plant roots wedging cracks apart, burrowing worms/rodents, human quarrying.
• **Mass Wasting (Gravity movement):** *Soil creep* (slowest), *landslides, mudflows, rockfalls* (rapid!).

**2. Three River Course Stages & Landforms**
| Stage | Slope & Process | Signature Landforms |
|---|---|---|
| **Upper (Youthful)** | Steep; **vertical erosion**! | **V-shaped valley, gorge, interlocking spurs, waterfall & plunge pool, rapids** |
| **Middle (Mature)** | Moderate; **lateral erosion + transport**! | **Meanders, river cliffs (outer bank!), slip-off slopes (inner bank!), widening floodplain** |
| **Lower (Old)** | Flat; **heavy deposition**! | **Ox-bow lakes, levees, braided streams, floodplains, DELTAS**! |

• **Two Classic Delta Types:** **Arcuate Delta** (fan-shaped, rounded edge — **Niger Delta, Nile Delta!**) vs **Bird’s-Foot Delta** (finger-like distributaries — *Mississippi!*).

**3. Wind / Desert & Glacial Landforms**
• **Desert (Aeolian) Erosion:** **Rock pedestal** (mushroom shape from low sand abrasion!), **Zeugen** (flat ridge on soft rock), **Yardang** (streamlined vertical ridges!), **Inselberg** (isolated granite dome — *Zuma Rock, Olumo Rock!*).
• **Desert Deposition:** **Barchan** (crescent dune with horns pointing *downwind*!), **Seif dune** (long sword-like ridge parallel to wind!), **Loess** (fine wind-blown fertile yellow dust!).

**Worked Example 1 — Explaining Waterfall Retreat**
*Problem:* How does a **waterfall** cut backward upstream to form a **gorge**?
*Solution:*
1. Falling water erodes softer underlying rock beneath a **hard cap-rock**, carving a **plunge pool** and overhang; the overhang collapses repeatedly so the waterfall retreats upstream, leaving a steep-sided **gorge**!

**Worked Example 2 — Weathering in Hot Wet Tropics vs Deserts**
*Problem:* Contrast the dominant weathering type in the **Amazon/Niger Delta rainforest** versus the **Sahara Desert**.
*Solution:*
1. **Rainforest (hot + wet):** **Chemical weathering** dominates (heat + abundant rainwater speed carbonation/hydrolysis!).
2. **Sahara Desert (hot + dry):** **Mechanical weathering (exfoliation)** dominates due to huge day–night temperature swings and lack of water!`,
    traps: [
      '**Weathering** occurs **in place (no transport)**; **Erosion** wears down **AND transports**!',
      '**Stalactite** hangs tight from the **Ceiling** (*C*); **Stalagmite** rises from the **Ground** (*G*)!',
      '**Niger Delta** and **Nile Delta** are **Arcuate deltas**; **Mississippi** is a **Bird’s-foot delta**!',
    ],
  },

  'syl-ibass-geography-223': {
    title: 'Water Bodies: Oceans, Waves, Tides & Currents',
    outline: 'Salinity, ocean currents (cold vs warm), tides, coastal landforms',
    body: `**1. Ocean Salinity & Floor Relief**
Oceans cover ~71% of Earth with an average **salinity of 35‰ (35 grams of salt per 1,000 g water)** — *highest* in hot dry subtropics (**Red Sea / Dead Sea** where evaporation > rain) and *lowest* near big river mouths (**Niger/Amazon**) or melting polar ice!
Ocean floor zones from shore outward: **Continental Shelf** (*shallow <200 m — richest fishing & oil drilling!*) → **Continental Slope** → **Abyssal Plain** (flat deep floor!) → **Mid-Oceanic Ridge** vs **Ocean Trench** (*Mariana Trench = deepest!*).

**2. Ocean Currents — Warm vs Cold (Climate Effect!)**
Driven by **planetary winds, Earth’s rotation (Coriolis deflection: RIGHT in North, LEFT in South!), salinity, and temperature**:
• **WARM Currents** (flow *away from Equator → poles*): **Warm coastal air & BRING HEAVY RAIN!**
  – *Examples:* **Guinea Current** (*West Africa — feeds monsoon rain!*), **Gulf Stream** (*keeps Western Europe ice-free!*), **Mozambique / Agulhas**, **Kuroshio**, **Brazilian Current**.
• **COLD Currents** (flow *from poles → Equator*): **Cool coastal air, cause thick FOG, & CREATE ARID COASTAL DESERTS!**
  – *Examples:* **Canary Current** (*Sahara Desert!*), **Benguela Current** (*Namib Desert!*), **Humboldt / Peru Current** (*Atacama Desert!*), **California Current**, **Labrador Current**.

**3. Tides (Gravitational Pull of Moon & Sun)**
Rhythmic rise and fall of sea level twice daily — dominated by the **Moon’s gravity** (closer than the Sun!).
• **Spring Tides (HIGHEST high, LOWEST low — huge range!):** Occur twice monthly when **Sun, Moon & Earth align in a straight line** at **NEW MOON & FULL MOON** (*combined pull!*).
• **Neap Tides (Smallest tidal range!):** Occur at **First & Third Quarter Moons** when **Sun and Moon sit at 90° right angles**, partially cancelling each other!

**4. Coastal Wave Landforms**
• **Wave Erosion** (driven by hydraulic action, abrasion, attrition, solution!): **Cliff → Wave-cut platform**, **Headland sequence:** *Crack → Cave → **Arch → Stack → Stump**!*
• **Wave Deposition** (longshore drift!): **Beach, Spit** (*narrow sand tongue jutting into sea!*), **Bar** (*blocks a bay → forms a **lagoon**!*), **Tombolo** (*sand ridge linking mainland to an island!*).

**Worked Example 1 — Explaining Why Namib & Sahara Stay Dry**
*Problem:* Why do coastal deserts sit right beside the Atlantic Ocean in Namibia and Mauritania despite bordering huge water bodies?
*Solution:*
1. Cold offshore ocean currents (**Benguela** off Namibia; **Canary** off Sahara) chill onshore air, preventing evaporation and rainfall — producing **fog instead of rain**!

**Worked Example 2 — Timing Spring vs Neap Tides**
*Problem:* Do **Spring Tides** happen only during the spring season? Explain.
*Solution:*
1. **No!** "Spring" means *"to leap/jump up"* — they occur **every ~14 days year-round** during **New Moon and Full Moon** alignments!`,
    traps: [
      '**Cold currents** (Benguela, Canary, Humboldt) create **coastal deserts**; **Warm currents** (Guinea, Gulf Stream) bring **moisture & rain**!',
      '**Spring tides** happen at **New & Full Moon** (NOT in the spring season!); **Neap tides** occur at **right-angle Quarter Moons**!',
      'Erosional headland sequence: **Cave → Arch → Stack → Stump**!',
    ],
  },

  'syl-ibass-geography-225': {
    title: 'Population Distribution, Density & Dynamics',
    outline: 'Density, birth/death rates, demographic transition, migration',
    body: `**1. Population Density vs Population Distribution**
• **Population Distribution:** How people are **spatially spread** across a region (*unevenly clustered vs scattered!* — visualised by a **dot map**!).
• **Population Density:** Average number of people living per unit land area (**visualised by a choropleth map!**):
  **Population Density = Total Population ÷ Total Land Area (km²)**

**2. Dense vs Sparse Regions in Nigeria & The World**
• **High-Density Zones in Nigeria:** **Lagos** (*ports, industry, commerce!*), **Kano** (*ancient trade + fertile savanna!*), **Onitsha / Anambra / Imo / Abia** (*Igbo heartland trade & farming!*), **Ibadan** & **Port Harcourt** (*oil & port!*).
• **Low-Density (Sparse) Zones in Nigeria:** **Lake Chad / Sahel desert margin** (*water scarcity!*), **deep Niger Delta mangrove swamps** (*flooding/mud!*), **steep Jos/Adamawa/Obudu highlands** (*poor soils/access!*), and heavily forested reserves.
• **Global Dense Hubs:** East Asia (*China/Japan*), South Asia (*India/Bangladesh*), Western Europe, NE USA. **Sparse:** Sahara, Antarctica, Amazon, Siberia!

**3. Population Growth Metrics & Theories**
• **Natural Increase = Crude Birth Rate (CBR) − Crude Death Rate (CDR)** *(per 1,000 people!)*.
• **Actual Growth Rate = Natural Increase + Net Migration (Immigration − Emigration)**!
• **Optimum Population** (*max output per head!*), **Overpopulation** (*too many people vs resources → poverty, slums, unemployment!*), **Underpopulation** (*too few workers to exploit resources!*).
• **Demographic Transition Model (DTM — 4 Stages):**
  – *Stage 1 (Pre-industrial):* High birth rate + high death rate → slow fluctuating growth.
  – *Stage 2 (Early developing):* **High birth rate + sharply falling death rate** (better vaccines/sanitation!) → **population explosion!**
  – *Stage 3 (Late developing):* Falling birth rate (education, urbanisation) + low death rate → slower growth.
  – *Stage 4 (Developed):* Low birth rate + low death rate → stable or aging population!

**4. Migration — Types & Push–Pull Factors**
Migration is permanent or long-term movement across regions or borders (*Rural–Urban, Urban–Rural, International, Seasonal/Nomadic!*).
• **Push Factors** (*drive people **OUT**!*): unemployment, drought/famine, floods, insecurity/war, poor schools/hospitals, low wages, rural boredom!
• **Pull Factors** (*attract people **IN**!*): well-paid jobs, modern universities/hospitals, electricity/internet, safety, bright city lights!
• **Brain Drain:** Mass emigration of skilled doctors, nurses, engineers, and IT talent to richer nations — leaving home nations short of vital experts (*partially offset by **diaspora remittances**!*).

**Worked Example 1 — Population Density Calculation**
*Problem:* State X holds **9,000,000 people** across **30,000 km²**. Compute its population density.
*Solution:*
1. Density = 9,000,000 ÷ 30,000 = **300 persons per km²**.

**Worked Example 2 — Rural–Urban Drift Solution**
*Problem:* Give two practical policies Nigeria can use to reduce heavy rural–urban migration into Lagos.
*Solution:*
1. Build **rural infrastructure** (good roads, electricity, clean water, clinics, agro-processing factories) and **modernise farming credit/storage** so rural youth earn competitive incomes at home!`,
    traps: [
      '**Density** = **people ÷ area (persons/km²)**; **Distribution** = **actual spread pattern** on a map!',
      '**Brain drain** loses **skilled professionals** abroad — *Push* factors repel from origin, *Pull* factors attract to destination!',
    ],
  },

  'syl-ibass-geography-226': {
    title: 'Economic & Human Geography (Nigeria & World)',
    outline: 'Primary/secondary/tertiary, Nigeria minerals, transport, industries',
    body: `**1. Four Economic Activity Sectors**
• **Primary:** Extracting raw resources from nature (farming, fishing, forestry, oil/tin mining!).
• **Secondary:** Processing raw materials into manufactured/constructed goods (textiles, cement, refining, car assembly!).
• **Tertiary:** Distributing goods & providing services (banking, trade, transport, teaching, tourism!).
• **Quaternary:** Knowledge, R&D, software, satellite data, and high-level financial consulting!

**2. Key Nigerian Minerals & Classic Exam Locations**
| Mineral | Major Nigerian Location(s) | Key Industrial Use |
|---|---|---|
| **Crude Oil & Natural Gas** | **Niger Delta** (*Rivers, Bayelsa, Delta, Akwa Ibom, Edo, Ondo*) | Petrol, diesel, LNG, plastics, fertilisers |
| **Coal** | **Enugu** (*Onyeama, Okaba — Kogi*) | Power generation, heating |
| **Tin & Columbite** | **Jos Plateau** (*Plateau State*) | Tin plating, steel alloys/jet engines |
| **Iron Ore** | **Itakpe** (*Kogi State*) | Steel smelting (*Ajaokuta / Aladja*) |
| **Limestone** | **Ewekoro, Obajana, Sokoto, Ashaka, Nkalagu** | **Cement manufacturing** |
| **Bitumen** | **Ondo State** | Asphalt / road tarring |
| **Gold** | **Zamfara, Osun, Niger** | Jewellery, reserves |

**3. Major Cash Crops & Vegetational Belts of Nigeria**
• **Cocoa:** South-West (*Ondo, Osun, Ogun, Ekiti, Oyo* — rainforest belt!).
• **Oil Palm & Rubber:** South-South & South-East (*Edo, Delta, Akwa Ibom, Imo, Abia*!).
• **Groundnuts & Cotton:** Northern Sudan Savanna (*Kano, Katsina, Sokoto, Jigawa, Kaduna*!).
• **Yam, Cassava & Rice:** Middle Belt food basket (*Benue, Nasarawa, Taraba, Kebbi, Niger*!).

**4. Transport Infrastructure, Industrial Belts & Seaports**
• **Road** (Trans-African highways, Lagos–Ibadan, Abuja–Kaduna — **most flexible door-to-door**, highest accident/maintenance cost!).
• **Rail** (Lagos–Ibadan standard gauge, Abuja–Kaduna — **cheapest for heavy bulk goods** over long distances!).
• **Air** (Murtala Muhammed Lagos, Nnamdi Azikiwe Abuja, Kano, Port Harcourt — **fastest for perishable/high-value cargo**!).
• **Seaports:** **Apapa & Tin Can Island (Lagos)**, **Lekki Deep Sea Port**, **Port Harcourt & Onne (Rivers)**, **Warri (Delta)**, **Calabar (Cross River)**!
• **Major Industrial Zones:** **Lagos–Ogun–Ibadan** (*largest consumer/manufacturing belt!*), **Kano–Kaduna** (*textiles, leather, agro-processing!*), **Port Harcourt–Warri** (*refining, petrochemicals, LNG!*), **Onitsha–Nnewi–Aba** (*plastics, auto parts, footwear!*).
• **Hydroelectric Dams:** **Kainji & Jebba** (*River Niger — Niger/Kwara!*), **Shiroro & Zungeru** (*River Kaduna!*).

**Worked Example 1 — Nigerian Mineral Match**
*Problem:* Match the deposit to its Nigerian state: (a) Iron ore (Itakpe), (b) Tin & Columbite, (c) Coal.
*Solution:*
1. **(a) Itakpe iron ore:** **Kogi State**.
2. **(b) Tin & Columbite:** **Plateau State (Jos)**.
3. **(c) Coal:** **Enugu State**.

**Worked Example 2 — Why Kainji Dam Was Built There**
*Problem:* State two geographical reasons favouring hydroelectric power generation at **Kainji** on the River Niger.
*Solution:*
1. Narrow hard-rock **gorge** allowing a strong dam wall with steep water head + steady **large year-round volume** of the River Niger!`,
    traps: [
      '**Itakpe (Kogi)** = **iron ore**; **Ajaokuta** = **steel mill**; **Enugu** = **coal**; **Jos** = **tin & columbite**; **Ewekoro/Obajana/Ashaka** = **limestone (cement)**!',
      '**Kainji & Jebba** dams sit on **River Niger**; **Shiroro & Zungeru** sit on **River Kaduna**!',
    ],
  },

  'syl-ibass-geography-227': {
    title: 'ECOWAS: Aims, Organs, Achievements & Challenges',
    outline: '1975 Lagos Treaty, 15 members, organs, achievements, limits',
    body: `**1. Origin, Treaty & Membership**
**ECOWAS (Economic Community of West African States)** was established on **28 May 1975** by the **Treaty of Lagos** (revised 1993 in Cotonou), spearheaded by **General Yakubu Gowon (Nigeria)** and **President Gnassingbé Eyadéma (Togo)**. Its administrative **Commission headquarters sits in Abuja, Nigeria**. Historically comprising **15 West African member states** spanning three colonial languages (*Anglophone:* Nigeria, Ghana, Sierra Leone, Liberia, Gambia; *Francophone:* Senegal, Côte d’Ivoire, Togo, Benin, Guinea, Mali, Burkina Faso, Niger; *Lusophone:* Cabo Verde, Guinea-Bissau — *note: Mali, Burkina Faso, and Niger recently announced AES withdrawal tensions!*).

**2. Core Aims and Objectives**
1. Create a **West African Common Market / Customs Union** eliminating tariffs and quotas on regional goods.
2. Ensure **free movement of persons, goods, services, and capital** (*right of residence & establishment*).
3. Harmonise **agriculture, industry, transport, telecoms, and energy** across member nations.
4. Promote **regional peace, democracy, and security**.
5. Establish a **single West African currency (the proposed *Eco*)**!

**3. Principal Organs of ECOWAS**
• **Authority of Heads of State and Government:** Supreme decision-making organ!
• **Council of Ministers:** Prepares policy & monitors programmes.
• **ECOWAS Commission (Abuja):** Day-to-day administrative secretariat led by the Commission President.
• **ECOWAS Community Parliament (Abuja):** Advisory/legislative assembly representing citizens.
• **Community Court of Justice (Abuja):** Settles treaty disputes & human-rights complaints.
• **EBID (ECOWAS Bank for Investment & Development — Lomé, Togo):** Development financing arm!

**4. Major Achievements**
• **Visa-Free Mobility & ECOWAS Passport:** Citizens travel visa-free up to 90 days across member states!
• **ECOMOG Peacekeeping Force:** Helped halt brutal civil wars in **Liberia, Sierra Leone, and Guinea-Bissau**!
• **Regional Infrastructure:** **Trans-West African Coastal Highway** (*Lagos–Dakar*), **West African Gas Pipeline** (*Nigeria → Benin → Togo → Ghana!*), and **West African Power Pool (WAPP)**!
• **ECOWAS Trade Liberalisation Scheme (ETLS)** promoting duty-free local goods.

**5. Persistent Challenges & Problems**
1. **Political Instability & Coups:** Military takeovers in Mali, Burkina Faso, Niger, and Guinea disrupted unity!
2. **Similar Primary Exports:** Most members sell *cocoa, coffee, cotton, gold, or oil* — leaving **tiny intra-ECOWAS trade (<15%!)**.
3. **Language & Colonial Currency Barriers:** Anglophone vs Francophone (*CFA franc linked to Euro!*) divides hinder full monetary union (*Eco* delays!).
4. **Unpaid Financial Dues, Porous Borders & Smuggling**, weak cross-border railways, and **non-tariff checkpoints/extortion** slowing lorries!

**Worked Example 1 — ECOWAS Key Cities**
*Problem:* Distinguish the roles of **Lagos**, **Abuja**, and **Lomé** in ECOWAS history/structure.
*Solution:*
1. **Lagos:** City where the **founding Treaty was signed (1975)**.
2. **Abuja:** Current **Headquarters** of the **ECOWAS Commission, Parliament, and Court**.
3. **Lomé (Togo):** Headquarters of the **ECOWAS Bank (EBID)**!

**Worked Example 2 — Why Intra-ECOWAS Trade Stays Low**
*Problem:* State two economic reasons Nigeria trades far more with Europe/China than with neighbouring ECOWAS countries.
*Solution:*
1. **Competitive (similar) raw-material production** — neighbours produce similar crops rather than machines Nigeria needs!
2. **Multiple currencies, weak cross-border rail/roads, and border bottlenecks/customs delays!**`,
    traps: [
      'ECOWAS Treaty was signed in **Lagos (1975)**, but the **Commission/HQ sits in ABUJA** and the **Bank (EBID) sits in LOMÉ, Togo**!',
      '**ECOMOG** was the peacekeeping military arm deployed in **Liberia and Sierra Leone**.',
      '**Similar raw-material exports** (cocoa/oil/cotton) remain the top structural reason intra-ECOWAS trade stays low.',
    ],
  },
};
