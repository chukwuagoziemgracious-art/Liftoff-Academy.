import type { AuthoredLesson } from './types.ts';

export const ACCOUNTING_PART_2B: Record<string, AuthoredLesson> = {
  'syl-ibass-accounting-360': {
    title: 'Joint Venture Accounts',
    outline: 'Temporary partnership, Memorandum JV, profit-sharing',
    body: `**1. Meaning & Features of a Joint Venture**
A **Joint Venture** is a **temporary, short-term business arrangement** formed by two or more parties (**co-venturers**) to execute **one specific project or transaction** (e.g., jointly building a bridge, importing a shipment of rice, underwriting a share issue, or co-developing a housing estate) and share the resulting profit or loss in an agreed ratio. Once the project ends and cash is settled, the joint venture **automatically dissolves**.

**Key Differences: Joint Venture vs Partnership:**
• **Duration:** Temporary (one specific venture) vs ongoing indefinite business.
• **Firm Name:** Normally operates **without** a separate firm name vs registered business name.
• **Books:** Usually **no separate set of books** (each venturer records own dealings + a combined *Memorandum Joint Venture Account*) vs full separate partnership books.
• **Implied Authority / Going Concern:** Ends automatically on completion — no goodwill valuation on exit!

**2. Accounting Methods for Joint Ventures**
The **standard examination method** (when no separate bank account or books exist) uses **two accounts**:
1. **Joint Venture with [Co-Venturer] Account** — kept *inside each co-venturer's own double-entry books*. It records ONLY what **that specific venturer** spent, received, or earned on the project (plus their share of profit/loss!).
   – *Debit:* Own purchases/materials supplied, own expenses paid, own share of net profit.
   – *Credit:* Own cash sales/proceeds received, unsold stock taken over personally, final settlement cash received.
2. **Memorandum Joint Venture Account** — a **combined summary statement** (NOT part of the double-entry books!) compiled by copying *both* venturers' costs, revenues, and unsold stocks together solely to compute the **overall Joint Venture Net Profit or Loss**.
   – *Debit:* All purchases & expenses paid by Venturer A and Venturer B.
   – *Credit:* All sales proceeds received by A and B + any stock taken over by A or B.
   – *Balancing figure:* Net Profit (divided in agreed ratio — or **equally** if no ratio is stated!).

*(Alternative method when a separate joint bank account IS opened: record full double entry in separate Joint Bank, Joint Venture, and Co-venturers' Capital Accounts.)*

**3. Settlement at End of Venture**
After each co-venturer credits or debits their share of net profit inside their own **Joint Venture with [Partner]** account, the **closing balance** tells you **who owes whom**:
• **Debit balance** in A's "JV with B" account → **B owes A** that cash!
• **Credit balance** in A's "JV with B" account → **A owes B** that cash!
Notice both partners' balances must be **exact mirror images** (same figure, opposite sides!).

**Worked Example 1 — Complete Joint Venture Problem**
*Problem:* **Ada** and **Bola** enter a joint venture to buy and sell cocoa, sharing profits **3 : 2**. Ada buys cocoa for ₦300,000, pays freight ₦20,000, and sells part of it for ₦420,000. Bola pays warehouse rent ₦15,000, packing ₦5,000, and sells the rest for ₦180,000, keeping unsold cocoa valued at ₦10,000. Prepare the profit share and state the final cash settlement.
*Solution:*
1. **Memorandum Joint Venture Account:**
   - *Debits (All costs):* Ada (300,000 + 20,000) = ₦320,000; Bola (15,000 + 5,000) = ₦20,000 → Total = **₦340,000**.
   - *Credits (All revenues + stock taken):* Ada sales ₦420,000 + Bola sales ₦180,000 + Bola stock taken ₦10,000 = **₦610,000**.
   - **Total Net Profit** = ₦610,000 − ₦340,000 = **₦270,000**.
2. **Profit Share (3 : 2):**
   - **Ada** = 3/5 × ₦270,000 = **₦162,000**.
   - **Bola** = 2/5 × ₦270,000 = **₦108,000**.
3. **Final Settlement (Ada's "JV with Bola" Account):**
   - *Dr:* Costs ₦320,000 + Profit share ₦162,000 = **₦482,000**.
   - *Cr:* Sales collected ₦420,000.
   - Balance = ₦482,000 − ₦420,000 = **₦62,000 (Debit)** → **Bola pays Ada ₦62,000**! *(Check Bola: collects 180k + keeps 10k = 190k; spent 20k + profit 108k = 128k; excess cash held = 190k − 128k = **₦62,000**!)*

**Worked Example 2 — Joint Venture Ending in a Loss (No Ratio Stated)**
*Problem:* **Chidi** and **Danjuma** run a joint venture selling tomatoes with **no agreed profit-sharing ratio**. Chidi pays ₦250,000 for tomatoes and ₦30,000 for haulage, then collects ₦210,000 from sales. Danjuma pays ₦20,000 for market stall fees and sells the balance for ₦50,000. Find each venturer's share of profit or loss and the final cash settlement.
*Solution:*
1. **Memorandum Joint Venture Account:**
   - *Debits (All costs):* Chidi (250,000 + 30,000) = ₦280,000; Danjuma = ₦20,000 → Total = **₦300,000**.
   - *Credits (All sales):* Chidi ₦210,000 + Danjuma ₦50,000 = **₦260,000**.
   - **Net Loss** = ₦300,000 − ₦260,000 = **₦40,000**.
2. **Share of Loss (No Ratio Stated → Equal Split!):**
   - **Chidi** = ½ × ₦40,000 = **₦20,000 loss**.
   - **Danjuma** = ½ × ₦40,000 = **₦20,000 loss**.
3. **Final Settlement (Chidi's "JV with Danjuma" Account):**
   - *Dr:* Costs ₦280,000.
   - *Cr:* Sales collected ₦210,000 + Share of loss ₦20,000 = **₦230,000**.
   - Balance = ₦280,000 − ₦230,000 = **₦50,000 (Debit)** → **Danjuma pays Chidi ₦50,000**! *(Check Danjuma: collected ₦50,000 less ₦20,000 spent = ₦30,000 surplus cash held, plus his ₦20,000 share of loss = **₦50,000 payable to Chidi**!)*`,
    traps: [
      'The **Memorandum Joint Venture Account** is **NOT part of the double-entry system** — it exists solely to calculate total profit/loss to share!',
      'Unsold stock **taken over by a co-venturer** is **credited** to Memorandum JV and **credited** to that co-venturer’s personal JV account (reducing what is owed to them).',
      'If no profit-sharing ratio is stated, joint venturers share profits and losses **equally**.',
    ],
  },

  'syl-ibass-accounting-362': {
    title: 'Introduction to Company Accounts',
    outline: 'Shares, par vs premium, Appropriation Account, bonus vs rights issue',
    body: `**1. Nature of a Limited Liability Company**
A **limited liability company** (Private **Ltd** or Public **PLC**) is a separate legal person created under **CAMA 2020** whose owners (**shareholders**) enjoy **limited liability** — they can lose only the amount invested or unpaid on their shares. Rather than one single Capital account, company equity is split into **Share Capital**, **Reserves**, and **Retained Earnings**.

**2. Hierarchy of Share Capital**
Examiners test these five definitions in exact sequence:
1. **Authorised (Nominal / Registered) Share Capital:** The **maximum** value of shares the company is legally permitted to issue under its Memorandum of Association (e.g., 10,000,000 shares of ₦1 each).
2. **Issued Share Capital:** The portion actually offered and allotted to investors.
3. **Subscribed Share Capital:** Shares applied for and taken up by the public.
4. **Called-Up Share Capital:** The part of subscribed capital directors have asked shareholders to pay so far.
5. **Paid-Up Share Capital:** Cash actually received from shareholders (*Called-Up minus Calls in Arrears!*).

**3. Classes of Shares & Issue Prices**
• **Ordinary Shares (Equities):** True risk-taking owners with **voting rights**; receive **variable dividends** paid *last* (zero in loss years!) and rank last on liquidation.
• **Preference Shares:** Receive a **fixed % dividend** *before* ordinary shareholders, usually carry no normal voting right. (*Cumulative preference shares* carry missed past dividends forward until profits return!)
• **Issue at Par:** Issued equal to face/nominal value (e.g., ₦1.00 share sold for ₦1.00).
• **Issue at a Premium:** Issued *above* nominal value (e.g., ₦1.00 share sold for ₦1.60). The **₦0.60 excess** goes to the **Share Premium Account** — a **Capital Reserve** that **CANNOT** be used to pay cash dividends (used only for bonus issues, writing off preliminary/issue expenses, or redeeming preference shares!).
• **Issue at a Discount:** Below nominal value (strictly restricted under company law!).
• **Bonus (Scrip) Issue vs Rights Issue:** A **bonus issue** gives **free extra shares** to existing owners by capitalising reserves (no cash raised!). A **rights issue** offers existing shareholders new shares **for cash at a discount** to market price to raise new funds.

**4. Debentures vs Shares (Crucial Distinction!)**
**Debentures** are **long-term loan certificates** — debenture holders are **CREDITORS, NOT owners!** Debenture **interest** is a **fixed legal charge** payable *even if the company makes a loss* and is debited to the **Profit & Loss Account** (*before* arriving at profit!), **NOT** in the Appropriation Account!

**5. Profit & Loss Appropriation Account**
Shows how **Net Profit after Tax** (plus Retained Earnings brought forward) is distributed:
• **Debited (Uses):** Transfer to **General Reserve**, **Dividends** (*Interim + Proposed/Final* on preference & ordinary shares), **Preliminary expenses written off**, and **Taxation** (if shown pre-tax).
• **Balance Carried Forward:** Unappropriated profit (**Retained Earnings**) added to Reserves on the Balance Sheet!

**Worked Example 1 — Share Issue at Premium**
*Problem:* Eko PLC has Authorised Capital of 5,000,000 ordinary shares of ₦1 each. It issues **2,000,000 shares at ₦1.40 per share**, fully subscribed and paid. Show the journal entry and Balance Sheet equity figures.
*Solution:*
1. Cash received = 2,000,000 × ₦1.40 = **₦2,800,000** (**Dr Bank ₦2,800,000**).
2. Share Capital (at **par value**!) = 2,000,000 × ₦1.00 = **₦2,000,000** (**Cr Ordinary Share Capital ₦2,000,000**).
3. Share Premium = 2,000,000 × ₦0.40 = **₦800,000** (**Cr Share Premium Account ₦800,000**).
4. Total Shareholders’ Funds = **₦2,800,000**.

**Worked Example 2 — Dividend & Appropriation Calculation**
*Problem:* A company earned Profit after Tax of **₦900,000** (Retained profit b/f = ₦120,000). Issued capital: **₦500,000 of 8% Preference Shares** and **₦2,000,000 of Ordinary Shares**. Directors transfer **₦150,000 to General Reserve** and declare a **10% ordinary dividend**. Find Retained Earnings carried forward.
*Solution:*
1. Available profit = ₦900,000 + ₦120,000 = **₦1,020,000**.
2. Less: Preference dividend (8% × ₦500,000 = ₦40,000) + Ordinary dividend (10% × ₦2,000,000 = ₦200,000) + General Reserve (₦150,000) = **₦390,000**.
3. **Retained Earnings c/f** = ₦1,020,000 − ₦390,000 = **₦630,000**.`,
    traps: [
      '**Share Premium** is a **Capital Reserve** — it **cannot** be paid out as cash dividends!',
      '**Debenture interest** is an **expense in Profit & Loss** (paid even during losses), **NOT** an appropriation of profit.',
      '**Share Capital** is always recorded at **par (nominal) value** — the excess goes strictly into **Share Premium**.',
    ],
  },

  'syl-ibass-accounting-363': {
    title: 'Public Sector Accounting',
    outline: 'Cash basis, CRF, warrants, Appropriation Act, Auditor-General',
    body: `**1. Meaning & Objectives of Public Sector Accounting**
**Public Sector (Government) Accounting** is the system of recording, controlling, reporting, and auditing the finances of Federal, State, and Local Governments and public agencies. Unlike private businesses whose main goal is **profit**, government accounting focuses on:
• **Stewardship and accountability** over taxpayers' money.
• **Strict compliance with the approved budget** (never spending beyond legal authority!).
• **Efficiency of public services** (hospitals, roads, schools, security).

Historically, governments used the **Cash Basis** (recording income only when cash arrives and expenditure only when cash is paid — no depreciation, no accruals!). Today, Nigeria and many nations are transitioning to **Accrual-Basis IPSAS** (*International Public Sector Accounting Standards*) to improve transparency over government debts and fixed assets.

**2. Major Government Funds (1999 Nigerian Constitution)**
• **Consolidated Revenue Fund (CRF):** The **main general purse** of the Federation into which most federally collected revenues (taxes, customs, oil proceeds) are paid and from which **recurrent expenditure** (salaries, overhead, statutory charges like judges' pay and debt servicing) is drawn.
• **Development Fund:** Holds funds specifically earmarked for **capital expenditure** (constructing highways, dams, railways, power plants, universities).
• **Contingencies Fund:** Reserve fund used strictly for **urgent, unforeseen emergencies** (floods, epidemics, disasters) before National Assembly approval can be obtained!
• **Federation Account:** Special constitutional pool sharing oil, customs, and corporate tax revenues among **Federal (52.68%), State (26.72%), and Local Governments (20.60%)** plus **13% derivation** to oil-producing states!

**3. Legal Authority to Spend — Warrants & Appropriation Act**
Even after revenue sits in the CRF, **no civil servant may spend ₦1** without legal authority:
1. **Appropriation Act (Budget):** Annual spending law passed by the National Assembly and signed by the President.
2. **Warrants** (formal spending letters signed by the **Minister of Finance**!):
   • *General Warrant (GW):* Authorises routine budgeted recurrent spending once the Appropriation Act is signed.
   • *Provisional General Warrant (PGW):* Allows essential spending up to **6 months** (max prior year's rate) if the new year's budget is delayed past 1 January!
   • *Development Fund General Warrant (DFGW):* Releases capital project funds.
   • *Virement Warrant (VW):* Authorises **transferring surplus funds** from one budget sub-head where savings occurred to another under-funded sub-head **within the same head** (keeps total budget unchanged!).
   • *Supplementary Warrant:* Releases extra money approved via a Supplementary Appropriation Act.

**4. Key Public Finance Officers & Oversight**
• **Accountant-General of the Federation (AGF):** Chief accounting officer running the Treasury (**Treasury Single Account — TSA**) and preparing consolidated national accounts.
• **Auditor-General for the Federation (AuGF):** **Independent external auditor** appointed to examine government accounts and submit audit reports to the National Assembly (*cannot be removed easily to protect independence!*).
• **Public Accounts Committee (PAC):** Parliamentary oversight committee examining the Auditor-General's reports — by democratic tradition, **chaired by a member of the opposition party** for fearless accountability!

**Worked Example 1 — Choosing the Correct Warrant**
*Problem:* On 5 January, the National Assembly has not yet passed the new annual budget, yet federal ministries must pay civil servants' salaries and electricity bills. Which warrant authorises this temporary spending?
*Solution:*
1. A **Provisional General Warrant (PGW)** issued by the Minister of Finance (valid up to 6 months, capped at the previous year's proportional spending rate!).

**Worked Example 2 — Virement vs Supplementary Budget**
*Problem:* A ministry has ₦40 million left unspent under "Office Stationery" and needs an extra ₦40 million under "Fuel & Generators" inside the *same* budget head. Does it need a brand-new Appropriation Act?
*Solution:*
1. **No.** Because total approved expenditure does not increase, the ministry applies for a **Virement Warrant** to transfer surplus funds from one sub-head to another.`,
    traps: [
      '**Virement** transfers surplus money **between sub-heads** without raising the total approved budget!',
      'Recurrent spending comes from the **Consolidated Revenue Fund (CRF)**; capital projects come from the **Development Fund**.',
      'The **Public Accounts Committee (PAC)** is always chaired by an **opposition member** to keep government auditing impartial.',
    ],
  },

  'syl-ibass-accounting-364': {
    title: 'Information Technology in Accounting',
    outline: 'Spreadsheets, QuickBooks/Sage/Tally, ERP, cloud, security',
    body: `**1. Transition from Manual Books to Computerised Accounting**
In a manual system, clerks write journals by hand, post ledgers line by line, cast columns mentally, and hunt for Trial Balance discrepancies for days. Today, almost every medium and large business uses **Accounting Information Systems (AIS)** — integrated software and hardware that automate recording, posting, reconciliation, invoicing, payroll, tax (VAT/PAYE), and real-time financial reporting.

**2. Common Software Categories**
• **Electronic Spreadsheets (Microsoft Excel, Google Sheets):** Ideal for budgets, cash-flow forecasts, depreciation schedules, variance charts, and small-business summaries using built-in formulas (*SUM, IF, VLOOKUP, pivot tables*).
• **Dedicated Accounting Packages (QuickBooks, Sage 50, Tally Prime, Zoho Books, Xero):** Automatically convert a single sales invoice entry into double-entry postings across Sales Ledger, Inventory, VAT, and Trial Balance simultaneously!
• **Enterprise Resource Planning — ERP (SAP, Oracle NetSuite, Odoo):** Massive integrated suites connecting **accounting, payroll/HR, manufacturing, warehouse inventory, procurement, and customer sales (CRM)** across multiple branches in real time.
• **Cloud Accounting:** Stores books securely on remote online servers so managers and auditors can access live reports from any phone or laptop anywhere with internet access.

**3. Advantages of Computerised Accounting**
1. **Speed and Efficiency:** Processes thousands of invoices and payroll slips in seconds.
2. **Arithmetic Accuracy:** Eliminates addition, carrying, and single-sided posting errors (every automated entry forces *Debits = Credits*!).
3. **Instant Reporting:** Generates Trial Balance, Income Statement, Balance Sheet, Aged Debtors list, and VAT returns at the click of a button.
4. **Automatic Stock & Tax Tracking:** Deducts inventory immediately on POS checkout and computes VAT/WHT automatically.
5. **Easy Backups & Space Saving:** Replaces bulky physical filing cabinets with searchable digital archives.

**4. Risks, Limitations & Internal Controls**
Technology removes *arithmetic* mistakes, **NOT human judgement errors**! This is the famous rule **GIGO — Garbage In, Garbage Out**: if a clerk mistakenly codes a motor vehicle purchase (capital) as fuel expense (revenue), the computer faithfully prints wrong profit figures!

Other major threats include **cyberattacks/hacking, ransomware, power outages, hardware failure, accidental deletion, insider fraud, and software licensing costs**. Good internal IT controls defend against them:
• **Strong passwords & Two-Factor Authentication (2FA)**
• **Role-based access control** (a cashier cannot edit approved audited reports or delete old invoices!)
• **Complete Audit Trails** (system logs showing *who* entered, edited, or deleted every record and *when*)
• **Regular encrypted off-site/cloud backups** plus **UPS / surge protectors** against power failure
• **Firewalls, antivirus software, and staff training** against phishing scams.

**Worked Example 1 — Evaluating Computerised Error Detection**
*Problem:* A firm installed Sage accounting software, yet its Net Profit is overstated by ₦500,000 because a clerk recorded a bank loan received as "Sales Revenue." Why didn't the computer stop this?
*Solution:*
1. The entry obeyed double-entry rules (**Dr Bank ₦500,000 | Cr Sales ₦500,000**), so the Trial Balance still agreed!
2. This illustrates **GIGO (Garbage In, Garbage Out)**: accounting software stops *mathematical and imbalance* errors, **not** human errors of **principle or misclassification**.

**Worked Example 2 — Choosing Essential Controls**
*Problem:* Suggest two IT security controls that prevent a junior accounts clerk from quietly altering last month's cash receipt amounts after banking.
*Solution:*
1. **Role-based access permissions / period-locking:** Lock closed months with manager-only passwords so clerks cannot edit past records.
2. **Audit trail logging:** Maintain an uneditable system log tracking user ID, timestamp, old value, and new value for every change.`,
    traps: [
      'Accounting software eliminates **casting/addition and single-entry imbalance errors** — it does **NOT** prevent **GIGO (errors of principle/misclassification)** entered by humans!',
      'An **audit trail** permanently records *who* created or modified each entry and *when*, deterring insider fraud.',
      '**Cloud accounting** allows real-time remote access and automated off-site backup, reducing local fire/theft loss risk.',
    ],
  },
};
