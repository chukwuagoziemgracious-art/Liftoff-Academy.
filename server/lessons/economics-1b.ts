import type { AuthoredLesson } from './types.ts';

export const ECONOMICS_PART_1B: Record<string, AuthoredLesson> = {
  'syl-ibass-economics-191': {
    title: 'The Theory of Supply & Elasticity of Supply',
    outline: 'Law of supply, shifts, PES formula & determinants',
    body: `**1. Meaning & Law of Supply**
**Effective Supply** is the quantity of a good producers are **willing and able to offer for sale** at various prices during a specific period. (*Note: **Supply ≠ Total Stock** sitting in a warehouse — only what the seller puts out for sale at that price counts!*)
• **Law of Supply (*ceteris paribus*):** The **higher the price, the greater the quantity supplied**, and the lower the price, the lower the quantity supplied! Therefore, the normal supply curve **slopes UPWARD left-to-right** (higher prices raise profit margins, attracting existing firms to produce more and new firms to enter!).
• **Abnormal Supply Cases:** Backward-bending **labour supply curve** (at very high wages, workers choose *more leisure* over extra hours!) and **fixed supply** (rare paintings, land in a city — vertical curve!).

**2. Movement ALONG vs SHIFT of the Supply Curve**
• **Movement ALONG the curve (*Change in Quantity Supplied*):** Caused **ONLY by a change in the good’s own price** (*extension* upward, *contraction* downward).
• **SHIFT of the ENTIRE curve (*Change in Supply*):** Caused by **non-price factors**:
  1. **Cost of production (wages, fuel, raw materials):** Higher cost → shifts **LEFT** (less supply!).
  2. **Technology:** Improved machinery → shifts **RIGHT** (more output cheaply!).
  3. **Taxes and Subsidies:** **Indirect tax** shifts **LEFT**; **government subsidy** shifts **RIGHT**!
  4. **Weather / Natural Conditions:** Crucial for agriculture (drought/floods shift crop supply **LEFT**!).
  5. **Number of sellers/firms** in the industry & **prices of related goods** (*joint supply* like beef & hides; *competitive supply* like maize vs soy on same farmland!).

**3. Price Elasticity of Supply (PES)**
Measures how sharply quantity supplied reacts to a change in price:
**PES = %ΔQ_s ÷ %ΔP = [(Q₂ − Q₁)/Q₁] ÷ [(P₂ − P₁)/P₁]** *(always **positive** because curve slopes upward!)*
• **PES > 1 (Elastic):** Producers ramp up output rapidly (*gentle slope!*).
• **PES < 1 (Inelastic):** Output responds sluggishly (*steep slope!*).
• **PES = 1 (Unitary):** Any straight line passing **through the origin (0,0)** has **PES = 1**!
• **PES = 0 (Perfectly Inelastic):** **Vertical line** (e.g., today's catch of fresh fish at a market!).
• **PES = ∞ (Perfectly Elastic):** **Horizontal line**.

**Determinants of PES (Why Crops Are Inelastic!):**
1. **Production Time / Gestation Period:** Manufactured soaps/chairs (fast → **elastic**!) vs cocoa trees/cattle (years → **inelastic**!).
2. **Spare Factory Capacity:** Idle machines allow quick output surge (**elastic**!).
3. **Storability / Perishability:** Durable goods stored in warehouses react fast (**elastic**!); fresh tomatoes rot (**inelastic**!).
4. **Mobility of Factors:** Easily switched labour/raw materials (**elastic**!).
5. **Time Period:** Supply is **more elastic in the LONG RUN** than in the short run!

**Worked Example 1 — Calculating PES**
*Problem:* When cocoa price jumps from **₦1,000/kg to ₦1,250/kg**, immediate market supply rises from **400 tonnes to 440 tonnes**. Compute PES and interpret.
*Solution:*
1. %ΔP = (250 ÷ 1,000) × 100% = **+25%**. %ΔQ = (40 ÷ 400) × 100% = **+10%**.
2. **PES** = 10% ÷ 25% = **0.4 (< 1 → Inelastic supply!)** — typical of tree crops in the short run!

**Worked Example 2 — Effect of Indirect Tax vs Subsidy**
*Problem:* Government introduces a ₦200/bag **excise tax** on cement. What happens to the cement supply curve?
*Solution:*
1. Production cost rises → the entire supply curve **shifts LEFT (upward)** by ₦200 vertically, lowering quantity and raising market price!`,
    traps: [
      'A **subsidy** shifts supply **RIGHT** (lowers price, raises quantity); an **indirect tax** shifts supply **LEFT** (raises price, cuts quantity)!',
      'ANY straight-line supply curve drawn **straight through the origin (0, 0)** has **unitary elasticity (PES = 1)** regardless of angle!',
      '**Agricultural produce** has **inelastic short-run supply** because of long harvest cycles and perishability.',
    ],
  },

  'syl-ibass-economics-192': {
    title: 'Price Determination, Equilibrium & Price Controls',
    outline: 'Q_d = Q_s, excess demand/supply, ceiling vs floor',
    body: `**1. Market Equilibrium (The Price Mechanism)**
In a competitive market, **equilibrium** occurs at the exact price (**P_e**) where **Quantity Demanded equals Quantity Supplied (Q_d = Q_s)** — the **market-clearing price** with zero shortage, zero surplus, and zero pressure to change!
• **Above P_e (P > P_e):** **Excess Supply (Surplus!)** — sellers have unsold stock stacking up, so competition forces sellers to **cut prices** back down toward P_e.
• **Below P_e (P < P_e):** **Excess Demand (Shortage!)** — eager buyers outnumber goods available, bidding **prices upward** back toward P_e.

**2. Shifting Equilibrium (Comparative Statics)**
• **Demand rises (shifts RIGHT):** P_e **rises** AND Q_e **rises**!
• **Demand falls (shifts LEFT):** P_e **falls** AND Q_e **falls**!
• **Supply rises (shifts RIGHT — e.g., bumper harvest!):** P_e **falls** AND Q_e **rises**!
• **Supply falls (shifts LEFT — e.g., drought!):** P_e **rises** AND Q_e **falls**!

**3. Government Price Controls (Maximum vs Minimum Price)**
Governments sometimes reject market-clearing prices to protect poor buyers or struggling farmers:
• **Maximum Price Control (Price Ceiling):** Legal *cap* set **BELOW the equilibrium price (P_c < P_e)** to help **low-income consumers** afford essentials (e.g., **rent control, fuel price caps, staple food caps**).
  – *Unintended Consequences:* At the artificially low price, **Q_d > Q_s → persistent SHORTAGES**, **long queues**, **rationing cards**, **hoarding**, **under-the-table bribery**, and **BLACK MARKETS** charging *higher* than P_e!
• **Minimum Price Control (Price Floor):** Legal *minimum* set **ABOVE the equilibrium price (P_f > P_e)** to protect **producers or workers** (e.g., **National Minimum Wage**, **guaranteed cocoa/grain prices**!).
  – *Unintended Consequences:* At the high price, **Q_s > Q_d → persistent SURPLUSES** (government must buy up excess crops into buffer stocks!) — and in the **labour market**, a high minimum wage can cause **excess labour supply (unemployment!)**.

**Worked Example 1 — Solving Market Equilibrium Algebraically**
*Problem:* Given **Q_d = 180 − 3P** and **Q_s = 30 + 2P**, find **(a) equilibrium price P_e & quantity Q_e**, and **(b) the shortage or surplus if government fixes a maximum price of ₦20**.
*Solution:*
1. **(a)** Set Q_d = Q_s: 180 − 3P = 30 + 2P → 150 = 5P → **P_e = ₦30**.
   Substitute: Q_e = 180 − 3(30) = **90 units** *(check Q_s = 30 + 60 = 90!)*.
2. **(b)** At P = ₦20 (below P_e = ₦30!):
   Q_d = 180 − 3(20) = **120 units**; Q_s = 30 + 2(20) = **70 units**.
   **Shortage (Excess Demand)** = 120 − 70 = **50 units**!

**Worked Example 2 — Minimum Wage Floor Effect**
*Problem:* Equilibrium wage for unskilled workers is ₦50,000/month. Government sets a binding **minimum wage of ₦80,000/month**. What market imbalance emerges?
*Solution:*
1. Because ₦80,000 > ₦50,000 (price floor above equilibrium!), **more workers supply labour than firms want to hire → labour SURPLUS (unemployment!)**.`,
    traps: [
      'A binding **Maximum Price (Price Ceiling)** is set **BELOW equilibrium** and creates a **SHORTAGE (black market)**!',
      'A binding **Minimum Price (Price Floor)** is set **ABOVE equilibrium** and creates a **SURPLUS (or unemployment)**!',
      'To **remove a shortage without lifting the cap**, government must **shift SUPPLY RIGHT** (subsidies, imports, or releasing buffer stocks!).',
    ],
  },

  'syl-ibass-economics-193': {
    title: 'The Theory of Production & Diminishing Returns',
    outline: 'TP/AP/MP, 3 stages, returns to scale, economies of scale',
    body: `**1. Short Run vs Long Run in Production**
• **Short Run:** Period in which **at least ONE factor of production is FIXED** (e.g., farmland or factory building) and others are variable (workers, fertiliser).
• **Long Run:** Period long enough for **ALL factors of production to be varied** (firms can build brand-new giant factories!).

**2. Total, Average and Marginal Product (TP, AP, MP)**
• **Total Product (TP):** Total physical output produced by all workers combined.
• **Average Product (AP) = TP ÷ L** (output per worker — measures **labour productivity!**).
• **Marginal Product (MP) = ΔTP ÷ ΔL** (extra output added by hiring **one more worker**!).

**3. Law of Diminishing Returns (Variable Proportions — Short Run!)**
When increasing units of a **variable factor (labour)** are added to a **fixed factor (land/machinery)**, **MP initially rises**, reaches a peak, and **eventually falls** (even turning *negative* when workers overcrowd the farm!).
*Classic Relationships (Exam Gold!):*
• **When MP > AP**, **AP is RISING**!
• **MP cuts AP strictly at AP’s MAXIMUM point!** (*At AP max, MP = AP!*)
• **When MP < AP**, **AP is FALLING**!
• **When TP reaches its MAXIMUM**, **MP = ZERO**! (*When MP < 0, TP drops!*)
*Three Stages of Production:* **Stage I** (AP rising — *under-utilised fixed land!*), **Stage II** (AP falling, **MP positive** — **the RATIONAL stage where firms operate!**), **Stage III** (MP negative — *overcrowded waste!*).

**4. Returns to Scale & Economies of Scale (Long Run!)**
When ALL inputs double simultaneously:
• **Increasing Returns to Scale (Economies of Scale):** Output *more than doubles* → **Long-Run Average Cost (LRAC) FALLS!**
• **Constant Returns to Scale:** Output *exactly doubles* → LRAC flat.
• **Decreasing Returns to Scale (Diseconomies of Scale):** Output *less than doubles* → **LRAC RISES** (bureaucracy, slow decisions, poor morale!).

**Internal vs External Economies of Scale:**
• **Internal Economies** *(enjoyed by ONE growing firm itself!)*: **Technical** (huge specialised machines), **Financial** (cheaper bank loans), **Managerial** (hiring specialist directors), **Marketing** (bulk-buying discounts & lower ad cost/unit), **Risk-bearing** (diversifying product lines!).
• **External Economies** *(enjoyed by ALL firms clustered in one area — localisation!)*: shared skilled labour pool, better roads/power, nearby suppliers & research institutes (e.g., Aba shoe cluster, Silicon Valley!).

**Worked Example 1 — TP, AP & MP Table Calculation**
*Problem:* On a 1-hectare farm: 3 workers harvest **24 bags**; 4 workers harvest **36 bags**; 5 workers harvest **40 bags**; 6 workers harvest **39 bags**. Find **AP and MP** for the 4th, 5th, and 6th workers.
*Solution:*
1. **4th worker:** AP = 36/4 = **9 bags**; MP = 36 − 24 = **12 bags** (MP > AP → AP rising!).
2. **5th worker:** AP = 40/5 = **8 bags**; MP = 40 − 36 = **4 bags** (MP < AP → AP falling; still positive = Stage II!).
3. **6th worker:** AP = 39/6 = **6.5 bags**; MP = 39 − 40 = **−1 bag** (**Stage III — overcrowding!**).

**Worked Example 2 — Internal vs External Economy**
*Problem:* A giant Lagos brewery gets a lower interest rate from banks AND benefits from a shared technical college training brewers in its industrial estate. Classify both economies.
*Solution:*
1. Lower bank loan rate = **Internal Financial Economy of Scale** (due to *own firm’s size*!).
2. Shared technical college = **External Economy of Scale** (benefits *all breweries in the area*!).`,
    traps: [
      '**Law of Diminishing Returns** applies strictly in the **SHORT RUN** (requires at least **one fixed factor**!); **Returns to Scale** applies in the **LONG RUN** (all factors vary!).',
      '**MP** intersects **AP** strictly at **AP’s MAXIMUM**; **TP** peaks strictly where **MP = 0**!',
      'Rational firms always produce in **Stage II** (positive declining MP), never Stage III!',
    ],
  },

  'syl-ibass-economics-194': {
    title: 'Theory of Costs, Revenue & Profit Maximization',
    outline: 'TC/FC/VC/AC/MC, TR/AR/MR, profit max MR = MC',
    body: `**1. Short-Run Cost Definitions & Curves**
Every firm faces two kinds of economic costs (remember: *economic cost = explicit cash costs + implicit opportunity cost of owner's own time/capital!*):
• **Total Fixed Cost (TFC):** Costs that **DO NOT change with output** (factory rent, insurance, interest, manager salaries) — paid **even when output = 0!** (Horizontal straight line!)
• **Total Variable Cost (TVC):** Costs that **vary directly with output** (raw materials, electricity per unit, direct hourly wages) — equals **0 when output = 0!**
• **Total Cost (TC) = TFC + TVC**
• **Average Fixed Cost (AFC) = TFC ÷ Q** (continuously falls as Q grows — *rectangular hyperbola*, spreading overhead!)
• **Average Variable Cost (AVC) = TVC ÷ Q** (**U-shaped** due to diminishing returns!)
• **Average Total Cost (AC / ATC) = TC ÷ Q = AFC + AVC** (**U-shaped** — sits *above* AVC by exact vertical gap = AFC!)
• **Marginal Cost (MC) = ΔTC ÷ ΔQ = ΔTVC ÷ ΔQ** (extra cost of making **1 additional unit**!).

**Crucial Geometric Law:** **MC cuts BOTH AVC and AC strictly at their MINIMUM points!** (Like test averages: if your *next* test score is lower than your average, it pulls your average *down*; once higher, it pulls it *up*!)

**2. Revenue Concepts**
• **Total Revenue (TR) = Price (P) × Quantity (Q)**
• **Average Revenue (AR) = TR ÷ Q = Price (P)** *(always equals the firm's demand curve!)*
• **Marginal Revenue (MR) = ΔTR ÷ ΔQ** (extra revenue from selling **1 more unit**!).
  – *Perfect Competition (price taker):* **P = AR = MR** (horizontal line!).
  – *Monopoly / Imperfect Competition (must cut price to sell more):* **MR slopes downward BELOW AR**!

**3. Profit Maximisation Rule (Works in ALL Market Structures!)**
• **Profit (π) = TR − TC**
• **Golden Profit-Maximising Rule:** Produce the exact output where **MR = MC** *(and **MC is rising** — cutting MR from below!)*!
  – *If **MR > MC**:* selling 1 more unit adds more to revenue than cost → **expand output!**
  – *If **MR < MC**:* last unit loses money → **cut output!**
• **Normal Profit:** **TR = TC** (economic profit = **0** — owner still earns just enough return to stay in business!).
• **Supernormal (Abnormal / Economic) Profit:** **TR > TC** (*P > AC!*).
• **Short-Run Shutdown Rule:** Continue operating temporarily at a loss **as long as P ≥ AVC** (you still cover variable costs + part of fixed rent!). **SHUT DOWN if P < AVC!**

**Worked Example 1 — Complete Short-Run Cost Calculation**
*Problem:* A carpenter pays monthly shop rent of **₦100,000**. Making **20 chairs** costs **₦180,000** in timber & wages, and making **21 chairs** costs **₦195,000**. Find **TC, AFC, AVC, AC** at 20 chairs, and **MC** of the 21st chair.
*Solution:*
1. At Q = 20: **TFC = ₦100,000**, **TVC = ₦180,000** → **TC = ₦280,000**.
2. **AFC** = 100,000 ÷ 20 = **₦5,000**; **AVC** = 180,000 ÷ 20 = **₦9,000**; **AC** = 5,000 + 9,000 = **₦14,000**.
3. **MC of 21st chair** = ΔTC / ΔQ = (295,000 − 280,000) ÷ 1 = **₦15,000**!

**Worked Example 2 — Profit-Maximization Output Check**
*Problem:* At 50 units, a firm has **MR = ₦600**, **MC = ₦420**, and **P = ₦600**. Should it stay at 50 units, produce less, or produce more?
*Solution:*
1. Since **MR (₦600) > MC (₦420)**, the 51st unit earns extra profit — **PRODUCE MORE** until **MR = MC**!`,
    traps: [
      '**MC** intersects **AVC** and **AC** strictly at their **lowest (minimum) points**!',
      'Maximum profit occurs where **MR = MC** — **NOT** where Total Revenue (TR) is maximum (TR peaks where MR = 0!) and **NOT** where unit profit is highest!',
      '**TFC** stays strictly positive even when **output = zero**.',
    ],
  },

  'syl-ibass-economics-195': {
    title: 'Market Structures (Perfect Competition, Monopoly, Oligopoly)',
    outline: '4 structures, price taker vs maker, price discrimination',
    body: `**1. Four Classic Market Structures Compared**
| Feature | Perfect Competition | Monopolistic Competition | Oligopoly | Pure Monopoly |
|---|---|---|---|---|
| **Number of Firms** | Very many | Many | **Few giant firms** | **1 single seller** |
| **Product Type** | **Identical (homogeneous)** | Differentiated (brands) | Identical or differentiated | **Unique (no close substitute)** |
| **Barriers to Entry** | None (free entry/exit) | Very low | **High** | **Very high / blocked** |
| **Price Power** | **PRICE TAKER** | Slight control | Interdependent (*rigid prices!*) | **PRICE MAKER** |
| **Long-Run Profit** | **Normal profit ONLY** | Normal profit | Supernormal possible | **Supernormal profit!** |
| **Example** | Rice/maize open market | Salons, soaps, eateries | **MTN/Airtel/Glo, OPEC** | State utility / patented drug |

**2. Perfect Competition (Benchmark of Efficiency)**
Assumes very many buyers/sellers, homogeneous goods, free entry/exit, zero transport costs, and **perfect market knowledge**. Because no single farmer can budge the market price, the firm faces a **perfectly elastic (horizontal) demand curve**: **P = AR = MR**.
• Short run: may earn supernormal profit, normal profit, or loss.
• Long run: free entry wipes out supernormal profit → **P = AC = MC (Normal profit + maximum efficiency!)**.

**3. Pure Monopoly & Price Discrimination**
A single seller controls total supply protected by **barriers to entry**: *patents/copyrights, legal government franchise, exclusive ownership of rare raw materials, huge capital cost (**natural monopoly** — e.g., water pipes, national power grid!), or economies of scale*.
• **Key Curve Rule:** To sell extra units, the monopolist must cut price → **AR (= Demand) slopes downward, and MR lies strictly BELOW AR** (twice as steep!).
• **Price Discrimination:** Charging **different prices to different buyers for the exact same good/service** (e.g., *airlines: business vs economy; cinemas: student discounts; electricity tariff bands!*). **Three Necessary Conditions:** **(1) Monopoly power** (*price maker!*), **(2) Separate markets preventing resale/arbitrage**, and **(3) Different Price Elasticities of Demand (PED)** — charge **HIGHER price in the INELASTIC market** and **LOWER price in the ELASTIC market**!

**4. Monopolistic Competition & Oligopoly**
• **Monopolistic Competition:** Combines *many sellers* with *product differentiation* (packaging, branding, ads — heavy **non-price competition**!).
• **Oligopoly:** Dominated by a **few huge interdependent rivals**! If Firm A raises price, rivals stay put (losing A customers); if A cuts price, rivals match (sparking a price war!) → creates the **kinked demand curve** (**price rigidity!**). Firms often cooperate in **collusion / cartels** (e.g., **OPEC** fixing crude oil quotas!).

**Worked Example 1 — Where Does a Price Discriminator Charge More?**
*Problem:* An airline flies executives (**PED = 0.4**) and holiday students (**PED = 2.2**) on the same route. Which group pays the higher ticket price?
*Solution:*
1. **Executives** — their demand is **inelastic (0.4 < 1)** (urgent fixed meetings!), so raising their fare raises Total Revenue sharply! Students get cheaper elastic fares!

**Worked Example 2 — Perfect Competition vs Monopoly Graph Clue**
*Problem:* A firm faces **P = ₦50, AR = ₦50, MR = ₦50** at every output level. What market structure is it in?
*Solution:*
1. **Perfect Competition** — the firm is a **price taker** facing a horizontal demand curve (**P = AR = MR**)!`,
    traps: [
      'In **perfect competition**, **P = AR = MR**; in **monopoly**, **P (= AR) > MR** (MR curve sits below AR)!',
      '**Price discrimination** ONLY works if **resale between markets is impossible** AND **PED differs** across groups.',
      '**Oligopoly** means a **FEW giant interdependent firms** (NOT one seller and NOT thousands!).',
    ],
  },

  'syl-ibass-economics-196': {
    title: 'National Income Accounting & Multiplier',
    outline: 'GDP/GNP/NNP, 3 approaches, multiplier k = 1/(1−MPC)',
    body: `**1. Core National Income Aggregates**
National income measures the total monetary value of all **final goods and services** produced in an economy in **one year**:
• **GDP (Gross Domestic Product):** Produced **INSIDE a country’s geographic borders** — regardless of whether produced by citizens or foreign firms (*e.g., foreign factory inside Lagos counts in Nigeria’s GDP!*).
• **GNP (Gross National Product):** Produced by a country’s **CITIZENS/NATIONALS anywhere in the world**:
  **GNP = GDP + Net Factor Income from Abroad (NFI)** *(where NFI = Inflows earned abroad by citizens − Outflows earned locally by foreigners!)*
• **NNP (Net National Product) = GNP − Depreciation (Capital Consumption Allowance)**!
• **National Income at Factor Cost = NNP at Market Price − Indirect Taxes + Subsidies**!
• **Personal Disposable Income (PDI) = Personal Income − Direct Taxes (PIT/PAYE)** *(spendable take-home pay!)*.
• **Real GDP vs Nominal GDP:** *Nominal GDP* uses current prices (inflated by rising prices!); **Real GDP** adjusts for inflation using base-year prices (**true measure of output growth!**). **GDP per Capita = Real GDP ÷ Total Population**.

**2. Three Measurement Approaches (All Give the Same Total!)**
1. **Output (Value-Added) Approach:** Adds **ONLY the value added at each stage** (*never* raw cotton + yarn + cloth + shirt — avoids **double counting**!).
2. **Income Approach:** Sums all factor incomes — **Wages + Rent + Interest + Profit**!
   – *Crucial exclusion:* **Transfer Payments** (*pensions, student bursaries, unemployment benefits, remittances, gifts, lottery wins!*) earn **NO current output**, so **EXCLUDE them!**
3. **Expenditure Approach (Keynesian Formula!):**
   **Y = C + I + G + (X − M)**
   *(Household Consumption + Business Investment + Government Spending + Exports − Imports!)*

**3. Limitations of GDP as a Welfare Indicator**
High GDP does **not** automatically mean happy citizens because GDP **ignores income inequality**, **omits unpaid work** (homemakers/subsistence farming!), **misses the informal/underground economy**, and **ignores pollution, traffic, stress, and crime**!

**4. Consumption, Saving & The Keynesian Multiplier (k)**
Every extra Naira of income is either **consumed (MPC)** or **saved (MPS)**:
**MPC + MPS = 1** *(where MPC = ΔC/ΔY, MPS = ΔS/ΔY)*
An initial injection (e.g., building a ₦100B railway) triggers rounds of re-spending, growing total national income by a multiple **k**:
**k = 1 ÷ (1 − MPC) = 1 ÷ MPS = ΔY ÷ ΔI**

**Worked Example 1 — GDP, GNP & NNP Calculation**
*Problem:* Country X records: **C = ₦400B, I = ₦150B, G = ₦200B, X = ₦120B, M = ₦70B**. Citizens earned **₦40B** abroad; foreigners earned **₦65B** inside X. Depreciation = **₦30B**. Compute **GDP, GNP, and NNP**.
*Solution:*
1. **GDP** = C + I + G + (X − M) = 400 + 150 + 200 + (120 − 70) = **₦800B**.
2. NFI = ₦40B − ₦65B = **−₦25B** → **GNP** = 800 − 25 = **₦775B**.
3. **NNP** = GNP − Depreciation = 775 − 30 = **₦745B**.

**Worked Example 2 — Multiplier Impact**
*Problem:* If **MPC = 0.8**, how much must government increase spending (**ΔG**) to boost National Income (**ΔY**) by **₦500 billion**?
*Solution:*
1. k = 1 ÷ (1 − 0.8) = 1 ÷ 0.2 = **5**.
2. ΔY = k × ΔG → 500 = 5 × ΔG → **ΔG = ₦100 billion**!`,
    traps: [
      '**Transfer payments** (pensions, scholarships, charity, gifts) are **ALWAYS excluded** from National Income!',
      '**Double counting** occurs if you count **both** intermediate inputs (flour) **and** final goods (bread) — count **value added** only!',
      '**GNP = GDP + Net Factor Income from Abroad**; **NNP = GNP − Depreciation**.',
    ],
  },
};
