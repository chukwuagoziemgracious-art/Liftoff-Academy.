import type { AuthoredLesson } from './types.ts';

export const ACCOUNTING_LESSONS: Record<string, AuthoredLesson> = {
  'syl-ibass-accounting-347': {
    title: 'Nature & Significance of Bookkeeping & Accounting',
    outline: 'Bookkeeping vs accounting, GAAP concepts, double entry, users',
    body:
      '• **Bookkeeping** = daily recording of financial transactions. **Accounting** = classifying, summarizing, interpreting, and reporting financial results for decision-making.\n' +
      '• **Fundamental Accounting Equation:** **Assets = Capital + Liabilities**.\n' +
      '• **Key Concepts:** *Entity* (business separate from owner), *Going Concern*, *Accruals/Matching*, *Prudence/Conservatism* (don’t overstate profit/assets!), *Consistency*, *Historical Cost*, *Materiality*.\n' +
      '• **Golden Rule:** **DR Receiver / Increase in Asset or Expense** | **CR Giver / Increase in Liability, Capital, or Income**.',
    traps: ['**Prudence** requires providing for anticipated **losses** immediately — NEVER counting unrealized **profits** until earned!'],
  },
  'syl-ibass-accounting-349': {
    title: 'Ethics, Professional & Regulatory Bodies in Accounting',
    outline: 'ICAN, ANAN, FRC, IFRS, integrity, objectivity, confidentiality',
    body:
      '**Nigerian & Global Bodies:** **ICAN** (Institute of Chartered Accountants of Nigeria), **ANAN** (Association of National Accountants of Nigeria), **FRC** (Financial Reporting Council), **IASB** (issues **IFRS**).\n' +
      '**Fundamental Ethics:** **Integrity** (honest), **Objectivity** (unbiased), **Professional Competence**, **Confidentiality** (protect client data), **Professional Behaviour**.',
    traps: ['In Nigeria, the **FRC** oversees accounting/auditing standards — **ICAN** & **ANAN** license professional accountants!'],
  },
  'syl-ibass-accounting-350': {
    title: 'The Cash Book (Single, Double, Three-Column & Petty Cash)',
    outline: 'Cash/bank/discount columns, contra entry (C), imprest petty cash',
    body:
      '• **Three-Column Cash Book:** Columns for **Discount, Cash, Bank** on both DR (receipts) and CR (payments). Note: **Discount columns are memorandum totals** (NOT balanced off — posted straight to Discount Allowed DR / Received CR!).\n' +
      '• **Contra Entry ("C"):** Cash deposited into Bank (**DR Bank, CR Cash**) or Cash withdrawn for office (**DR Cash, CR Bank**).\n' +
      '• **Imprest System (Petty Cash):** Starts with fixed **float** (e.g., ₦50,000); reimbursed *exact amount spent* each period to restore float to ₦50,000!',
    traps: ['**Trade discount** never enters the Cash Book — only **cash discount** enters the discount columns!'],
  },
  'syl-ibass-accounting-351': {
    title: 'Bank Transactions & Reconciliation Statements',
    outline: 'Unpresented cheques, uncredited lodgements, bank charges, NSF',
    body:
      '**Step 1: Adjust Cash Book** for items already on Bank Statement (bank charges, standing orders, direct credits, **dishonoured/NSF cheques**, dividends).\n' +
      '**Step 2: Reconcile to Bank Statement:**\n' +
      '• Adjusted Cash Book Balance **+ Unpresented Cheques** (issued, not yet cashed) **− Uncredited Lodgements/Deposits** (paid in, not yet cleared) = **Bank Statement Balance**!',
    traps: ['**Unpresented cheques** are **ADDED** to Adjusted Cash Book to reach Bank Statement balance; **uncredited deposits** are **SUBTRACTED**!'],
  },
  'syl-ibass-accounting-352': {
    title: 'Final Accounts of a Sole Trader (Adjustments)',
    outline: 'Trading/P&L, balance sheet, accruals/prepayments, bad debts, depreciation',
    body:
      '• **Gross Profit = Sales − Returns In − Cost of Goods Sold** (`Opening Stock + Purchases − Returns Out + Carriage In − Closing Stock`).\n' +
      '• **Net Profit = Gross Profit + Other Income − Operating Expenses** (incl. **Carriage Outwards!**).\n' +
      '• **Year-End Adjustments:** **Accrued expense** (+ expense, Current Liability); **Prepaid expense** (− expense, Current Asset); **Provision for Doubtful Debts** (only the *change* goes to P&L — full provision deducted from Debtors on Balance Sheet!).\n' +
      '• **Depreciation:** Straight-line = `(Cost − Scrap) / Life` | Reducing Balance = `% × Net Book Value`.',
    traps: ['**Carriage INWARDS** goes into **Trading Account** (Cost of Goods Sold); **Carriage OUTWARDS** goes into **Profit & Loss** (selling expense)!'],
  },
  'syl-ibass-accounting-353': {
    title: 'Stock Valuation (FIFO, LIFO & Weighted Average)',
    outline: 'Lower of cost or NRV, FIFO vs LIFO vs AVCO effect in inflation',
    body:
      'Accounting rule: Value closing stock at the **lower of Cost and Net Realisable Value (NRV)**.\n' +
      '• **FIFO (First-In, First-Out):** Oldest units sold first → closing stock reflects **latest prices** (in rising prices, gives **HIGHER closing stock & HIGHER profit**!).\n' +
      '• **LIFO (Last-In, First-Out):** Newest sold first (disallowed under IFRS!).\n' +
      '• **Weighted Average (AVCO):** Average cost = `Total Value ÷ Total Units` after each receipt.',
    traps: ['During inflation (rising prices), **FIFO** produces the **highest closing inventory value** and **highest reported profit**!'],
  },
  'syl-ibass-accounting-354': {
    title: 'Control Accounts (Sales & Purchases Ledger)',
    outline: 'Total debtors/creditors, contra set-off, dishonoured cheques, bad debts',
    body:
      '• **Sales Ledger Control (Debtors — Asset, DR bal):**\n' +
      '  - **DR (increase):** Opening bal, Credit sales, Dishonoured cheques, Interest charged.\n' +
      '  - **CR (decrease):** Cash from debtors, **Returns Inwards**, **Discounts Allowed**, Bad debts written off, Contra set-off.\n' +
      '• **Purchases Ledger Control (Creditors — Liability, CR bal):** Opposite side!\n' +
      '**Omit:** **Cash sales/purchases** and **Provision for doubtful debts**!',
    traps: ['**Cash sales** and **provision for doubtful debts** do **NOT** appear in the Sales Ledger Control Account!'],
  },
  'syl-ibass-accounting-355': {
    title: 'Incomplete Records & Single Entry',
    outline: 'Statement of affairs, closing−opening capital, finding sales/purchases',
    body:
      '• **Profit via Capital Comparison:**\n' +
      '  **Net Profit = Closing Capital − Opening Capital + Drawings − Additional Capital Introduced**.\n' +
      '• To build Trading/P&L: reconstruct **Total Sales** via Total Debtors Account (`Cash received + Closing Debtors − Opening Debtors + Cash Sales`) and **Total Purchases** via Total Creditors Account.\n' +
      '• **Mark-up vs Margin:** **Mark-up = Profit / Cost** | **Margin = Profit / Selling Price**. Convert cleanly: **¼ mark-up = ⅕ margin** (`x/y` on cost = `x/(x+y)` on sales)!',
    traps: ['**Drawings** are **ADDED back** to `(Closing − Opening Capital)` when calculating profit — never subtracted!'],
  },
  'syl-ibass-accounting-356': {
    title: 'Manufacturing Accounts',
    outline: 'Prime cost, factory overheads, WIP, cost of production',
    body:
      '• **Prime Cost = Direct Materials Consumed** (`Open RM + Purchases + Carriage In RM − Close RM`) **+ Direct Labour + Direct Expenses (royalties)**.\n' +
      '• **Total Production Cost = Prime Cost + Factory Overheads** (power, supervisor wages, factory rent/depreciation) **+ Opening WIP − Closing WIP**.\n' +
      'Finished goods produced then transfer to the **Trading Account** just like "Purchases"!',
    traps: ['**Office rent, salesman salaries, and advertising** are **admin/selling expenses (P&L)** — NEVER factory overheads!'],
  },
  'syl-ibass-accounting-357': {
    title: 'Accounts of Not-For-Profit Organizations (Clubs)',
    outline: 'Receipts & Payments vs Income & Expenditure, subscriptions, accumulated fund',
    body:
      '• **Receipts & Payments Account:** Simply a summarized **Cash Book** (cash basis; includes capital items like new buildings + prior/future years!).\n' +
      '• **Income & Expenditure Account:** Like **P&L** (**accruals basis!** — ONLY current year revenue items, NO capital items; yields **Surplus** or **Deficit**!).\n' +
      '• **Accumulated Fund = Total Assets − Total Liabilities** (equivalent of Capital!).\n' +
      '• **Subscriptions Adjustment:** Received + Closing Owing + Opening Advance − Opening Owing − Closing Advance = **Income for the year**.',
    traps: ['**Subscriptions received in advance** at year-end are a **Current Liability**; **subscriptions in arrears** are a **Current Asset**!'],
  },
  'syl-ibass-accounting-358': {
    title: 'Departmental Accounts',
    outline: 'Columnar Trading/P&L, bases of apportioning shared overheads',
    body:
      'Tracks profitability **separately for each department** (Dept A, Dept B) side by side.\n' +
      '**Standard Overhead Apportionment Bases:**\n' +
      '• **Rent, Rates, Cleaning:** Floor area occupied.\n' +
      '• **Electricity / Lighting:** Number of light points / meter / wattage.\n' +
      '• **Canteen / Staff welfare:** Number of employees.\n' +
      '• **Selling / Commission / Discount Allowed:** Sales turnover ratio.\n' +
      '• **Insurance of Stock / Depreciation:** Asset or stock value.',
    traps: ['**Direct departmental costs** are charged straight to that department — NEVER split by a ratio!'],
  },
  'syl-ibass-accounting-359': {
    title: 'Branch Accounts',
    outline: 'Cost vs cost-plus billing, unrealized profit, goods in transit',
    body:
      'Head Office monitors dependent branches using three pricing methods:\n' +
      '1. **At Cost:** Simple profit tracking.\n' +
      '2. **At Cost + Mark-up (Selling Price):** Helps control pilferage! Year-end **Branch Stock Adjustment** strips out **unrealized profit loading** inside unsold branch closing stock.\n' +
      '3. **Goods / Cash in Transit:** Deduct/track at year-end so Head Office & Branch current accounts agree.',
    traps: ['Unrealized profit inside branch closing stock must be **eliminated** before reporting true company profit!'],
  },
  'syl-ibass-accounting-360': {
    title: 'Joint Venture Accounts',
    outline: 'Temporary partnership, Memorandum JV Account, co-venturer settlement',
    body:
      'A **Joint Venture** is a **temporary partnership** for a single project (e.g., importing one container of goods) — **no firm name**, profits/losses shared per agreement.\n' +
      '• **Memorandum Joint Venture Account:** Combines ALL revenue & ALL expenses of both partners to compute total **profit/loss** (NOT part of double entry!).\n' +
      '• Each venturer keeps **one personal account** for the other partner to compute final cash settlement due.',
    traps: ['A Joint Venture has **no continuous firm name** and dissolves automatically once the specific venture ends!'],
  },
  'syl-ibass-accounting-362': {
    title: 'Introduction to Company Accounts',
    outline: 'Authorized/issued capital, share issue, reserves, appropriation',
    body:
      '• **Share Capital Hierarchy:** **Authorized (Nominal)** ≥ **Issued** ≥ **Called-up** ≥ **Paid-up**.\n' +
      '• **Share Issue at Premium:** Excess above par value goes to **Share Premium Account** (a **Capital Reserve** — cannot pay cash dividends!).\n' +
      '• **Appropriation Account:** Allocates Profit After Tax to **General Reserve**, **Proposed/Interim Dividends**, and **Retained Earnings**.\n' +
      '• **Debenture interest** is an **expense** (P&L), while **share dividends** are an **appropriation of profit**!',
    traps: ['**Debenture interest** reduces profit in P&L; **dividends** are paid *after* profit is determined (Appropriation)!'],
  },
  'syl-ibass-accounting-363': {
    title: 'Public Sector Accounting',
    outline: 'Cash basis, Consolidated Revenue Fund, virement, warrants, IPSAS',
    body:
      'Public sector (government) accounts focus on **accountability & budget compliance** rather than profit (**traditionally Cash Basis**, transitioning to accrual **IPSAS**!).\n' +
      '• **Consolidated Revenue Fund (CRF):** Main account receiving federal/state revenue.\n' +
      '• **Virement:** Authorized transfer of unused funds from one budget sub-head to another.\n' +
      '• **Key Documents:** Payment Voucher (PV), Warrant (release of funds), Cashbook, Vote Book (tracks spending limits).',
    traps: ['**Virement** moves approved funds between budget lines **within the same year** — it does NOT create extra total spending!'],
  },
  'syl-ibass-accounting-364': {
    title: 'Information Technology in Accounting',
    outline: 'Spreadsheets, accounting packages (Sage/QuickBooks), cloud, controls',
    body:
      'Modern tools (Excel, QuickBooks, Sage, Tally, Xero) automate **posting, trial balances, payroll, bank feeds, VAT, and real-time dashboards** — cutting arithmetic errors and saving massive time.\n' +
      '**Core Controls:** Passwords/role-based access, daily backups, audit trails, antivirus, input validation (*GIGO: Garbage In, Garbage Out*!).',
    traps: ['Software eliminates **addition/posting errors**, NOT **human input errors** (wrong account or wrong invoice amount)!'],
  },
};
