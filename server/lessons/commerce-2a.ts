import type { AuthoredLesson } from './types.ts';

export const COMMERCE_PART_2A: Record<string, AuthoredLesson> = {
  'syl-ibass-commerce-335': {
    title: 'Transportation Modes & Documents',
    outline: 'Land/rail/water/air/pipeline, Bill of Lading, Airway Bill',
    body: `**1. Meaning and Importance of Transportation**
**Transportation** is the physical movement of people, raw materials, and finished goods from one place to another. It solves the **place barrier** in commerce, links factories to raw materials, expands market size (enabling mass production!), encourages geographical specialisation, raises land value, and helps prevent regional food shortages and price spikes.

**2. Five Major Modes of Transport Compared**
| Mode | Best Suited For | Key Advantage | Key Limitation |
|---|---|---|---|
| **Road** (cars, trucks, buses) | Short/medium trips, retail delivery | **Best door-to-door flexibility**, no fixed timetable | Traffic jams, accidents, high cost per tonne long-haul |
| **Rail** (trains) | **Heavy, bulky land cargo** (cement, coal, grains) | **Cheapest per tonne** for long land hauls; fixed reliable timetable | **Inflexible fixed track**, cannot deliver door-to-door |
| **Water / Sea** (ships, barges) | **Huge international cargo** (containers, cars, oil) | **Cheapest overall** for massive bulk freight globally | **Very slow**, port congestion, weather delays |
| **Air** (cargo & passenger planes) | **Urgent, light, fragile, high-value, perishable** goods (flowers, diamonds, drugs) | **Fastest mode** across continents; low theft/damage | **Most expensive**, strict weight limits |
| **Pipeline** | **Continuous liquid & gas flow** (crude oil, gas, water) | **24/7 uninterrupted flow**, low operating labour | Very high build cost, **single-commodity, vandalism/theft risk** |

**3. Factors Governing Choice of Transport Mode**
A trader chooses a mode based on **nature of goods** (*perishable → air; heavy/bulky → rail/sea*), **urgency/speed**, **distance**, **cost/freight charge**, **weight and volume**, **value/fragility**, and **route availability**.

**4. Key Transport & Shipping Documents (Heavily Tested!)**
• **Bill of Lading (Sea Freight):** The most important ocean shipping document! It serves **THREE vital legal functions**:
  1. **Receipt** for goods loaded on board the ship (clean = good order; dirty/foul = damaged!).
  2. **Contract of carriage** between shipper and shipping line.
  3. **DOCUMENT OF TITLE (Negotiable!)** — whoever holds the endorsed Bill of Lading **legally owns the goods** and can claim them at port OR sell/pledge them while still at sea!
• **Airway Bill (Air Freight):** Serves as a receipt and contract of carriage — **crucial difference: it is NOT a document of title** (non-negotiable!).
• **Charter Party:** Written contract for **hiring an entire ship** (*Voyage Charter* = one specific trip; *Time Charter* = fixed period like 6 months!).
• **Ship’s Manifest:** Complete inventory of ALL cargo, passengers, and crew on board for customs inspection.
• **Consignment Note:** Road/rail receipt signed when handing goods to a hired carrier (*Haulier*).
• **Demurrage:** Penalty fee charged when a ship/container sits idle at port beyond allowed free loading/unloading days!

**Worked Example 1 — Choosing Transport Modes**
*Problem:* Select the most suitable mode for: (a) shipping 50,000 tonnes of coal from Enugu to Port Harcourt, (b) flying fresh cut roses from Nairobi to London, (c) pumping natural gas continuously from Bayelsa to Lagos.
*Solution:*
1. **(a) Coal:** **Rail** (cheapest for heavy bulky land cargo!).
2. **(b) Fresh roses:** **Air** (fastest — prevents wilting!).
3. **(c) Natural gas:** **Pipeline** (continuous 24/7 safe gas transport!).

**Worked Example 2 — Bill of Lading vs Airway Bill**
*Problem:* State the single most important legal difference between a Bill of Lading and an Airway Bill.
*Solution:*
1. A **Bill of Lading IS a negotiable document of title** (transfers legal ownership of cargo while in transit). An **Airway Bill is NOT a document of title** (goods go strictly to the named consignee).`,
    traps: [
      '**Bill of Lading** = **Document of Title (negotiable!)**; **Airway Bill** = **NOT a document of title**!',
      '**Pipeline** moves ONLY liquids and gases — high initial cost, vulnerable to **vandalism/bunkering** in Nigeria.',
      '**Demurrage** is a **delay penalty** paid for keeping a ship or rail wagon past the agreed loading/unloading deadline.',
    ],
  },

  'syl-ibass-commerce-336': {
    title: 'Warehousing Types & Importance',
    outline: 'Private, public, bonded, state, functions',
    body: `**1. Meaning and Commercial Importance**
**Warehousing** is the organised **storage of raw materials, work-in-progress, or finished goods safely until they are demanded** for production or consumption. It directly solves the **time barrier** in commerce!

**Core Roles of Warehousing:**
1. **Bridges Seasonal Gap:** Farm crops (yams, cocoa, maize) are harvested once a year yet consumed every single day — storage preserves them year-round!
2. **Stabilises Prices:** Absorbs surplus output during bumper harvests (preventing price crashes) and releases stock during scarcity (preventing price spikes!).
3. **Protection & Preservation:** Shields goods against rain, fire, pests, spoilage (cold storage!), and theft.
4. **Supports Value-Added Finishing:** Allows traders to **grade, blend, cure, ripen, brand, label, and repack** bulk goods before sale.
5. **Enables Bulk Production:** Factories produce continuously even when orders dip, keeping workers employed steadily.

**2. Five Main Types of Warehouses**
1. **Private Warehouse:** Owned and operated exclusively by **large manufacturers, importers, or wholesalers** to store their own stock (high capital outlay, full control — e.g., brewery depots!).
2. **Public Warehouse:** Owned by specialist storage firms and **rented out to any trader** for a monthly storage fee (often near railway stations, markets, and seaports!). Small traders avoid building expensive buildings!
3. **Bonded Warehouse (High-Yield Exam Favourite!):** Located near seaports/airports and **strictly controlled by the Customs Authority** (e.g., Nigeria Customs Service). It stores **imported dutiable goods BEFORE import/customs duties are paid!**
   – *Key benefits:* Importers pay duty **only in small batches** as they sell goods (saves huge cash flow!), may **inspect, grade, pack, bottle, or label** goods inside, **OR re-export them (entrepôt trade!) completely FREE of import duty!**
4. **State / Government Warehouse:** Operated by government agencies (e.g., Strategic Grain Reserves) to hold **food-security reserves**, seized contraband, and emergency relief supplies.
5. **Wholesale / Co-operative Warehouse:** Owned jointly by producer or consumer co-operatives to store members' goods cheaply until prices improve.

**3. Factors Considered When Siting a Warehouse**
Businesses evaluate **proximity to markets/factories**, **good road/rail/port access**, **reliable power (essential for cold stores!)**, **drainage/flood safety**, **security**, **land cost**, and **room for future expansion**.

**Worked Example 1 — Benefits of a Bonded Warehouse**
*Problem:* An importer brings in ₦100 million worth of dutiable electronics at Apapa Port but currently has buyers for only 20% of the shipment. How does a **bonded warehouse** rescue his cash flow?
*Solution:*
1. He places all goods inside a **bonded warehouse under Customs seal**, paying import duty immediately **only on the 20% sold**, while keeping the remaining 80% duty-deferred until sold (or re-exported duty-free!).

**Worked Example 2 — Warehouse vs Cold Room**
*Problem:* Explain how warehousing helps keep **tomato and onion prices** steady between harvest peak and off-season.
*Solution:*
1. During harvest glut, warehouses buy and preserve surplus stock (preventing farmers’ prices from crashing to zero); during off-season scarcity, stored stock is released steadily so consumers avoid extreme price hikes.`,
    traps: [
      'A **bonded warehouse** stores **imported goods awaiting payment of CUSTOMS IMPORT DUTY** — supervised by **Customs**, NOT ordinary landlords!',
      'Goods **re-exported straight out of a bonded warehouse** pay **ZERO domestic import duty** (ideal for entrepôt trade).',
      '**Warehousing** removes the **time barrier**; **Transport** removes the **place barrier**.',
    ],
  },

  'syl-ibass-commerce-337': {
    title: 'Business Units (Formation & Liability)',
    outline: 'Sole trader, partnership, Ltd vs PLC, MoA/AoA documents',
    body: `**1. Overview of Business Ownership Units**
Every business unit differs in **ownership size, capital raised, legal personality, control, and liability** (whether owners can lose personal assets like houses/cars to pay business debts!).

| Business Form | Owners | Liability | Legal Personality | Key Feature |
|---|---|---|---|---|
| **Sole Proprietorship** | **1 person** | **Unlimited** | No separate entity | Quick to start, owner keeps 100% profit |
| **Partnership** | **2–20** *(up to 10 banking)* | **Unlimited** *(except limited partners)* | No separate entity | Governed by **Partnership Deed** |
| **Private Ltd Company (Ltd)** | **1–50** (no public shares) | **Limited to shares** | **Separate legal entity** | Shares **not** freely sold to public |
| **Public Ltd Company (PLC)** | **Min 2, NO max** | **Limited to shares** | **Separate legal entity** | Lists shares on **Stock Exchange (NGX)** |
| **Co-operative Society** | Open members | Usually limited | Registered body | **1 member = 1 vote**, mutual benefit |
| **Public Corporation** | Government-owned | State-backed | **Created by Act** | Essential services (e.g., NNPC, FAAN) |

*(Note: Under **limited liability**, shareholders lose at most the value unpaid on their shares. Under **unlimited liability**, creditors can seize personal savings, cars, and houses!)*

**2. Essential Company Formation Documents (CAMA Nigeria)**
To register a company with the **Corporate Affairs Commission (CAC)**, promoters submit key statutory documents:
1. **Memorandum of Association (MoA) — External Constitution!**
   Governs the company’s relationship with the **outside world**. Contains **five classic clauses** (*plus association clause*):
   • **Name Clause** (must end in *"Ltd"* or *"PLC"*!)
   • **Registered Office / Situation Clause** (city/country of HQ)
   • **Objects Clause** (what business the firm is allowed to pursue — acting outside it is ***ultra vires*** = void!)
   • **Liability Clause** (states shareholders' liability is limited!)
   • **Share Capital Clause** (maximum **Authorised Capital** and nominal share value!)
2. **Articles of Association (AoA) — Internal Rulebook!**
   Governs **internal management**: voting rules, directors' appointment & powers, dividend policy, share transfers, and AGM procedures!
3. **Prospectus** *(PLC only!)*: Public invitation booklet advertising new shares/debentures for sale, showing past accounts and directors.
4. **Certificate of Incorporation:** The company’s **"birth certificate"** issued by CAC — creates a separate legal entity with perpetual succession (**a Private Ltd can start trading IMMEDIATELY upon receiving this!**).
5. **Certificate of Trading (Commencement of Business):** Extra certificate required **specifically by a PLC** (confirming minimum capital raised!) before it may start trading with the public!

**3. Privatisation vs Commercialisation**
• **Privatisation:** Transferring **ownership and control** of state-owned enterprises fully or partly to **private investors** to boost efficiency and cut subsidies.
• **Commercialisation:** Keeping government **ownership**, but forcing the agency to operate **profitably on business principles** without ongoing subventions!

**Worked Example 1 — Ultra Vires & MoA vs AoA**
*Problem:* A company’s MoA allows it strictly to manufacture cement, yet directors open a commercial airline. Which document did they violate, and what legal term describes this act?
*Solution:*
1. Violated the **Objects Clause of the Memorandum of Association (MoA)**.
2. Such an act beyond authorised powers is called ***ultra vires*** (legally void/unenforceable!).

**Worked Example 2 — Ltd vs PLC Start-Up Rule**
*Problem:* Both Apex Ltd and Zenith PLC just received their Certificate of Incorporation from CAC. Can both start business tomorrow morning?
*Solution:*
1. **Apex Ltd** **CAN** begin trading immediately.
2. **Zenith PLC** must **wait** until it meets minimum capital requirements and receives its **Certificate of Trading (Commencement of Business)**!`,
    traps: [
      '**Memorandum of Association (MoA)** governs the company’s **OUTSIDE world**; **Articles of Association (AoA)** governs **INTERNAL management**!',
      'A **Private Ltd** trades immediately upon **Certificate of Incorporation**; a **PLC** ALSO needs a **Certificate of Trading**!',
      '**Privatisation** transfers *ownership* to private hands; **Commercialisation** keeps *government ownership* while demanding commercial profit-making.',
    ],
  },

  'syl-ibass-commerce-338': {
    title: 'Financing Business (Shares, Debentures & Credit)',
    outline: 'Ordinary vs preference shares, debentures, leasing, factoring',
    body: `**1. Short-Term vs Medium-Term vs Long-Term Finance**
Smart businesses match finance duration to asset life:
• **Short-Term (Under 1 year — working capital):** Bank **overdraft**, **trade credit** (buy now, pay supplier in 30–60 days!), **bill discounting**, **debt factoring** (selling unpaid invoices immediately for cash!), **accruals/advances**.
• **Medium-Term (1–5 years):** Term bank loans, **hire purchase** (pay instalments; ownership passes *after final payment!*), **equipment leasing** (rent machines without owning!), **venture capital**.
• **Long-Term (5+ years — permanent assets):** **Ordinary shares**, **Preference shares**, **Debentures (corporate bonds)**, **Retained profits (plough-back)**, **Mortgages**.

**2. Shares (Equity Capital) vs Debentures (Loan Capital)**
One of the highest-yield comparison tables in JAMB Commerce:

| Feature | Ordinary Shares | Preference Shares | Debentures |
|---|---|---|---|
| **Status of Holder** | **True Owner** | **Owner (hybrid)** | **CREDITOR (lender!)** |
| **Return Paid** | **Variable Dividend** | **Fixed % Dividend** | **Fixed % INTEREST** |
| **Paid When Loss Occurs?** | **NO** | Normally **NO** *(cumulative carries forward!)* | **YES! Legally compulsory!** |
| **Voting Rights at AGM** | **YES** | Normally **NO** | **NO** |
| **Claim at Liquidation** | **Last (residual)** | Before ordinary | **FIRST (before all shares!)** |

*Types of Preference Shares:* **Cumulative** (missed dividends in loss years **accumulate** and must be paid before ordinary owners get anything!), **Participating** (earn extra share of surplus profit!), **Redeemable** (company can buy them back later!).
*Types of Debentures:* **Secured (Mortgage)** vs **Unsecured (Naked)**, **Redeemable** vs **Irredeemable**, **Convertible** (swappable into ordinary shares!).

**3. Key Credit Facilities Explained**
• **Hire Purchase vs Credit Sale (Deferred Payment):** Under **Hire Purchase**, buyer takes possession immediately and pays instalments, **but legal ownership passes ONLY after the final instalment** (seller can repossess if unpaid!). Under **Credit Sale**, ownership passes **immediately on delivery** — seller can only sue for debt, **cannot seize goods**!
• **Debt Factoring:** A firm sells its trade receivables (debtors' invoices) to a specialist **factor** at a small discount to receive instant cash without waiting 60 days!
• **Retained Earnings:** Reinvesting past undistributed profits — cheapest long-term finance because there is zero interest or share dilution!

**Worked Example 1 — Order of Payout in Liquidation**
*Problem:* A firm liquidates with ₦15 million cash after selling all assets. Claims are: Debenture holders ₦6M, Preference shareholders ₦5M, Ordinary shareholders ₦8M. How much does each group receive?
*Solution:*
1. **Debenture holders (creditors first!)** = **₦6,000,000** (paid in full!). Remaining = ₦9M.
2. **Preference shareholders (second!)** = **₦5,000,000** (paid in full!). Remaining = ₦4M.
3. **Ordinary shareholders (last/residual!)** = **₦4,000,000** (absorb the ₦4M shortfall!).

**Worked Example 2 — Hire Purchase vs Credit Sale**
*Problem:* Musa bought a motorcycle on **Hire Purchase** and defaulted after 3 of 12 instalments. Can the dealer legally take back the bike?
*Solution:*
1. **Yes** (subject to statutory repossession limits after part-payment!), because under Hire Purchase **ownership does NOT transfer until the final instalment is paid**!`,
    traps: [
      '**Debenture holders** are **CREDITORS paid INTEREST** (even in loss years!); **Shareholders** are **OWNERS paid DIVIDENDS** (only out of profit!).',
      '**Hire Purchase** transfers **ownership ONLY on final payment**; **Credit Sale** transfers **ownership immediately**!',
      '**Cumulative preference shares** carry **unpaid past dividends forward** to future profitable years.',
    ],
  },

  'syl-ibass-commerce-339': {
    title: 'Trade Associations & Chambers of Commerce',
    outline: 'Trade union vs trade assoc vs chamber of commerce, consumer protection',
    body: `**1. Three Distinct Organisations (Never Confuse Them!)**
JAMB constantly tests the exact boundary between these three groups:
1. **Trade Association:** A voluntary body formed by **independent firms or employers operating in the SAME line of business** (e.g., *Association of Master Bakers*, *Association of Nigerian Licensed Customs Agents*, *Road Transport Employers' Association*, *Association of Supermarket Owners*).
   – *Aims:* Maintain **uniform quality/ethical standards**, curb cut-throat price wars, share trade news, lobby government on tariffs/taxes, and protect members' shared trade interests.
2. **Chamber of Commerce:** A regional or city-wide association of **businesspeople, industrialists, and traders across ALL DIFFERENT industries** (e.g., **LCCI — Lagos Chamber of Commerce & Industry**, **NACCIMA**, **Abuja Chamber of Commerce**!).
   – *Aims:* Organise **international trade fairs & exhibitions** (e.g., Lagos International Trade Fair!), issue *Certificates of Origin* for exporters, link foreign investors with local firms, publish economic reports, and lobby government for better roads/power/business laws!
3. **Trade Union:** An association of **EMPLOYEES / WORKERS** (NOT owners!) joining together to improve **wages, working hours, safety, pensions, and job security** through **collective bargaining** (e.g., **NLC — Nigeria Labour Congress**, **ASUU**, **NUPENG**, **NMA**!).

**2. Why Consumers Need Protection & Consumerism**
Consumers face deceptive ads, fake/expired drugs, underweight packets, hidden charges, unsafe electronics, and monopolies. **Consumerism** is the organised movement safeguarding **eight classic consumer rights**: *Right to Safety, Right to be Informed, Right to Choose, Right to be Heard, Right to Redress, Right to Basic Needs, Right to Healthy Environment, and Right to Consumer Education!*

**3. Key Nigerian Consumer Protection Agencies**
• **FCCPC (Federal Competition & Consumer Protection Commission — replaced CPC!):** Enforces fair competition, stops price-fixing/cartels, investigates consumer complaints, and punishes deceptive sellers!
• **NAFDAC (National Agency for Food & Drug Administration & Control):** Tests, registers, and monitors **food, bottled water, medicines, cosmetics, and chemicals** — cracks down on fake/expired drugs!
• **SON (Standards Organisation of Nigeria):** Sets and enforces **quality specifications (NIS / SONCAP marks)** for manufactured goods like cables, gas cylinders, cement, and tyres!
• **NCC (Nigerian Communications Commission):** Protects telecom/data subscribers against unfair billing and poor network service.
• **Sales of Goods Act & Hire Purchase Act:** Legal statutes guaranteeing goods are *fit for purpose* and of *merchantable quality*.

**Worked Example 1 — Classifying Business & Labour Bodies**
*Problem:* Classify each organisation: (a) Nigeria Labour Congress (NLC), (b) Association of Master Bakers, (c) Lagos Chamber of Commerce & Industry (LCCI).
*Solution:*
1. **(a) NLC** = **Trade Union** (represents **workers**!).
2. **(b) Master Bakers** = **Trade Association** (employers in **one single trade**!).
3. **(c) LCCI** = **Chamber of Commerce** (cross-industry businesses in a **city/region**!).

**Worked Example 2 — Choosing the Right Regulator**
*Problem:* Which Nigerian agency should investigate (a) fake paracetamol syrups sold in a market, (b) substandard electric cables causing fires, (c) an airline refusing refunds unfairly?
*Solution:*
1. **(a) Fake drugs:** **NAFDAC**.
2. **(b) Substandard cables:** **SON**.
3. **(c) Unfair airline billing/refunds:** **FCCPC** (alongside NCAA!).`,
    traps: [
      '**Trade Association** = **employers in ONE trade**; **Chamber of Commerce** = **ALL industries in a region**; **Trade Union** = **workers/employees**!',
      '**FCCPC** replaced the old **CPC** as Nigeria’s main federal consumer-protection & anti-monopoly body.',
      '**NAFDAC** regulates **food/drugs/cosmetics/water**; **SON** regulates **industrial product standards** (cement, wires, tyres).',
    ],
  },
};
