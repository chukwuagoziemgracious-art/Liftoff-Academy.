import type { AuthoredLesson } from './types.ts';

export const GEOGRAPHY_PART_1: Record<string, AuthoredLesson> = {
  'syl-ibass-geography-215': {
    title: 'Maps, Types & Scales',
    outline: 'Map types, 3 scale expressions, scale conversion, distance/area',
    body: `**1. Meaning and Types of Maps**
A **map** is a flat, drawn representation of all or part of Earth’s curved surface, drawn **to scale** and viewed from directly above. Essential marginal features every good map must carry include a **Title, Scale, North Arrow (Direction), Legend/Key, Date, and Grid Coordinates**.

Major classes of maps:
• **Topographical Maps:** Detailed general-purpose maps showing **relief (contours/spot heights)**, rivers, vegetation, roads, railways, and settlements (vital for JAMB map-reading!).
• **Cadastral Maps:** Very large-scale legal maps plotting **exact land boundaries, plots, and buildings** for taxation and ownership.
• **Thematic (Distribution) Maps:** Focus on **one single theme** — rainfall, population density, soil types, vegetation zones, or mineral deposits!
• **Atlas / Political / Physical Maps:** Small-scale maps displaying countries, capitals, continents, mountain belts, and ocean basins.

**2. Three Ways of Expressing Map Scale**
A **map scale** gives the exact mathematical ratio between a **distance measured on the map** and the **corresponding actual distance on the ground**:
1. **Statement (Verbal) Scale:** Written in plain words — e.g., ***"1 cm represents 2 km"*** or *"2 cm to 1 km"*.
2. **Representative Fraction (RF / Ratio Scale):** Written as a fraction or ratio where **BOTH numbers carry the EXACT SAME UNIT** (normally cm!) — e.g., **1 : 50,000** (or 1/50,000).
   – *Key conversion constant:* **1 km = 100,000 cm**! *(1 m = 100 cm)*!
   – So **1 : 50,000** means 1 cm = 50,000 cm = 500 m = **0.5 km**!
3. **Linear (Graphic / Bar) Scale:** A divided horizontal straight line marked directly in km/metres.
   – **Crucial advantage:** Remains **100% accurate even if the map is enlarged or shrunk on a photocopier**, because the bar stretches/shrinks together with the map! *(Statement and RF scales become WRONG when resized!)*

**3. Large-Scale vs Small-Scale Maps**
Never let the denominator fool you — remember a fraction!
• **Large-Scale Map (e.g., 1 : 5,000 or 1 : 10,000):** *Small denominator!* Covers a **small ground area** (school compound, town) with **tremendous detail**!
• **Small-Scale Map (e.g., 1 : 1,000,000 or 1 : 5,000,000):** *Huge denominator!* Covers a **vast area** (Nigeria, Africa, World) with **very little detail**!

**4. Distance, Area, Enlargement & Reduction Calculations**
• **Straight-Line Distance:** Measure with a ruler/edge of paper → convert using scale!
• **Curved Distance (river/winding road):** Measure segment by segment using a **non-stretching thread/string** or **opisometer**, then lay against the linear scale!
• **Ground Area (THE #1 TRAP!):** **Always convert EACH side to km FIRST** — or multiply Map Area by **(Scale km per cm)²**! (*Never multiply area by the linear scale just once!*)
• **Map Enlargement / Reduction:**
  – Enlarging a **1 : 100,000** map **2 times** produces **1 : 50,000** (*divide denominator by 2 → larger scale!*).
  – Reducing a **1 : 50,000** map to **half** produces **1 : 100,000** (*multiply denominator by 2 → smaller scale!*).

**Worked Example 1 — Area Calculation on a 1 : 50,000 Map**
*Problem:* On a topographical map of scale **1 : 50,000**, a rectangular cocoa farm measures **6 cm long by 4 cm wide**. Calculate its actual ground area in **km²**.
*Solution:*
1. Convert scale: 1 cm = 50,000 ÷ 100,000 = **0.5 km**.
2. Ground length = 6 × 0.5 = **3.0 km**; Ground width = 4 × 0.5 = **2.0 km**.
3. **Actual Ground Area** = 3.0 km × 2.0 km = **6.0 km²**! *(Check via formula: 24 cm² × 0.5² = 24 × 0.25 = 6.0 km²!)*

**Worked Example 2 — Converting Statement Scale to RF & Enlargement**
*Problem:* Convert *"2 cm represents 5 km"* into an RF, then state the new RF if the map is **enlarged 2 times**.
*Solution:*
1. 5 km = 5 × 100,000 = 500,000 cm → 2 : 500,000 → **RF = 1 : 250,000**.
2. Enlarged 2× → divide denominator by 2 → **1 : 125,000**!`,
    traps: [
      'A **smaller denominator (1 : 5,000)** means a **LARGER scale** with **MORE detail** — treat RF like a fraction!',
      'To calculate **AREA**, **square** the linear scale factor (**1 cm = 0.5 km → 1 cm² = 0.25 km²**)!',
      'Only a **Linear (Graphic) Scale** stays accurate after **photocopying/enlarging/reducing** a map!',
    ],
  },

  'syl-ibass-geography-217': {
    title: 'Map Reading, Contours, Gradients & Bearings',
    outline: 'Landforms from contours, VI/HE gradient, compass bearing, drainage',
    body: `**1. Methods of Showing Relief & Reading Contours**
Relief (height and shape of the land) is shown using *spot heights, trigonometrical stations (△), benchmarks, hachures, hill-shading, layer tinting*, and most precisely by **contour lines** — lines joining **points of equal elevation above mean sea level**! The vertical gap between adjacent contours is the fixed **Contour Interval (CI)** (e.g., 20 m or 50 m).

**Classic Landforms Recognised from Contours:**
• **Steep Slope:** Contours packed **very closely** together! **Gentle Slope:** Contours **widely spaced**!
• **Uniform Slope:** Evenly spaced. **Concave Slope:** Widely spaced at bottom, close at top. **Convex Slope:** Close at bottom, widely spaced at top!
• **Conical Hill / Knoll:** Concentric oval/circular rings increasing inward! **Plateau:** Wide flat summit area surrounded by steep closely packed edge rings!
• **Spur:** A tongue of high ground projecting *into* a lowland — V/U-shaped contours **bend/point DOWNHILL toward lower elevation**!
• **Valley:** Depression carved by a stream — V-shaped contours **point UPHILL toward HIGHER elevation!**
• **Escarpment (Scarp):** Asymmetric ridge with one **very steep scarp slope** and one **gentle dip slope**!
• **Col / Saddle:** Lower gap connecting two neighbouring peaks (*ideal route for roads/rail!*). **Pass:** Deep gap across a mountain range!

**2. Calculating Gradient (Slope Steepness)**
**Gradient = Vertical Interval (VI) ÷ Horizontal Equivalent (HE)**
• **VI** = difference in height between the two points (in **metres!**).
• **HE** = actual ground distance measured on the map (converted to **metres!**).
• **Always simplify to a ratio 1 : n!** (Smaller *n* like **1 : 4** = **steep cliff**; huge *n* like **1 : 50** = **gentle hill**!)

**3. Compass Bearings, True North & Intervisibility**
• **Bearing** is measured **strictly CLOCKWISE from NORTH (0°–360°)**! Always write 3 digits: **North = 000°**, **East = 090°**, **South = 180°**, **West = 270°**, **NE = 045°**, **SW = 225°**.
• **Forward vs Back Bearing:** If forward bearing **< 180°**, **ADD 180°**; if **≥ 180°**, **SUBTRACT 180°**!
• **Grid North vs True North vs Magnetic North:** The tiny angle between True North and Magnetic North is **Magnetic Declination / Variation**!
• **Intervisibility:** Two points **A** and **B** are **intervisible** if an observer standing at A can see B without any higher ridge or **convex bulge** blocking the straight line of sight (*always check height via cross-section!*).

**4. Drainage Patterns (Rivers)**
• **Dendritic:** Tree-branch pattern (uniform soft rock). **Trellis:** Rectangular/right-angle tributaries (alternating hard/soft ridges!). **Radial:** Streams radiate outward from a central dome/volcano! **Centripetal:** Streams flow inward into a lake/basin!

**Worked Example 1 — Gradient Calculation**
*Problem:* On a **1 : 50,000** map, Town A sits at **420 m** height and Town B sits at **220 m**, measured **8 cm** apart on the map. Find the gradient.
*Solution:*
1. **VI** = 420 − 220 = **200 m**.
2. **HE:** 1 cm = 0.5 km = 500 m → 8 cm = 8 × 500 = **4,000 m**.
3. **Gradient** = 200 ÷ 4,000 = **1 / 20 → 1 : 20** (*fairly gentle slope!*).

**Worked Example 2 — Back Bearing**
*Problem:* The forward bearing of Peak Y from Church X is **065°**. What is the back bearing of Church X from Peak Y?
*Solution:*
1. Since 065° < 180°, **add 180°** → 065° + 180° = **245°**!`,
    traps: [
      'Always convert **BOTH VI and HE into METRES** before dividing for gradient!',
      '**Valley contours** bend **UPHILL** (higher numbers); **Spur contours** bend **DOWNHILL** (lower numbers)!',
      'A **1 : 5 gradient** is **much steeper** than a **1 : 50 gradient**!',
    ],
  },

  'syl-ibass-geography-218': {
    title: 'Statistical Diagrams, Graphs & Climate Charts',
    outline: 'Bar/line/pie charts, dot & choropleth maps, climographs',
    body: `**1. Choosing the Best Statistical Diagram**
Geographers turn raw census, trade, crop, and weather records into clear visual diagrams:
• **Line Graph:** Best for **continuous data changing over time** (annual population, temperature curve, inflation!).
• **Simple / Multiple / Component Bar Chart:** Uses separated rectangular bars to compare **discrete items** (e.g., cocoa vs oil vs sesame exports across states!).
• **Histogram:** Touching vertical bars representing **grouped continuous frequency distributions**.
• **Pie Chart (Divided Circle):** Shows proportional shares of a **100% total**:
  **Sector Angle = (Item Value ÷ Total Value) × 360°**
  *(Check that all calculated angles sum cleanly to **360°**!)*

**2. Statistical Thematic Maps**
• **Dot Map:** Places uniform dots to depict **spatial population / livestock DISTRIBUTION** (e.g., 1 dot = 10,000 people!).
• **Choropleth (Shading) Map:** Shades administrative regions from light → dark to show **DENSITY or percentage rates** (darker shade = higher density/rainfall!).
• **Flow-Line Map:** Arrows whose **width is proportional to traffic/trade/migration volume** along roads, rivers, or air routes!
• **Proportional Circles / Squares:** Symbol area scales with total output of towns/ports!
• **Isopleth Maps:** Smooth lines joining equal values — **isotherms** (temp), **isobars** (pressure), **isohyets** (rainfall), **contours** (height)!

**3. Interpreting Climographs (Climate Graphs)**
A **climograph** combines **monthly rainfall BARS** with a **monthly mean temperature LINE** on shared Jan–Dec axes:
• **Equatorial Climate:** Hot all year (~27 °C, tiny annual range <3 °C), **heavy rain EVERY month with two peaks (double maxima!)** (>2,000 mm!).
• **Tropical Continental (Savanna / Wet–Dry):** Hot, **single clear rainy summer season** + **long dry winter season** (harmattan!).
• **Hot Desert:** Extreme daily temp range, **tiny rainfall (<250 mm/year)**!
• **Mediterranean Climate (Exam Favourite!):** **HOT, DRY summers** + **MILD, WET winters**! (Inverted rainfall bars dipping sharply when the temperature curve peaks!)
• **Polar / Tundra:** Sub-zero most of the year, brief cool summer!

**4. Checking Northern vs Southern Hemisphere**
• Temperature **peaks in June–August** → **Northern Hemisphere**!
• Temperature **peaks in December–February** → **Southern Hemisphere**!

**Worked Example 1 — Pie Chart Angle Construction**
*Problem:* Nigeria’s exports in a year total **₦400 billion**: Crude oil ₦300B, Cocoa ₦60B, Sesame ₦40B. Calculate all three sector angles.
*Solution:*
1. Crude oil = (300/400) × 360° = **270°**.
2. Cocoa = (60/400) × 360° = **54°**.
3. Sesame = (40/400) × 360° = **36°**. *(Check: 270 + 54 + 36 = **360°**!)*

**Worked Example 2 — Reading a Southern Mediterranean Climograph**
*Problem:* A station peaks at 25 °C in **January** (nearly 0 mm rain!) and cools to 11 °C in **July** (140 mm rain!). Identify the climate and hemisphere.
*Solution:*
1. Warmest in **January** → **Southern Hemisphere**!
2. **Dry summer + wet winter** → **Mediterranean climate** (e.g., Cape Town, South Africa!).`,
    traps: [
      '**Mediterranean climate** uniquely displays **HOT DRY summers and MILD WET winters**!',
      '**Dot maps** show **population DISTRIBUTION**; **Choropleth (shading) maps** show **population DENSITY**!',
      'In **isopleth terminology**: **isohyets** = rainfall, **isotherms** = temperature, **isobars** = air pressure!',
    ],
  },

  'syl-ibass-geography-219': {
    title: 'Elementary Surveying (Chain & Prismatic Compass)',
    outline: 'Chain surveying, offsets, magnetic bearing, closing error',
    body: `**1. Meaning & Purpose of Surveying**
**Surveying** is the art and science of measuring **distances, angles, and elevations** on Earth’s surface to produce accurate plans and maps for roads, farms, estates, and construction!

**2. Chain Surveying (Linear Measurements ONLY)**
Best suited for **small, relatively flat, open ground** with clear sightlines and minimal detail — it measures **straight horizontal distances ONLY (no angles!)**, relying on **triangulation** (splitting ground into rigid well-conditioned triangles!).
• **Core Equipment:**
  – *Gunter’s Chain:* **66 feet long** (100 metal links) or modern **30 m / 50 m steel measuring tape**!
  – *Ranging Poles:* Tall red-and-white striped poles marking straight survey lines!
  – *Arrows / Chaining Pins:* Thin steel pins stuck in ground counting each chain length!
  – *Pegs:* Wooden stakes marking main station corners!
  – *Cross-Staff / Optical Square:* Sets out exact **90° perpendicular offsets**!
  – *Field Book:* Recorded **from the BOTTOM page upward**!
• **Offsets:** Short **perpendicular measurements** taken from the main chain line straight out to trees, fences, wells, or building corners!
• **Tie Lines / Check Lines:** Extra lines measured across a triangle solely to **verify accuracy** against plotting mistakes!
• **Obstacles:** Steep wooded hills, busy roads, or wide rivers break straight sightlines and require offset/geometric detours.

**3. Prismatic Compass Surveying (Bearings + Distances)**
Measures **magnetic bearings (0°–360° clockwise from Magnetic North)** along with taped distances — ideal for **larger, forested, or irregular sites** where triangulation isn’t practical!
• **Closed vs Open Traverse:** A **closed traverse** loops right back to the starting station (e.g., mapping a farm perimeter); an **open traverse** runs point-to-point without closing (e.g., surveying a new highway/pipeline!).
• **Closing Error:** When plotting a closed traverse on paper, the final line often fails to meet Station A exactly because of tiny field errors — leaving a small gap called the **closing error** (adjusted proportionally across all stations using the **Bowditch graphical rule**!).
• **Local Attraction:** Stray magnetic interference from **iron gates, cars, steel bridges, overhead power lines, wristwatches, or iron-rich rocks** deflects the compass needle! Detected whenever **|Forward Bearing − Back Bearing| ≠ 180°**!

**Worked Example 1 — Detecting Local Attraction**
*Problem:* Along line PQ, Forward Bearing = **072°** and Back Bearing = **258°**. Is there local attraction?
*Solution:*
1. True back bearing should equal 072° + 180° = **252°** (difference = **180°**).
2. Measured 258° differs by **6°** → **YES, local attraction is present** (likely iron fence/metal pole near P or Q!).

**Worked Example 2 — Why Field Books Read Bottom-Up**
*Problem:* Why do chain surveyors record offsets in their field book starting from the **bottom** of the page moving **upward**?
*Solution:*
1. Because the surveyor walks **forward** looking ahead — writing bottom-to-top matches the **left and right features naturally** as they actually lie on either side of the chain line!`,
    traps: [
      '**Chain surveying** measures **ONLY straight linear distances** (NO angles!) and fails across dense hilly forests!',
      '**Local attraction** is proved whenever Forward and Back bearings fail to differ by **exact 180°**.',
      '**Closing error** in a closed compass traverse is adjusted graphically via the **Bowditch rule**.',
    ],
  },

  'syl-ibass-geography-220': {
    title: 'Geographic Information System (GIS) & Remote Sensing',
    outline: '5 GIS components, raster vs vector, satellites, GPS',
    body: `**1. Meaning & Five Components of GIS**
A **Geographic Information System (GIS)** is a computer-based system designed to **capture, store, manipulate, analyse, manage, and display geographically referenced (spatial) data**! Unlike a static paper map, GIS stores data in **separate stacked thematic layers** (e.g., Layer 1: Elevation + Layer 2: Rivers + Layer 3: Roads + Layer 4: Schools + Layer 5: Flood zones) that can be turned on, overlaid, and queried instantly!

**Five Essential Components of GIS:**
1. **Hardware:** Computers, servers, GPS receivers, scanners, digitisers, plotters/printers.
2. **Software:** Programs running spatial queries and maps (e.g., *ArcGIS, QGIS, Google Earth Engine*).
3. **Data (Spatial + Attribute!):** *Spatial data* gives **WHERE** (latitude/longitude coordinates); *Attribute data* gives **WHAT** (population, road name, soil pH!).
4. **People:** Trained GIS analysts, cartographers, planners, and end-users!
5. **Procedures / Methods:** Standard workflows, quality rules, and analysis models.

**2. Vector vs Raster Data Models**
| Model | How Features Are Stored | Best Used For | Key Strength |
|---|---|---|---|
| **Vector** | **Points** (wells, cities), **Lines** (roads, rivers), **Polygons** (states, lakes) | Sharp boundaries, road networks, land parcels | Clean crisp zooming, tiny file size |
| **Raster** | **Grid of square cells (PIXELS)** — each holding a value! | **Satellite imagery, elevation DEMs, rainfall, temperature** | Smooth continuous surfaces |

**3. Remote Sensing & GPS**
• **Remote Sensing:** Acquiring data about Earth’s surface **without physically touching it** — using sensors mounted on **satellites** (e.g., Nigeria’s own **NigeriaSat-1, NigeriaSat-2, NigeriaSat-X!**), aircraft, or drones detecting reflected sunlight/infrared energy!
• **GPS (Global Positioning System):** Satellite constellation pinpointing exact **latitude, longitude, and altitude** anywhere on Earth 24/7!

**4. Real-World Applications in Nigeria & Globally**
Flood-risk mapping (**Benue/Niger** river valleys!), tracking **deforestation & Sahel desert encroachment**, **precision agriculture** (detecting crop disease & soil moisture before eyes can see it!), **urban planning & digital land registry**, **epidemiology** (mapping malaria/cholera outbreaks!), disaster relief, mineral exploration, pipeline monitoring, and live navigation (*Google Maps, Bolt, Uber*). Nigeria launched **NigeriaSat-1 (2003)**, **NigeriaSat-2**, and **NigeriaSat-X (2011)** through **NASRDA** to supply affordable African satellite imagery directly for food security and disaster management.

**Worked Example 1 — Spatial vs Attribute Data**
*Problem:* A GIS maps health clinics across Enugu State. Classify (a) clinic GPS coordinates (6.45°N, 7.51°E) and (b) *"12 doctors, 80 beds, solar-powered"*.
*Solution:*
1. **(a) Coordinates:** **Spatial data** (location!).
2. **(b) Doctors/beds/power:** **Attribute data** (descriptive properties!).

**Worked Example 2 — Vector vs Raster Selection**
*Problem:* Choose Vector or Raster for: (a) mapping exact Lagos highway centre-lines, (b) recording continuous satellite sea-surface temperature across the Atlantic.
*Solution:*
1. **(a) Highways:** **Vector** (**lines**!).
2. **(b) Continuous sea temperature:** **Raster** (**grid pixels**!).`,
    traps: [
      '**Vector** uses **points, lines, and polygons**; **Raster** uses **grid cells / pixels**!',
      '**Remote sensing** collects Earth data **from a distance (NO physical contact!)** via satellites, aircraft, or drones.',
      '**Spatial data** answers *WHERE*; **Attribute data** answers *WHAT*!',
    ],
  },
};
