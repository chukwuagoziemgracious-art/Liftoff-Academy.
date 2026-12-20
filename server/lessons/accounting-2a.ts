import type { AuthoredLesson } from './types.ts';

export const ACCOUNTING_PART_2A: Record<string, AuthoredLesson> = {
  'syl-ibass-accounting-356': {
    title: 'Manufacturing Accounts',
    outline: 'Prime cost, factory overheads, WIP, manufacturing profit',
    body: `**1. Purpose of a Manufacturing Account**
Trading firms buy finished goods and resell them unchanged. Manufacturing firms (e.g., breweries, bakeries, cement factories, textile mills) buy **raw materials**, process them inside a factory using labour and machines, and sell the finished output. Because they do not buy ready-made goods, they replace the single "Purchases" line in the Trading Account with a **Manufacturing Account** that computes the **Production Cost (Factory Cost) of Goods Completed**.

**2. The Three Cost Elements of Manufacturing**
Every manufacturing cost is grouped into **Direct** (traceable directly to a single unit of product) or **Indirect / Overhead** (shared across the whole factory):
1. **Direct Materials Consumed:**
   **= Opening Raw Materials + Purchases of Raw Materials + Carriage Inwards on Raw Materials − Returns Outwards − Closing Raw Materials**
2. **Direct Labour (Direct / Manufacturing Wages):** Wages paid directly to factory operators who physically make the product.
3. **Direct Expenses:** Costs tied directly to each unit produced — most famously **royalties** paid per unit or patent hire!

Adding these three direct costs gives **PRIME COST**:
**Prime Cost = Direct Materials Consumed + Direct Labour + Direct Expenses**

**3. Factory Overheads and Work-in-Progress (WIP)**
• **Factory Overheads (Indirect Manufacturing Costs):** All other expenses incurred *inside the factory walls* — indirect factory wages (supervisors, cleaners, security), factory rent and rates, factory light/power, machine repairs and lubricants, factory insurance, and **depreciation of factory plant & machinery**.
• **Work-in-Progress (WIP):** Partly finished goods sitting on the assembly line at the start or end of the year. Add **Opening WIP** (finished during this year) and subtract **Closing WIP** (still incomplete at year-end!):

**Factory Cost of Production = Prime Cost + Factory Overheads + Opening WIP − Closing WIP**

**4. Transfer to Trading Account & Shared Expenses**
• Completed output transfers to the **Trading Account** as **Cost of Goods Manufactured** (taking the place of Purchases alongside Opening and Closing *Finished Goods* stock!).
• **Apportioned Expenses:** If rent, electricity, or insurance covers *both* the factory and the head office (e.g., 3/4 factory, 1/4 office), split the cost: put the **factory share in the Manufacturing Account** and the **office share in Profit & Loss**.
• **Non-Manufacturing Costs:** Salesmen's salaries, delivery van fuel (carriage outwards), office rent, advertising, and bad debts **NEVER** enter the Manufacturing Account — they belong exclusively in the **Profit & Loss Account**.
• **Manufacturing Profit & Unrealised Profit:** Some firms transfer goods to Trading at **market value** (cost + % profit). That internal gain is credited to Profit & Loss as *Manufacturing Profit*, **except** any profit embedded inside **unsold closing finished goods**, which must be removed using a **Provision for Unrealised Profit** (prudence concept!).

**Worked Example 1 — Prime Cost & Cost of Production**
*Problem:* Opening Raw Materials ₦30,000; Purchases of Raw Materials ₦180,000; Carriage Inwards ₦8,000; Closing Raw Materials ₦25,000; Direct Factory Wages ₦120,000; Royalties ₦12,000; Factory Power ₦22,000; Factory Supervisor Salaries ₦35,000; Machinery Depreciation ₦15,000; Salesmen Salaries ₦40,000; Opening WIP ₦18,000; Closing WIP ₦14,000. Compute **(a) Prime Cost** and **(b) Factory Cost of Production**.
*Solution:*
1. Raw Materials Consumed = 30,000 + 180,000 + 8,000 − 25,000 = **₦193,000**.
2. **(a) Prime Cost** = ₦193,000 + Direct Wages ₦120,000 + Royalties ₦12,000 = **₦325,000**.
3. Factory Overheads = Power ₦22,000 + Supervisor ₦35,000 + Depreciation ₦15,000 = **₦72,000**. *(Exclude Salesmen Salaries ₦40,000 — goes to P&L!)*
4. **(b) Factory Cost of Production** = ₦325,000 + ₦72,000 + Opening WIP ₦18,000 − Closing WIP ₦14,000 = **₦401,000**.

**Worked Example 2 — Provision for Unrealised Profit**
*Problem:* Finished goods are transferred from factory to sales at Cost + 20%. Closing stock of finished goods is valued at transfer price of **₦60,000**. Calculate the unrealised profit to provide for.
*Solution:*
1. Transfer price = 120% of cost → Cost = ₦60,000 ÷ 1.20 = **₦50,000**.
2. **Unrealised profit** = ₦60,000 − ₦50,000 = **₦10,000** (subtract from closing stock on Balance Sheet and charge increase to P&L!).`,
    traps: [
      '**Royalties** paid per unit produced are a **Direct Expense** (part of **Prime Cost**), NOT a factory overhead!',
      '**Office rent, advertising, salesmen’s commissions, and delivery expenses** go to **Profit & Loss**, NEVER Manufacturing Account.',
      'A manufacturing firm holds **THREE distinct stocks** on its Balance Sheet: **Raw Materials**, **Work-in-Progress (WIP)**, and **Finished Goods**.',
    ],
  },

  'syl-ibass-accounting-357': {
    title: 'Accounts of Not-For-Profit Organizations (Clubs)',
    outline: 'Receipts & payments vs Income & expenditure, Accumulated Fund, subs',
    body: `**1. Nature of Non-Profit Organisations**
Clubs, charities, churches, mosques, alumni associations, and sports societies exist to provide services to members rather than to earn profits for owners. Consequently, their financial statement titles differ slightly from commercial firms:

| Commercial Business | Non-Profit / Club Equivalent |
|---|---|
| Cash Book Summary | **Receipts & Payments Account** |
| Profit & Loss Account | **Income & Expenditure Account** |
| Net Profit / Net Loss | **Surplus** / **Deficit** |
| Capital | **Accumulated Fund** |
| Balance Sheet | **Balance Sheet (Assets = Accumulated Fund + Liabilities)** |

**2. Receipts & Payments vs Income & Expenditure Account**
Exam questions frequently ask you to contrast these two statements:
• **Receipts & Payments Account:** Strictly a **summary of the Cash Book** (cash and bank combined). It includes **both capital items** (e.g., buying land or sports gear) **and revenue items** (e.g., subscriptions, electricity), **ignores accruals, prepayments, and depreciation**, and shows money received/paid in the year regardless of *which* year it belongs to! Its closing balance is simply **Cash/Bank at year-end**.
• **Income & Expenditure Account:** Prepared on the **accruals basis** just like Profit & Loss. It contains **REVENUE items ONLY** belonging strictly to the **current year**, includes **non-cash items like depreciation and bad debts**, and **excludes capital expenditure/receipts**. Note that **Expenditure sits on the Debit side** and **Income on the Credit side**.
  – *Income > Expenditure* = **Surplus** (*excess of income over expenditure — added to Accumulated Fund!*).
  – *Expenditure > Income* = **Deficit** (*excess of expenditure over income — deducted from Accumulated Fund!*).

**3. Calculating Accumulated Fund & Bar Trading Profit**
• **Opening Accumulated Fund = Opening Total Assets − Opening Total Liabilities** (including cash, equipment, subscriptions in arrears as assets; and unpaid bills, subscriptions in advance as liabilities!).
• If a club operates a **bar, restaurant, or canteen**, prepare a separate **Bar Trading Account** (Bar Sales − Cost of Bar Goods Sold − Bar Wages = Bar Profit) and transfer **only the net Bar Profit** to the Income side of the Income & Expenditure Account!
• **Life Membership Fees & Entrance Fees:** Unless stated otherwise, treat large one-off **donations for a specific project** (e.g., pavilion fund) as **Capital receipts** inside the Balance Sheet; annual **ordinary donations** go to Income & Expenditure.

**4. Subscriptions Account (Highest-Yield Calculation!)**
Members pay annual **subscriptions**, but some owe arrears or pay ahead. Draw a **Subscriptions T-Account** to find the exact figure earned for the current year (transferred to **Income & Expenditure**):
• **Debit side:** Opening subscriptions **in arrears** (owed to club = asset), Closing subscriptions **in advance** (owed by club = liability), and **Income & Expenditure** figure (balancing income!).
• **Credit side:** Opening subscriptions **in advance**, **Cash received** during the year (from Receipts & Payments), Closing subscriptions **in arrears**.

**Formula shortcut:**
**Subscription Income = Cash Received − Opening Arrears + Closing Arrears + Opening Advance − Closing Advance**

**Worked Example 1 — Subscriptions Earned for the Year**
*Problem:* During 2025, a sports club received **₦420,000** cash in subscriptions. Balances were: 1 Jan 2025 — Arrears ₦25,000, Advance ₦15,000; 31 Dec 2025 — Arrears ₦40,000, Advance ₦30,000. Calculate subscription income to credit to Income & Expenditure for 2025.
*Solution:*
1. Cash received = ₦420,000
2. − Opening arrears (belongs to 2024): −₦25,000
3. + Closing arrears (earned in 2025!): +₦40,000
4. + Opening advance (paid in 2024 for 2025!): +₦15,000
5. − Closing advance (paid in 2025 for 2026!): −₦30,000
6. **Income & Expenditure Subscription Income** = **₦420,000**.

**Worked Example 2 — Opening Accumulated Fund**
*Problem:* At 1 January, a social club has: Clubhouse ₦1,500,000; Sports gear ₦200,000; Cash ₦80,000; Subscriptions owing by members ₦30,000; Unpaid electricity ₦18,000; Subscriptions paid in advance ₦22,000. Find the Accumulated Fund.
*Solution:*
1. Total Assets = 1,500,000 + 200,000 + 80,000 + 30,000 = **₦1,810,000**.
2. Total Liabilities = 18,000 + 22,000 = **₦40,000**.
3. **Accumulated Fund** = ₦1,810,000 − ₦40,000 = **₦1,770,000**.`,
    traps: [
      'Buying a **new lawnmower, pavilion, or sports equipment** goes into **Receipts & Payments** and **Balance Sheet** — NEVER into the Income & Expenditure Account (only its **annual depreciation** enters Income & Expenditure!).',
      '**Subscriptions in arrears** are an **Asset**; **Subscriptions in advance** are a **Liability**.',
      'Clubs report **Surplus / Deficit** and **Accumulated Fund**, never *Net Profit* or *Capital*.',
    ],
  },

  'syl-ibass-accounting-358': {
    title: 'Departmental Accounts',
    outline: 'Trading results per dept, allocation vs apportionment bases',
    body: `**1. Purpose of Departmental Accounts**
Large stores (like supermarkets selling Groceries, Electronics, and Clothing under one roof) need to know which department is genuinely profitable and which is losing money. Combining everything into one Trading Account hides weak departments behind strong ones. **Departmental Accounts** prepare side-by-side columnar **Trading and Profit & Loss Accounts** for each department plus a **Total** column, helping management:
• Compare departmental Gross Profit margins and turnover.
• Reward productive departmental managers fairly (e.g., commission on departmental profit).
• Expand thriving departments and fix or close loss-making ones.

**2. Allocation vs Apportionment of Expenses**
A critical accounting distinction governs how costs enter each department's column:
• **Direct Allocation:** Costs belonging *entirely and unmistakably* to one specific department (e.g., dedicated sales assistants' wages in Electronics, advertising solely for Fashion, or direct purchases for Groceries) are charged **100% directly** to that department.
• **Apportionment (Shared Overheads):** Costs benefiting *two or more* departments together (e.g., building rent, electricity, canteen, delivery, general management) must be split fairly using the most logical **equitable basis**:

| Shared Expense | Standard Basis of Apportionment |
|---|---|
| **Rent, Rates, Building Insurance, Repairs, Cleaning** | **Floor Area occupied (m²)** |
| **Lighting & Heating / Air Conditioning** | **Floor Area** (or number of bulbs / radiator points) |
| **Power (Machine Electricity)** | **Horsepower / Machine hours / Meter readings** |
| **Advertising, Selling Costs, Carriage Outwards, Bad Debts, Discounts Allowed** | **Sales Turnover** |
| **Carriage Inwards, Discounts Received** | **Purchases** |
| **Staff Canteen, Medical, Welfare, Supervision** | **Number of Employees (Headcount)** |
| **Depreciation / Insurance of Equipment** | **Value / Cost of Asset held in each dept** |

*(Note: Any genuinely unallocable corporate expense such as Directors' fees or Debenture interest is NOT forced across departments — it is charged directly against the **combined Total Net Profit** in a General P&L Account!)*

**3. Inter-Departmental Transfers**
Occasionally one department transfers goods to another (e.g., the Fabric Department sends cloth to the Tailoring Department). Treat the transfer as a **Sale** for the sending department (credited to Trading) and a **Purchase** for the receiving department (debited to Trading). Always eliminate any unrealised profit if transferred above cost and still unsold at year-end!

**Worked Example 1 — Apportioning Shared Overheads**
*Problem:* A store has two departments: **Dept A** and **Dept B**. Total Rent = **₦180,000**; Total Advertising = **₦90,000**; Total Canteen Cost = **₦50,000**. Dept A occupies **600 m²**, records **₦800,000** sales, and employs **12 staff**. Dept B occupies **300 m²**, records **₦400,000** sales, and employs **8 staff**. Apportion all three overheads.
*Solution:*
1. **Rent (Floor area 600 : 300 = 2 : 1):** Dept A = 2/3 × ₦180,000 = **₦120,000**; Dept B = 1/3 × ₦180,000 = **₦60,000**.
2. **Advertising (Sales 800k : 400k = 2 : 1):** Dept A = 2/3 × ₦90,000 = **₦60,000**; Dept B = 1/3 × ₦90,000 = **₦30,000**.
3. **Canteen (Headcount 12 : 8 = 3 : 2):** Dept A = 3/5 × ₦50,000 = **₦30,000**; Dept B = 2/5 × ₦50,000 = **₦20,000**.

**Worked Example 2 — Departmental Gross Profit Calculation**
*Problem:* Dept X had Opening Stock ₦20,000, Purchases ₦140,000, Goods transferred IN from Dept Y ₦15,000, Closing Stock ₦25,000, and Sales ₦220,000. Find Dept X’s Gross Profit.
*Solution:*
1. COGS = Opening ₦20,000 + Purchases ₦140,000 + Transfer IN ₦15,000 − Closing ₦25,000 = **₦150,000**.
2. **Gross Profit** = Sales ₦220,000 − COGS ₦150,000 = **₦70,000**.`,
    traps: [
      'Always apportion **Rent/Rates** by **floor area**, **Advertising & Bad debts** by **sales turnover**, **Carriage inwards** by **purchases**, and **Canteen** by **number of staff**.',
      '**Allocation** charges an identifiable direct cost wholly to one department; **apportionment** splits a *shared* overhead fairly across multiple departments.',
      'Goods transferred *between* departments must cancel out in the **Total column** (do NOT double-count internal transfers in consolidated sales/purchases!).',
    ],
  },

  'syl-ibass-accounting-359': {
    title: 'Branch Accounts',
    outline: 'Dependent vs independent, cost vs invoice price, goods in transit',
    body: `**1. Meaning and Types of Branches**
Unlike departments (all located under one roof), **branches** are separate retail outlets or offices scattered across different cities (e.g., Lagos head office with branches in Abuja, Ibadan, and Kano). Branches fall into two accounting classes:
• **Dependent Branches:** Do **not** keep their own complete double-entry ledgers. They send daily/weekly sales summaries and cash deposits to **Head Office**, which maintains all accounting records for the branch.
• **Independent Branches:** Large or foreign branches that keep their **own full set of double-entry books**, prepare their own Trial Balance and Final Accounts, and link back to Head Office through mirrored **Current Accounts** (*Head Office Current Account* in branch books; *Branch Current Account* in head office books).

**2. Pricing Methods for Goods Sent to Dependent Branches**
Head Office sends goods to a dependent branch under one of three pricing policies:
1. **At Cost Price:** Simple — branch knows true cost and gross profit.
2. **At Cost Plus a Fixed Percentage (Invoice Price):** Head Office hides true cost and profit margins from branch staff while still tracking stock control!
3. **At Selling Price:** Forces every single unit to be accounted for cleanly — *Opening Stock + Goods Sent − Sales = Closing Stock* (any shortfall reveals **pilferage, theft, or normal wastage**!).

**3. Key Accounts Under the Stock & Debtors System (Invoice Price)**
When goods are sent at **invoice price (cost + mark-up)**, Head Office opens:
• **Branch Stock Account** (kept at *invoice/selling price* — tracks inventory control and detects shortages!).
• **Branch Mark-up / Adjustment Account** (removes the artificial loading/mark-up inside goods sent, opening stock, closing stock, and returns — giving **true Gross Profit**!).
• **Goods Sent to Branch Account** (records cost transferred out of Head Office warehouse).
• **Branch Debtors Account** (tracks credit sales, collections, discounts, bad debts).
• **Branch Profit & Loss Account** (subtracts branch expenses and abnormal losses from true Gross Profit to show **net profit**).

**4. Reconciling Independent Branches (Current Accounts & Transit Items)**
In theory, the debit balance on **Branch Current Account** (Head Office books) should equal the credit balance on **Head Office Current Account** (Branch books). Differences arise from:
• **Goods-in-Transit:** Goods dispatched by Head Office before 31 Dec, still on the truck, not yet received by the branch!
• **Cash-in-Transit:** Cash remitted by the branch before 31 Dec, not yet cleared by Head Office bank!
At year-end, pass adjusting entries for transit items so both accounts reconcile **before** combining Head Office and Branch into one Balance Sheet (eliminating intra-company Current Accounts completely!).

**Worked Example 1 — Removing Unrealised Profit (Loading) in Closing Branch Stock**
*Problem:* Head Office sends goods to its Kano branch at **cost + 25%**. At year-end, unsold closing stock at Kano branch is valued at invoice price of **₦150,000**. Calculate (a) the true cost of closing stock, and (b) the unrealised profit (loading) to remove.
*Solution:*
1. Mark-up = 25% = **1/4** of cost → Margin (fraction of invoice price!) = **1/5 = 20%**.
2. **(b) Unrealised profit (loading)** = 20% × ₦150,000 = **₦30,000**. *(Check: ₦150,000 − ₦30,000 = ₦120,000 cost; 25% of ₦120,000 = ₦30,000!)*
3. **(a) True cost for consolidated Balance Sheet** = **₦120,000**.

**Worked Example 2 — Detecting Stock Shortage at Branch**
*Problem:* A branch records stock at selling price: Opening Stock ₦40,000; Goods sent from HQ ₦260,000; Sales ₦235,000; Goods returned to HQ ₦12,000; Physical closing stock counted ₦48,000. Calculate any stock shortage or surplus.
*Solution:*
1. Expected closing stock = 40,000 + 260,000 − 235,000 − 12,000 = **₦53,000**.
2. Actual physical count = **₦48,000**.
3. **Stock Shortage (deficiency)** = ₦53,000 − ₦48,000 = **₦5,000** (investigate pilferage/shrinkage!).`,
    traps: [
      'When goods are sent at **invoice price (above cost)**, **unrealised profit** embedded in closing branch stock **must be deducted** via the Branch Adjustment / Provision account before stating consolidated profit and stock.',
      'For **independent branches**, **Goods-in-Transit** and **Cash-in-Transit** explain why Head Office and Branch Current Accounts disagree at year-end.',
      'In the **combined company Balance Sheet**, **Branch Current Account** and **Head Office Current Account** cancel out to zero!',
    ],
  },
};
