import type { AuthoredLesson } from './types.ts';

export const ECONOMICS_PART_2A: Record<string, AuthoredLesson> = {
  'syl-ibass-economics-198': {
    title: 'Money, Banking, Central Bank & Inflation',
    outline: 'Money functions, CBN tools, deposit multiplier, inflation types',
    body: `**1. Money Supply & Credit Creation**
Money solves barter’s double coincidence of wants by serving as **(1) Medium of exchange, (2) Unit of account, (3) Store of value, and (4) Standard of deferred payment**. Economists split money supply into **Narrow Money (M1)** (*notes/coins + demand deposits*) and **Broad Money (M2)** (*M1 + savings & time deposits*).

**Commercial Bank Credit Creation:** Banks keep only a small fraction (**Cash Reserve Ratio, r**) of deposits as reserves and lend out the rest — multiplying initial cash deposits throughout the banking system!
**Deposit Multiplier = 1 ÷ r** | **Maximum Total Deposits = Initial Deposit × (1 ÷ r)**
*(Limits on creation: high reserve ratio, public hoarding cash, lack of creditworthy borrowers, CBN tightening!)*

**2. Central Bank Monetary Policy Tools (CBN)**
The CBN adjusts **interest rates and money supply** to fight inflation or stimulate growth:
| Tool | To **FIGHT INFLATION** (Contractionary) | To **FIGHT RECESSION** (Expansionary) |
|---|---|---|
| **MPR / Bank Rate** | **RAISE** MPR (loans dearer!) | **LOWER** MPR (loans cheaper!) |
| **OMO (Treasury Bills/Bonds)** | **SELL** bonds (drains cash out of banks!) | **BUY** bonds (injects cash into banks!) |
| **Cash Reserve Ratio (CRR)** | **RAISE** CRR (locks more cash at CBN!) | **LOWER** CRR |
| **Moral Suasion & Directives** | Urge/restrict banks to cut lending | Encourage lending to priority sectors |

**3. Inflation — Causes, Types & Winners/Losers**
**Inflation** is a **persistent, sustained rise in the general price level**, steadily eroding the purchasing power of money!
• **Demand-Pull Inflation:** Aggregate demand exceeds supply (*"too much money chasing too few goods"* — excess government deficit printing, booming wages!).
• **Cost-Push Inflation:** Rising production costs force prices up (fuel subsidy removal, Naira depreciation raising import costs, wage-price spirals, electricity hikes!).
• **Types by Speed:** *Creeping* (1–5% mild), *Galloping/Running* (double/triple digits), *Hyperinflation* (>50%/month — currency collapses, e.g., Zimbabwe 2008!).
• **Redistributive Effects:**
  – **LOSERS:** **Fixed-income earners** (salaried workers, pensioners), **creditors/lenders** (repaid in weaker money!), **cash savers**, **exporters** (local goods grow dearer abroad!).
  – **WINNERS:** **Debtors/borrowers** (repay old loans with cheaper Naira!), **shareholders/real-estate/gold owners**, **flexible-price traders**!

*(**Deflation** = falling general price level — helps creditors/fixed earners, hurts borrowers & causes unemployment!)*

**Worked Example 1 — Deposit Credit Creation**
*Problem:* If **Cash Reserve Ratio = 20% (0.20)** and a customer deposits **₦500,000** cash into a bank, compute the maximum total deposits and new credit created.
*Solution:*
1. Multiplier = 1 ÷ 0.20 = **5**.
2. **Maximum total deposits** = ₦500,000 × 5 = **₦2,500,000**.
3. **New credit (loans) created** = ₦2,500,000 − ₦500,000 = **₦2,000,000**.

**Worked Example 2 — Picking CBN Policy Against Inflation**
*Problem:* Inflation surges to 30%. Which Open Market Operation (**OMO**) should the CBN perform?
*Solution:*
1. **SELL government securities/treasury bills** to banks and the public — absorbing excess Naira out of circulation to cool spending!`,
    traps: [
      'To **FIGHT inflation**, CBN **SELLS bonds (OMO)**, **RAISES MPR**, and **RAISES CRR** — do NOT reverse buy/sell!',
      '**Inflation hurts LENDERS/CREDITORS and fixed-salary earners**, while **helping DEBTORS/BORROWERS**!',
      'A one-time jump in petrol price is **NOT** by itself inflation unless it triggers a **persistent general rise** across goods.',
    ],
  },

  'syl-ibass-economics-199': {
    title: 'Public Finance: Taxation, Budget & National Debt',
    outline: 'Direct/indirect, progressive/regressive, fiscal policy, deficit',
    body: `**1. Meaning & Canons of Good Taxation (Adam Smith)**
**Public Finance** studies how government raises revenue (taxes, oil royalties, loans, fees) and spends it (*recurrent* vs *capital*). **Adam Smith’s Four Classic Canons of Taxation:**
1. **Equity (Fairness):** Tax according to **ability to pay**!
2. **Certainty:** Taxpayers must know **exact amount, timing, and method** — no arbitrary harassment!
3. **Convenience:** Collected at the easiest time/place (e.g., **PAYE** deducted monthly at payday!).
4. **Economy:** Administrative collection cost must be **tiny** compared to tax revenue raised!

**2. Direct vs Indirect Taxes**
• **Direct Taxes** (*impact & incidence fall on the **SAME person** — **CANNOT be shifted**!*): **Personal Income Tax / PAYE**, **Company Income Tax (CIT)**, **Capital Gains Tax**, **Petroleum Profit Tax (PPT)**, **Inheritance/Estate Tax**. *(Usually progressive & equitable, though easier to resent/evade!)*
• **Indirect Taxes** (*incidence **CAN be shifted forward** to final buyers via higher prices!*): **Value Added Tax (VAT — 7.5% in Nigeria!)**, **Excise Duty** (local alcohol/tobacco/soda!), **Customs/Import Tariffs** (*ad valorem* = % of value; *specific* = flat Naira per unit!). *(Easy to collect, hard to evade, but often **regressive**!)*

**3. Progressive, Proportional & Regressive Systems**
• **Progressive Tax:** Tax **% rate RISES** as income rises (e.g., PAYE: 7% → 24%) — **reduces income inequality!**
• **Proportional (Flat) Tax:** **Same % rate** paid by rich and poor alike (e.g., flat 30% CIT).
• **Regressive Tax:** Effective **% burden FALLS** as income rises — **hits the POOR hardest!** (e.g., **VAT** on bread/soap or flat poll tax: a ₦750 VAT is 7.5% of a ₦10k meal, negligible for a billionaire!).

**4. Government Budget & Fiscal Policy**
A **budget** estimates annual government revenue and spending:
• **Budget Surplus (Revenue > Expenditure):** **Contractionary Fiscal Policy** — **fights INFLATION** by cooling demand!
• **Balanced Budget (Revenue = Expenditure):** Neutral stance.
• **Budget Deficit (Revenue < Expenditure):** **Expansionary Fiscal Policy** — **fights RECESSION & unemployment**! Financed via **domestic bonds/Treasury bills**, **foreign loans/Eurobonds**, or *printing money* (**risks inflation!**).

**Worked Example 1 — Progressive vs Regressive Check**
*Problem:* Worker A earns **₦100,000/month** and pays **₦5,000** VAT on groceries. Worker B earns **₦1,000,000/month** and also pays **₦5,000** VAT on identical groceries. Calculate each worker’s tax burden % and classify the tax.
*Solution:*
1. Worker A: 5,000 ÷ 100,000 = **5.0% of income**.
2. Worker B: 5,000 ÷ 1,000,000 = **0.5% of income**.
3. Since the poor worker pays a **HIGHER percentage**, **VAT behaves REGRESSIVELY**!

**Worked Example 2 — Expansionary Fiscal Action**
*Problem:* An economy sinks into severe depression with 25% unemployment. Suggest two fiscal policy measures.
*Solution:*
1. **Increase government capital spending** (roads, schools, power — triggers the multiplier!).
2. **Cut direct/indirect taxes** so households keep more disposable income to spend!`,
    traps: [
      '**VAT, Excise Duty, and Import Tariffs** are **INDIRECT taxes** (burden shifted to consumers, often **regressive**); **PAYE & CIT** are **DIRECT taxes**!',
      'To **FIGHT inflation**, run a **budget surplus** (raise taxes, cut spending); to **FIGHT recession**, run a **budget deficit**!',
      'Remember **Tax Incidence** = **who ultimately bears the final burden** after shifting!',
    ],
  },

  'syl-ibass-economics-200': {
    title: 'Economic Growth vs Economic Development',
    outline: 'GDP rise vs living standards, HDI, LDC characteristics',
    body: `**1. Economic Growth vs Economic Development (Classic Contrast!)**
• **Economic Growth:** Strictly a **quantitative increase in a country’s real output (Real GDP or GDP per capita)** over a period of time. *(Measured purely by numbers — output up +5%!)*
• **Economic Development:** A much broader **qualitative AND quantitative transformation** combining sustained economic growth **with real improvements in citizens' living standards** — better healthcare, quality schools, higher literacy, longer life expectancy, falling poverty, lower inequality, modern infrastructure, democratic institutions, and environmental sustainability!

> **Golden Exam Insight:** *Can a nation have Economic Growth **WITHOUT** Economic Development?* **YES!** During an oil boom, Nigeria’s GDP jumped sharply, yet if oil wealth enriches a tiny elite while schools, clinics, roads, and poverty stay bleak, that is **growth without development**!

**2. Measuring Development — The Human Development Index (HDI)**
Created by the **United Nations (UNDP)** to go beyond narrow GDP, **HDI** scores nations from **0 to 1** across **THREE equal dimensions**:
1. **Health / Longevity:** Life expectancy at birth.
2. **Education / Knowledge:** Mean & expected years of schooling.
3. **Standard of Living:** Gross National Income (**GNI**) per capita (adjusted for purchasing power!).

**3. Common Characteristics of Developing Countries (LDCs)**
1. **Low per-capita income** and widespread absolute poverty.
2. **Heavy reliance on primary exports** (*crude oil, cocoa, raw minerals* with volatile prices & low value-addition!).
3. **High population growth rate** and high youthful dependency ratio.
4. **Severe infrastructure deficits** (erratic power, bad roads, weak rail/internet).
5. **High unemployment and underemployment** (*huge informal sector!*).
6. **Low savings & capital formation** (*vicious circle of poverty:* low income → low savings → low investment → low productivity → low income!).
7. **Poor health/education indicators**, brain drain, technological lag, and weak institutions/corruption.

**4. Strategies to Accelerate Development**
Diversify beyond single raw commodities (**agro-processing, manufacturing, tech!**), invest heavily in **human capital** (schools & clinics), build reliable **power & transport**, fight corruption, strengthen tax/legal institutions, control rapid population growth, and encourage domestic savings + productive **FDI**.

**Worked Example 1 — Explaining the Vicious Circle of Poverty**
*Problem:* Trace the **four-step vicious circle of poverty** blocking capital formation in low-income nations.
*Solution:*
1. **Low income** → **Low saving** → **Low investment** → **Low productivity / output** → back to **Low income**!

**Worked Example 2 — HDI vs GDP**
*Problem:* Country A and Country B have identical GDP per capita of $4,000, yet Country A has 74-year life expectancy and 96% literacy vs 56 years and 58% literacy in Country B. Which ranks higher on HDI?
*Solution:*
1. **Country A** — because **HDI combines income WITH health (life expectancy) and education**, not income alone!`,
    traps: [
      '**Economic Growth** = **quantitative rise in Real GDP**; **Economic Development** = **growth + broad improvement in living standards, health, education & equity**!',
      'The **three pillars of HDI** are **Life Expectancy, Education, and GNI per capita** (NOT unemployment or inflation!).',
    ],
  },

  'syl-ibass-economics-201': {
    title: 'Agriculture in Nigeria',
    outline: 'Roles, peasant vs plantation, marketing boards, problems & policies',
    body: `**1. Strategic Roles of Agriculture in Nigeria’s Economy**
Before crude oil boomed in the 1970s, **agriculture was the backbone of Nigeria** (groundnut pyramids in Kano, cocoa in the West, oil palm & rubber in the East/Mid-West!). Even today it remains vital for:
1. **Food Security:** Feeds over 220 million citizens (yam, cassava, rice, maize, millet, beans, livestock, fish!).
2. **Employment Generation:** Employs the **largest share of rural Nigerians** (peasant smallholders!).
3. **Industrial Raw Materials:** Supplies cotton (textiles), cocoa (beverages), oil palm (soap/cooking oil), hides (leather), rubber (tyres), tomatoes/fruit (canning).
4. **Foreign Exchange & Tax Revenue:** Non-oil export crops (**cocoa, sesame, cashew, ginger, hibiscus**) diversify dollar earnings away from oil!
5. **Market for Manufactured Goods:** Farmers buy fertilisers, sprayers, cutlasses, tractors, and fuel!

**2. Systems of Farming**
• **Peasant (Subsistence) Farming:** Small fragmented plots (<2 ha), family labour, rudimentary **hoes & cutlasses**, mixed cropping, aimed mostly at feeding the household (*dominant in Nigeria!*).
• **Plantation / Commercial Farming:** Huge contiguous estates, hired labour, tractors/irrigation, monoculture **cash crops** (rubber, oil palm, tea, sugar) for industry and export!
• **Cooperative Farming:** Smallholders pool land, tractors, storage, and marketing to cut costs.

**3. Structural Problems Facing Nigerian Agriculture**
• **Fragmented Land Tenure:** Communal inheritance splits land into tiny strips too small for tractors.
• **Outdated Technology & Rain-Fed Risk:** Heavy reliance on unreliable rainfall instead of irrigation, and hoes instead of mechanisation.
• **Massive Post-Harvest Losses (30–40%!):** Lack of **silos, cold rooms, processing plants**, and rural **feeder roads**!
• **Inadequate Credit & High Interest:** Small farmers lack collateral for bank loans.
• **Pests, Diseases, Insecurity & Rural–Urban Drift:** Youth abandon farms for city jobs; herder–farmer clashes disrupt Middle Belt food belts!

**4. Agricultural Policies & Marketing Boards**
• **Marketing Boards (Pre-1986):** Government monopsony boards that bought export crops at **fixed guaranteed producer prices** to stabilise farmer income, grade quality, and fund research. *Major criticism:* paid farmers *below world prices*, effectively **taxing poor farmers heavily** (abolished under **SAP in 1986**!).
• **Major Programmes:** **OFN — Operation Feed the Nation (1976)**, **Green Revolution (1980)**, **RBDAs** (River Basin Development Authorities — irrigation!), **ADPs** (Agricultural Development Programmes — extension!), **Land Use Act (1978)** (vests land in state governors), **Anchor Borrowers’ Programme (CBN)**.

**Worked Example 1 — Why Post-Harvest Losses Hurt Consumers**
*Problem:* If 35% of Nigerian tomatoes rot on rural roads between Kano and Lagos, explain the impact on market **supply and price**.
*Solution:*
1. Available market **supply shifts LEFT**, sharply **raising retail prices** for urban shoppers while **reducing farmers’ cash earnings**!

**Worked Example 2 — Criticising Marketing Boards**
*Problem:* State one strength and one major flaw of historic West African Marketing Boards.
*Solution:*
1. **Strength:** Shielded farmers from sudden seasonal world-price crashes and standardised export grading.
2. **Flaw:** Paid farmers far below world market prices (acting as a hidden heavy tax that discouraged planting!).`,
    traps: [
      '**Operation Feed the Nation (OFN)** began in **1976** (Obasanjo); **Green Revolution** began in **1980** (Shagari); **Land Use Act** in **1978**!',
      'Historically, **Marketing Boards** stabilised prices **but** discouraged long-term expansion by paying farmers *less than world prices*.',
    ],
  },

  'syl-ibass-economics-202': {
    title: 'Industry & Industrialization in Nigeria',
    outline: 'Location factors, import substitution vs export, localisation',
    body: `**1. Meaning & Types of Industrialisation**
**Industrialisation** is the deliberate transformation of an economy from primary farming/raw-material extraction toward **large-scale manufacturing, processing, energy, and construction**. It creates higher-wage jobs, adds value to raw crops/minerals, stabilises export earnings, reduces dependence on imports, and stimulates technology!
• *Light / Consumer-goods industries:* Bakeries, breweries, textiles, soap, footwear.
• *Heavy / Capital-goods industries:* Steel mills, refineries, cement plants, car assembly, petrochemicals.

**2. Factors Determining Location of an Industry**
Firms choose sites that **minimise total production + transport costs**:
1. **Proximity to Raw Materials:** Crucial for **weight-losing, bulky, or perishable** inputs — e.g., **cement factories sit right on limestone deposits** (Obajana, Ewekoro, Ashaka!), sugar mills beside cane fields, sawmills in forests!
2. **Proximity to Market:** Crucial for **bulky, fragile, or weight-gaining** finished goods — e.g., **breweries, soft-drink bottling, bakeries, furniture** sit near dense cities!
3. **Power & Water Supply:** Aluminium smelters and refineries demand massive steady electricity and cooling water!
4. **Transport Routes & Seaports:** Highways, rail, and ports (Lagos/Port Harcourt) slash import/export freight costs.
5. **Labour Supply:** Tech/pharma hubs need skilled engineers; textiles seek plentiful affordable labour.
6. **Government Policy:** **Tax holidays, Industrial Estates, Free Trade / Export Processing Zones (EPZs — e.g., Lekki, Calabar!)**, and regional equity policies!

**3. Localisation of Industry (Clustering)**
**Localisation** means **many firms belonging to the SAME industry clustering in ONE geographical region** — e.g., **Aba (leather shoes & garments)**, **Kano (textiles & tanneries)**, **Nnewi (auto parts)**, **Agbara/Ikeja (manufacturing)**.
• *Advantages:* Creates **external economies of scale** (specialist repair shops, skilled worker pool, shared power/roads, reputation attracting buyers!).
• *Disadvantages:* **Traffic congestion, pollution, soaring rent/wages, urban slums, and total regional collapse** if that single industry fails!

**4. Industrialisation Strategies**
• **Import Substitution (ISI):** Protecting infant local factories (tariffs/quotas) to **produce locally what used to be imported** (soap, flour, soft drinks). *Risk:* high prices & low quality if shielded forever!
• **Export Promotion:** Manufacturing competitive goods **for global export** to earn huge foreign exchange (South Korea, China, Vietnam model!).
• **Agro-Allied / Resource-Based Strategy:** Processing local cocoa, tomatoes, rubber, gas, and leather before export!

**Worked Example 1 — Raw-Material vs Market Orientation**
*Problem:* Explain why a **cement factory** locates near remote **limestone quarries**, whereas a **soft-drink bottling plant** locates inside **Lagos/Kano cities**.
*Solution:*
1. **Cement:** Raw limestone is **very heavy and weight-losing** — cheaper to haul bagged cement than mountains of rock!
2. **Soft drinks:** Water (85%+ of volume!) is added at the plant (**weight-gaining**) and glass bottles break easily — cheaper to bottle right beside urban buyers!

**Worked Example 2 — Spotting Localisation Risks**
*Problem:* Give one major economic danger when an entire city depends 80% on one localised industry.
*Solution:*
1. **Structural unemployment risk:** If demand drops or cheap imports replace that single industry, the **entire town suffers mass layoffs simultaneously**!`,
    traps: [
      '**Location of industry** = factors guiding **where a single factory sits**; **Localisation of industry** = **clustering of MANY rival firms in the same industry in one town**!',
      '**Weight-losing raw materials** (limestone, iron ore, cane) pull factories to the **source**; **weight-gaining/fragile products** (drinks, bread) pull them to the **market**!',
    ],
  },
};
