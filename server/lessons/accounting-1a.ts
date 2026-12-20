import type { AuthoredLesson } from './types.ts';

export const ACCOUNTING_PART_1A: Record<string, AuthoredLesson> = {
  'syl-ibass-accounting-347': {
    title: 'Nature & Significance of Bookkeeping & Accounting',
    outline: 'Bookkeeping vs accounting, A=C+L equation, double entry, concepts',
    body: `**1. Meaning of Bookkeeping and Accounting**
**Bookkeeping** is the routine, systematic daily recording of financial transactions in monetary terms inside the books of prime entry (journals and cash books) and ledgers. It focuses strictly on accurate clerical entry of receipts, payments, purchases, and sales.

**Accounting** is much broader. It covers **recording, classifying, summarising, analysing, interpreting, and communicating** financial information to interested stakeholders so they can make sound economic decisions. In short, bookkeeping is the recording foundation, while accounting turns those raw records into meaningful financial statements (Income Statement and Statement of Financial Position) and advice.

**2. Users of Accounting Information**
Different groups read financial statements for different reasons:
• **Owners / Shareholders:** Want to know whether the business is profitable, growing, and paying fair dividends or returns on capital.
• **Management:** Uses internal reports (budgets, costings) to plan, control expenses, price goods, and improve efficiency.
• **Creditors and Suppliers:** Assess short-term liquidity to decide whether the firm can pay trade debts on time.
• **Banks and Lenders:** Check solvency, profitability, and collateral before granting loans or overdrafts.
• **Government and Tax Authorities (e.g., FIRS, State IRS):** Determine accurate income tax, Company Income Tax (CIT), and Value Added Tax (VAT) payable.
• **Employees and Trade Unions:** Negotiate fair wages, bonuses, and job security.
• **Prospective Investors and the Public:** Compare competing companies before buying shares or judging corporate responsibility.

**3. The Fundamental Accounting Equation & Double Entry**
Every transaction affects at least two accounts so that the books always balance. This balance is expressed by the **Accounting Equation**:

**Assets = Capital + Liabilities**
*(Rearranged: **Capital = Assets − Liabilities**, and **Liabilities = Assets − Capital**)*

• **Assets** are resources owned or controlled by the business that bring future economic benefit: *Non-current (fixed) assets* like land, buildings, vehicles, and machinery; and *Current assets* like inventory (stock), trade receivables (debtors), cash at bank, and cash in hand.
• **Liabilities** are debts owed by the business to outsiders: *Non-current liabilities* like long-term bank loans and debentures; and *Current liabilities* like trade payables (creditors), bank overdrafts, and accrued expenses.
• **Capital (Owner's Equity)** is the owner's residual claim on the assets of the business after deducting liabilities.

**Golden Rules of Double Entry:**
• **Assets & Expenses:** **Debit** to increase; **Credit** to decrease.
• **Liabilities, Capital & Revenue (Income):** **Credit** to increase; **Debit** to decrease.

A classic memory aid is **DEAD CLIC**: **D**ebit **E**xpenses, **A**ssets, **D**rawings; **C**redit **L**iabilities, **I**ncome, **C**apital.

**4. Fundamental Accounting Concepts and Conventions**
Standard rules ensure accounts prepared by different firms can be understood and compared:
• **Business Entity Concept:** The business is treated as legally separate from its owner. Personal expenses paid from business cash are recorded as **Drawings**, never as business expenses.
• **Going Concern Concept:** Assumes the business will continue operating for the foreseeable future and is not about to be liquidated, justifying reporting fixed assets at cost less depreciation rather than forced-sale scrap value.
• **Money Measurement Concept:** Only items that can be reliably expressed in monetary terms (e.g., ₦) are recorded. Staff morale, manager brilliance, or customer loyalty cannot enter the ledger directly.
• **Dual Aspect Concept:** Every transaction has a giving and receiving aspect — total debits must always equal total credits.
• **Historical Cost Concept:** Assets are recorded at their original purchase cost at the date of acquisition, ensuring objectivity and verifiable invoices.
• **Accruals / Matching Concept:** Revenues are recognised when **earned** and expenses when **incurred** in the same accounting period, whether cash has been received or paid yet.
• **Prudence / Conservatism Concept:** Accountants must anticipate all possible losses (e.g., creating provisions for doubtful debts) but **never** anticipate unrealised profits until firmly realised.
• **Consistency Concept:** Once an accounting method (such as straight-line depreciation) is chosen, it must be applied consistently from year to year so profits can be compared fairly.
• **Materiality Concept:** Minor items of negligible value (e.g., a ₦500 stapler lasting 5 years) may be expensed immediately instead of depreciated.

**Worked Example 1 — Using the Accounting Equation**
*Problem:* On 1 January, Amina started a boutique in Kaduna with ₦800,000 cash in the bank, bought shop fittings worth ₦250,000 on credit from Kolawole Ltd, and took a ₦150,000 bank loan. What are her total Assets, total Liabilities, and Capital?
*Solution:*
1. **Assets:** Bank cash = ₦800,000 + ₦150,000 loan = ₦950,000; Shop fittings = ₦250,000. Total Assets = **₦1,200,000**.
2. **Liabilities:** Credit purchase (creditor) ₦250,000 + Bank loan ₦150,000 = **₦400,000**.
3. **Capital** = Assets − Liabilities = ₦1,200,000 − ₦400,000 = **₦800,000**.

**Worked Example 2 — Double Entry Journal Entries**
*Problem:* State the account to Debit and the account to Credit when (a) a trader buys goods worth ₦60,000 on credit from Tunde, and (b) the owner takes ₦12,000 worth of goods for family consumption.
*Solution:*
1. **(a)** Credit purchase increases an expense/purchases and creates a liability (creditor): **Dr Purchases ₦60,000 | Cr Tunde (Trade Payable) ₦60,000**.
2. **(b)** Owner taking goods reduces purchases and increases drawings: **Dr Drawings ₦12,000 | Cr Purchases ₦12,000**.`,
    traps: [
      'When an owner withdraws cash or goods for **personal use**, always debit **Drawings** (never Salaries or Expenses) because of the **Business Entity Concept**.',
      'Creating a **Provision for Doubtful Debts** is justified by the **Prudence (Conservatism) Concept** — not Historical Cost or Materiality.',
      '**Cash at bank** is an **Asset**, whereas a **Bank overdraft** is a **Current Liability**.',
    ],
  },

  'syl-ibass-accounting-349': {
    title: 'Ethics, Professional & Regulatory Bodies in Accounting',
    outline: 'ICAN, ANAN, FRCN, CAMA, IFRS, 5 ethical principles',
    body: `**1. Why Accounting Needs Regulation and Ethics**
Financial statements guide bank lending, tax collection, stock market investments, and government policy. If accountants distorted figures to hide losses, inflate profits, or conceal fraud, investors would lose money and the entire economy would lose trust (as seen globally in scandals like Enron and locally in failed banks). To prevent this, Nigeria enforces **statutory laws**, **reporting standards**, **professional bodies**, and a strict **code of ethics**.

**2. Key Nigerian Accounting Bodies & Regulators**
• **ICAN (Institute of Chartered Accountants of Nigeria):** Established by Act of Parliament in **1965**. It is Nigeria's oldest professional accounting body; it trains, examines, certifies (**ACA / FCA**), licenses practising auditors, and disciplines erring members.
• **ANAN (Association of National Accountants of Nigeria):** Founded in 1979 and given statutory backing by Decree No. 76 of **1993**. It admits accounting graduates through its Nigerian College of Accountancy (Jos), awards **CNA / FCNA**, and regulates professional standards.
• **FRCN (Financial Reporting Council of Nigeria):** Created by the FRCN Act of **2011** (replacing the old Nigerian Accounting Standards Board, **NASB**, which issued SAS). It is the **federal government regulator** responsible for developing, adopting, and enforcing **IFRS (International Financial Reporting Standards)** and corporate governance codes in Nigeria.
• **CAMA (Companies and Allied Matters Act):** Enacted originally in 1990 and updated in **2020**, governing company registration (via **CAC**), statutory record-keeping, audit requirements, directors' duties, and publication of annual accounts.
• **SEC (Securities and Exchange Commission) & CBN:** SEC supervises public quoted companies on the Nigerian Exchange (NGX), while CBN prescribes prudential reporting for banks and microfinance institutions.

**3. International vs Local Standards (SAS → IFRS)**
Before 2012, Nigerian companies reported under local **SAS (Statements of Accounting Standards)**. Nigeria transitioned fully to **IFRS** (issued by the **IASB — International Accounting Standards Board**) so Nigerian financial statements can be understood and compared directly by foreign investors worldwide. Public sector entities are simultaneously adopting **IPSAS (International Public Sector Accounting Standards)**.

**4. The Five Fundamental Ethical Principles (IFAC / IESBA Code)**
Every professional accountant must uphold five pillars of conduct:
1. **Integrity:** Be straightforward, honest, and truthful in all professional and business relationships; never sign off on misleading figures.
2. **Objectivity:** Exercise independent judgement free from bias, personal interest, bribes, or undue influence from employers or clients.
3. **Professional Competence and Due Care:** Maintain current technical knowledge (e.g., IFRS updates, tax law changes) through continuous learning and carry out work diligently and thoroughly.
4. **Confidentiality:** Respect the privacy of client and employer financial data; never disclose sensitive records to outsiders or use them for personal gain (unless legally required by a court or statutory regulator).
5. **Professional Behaviour:** Comply with all relevant laws and regulations and avoid any action that discredits the accounting profession.

**5. Common Threats to Ethical Compliance**
Accountants also learn to recognise five threats that pressure them to break rules: *self-interest* (owning shares in a client you audit), *self-review* (auditing accounts you prepared yourself), *advocacy* (promoting a client's tax dispute aggressively), *familiarity* (auditing a close relative's firm), and *intimidation* (a CEO threatening to fire an accountant who refuses to inflate profit).

**Worked Example 1 — Identifying Ethical Breaches**
*Problem:* An accountant discovers that a company understated its closing liabilities by ₦5 million so the bank will approve a loan. When she objects, the Managing Director promises her a promotion if she signs anyway. Which ethical principles are being threatened?
*Solution:*
1. Signing knowingly false accounts violates **Integrity** (dishonesty) and **Professional Behaviour** (breaking reporting laws).
2. Accepting the promised promotion creates a **self-interest threat** that compromises **Objectivity**.

**Worked Example 2 — Distinguishing Regulatory Roles**
*Problem:* A student claims that ICAN creates Nigeria's IFRS reporting rules for quoted companies. Is that correct?
*Solution:*
1. **No.** **ICAN** (and **ANAN**) are **professional membership bodies** that train, certify, and discipline accountants.
2. The **FRCN** (Financial Reporting Council of Nigeria) is the **statutory regulator** that sets and enforces **IFRS** and corporate governance rules in Nigeria.`,
    traps: [
      '**ICAN (1965)** and **ANAN (1993 Act)** are Nigeria’s two **statutory professional accounting bodies**; **FRCN (2011)** replaced NASB as the **standards regulator**.',
      '**Confidentiality** forbids revealing client information EXCEPT when there is a **legal/statutory duty** (e.g., court order, anti-money-laundering law, or EFCC subpoena).',
      'Auditing books that you personally prepared violates **Objectivity** via a **self-review threat**.',
    ],
  },

  'syl-ibass-accounting-350': {
    title: 'The Cash Book (Single, Double, Three-Column & Petty Cash)',
    outline: 'Contra entry (C), discounts, Imprest Petty Cash system',
    body: `**1. Purpose of the Cash Book**
The **Cash Book** serves a dual purpose unique in accounting: it is both a **book of original (prime) entry** and a **ledger account** for cash and bank transactions. Therefore, cash and bank entries posted inside the Cash Book are **not** duplicated in separate Cash or Bank T-accounts in the general ledger. All **receipts** (inflows) are recorded on the **Debit (left) side**, and all **payments** (outflows) on the **Credit (right) side**.

**2. The Three Types of Main Cash Books**
• **Single-Column Cash Book:** Contains only one money column on each side for **Cash**. Suitable only for very small traders who do not operate a business bank account.
• **Two-Column Cash Book:** Adds a **Bank** column alongside **Cash** on both sides. This introduces the crucial **Contra Entry (marked "C" in the folio column)** whenever money moves strictly **between the business cash till and its own bank account**:
  – *Banking office cash into the business bank:* **Dr Bank | Cr Cash** ("C" on both sides).
  – *Withdrawing cash from the bank for office till use:* **Dr Cash | Cr Bank** ("C" on both sides).
  Because both sides of the double entry sit inside the Cash Book itself, no further ledger posting is needed!
• **Three-Column Cash Book:** Adds a **Discount Allowed** column on the **Debit side** and a **Discount Received** column on the **Credit side**.
  – **Discount Allowed** is a cash discount granted by us to debtors for prompt payment — it is an **expense** (Debit side, next to cash received).
  – **Discount Received** is a cash discount granted to us by suppliers for prompt payment — it is an **income** (Credit side, next to cash paid).
  – **Crucial rule:** The **Discount columns are memorandum columns** — at month-end they are **totalled ONLY and NEVER balanced off** with *Balance c/d*. The total of Discount Allowed is posted to the **Dr of Discount Allowed Account**, and Discount Received total to the **Cr of Discount Received Account**.

*(Note: **Trade discount** for bulk buying is deducted straight on the invoice and **NEVER** appears in the Cash Book!)*

**3. Petty Cash Book and the Imprest System**
Large offices cannot disturb the main cashier with dozens of tiny payments daily (postage stamps, stationery, taxi fares, tea, cleaning soap). Instead, minor expenses are handled in an **Analytical Petty Cash Book** containing a total column plus analysis columns for each expense heading.

Most organisations run petty cash on the **Imprest System**:
1. The petty cashier receives a fixed starting sum called the **imprest float** (e.g., ₦50,000).
2. During the period, every small payment is supported by a signed **petty cash voucher**.
3. At the end of the period, the main cashier verifies the vouchers and writes a reimbursement cheque for the **exact amount spent** (NOT a fresh full float!), bringing the petty cash tin right back up to the original **₦50,000 imprest**.

*(Formula: **Reimbursement = Total Spent = Imprest Float − Closing Cash Balance**)*

**Worked Example 1 — Three-Column Cash Book Entry**
*Problem:* On 10 March, Chukwu settles an invoice of ₦40,000 owed to us by paying a cheque after deducting a 5% cash discount. On 12 March, we pay Emeka ₦25,000 cash after deducting ₦1,250 cash discount. Record both entries in the Three-Column Cash Book.
*Solution:*
1. **10 March (Receipt):** Discount Allowed = 5% × ₦40,000 = **₦2,000**; Cheque received = ₦40,000 − ₦2,000 = **₦38,000**. Enter on **Debit side**: *Chukwu — Discount Allowed ₦2,000 | Bank ₦38,000*.
2. **12 March (Payment):** Enter on **Credit side**: *Emeka — Discount Received ₦1,250 | Cash ₦25,000*. (Remember: the total debt cleared with Emeka was ₦26,250.)

**Worked Example 2 — Petty Cash Imprest Reimbursement**
*Problem:* A firm keeps a petty cash imprest of ₦60,000 per month. During June, the petty cashier spent: Postage ₦7,500, Stationery ₦14,200, Local transport ₦18,300, and Office cleaning ₦6,000. Calculate (a) cash remaining at 30 June, and (b) the reimbursement required on 1 July.
*Solution:*
1. Total vouchers spent = 7,500 + 14,200 + 18,300 + 6,000 = **₦46,000**.
2. **(a) Closing cash in hand (Balance c/d)** = ₦60,000 − ₦46,000 = **₦14,000**.
3. **(b) Reimbursement cheque** = exact amount spent = **₦46,000** (restores cash to ₦14,000 + ₦46,000 = ₦60,000).`,
    traps: [
      'A bank withdrawal meant for the **owner’s personal use** is **Drawings** (Cr Bank only), **NOT** a contra entry.',
      'The **Discount Allowed** and **Discount Received** columns are **totalled only — never balanced off** with Balance c/d / Balance b/d.',
      '**Cash balance** can never be a credit balance (you cannot spend physical cash you do not hold), whereas the **Bank column** CAN have a credit balance (**bank overdraft**).',
      '**Trade discounts** are NEVER entered in the Cash Book; only **cash discounts** for prompt payment go in.',
    ],
  },

  'syl-ibass-accounting-351': {
    title: 'Bank Transactions & Reconciliation Statements',
    outline: 'Unpresented cheques, uncredited deposits, dishonoured, adjusted CB',
    body: `**1. Why Cash Book Balance Differs from Bank Statement Balance**
At month-end, the **Bank column balance** in a trader's Cash Book rarely equals the closing balance printed on the **Bank Statement** sent by the bank. Note also the mirror-image rule: a **favourable (positive)** balance is a **Debit** in our Cash Book (asset), but a **Credit** on the Bank Statement (the bank owes us money!). Conversely, a **bank overdraft** is a **Credit** in our Cash Book and a **Debit** on the Bank Statement.

Differences arise from two groups of causes:
**Group A — Timing Differences (Recorded by us, not yet by the bank):**
• **Unpresented Cheques:** Cheques we have already written and paid to suppliers (credited in our Cash Book), but the suppliers have not yet deposited or presented them to the bank for payment.
• **Uncredited Deposits / Lodgements:** Cash or cheques received from customers that we banked and debited in our Cash Book, but the bank has not yet cleared and credited to our statement.

**Group B — Bank Statement Items & Errors (Known by bank, not yet in our Cash Book):**
• **Bank Charges / Commission / COT:** Deducted by the bank directly.
• **Standing Orders:** Fixed regular payments instructed by the firm (e.g., monthly rent or loan instalments).
• **Direct Debits:** Variable automatic withdrawals authorised (e.g., electricity or telecom bills).
• **Credit Transfers / Dividends / Interest Received:** Sums paid directly into our bank account by customers or companies.
• **Dishonoured ("Bounced") Cheques:** Customer cheques we previously deposited and debited, now rejected by the bank (insufficient funds, stale, mismatched signature) and reversed!
• **Errors:** Arithmetic or posting mistakes made by either our cashier or the bank.

**2. The Two-Step Reconciliation Procedure**
Always solve JAMB questions in this exact sequence:

**Step 1 — Prepare the Adjusted (Updated) Cash Book**
Record *only* the Group B items (entries appearing on the Bank Statement that our Cash Book omitted, plus any Cash Book errors):
• **Debit** Adjusted Cash Book: *Dividends received, direct credit transfers, bank interest earned, undercast receipt errors.*
• **Credit** Adjusted Cash Book: *Bank charges, standing orders, direct debits, dishonoured cheques, bank overdraft interest.*
Bring down the new **Adjusted Cash Book Balance** — this is the **true cash balance** that appears on the **Balance Sheet**!

**Step 2 — Prepare the Bank Reconciliation Statement**
Adjust for the **Group A timing differences** (and any bank errors):
• **Starting from a favourable (Debit) Adjusted Cash Book Balance:**
  – **ADD** Unpresented Cheques
  – **LESS** Uncredited Deposits/Lodgements
  – *(Adjust any bank errors appropriately)*
  – **= Balance as per Bank Statement!**

*(Shortcut if starting from a favourable **Bank Statement** balance instead: **ADD Uncredited Deposits** and **LESS Unpresented Cheques** = Adjusted Cash Book Balance!)*

**Worked Example 1 — Full Two-Step Bank Reconciliation**
*Problem:* On 31 December, a firm's Cash Book shows a debit balance of **₦145,000**. Comparison with the Bank Statement reveals: (i) bank charges of **₦4,500**; (ii) a dividend of **₦12,000** paid directly to bank; (iii) a customer's dishonoured cheque of **₦18,500**; (iv) unpresented cheques totalling **₦32,000**; and (v) uncredited lodgements of **₦24,000**. Find (a) Adjusted Cash Book balance, and (b) Bank Statement balance.
*Solution:*
1. **(a) Adjusted Cash Book:**
   Start Dr = ₦145,000
   Add (Dr): Dividend received +₦12,000 → ₦157,000
   Less (Cr): Bank charges ₦4,500 + Dishonoured cheque ₦18,500 = ₦23,000
   **Adjusted Cash Book Balance (Dr)** = ₦157,000 − ₦23,000 = **₦134,000**.
2. **(b) Bank Reconciliation Statement:**
   Balance per Adjusted Cash Book = ₦134,000
   Add: Unpresented cheques = +₦32,000 → ₦166,000
   Less: Uncredited lodgements = −₦24,000
   **Balance per Bank Statement (Cr)** = **₦142,000**.

**Worked Example 2 — Quick Reconciling from Overdraft**
*Problem:* A firm has a Cash Book **overdraft (Credit balance)** of **₦20,000** after adjustment. Unpresented cheques total **₦9,000**, and uncredited deposits total **₦5,000**. What is the Bank Statement balance?
*Solution:*
1. Treat overdraft as **−₦20,000**.
2. Add unpresented cheques: −20,000 + 9,000 = −₦11,000.
3. Less uncredited deposits: −11,000 − 5,000 = **−₦16,000** (i.e., **₦16,000 overdraft**, shown as **Debit** on the Bank Statement!).`,
    traps: [
      '**Bank charges, standing orders, dividends, and dishonoured cheques** adjust the **CASH BOOK** — NEVER put them in the Bank Reconciliation Statement when an updated Cash Book is required!',
      '**Unpresented cheques** and **uncredited deposits** go ONLY in the **Bank Reconciliation Statement** — never alter the Cash Book for them.',
      'A **dishonoured cheque** is always **credited** to the Cash Book (reversing the original receipt) and re-debited to the debtor’s personal account.',
    ],
  },
};
