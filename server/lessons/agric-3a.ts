import type { AuthoredLesson } from './types.ts';

export const AGRIC_PART_3A: Record<string, AuthoredLesson> = {
  'syl-ibass-agric-259': {
    title: 'Factors of Agricultural Production',
    outline: 'Land, labour, capital, management + rewards & traits',
    body: `**1. The Four Factors of Production**
To produce crops or livestock, every farmer combines **four classical economic factors** — each carries its own exact **economic reward** (memorise these!):
• **Land** → Reward = **Rent**
• **Labour** → Reward = **Wages / Salaries**
• **Capital** → Reward = **Interest**
• **Management (Entrepreneurship)** → Reward = **Profit** *(or bears the Loss!)*

**2. Detailed Characteristics of Each Factor**
• **Land (All Free Gifts of Nature):** Includes **soil, forests, rivers, minerals, air, sunlight, and rainfall** — not just ground surface!
  – *Key traits:* **Fixed in total supply** (cannot be manufactured!), **immobile** (cannot be moved from Kano to Lagos!), **heterogeneous** (varies in fertility/slope!), **subject to diminishing returns** when extra inputs are added endlessly.
  – *Appreciates in value* near cities, *but* can lose fertility if mismanaged!
• **Labour (Human Physical & Mental Effort):** Covers **family labour**, **hired labour** (permanent vs casual), and **communal (*aro/gayya*) labour**.
  – *Key traits:* **Cannot be separated from the worker**, **mobile** (can migrate!), **perishable** (an idle day’s labour is lost forever!), **variable in skill/productivity**.
• **Capital (Man-Made Wealth Used for Further Production):** Not merely cash! Includes **fixed capital** (*tractors, silos, barns, irrigation pumps, fences, tree crops*) and **working/circulating capital** (*cash, seeds, fertilisers, feeds, fuel, pesticides*).
  – *Key traits:* **Depreciates over time** (wear and tear!), **mobile**, **produced by humans** (saved from past income!), increases labour efficiency dramatically!
• **Management / Entrepreneurship (The Co-ordinator):** The farmer/manager who **combines Land, Labour, and Capital**, decides **what, how, when, and how much to produce**, secures credit, supervises staff, keeps records, markets output, and **bears ALL financial risk and uncertainty**!

**3. Land Tenure Systems in West Africa**
Land tenure defines **how people own, occupy, and transfer land**:
• **Communal Tenure:** Owned collectively by village/clan — *hard to use as bank collateral or plant permanent tree crops!*
• **Inheritance:** Divided repeatedly among heirs → **land fragmentation** (tiny scattered plots block tractor mechanisation!).
• **Freehold / Individual Purchase:** Full ownership title (**Certificate of Occupancy**) — **best for long-term investment & bank loans!**
• **Leasehold / Tenancy / Sharecropping:** Renting land for a fixed fee or crop share — tenant hesitates to build dams/orchards!
• **Land Use Act of 1978 (Nigeria):** Vests all land in each **State Governor** in trust for citizens to ease access for commercial farming and public projects (*C of O* for urban/large leases).

**Worked Example 1 — Classifying Farm Assets by Factor**
*Problem:* Classify these items on a poultry farm under the four factors of production: (a) borehole water, (b) layer feed bags, (c) pen attendant, (d) farm owner deciding flock size.
*Solution:*
1. **(a) Borehole water:** **Land** (natural gift).
2. **(b) Layer feed bags:** **Capital** (working capital!).
3. **(c) Pen attendant:** **Labour**.
4. **(d) Farm owner:** **Management / Entrepreneurship**.

**Worked Example 2 — Why Fragmentation Hurts Mechanisation**
*Problem:* Explain how **inheritance land tenure** reduces farm output in Nigeria.
*Solution:*
1. Repeated division across generations creates **tiny scattered strips**, making **tractor ploughing, irrigation, and fencing uneconomical**, and wasting land on boundaries!`,
    traps: [
      'Factor rewards: **Land → Rent**, **Labour → Wages**, **Capital → Interest**, **Management → Profit**!',
      'In economics, **land** is **strictly fixed in supply and immobile** — adding fertiliser raises **fertility**, NOT total land area!',
      '**Capital** includes **tractors, silos, and fertiliser** — NOT just banknotes in the bank!',
    ],
  },

  'syl-ibass-agric-260': {
    title: 'Basic Agricultural Economic Principles',
    outline: 'Demand/supply, diminishing returns, depreciation, price elasticity',
    body: `**1. Demand, Supply & Price Elasticity**
• **Law of Demand:** Other things equal, **higher price → lower quantity demanded** (downward-sloping curve). Shifts due to **income, taste, population, substitutes, and season**!
• **Law of Supply:** Other things equal, **higher price → higher quantity supplied** (upward-sloping curve). Shifts due to **weather, pests, input costs, technology, subsidies, and taxes**!
• **Equilibrium Price:** Where **quantity demanded = quantity supplied** (no surplus, no shortage!).
• **Price Elasticity of Demand (Ed) = (%Δ Quantity Demanded) ÷ (%Δ Price)**. Most **staple foods** (garri, rice, yam, salt) are **INELASTIC (|Ed| < 1)** — people still buy almost the same amount even when price jumps! Luxury fruits/flowers are **ELASTIC (|Ed| > 1)**.

**2. Law of Diminishing Returns (Classic JAMB!)**
*As **successive units of a variable input** (e.g., fertiliser or labour) are added to a **fixed factor** (e.g., 1 hectare of land), **marginal product (MP)** first **rises**, reaches a **maximum**, and eventually **DECLINES** (and can even turn **negative** if over-applied!).*
• **Total Product (TP):** Cumulative total output.
• **Marginal Product (MP) = ΔTP ÷ ΔVariable Input** (extra output from 1 more unit of input!).
• **Average Product (AP) = TP ÷ Variable Input**.
*(The **rational commercial farmer** operates in **Stage II** — after AP peaks, up to where **MP = 0**, i.e., **TP is maximum!** Never operate where MP is negative!)*

**3. Depreciation of Farm Assets (Straight-Line Formula!)**
**Depreciation** is the **loss in value of a fixed asset** over time due to **wear, tear, age, or obsolescence**:
• **Annual Depreciation = (Cost Price − Salvage/Scrap Value) ÷ Useful Life (years)**
• **Total Depreciation = Cost − Salvage Value**
• **Book Value (after n years) = Cost − (n × Annual Depreciation)**

**Worked Example 1 — Straight-Line Depreciation**
*Problem:* A tractor bought for **₦8,000,000** has an expected useful life of **10 years** and a scrap (**salvage**) value of **₦1,000,000**. Calculate (a) annual depreciation and (b) its **book value after 4 years**.
*Solution:*
1. **(a) Annual Depreciation** = (₦8,000,000 − ₦1,000,000) ÷ 10 = ₦7,000,000 ÷ 10 = **₦700,000/year**.
2. **(b) Accumulated Depreciation (4 yrs)** = 4 × ₦700,000 = **₦2,800,000**.
3. **Book Value after 4 yrs** = ₦8,000,000 − ₦2,800,000 = **₦5,200,000**.

**Worked Example 2 — Marginal Product & Diminishing Returns**
*Problem:* Adding urea to 1 ha of maize yields: 0 bags → 10 t; 1 bag → 14 t; 2 bags → 19 t; 3 bags → 22 t; 4 bags → 21 t. Find **MP** at each step and state **where diminishing returns begin** and **when output stops rising**.
*Solution:*
1. MP values: Bag 1 = **+4 t**; Bag 2 = **+5 t** (peak!); Bag 3 = **+3 t**; Bag 4 = **−1 t**!
2. **Diminishing returns begin at the 3rd bag** (MP drops from 5 → 3 t!).
3. **Total output drops at the 4th bag** (MP negative — over-fertilisation lodging/burn!).`,
    traps: [
      '**Diminishing returns** begin when **MARGINAL product starts falling** — NOT when **TOTAL product** starts falling!',
      'In **depreciation**, ALWAYS **subtract Salvage Value** from Cost **before dividing by Useful Life**!',
      'Staple foods (rice, garri, salt) have **inelastic demand** (|Ed| < 1) — farmers actually face **falling revenue** during glut harvests!',
    ],
  },

  'syl-ibass-agric-261': {
    title: 'Farm Labour Management',
    outline: 'Types (family, hired, communal), productivity, labour peak',
    body: `**1. Sources / Types of Farm Labour in West Africa**
• **Family Labour:** Unpaid effort by the farmer, spouse, and children. *Pros:* **No cash wage**, flexible timing, deeply committed to farm success! *Cons:* **Limited size**, disrupts children’s schooling, **not scalable** for large estates.
• **Hired Labour (Paid):**
  – *Permanent (Salaried) Workers:* Employed year-round for daily livestock/security/tractor duties (**stable & trained**).
  – *Casual (Seasonal) Workers:* Paid daily/per-task (**piece-rate**) during **peak periods** (planting, weeding, harvesting!).
• **Communal / Exchange Labour (*Aro / Gayya / Oru*):** Village neighbours team up to clear, ridge, or harvest each member’s farm in rotation — **zero cash needed**, builds community spirit, *but* less strict quality control and hard to schedule during simultaneous rains!
• **Skilled vs Unskilled Labour:** **Skilled** (tractor mechanic, AI vet tech, agronomist — higher wage, boosts efficiency) vs **Unskilled** (hoeing, weeding, carrying).

**2. Labour Productivity & Factors Affecting Efficiency**
**Labour Productivity = Total Farm Output ÷ Total Labour Input (man-days)**.
It rises sharply with:
1. **Education, training & experience** (knows exact spacing, spraying safety, record keeping!).
2. **Tools & mechanisation** (one tractor driver clears in 2 hrs what 10 hoe workers do in 3 days!).
3. **Good health & nutrition** (malaria, worms, heat exhaustion slash rural output!).
4. **Fair timely wages, incentives & supervision** (bonus for harvest quality/speed!).
5. **Clear task planning & comfortable work conditions** (breaks, shade, clean drinking water!).

**3. Managing Seasonal Labour Peaks & Rural Shortage**
Tropical rain-fed farming creates **sharp labour bottlenecks** at **land clearing, weeding, and harvest** (everyone needs workers the exact same week!). Solutions include:
• **Staggered planting dates** and **varieties of different maturity lengths**.
• **Herbicides / animal traction / tractors** (smooths peak weeding & tillage labour!).
• **Piece-rate pay** (pays per ridge or bag harvested — motivates speed!).
• **Mixed farming / agro-processing** to keep permanent staff productively busy in the dry season!

**Worked Example 1 — Comparing Labour Productivity**
*Problem:* Team A uses **12 workers for 5 days** to harvest **300 bags** of maize; Team B uses **8 workers for 5 days** to harvest **280 bags**. Which team has higher labour productivity?
*Solution:*
1. Team A: 12 × 5 = 60 man-days → 300 ÷ 60 = **5.0 bags/man-day**.
2. Team B: 8 × 5 = 40 man-days → 280 ÷ 40 = **7.0 bags/man-day**.
3. **Team B is more productive** (+2 bags per worker-day)!

**Worked Example 2 — Tackling Rural-Urban Labour Drain**
*Problem:* Why are rural Nigerian farms struggling to retain young workers, and give two practical solutions?
*Solution:*
1. **Drudgery of hand tools, low wages, and lack of rural amenities** drive youth to cities.
2. Solutions: **Introduce farm mechanisation/processing**, raise incomes via **market linkages**, and expand **rural roads, electricity, and internet**!`,
    traps: [
      '**Man-days = Number of workers × Number of days worked** — always compute total man-days before dividing output!',
      '**Family labour** saves cash **but is NOT economically "free"** — it carries an **opportunity cost** (what the person could earn elsewhere!).',
      '**Piece-rate payment** speeds up work but requires **quality checks** so workers do not rush and damage crops!',
    ],
  },

  'syl-ibass-agric-262': {
    title: 'Farm Management, Records & Accounts',
    outline: 'Diary, inventory, sales/purchase, profit & loss, net worth',
    body: `**1. Why Farmers Must Keep Accurate Records**
Good **farm records** turn farming from guesswork into a **bankable business**! Records help the farmer to: **measure exact profit or loss**, **detect theft/waste**, **track high-yielding crops/breeds**, **plan next season’s budget**, **calculate taxes accurately**, and **qualify for bank loans & insurance claims**!

**2. Essential Physical & Financial Farm Records**
• **Farm Diary:** Daily chronological log of **all farm events** — rainfall, planting/weeding dates, staff attendance, visitor advice, machine breakdowns, disease outbreaks.
• **Farm Inventory:** **Complete list of ALL physical farm assets** (land, pens, tractors, tools, livestock, stored grain) with **quantities and current values** — usually taken **once a year** (Jan 1 / Dec 31).
• **Production / Yield Record:** Tracks bags of grain, litres of milk, eggs laid, calving dates, mortality % (**guides culling & breeding!**).
• **Input / Consumption Record:** Logs exact seeds, fertilisers, feeds, drugs used per enterprise.
• **Sales & Purchases Ledger (Cash Book):** Dates, items, quantities, unit prices, buyers/suppliers, and cash receipts/payments.
• **Payroll / Labour Record:** Attendance, hours, and wages paid to each worker.

**3. Profit & Loss Account vs Balance Sheet (Net Worth Statement)**
• **Profit & Loss (Income) Statement** (*covers a **period**, e.g., 1 year!*):
  – **Left (Expenses / Debit):** Opening valuation + **ALL Purchases/Operating Costs** (seeds, feed, wages, fuel, repairs, **depreciation!**).
  – **Right (Income / Credit):** **ALL Sales + Home consumption** + **Closing valuation**!
  – **Net Profit = Total Income − Total Expenses** *(if negative → **Net Loss**!)*.
• **Balance Sheet / Net Worth Statement** (*a **snapshot on ONE date**!*):
  – **Assets** (*what the farm **owns***): **Fixed** (land, buildings, tractors) + **Current** (cash, stock, grain, receivables).
  – **Liabilities** (*what the farm **owes***): **Long-term loans** (bank mortgage) + **Current debts** (unpaid supplier bills).
  – **Net Worth (Owner’s Equity) = Total Assets − Total Liabilities**. *(Positive = **solvent**; Negative = **insolvent / bankrupt**!)*

**Worked Example 1 — Calculating Net Farm Profit**
*Problem:* In 2025, a farm records: Sales **₦4,500,000**, Home consumption **₦300,000**, Closing stock **₦800,000**; Opening stock **₦600,000**, Feeds/Seeds **₦1,800,000**, Wages **₦900,000**, Depreciation **₦400,000**. Compute **Net Profit**.
*Solution:*
1. **Total Income (Credit):** ₦4.5M + ₦0.3M + ₦0.8M = **₦5,600,000**.
2. **Total Expenses (Debit):** ₦0.6M + ₦1.8M + ₦0.9M + ₦0.4M = **₦3,700,000**.
3. **Net Profit** = ₦5,600,000 − ₦3,700,000 = **₦1,900,000 profit**!

**Worked Example 2 — Calculating Net Worth**
*Problem:* A farm owns land **₦10M**, tractor **₦5M**, cash **₦1M**, grain stock **₦2M**; it owes a bank loan **₦4M** and feed supplier **₦0.5M**. Find **Net Worth**.
*Solution:*
1. Total Assets = 10 + 5 + 1 + 2 = **₦18,000,000**.
2. Total Liabilities = 4 + 0.5 = **₦4,500,000**.
3. **Net Worth** = ₦18M − ₦4.5M = **₦13,500,000** (financially **solvent**!).`,
    traps: [
      '**Net Profit** includes **home-consumed produce** + **closing valuation** on the **income** side, and **opening valuation + depreciation** on the **expense** side!',
      '**Net Worth = Total Assets − Total Liabilities** (from a **Balance Sheet**, NOT a Profit & Loss account!).',
      '**Farm Inventory** lists **assets & values**; **Farm Diary** logs **daily events & activities**!',
    ],
  },

  'syl-ibass-agric-264': {
    title: 'Agricultural Extension',
    outline: 'Extension agent roles, individual/group/mass teaching methods',
    body: `**1. Meaning & Objectives of Agricultural Extension**
**Agricultural extension** is an **informal, out-of-school educational system** that takes **proven, practical research findings** from institutes (like IITA, IAR, CRIN) directly to **farmers** — and feeds **farmers’ real field problems BACK to researchers**! (*Two-way bridge — never just lecturing!*)
• *Core goals:* Raise **crop/livestock yields & income**, promote **adoption of improved seeds/practices**, link farmers to **credit & markets**, build **leadership/cooperatives**, and protect soil/environment.

**2. Qualities of an Effective Extension Agent**
Good **communication & listening skills** (speaks **local language**!), **empathy & respect** for local culture, **technical competence**, **honesty/trustworthiness**, patience, **creativity**, and willingness to **work in rural communities**!

**3. Three Major Extension Teaching Methods (JAMB Core!)**
• **Individual Methods (1-on-1 — High persuasion, high cost, slow reach!):**
  – **Farm & home visits**, **office calls**, **telephone/WhatsApp calls**, **personal letters**, **result demonstrations** on a farmer’s own plot.
  – *Best for:* Complex problems, reluctant *"laggard"* farmers, building deep personal trust!
• **Group Methods (10–50 farmers — Balanced cost & persuasion!):**
  – **Method demonstrations** (*"showing HOW"* — e.g., how to mix knapsack spray or bud citrus!), **Result demonstrations** (*"proving IT WORKS"* — side-by-side improved vs local plot!), **group discussions/meetings**, **field days/tours**, **workshops/seminars**, **farmers’ field schools (FFS)**.
• **Mass Media Methods (Thousands/Millions — Lowest cost per farmer, fast awareness, low 2-way feedback!):**
  – **Radio broadcasts** (best for low-literacy rural areas!), **television**, **newspapers/posters/leaflets/handbills**, **agricultural shows/exhibitions**, **cinema vans**, **SMS/mobile apps**.

**4. Five Stages in the Innovation Adoption Process**
Before fully embracing a new hybrid seed or PICS bag, farmers move through:
**1. Awareness** (first hears of it) → **2. Interest** (asks for details) → **3. Evaluation** (mentally compares cost vs benefit) → **4. Trial** (tests on a small plot!) → **5. Adoption** (uses full-scale permanently!).
• **Adopter Categories:** **Innovators** (first 2.5%!) → **Early Adopters** (13.5% — respected opinion leaders!) → **Early Majority** (34%) → **Late Majority** (34%) → **Laggards** (last 16% — cautious traditionalists!).

**Worked Example 1 — Choosing the Right Extension Method**
*Problem:* An ADP wants to **(a)** urgently warn 500,000 farmers across Katsina about an armyworm outbreak tonight, and **(b)** teach 20 cocoa farmers in Ondo how to graft hybrid scions. Select the best method for each.
*Solution:*
1. **(a) Urgent mass warning:** **Mass media — Radio (in Hausa!) + SMS alerts** (fastest widest reach!).
2. **(b) Teaching hands-on grafting:** **Group Method — Method Demonstration** (learners watch and practise directly!).

**Worked Example 2 — Method vs Result Demonstration**
*Problem:* Distinguish a **method demonstration** from a **result demonstration**.
*Solution:*
1. **Method demonstration** shows **STEP-BY-STEP HOW** to perform a skill (e.g., calibrating a sprayer).
2. **Result demonstration** proves **PROOF OF SUPERIOR OUTCOME** side-by-side over time (e.g., NPK plot yielding 4 t/ha vs control plot 1.5 t/ha!).`,
    traps: [
      '**Mass media** (radio/TV) excels at **Awareness** (fast wide reach) **but CANNOT teach complex hands-on skills** like budding!',
      '**Method demonstration = HOW to do it**; **Result demonstration = PROOF that it works better!**',
      'Always mention **respecting local culture & two-way communication** — extension fails if agents only talk down to farmers!',
    ],
  },

  'syl-ibass-agric-265': {
    title: 'Farm Surveying & Farmstead Planning',
    outline: 'Survey tools, ranging poles, chain, layout zoning rules',
    body: `**1. Meaning & Importance of Farm Surveying**
**Farm surveying** is the **measurement of distances, angles, boundaries, areas, and elevations (slopes)** of farmland in order to draw **accurate scale maps/plans**. Accurate surveys help farmers: **calculate exact acreage & seed/fertiliser rates**, **prevent boundary disputes**, **design irrigation/drainage slopes**, **plan road & building layouts**, and **secure bank loans / Certificates of Occupancy**.

**2. Essential Simple Farm Surveying Equipment**
• **Gunter’s Chain / Surveyor’s Chain:** Steel chain of **100 links**, total length **66 feet (~20.1 m)** — measures straight horizontal distances! *(Modern alternative: **measuring tape** of steel/fibreglass, 30–100 m!)*
• **Ranging Poles:** Straight striped (**red & white / black & white**) wooden/metal poles (**~2 m tall**) with pointed metal shoe — used to **mark straight lines/stations** visible from afar!
• **Arrows (Survey Pins):** Thin metal skewers (**~30–40 cm**) with loop top — **mark exact end of each chain length** counted along a traverse!
• **Offset Staff:** **3 m graduated rod** (hooked top) for measuring short perpendicular **offsets** from the main chain line to curved fences/streams.
• **Cross-Staff / Optical Square:** Sets out accurate **right angles (90°)**!
• **Prismatic Compass / Theodolite:** Measures **magnetic bearings / horizontal & vertical angles**.
• **Dumpy Level & Levelling Staff:** Determines **height differences / contours** (critical for **irrigation canals, drainage, and terracing!**).
• **Pegs:** Wooden stakes marking permanent corners.
• *Area Formula Hint:* **1 hectare (ha) = 10,000 m²**! (**Rectangle:** L × W; **Triangle:** ½ × b × h!)

**3. Farmstead Planning (Zoning Principles)**
A **farmstead** is the **central nerve centre** of the farm containing the farmhouse, storage barns, livestock pens, workshops, offices, and access roads. **Smart placement saves labour, stops disease, and protects health!**
• **Farmhouse (Living Quarters):** Place on **slightly elevated well-drained ground** (**good breeze & view of farm!**) — **UPWIND** of **poultry/pig/cattle pens & manure pits** so foul odours & flies blow *away* from the home!
• **Livestock Pens:** **Downwind** of farmhouse, **downslope** of **wells/boreholes** (stops sewage seeping into drinking water!), easy truck access for feed/sales!
• **Stores, Silos & Granaries:** Dry, elevated, cool, near **access road** for easy loading/unloading, away from **fire hazards** (fuel/workshops)!
• **Machinery Shed / Workshop:** Flat firm ground near entrance road (**fire-safe** separation from hay/feed!).
• **Nursery / Vegetable Garden:** Close to **water source & farmhouse** (frequent daily watering/inspection!).
• **Fish Ponds:** **Lowest clay-soil area** near stream/water supply (easy gravity filling!).

**Worked Example 1 — Calculating Farm Area in Hectares**
*Problem:* A rectangular farm plot measures **250 m long × 160 m wide**. Calculate its area in (a) **m²** and (b) **hectares**.
*Solution:*
1. **(a) Area** = 250 × 160 = **40,000 m²**.
2. **(b) Hectares** = 40,000 ÷ 10,000 = **4 hectares**.

**Worked Example 2 — Positioning a Pig Pen & Borehole**
*Problem:* On a gently sloping farm where wind blows **from North → South**, should a **pig pen** be placed **North** or **South** of the farmhouse and **upslope** or **downslope** of the borehole?
*Solution:*
1. Place the pig pen **South (downwind)** of the farmhouse so smells blow **away**.
2. Place it **downslope** of the borehole so **waste runoff cannot contaminate drinking water**!`,
    traps: [
      '**Gunter’s chain** = **66 feet (100 links)**; **Ranging poles** sight **straight lines**; **Arrows** count **chain lengths**; **Dumpy level** measures **slopes/elevations**!',
      'Always site **livestock pens DOWNWIND** of the **farmhouse** and **DOWNSLOPE** of **water wells/boreholes**!',
      'Divide **square metres by 10,000** to convert to **hectares** (NOT by 1,000!).',
    ],
  },
};
