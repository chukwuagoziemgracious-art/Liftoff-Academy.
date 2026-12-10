import type { SeedMockSpec } from './types.ts';
import { buildCalcOptions, fmtNum } from './calc-helpers.ts';

const ACCOUNTING_TOPICS: ReadonlyArray<[string, string]> = [
  ['syl-ibass-accounting-347', 'Nature and Significance of Book keeping and Accounting'],
  ['syl-ibass-accounting-348', 'Principles of Double Entry'],
  ['syl-ibass-accounting-349', 'Ethics, Professional and Regulatory Bodies in Accounting'],
  ['syl-ibass-accounting-350', 'Cash Book'],
  ['syl-ibass-accounting-351', 'Bank Transactions and Reconciliation Statements'],
  ['syl-ibass-accounting-352', 'Final Accounts of a Sole Trader/Proprietor'],
  ['syl-ibass-accounting-353', 'Stock Valuation'],
  ['syl-ibass-accounting-354', 'Control Accounts'],
  ['syl-ibass-accounting-355', 'Incomplete Records and Single Entry'],
  ['syl-ibass-accounting-356', 'Manufacturing Accounts'],
  ['syl-ibass-accounting-357', 'Accounts of Not-For-Profit-Making Organizations'],
  ['syl-ibass-accounting-358', 'Departmental Accounts'],
  ['syl-ibass-accounting-359', 'Branch Accounts'],
  ['syl-ibass-accounting-360', 'Joint Venture Accounts'],
  ['syl-ibass-accounting-361', 'Partnership Accounts'],
  ['syl-ibass-accounting-362', 'Introduction to Company Accounts'],
  ['syl-ibass-accounting-363', 'Public Sector Accounting'],
  ['syl-ibass-accounting-364', 'Information Technology in Accounting'],
];

