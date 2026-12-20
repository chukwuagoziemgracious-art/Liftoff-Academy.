import type { AuthoredLesson } from './types.ts';

export const ACCOUNTING_PART_1B: Record<string, AuthoredLesson> = {
  'syl-ibass-accounting-352': {
    title: 'Final Accounts of a Sole Trader (Adjustments)',
    outline: 'Gross/Net Profit, accruals, prepayments, depreciation, bad debts',
    body: `**1. Structure of Sole Trader Final Accounts**
At the end of the financial year, a sole trader prepares two primary statements from the Trial Balance plus year-end adjustments:
1. **Trading, Profit & Loss Account (Statement of Profit or Loss):**
   • **Trading Account** measures trading performance (**Gross Profit**):
     – **Net Sales** = Total Sales − Returns Inwards (Sales Returns)
     – **Net Purchases** = Purchases − Returns Outwards (Purchases Returns) − Goods withdrawn by owner (Drawings)
     – **Cost of Goods Sold (COGS)** = Opening Stock + Net Purchases + Carriage Inwards − Closing Stock
     – **Gross Profit** = Net Sales − COGS
   • **Profit & Loss Account** measures overall profitability (**Net Profit**):
     – **Net Profit** = Gross Profit + Other Incomes (discount received, rent received, commission earned) − Operating Expenses (salaries, rent, carriage outwards, electricity, depreciation, bad debts).
2. **Balance Sheet (Statement of Financial Position):** Lists **Assets = Capital + Liabilities** as at the closing date:
   – **Capital Closing** = Opening Capital + Net Profit − Drawings (+ Additional Capital).
   – **Working Capital** = Current Assets − Current Liabilities.

**2. Essential Year-End Adjustments (Double Effect Rule!)**
Every adjustment **outside** the Trial Balance MUST be entered **TWICE** (once in Profit & Loss, once in the Balance Sheet!) to uphold the **Accruals/Matching** and **Prudence** concepts:
• **Accrued Expenses (Owing at year-end):** **ADD** to the expense in P&L; show as a **Current Liability** on the Balance Sheet.
• **Prepaid Expenses (Paid in advance for next year):** **SUBTRACT** from the expense in P&L; show as a **Current Asset** on the Balance Sheet.
• **Accrued Income (Earned but not yet received):** **ADD** to income in P&L; show as a **Current Asset**.
• **Prepaid Income (Received in advance):** **SUBTRACT** from income in P&L; show as a **Current Liability**.
• **Bad Debts Written Off:** Confirmed irrecoverable debts. Deduct from Trade Debtors AND charge as an **expense in P&L**.
• **Provision for Doubtful Debts:** Estimated % of *remaining* debtors (after deducting bad debts written off!).
  – If the new provision is **GREATER** than the old provision: **increase = Expense** in P&L.
  – If the new provision is **LESS** than the old provision: **decrease = Income** in P&L.
  – Always subtract the **NEW closing provision** from Debtors on the Balance Sheet!

**3. Depreciation Methods**
Depreciation allocates the cost of a non-current (fixed) asset systematically over its useful life (*matching concept!*). Note that **Land** is normally **not** depreciated.
• **Straight-Line Method:** Equal charge every year:
  **Annual Depreciation = (Original Cost − Scrap/Residual Value) ÷ Useful Life (years)**
• **Reducing (Diminishing) Balance Method:** Fixed % applied to **Net Book Value (Cost − Accumulated Depreciation)**:
  **Annual Depreciation = Rate % × Net Book Value**
  *(Higher charges in early years, smaller in later years — realistic for vehicles and machines whose repair bills grow with age!)*
• **Revaluation Method:** Used for loose tools and livestock (**Opening Value + Purchases − Closing Value**).
On the Balance Sheet, show **Cost − Accumulated Depreciation = Net Book Value**.

**Worked Example 1 — Cost of Goods Sold & Gross Profit**
*Problem:* Opening Stock ₦45,000; Purchases ₦220,000; Returns Outwards ₦15,000; Carriage Inwards ₦12,000; Carriage Outwards ₦9,000; Closing Stock ₦38,000; Sales ₦340,000; Returns Inwards ₦10,000. Calculate Gross Profit.
*Solution:*
1. Net Sales = ₦340,000 − ₦10,000 = **₦330,000**.
2. Net Purchases = ₦220,000 − ₦15,000 = **₦205,000**.
3. COGS = Opening Stock ₦45,000 + Net Purchases ₦205,000 + Carriage Inwards ₦12,000 − Closing Stock ₦38,000 = **₦224,000**. *(Notice Carriage Outwards ₦9,000 is excluded — it belongs in P&L!)*
4. **Gross Profit** = ₦330,000 − ₦224,000 = **₦106,000**.

**Worked Example 2 — Provision for Doubtful Debts & Depreciation**
*Problem:* Debtors in Trial Balance are ₦105,000. Additional bad debts of ₦5,000 are written off. Maintain a 4% Provision for Doubtful Debts (old provision in Trial Balance was ₦3,200). Find the P&L charge and Balance Sheet net debtors.
*Solution:*
1. Good debtors after bad debts = ₦105,000 − ₦5,000 = **₦100,000**.
2. New Provision required = 4% × ₦100,000 = **₦4,000**.
3. Increase in provision = ₦4,000 − ₦3,200 = **₦800** (**charged as Expense in P&L** alongside the ₦5,000 bad debt!).
4. Balance Sheet Debtors = ₦100,000 − ₦4,000 = **₦96,000**.`,
    traps: [
      '**Carriage Inwards** adds to **Purchases/COGS** inside the **Trading Account**; **Carriage Outwards** is a selling expense inside the **Profit & Loss Account**.',
      'Always calculate the **% Provision for Doubtful Debts AFTER subtracting additional bad debts written off** from Debtors.',
      'Any adjustment **inside** the Trial Balance goes to **ONE** statement only (e.g., closing stock in notes goes to both, but old provision goes only to compare).',
    ],
  },

  'syl-ibass-accounting-353': {
    title: 'Stock Valuation (FIFO, LIFO & Weighted Average)',
    outline: 'Cost vs NRV, FIFO, LIFO, AVCO under inflation',
    body: `**1. Why Inventory Valuation Matters**
Closing stock appears in two places: subtracted from Cost of Goods Sold in the **Trading Account**, and listed under **Current Assets** on the Balance Sheet. Therefore, **overstating closing stock artificially inflates Gross Profit, Net Profit, and Total Assets** — and next year's opening stock will automatically understate next year's profit by the exact same amount!

**2. The Golden Rule — IAS 2 (Lower of Cost and NRV)**
Under **IAS 2 (Inventories)** and the **Prudence Concept**, closing stock must be valued at the **LOWER of Cost or Net Realisable Value (NRV)**.
• **Cost** includes purchase price, import duties, transport/carriage inwards, and conversion costs incurred bringing stock to its current location and condition.
• **Net Realisable Value (NRV)** = **Estimated Selling Price − Estimated Costs to Complete & Sell**.
If damaged or obsolete stock cost ₦50,000 but can only be sold for ₦35,000 after spending ₦3,000 on repairs, NRV = ₦32,000, so it must be valued at **₦32,000** (writing off the ₦18,000 loss immediately!).

**3. Three Main Inventory Costing Methods**
When identical items are bought in batches at different prices during the year, firms need a consistent method to value units issued and units left in stock:
• **FIFO (First-In, First-Out):** Assumes the **oldest units received are sold first**. Therefore, **closing stock always consists of the MOST RECENT (newest) purchases**.
  – *Advantage:* Closing stock reflects current market prices accurately; accepted under **IFRS / IAS 2**.
  – *Effect in inflation (rising prices):* Lowest COGS → **HIGHEST closing stock value and HIGHEST reported Gross Profit** (and highest tax!).
• **LIFO (Last-In, First-Out):** Assumes the **newest units received are sold first**. Therefore, **closing stock consists of the OLDEST purchases**.
  – *Effect in inflation:* Matches recent high costs against current sales → **LOWEST closing stock value and LOWEST Gross Profit**.
  – *Note:* **Prohibited under IFRS / IAS 2**, though still heavily tested in JAMB/WAEC comparisons!
• **Weighted Average Cost (AVCO):** Recomputes a fresh **average unit cost** after every new receipt:
  **Weighted Average Cost per Unit = Total Cost of Stock Available ÷ Total Units Available**
  – Produces closing stock and profit figures strictly **between FIFO and LIFO**. Accepted under **IFRS / IAS 2**.

**4. Comparison Summary During Rising Prices (Inflation)**
| Measure | FIFO | AVCO | LIFO |
|---|---|---|---|
| Closing Stock Value | **Highest** | Middle | Lowest |
| Cost of Goods Sold | Lowest | Middle | **Highest** |
| Gross Profit | **Highest** | Middle | Lowest |

*(During falling prices / deflation, the rankings completely reverse!)*

**Worked Example 1 — FIFO vs LIFO Valuation**
*Problem:* A trader made these purchases of cement bags in April: 1 Apr: 100 bags @ ₦4,000; 10 Apr: 150 bags @ ₦4,600; 20 Apr: 50 bags @ ₦5,000. On 25 Apr, 220 bags were sold. Calculate closing stock value (80 bags remaining) using **(a) FIFO**, **(b) LIFO**, and **(c) Weighted Average (AVCO)**.
*Solution:*
1. **Total units available** = 100 + 150 + 50 = 300 bags. Sold = 220 bags → Remaining = **80 bags**.
2. **(a) FIFO** (oldest sold first → remaining 80 bags are newest!): 50 bags @ ₦5,000 (₦250,000) + 30 bags @ ₦4,600 (₦138,000) = **₦388,000**.
3. **(b) LIFO** (newest sold first → remaining 80 bags are oldest!): 80 bags @ ₦4,000 = **₦320,000**.
4. **(c) Weighted Average:** Total cost = (100×4,000) + (150×4,600) + (50×5,000) = 400,000 + 690,000 + 250,000 = ₦1,340,000. Average cost/bag = ₦1,340,000 ÷ 300 = **₦4,466.67**. Closing stock = 80 × ₦4,466.67 = **₦357,333**.
   *(Check order: FIFO ₦388,000 > AVCO ₦357,333 > LIFO ₦320,000!)*

**Worked Example 2 — Applying Lower of Cost or NRV**
*Problem:* A shop holds 20 phones that cost ₦80,000 each. A new model cuts their market selling price to ₦72,000 each, and selling commission is ₦2,000 per phone. Value the phones.
*Solution:*
1. NRV per phone = ₦72,000 − ₦2,000 = **₦70,000**.
2. Since NRV (₦70,000) < Cost (₦80,000), value closing stock at **20 × ₦70,000 = ₦1,400,000** (NOT ₦1,600,000!).`,
    traps: [
      'During **rising prices (inflation)**, **FIFO** gives the **HIGHEST closing stock AND HIGHEST gross profit**; **LIFO** gives the **LOWEST**.',
      '**LIFO** is **NOT allowed** under international accounting standards (**IAS 2 / IFRS**); only **FIFO** and **AVCO** are permitted.',
      'Always value damaged stock at **NRV = Selling Price − Selling/Repair Costs**, never ignoring costs to sell.',
    ],
  },

  'syl-ibass-accounting-354': {
    title: 'Control Accounts (Sales & Purchases Ledger)',
    outline: 'Debtors vs creditors control, contra set-off, fraud detection',
    body: `**1. Meaning and Purpose of Control Accounts**
In a large business with thousands of credit customers and suppliers, putting every individual debtor and creditor inside the Trial Balance would be chaotic and error-prone. Instead, individual accounts are kept in subsidiary ledgers (**Sales Ledger** for debtors, **Purchases Ledger** for creditors), while the **General Ledger** holds just two summary accounts called **Control Accounts**:
• **Sales Ledger Control Account (Total Debtors Account)**
• **Purchases Ledger Control Account (Total Creditors Account)**

The closing balance of the Control Account **must equal the sum of all individual balances** in its subsidiary ledger!

**Key Advantages:**
1. **Quick error detection:** Pinpoints immediately whether an error sits in the Sales Ledger, Purchases Ledger, or General Ledger without checking every account.
2. **Fraud prevention (segregation of duties):** Prepared independently from books of prime entry by a senior accountant, deterring ledger clerks from suppressing cash receipts or writing off fake bad debts.
3. **Speed:** Gives management total debtors and total creditors instantly for preparing draft Final Accounts and monthly cash budgets.

**2. Entries in the Sales Ledger Control Account (Total Debtors)**
*Debit side (increases what debtors owe us):*
• Opening debit balance (b/d)
• **Credit sales** (from Sales Day Book — *never cash sales!*)
• **Dishonoured cheques** from customers
• Interest charged on overdue accounts
• Cash refunds to debtors (e.g., overpayments)

*Credit side (reduces what debtors owe us):*
• Cash and cheques received from debtors
• **Returns inwards** (sales returns)
• **Discounts allowed** (prompt payment)
• **Bad debts written off** (*NOT provision for doubtful debts!*)
• **Set-off (Contra entry)** — when a customer is also a supplier and both balances cancel!
• Closing balance (c/d)

**3. Entries in the Purchases Ledger Control Account (Total Creditors)**
The exact mirror image of Debtors:
*Credit side (increases what we owe suppliers):* Opening credit balance, **Credit purchases**, Dishonoured cheques returned to us, Interest charged by suppliers.
*Debit side (reduces what we owe suppliers):* Cash/cheques paid to suppliers, **Returns outwards**, **Discounts received**, **Set-off (Contra)**, Closing balance (c/d).

**4. Items That NEVER Enter Control Accounts**
Examiners love slipping non-credit or adjustment items into Control Account questions:
• **Cash sales & cash purchases** (no debtor/creditor is created!).
• **Trade discounts** (deducted on invoices before entering Day Books!).
• **Provision for doubtful debts** and **bad debts recovered** (unless re-debited first — normally excluded!).
• **Bills receivable/payable** (only discounted/dishonoured notes alter control where specified; ignore unrelated general ledger provisions).

**Worked Example 1 — Preparing a Sales Ledger Control Account**
*Problem:* Opening Debtors balance (Dr) = ₦120,000; Credit sales = ₦480,000; Cash sales = ₦95,000; Cash & cheques received from debtors = ₦390,000; Discounts allowed = ₦14,000; Returns inwards = ₦16,000; Bad debts written off = ₦10,000; Provision for doubtful debts = ₦8,000; Dishonoured cheque = ₦22,000; Contra set-off to Purchases Ledger = ₦18,000. Find Closing Debtors balance.
*Solution:*
1. **Total Debits** (ignore Cash Sales ₦95,000!): 120,000 + 480,000 + 22,000 = **₦622,000**.
2. **Total Credits** (ignore Provision ₦8,000!): 390,000 + 14,000 + 16,000 + 10,000 + 18,000 = **₦448,000**.
3. **Closing Debtors Balance (c/d)** = ₦622,000 − ₦448,000 = **₦174,000** (Debit).

**Worked Example 2 — Set-Off (Contra) Entry Double Entry**
*Problem:* Musa owes us ₦30,000 (Sales Ledger) and we owe Musa ₦18,000 (Purchases Ledger). Both parties agree to settle the smaller balance by contra. What is the double entry?
*Solution:*
1. Cancel the smaller amount (**₦18,000**) from both accounts: **Dr Purchases Ledger Control (Creditors) ₦18,000 | Cr Sales Ledger Control (Debtors) ₦18,000**.
2. Musa now owes us only **₦12,000** net.`,
    traps: [
      '**Cash sales**, **trade discounts**, and **Provision for Doubtful Debts** NEVER enter the Sales Ledger Control Account!',
      'A **set-off (contra)** reduces BOTH Control Accounts — **Dr Creditors Control**, **Cr Debtors Control** — always using the **smaller** of the two overlapping balances.',
      'Control accounts are posted from **Day Book totals** (independent source), NOT copied from the individual ledger accounts.',
    ],
  },

  'syl-ibass-accounting-355': {
    title: 'Incomplete Records & Single Entry',
    outline: 'Statement of Affairs, closing−opening capital, mark-up vs margin',
    body: `**1. Meaning of Incomplete Records (Single Entry)**
Many small shopkeepers, market traders, and artisans do not keep full double-entry ledgers. Instead, they hold only a bank passbook, a list of debtors/creditors, and rough notebooks. Accountants must reconstruct profit and full financial statements from these **incomplete records** using three standard tools: **Statement of Affairs**, **Total Debtors/Creditors Control Accounts**, and **Mark-up / Margin percentages**.

**2. Method 1 — Comparison of Capital (Statement of Affairs)**
When even sales and purchases totals are missing, prepare two **Statements of Affairs** (mini Balance Sheets: *Assets − Liabilities = Capital*) — one at the **start** of the year to find **Opening Capital**, and one at the **end** of the year to find **Closing Capital**. Then apply the capital profit formula:

**Net Profit = Closing Capital + Drawings − Opening Capital − Additional Capital Introduced**

*(Logic: Drawings took wealth out of the business during the year, so add them back to see what profit was truly earned. Fresh capital brought in by the owner did NOT come from trading, so subtract it!)*

**3. Method 2 — Reconstructing Credit Sales & Purchases**
Using Control Accounts (often called the **Analysis Method**):
• **Credit Sales** = Closing Debtors + Cash received from debtors + Discounts allowed + Returns inwards + Bad debts written off − Opening Debtors.
  *Total Sales = Cash Sales + Credit Sales.*
• **Credit Purchases** = Closing Creditors + Cash paid to creditors + Discounts received + Returns outwards − Opening Creditors.
  *Total Purchases = Cash Purchases + Credit Purchases.*

*(Remember to compute **Cash Sales** by building a Cash Book summary: add Cash banked + Cash expenses + Cash drawings + Closing cash − Opening cash!)*

**4. Mark-up vs Margin (One of JAMB’s Most Tested Topics!)**
When stock or sales or purchases are missing (for instance, destroyed in a fire!), examiners give either **Mark-up** or **Margin** to unlock Gross Profit and Cost of Goods Sold:
• **Mark-up** expresses Gross Profit as a fraction/percentage of **COST of Goods Sold**:
  **Mark-up = Gross Profit ÷ COGS**
• **Margin** expresses Gross Profit as a fraction/percentage of **SELLING PRICE (Sales)**:
  **Margin = Gross Profit ÷ Sales**

**The Instant Fraction Conversion Shortcut:**
• If **Mark-up = 1 / n** (of Cost), then **Margin = 1 / (n + 1)** (of Sales)!
  *(Example: 25% mark-up = 1/4 → Margin = **1/5 = 20%**! 50% mark-up = 1/2 → Margin = **1/3 = 33.3%**!)*
• If **Margin = 1 / n** (of Sales), then **Mark-up = 1 / (n − 1)** (of Cost)!
  *(Example: 20% margin = 1/5 → Mark-up = **1/4 = 25%**! 25% margin = 1/4 → Mark-up = **1/3 = 33.3%**!)*

**Worked Example 1 — Net Profit from Statement of Affairs**
*Problem:* On 1 January, Bola had Assets of ₦500,000 and Liabilities of ₦140,000. On 31 December, her Assets were ₦720,000 and Liabilities were ₦180,000. During the year she withdrew ₦65,000 for personal use and injected ₦40,000 savings as extra capital. Calculate her Net Profit.
*Solution:*
1. Opening Capital = ₦500,000 − ₦140,000 = **₦360,000**.
2. Closing Capital = ₦720,000 − ₦180,000 = **₦540,000**.
3. **Net Profit** = Closing Capital + Drawings − Opening Capital − Additional Capital
   = ₦540,000 + ₦65,000 − ₦360,000 − ₦40,000 = **₦205,000**.

**Worked Example 2 — Finding Missing Closing Stock Using Mark-up**
*Problem:* Opening Stock = ₦50,000; Purchases = ₦310,000; Sales = ₦400,000. The trader prices all goods at a uniform **25% mark-up on cost**. Estimate the closing stock (destroyed in a fire!).
*Solution:*
1. Convert mark-up to margin: 25% = **1/4** mark-up → Margin = **1/(4+1) = 1/5 = 20%** of Sales!
2. Gross Profit = 20% × ₦400,000 = **₦80,000**.
3. COGS = Sales − Gross Profit = ₦400,000 − ₦80,000 = **₦320,000**.
4. Goods available for sale = Opening Stock + Purchases = ₦50,000 + ₦310,000 = **₦360,000**.
5. **Estimated Closing Stock** = ₦360,000 − ₦320,000 = **₦40,000**.`,
    traps: [
      'Never apply a **mark-up %** directly to **Sales** — convert it to **Margin** first (**1/n → 1/(n+1)**)!',
      'Always **ADD Drawings** and **SUBTRACT Additional Capital** when finding profit from Closing − Opening Capital.',
      'Reconstructing sales from Debtors only gives **CREDIT sales** — always add **cash sales** separately to find Total Sales.',
    ],
  },
};
