import type { AuthoredLesson } from './types.ts';

export const ECONOMICS_LESSONS: Record<string, AuthoredLesson> = {
  'syl-ibass-economics-185': {
    title: 'Economics as a Science: Scarcity, Choice & Opportunity Cost',
    outline: 'Robbins definition, scarcity/choice, opportunity cost, PPC curve',
    body:
      '**Core Definition (Lionel Robbins):** Economics studies human behaviour as a relationship between **unlimited wants (ends)** and **scarce resources (means)** which have **alternative uses**.\n' +
      '• **Scarcity:** Limited supply relative to human wants → forces **Choice** → ranked on a **Scale of Preference** (most urgent first).\n' +
      '• **Opportunity Cost:** The **next best alternative forgone** when making a choice (real cost, NOT money price!). Example: buying a textbook instead of a shirt → opportunity cost = the **shirt**.\n' +
      '• **Production Possibility Curve (PPC):** Shows max output combos of two goods. **Points inside** = inefficient/unemployed; **on curve** = full efficiency; **outside** = unattainable without growth/tech.\n' +
      '• **Microeconomics** (individual households/firms/prices) vs **Macroeconomics** (GDP, inflation, unemployment).',
    traps: ['Opportunity cost is **always the NEXT BEST alternative forgone**, NOT the sum of all unchosen items and NOT the cash spent!'],
  },
  'syl-ibass-economics-186': {
    title: 'Economic Systems (Capitalist, Socialist & Mixed)',
    outline: 'Market vs command vs mixed, 3 basic economic questions',
    body:
      'Every society must answer **What to produce? How to produce? For whom to produce?**\n' +
      '• **Capitalist / Free Market:** Private ownership, price mechanism guides allocation, profit motive, consumer sovereignty. Risk: wide inequality, neglect of public goods.\n' +
      '• **Socialist / Command:** State owns resources & sets plans/quotas (focuses on equity & basic needs). Risk: bureaucracy, zero profit incentive, shortages.\n' +
      '• **Mixed Economy (Nigeria, UK, most nations):** Combines **private sector** (retail, manufacturing) + **public sector** (defence, roads, regulation, welfare) to balance efficiency and fairness.',
    traps: ['In a pure market economy, **price mechanism (demand & supply)** — not a central board — answers the basic economic questions!'],
  },
  'syl-ibass-economics-187': {
    title: 'Methods & Tools of Economic Analysis',
    outline: 'Mean/median/mode, range/variance, bar/pie charts, tables',
    body:
      '• **Mean = Σx / n** (uses all values; sensitive to extreme outliers).\n' +
      '• **Median** = middle value after **sorting**! (Best for skewed income data.)\n' +
      '• **Mode** = most frequent value.\n' +
      '• **Range = Max − Min**. **Pie Chart Angle = (Value / Total) × 360°**.\n' +
      '• **Positive Economics** = objective testable facts ("Higher tax reduces smoking"). **Normative Economics** = value judgements ("Tax *should* be raised").',
    traps: ['ALWAYS sort numbers ascending before picking the **median** — unsorted middle numbers are a classic JAMB trap!'],
  },
  'syl-ibass-economics-188': {
    title: 'The Theory of Demand & Elasticity of Demand',
    outline: 'Law of demand, shift vs movement, PED/YED/XED formulas',
    body:
      '• **Law of Demand:** Other things equal (*ceteris paribus*), lower price → **higher quantity demanded** (downward-sloping curve). Exceptions: **Giffen goods**, ostentatious/Veblen luxury goods.\n' +
      '• **Movement ALONG curve** = caused **only by price of the good itself**. **SHIFT of curve** = caused by income, tastes, population, price of **substitutes/complements**, expectations.\n' +
      '• **Price Elasticity of Demand (PED):** **PED = (%ΔQd) ÷ (%ΔP)**.\n' +
      '  - **|PED| > 1:** Elastic (cut price → **raises total revenue!**).\n' +
      '  - **|PED| < 1:** Inelastic (raise price → **raises total revenue!** e.g., salt, insulin, fuel).\n' +
      '  - **|PED| = 1:** Unitary | **0:** Perfectly inelastic (vertical) | **∞:** Perfectly elastic (horizontal).\n' +
      '• **Cross Elasticity (XED):** Positive = **substitutes** (tea/coffee); Negative = **complements** (car/petrol). **Income Elasticity (YED):** Negative = **inferior good**.',
    traps: ['Price of the good itself causes a **movement along** the demand curve — NEVER a shift!'],
  },
  'syl-ibass-economics-190': {
    title: 'The Theory of Consumer Behaviour (Utility)',
    outline: 'Total vs marginal utility, diminishing MU, equilibrium MU/P',
    body:
      '• **Total Utility (TU):** Total satisfaction from consuming all units. **Marginal Utility (MU):** Extra satisfaction from **one additional unit** (**MU = ΔTU / ΔQ**).\n' +
      '• **Law of Diminishing Marginal Utility:** As you consume more consecutive units, each extra unit gives **less additional satisfaction**. When **MU = 0, TU is at MAXIMUM**! When MU turns negative, TU falls.\n' +
      '• **Consumer Equilibrium:**\n' +
      '  - **One good:** **MU = Price (P)**.\n' +
      '  - **Multiple goods:** **MU₁ / P₁ = MU₂ / P₂ = MU₃ / P₃** (equi-marginal principle!).',
    traps: ['TU stops rising and hits its **PEAK** precisely where **MU = 0** (NOT where MU is max)!'],
  },
  'syl-ibass-economics-191': {
    title: 'The Theory of Supply & Elasticity of Supply',
    outline: 'Law of supply, shifts vs movement, joint/competitive supply, PES',
    body:
      '• **Law of Supply:** Higher price → **higher quantity supplied** (upward-sloping curve).\n' +
      '• **Shift factors:** Input costs, technology, taxes/subsidies, weather (crops), number of sellers, prices of other goods.\n' +
      '• **Joint Supply:** Produced together from one process (beef & hides; palm oil & palm kernel). **Competitive Supply:** Compete for same land/resource (maize vs cassava on same plot).\n' +
      '• **Price Elasticity of Supply (PES) = (%ΔQs) ÷ (%ΔP)** — higher in the **long run** (more time to expand factories/crops!) than short run.',
    traps: ['A government **subsidy** shifts supply **RIGHT (downward)**; an indirect **tax** shifts supply **LEFT (upward)**.'],
  },
  'syl-ibass-economics-192': {
    title: 'Price Determination, Equilibrium & Price Controls',
    outline: 'Market equilibrium, surplus/shortage, price ceiling vs price floor',
    body:
      '• **Market Equilibrium:** Where **Qd = Qs** (intersection of D and S curves) — market clears cleanly!\n' +
      '  - Price **above** equilibrium → **Excess Supply (Surplus)** → pushes price down.\n' +
      '  - Price **below** equilibrium → **Excess Demand (Shortage)** → pushes price up.\n' +
      '• **Maximum Price Control (Price Ceiling — e.g., rent cap):** Set **BELOW equilibrium** to help poor buyers → causes **shortages, queues, black markets**!\n' +
      '• **Minimum Price Control (Price Floor — e.g., minimum wage, farm support):** Set **ABOVE equilibrium** to protect sellers/workers → causes **surplus / unemployment**!',
    traps: ['A **binding price ceiling** is set **BELOW** equilibrium (causes shortage); a **binding price floor** is set **ABOVE** equilibrium (causes surplus)!'],
  },
  'syl-ibass-economics-193': {
    title: 'The Theory of Production & Diminishing Returns',
    outline: 'Factors of production, TP/AP/MP, diminishing returns, scale',
    body:
      '• **Factors & Rewards:** **Land → Rent** | **Labour → Wages** | **Capital → Interest** | **Entrepreneur → Profit**.\n' +
      '• **Short Run** (at least one fixed factor, e.g., land) vs **Long Run** (ALL factors variable).\n' +
      '• **Law of Diminishing Returns (Short Run):** Adding extra units of a variable factor (labour) to a fixed factor (land) eventually causes **Marginal Product (MP) to fall** (and **AP peaks where MP = AP**!).\n' +
      '• **Economies of Scale (Long Run):** Falling average cost as firm expands (**internal**: bulk buying, specialization, technical, financial; **external**: skilled local labour pool, infrastructure).',
    traps: ['**Diminishing returns** is strictly a **short-run** law (requires at least one fixed input); **returns to scale** is **long-run**!'],
  },
  'syl-ibass-economics-194': {
    title: 'Theory of Costs, Revenue & Profit Maximization',
    outline: 'FC/VC/TC/AC/MC, TR/AR/MR, profit maximization MC = MR',
    body:
      '• **TC = FC + VC** | **AC = TC / Q = AFC + AVC** | **MC = ΔTC / ΔQ**.\n' +
      '• **AFC** slopes continuously down (rectangular hyperbola). **MC cuts both AC and AVC at their MINIMUM points!**\n' +
      '• **Revenue:** **TR = P × Q** | **AR = TR / Q (= Price!)** | **MR = ΔTR / ΔQ**.\n' +
      '• **Universal Profit-Maximization Rule:** Produce where **MC = MR** (and MC is rising!). Profit = **TR − TC**. Short-run shutdown happens if **P < AVC**.',
    traps: ['**MC** cuts **AC** at AC’s **lowest (minimum) point** — never to the left or right!'],
  },
  'syl-ibass-economics-195': {
    title: 'Market Structures (Perfect Competition, Monopoly, Oligopoly)',
    outline: 'Perfect vs monopoly vs monopolistic vs oligopoly, price discrimination',
    body:
      '• **Perfect Competition:** Many small firms, **identical (homogeneous) products**, **free entry/exit**, price **takers** (**P = AR = MR**). Long run = **normal profit only**!\n' +
      '• **Monopoly:** **One seller**, no close substitutes, **high barriers to entry** (patents, natural monopoly, sole resource), price **maker** (**P > MR**). Can earn **supernormal profits** long-run and practice **price discrimination** (separate markets, different elasticities, no resale).\n' +
      '• **Monopolistic Competition:** Many sellers, **differentiated products** (brands/ads — hair salons, fast food), easy entry.\n' +
      '• **Oligopoly:** **Few dominant firms** (telecoms: MTN/Airtel/Glo, cement, airlines) — interdependent pricing, **kinked demand**, cartels (OPEC).',
    traps: ['In **perfect competition**, **P = AR = MR** (horizontal line). In **monopoly**, **AR > MR** (both slope down!).'],
  },
  'syl-ibass-economics-196': {
    title: 'National Income Accounting & Multiplier',
    outline: 'GDP vs GNP, NNP, C+I+G+(X−M), multiplier k = 1/(1−MPC)',
    body:
      '• **GDP** = output produced **within a country’s borders** (by anyone). **GNP = GDP + Net Factor Income from Abroad** (by **citizens** anywhere!).\n' +
      '• **NNP = GNP − Depreciation**. **Per Capita Income = National Income ÷ Population**.\n' +
      '• **Three Methods:** Output (avoid **double counting** — count *value added* only!), Income (rent+wages+interest+profit), **Expenditure: Y = C + I + G + (X − M)**.\n' +
      '• **Keynesian Multiplier:** **k = 1 / (1 − MPC) = 1 / MPS** (**MPC + MPS = 1**!). Example: MPC = 0.8 → k = 1/0.2 = **5** → ₦10m extra investment raises Y by **₦50m**!',
    traps: ['Exclude **transfer payments** (pensions, pocket money, student grants) and **second-hand sales** from GDP!'],
  },
  'syl-ibass-economics-198': {
    title: 'Money, Banking, Central Bank & Inflation',
    outline: 'Functions of money, CBN tools (OMO/CRR/bank rate), inflation types',
    body:
      '• **Functions of Money:** Medium of exchange, measure of value/unit of account, store of value, standard of deferred payment.\n' +
      '• **Commercial Banks** accept deposits, lend, create **credit** (**Multiplier = 1 / Cash Reserve Ratio**!).\n' +
      '• **Central Bank of Nigeria (CBN) Monetary Policy Tools:**\n' +
      '  - **To fight INFLATION (tighten money):** **SELL securities (OMO)**, **raise Bank/MPR Rate**, **raise Cash Reserve Ratio (CRR)**.\n' +
      '  - **To fight RECESSION (expand money):** **BUY securities (OMO)**, lower MPR, lower CRR.\n' +
      '• **Inflation Types:** **Demand-pull** ("too much money chasing too few goods") vs **Cost-push** (rising fuel, wages, raw materials).',
    traps: ['To curb inflation, CBN **SELLS** treasury bills/bonds in **OMO** (soaking cash *out* of banks!), NOT buys!'],
  },
  'syl-ibass-economics-199': {
    title: 'Public Finance: Taxation, Budget & National Debt',
    outline: 'Direct vs indirect tax, progressive/regressive, surplus/deficit budget',
    body:
      '• **Direct Taxes** (burden **cannot** be shifted: income tax, company tax, capital gains). **Indirect Taxes** (burden **can** be shifted: **VAT, excise duties, import tariffs**).\n' +
      '• **Progressive** (higher % rate as income rises — PAYE!), **Proportional** (flat %), **Regressive** (takes higher % from the poor — VAT!).\n' +
      '• **Budget:** **Surplus** (Revenue > Spending — curbs inflation); **Deficit** (Spending > Revenue — stimulates growth/fights recession); **Balanced** (equal).',
    traps: ['Sales tax / **VAT** is **regressive** in impact because low-income earners spend a larger share of their income on basic taxed goods!'],
  },
  'syl-ibass-economics-200': {
    title: 'Economic Growth vs Economic Development',
    outline: 'GDP rise vs living standards, HDI, obstacles in developing nations',
    body:
      '• **Economic Growth:** **Quantitative** rise in real GDP / national output.\n' +
      '• **Economic Development:** **Qualitative** improvement in living standards — health, literacy, life expectancy, equity, infrastructure (**measured by HDI**!). Growth can occur *without* development if oil wealth stays concentrated among elites!',
    traps: ['**Growth** = more output (quantity). **Development** = better human welfare (quality + growth!).'],
  },
  'syl-ibass-economics-201': {
    title: 'Agriculture in Nigeria',
    outline: 'Subsistence vs commercial, roles, challenges, farm finance',
    body:
      '**Roles of Agriculture:** Food supply, employment (~largest rural employer), raw materials for industry (cocoa, cotton, palm oil), foreign exchange earnings, rural income.\n' +
      '**Key Challenges:** Small fragmented plots, land tenure laws, poor storage/post-harvest loss, poor feeder roads, crude tools, limited cheap credit, climate shifts.\n' +
      '**Policies:** Anchor Borrowers, Bank of Agriculture, River Basin Authorities, improved seeds/irrigation.',
    traps: ['Nigeria’s major pre-oil export crops were **Cocoa (West), Groundnuts (North), Palm Oil/Kernel (East), and Rubber (Mid-West)**.'],
  },
  'syl-ibass-economics-202': {
    title: 'Industry & Industrialization in Nigeria',
    outline: 'Plant/firm/industry, localization factors, import substitution',
    body:
      '• **Plant** (single factory) → **Firm** (single business unit, may own many plants) → **Industry** (all firms making the same product, e.g., Cement industry).\n' +
      '• **Location Factors:** Nearness to raw materials (cement near limestone), power, market, transport, skilled labour, water.\n' +
      '• **Strategies:** **Import Substitution** (make locally what was imported — saves forex) vs **Export Promotion** (manufacture for global markets).',
    traps: ['Bulky **weight-losing** raw materials (limestone → cement, sugarcane → sugar) pull factories **near the raw material**!'],
  },
  'syl-ibass-economics-203': {
    title: 'Natural Resources & The Nigerian Economy',
    outline: 'Oil dependence, Dutch disease, diversification, solid minerals',
    body:
      'Nigeria possesses **crude oil & gas**, coal (Enugu), tin/columbite (Jos), iron ore (Itakpe), limestone, gold, plus rich arable land.\n' +
      '**Dutch Disease / Oil Over-Dependence:** Heavy crude oil revenue weakened agriculture and manufacturing, leaving government budgets vulnerable to global oil price crashes.\n' +
      '**Solution:** Economic diversification into agro-processing, solid minerals, tech/services, and reliable power.',
    traps: ['Oil boom shocks hurt non-oil exports because high oil inflows can make local agriculture less competitive (**Dutch disease**).'],
  },
  'syl-ibass-economics-204': {
    title: 'Business Organizations (Ownership & Liability)',
    outline: 'Sole trader, partnership, LLC/PLC, cooperatives, public corporations',
    body:
      '• **Sole Proprietorship:** 1 owner, fast decisions, **unlimited liability**, limited capital.\n' +
      '• **Partnership:** 2–20 partners (max 10 banking historically); **unlimited liability** (general partner); Deed of Partnership.\n' +
      '• **Private Limited Co. (Ltd):** 2–50 shareholders, shares **NOT** traded publicly, **limited liability**.\n' +
      '• **Public Limited Co. (Plc):** Min 7 (no max), sells shares on **Stock Exchange**, **limited liability**, separate legal entity!\n' +
      '• **Co-operative Society:** Voluntary, **1 member = 1 vote**, shares profits as *patronage dividend*.',
    traps: ['**Limited liability** means shareholders can only lose the **amount invested in shares** — their personal houses/cars are safe!'],
  },
  'syl-ibass-economics-205': {
    title: 'Population Theories & Dynamics',
    outline: 'Malthusian theory, optimum population, dependency ratio, census',
    body:
      '• **Malthusian Theory (Thomas Malthus):** Population grows **geometrically (1, 2, 4, 8…)** while food grows **arithmetically (1, 2, 3, 4…)** → leads to famine/disease unless checked (*preventive*: delayed marriage, family planning; *positive*: wars, epidemics). Criticized for ignoring **technology & fertilizers**!\n' +
      '• **Optimum Population:** Exact size maximizing **income per head** given current resources & tech.\n' +
      '• **Dependency Ratio = [(0–14 + 65+) ÷ (15–64)] × 100**. High ratio strains taxes & education budgets.',
    traps: ['**Geometric** = multiplying (2, 4, 8, 16); **Arithmetic** = adding (2, 4, 6, 8).'],
  },
  'syl-ibass-economics-206': {
    title: 'International Trade, Comparative Advantage & BOP',
    outline: 'Absolute vs comparative advantage, terms of trade, Balance of Payments',
    body:
      '• **Comparative Advantage (David Ricardo):** Even if one country is better at *both* goods, trade still benefits BOTH when each specializes in the good with the **LOWER opportunity cost**!\n' +
      '• **Terms of Trade (TOT) = (Export Price Index ÷ Import Price Index) × 100** (>100 = favourable).\n' +
      '• **Balance of Trade** (visible **goods** only) vs **Balance of Payments (BOP)** (**ALL** transactions: Current account [goods + services + transfers] + Capital/Financial account).\n' +
      '• **Trade Barriers:** Tariffs (tax), Quotas (quantity cap), Embargo (ban), Subsidies, Devaluation.',
    traps: ['**Devaluation** makes a country’s **exports cheaper** to foreigners and **imports more expensive** domestically!'],
  },
  'syl-ibass-economics-207': {
    title: 'International Economic Organizations',
    outline: 'IMF, World Bank, WTO, OPEC, AfDB, ECOWAS',
    body:
      '• **IMF:** Short-term **Balance of Payments** support & exchange-rate stability.\n' +
      '• **World Bank (IBRD):** **Long-term development loans** (roads, dams, schools, power).\n' +
      '• **WTO (World Trade Organization):** Promotes free global trade & settles tariff disputes.\n' +
      '• **OPEC:** Coordinates oil output/prices of petroleum-exporting nations (incl. Nigeria).\n' +
      '• **AfDB (African Development Bank):** Finances African infrastructure & poverty reduction.',
    traps: ['**IMF** = short-term Balance of Payments rescue; **World Bank** = long-term infrastructure & development loans!'],
  },
  'syl-ibass-economics-208': {
    title: 'Factors of Production & Their Theories',
    outline: 'Land/labour/capital/entrepreneur, mobility, division of labour, rent',
    body:
      '• **Land:** Fixed total supply (zero cost of production) → earns **Economic Rent**.\n' +
      '• **Labour:** Mental/physical human effort → earns **Wages**. **Division of Labour (Adam Smith)** boosts productivity via specialization (pros: speed, skill; cons: monotony, risk of redundancy).\n' +
      '• **Capital:** Man-made aids to further production (machines, buildings — *NOT* raw cash alone!) → earns **Interest**.\n' +
      '• **Entrepreneur:** Bears **non-insurable risk**, organizes other factors, innovates → earns **Profit**.',
    traps: ['In Economics, **land** is **geographically immobile** (cannot move Lagos to Kano) yet **occupationally mobile** (can switch from farming to building)!'],
  },
};