function buildAccounting400Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let seq = 0;

  const pushAcc = (
    topicIdx: number,
    difficulty: 'easy' | 'medium' | 'hard',
    topic: string,
    questionText: string,
    correctAnswer: string,
    distractors: [string, string, string],
    explanation: string,
  ) => {
    const [syllabusTopicId, syllabusTopicTitle] = ACCOUNTING_TOPICS[topicIdx];
    const built = buildCalcOptions(correctAnswer, distractors, seq++);
    qs.push({
      subjectId: 'subj-accounting',
      syllabusTopicId,
      syllabusTopicTitle,
      topic,
      difficulty,
      questionText,
      options: built.options,
      correctIndex: built.correctIndex,
      explanation,
    });
  };

  // 1. Accounting Equation & Equity Flows (18 items: Topic 1 Double Entry)
  for (let i = 1; i <= 18; i++) {
    const openCap = 200000 * i;
    const profit = 60000 * i;
    const addCap = 40000 * i;
    const drawings = 25000 * i;
    const closeLiab = 110000 * i;
    const closeCap = openCap + addCap + profit - drawings;
    const closeAssets = closeCap + closeLiab;
    pushAcc(
      1,
      i <= 3 ? 'easy' : 'hard',
      'Extended Accounting Equation & Capital',
      `Ledger ${i}: Opening Capital = ₦${openCap.toLocaleString()}, Fresh Capital Introduced = ₦${addCap.toLocaleString()}, Net Profit = ₦${profit.toLocaleString()}, Drawings = ₦${drawings.toLocaleString()}, Closing Liabilities = ₦${closeLiab.toLocaleString()}. Determine Closing Total Assets.`,
      `₦${closeAssets.toLocaleString()}`,
      [
        `₦${closeCap.toLocaleString()}`,
        `₦${(closeAssets + 2 * drawings).toLocaleString()}`,
        `₦${(closeCap - closeLiab).toLocaleString()}`,
      ],
      `Closing Capital = ${openCap} + ${addCap} + ${profit} - ${drawings} = ₦${closeCap.toLocaleString()}; Assets = Capital + Liabilities = ₦${closeAssets.toLocaleString()}.`,
    );
  }

  // 2. Three-Column Cash Book Discounts & Contra Entries (14 items: Topic 3 Cash Book)
  for (let i = 1; i <= 14; i++) {
    const inv1 = 50000 * i;
    const settledCash = 47500 * i; // 5% discount allowed
    const discAllowed = inv1 - settledCash; // 2,500 * i
    const creditorBill = 80000 * i;
    const paidCheque = 76000 * i; // 5% discount received
    const discReceived = creditorBill - paidCheque; // 4,000 * i
    pushAcc(
      3,
      i <= 2 ? 'easy' : 'medium',
      'Three-Column Cash Book Discounts',
      `Cash Book ${i}: Debtor settles ₦${inv1.toLocaleString()} account paying ₦${settledCash.toLocaleString()} cash in full settlement; firm clears ₦${creditorBill.toLocaleString()} supplier invoice paying ₦${paidCheque.toLocaleString()} by cheque. Compute Discount Allowed (Dr) and Discount Received (Cr).`,
      `Allowed = ₦${discAllowed.toLocaleString()}; Received = ₦${discReceived.toLocaleString()}`,
      [
        `Allowed = ₦${discReceived.toLocaleString()}; Received = ₦${discAllowed.toLocaleString()}`,
        `Allowed = ₦${(discAllowed + discReceived).toLocaleString()}; Received = ₦0`,
        `Allowed = ₦${settledCash.toLocaleString()}; Received = ₦${paidCheque.toLocaleString()}`,
      ],
      `Discount Allowed = ${inv1} - ${settledCash} = ₦${discAllowed.toLocaleString()} (posted to P&L expense); Discount Received = ${creditorBill} - ${paidCheque} = ₦${discReceived.toLocaleString()} (P&L income).`,
    );
  }

  // 3. Petty Cash Imprest Restoration (10 items: Topic 3 Cash Book)
  for (let i = 1; i <= 10; i++) {
    const floatAmt = 20000 * i;
    const spent = 14500 * i;
    const bal = floatAmt - spent;
    pushAcc(
      3,
      i <= 2 ? 'easy' : 'medium',
      'Petty Cash Imprest Float',
      `Imprest ${i}: Monthly petty cash float = ₦${floatAmt.toLocaleString()}. Vouchers paid during May total ₦${spent.toLocaleString()} (remaining coin/note balance = ₦${bal.toLocaleString()}). How much cash cheque must the main cashier issue on June 1 to restore the imprest?`,
      `₦${spent.toLocaleString()}`,
      [`₦${bal.toLocaleString()}`, `₦${floatAmt.toLocaleString()}`, `₦${(floatAmt + spent).toLocaleString()}`],
      `Under the Imprest System, reimbursement equals exact vouchers spent (₦${spent.toLocaleString()}) so opening balance returns to ₦${floatAmt.toLocaleString()}.`,
    );
  }

  // 4. Adjusted Cash Book & Bank Reconciliation (16 items: Topic 4 Bank Reconciliation)
  for (let i = 1; i <= 16; i++) {
    const cbBal = 120000 * i;
    const divCr = 15000 * i; // credit transfer / dividend directly in bank
    const bankChg = 3000 * i;
    const dishonoured = 12000 * i;
    const divCr2 = 18000 * i;
    const adjCB2 = cbBal + divCr2 - bankChg - dishonoured; // 123,000 * i
    const unpresented = 27000 * i;
    const uncredited = 20000 * i;
    const bankStmtBal = adjCB2 + unpresented - uncredited; // 130,000 * i
    pushAcc(
      4,
      i <= 2 ? 'easy' : 'hard',
      'Adjusted Cash Book & Bank Statement',
      `Reconciliation ${i}: Unadjusted Cash Book debit = ₦${cbBal.toLocaleString()}. Bank statement reveals unrecorded dividend credit ₦${divCr2.toLocaleString()}, bank charges ₦${bankChg.toLocaleString()}, and dishonoured customer cheque ₦${dishonoured.toLocaleString()}. Plus unpresented cheques = ₦${unpresented.toLocaleString()} and uncredited lodgements = ₦${uncredited.toLocaleString()}. Find Adjusted Cash Book Balance AND Bank Statement Balance.`,
      `Adjusted CB = ₦${adjCB2.toLocaleString()}; Bank Balance = ₦${bankStmtBal.toLocaleString()}`,
      [
        `Adjusted CB = ₦${cbBal.toLocaleString()}; Bank Balance = ₦${(cbBal + unpresented - uncredited).toLocaleString()}`,
        `Adjusted CB = ₦${adjCB2.toLocaleString()}; Bank Balance = ₦${(adjCB2 - unpresented + uncredited).toLocaleString()}`,
        `Adjusted CB = ₦${(cbBal - divCr2 + bankChg).toLocaleString()}; Bank Balance = ₦${bankStmtBal.toLocaleString()}`,
      ],
      `Adj CB = ${cbBal} + ${divCr2} - ${bankChg} - ${dishonoured} = ₦${adjCB2.toLocaleString()}; Bank = Adj CB + unpresented (${unpresented}) - uncredited (${uncredited}) = ₦${bankStmtBal.toLocaleString()}.`,
    );
  }

  // 5. Straight-Line vs Reducing-Balance Depreciation & Disposal Gain/Loss (16 items: Topic 5 Final Accounts)
  for (let i = 1; i <= 16; i++) {
    const cost = 500000 * i;
    if (i % 2 === 1) {
      // Reducing balance 20% over 2 years, then sold
      const dep1 = cost * 0.2;
      const nbv1 = cost - dep1;
      const dep2 = nbv1 * 0.2;
      const nbv2 = nbv1 - dep2; // 0.64 * cost
      const proceeds = 350000 * i; // > 320,000*i -> profit 30k*i
      const gain = proceeds - nbv2;
      pushAcc(
        5,
        'hard',
        'Reducing Balance & Asset Disposal',
        `Plant ${i}: Machine bought for ₦${cost.toLocaleString()} depreciates at 20% p.a. Reducing Balance. After exact 2 full years, it is sold for ₦${proceeds.toLocaleString()}. Determine Net Book Value at sale and Gain/Loss on Disposal.`,
        `NBV = ₦${nbv2.toLocaleString()}; Gain = ₦${gain.toLocaleString()}`,
        [
          `NBV = ₦${(cost * 0.6).toLocaleString()}; Gain = ₦${(proceeds - cost * 0.6).toLocaleString()}`,
          `NBV = ₦${nbv2.toLocaleString()}; Loss = ₦${gain.toLocaleString()}`,
          `NBV = ₦${nbv1.toLocaleString()}; Loss = ₦${(nbv1 - proceeds).toLocaleString()}`,
        ],
        `Yr1 Dep = ${dep1} (NBV ${nbv1}); Yr2 Dep = 20% of ${nbv1} = ${dep2} (NBV ₦${nbv2.toLocaleString()}); Gain = ${proceeds} - ${nbv2} = ₦${gain.toLocaleString()}.`,
      );
    } else {
      // Straight line with salvage value
      const resid = 50000 * i;
      const life = 5;
      const annDep = (cost - resid) / life; // 90,000 * i
      const nbv3 = cost - 3 * annDep; // 230,000 * i
      const proceeds = 200000 * i;
      const loss = nbv3 - proceeds; // 30,000 * i
      pushAcc(
        5,
        i <= 2 ? 'easy' : 'hard',
        'Straight-Line Depreciation & Disposal Loss',
        `Van ${i}: Cost = ₦${cost.toLocaleString()}, estimated residual scrap = ₦${resid.toLocaleString()}, useful life = 5 years (Straight-Line). Sold at end of Year 3 for ₦${proceeds.toLocaleString()}. Compute NBV and Disposal Loss.`,
        `NBV = ₦${nbv3.toLocaleString()}; Loss = ₦${loss.toLocaleString()}`,
        [
          `NBV = ₦${(cost - 3 * (cost / 5)).toLocaleString()}; Gain = 0`,
          `NBV = ₦${nbv3.toLocaleString()}; Gain = ₦${loss.toLocaleString()}`,
          `NBV = ₦${(cost - annDep).toLocaleString()}; Loss = ₦${(cost - annDep - proceeds).toLocaleString()}`,
        ],
        `Annual Dep = (${cost}-${resid})/5 = ₦${annDep.toLocaleString()}; 3-yr Accum Dep = ₦${(3 * annDep).toLocaleString()}; NBV = ₦${nbv3.toLocaleString()}; Loss = ${nbv3}-${proceeds} = ₦${loss.toLocaleString()}.`,
      );
    }
  }

  // 6. Provision for Doubtful Debts & Bad Debts P&L Adjustment (14 items: Topic 5 Final Accounts)
  for (let i = 1; i <= 14; i++) {
    const debtors = 250000 * i;
    const badWrittenOff = 10000 * i;
    const netDebtors = debtors - badWrittenOff; // 240,000 * i
    const newProv = netDebtors * 0.05; // 12,000 * i
    const oldProv = i % 2 === 1 ? 8000 * i : 15000 * i;
    const diff = newProv - oldProv;
    const stmt =
      diff >= 0
        ? `Increase = ₦${diff.toLocaleString()} expense; Net Debtors = ₦${(netDebtors - newProv).toLocaleString()}`
        : `Decrease = ₦${Math.abs(diff).toLocaleString()} P&L income; Net Debtors = ₦${(netDebtors - newProv).toLocaleString()}`;
    const totalDebtorsBS = netDebtors - newProv;
    pushAcc(
      5,
      'hard',
      'Bad Debts & Doubtful Debt Provision',
      `Receivables ${i}: Trade Debtors before adjustments = ₦${debtors.toLocaleString()}, Existing Provision for Doubtful Debts = ₦${oldProv.toLocaleString()}. Write off ₦${badWrittenOff.toLocaleString()} further bad debt and maintain closing Provision at 5% of remaining good debtors. Find Provision adjustment in P&L and Net Debtors in Balance Sheet.`,
      stmt,
      [
        diff >= 0
          ? `Charge full ₦${newProv.toLocaleString()} expense; Net Debtors = ₦${netDebtors.toLocaleString()}`
          : `Charge full ₦${newProv.toLocaleString()} expense; Net Debtors = ₦${netDebtors.toLocaleString()}`,
        `Adjustment = ₦${Math.abs(debtors * 0.05 - oldProv).toLocaleString()}; Net Debtors = ₦${(debtors * 0.95).toLocaleString()}`,
        diff >= 0
          ? `Decrease = ₦${diff.toLocaleString()} income; Net Debtors = ₦${totalDebtorsBS.toLocaleString()}`
          : `Increase = ₦${Math.abs(diff).toLocaleString()} expense; Net Debtors = ₦${totalDebtorsBS.toLocaleString()}`,
      ],
      `Good Debtors = ${debtors} - ${badWrittenOff} = ₦${netDebtors.toLocaleString()}; New Prov = 5% = ₦${newProv.toLocaleString()}; Change = ${newProv} - ${oldProv}; BS Net Debtors = ${netDebtors} - ${newProv} = ₦${totalDebtorsBS.toLocaleString()}.`,
    );
  }

  // 7. Accruals & Prepayments Matching Adjustments (12 items: Topic 5 Final Accounts)
  for (let i = 1; i <= 12; i++) {
    const paidRent = 120000 * i;
    const openPrepay = 15000 * i;
    const closeAccrual = 25000 * i;
    const pAndLCharge = paidRent + openPrepay + closeAccrual; // 160,000 * i
    pushAcc(
      5,
      i <= 2 ? 'easy' : 'hard',
      'Accrued & Prepaid Expenses Adjustment',
      `Rent Ledger ${i}: Cash rent paid during 2026 = ₦${paidRent.toLocaleString()}. Opening prepaid rent (Jan 1) = ₦${openPrepay.toLocaleString()}; Closing rent owing/accrued (Dec 31) = ₦${closeAccrual.toLocaleString()}. Calculate exact Rent Expense charged to 2026 Profit & Loss.`,
      `₦${pAndLCharge.toLocaleString()}`,
      [
        `₦${(paidRent - openPrepay + closeAccrual).toLocaleString()}`,
        `₦${(paidRent + openPrepay - closeAccrual).toLocaleString()}`,
        `₦${paidRent.toLocaleString()}`,
      ],
      `Opening prepay consumed IN this year (+${openPrepay}) and Closing owing relates TO this year (+${closeAccrual}) => ${paidRent} + ${openPrepay} + ${closeAccrual} = ₦${pAndLCharge.toLocaleString()}.`,
    );
  }

  // 8. Inventory Valuation: FIFO vs LIFO vs AVCO + NRV Rule (14 items: Topic 6 Stock Valuation)
  for (let i = 1; i <= 14; i++) {
    const p1 = 100 * i; // Jan 10: 50 units @ p1
    const p2 = 120 * i; // Jan 20: 50 units @ p2
    // Sold 70 units on Jan 25 -> 30 units left in closing stock!
    if (i % 3 === 1) {
      const fifoClose = 30 * p2;
      const cogsFifo = 50 * p1 + 20 * p2;
      pushAcc(
        6,
        'hard',
        'FIFO Closing Stock & Cost of Sales',
        `Store ${i}: Purchases: Jan 10 (50 units @ ₦${p1}), Jan 20 (50 units @ ₦${p2}). Sold 70 units on Jan 25. Using FIFO, find Closing Inventory (30 units) and Cost of Goods Sold.`,
        `Closing = ₦${fifoClose.toLocaleString()}; COGS = ₦${cogsFifo.toLocaleString()}`,
        [
          `Closing = ₦${(30 * p1).toLocaleString()}; COGS = ₦${(50 * p2 + 20 * p1).toLocaleString()}`,
          `Closing = ₦${(30 * ((p1 + p2) / 2)).toLocaleString()}; COGS = ₦${(70 * ((p1 + p2) / 2)).toLocaleString()}`,
          `Closing = ₦${(50 * p2).toLocaleString()}; COGS = ₦${(50 * p1).toLocaleString()}`,
        ],
        `FIFO sells oldest 50@₦${p1} + 20@₦${p2} = ₦${cogsFifo.toLocaleString()}; remaining 30 units are newest batch @₦${p2} = ₦${fifoClose.toLocaleString()}.`,
      );
    } else if (i % 3 === 2) {
      const lifoClose = 30 * p1;
      const cogsLifo = 50 * p2 + 20 * p1;
      pushAcc(
        6,
        'hard',
        'LIFO Closing Stock & Cost of Sales',
        `Store ${i}: Purchases: Jan 10 (50 units @ ₦${p1}), Jan 20 (50 units @ ₦${p2}). Sold 70 units on Jan 25. Using LIFO, find Closing Inventory (30 units) and Cost of Goods Sold.`,
        `Closing = ₦${lifoClose.toLocaleString()}; COGS = ₦${cogsLifo.toLocaleString()}`,
        [
          `Closing = ₦${(30 * p2).toLocaleString()}; COGS = ₦${(50 * p1 + 20 * p2).toLocaleString()}`,
          `Closing = ₦${(30 * ((p1 + p2) / 2)).toLocaleString()}; COGS = ₦${(70 * ((p1 + p2) / 2)).toLocaleString()}`,
          `Closing = ₦${(30 * p1).toLocaleString()}; COGS = ₦${(70 * p2).toLocaleString()}`,
        ],
        `LIFO issues newest 50@₦${p2} + 20@₦${p1} = ₦${cogsLifo.toLocaleString()}; remaining 30 units sit from earliest Jan 10 lot @₦${p1} = ₦${lifoClose.toLocaleString()}.`,
      );
    } else {
      const avgUnit = (p1 + p2) / 2; // 110 * i exact!
      const avcoClose = 30 * avgUnit;
      const cogsAvco = 70 * avgUnit;
      pushAcc(
        6,
        'medium',
        'Weighted Average (AVCO) Valuation',
        `Store ${i}: Batch 1 (50 units @ ₦${p1}), Batch 2 (50 units @ ₦${p2}), total 100 units cost ₦${(50 * p1 + 50 * p2).toLocaleString()}. Selling 70 units under Weighted Average (AVCO), find Closing Stock and COGS.`,
        `Closing = ₦${avcoClose.toLocaleString()}; COGS = ₦${cogsAvco.toLocaleString()}`,
        [
          `Closing = ₦${(30 * p2).toLocaleString()}; COGS = ₦${(70 * p1).toLocaleString()}`,
          `Closing = ₦${(30 * p1).toLocaleString()}; COGS = ₦${(70 * p2).toLocaleString()}`,
          `Closing = ₦${(40 * avgUnit).toLocaleString()}; COGS = ₦${(60 * avgUnit).toLocaleString()}`,
        ],
        `Weighted average unit cost = (${50 * p1 + 50 * p2})/100 = ₦${avgUnit}; Closing = 30×${avgUnit} = ₦${avcoClose.toLocaleString()}; COGS = 70×${avgUnit} = ₦${cogsAvco.toLocaleString()}.`,
      );
    }
  }

  // 9. Control Accounts: Missing Credit Sales & Set-Off Contra (14 items: Topic 7 Control Accounts)
  for (let i = 1; i <= 14; i++) {
    const openDr = 80000 * i;
    const cashRec = 210000 * i;
    const retIn = 15000 * i;
    const discAll = 5000 * i;
    const badDebt = 10000 * i;
    const contra = 12000 * i;
    const dishonChq = 8000 * i;
    const closeDr = 90000 * i;
    // SLCA balance: OpenDr + CreditSales + DishonChq = CashRec + RetIn + DiscAll + BadDebt + Contra + CloseDr
    const totalCrSide = cashRec + retIn + discAll + badDebt + contra + closeDr; // 342,000 * i
    const creditSales = totalCrSide - openDr - dishonChq; // 254,000 * i
    pushAcc(
      7,
      i <= 2 ? 'easy' : 'hard',
      'Sales Ledger Control (Total Debtors)',
      `SLCA ${i}: Opening Debtors = ₦${openDr.toLocaleString()}, Cash from debtors = ₦${cashRec.toLocaleString()}, Returns Inwards = ₦${retIn.toLocaleString()}, Discount Allowed = ₦${discAll.toLocaleString()}, Bad Debts written off = ₦${badDebt.toLocaleString()}, Set-off against Purchases Ledger = ₦${contra.toLocaleString()}, Dishonoured cheque = ₦${dishonChq.toLocaleString()}, Closing Debtors = ₦${closeDr.toLocaleString()}. Find Credit Sales.`,
      `₦${creditSales.toLocaleString()}`,
      [
        `₦${(creditSales + contra).toLocaleString()}`,
        `₦${(creditSales + dishonChq).toLocaleString()}`,
        `₦${(totalCrSide - openDr + dishonChq).toLocaleString()}`,
      ],
      `Debit side (Open ${openDr} + CreditSales + Dishon ${dishonChq}) = Credit side (${cashRec}+${retIn}+${discAll}+${badDebt}+${contra}+${closeDr} = ${totalCrSide}) => Credit Sales = ₦${creditSales.toLocaleString()}. (Note: Cash Sales never enter SLCA!)`,
    );
  }

  // 10. Incomplete Records & Single Entry (14 items: Topic 8 Incomplete Records)
  for (let i = 1; i <= 14; i++) {
    // Missing Purchases via Markup + Opening/Closing Stock + Cash vs Credit Sales
    const sales = 240000 * i; // Markup 20% (1/5 on cost) -> Margin 1/6 on sales => GP = 40,000 * i, COGS = 200,000 * i
    const openStock = 30000 * i;
    const closeStock = 50000 * i;
    const gp = sales / 6; // 40,000 * i
    const cogs = sales - gp; // 200,000 * i
    const purchases = cogs + closeStock - openStock; // 220,000 * i
    pushAcc(
      8,
      'hard',
      'Incomplete Records: Mark-Up & Missing Purchases',
      `Single Entry ${i}: Trader’s total sales = ₦${sales.toLocaleString()} at a uniform 20% mark-up on COST. Opening stock = ₦${openStock.toLocaleString()}, Closing stock = ₦${closeStock.toLocaleString()}. Estimate Cost of Sales and Total Purchases.`,
      `COGS = ₦${cogs.toLocaleString()}; Purchases = ₦${purchases.toLocaleString()}`,
      [
        `COGS = ₦${(sales * 0.8).toLocaleString()}; Purchases = ₦${(sales * 0.8 + closeStock - openStock).toLocaleString()}`,
        `COGS = ₦${cogs.toLocaleString()}; Purchases = ₦${(cogs - closeStock + openStock).toLocaleString()}`,
        `COGS = ₦${(sales * 0.75).toLocaleString()}; Purchases = ₦${(sales * 0.75 + 20000 * i).toLocaleString()}`,
      ],
      `Mark-up 20% (1/5 cost) = Margin 1/6 of Sales => GP = ₦${gp.toLocaleString()}, COGS = ₦${cogs.toLocaleString()}; Purchases = COGS + CloseStock - OpenStock = ₦${purchases.toLocaleString()}.`,
    );
  }

  // 11. Manufacturing Account: Prime Cost & Production Cost + Unrealized Profit (14 items: Topic 9 Manufacturing)
  for (let i = 1; i <= 14; i++) {
    const rawConsumed = 180000 * i;
    const directWages = 90000 * i;
    const royalty = 30000 * i;
    const primeCost = rawConsumed + directWages + royalty; // 300,000 * i
    const factOverhead = 80000 * i;
    const openWIP = 25000 * i;
    const closeWIP = 15000 * i;
    const prodCost = primeCost + factOverhead + openWIP - closeWIP; // 390,000 * i
    pushAcc(
      9,
      i <= 2 ? 'easy' : 'hard',
      'Prime Cost & Factory Cost of Production',
      `Factory ${i}: Raw materials consumed = ₦${rawConsumed.toLocaleString()}, Direct manufacturing wages = ₦${directWages.toLocaleString()}, Direct manufacturing royalties = ₦${royalty.toLocaleString()}, Factory indirect power/depreciation = ₦${factOverhead.toLocaleString()}, Opening WIP = ₦${openWIP.toLocaleString()}, Closing WIP = ₦${closeWIP.toLocaleString()}. Compute Prime Cost and Production Cost.`,
      `Prime Cost = ₦${primeCost.toLocaleString()}; Prod Cost = ₦${prodCost.toLocaleString()}`,
      [
        `Prime Cost = ₦${(rawConsumed + directWages).toLocaleString()}; Prod Cost = ₦${(prodCost - royalty).toLocaleString()}`,
        `Prime Cost = ₦${primeCost.toLocaleString()}; Prod Cost = ₦${(primeCost + factOverhead - openWIP + closeWIP).toLocaleString()}`,
        `Prime Cost = ₦${(primeCost + factOverhead).toLocaleString()}; Prod Cost = ₦${prodCost.toLocaleString()}`,
      ],
      `Prime Cost = Raw Materials + Direct Wages + Direct Expenses (Royalty) = ₦${primeCost.toLocaleString()}; Add Factory Overheads + Open WIP - Close WIP = ₦${prodCost.toLocaleString()}.`,
    );
  }

  // 12. Not-for-Profit Subscriptions & Accumulated Fund (14 items: Topic 10 NPO)
  for (let i = 1; i <= 14; i++) {
    const cashRec = 150000 * i;
    const arrOpen = 12000 * i;
    const advOpen = 8000 * i;
    const arrClose = 18000 * i;
    const advClose = 14000 * i;
    // Income = Cash - ArrOpen + AdvOpen + ArrClose - AdvClose
    const subIncome = cashRec - arrOpen + advOpen + arrClose - advClose; // 150k + 6k - 6k = 150k! Let's tweak advClose so non-identical:
    const advClose2 = 10000 * i;
    const subIncome2 = cashRec - arrOpen + advOpen + arrClose - advClose2; // 154,000 * i
    pushAcc(
      10,
      i <= 2 ? 'easy' : 'hard',
      'Club Subscription Income & Expenditure',
      `Club ${i}: Cash subscriptions banked in 2026 = ₦${cashRec.toLocaleString()}. Jan 1: Arrears owing = ₦${arrOpen.toLocaleString()}, Subscriptions in advance = ₦${advOpen.toLocaleString()}. Dec 31: Arrears owing = ₦${arrClose.toLocaleString()}, Received in advance = ₦${advClose2.toLocaleString()}. Calculate Subscriptions credited to 2026 Income & Expenditure Account.`,
      `₦${subIncome2.toLocaleString()}`,
      [
        `₦${(cashRec + arrOpen - advOpen - arrClose + advClose2).toLocaleString()}`,
        `₦${(cashRec - arrOpen - advOpen + arrClose + advClose2).toLocaleString()}`,
        `₦${cashRec.toLocaleString()}`,
      ],
      `Income = Cash (${cashRec}) - Open Arrears (${arrOpen}) + Open Advance (${advOpen}) + Close Arrears (${arrClose}) - Close Advance (${advClose2}) = ₦${subIncome2.toLocaleString()}.`,
    );
  }

  // 13. Departmental, Branch, Joint Venture & Partnership Calculations (36 items: Topics 11..14)
  for (let i = 1; i <= 12; i++) {
    // Partnership Appropriation: Net Profit, Interest on Capital, Partner Salary, Interest on Drawings, Residual Share
    const netProfit = 250000 * i;
    const capA = 400000 * i;
    const capB = 200000 * i;
    const intCapRate = 0.1; // 10% -> A=40k*i, B=20k*i
    const intCapA = capA * intCapRate;
    const intCapB = capB * intCapRate;
    const salB = 30000 * i;
    const intDrawA = 5000 * i;
    const intDrawB = 5000 * i;
    const residual = netProfit + intDrawA + intDrawB - (intCapA + intCapB + salB); // 250+10 - 90 = 170k*i -> 3:2 => A gets 102k*i, B gets 68k*i
    const shareA = (residual * 3) / 5;
    const shareB = (residual * 2) / 5;
    const totalA = intCapA + shareA; // 142k*i
    const totalB = intCapB + salB + shareB; // 118k*i
    pushAcc(
      14,
      i <= 2 ? 'easy' : 'hard',
      'Partnership Profit Appropriation (3:2)',
      `Partnership ${i} (Ada & Bola, P&L 3:2): Net Profit = ₦${netProfit.toLocaleString()}. Capitals: Ada ₦${capA.toLocaleString()}, Bola ₦${capB.toLocaleString()} (10% interest on capital). Bola earns ₦${salB.toLocaleString()} salary; Interest on Drawings = ₦${intDrawA.toLocaleString()} each. Find residual profit share for Ada and Bola.`,
      `Ada = ₦${shareA.toLocaleString()}; Bola = ₦${shareB.toLocaleString()} (Total credited: Ada ₦${totalA.toLocaleString()}, Bola ₦${totalB.toLocaleString()})`,
      [
        `Ada = ₦${((netProfit * 3) / 5).toLocaleString()}; Bola = ₦${((netProfit * 2) / 5).toLocaleString()}`,
        `Ada = ₦${(((netProfit - intCapA - intCapB - salB - 10000 * i) * 3) / 5).toLocaleString()}; Bola = ₦${(((netProfit - intCapA - intCapB - salB - 10000 * i) * 2) / 5).toLocaleString()}`,
        `Ada = ₦${(residual / 2).toLocaleString()}; Bola = ₦${(residual / 2).toLocaleString()}`,
      ],
      `Appropriable = Net Profit (${netProfit}) + Int on Drawings (${intDrawA + intDrawB}) = ${netProfit + 10000 * i}. Deduct Int on Cap (${intCapA + intCapB}) + Salary (${salB}) = Residual ₦${residual.toLocaleString()} split 3:2 => ₦${shareA.toLocaleString()} & ₦${shareB.toLocaleString()}.`,
    );
  }

  for (let i = 1; i <= 12; i++) {
    // Partnership Goodwill on Admission / Retirement
    const oldGW = 120000 * i;
    // Old 2:1 -> A=80k*i, B=40k*i; New A,B,C = 2:1:1 -> A=60k*i, B=30k*i, C=30k*i (if written off)
    const netGainA = (oldGW * 2) / 3 - (oldGW * 2) / 4; // +20k*i
    const netGainB = oldGW / 3 - oldGW / 4; // +10k*i
    const debitC = oldGW / 4; // -30k*i
    pushAcc(
      14,
      'hard',
      'Partnership Goodwill Revaluation & Write-Off',
      `Admission ${i}: Ola & Tunde share profits 2:1. Chidi joins creating a new 2:1:1 ratio, and total Goodwill is valued at ₦${oldGW.toLocaleString()} WITHOUT keeping a Goodwill account in the books. Show the net Capital Account adjustment for Ola, Tunde, and Chidi.`,
      `Cr Ola ₦${netGainA.toLocaleString()}, Cr Tunde ₦${netGainB.toLocaleString()}, Dr Chidi ₦${debitC.toLocaleString()}`,
      [
        `Cr Ola ₦${((oldGW * 2) / 3).toLocaleString()}, Cr Tunde ₦${(oldGW / 3).toLocaleString()}, Dr Chidi ₦0`,
        `Dr Ola ₦${netGainA.toLocaleString()}, Dr Tunde ₦${netGainB.toLocaleString()}, Cr Chidi ₦${debitC.toLocaleString()}`,
        `Cr Ola ₦${(oldGW / 3).toLocaleString()}, Cr Tunde ₦${(oldGW / 3).toLocaleString()}, Cr Chidi ₦${(oldGW / 3).toLocaleString()}`,
      ],
      `Raise GW in old 2:1 (Cr Ola ${(oldGW * 2) / 3}, Cr Tunde ${oldGW / 3}), then write off in new 2:1:1 (Dr Ola ${oldGW / 2}, Tunde ${oldGW / 4}, Chidi ${oldGW / 4}) => Net Cr Ola ${netGainA}, Cr Tunde ${netGainB}, Dr Chidi ${debitC}.`,
    );
  }

  for (let i = 1; i <= 12; i++) {
    // Joint Venture Profit & Final Settlement
    const expX = 70000 * i;
    const expY = 50000 * i;
    const salesX = 180000 * i;
    const totalSales = salesX;
    const totalCost = expX + expY; // 120,000 * i
    const jvProfit = totalSales - totalCost; // 60,000 * i -> 50/50 = 30,000 * i each!
    const share = jvProfit / 2;
    const remitXtoY = expY + share; // 80,000 * i
    pushAcc(
      13,
      i <= 2 ? 'easy' : 'hard',
      'Joint Venture Profit & Settlement',
      `JV ${i} (X & Y share equally): X pays ₦${expX.toLocaleString()} goods/expenses and collects ALL ₦${salesX.toLocaleString()} sales proceeds; Y pays ₦${expY.toLocaleString()} freight/selling expenses. Find each venturer’s profit share and final cash settlement.`,
      `Profit = ₦${share.toLocaleString()} each; X remits ₦${remitXtoY.toLocaleString()} to Y`,
      [
        `Profit = ₦${jvProfit.toLocaleString()} each; X remits ₦${expY.toLocaleString()} to Y`,
        `Profit = ₦${share.toLocaleString()} each; Y remits ₦${remitXtoY.toLocaleString()} to X`,
        `Profit = ₦${share.toLocaleString()} each; X remits ₦${(salesX - expX).toLocaleString()} to Y`,
      ],
      `JV Profit = ${salesX} - (${expX}+${expY}) = ₦${jvProfit.toLocaleString()} => ₦${share.toLocaleString()} each. Y paid ₦${expY} + earned ₦${share} = ₦${remitXtoY.toLocaleString()} owed by X.`,
    );
  }

  // 14. Company Accounts & Financial Ratios (16 items: Topic 15 Company Accounts)
  for (let i = 1; i <= 16; i++) {
    if (i <= 8) {
      // Share Capital Issued, Share Premium & Debenture Interest
      const shares = 50000 * i;
      const nom = 1; // N1 par
      const issueP = 1.5; // N1.50 -> N0.50 premium
      const ordCap = shares * nom;
      const sharePrem = shares * (issueP - nom);
      const debPrincipal = 200000 * i;
      const debInt = debPrincipal * 0.1; // 10%
      pushAcc(
        15,
        i <= 2 ? 'easy' : 'hard',
        'Share Premium & Debenture Interest',
        `PLC ${i} issues ${shares.toLocaleString()} ₦1.00 ordinary shares at ₦1.50 each alongside ₦${debPrincipal.toLocaleString()} 10% Debentures. Determine Ordinary Share Capital, Share Premium Reserve, and annual Debenture Interest (charged BEFORE tax).`,
        `Ord Cap = ₦${ordCap.toLocaleString()}, Share Prem = ₦${sharePrem.toLocaleString()}, Deb Int = ₦${debInt.toLocaleString()}`,
        [
          `Ord Cap = ₦${(ordCap + sharePrem).toLocaleString()}, Share Prem = ₦0, Deb Int = ₦${debInt.toLocaleString()}`,
          `Ord Cap = ₦${ordCap.toLocaleString()}, Share Prem = ₦${sharePrem.toLocaleString()}, Deb Int = ₦0 (paid out of profit after tax)`,
          `Ord Cap = ₦${sharePrem.toLocaleString()}, Share Prem = ₦${ordCap.toLocaleString()}, Deb Int = ₦${(debInt * 2).toLocaleString()}`,
        ],
        `Nominal goes to Ordinary Share Capital (₦${ordCap.toLocaleString()}), excess ₦0.50/share enters non-distributable Share Premium (₦${sharePrem.toLocaleString()}), and Debenture Interest (₦${debInt.toLocaleString()}) is a mandatory P&L finance expense.`,
      );
    } else {
      const k = i - 8;
      // Stock Turnover & Average Collection Period (days)
      const cogs = 360000 * k;
      const openS = 50000 * k;
      const closeS = 70000 * k;
      const avgS = (openS + closeS) / 2; // 60,000 * k -> Stock turnover = 6 times! (360/6 = 60 days!)
      const turn = cogs / avgS;
      const holdDays = 360 / turn;
      pushAcc(
        15,
        'hard',
        'Inventory Turnover & Holding Days (360-day yr)',
        `Ratio ${k}: COGS = ₦${cogs.toLocaleString()}, Opening Inventory = ₦${openS.toLocaleString()}, Closing Inventory = ₦${closeS.toLocaleString()}. Taking 360 days/year, compute Rate of Stock Turnover and Average Stock Holding Period.`,
        `Turnover = ${turn} times; Holding Period = ${holdDays} days`,
        [
          `Turnover = ${cogs / closeS} times; Holding Period = ${360 / (cogs / closeS)} days`,
          `Turnover = ${avgS / cogs} times; Holding Period = ${turn} days`,
          `Turnover = 12 times; Holding Period = 30 days`,
        ],
        `Avg Stock = (${openS}+${closeS})/2 = ₦${avgS.toLocaleString()}; Turnover = ${cogs}/${avgS} = ${turn}×; Holding Days = 360/${turn} = ${holdDays} days.`,
      );
    }
  }

  // 15. Comprehensive Conceptual & Syllabus Mastery Drills Covering ALL 18 Accounting Topics (0..17 -> ~150+ unique!)
  const conceptualAcc: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    // 0: Nature & Significance
    [0, 'easy', 'Book-keeping vs Accounting Scope', 'Recording daily invoices cleanly into journals/ledgers is ____, whereas interpreting ratios, auditing controls, and guiding strategic budgets constitutes ____.', 'Book-keeping; accounting', ['Accounting; book-keeping', 'Auditing; factoring', 'Taxation; costing'], 'Book-keeping forms the systematic recording foundation of broader Accounting!'],
    [0, 'medium', 'Financial vs Management Accounting Users', 'Published audited Statements of Profit/Loss and Financial Position serve ____ users (shareholders, FIRS, banks) following strict IFRS, whereas forward weekly variance budgets serve ____ managers.', 'External; internal', ['Internal; tax collectors', 'Sole competitors; banks', 'Public auditors strictly; courts'], 'Management reports need zero statutory external audit format!'],
    [0, 'hard', 'Going Concern vs Break-Up Liquidation Basis', 'Why do we carry specialized factory kilns on the Balance Sheet at ₦40m depreciated cost rather than ₦2m scrap iron auction price?', 'The Going Concern assumption presumes business continues operating foreseeably rather than shutting down tomorrow!', ['Materiality concept', 'Dual aspect', 'Money measurement'], 'Once liquidation threatens imminently, shift to Net Realizable break-up values!'],
    [0, 'hard', 'Prudence (Conservatism) Asymmetry Trap', 'Why does Prudence require provisioning likely ₦500k lawsuit losses immediately while FORBIDDING booking unconfirmed hopeful ₦500k contract wins early?', 'To avoid overstating assets/profits or understating liabilities—never fabricating secret hidden reserves intentionally either!', ['To conceal taxable sales', 'To undervalue every building', 'To violate accruals'], 'Pairs directly with IAS 2 ("lower of Cost and NRV") on closing inventory!'],
    [0, 'medium', 'Substance Over Legal Form', 'Recording a 5-year non-cancellable truck finance lease on the lessee’s Balance Sheet as an Asset + Lease Liability despite legal title staying with the bank until final payment illustrates:', 'Substance over form (faithful economic reality outranks bare legal title)', ['Historical cost', 'Objectivity solely', 'Periodicity'], 'IFRS 16 broadened right-of-use lease recognition across balance sheets!'],
    [0, 'medium', 'Money Measurement Limitation', 'A brilliant CEO’s health, loyal staff morale, and neighbourhood brand goodwill are omitted from routine ledger columns unless bought in an acquisition because of the:', 'Money measurement concept', ['Business entity concept', 'Consistency concept', 'Realization concept'], 'Explains why qualitative notes accompany numeric statements!'],
    [0, 'hard', 'Capital vs Revenue Expenditure Error Impact', 'Mistakenly expensing a new ₦10m delivery van into "Motor Repairs" (revenue expense) instead of capitalizing it into Assets causes:', 'Current year Profit to be UNDERSTATED and Non-Current Assets to be UNDERSTATED (error of principle!)', ['Profit overstated; Assets overstated', 'Zero net profit effect', 'Trial balance unequal immediately'], 'Reverse mistake (capitalizing oil changes into Vehicles) artificially inflates paper profit!'],
    [0, 'medium', 'Business Entity Separation Rule', 'Owner paying his daughter’s university fees from the firm’s bank account reduces ____ via Drawings rather than inflating Business School Expenses because of the ____ concept.', 'Owner’s equity; business entity', ['Revenue; going concern', 'Liabilities; materiality', 'Assets; prudence'], 'Protects clear profitability measurement even in one-man sole proprietorships!'],

    // 1: Double Entry & Trial Balance Errors
    [1, 'easy', 'Source Documents & Prime Entry Pairing', 'Credit sales invoices enter the ____ Journal; supplier purchase credit notes for damaged returns enter the ____ Journal; obsolete asset credit write-offs enter the ____.', 'Sales; Returns Outwards; General Journal (Journal Proper)', ['Cash Book; Petty Cash; Sales Day Book', 'Purchases Day Book; Sales Day Book; Cash Book', 'Trial Balance; Bank Statement; Ledger'], 'Day books group similar high-volume slips cleanly before posting totals!'],
    [1, 'hard', 'Errors NOT Revealed by Trial Balance', 'If Trial Balance totals STILL agree cleanly despite posting ₦45,000 electricity into "Telephone Expense" (____), entering ₦65,000 instead of ₦56,000 on BOTH sides (____), or forgetting an invoice completely (____):', 'Error of commission; error of transposition/original entry; error of complete omission', ['Single-entry cast; addition slip; posting to same side', 'Arithmetic extraction; partial omission; compensating', 'Suspense error; balance slip; wrong figure on one side'], 'Trial balance equality proves arithmetic symmetry—NOT absence of all errors!'],
    [1, 'hard', 'Suspense Account & Double-Error Correction', 'Trial balance debits fall short of credits by ₦24,000 (Suspense Dr = ₦24,000). Audit discovers Sales Day Book was OVERCAST by ₦14,000 AND a ₦5,000 cash receipt was mistakenly credited to Cash instead of debited (₦10,000 credit excess). Which entry clears Suspense to zero?', 'Debit Sales ₦14,000 + Debit Cash ₦10,000 → Credit Suspense ₦24,000!', ['Debit Cash ₦5,000 + Debit Sales ₦19,000 → Credit Suspense ₦24,000', 'Credit Sales ₦14,000 + Credit Cash ₦10,000 → Debit Suspense ₦24,000', 'Debit Suspense ₦24,000 → Credit Sales ₦24,000'], 'One-sided overcasts and wrong-side entries (double impact!) resolve cleanly through Suspense Journal entries!'],
    [1, 'medium', 'Compensating Error Detection Difficulty', 'Understating Sales Day Book total by ₦9,000 while accidentally overstating Rent Expense by ₦9,000 leaves the Trial Balance matching neatly as a ____ error—yet distorts BOTH Gross Profit and Net Profit!', 'Compensating', ['Principle', 'Reversal of entries', 'Complete omission'], 'Revealed cleanly through analytical margin reviews and control reconciliations!'],

    // 2: Ethics, Professional & Regulatory Bodies
    [2, 'easy', 'Nigerian Accounting Professional Bodies', 'Chartered public-practice & corporate accountants in Nigeria regulate under statutory charters of ____ and ____ (alongside CITN for taxation).', 'ICAN (Institute of Chartered Accountants of Nigeria) and ANAN', ['NACCIMA and SON', 'CBN and NDIC', 'NSE and FCCPC'], 'FRCN (Financial Reporting Council of Nigeria) oversees IFRS/IPSAS adoption standards!'],
    [2, 'hard', 'IFAC Ethical Pillars Under Client Pressure', 'When an MD pressures the company accountant to hide ₦50m obsolete expired stock at full cost just to secure a bank loan, refusing violates neither loyalty nor law—it upholds IFAC’s core principles of:', 'Integrity, objectivity, and professional behaviour', ['Self-interest threat', 'Intimidation compliance', 'Creative smoothing'], 'Document concerns upward or resign rather than signing fraudulent accounts!'],
    [2, 'medium', 'Audit Independence & Self-Review Threat', 'Why are external statutory auditors strictly forbidden from preparing a listed PLC’s daily bookkeeping AND owning shares in that same PLC?', 'To prevent self-review and self-interest threats compromising impartial audit opinions!', ['To save printer paper', 'Auditors cannot add numbers', 'Law caps audit fees'], 'External auditors report directly to shareholders—not executive directors!'],
    [2, 'hard', 'IFRS vs Historical Nigerian SAS Harmonization', 'Adopting International Financial Reporting Standards (IFRS) across Nigerian listed PLCs benefits Lagos capital markets primarily by:', 'Making financial statements globally comparable and transparent for international equity and debt investors', ['Eliminating income taxes', 'Permitting flexible secret profits', 'Banning local CPAs'], 'CAMA 2020 aligns statutory financial filing directly with FRCN-adopted standards!'],

    // 3: Cash Book
    [3, 'hard', 'Contra Entry Logic ("C")', 'Depositing ₦300,000 excess till cash into the company bank account requires Debiting Bank AND Crediting Cash directly inside the Two/Three-Column Cash Book marked "C" because:', 'Both sides of the transaction live inside the Cash Book itself, leaving zero posting needed to the General Ledger!', ['Cash discounts cancelled', 'Bank refused cash', 'Petty cash stayed closed'], 'Conversely, receiving cash from Debtor Chidi credits Chidi’s Sales Ledger account (NOT a contra!).'],
    [3, 'medium', 'Bank Overdraft Cash Book Presentation', 'Unlike normal Cash-in-Bank asset balances (Debit brought down), an opening Bank Overdraft sits on the ____ side of the Cash Book and appears under ____ on the Balance Sheet.', 'Credit; Current Liabilities', ['Debit; Non-Current Assets', 'Debit; Equity', 'Credit; Fixed Assets'], 'Note: Cash column itself can NEVER carry a genuine Credit overdraft balance!'],
    [3, 'medium', 'Why Cash Discounts Bypass Trade Discounts', 'Why does a 15% bulk Trade Discount disappear completely before journalizing an invoice, whereas a 3% prompt-payment Cash Discount gets recorded explicitly in the Three-Column Cash Book?', 'Trade discount is an immediate catalogue price reduction determining net invoice value, whereas Cash discount rewards early debt settlement later!', ['Cash discounts are illegal', 'Trade discounts enter P&L expense', 'Invoices ignore net price'], 'Always subtract Trade Discount BEFORE applying VAT or Cash Discount!'],

    // 4: Bank Transactions & Reconciliation
    [4, 'hard', 'Overdraft Reconciliation Sign Reversal Trap', 'Beware! Starting Bank Reconciliation with an OVERDRAFT Bank Statement balance (Cr negative? No: bank’s Dr = customer overdraft!), adding Unpresented Cheques ____ the overdraft balance whereas adding Uncredited Lodgements ____ the overdraft!', 'Increases (worsens); reduces', ['Reduces; increases', 'Cancels; doubles', 'Leaves unchanged; zeros'], 'Sketching T-accounts or signing overdrafts with (-) negatives completely eliminates sign errors!'],
    [4, 'medium', 'Standing Order vs Bank Giro Credit', 'Seeing an unfamiliar regular monthly rent deduction on the bank statement reflects a ____, whereas direct tenant electronic rent inflows represent a ____—both requiring Adjusted Cash Book updates before reconciliation.', 'Standing order; bank credit transfer (giro)', ['Unpresented cheque; uncredited lodgement', 'Dishonoured bill; bank charge', 'Contra entry; petty float'], 'Only timing items (unpresented cheques, uncredited deposits) and bank errors stay on the Reconciliation Statement!'],
    [4, 'hard', 'Stale Cheque vs Post-Dated Cheque', 'A supplier’s issued cheque left uncashed beyond 6 months becomes ____ (written back by Dr Bank / Cr Supplier in Adjusted Cash Book); a cheque dated next month is ____ and cannot clear today.', 'Stale; post-dated', ['Dishonoured; crossed', 'Uncredited; certified', 'Bearer; open'], 'Regular monthly reconciliation catches stale cheques and duplicate bank charges cleanly!'],

    // 5: Final Accounts of a Sole Trader
    [5, 'hard', 'Carriage Inwards vs Carriage Outwards Classification', 'Freight paid bringing purchased goods INTO the shop (____) enters ____ increasing Cost of Goods Sold; delivery van courier paid shipping sold goods OUT to customers (____) enters ____!', 'Carriage inwards (Trading Account); carriage outwards (Profit & Loss Account expense)', ['Carriage outwards (Trading); carriage inwards (Balance Sheet)', 'Both in Balance Sheet', 'Both deducted from Sales'], 'Matching principle keeps inbound acquisition cost inside gross inventory cost!'],
    [5, 'medium', 'Drawings of Goods at Cost vs Selling Price', 'When owner takes ₦40,000 goods from stock for home family use, debit Drawings ₦40,000 and credit ____ ₦40,000 at COST (not selling price!) so Gross Profit isn’t artificially inflated.', 'Purchases (or Trading Account Cost of Goods)', ['Sales revenue', 'Capital directly without Purchases credit', 'Cash Book'], 'Sole trader cannot make profit trading with himself!'],
    [5, 'hard', 'Bad Debts Recovered Treatment', 'Receiving unexpected ₦25,000 cash this year from customer Musa whose debt was validly written off two years ago requires:', 'Dr Cash ₦25,000 / Cr Bad Debts Recovered (Other Income in Profit & Loss)—optionally passing through Musa’s personal account first as memorandum!', ['Crediting Opening Capital directly', 'Deducting from current Purchases', 'Ignoring cash receipt'], 'Keeps credit history audit trails clean!'],
    [5, 'medium', 'Marshalling Balance Sheet Liquidity Order', 'Listing Assets from Cash/Bank upward toward Land & Buildings reflects Order of ____, whereas listing Land/Goodwill down to Cash reflects Order of ____ (standard corporate format).', 'Liquidity; permanence', ['Permanence; liquidity', 'Size; alphabetical', 'Taxation; age'], 'Ensure Assets = Non-Current + Working Capital (CA - CL) = Capital + Non-Current Liabilities!'],

    // 6: Stock Valuation
    [6, 'hard', 'IAS 2 Lower of Cost and NRV Rule', 'Suppose 100 damaged shirts cost ₦4,000 each originally, now fetch ₦4,200 gross selling price ONLY after spending ₦500/shirt dry-cleaning & repackaging. At what total value must IAS 2 carry closing stock?', '₦370,000 (NRV = 4,200 - 500 = ₦3,700/shirt < Cost ₦4,000!)', ['₦400,000', '₦420,000', '₦350,000'], 'Prudence writes stock down immediately to Net Realizable Value (expected selling price minus completion/selling costs)!'],
    [6, 'medium', 'Periodic vs Perpetual Stock System', 'Scanning every supermarket barcode updating Stock Ledger continuously after each sale is ____ inventory; relying on physical year-end stocktaking count to derive Cost of Sales uses ____ inventory.', 'Perpetual; periodic', ['Periodic; perpetual', 'LIFO; FIFO', 'Standard; manual'], 'Even perpetual stores conduct annual physical counts to spot pilferage shrinkage!'],
    [6, 'hard', 'Inflated Closing Stock Two-Year Domino Effect', 'Overstating Dec 31, 2025 Closing Stock by ₦100,000 accidentally:', 'OVERSTATES 2025 Gross & Net Profit by ₦100k AND automatically OVERSTATES 2026 Opening Stock, UNDERSTATING 2026 Profit by ₦100k!', ['Overstates BOTH 2025 and 2026 profit', 'Affects Balance Sheet solely', 'Understates 2025 profit'], 'Self-reversing two-year inventory error still distorts yearly tax & bonus accuracy!'],

    // 7: Control Accounts
    [7, 'hard', 'Debit Balance in Purchases Ledger & Contra Set-Off', 'Overpaying a supplier or returning already-paid goods leaves an unusual ____ balance in the Purchases Ledger Control Account—shown on the Balance Sheet under ____ rather than netted blindly!', 'Debit; Current Assets (recoverable debtors/prepayments)', ['Credit; Fixed Assets', 'Debit; Capital', 'Credit; Expenses'], 'Similarly, minor Credit balances in Sales Ledger Control appear separately under Current Liabilities!'],
    [7, 'medium', 'Purchases Ledger Control Account Entry Map', 'In PLCA (Total Creditors), Credit purchases, dishonoured bills payable, and supplier interest charges sit on the ____ side, whereas payments, returns outwards, discounts received, and set-off contra sit on the ____ side.', 'Credit; debit', ['Debit; credit', 'Trading; Manufacturing', 'Asset; equity'], 'Reconciling Control Account totals against sum of individual subsidiary ledger balances catches one-sided posting slips fast!'],
    [7, 'hard', 'Why Control Contra ALWAYS Uses Lower Balance', 'If Customer/Supplier Emeka owes us ₦45,000 in Sales Ledger while we owe Emeka ₦30,000 in Purchases Ledger, the mutual Contra Set-off entry transfers strictly:', '₦30,000 (the smaller mutual amount: Dr Purchases Ledger Control / Cr Sales Ledger Control)', ['₦45,000', '₦75,000', '₦15,000'], 'Leaves ₦15,000 net receivable cleanly in Sales Ledger!'],

    // 8: Incomplete Records & Single Entry
    [8, 'hard', 'Statement of Affairs Net Worth Formula', 'When petty shops keep zero double-entry ledgers, Opening & Closing Capital come from preparing comparative ____ (Assets minus Liabilities); Net Profit then equals:', 'Statements of Affairs; Closing Capital + Drawings - Fresh Capital - Opening Capital', ['Trial Balances; Cash In - Cash Out', 'Cash Books; Closing Cash - Opening Cash', 'Control Accounts; Bank + Stock'], 'Cash drawings + goods drawings MUST both be added back cleanly!'],
    [8, 'medium', 'Missing Cash Takings (Stolen Till Trap)', 'If Opening Cash + Cash Banked + Cash Expenses paid out of till falls ₦35,000 short of Cash Sales calculated via Total Debtors/Control analysis, the missing balancing debit in Cash Account exposes:', 'Unbanked Owner Cash Drawings or cash pilferage/theft!', ['Extra bank interest', 'Overstated Purchases', 'Prepaid rent'], 'Constructing a complete Summary Cash/Bank T-account reveals hidden cash leaks!'],

    // 9: Manufacturing Accounts
    [9, 'hard', 'Factory Transfer at Market Value & Unrealized Profit', 'When Manufacturing Account transfers finished shoes to Trading Account at Cost + 20% Factory Profit, unsold Closing Finished Goods still sitting inside the warehouse carry an artificial inflation removed by:', 'Crediting Manufacturing Profit in General P&L AND debiting P&L for the Increase in Provision for Unrealized Profit (deducted from Closing Stock in Balance Sheet!)', ['Ignoring closing finished goods', 'Crediting Sales directly', 'Removing Raw Materials'], 'Prevents reporting phantom profit on goods not yet sold to external customers!'],
    [9, 'medium', 'Loose Tools Revaluation Method', 'Instead of standard % depreciation on hundreds of tiny factory spanners and drill bits, Manufacturing Accounts compute annual Loose Tools usage via:', 'Opening Loose Tools + Purchases - Closing Revaluation Stock of Loose Tools', ['Straight-line 2% over 50 years', 'Expensing only broken handles', 'FIFO valuation'], 'Practical for small easily-lost workshop tools!'],

    // 10: Not-For-Profit Organizations
    [10, 'hard', 'Receipts & Payments vs Income & Expenditure Trap', 'Unlike a ____ Account (which is simply an annual cash summary mixing capital asset purchases and multi-year cash!), a club’s ____ Account obeys strict Accruals matching, includes Depreciation, and yields Surplus or Deficit!', 'Receipts & Payments; Income & Expenditure', ['Income & Expenditure; Receipts & Payments', 'Trading; Trial Balance', 'Appropriation; Balance Sheet'], 'Accumulated Fund replaces Sole Trader Capital inside an NPO Balance Sheet!'],
    [10, 'medium', 'Life Membership Fees Accounting Treatment', 'Receiving lump-sum ₦200,000 Life Membership fees from young members shouldn’t be dumped wholly into one year’s Surplus—instead:', 'Credit a Life Membership Reserve/Deferred Income Fund and amortize steady equal annual portions into Income & Expenditure over estimated membership years!', ['Ignore in Balance Sheet forever', 'Treat as bank overdraft', 'Pay as dividends'], 'Prevents artificial Year-1 surplus distortion!'],
    [10, 'hard', 'Club Bar Trading Account Consolidation', 'When a social club runs a profitable Refreshment Bar, prepare a standalone ____ first to find Bar Gross/Net Profit, then carry solely the net Bar Profit into ____!', 'Bar Trading Account; Income & Expenditure Account', ['Cash Book; Accumulated Fund directly', 'Receipts & Payments; Fixed Assets', 'Control Account; Balance Sheet'], 'Don’t forget deducting Bar Steward’s wages inside Bar Trading/P&L!'],

    // 11: Departmental Accounts
    [11, 'hard', 'Basis of Apportioning Joint Overheads', 'In multi-department supermarkets, allocate Rent/Rates fairly by ____, Staff Canteen by ____, Fire Insurance on stock by ____, and Electricity lighting by ____ (where metered separately, allocate directly!).', 'Floor area; employee headcount; departmental stock/asset value; floor area / watt points', ['Sales turnover for everything blindly', 'Equal 50/50 always', 'Department manager age'], 'Notice unallocated general Head Office expenses can sit directly in Combined General P&L!'],
    [11, 'medium', 'Inter-Departmental Transfers Elimination', 'Transferring cloth at 25% markup from Textile Dept to Tailoring Dept helps evaluate Textile profitability accurately—yet in the firm’s COMBINED Balance Sheet:', 'Unrealized profit embedded inside Tailoring Dept’s unsold Closing Stock must be eliminated!', ['Double-count both sales forever', 'Delete Tailoring Dept completely', 'Add markup twice'], 'Firms cannot earn net profit selling inventory between internal shelves!'],

    // 12: Branch Accounts
    [12, 'hard', 'Branch Stock Adjustment Account (Invoice Price Control)', 'When HQ bills Kano Branch at Selling Price (say Cost + 25% = 20% mark-down on Invoice Price), how does the Branch Stock + Branch Adjustment system instantly catch branch theft?', 'Branch Stock Account tracks inventory at selling price cleanly so any missing balancing stock shortage triggers immediate investigation; Branch Adjustment isolates true Gross Profit Margin!', ['By hiding cost price from HQ too', 'By banning branch cash sales', 'By charging depreciation twice'], 'Goods Sent to Branch sit at cost in Head Office Trading Account!'],
    [12, 'medium', 'Autonomous Foreign/Independent Branch Closing', 'Unlike small dependent branches whose books live wholly in Head Office, independent branches maintain full local ledgers and integrate at year-end via reciprocal:', 'Branch Current Account (in HQ books) = Head Office Current Account (in Branch books), after reconciling Cash/Goods-in-Transit!', ['Petty cash imprest solely', 'Suspense accounts permanently', 'Zero trial balance'], 'Eliminates reciprocal Current Accounts cleanly upon combined Balance Sheet consolidation!'],

    // 13: Joint Venture Accounts
    [13, 'medium', 'Memorandum Joint Venture Account Method', 'Unlike full Partnership books maintaining joint bank accounts, short-term co-venturers WITHOUT a shared bank account each record ONLY their own personal receipts/outlays inside "Joint Venture with [Partner]" and combine all figures off-ledger inside a:', 'Memorandum Joint Venture Account to determine net profit/loss share', ['Combined Balance Sheet', 'Statutory PLC Prospectus', 'Petty Cash Book'], 'Note: Memorandum JV itself lies outside strict double entry—individual partner accounts balance cleanly!'],

    // 14: Partnership Accounts
    [14, 'hard', 'Fixed Capital vs Fluctuating Capital Accounts', 'Under Fixed Capital accounting, initial/added agreed investments remain untouched in Partners’ Capital Accounts while annual profit shares, salaries, interest, and drawings flow strictly through Partners’ ____ Accounts!', 'Current', ['Suspense', 'Revaluation', 'Realization'], 'Prevents heavy unexpected drawings silently eroding agreed capital ratios unnoticed!'],
    [14, 'hard', 'Revaluation Account on Partner Change', 'When assets are revalued UPWARD upon a partner’s admission or retirement (say Building rises ₦2m, Stock drops ₦400k), credit net ₦1.6m Revaluation Gain strictly to ____ partners in their ____ profit ratio!', 'Existing (old); old', ['Incoming; new', 'All equally', 'Retiring partner solely'], 'Protects retiring/existing partners’ hard-earned asset appreciation!'],
    [14, 'hard', 'Garner v Murray Dissolution Insolvency Rule', 'Under the classic Partnership dissolution rule (Garner v Murray), if one bankrupt partner ends with an unrecoverable Debit Capital deficit while solvent partners stand in Credit, how do solvent partners absorb that insolvency loss?', 'In proportion to their LAST AGREED CAPITAL BALANCES (under Fixed Capital rules)—NOT their ordinary profit-sharing ratio!', ['Always 50/50 equally', 'Strictly in P&L profit ratio', 'Paid by bank creditors'], 'Only applies once all physical realization losses have already been shared in P&L ratio and solvent partners bring in cash for their own share of realization loss!'],
    [14, 'medium', 'Section 24 Partnership Act Default Rules', 'In absence of a written Partnership Deed, law enforces equal profits/losses, ____ interest on capital, ____ partner salaries, and ____ p.a. interest ONLY on extra Partner LOANS beyond agreed capital!', 'Zero; zero; 5%', ['10%; fixed; 0%', 'Proportional to capital; ₦50k; 15%', '5%; zero; 20%'], 'Reason why wise partners always draft a clear Partnership Deed covering Goodwill, Drawings, and Capital Interest!'],

    // 15: Company Accounts
    [15, 'hard', 'Distributable Reserves vs Capital Reserves', 'Companies can legally pay cash dividends from Retained Profits or General Revenue Reserve, yet are STRICTLY FORBIDDEN under CAMA from paying cash dividends out of ____ or ____!', 'Share Premium Account or Revaluation Reserve / Capital Redemption Reserve (capital reserves!)', ['Retained earnings', 'Unappropriated profit', 'Current bank balance'], 'Capital Maintenance protects corporate creditors against sneaky asset stripping!'],
    [15, 'medium', 'Forfeiture & Re-issue of Unpaid Shares', 'If subscriber Bola pays ₦4/share on 1,000 shares then defaults on final ₦6 call, company forfeits shares (cancelling Called-up Capital ₦10k against Calls-in-Arrears ₦6k and Share Forfeiture ₦4k) and can re-issue at any discount NOT exceeding:', 'The ₦4/share already forfeited cash received originally (crediting remaining surplus cleanly to Capital Reserve!)', ['Full ₦10/share zero cash', 'Double par value strictly', 'Retained loss'], 'Prevents issuing net shares below legal par value overall!'],
    [15, 'hard', 'Rights Issue vs Bonus Issue Equity Impact', 'In a Company Balance Sheet, issuing 1-for-4 Bonus Shares out of Share Premium leaves Total Shareholders’ Equity ____, whereas a discounted Rights Issue ____ Cash and Total Equity!', 'Unchanged (merely transferring from Reserve into Share Capital); increases', ['Doubles; halves', 'Reduces; leaves unchanged', 'Eliminates debt; lowers assets'], 'Both avoid diluting existing shareholders’ voting control if Rights are taken up!'],

    // 16: Public Sector Accounting
    [16, 'easy', 'Consolidated Revenue Fund vs Development Fund', 'Under Nigerian public finance, federal taxes/oil inflows flow primarily into the ____ Fund covering recurrent civil payroll/ministries, whereas long-term capital infrastructure projects draw from the ____ Fund.', 'Consolidated Revenue; Development (Capital)', ['Contingencies; Petty Cash', 'Development; Stabilization', 'Sinking; Imprest'], 'Contingencies Fund covers strictly unforeseen urgent natural/security emergencies awaiting legislative ratification!'],
    [16, 'hard', 'Virement vs Supplementary Appropriation & Warrant', 'Authorized shifting of surplus budgeted funds from one recurrent sub-head into another WITHIN the same ministry requires a ____ Warrant (approved by Finance/Legislature rules), whereas spending totally new unbudgeted cash requires a ____ Budget!', 'Virement; Supplementary Appropriation', ['Provisional; Imprest', 'Release; Dissolution', 'Audit; Trial'], 'Vote Books prevent ministries overspending legislative caps!'],
    [16, 'medium', 'Cash Basis vs IPSAS Accrual Public Accounting', 'Traditional cash-basis government accounting books a ₦5bn bridge entirely as cash outlay in Year 1 without tracking ongoing Asset Value or unpaid pension obligations—why Nigeria migrated onto ____!', 'IPSAS Accrual Accounting (International Public Sector Accounting Standards)', ['Single-entry barter', 'LIFO manufacturing', 'Cash Imprest only'], 'Reveals true sovereign liabilities, assets, and depreciation transparently!'],
    [16, 'hard', 'Treasury Single Account (TSA) & IPPIS Impact', 'Consolidating thousands of idle scattered MDAs’ commercial bank accounts into CBN’s unified ____ eliminated bloated idle government borrowing costs, while biometric ____ weeded out thousands of phantom "ghost workers"!', 'Treasury Single Account (TSA); IPPIS (Integrated Payroll & Personnel Information System)', ['GIFMIS; FIRS', 'Vote Book; Virement', 'Audit Act; BPP'], 'GIFMIS tracks electronic budget warrants and supplier e-payments cleanly!'],

    // 17: Information Technology in Accounting
    [17, 'easy', 'Spreadsheets vs Dedicated Accounting Software', 'While Excel handles flexible ad-hoc ratio models easily, dedicated ERP/Accounting software (Sage, QuickBooks, SAP, Tally) enforces ____ controls so unposted one-sided imbalanced entries are structurally impossible!', 'Automated double-entry & audit-trail validation', ['Manual rubber stamps', 'Zero password security', 'Printing duplicate cheques'], 'Role-based segregation stops one clerk creating fake vendors AND approving payouts!'],
    [17, 'medium', 'Batch Processing vs Real-Time ERP Update', 'Grouping 500 daily warehouse invoices into one midnight upload uses ____ processing, whereas scanning POS checkout tills updating inventory and General Ledger instantaneously uses ____ processing!', 'Batch; real-time (online)', ['Sequential; offline', 'Batch; manual', 'Single-entry; archive'], 'Always maintain encrypted 3-2-1 off-site cloud backups against ransomware!'],
    [17, 'hard', 'IT Audit Trails & Segregation of Duties', 'Digitized cloud ledgers make hidden fraud HARDER only when strong internal controls enforce ____ logs (recording user ID + timestamp of edits/deletions) and separate System Admin rights from Cashier/Authorizer roles.', 'Immutable audit trail', ['Shared admin passwords', 'Editable erased PDFs', 'Paperless zero-checks'], 'CAATs (Computer-Assisted Audit Techniques) let auditors scan 100% of ledger rows for anomalies cleanly!'],
  ];
  for (const ca of conceptualAcc) pushAcc(...ca);

  // 16. Additional 85 Rapid Accounting Scenarios & Mental-Math Drills across 0..17 (so total >= 325 unique, ~44 easy!)
  for (let i = 1; i <= 12; i++) {
    // Departmental Allocation Mental Math
    const rentTotal = 120000 * i;
    const areaA = 300;
    const areaB = 200;
    const areaC = 100; // total 600 sq m -> 3:2:1!
    const rentA = (rentTotal * 3) / 6;
    const rentB = (rentTotal * 2) / 6;
    const rentC = (rentTotal * 1) / 6;
    pushAcc(
      11,
      i <= 2 ? 'easy' : 'hard',
      'Departmental Overhead Floor-Area Allocation',
      `Store ${i}: Annual rent of ₦${rentTotal.toLocaleString()} covers Depts X (${areaA} m²), Y (${areaB} m²), and Z (${areaC} m²). Apportion rent accurately to X, Y, and Z.`,
      `X = ₦${rentA.toLocaleString()}, Y = ₦${rentB.toLocaleString()}, Z = ₦${rentC.toLocaleString()}`,
      [
        `X = ₦${(rentTotal / 3).toLocaleString()}, Y = ₦${(rentTotal / 3).toLocaleString()}, Z = ₦${(rentTotal / 3).toLocaleString()}`,
        `X = ₦${rentC.toLocaleString()}, Y = ₦${rentB.toLocaleString()}, Z = ₦${rentA.toLocaleString()}`,
        `X = ₦${(rentTotal * 0.6).toLocaleString()}, Y = ₦${(rentTotal * 0.3).toLocaleString()}, Z = ₦${(rentTotal * 0.1).toLocaleString()}`,
      ],
      `Total area = 300+200+100 = 600 m² (3:2:1) => X gets 3/6 = ₦${rentA.toLocaleString()}, Y gets 2/6 = ₦${rentB.toLocaleString()}, Z gets 1/6 = ₦${rentC.toLocaleString()}.`,
    );
  }

  for (let i = 1; i <= 12; i++) {
    // Branch Goods at Invoice Price (Cost + 25% = 20% on IP)
    const cost = 100000 * i;
    const invPrice = 125000 * i; // +25%
    const closeIP = 25000 * i; // unrealized markup = 20% of 25k = 5,000 * i
    const unreal = closeIP * 0.2;
    const netCloseCost = closeIP - unreal; // 20,000 * i
    pushAcc(
      12,
      'hard',
      'Branch Stock Invoice-Price Unrealized Profit',
      `Branch ${i}: HQ bills Abuja Branch at Cost + 25%. Closing Branch Stock at Invoice Price = ₦${closeIP.toLocaleString()} (from total ₦${invPrice.toLocaleString()} billed). Compute Branch Stock Reserve (unrealized loading) and true Closing Stock at Cost.`,
      `Reserve = ₦${unreal.toLocaleString()}; True Cost = ₦${netCloseCost.toLocaleString()}`,
      [
        `Reserve = ₦${(closeIP * 0.25).toLocaleString()}; True Cost = ₦${(closeIP * 0.75).toLocaleString()}`,
        `Reserve = ₦0; True Cost = ₦${closeIP.toLocaleString()}`,
        `Reserve = ₦${(invPrice * 0.2).toLocaleString()}; True Cost = ₦${cost.toLocaleString()}`,
      ],
      `+25% (1/4) on Cost = 1/5 (20%) on Invoice Price => Unrealized loading = 20% of ₦${closeIP.toLocaleString()} = ₦${unreal.toLocaleString()}; Cost = ₦${netCloseCost.toLocaleString()}.`,
    );
  }

  for (let i = 1; i <= 12; i++) {
    // Correction of Trial Balance Error & Impact on Draft Net Profit
    const draftProfit = 200000 * i;
    const omittedSales = 30000 * i; // +30k
    const overClosingStock = 10000 * i; // -10k
    const unrecordedAccrual = 5000 * i; // -5k
    const correctedProfit = draftProfit + omittedSales - overClosingStock - unrecordedAccrual; // 215,000 * i
    pushAcc(
      1,
      'hard',
      'Draft Net Profit Error Adjustment',
      `Audit ${i}: Draft Net Profit = ₦${draftProfit.toLocaleString()}. Errors found: (a) Cash sale ₦${omittedSales.toLocaleString()} omitted completely; (b) Closing stock overstated by ₦${overClosingStock.toLocaleString()}; (c) Accrued electricity ₦${unrecordedAccrual.toLocaleString()} omitted. Find Corrected Net Profit.`,
      `₦${correctedProfit.toLocaleString()}`,
      [
        `₦${(draftProfit + omittedSales + overClosingStock - unrecordedAccrual).toLocaleString()}`,
        `₦${(draftProfit - omittedSales + overClosingStock + unrecordedAccrual).toLocaleString()}`,
        `₦${(draftProfit + omittedSales - overClosingStock + unrecordedAccrual).toLocaleString()}`,
      ],
      `Corrected = ${draftProfit} + Omitted Sales (${omittedSales}) - Overstated Closing Stock (${overClosingStock}) - Accrued Expense (${unrecordedAccrual}) = ₦${correctedProfit.toLocaleString()}.`,
    );
  }

  const final49Acc: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [0, 'easy', 'Users of Financial Statements', 'Which stakeholder scans audited Interest Cover, Debt-to-Equity gearing, and asset collateral security primarily before lending ₦500m over 5 years?', 'Banks and debenture loan creditors', ['Competitor marketing clerks', 'Store security guards', 'Junior trainees'], 'Trade creditors conversely watch Current & Acid-Test liquidity!'],
    [0, 'easy', 'Consistency Accounting Concept', 'Switching randomly back and forth between FIFO and LIFO every year just to smooth taxable profit violates the ____ concept unless genuinely justified with full disclosure.', 'Consistency', ['Accruals', 'Business entity', 'Historical cost'], 'Consistency makes year-over-year performance trends reliable!'],
    [0, 'medium', 'Materiality Concept in Practice', 'Treating a ₦1,500 stainless office stapler (lasting 6 years!) immediately as Stationery Expense rather than depreciating ₦250/yr for 6 years applies the ____ concept.', 'Materiality', ['Prudence', 'Substance over form', 'Dual aspect'], 'Costs of meticulous tracking shouldn’t outweigh tiny informational benefit!'],
    [1, 'easy', 'Personal vs Real vs Nominal Accounts', 'Classify cleanly: Customer "Chinedu Ltd" = ____ account; "Plant & Machinery" = ____ account; "Electricity Expense & Sales Revenue" = ____ accounts.', 'Personal; real; nominal', ['Real; nominal; personal', 'Nominal; real; personal', 'Real; personal; nominal'], 'Remember Real & Personal balances carry forward onto Balance Sheet; Nominal totals close into Trading/P&L!'],
    [1, 'medium', 'Purchases Journal vs General Journal Rule', 'Buying inventory for RESALE on credit enters the ____ Journal, whereas buying a delivery van ON CREDIT for long-term office use enters the ____!', 'Purchases Journal; General Journal (Journal Proper)', ['Purchases Journal; Purchases Journal', 'Cash Book; Sales Journal', 'Returns Inwards; Petty Cash'], 'Purchases Journal strictly holds goods meant for resale!'],
    [2, 'easy', 'Public Accountability & Transparency', 'Submitting forged invoices to reduce company profit tax intentionally breaks professional ethics AND constitutes criminal:', 'Tax evasion (unlike lawful tax avoidance using legitimate pioneer incentives)', ['Tax avoidance', 'Prudent provisioning', 'Standard costing'], 'Chartered accountants must dissociate immediately from client fraud!'],
    [2, 'medium', 'ICAN & FRCN Standard Oversight', 'In Nigeria, the statutory regulator empowered to inspect listed companies’ IFRS compliance and sanction erring preparers/auditors is:', 'Financial Reporting Council of Nigeria (FRCN)', ['Federal Road Safety Corps', 'NAFDAC', 'NBS'], 'Protects minority shareholders and depositors cleanly!'],
    [3, 'easy', 'Petty Cash Analysis Columns', 'Why do columnar Petty Cash Books group tiny receipts under Postage, Transport, Stationery, and Cleaning columns?', 'So only periodical column TOTALS post cleanly to the General Ledger rather than cluttering nominal accounts with dozens of ₦200 taxi entries!', ['To hide total cash paid', 'To evade double entry', 'To eliminate vouchers'], 'Every single disbursement still demands an authorized signed voucher!'],
    [4, 'medium', 'Bank Credit Note vs Debit Note', 'Seeing "DM" (Debit Memo: SMS alert fee / cheque book charge) on your bank statement means bank ____ your deposit account; seeing "CM" (Credit Memo: interest earned) means bank ____ your deposit account (mirror-opposite of your Cash Book!).', 'Debited; credited', ['Credited; debited', 'Doubled; cancelled', 'Audited; froze'], 'Remember: customer money deposited is a LIABILITY inside the bank’s own ledger!'],
    [4, 'hard', 'Bank Error Correction Rule', 'If Zenith Bank mistakenly debited YOUR company account for a stranger’s ₦80,000 cheque, do you credit your Cash Book?', 'NO—your Cash Book stays untouched; put "+₦80,000 Bank Error" cleanly on the Bank Reconciliation Statement and notify the bank to reverse it!', ['Yes, write off ₦80k expense permanently', 'Debit Petty Cash', 'Delete Sales Day Book'], 'Never alter your accurate books to mirror a third-party bank mistake!'],
    [5, 'easy', 'Cost of Goods Available for Sale', 'Adding Opening Inventory + Net Purchases + Carriage Inwards yields ____ before subtracting Closing Inventory to determine Cost of Goods Sold.', 'Cost of Goods Available for Sale', ['Gross Profit', 'Working Capital', 'Net Sales'], 'Returns Outwards and Purchases Discounts/Drawings of goods reduce Purchases cleanly!'],
    [5, 'medium', 'Accumulated Depreciation Contra-Asset', 'Showing "Accumulated Depreciation" separately beneath Cost on the Balance Sheet (rather than secretly erasing Cost) reveals BOTH original historical cost AND ____ clearly!', 'Approximate asset age / proportion already consumed', ['Future replacement inflation price', 'Bank overdraft limit', 'Sales tax rate'], 'Accumulated Depreciation carries a CREDIT balance!'],
    [5, 'hard', 'Obsolescence & Impairment Check', 'Even if a brand-new server suffers zero physical dents, sudden rapid technological obsolescence can force an immediate ____ write-down when recoverable value falls below Carrying Amount.', 'Impairment loss', ['Capitalization gain', 'Revaluation surplus', 'Accrual reversal'], 'Depreciable assets should reflect remaining economic utility!'],
    [6, 'medium', 'FIFO vs LIFO Inflation Profit Bias', 'During sharp Naira inflation (rising purchase prices), why does FIFO produce HIGHER paper Gross Profit (and higher cash tax bills!) than LIFO?', 'Because FIFO charges older cheaper unit costs against current inflated selling prices while leaving high recent prices in Closing Stock!', ['FIFO uses higher recent COGS', 'LIFO inflates closing stock value', 'Both give equal gross profit always'], 'IFRS (IAS 2) bans LIFO globally, permitting FIFO and Weighted Average!'],
    [6, 'easy', 'Why Physical Stocktaking Counts Matter', 'Conducting a careful physical inventory count at Dec 31 closing verifies perpetual book balances and reveals:', 'Hidden shrinkage, spoilt/obsolete dead stock, unrecorded theft, or mis-shipped parcels', ['Exact cash in bank', 'Staff pension fund', 'Debtors’ phone numbers'], 'Exclude third-party "goods held on sale-or-return" owned by others!'],
    [7, 'easy', 'Control Account Memorandum Ledger Rule', 'Because Control Accounts live inside the General Ledger summarizing Debtors/Creditors totals, individual personal customer accounts in the Sales Ledger sit purely as:', 'Subsidiary memorandum accounts reconciled regularly against SLCA', ['Suspense accounts', 'Tax reserves', 'Nominal expenses'], 'Ensures Balance Sheet Trial Balance extraction completes swiftly!'],
    [7, 'medium', 'Interest Charged on Overdue Debtors', 'Charging ₦6,000 penalty interest onto a late debtor’s overdue bill enters the ____ side of the Sales Ledger Control Account (increasing total receivable).', 'Debit', ['Credit', 'Purchases Control', 'Cash Book'], 'Matched by Crediting Interest Receivable in General Ledger!'],
    [8, 'medium', 'Reconstructing Purchases from Creditors Control', 'With incomplete records where supplier invoices went missing, find Total Credit Purchases cleanly by building a ____ using Opening/Closing Creditors, Cash Paid to Suppliers, Discounts Received, and Returns Outwards!', 'Total Creditors (Purchases Ledger Control) Account', ['Bank Statement', 'Depreciation schedule', 'Stock card only'], 'Add Cash Purchases from Cash Summary to get Total Purchases!'],
    [8, 'hard', 'Stock Destroyed by Fire Insurance Claim Formula', 'When fire destroys uninsured warehouse ledgers on Aug 15, accountants estimate missing stock cost up to fire date by applying historical Gross Profit Margin to Jan–Aug Net Sales to find:', 'Estimated COGS—then Estimated Closing Stock = Opening Stock + Jan–Aug Purchases - Estimated COGS!', ['Total Debtors', 'Bank Overdraft', 'Net Cash Burn'], 'Subtract any salvaged undamaged stock at cost to verify true fire claim!'],
    [9, 'easy', 'Direct vs Indirect Factory Cost Example', 'Match cleanly: Wood planks in a furniture factory = ____; Factory night-watchman wages = ____; Accountant’s Head Office stationery = ____.', 'Direct raw material; indirect factory overhead; administrative expense (P&L)', ['Factory overhead; direct labour; prime cost', 'Admin expense; direct material; prime cost', 'Prime cost; selling cost; capital'], 'Only direct + factory costs enter the Manufacturing Account!'],
    [9, 'medium', 'Work-in-Progress (WIP) Manufacturing Formula', 'Adding Opening WIP and subtracting Closing WIP right after Factory Overheads converts total factory expenditure into Cost of ____ goods completed during the period.', 'Production (Finished Goods Manufactured)', ['Goods Sold directly', 'Administrative overhead', 'Closing Raw Materials'], 'WIP itself sits under Inventory inside Current Assets on the Balance Sheet!'],
    [10, 'medium', 'Honorarium & Donations in Clubs', 'Paying a modest thank-you gift ("____") to an unpaid volunteer club auditor enters Income & Expenditure as an Expense, whereas a massive ₦50m legacy specifically donated "to build our new library" builds a restricted ____!', 'Honorarium; Capital / Building Fund', ['Dividend; Accumulated Loss', 'Imprest; Bank Overdraft', 'Royalty; Share Premium'], 'Respect donor restrictions strictly!'],
    [10, 'easy', 'NPO Terminology Map', 'Convert profit-firm terms cleanly to Charity/Club equivalents: Net Profit → ____; Net Loss → ____; Owner’s Capital → ____.', 'Surplus (Excess of Income over Expenditure); Deficit; Accumulated Fund', ['Gross Profit; Drawings; Equity', 'Reserve; Dividend; Loan', 'Revenue; Expense; Cash'], 'Receipts & Payments mirrors the Cash Book—never include unpaid accrued bills there!'],
    [11, 'medium', 'Why Departments Keep Separate Trading Columns', 'Consolidating Store Profit into one blurry total hides when Electronics loses money silently under a booming Pharmacy—columnar Departmental Accounts empower managers to:', 'Spot loss-making departments early, fix margin leaks, OR reallocate shelf space to high-margin lines!', ['Evade VAT tax cleanly', 'Pay identical bonuses without merit', 'Avoid stock counts'], 'Closures make sense ONLY if lost dept’s contribution can’t cover avoidable fixed costs!'],
    [12, 'easy', 'Dependent vs Independent Branch Accounting', 'When small regional depots sell solely HQ-supplied stock and remit ALL daily takings straight to HQ bank, HQ maintains centralized ____ accounts covering Branch Stock, Branch Debtors, and Branch Expenses.', 'Dependent branch', ['Parent consolidation IFRS 10', 'Partnership realization', 'Autonomous subsidiary'], 'Simplifies bookkeeping across dozens of small kiosks!'],
    [13, 'medium', 'Joint Venture vs Ongoing Partnership', 'A Joint Venture typically lacks a permanent joint firm name and concludes cleanly straight after ____ (like shipping one seasonal cocoa cargo), whereas a Partnership continues indefinitely across multiple fiscal cycles.', 'One specific finite business project', ['Every Monday', 'Issuing public IPO shares', 'Receiving CBN charter'], 'Co-venturers enjoy mutual implied agency strictly within the venture scope!'],
    [14, 'medium', 'Interest on Drawings Purpose', 'Why do Partnership Deeds charge 6–10% annual Interest on Partners’ Cash Drawings?', 'To discourage early greedy mid-year cash withdrawals from starved working capital, compensating the partnership fairly (credited inside Appropriation Account!)', ['To punish net profit', 'To reduce external bank tax', 'To inflate Goodwill'], 'Remember: Interest on Drawings INCREASES distributable Profit in Appropriation!'],
    [14, 'hard', 'Partnership Loan Interest Above Equity Trap', 'If partner Musa lends ₦5m cash as a Partner LOAN (NOT added Capital), where does his 5% ₦250k loan interest get charged?', 'In Profit & Loss Account as a mandatory finance expense BEFORE arriving at Net Profit—never in Appropriation!', ['In Appropriation only if profit exists', 'Deducted from Drawings', 'Credited to Sales'], 'In liquidation, Partner Loans rank AFTER external creditors yet AHEAD of Partner Capital!'],
    [15, 'easy', 'Authorized vs Issued vs Paid-Up Share Capital', 'Maximum legal ceiling stated in Memorandum = ____ Capital; shares actually allotted to investors = ____ Capital; cash actually received from shareholders (excluding Calls-in-Arrears) = ____ Capital!', 'Authorized (Registered); Issued; Paid-up', ['Paid-up; Authorized; Called-up', 'Reserve; Debenture; Issued', 'Preference; Equity; Nominal'], 'Unpaid uncalled share balances represent potential future call reserve!'],
    [15, 'medium', 'Cumulative vs Participating Preference Shares', 'If a company skips dividends during a loss year, holders of ____ Preference Shares must receive ALL skipped past arrears BEFORE ordinary equity shareholders collect a single kobo!', 'Cumulative', ['Redeemable', 'Convertible', 'Participating'], 'Participating preference shares additionally share bonus upside beyond fixed %!'],
    [15, 'hard', 'Accounting Rate of Return vs Earnings Per Share', 'Net Profit After Tax and Preference Dividends divided by Weighted Number of Ordinary Shares yields ____ (EPS)—key benchmark comparing corporate share valuation via ____ Ratio!', 'Earnings Per Share; Price-Earnings (P/E)', ['Dividend Cover; Gearing', 'Return on Capital; Quick Ratio', 'Gross Margin; Acid Test'], 'High P/E reflects strong investor growth expectations!'],
    [15, 'hard', 'Gearing Ratio High-Debt Fragility', 'Computing Capital Gearing = (Fixed-Interest Debt + Preference Shares) / (Ordinary Equity + Reserves) > 50% signals "High Gearing", meaning:', 'Tiny dips in Operating Profit swing Earnings Per Share violently downward due to rigid mandatory interest bills!', ['Zero interest obligation exists', 'Firm holds excessive idle cash', 'Ordinary dividends stay fixed'], 'Balanced gearing balances cheap debt tax shields against recession safety!'],
    [16, 'easy', 'Public Sector Accounting Core Goal', 'Unlike private PLC accounting focused on measuring net shareholder profit, Government Public Sector accounting focuses primarily on:', 'Stewardship, legislative budget compliance, fund accountability, and public service delivery ("value for money")', ['Maximizing secret dividends', 'Growing share price daily', 'Hiding budget variances'], 'Three Es of Value-for-Money Audit: Economy, Efficiency, and Effectiveness!'],
    [16, 'medium', 'Public Sector Officer Key Roles', 'Distinguish cleanly: Minister/Permanent Secretary managing ministry outlays under budget law = ____ Officer; Federal Accountant-General keeping unified Treasury ledgers = ____; Independent Constitutional watchdog inspecting public books = ____!', 'Accounting Officer; Accountant-General; Auditor-General', ['Auditor-General; Bank Cashier; Clerk', 'Stockbroker; Receiver; Treasurer', 'Governor; Liquidator; Taxman'], 'Auditor-General submits independent reports directly to the National Assembly Public Accounts Committee!'],
    [16, 'hard', 'Below-the-Line vs Above-the-Line Government Accounts', 'Permanent recurrent revenues/expenditures authorized inside Annual Appropriation Acts are ____-the-line items, whereas temporary clearing advances, touring imprests, and staff car loans sit ____-the-line!', 'Above; below', ['Below; above', 'Capital; suspense', 'Debit; equity'], 'Unretired staff advances cluttering Below-the-Line accounts signal weak financial discipline!'],
    [17, 'easy', 'Hardware vs Accounting ERP Cloud Security', 'Losing a single office laptop holding unbacked local accounting spreadsheets causes total ledger wipeout unless the business uses:', 'Encrypted cloud backups and redundant off-site storage with Two-Factor Authentication (2FA)', ['Faster printers solely', 'Larger Excel fonts', 'Deleting passwords'], 'Periodic restore-drills confirm backups actually work!'],
    [17, 'hard', 'Computerized Ledger Exception Reporting', 'Why can modern ERP dashboards flag an overdue ₦4m debtor or suspicious 3:00 AM duplicate vendor invoice immediately via "Exception Reports"?', 'Software applies programmed credit-limit and duplicate-invoice rules automatically across thousands of live records instantaneously!', ['Computers eliminate all auditors', 'Software guesses credit risk emotionally', 'ERP bans cash sales'], 'Frees accountants from tedious manual posting to focus on strategic analysis!'],
    [3, 'hard', 'Cash Book Bank Charges & Interest Mistake', 'Suppose a clerk mistakenly credits the Cash column instead of Bank column for ₦4,000 bank charges. What happens to Cash on Hand vs Bank Balance?', 'Physical Cash till appears ₦4,000 SHORT relative to actual vault notes while Cash Book Bank appears ₦4,000 TOO HIGH!', ['Both balance cleanly', 'Bank appears too low', 'Debtors increase by ₦4,000'], 'Keep Cash column strictly for physical notes/coins and Bank column strictly for bank movements!'],
    [5, 'hard', 'Working Capital vs Fixed Capital Balance Sheet Check', 'Excess of Current Assets (Stock + Debtors + Prepayments + Bank/Cash) over Current Liabilities (Creditors + Accruals + Overdraft) measures ____ (Working Capital) funding day-to-day trading turnover.', 'Net Current Assets', ['Capital Employed', 'Gross Profit', 'Non-Current Assets'], 'Capital Employed = Non-Current Assets + Working Capital = Equity + Long-Term Debt!'],
    [6, 'medium', 'Goods on Consignment Stock Ownership', 'Sending ₦2m unsold bicycles to an agent in Enugu on Consignment leaves unsold bikes strictly inside ____ Closing Inventory at Dec 31 (plus proportional inward freight cost!)—NOT the agent’s stock!', 'The Consignor’s (Principal’s)', ['The Consignee’s (Agent’s)', 'Customs warehouse', 'Transport driver’s'], 'Title only passes when the consignee sells bicycles onward to third-party buyers!'],
    [8, 'medium', 'Markup vs Margin Formula Conversion Memory Aid', 'Convert cleanly without guessing: Mark-up = a / b (on Cost) always translates cleanly into Gross Margin = ____ (on Selling Price)!', 'a / (a + b)', ['b / (a + b)', 'a / (b - a)', '(a + b) / b'], 'Test: Mark-up 1/3 => Margin = 1/(1+3) = 1/4 (25%); Mark-up 1/4 => Margin = 1/5 (20%)!'],
    [9, 'hard', 'Factory Power vs Office Lighting Split', 'Rent, Depreciation, and Electricity serving BOTH production factory floor and administrative HQ offices split cleanly (e.g., 80% Factory Overhead inside ____ Account, 20% Admin Expense inside ____ Account)!', 'Manufacturing; Profit & Loss', ['Trading; Balance Sheet', 'Balance Sheet; Cash Book', 'Prime Cost; Equity'], 'Only Factory % raises Production Cost of finished goods!'],
    [10, 'medium', 'Tournament / Special Event Surplus Presentation', 'If a sports club hosts an Annual Fundraising Dinner bringing ₦600k tickets and costing ₦420k catering, show net ____ surplus cleanly in Income & Expenditure (or disclose gross income vs expense clearly inside a note)!', '₦180,000 Dinner', ['₦1,020,000 asset', '₦420,000 liability', '₦600,000 capital'], 'Separating special-event accounts lets committees judge whether events actually broke even!'],
    [11, 'medium', 'Departmental Stock Turnover Comparison', 'Evaluating Clothes Dept (Gross Margin 40%, Stock Turnover 2×) vs Grocery Dept (Gross Margin 15%, Stock Turnover 12×) proves high margin alone misleads because Grocery earns ____ total annual gross profit per ₦1 invested in inventory!', '180% (12×15%) vs Clothes’ 80% (2×40%)!', ['40% vs 15%', 'Equal return always', 'Negative return'], 'Combine Margin × Turnover cleanly for Return on Inventory!'],
    [12, 'hard', 'Goods-in-Transit Year-End Consolidation Rule', 'HQ dispatches ₦500k stock to Enugu Branch on Dec 29 arriving Jan 3. At Dec 31 closing, Head Office must debit ____ and credit Branch Current Account (or credit Goods Sent to Branch) so combined Balance Sheet includes that ₦500k inventory cleanly!', 'Goods-in-Transit (Current Asset)', ['Bad Debts Written Off', 'Share Premium', 'Branch Expenses'], 'Cash remitted Dec 30 arriving Jan 2 is similarly recorded as Cash-in-Transit!'],
    [13, 'medium', 'Unfinished Joint Venture Balance Sheet Treatment', 'If an active Joint Venture stays partly unfinished at Dec 31 Balance Sheet date, each venturer reports strictly their net ____ balance with the other partner as a Receivable or Payable!', 'Joint Venture account balance (plus their share of unsold JV stock)', ['Full 100% gross JV profit', 'Zero entry entirely', 'Retained share premium'], 'Wait till final realization before booking speculative uncollected JV profit!'],
    [14, 'easy', 'Admission vs Dissolution Account Choice', 'Revaluing fixed assets when admitting/retiring a partner while the firm CONTINUES uses a ____ Account; winding up the partnership permanently and selling assets for cash uses a ____ Account!', 'Revaluation; Realization', ['Realization; Revaluation', 'Appropriation; Suspense', 'Control; Trading'], 'In Realization, debit Realization with Asset BV, credit Realization with Sale Proceeds!'],
    [15, 'hard', 'Statement of Changes in Equity vs Cash Flows', 'Distinguish IAS 1 core statements: Share issues, bonus transfers, dividends paid, and total comprehensive income reconcile across the ____, whereas Operating, Investing, and Financing cash movements appear inside the ____!', 'Statement of Changes in Equity; Statement of Cash Flows (IAS 7)', ['Trial Balance; Day Book', 'Cash Book; Appropriation', 'Balance Sheet; Sales Ledger'], 'Explains why profitable firms can still go bankrupt with negative Operating Cash Flow!'],
    [16, 'medium', 'Public Expenditure Control: Pre-Payment Internal Audit', 'Before treasury releases public contractors’ cheques, Internal Audit verifies Vote Book budget balance, Tender Board Due Process certificate, and Physical Delivery Inspection—preventing:', 'Over-invoicing, unbudgeted spending, and "paid-for-nothing" ghost contracts', ['All statutory audits', 'Legislative appropriation', 'Cash collection entirely'], 'BPP (Bureau of Public Procurement) enforces open competitive bidding across MDAs!'],
  ];
  for (const fa of final49Acc) pushAcc(...fa);

  return qs;
}

export const ACCOUNTING_400_EXPANSION: SeedMockSpec[] = buildAccounting400Expansion();
