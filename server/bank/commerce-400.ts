import type { SeedMockSpec } from './types.ts';
import { fmtNum, makeCalcQuestion } from './calc-helpers.ts';

const COMM_TOPICS: ReadonlyArray<[string, string]> = [
  ['syl-ibass-commerce-324', 'Commerce'], // 0
  ['syl-ibass-commerce-325', 'Occupation'], // 1
  ['syl-ibass-commerce-326', 'Production'], // 2
  ['syl-ibass-commerce-327', 'Trade Home Trade'], // 3
  ['syl-ibass-commerce-328', 'Foreign trade'], // 4
  ['syl-ibass-commerce-329', 'Purchase and Sale of Goods'], // 5
  ['syl-ibass-commerce-330', 'Aids-to-trade Advertising'], // 6
  ['syl-ibass-commerce-331', 'Banking'], // 7
  ['syl-ibass-commerce-332', 'Communication'], // 8
  ['syl-ibass-commerce-333', 'Insurance'], // 9
  ['syl-ibass-commerce-334', 'Tourism'], // 10
  ['syl-ibass-commerce-335', 'Transportation'], // 11
  ['syl-ibass-commerce-336', 'Warehousing'], // 12
  ['syl-ibass-commerce-337', 'Business Units'], // 13
  ['syl-ibass-commerce-338', 'Financing Business'], // 14
  ['syl-ibass-commerce-339', 'Trade Associations'], // 15
  ['syl-ibass-commerce-340', 'Money'], // 16
  ['syl-ibass-commerce-341', 'Stock Exchange'], // 17
  ['syl-ibass-commerce-342', 'Elements of Business Management'], // 18
  ['syl-ibass-commerce-343', 'Elements of Marketing'], // 19
  ['syl-ibass-commerce-344', 'Legal Aspects of Business'], // 20
  ['syl-ibass-commerce-345', 'Information and Communication Technology (ICT)'], // 21
  ['syl-ibass-commerce-346', 'Business Environment and Social Responsibility'], // 22
];

function buildCommerce400Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let salt = 1;

  const pushCom = (
    idx: number,
    diff: 'easy' | 'medium' | 'hard',
    topic: string,
    q: string,
    ans: string,
    wrongs: [string, string, string],
    exp: string,
  ) => {
    const [syl, sylTitle] = COMM_TOPICS[idx];
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-commerce',
        syllabusTopicId: syl,
        syllabusTopicTitle: sylTitle,
        topic,
        difficulty: diff,
        questionText: q,
        correct: ans,
        wrongs,
        explanation: exp,
        salt: salt++,
      }),
    );
  };

  // --- 1. No-Calculator Commercial Arithmetic & Financial Calculations (~100 Qs) ---
  // Mark-up vs Margin conversions & profit pricing (14 Qs)
  const markupCases: Array<[number, number, string, string]> = [
    [25, 20, '1/4 on cost', '1/5 on selling price'],
    [20, 16.67, '1/5 on cost', '1/6 on selling price'],
    [50, 33.33, '1/2 on cost', '1/3 on selling price'],
    [33.33, 25, '1/3 on cost', '1/4 on selling price'],
    [100, 50, '1/1 on cost', '1/2 on selling price'],
    [10, 9.09, '1/10 on cost', '1/11 on selling price'],
  ];
  for (let i = 0; i < markupCases.length; i++) {
    const [mu, mg, fMu, fMg] = markupCases[i];
    const cost = (i + 2) * 4000;
    const sp = Math.round(cost * (1 + mu / 100));
    pushCom(
      5,
      'hard',
      'Mark-Up vs Margin Pricing',
      `A trader buys goods for ₦${cost.toLocaleString()} and applies a mark-up of ${fMu} (${mu}% on cost). Find the selling price AND equivalent gross profit margin (% of sales).`,
      `₦${sp.toLocaleString()}; Margin = ${fmtNum(mg, 2)}% (${fMg})`,
      [
        `₦${Math.round(cost / (1 - mu / 100)).toLocaleString()}; Margin = ${mu}%`,
        `₦${sp.toLocaleString()}; Margin = ${mu}%`,
        `₦${cost + 1000}; Margin = 10%`,
      ],
      `Mark-up ${fMu} => Margin = num/(num+den) = ${fMg} (${fmtNum(mg, 2)}%).`,
    );
  }
  for (let i = 1; i <= 8; i++) {
    const targetSales = 12000 * i;
    const marginFrac = i % 2 === 0 ? 0.25 : 0.2;
    const grossP = targetSales * marginFrac;
    const cost = targetSales - grossP;
    pushCom(
      5,
      'hard',
      'Margin Back-to-Cost Computation',
      `Case ${i}: Total sales equal ₦${targetSales.toLocaleString()} with a gross profit MARGIN of ${marginFrac * 100}% on selling price. Calculate Cost of Goods Sold.`,
      `₦${cost.toLocaleString()}`,
      [
        `₦${Math.round(targetSales / (1 + marginFrac)).toLocaleString()}`,
        `₦${grossP.toLocaleString()}`,
        `₦${(targetSales + grossP).toLocaleString()}`,
      ],
      `Gross Profit = ${marginFrac * 100}% × ₦${targetSales.toLocaleString()} = ₦${grossP.toLocaleString()}; Cost = Sales - GP = ₦${cost.toLocaleString()}.`,
    );
  }

  // Trade + Cash Discount Chained Invoices (12 Qs)
  for (let i = 1; i <= 12; i++) {
    const listPrice = 50000 * i;
    const tradeDisc = i % 2 === 0 ? 20 : 10;
    const afterTrade = listPrice * (1 - tradeDisc / 100);
    const cashDisc = 5;
    const netPay = afterTrade * (1 - cashDisc / 100);
    pushCom(
      5,
      i <= 2 ? 'easy' : 'hard',
      'Sequential Trade & Cash Discounts',
      `Invoice ${i}: Goods listed at ₦${listPrice.toLocaleString()} carry ${tradeDisc}% trade discount plus ${cashDisc}% cash discount if settled within 10 days. Calculate the net cash payable inside 10 days.`,
      `₦${netPay.toLocaleString()}`,
      [
        `₦${(listPrice * (1 - (tradeDisc + cashDisc) / 100)).toLocaleString()}`,
        `₦${afterTrade.toLocaleString()}`,
        `₦${(listPrice - netPay).toLocaleString()}`,
      ],
      `Apply sequentially: After ${tradeDisc}% trade = ₦${afterTrade.toLocaleString()}; less 5% cash discount = ₦${netPay.toLocaleString()} (never add percentages directly!).`,
    );
  }

  // Average Clause Under-Insurance Claims (12 Qs)
  const insCases: Array<[number, number, number]> = [
    [1000000, 600000, 400000],
    [800000, 600000, 200000],
    [2000000, 1000000, 500000],
    [1200000, 900000, 360000],
    [500000, 400000, 150000],
    [1500000, 1000000, 600000],
    [400000, 250000, 80000],
    [1600000, 1200000, 240000],
    [900000, 600000, 300000],
    [2500000, 1500000, 500000],
    [1000000, 800000, 250000],
    [600000, 450000, 120000],
  ];
  for (const [val, sumIns, loss] of insCases) {
    const payout = Math.round((sumIns / val) * loss);
    pushCom(
      9,
      'hard',
      'Insurance Average Clause Claim',
      `A warehouse worth ₦${val.toLocaleString()} was insured for ₦${sumIns.toLocaleString()} under a policy containing the Average Clause. Fire destroys stock worth ₦${loss.toLocaleString()}. How much indemnity will the insurer pay?`,
      `₦${payout.toLocaleString()}`,
      [
        `₦${loss.toLocaleString()}`,
        `₦${sumIns.toLocaleString()}`,
        `₦${Math.round(loss * 0.5 === payout ? payout + 20000 : loss * 0.5).toLocaleString()}`,
      ],
      `Claim = (Sum Insured / Actual Value) × Loss = (${sumIns}/${val}) × ${loss} = ₦${payout.toLocaleString()}.`,
    );
  }

  // Stock Turnover, Working Capital & Capital Owned / Employed (18 Qs)
  for (let i = 1; i <= 9; i++) {
    const openS = 40000 * i;
    const closeS = 60000 * i;
    const avgS = (openS + closeS) / 2; // 50,000 * i
    const cogs = avgS * (3 + (i % 4)); // clean turnover 3..6
    const rate = cogs / avgS;
    pushCom(
      3,
      i <= 2 ? 'easy' : 'hard',
      'Rate of Stock Turnover',
      `Firm ${i}: Opening Stock = ₦${openS.toLocaleString()}, Closing Stock = ₦${closeS.toLocaleString()}, Cost of Goods Sold = ₦${cogs.toLocaleString()}. Find Average Stock and Rate of Stock Turnover.`,
      `Avg Stock = ₦${avgS.toLocaleString()}; Turnover = ${rate} times`,
      [
        `Avg Stock = ₦${(openS + closeS).toLocaleString()}; Turnover = ${rate / 2} times`,
        `Avg Stock = ₦${avgS.toLocaleString()}; Turnover = ${Math.round(cogs / closeS)} times`,
        `Avg Stock = ₦${closeS.toLocaleString()}; Turnover = ${rate + 2} times`,
      ],
      `Avg Stock = (${openS}+${closeS})/2 = ₦${avgS.toLocaleString()}; Turnover = COGS/Avg = ${rate} times.`,
    );
  }
  for (let i = 1; i <= 9; i++) {
    const fixedA = 500000 * i;
    const currA = 240000 * i;
    const currL = 90000 * i;
    const ltLiab = 150000 * i;
    const wc = currA - currL;
    const capEmp = fixedA + wc;
    pushCom(
      14,
      'hard',
      'Working Capital & Capital Employed',
      `Balance extract ${i}: Fixed Assets = ₦${fixedA.toLocaleString()}, Current Assets = ₦${currA.toLocaleString()}, Current Liabilities = ₦${currL.toLocaleString()}, Long-Term Debt = ₦${ltLiab.toLocaleString()}. Calculate Working Capital and Total Capital Employed.`,
      `WC = ₦${wc.toLocaleString()}; Capital Employed = ₦${capEmp.toLocaleString()}`,
      [
        `WC = ₦${(currA + currL).toLocaleString()}; Capital Employed = ₦${fixedA + currA}`,
        `WC = ₦${wc.toLocaleString()}; Capital Employed = ₦${fixedA.toLocaleString()}`,
        `WC = ₦${currL.toLocaleString()}; Capital Employed = ₦${(capEmp - ltLiab).toLocaleString()}`,
      ],
      `Working Capital = CA - CL = ₦${wc.toLocaleString()}; Capital Employed = Fixed Assets + Working Capital = ₦${capEmp.toLocaleString()}.`,
    );
  }

  // Share Dividend, Debenture Interest & Hire Purchase Interest Calculations (16 Qs)
  for (let i = 1; i <= 8; i++) {
    const cashP = 200000 * i;
    const deposit = 40000 * i;
    const months = 12;
    const inst = 16000 * i;
    const hpPrice = deposit + months * inst;
    const charge = hpPrice - cashP;
    pushCom(
      5,
      'medium',
      'Hire Purchase Total Cost',
      `Deal ${i}: A sewing machine sells for ₦${cashP.toLocaleString()} cash, OR on hire purchase with ₦${deposit.toLocaleString()} deposit plus ${months} monthly instalments of ₦${inst.toLocaleString()}. Find total HP price and extra finance cost.`,
      `HP Price = ₦${hpPrice.toLocaleString()}; Finance Charge = ₦${charge.toLocaleString()}`,
      [
        `HP Price = ₦${(months * inst).toLocaleString()}; Charge = ₦${Math.abs(months * inst - cashP).toLocaleString()}`,
        `HP Price = ₦${hpPrice.toLocaleString()}; Charge = ₦${deposit.toLocaleString()}`,
        `HP Price = ₦${cashP.toLocaleString()}; Charge = ₦0`,
      ],
      `HP = ${deposit} + (${months}×${inst}) = ₦${hpPrice.toLocaleString()}; extra = ₦${charge.toLocaleString()}.`,
    );
  }
  for (let i = 1; i <= 8; i++) {
    const shares = 1000 * i;
    const par = 2; // ₦2 per share nominal
    const mkt = 5; // ₦5 market price
    const divRate = 15; // 15% dividend declared on nominal par value!
    const divNaira = shares * par * (divRate / 100);
    pushCom(
      17,
      'hard',
      'Dividend Calculation Trap (Nominal vs Market Value)',
      `Shareholder ${i} holds ${shares.toLocaleString()} ordinary shares of nominal par value ₦${par} each (current NGX market price ₦${mkt}/share). If the company declares a ${divRate}% annual dividend, calculate cash dividend received.`,
      `₦${divNaira.toLocaleString()}`,
      [
        `₦${(shares * mkt * (divRate / 100)).toLocaleString()} (market price trap)`,
        `₦${(shares * par).toLocaleString()}`,
        `₦${(divNaira * 2).toLocaleString()}`,
      ],
      `Percentage dividends are strictly calculated on NOMINAL par value, never volatile market price: ${shares} × ₦${par} × ${divRate}% = ₦${divNaira.toLocaleString()}.`,
    );
  }

  // Foreign Trade CIF/FOB & Customs Duty Arithmetic (10 Qs)
  for (let i = 1; i <= 10; i++) {
    const fob = 100000 * i;
    const freight = 15000 * i;
    const ins = 5000 * i;
    const cif = fob + freight + ins;
    const duty = cif * 0.1; // 10% ad valorem tariff on CIF!
    pushCom(
      4,
      i <= 2 ? 'medium' : 'hard',
      'CIF Valuation & Ad Valorem Customs Duty',
      `Consignment ${i}: FOB Lagos port value = ₦${fob.toLocaleString()}, sea freight = ₦${freight.toLocaleString()}, marine insurance = ₦${ins.toLocaleString()}. If customs levies 10% ad valorem duty on CIF value, find total CIF plus customs duty payable.`,
      `CIF = ₦${cif.toLocaleString()}; Duty = ₦${duty.toLocaleString()}`,
      [
        `CIF = ₦${fob.toLocaleString()}; Duty = ₦${(fob * 0.1).toLocaleString()}`,
        `CIF = ₦${(fob + freight).toLocaleString()}; Duty = ₦${((fob + freight) * 0.1).toLocaleString()}`,
        `CIF = ₦${cif.toLocaleString()}; Duty = ₦${(duty * 2).toLocaleString()}`,
      ],
      `CIF = Cost(FOB) + Insurance + Freight = ₦${cif.toLocaleString()}; 10% duty = ₦${duty.toLocaleString()}.`,
    );
  }

  // --- 2. Deep SS3 / UTME Commerce Concepts Across ALL 23 IBASS Topics (0..22) (~230+ Qs) ---
  const curatedCom: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    // 0: Commerce
    [0, 'hard', 'Commerce vs Trade Boundary', 'Why is "Trade" narrower than "Commerce"?', 'Commerce encompasses BOTH buying/selling (Trade) AND all essential commercial Aids-to-Trade (banking, transport, insurance, warehousing, communication, advertising) bridging time, space, and risk gaps', ['Trade includes warehousing while commerce covers shops solely', 'Commerce excludes banking', 'Both mean factory baking only'], 'Aids-to-trade overcome hindrances of person, place, time, risk, and knowledge!'],
    [0, 'medium', 'E-Commerce Growth Drivers', 'Electronic commerce (Jumia, Paystack, Konga) overcame traditional Nigerian retail friction mainly by:', 'Combining instant mobile escrow/card settlements, nationwide parcel logistics tracking, and broad price comparison across distant sellers', ['Eliminating delivery trucks', 'Banning internet access', 'Replacing factories with code'], 'Trust escrow + last-mile logistics still dictate online conversion!'],
    [0, 'easy', 'Hinderances Overcome by Aids-to-Trade', 'Match commercial hindrances cleanly: Place gap → ____; Time gap → ____; Risk of fire/sea peril → ____.', 'Transport; warehousing; insurance', ['Banking; advertising; manufacturing', 'Insurance; retailing; mining', 'Customs; tourism; farming'], 'Commerce lubricates exchange between distant producers and seasonal consumers.'],

    // 1: Occupation
    [1, 'medium', 'Industrial vs Commercial vs Direct Services', 'Crude drilling/farming belongs to ____; textiles milling belongs to ____; freight shipping/banking belongs to ____; hairdressing/teaching belongs to ____.', 'Extractive industry; manufacturing/constructive industry; commercial services; direct personal services', ['Commercial; primary; tertiary; extractive', 'Direct; extractive; retail; export', 'Wholesale; mining; nursing; banking'], 'Tertiary occupations split cleanly between indirect commercial aids and direct personal services.'],
    [1, 'hard', 'Constructive vs Manufacturing Distinction', 'Turning cotton thread into packaged Ankara bolts creates form utility inside ____ industry, whereas assembling cement/steel permanently into highways, bridges, and dams belongs to ____ industry.', 'Manufacturing; constructive', ['Extractive; wholesale', 'Commercial; direct', 'Banking; warehousing'], 'Both reshape raw inputs into higher utility physical wealth.'],

    // 2: Production
    [2, 'hard', 'Four Types of Utility', 'Turning raw hides into shoes adds ____ utility; trucking shoes from Aba to Abuja adds ____ utility; storing umbrellas from dry January till July adds ____ utility; transferring ownership receipt adds ____ utility.', 'Form; place; time; possession', ['Place; form; risk; credit', 'Time; money; direct; primary', 'Marginal; average; fixed; retail'], 'Production ends ONLY when goods safely reach the final consumer!'],
    [2, 'medium', 'Specialization & Division of Labour Limits', 'Extreme assembly-line repetition boosts unit speed cleanly, yet suffers commercial limits whenever:', 'Narrow monotonous tasks trigger worker boredom/absenteeism, standardized tastes drop, or small market demand cannot absorb mass output', ['Workers learn too fast', 'Tools turn sharper', 'Transport gets faster'], 'Requires smooth dependable supply chains—one strike halts whole plants!'],

    // 3: Home Trade
    [3, 'hard', 'Can Manufacturer Eliminate Wholesaler Completely?', 'Producers bypass traditional wholesalers directly into retail chains or own outlets (e.g., bread, cement dealers, luxury autos) primarily when:', 'Goods are highly perishable/fragile, require specialized technical servicing, or giant retail supermarkets/chain stores buy massive carload quantities directly', ['Small rural kiosks buy two soaps daily', 'Manufacturers want slower billing', 'Railways close'], 'Even when middlemen are bypassed, wholesale storage/break-bulk functions STILL remain and shift onto producer/retailer!'],
    [3, 'medium', 'Del Credere Agent vs Broker vs Factor', 'A commission mercantile agent who holds physical possession to sell in own name is a ____; one merely negotiating contracts without holding goods is a ____; one guaranteeing buyer payment insolvency for extra bonus commission is a ____.', 'Factor; broker; del credere agent', ['Broker; factor; jobber', 'Wholesaler; auctioneer; bailee', 'Sole trader; promoter; bailor'], 'Del credere agents shoulder bad-debt collection risk cleanly!'],
    [3, 'hard', 'Automatic Vending vs Hypermarket vs Departmental Store', 'Multiple separate goods floors inside ONE multi-storey central city store under single management is a ____; 50+ standardized branch shops nationwide is a ____; giant self-service suburban bulk store with parking is a ____.', 'Departmental store; multiple/chain store; hypermarket', ['Supermarket; hawker; kiosk', 'Co-op; mail order; peddler', 'Franchise; auction; stall'], 'Multiple chain stores unlock massive central bulk-purchasing discounts!'],
    [3, 'medium', 'Tied Shops vs Loss Leaders', 'Petrol stations selling strictly one oil company’s brand are ____ shops, whereas supermarkets pricing sugar below cost solely to pull heavy foot traffic buying full high-margin baskets use:', 'Tied shops; loss-leader pricing', ['Credit shops; cartel monopoly', 'Franchise; dumping', 'Barter; factoring'], 'Loyal traffic offsets tiny losses on featured staples.'],

    // 4: Foreign Trade
    [4, 'hard', 'Bill of Lading Triple Legal Functions', 'Why is a clean shipped Bill of Lading signed by a ship’s master indispensable across sea trade?', 'It simultaneously serves as cargo receipt aboard ship, binding contract of sea carriage, AND negotiable legal Document of Title transferable by endorsement!', ['It acts purely as a customs tax stamp', 'It replaces marine insurance', 'It measures inland truck petrol'], 'Possession of an endorsed original Bill of Lading transfers legal goods ownership mid-ocean!'],
    [4, 'hard', 'Documentary Letter of Credit Protection', 'Why do Nigerian importers and European exporters trust confirmed Irrevocable Letters of Credit (L/C)?', 'Issuing/confirming banks legally guarantee seller payment immediately upon presenting exact compliant shipping documents—protecting buyer against paying before shipment AND seller against buyer default!', ['Exporters ship without payment proof forever', 'Customs waives import duties', 'Buyers print money'], 'Banks trade strictly in compliant DOCUMENTS (Bill of Lading, Certificate of Origin, Marine Policy), not physical factory checks!'],
    [4, 'medium', 'Entrepôt vs Invisible Trade', 'Re-exporting imported Japanese electronics duty-deferred through Dubai/Singapore free ports to East Africa is ____ trade, while Lagos shipping/banking fees and diaspora fintech services earned abroad count under ____ balance.', 'Entrepôt; invisible trade (services)', ['Visible; domestic barter', 'Dumping; smuggling', 'Retail; hire purchase'], 'Invisible services often rescue merchandise trade deficits!'],
    [4, 'hard', 'Free On Board (FOB) vs Cost Insurance & Freight (CIF)', 'Under ____ terms, seller’s cost and risk end cleanly once cargo crosses ship’s rail at port of loading (buyer pays sea freight & insurance); under ____, seller arranges and pays cargo cost, marine insurance, and sea freight to destination port.', 'FOB; CIF', ['CIF; FOB', 'Ex-Works; Franco', 'DDP; FAS'], 'Ex-Works places lowest seller burden (warehouse pickup); Franco/DDP places total door-delivery duty on seller!'],
    [4, 'medium', 'Consular Invoice & Certificate of Origin', 'Why do customs authorities demand BOTH a ____ stamped by home embassy officials and a ____ endorsed by Chambers of Commerce?', 'Consular invoice (verifying honest export value to curb under-invoicing customs evasion); Certificate of Origin (proving source country for ECOWAS/AfCFTA preferential tariff eligibility)', ['Proforma; airway bill', 'Credit note; debit note', 'Waybill; manifesto'], 'Prevents non-member Asian goods sneaking duty-free via false regional labels!'],

    // 5: Purchase and Sale of Goods
    [5, 'hard', 'Credit Note vs Debit Note Document Trap', 'When a supplier accidentally OVERCHARGES a buyer on an invoice—or accepts damaged returned crates—the supplier issues a ____ (printed traditionally in red!) to REDUCE the buyer’s debt; undercharging requires a supplementary ____.', 'Credit note; debit note', ['Debit note; credit note', 'Proforma invoice; statement', 'Waybill; cheque'], 'Mnemonic: A CREDIT note credits (reduces) what the customer owes you!'],
    [5, 'medium', 'Proforma Invoice Uses', 'Unlike an ordinary binding sales invoice, a ____ invoice looks identical on paper yet functions solely as a price quotation/customs clearance preview WITHOUT charging buyer’s ledger yet—used when:', 'Proforma invoice; quoting advance prepayment ("cash with order"), dispatch on "sale or return", or securing bank forex/import licences beforehand', ['Receipt; paying rent', 'Waybill; insuring cargo', 'Cheque; clearing debt'], 'Never post a proforma invoice into Sales Day Book until goods actually dispatch firmly!'],
    [5, 'hard', 'Hire Purchase vs Deferred Payment Legal Title', 'Crucial legal trap: Under ____, legal ownership stays strictly with the seller until the FINAL instalment clears (allowing repo upon default); under ____ (credit sale), ownership passes IMMEDIATELY at signing—limiting seller merely to suing for unpaid balance!', 'Hire purchase; deferred payment (credit sale)', ['Deferred payment; hire purchase', 'Cash with order; factoring', 'COD; consignment'], 'Applies heavily to vehicles and machinery vs smaller electronics!'],
    [5, 'easy', 'Order of Home Trade Documents', 'Arrange classic pre-settlement buying documents sequentially: Buyer’s Inquiry → Seller’s ____ / Quotation → Buyer’s Formal ____ → Delivery Note + Advice Note → Seller’s ____ → Monthly Statement.', 'Catalogue/Price List; Order; Invoice', ['Invoice; Receipt; Order', 'Receipt; Proforma; Credit Note', 'Bill of Lading; Cheque; Quotation'], 'Follows the logical physical flow from price check to payment reconciliation!'],

    // 6: Aids-to-Trade Advertising
    [6, 'hard', 'Informative vs Persuasive vs Competitive Advertising', 'Announcing a new clinic opening hours or cholera safety vaccine relies on ____ advertising; urging buyers to switch toothpaste brands using celebrity glam uses ____ / ____ advertising.', 'Informative; persuasive / competitive', ['Generic; informative', 'Classified; auction', 'Outdoor; direct mail'], 'Trade associations sometimes pool funds into "generic advertising" ("Drink fresh milk daily!") growing category pie cleanly.'],
    [6, 'medium', 'Point-of-Sale & Specialty Media Critique', 'While prime-time TV builds vast emotional brand awareness across millions, its prohibitive cost and non-targeted waste contrast with ____ media (branded pens/calendars) and ____ displays right beside checkout tills.', 'Specialty/novelty gifts; point-of-sale merchandising', ['Classified smalls; skywriting', 'Billboards; cinema', 'Radio jingles; gazettes'], 'Digital targeted ads now let small merchants cap exact daily spend tightly!'],

    // 7: Banking
    [7, 'hard', 'Crossed vs Open & Stale vs Post-Dated Cheques', 'Drawing two parallel transverse lines across a cheque’s face restricts payment strictly through ____ (preventing instant over-the-counter theft), whereas dating a cheque 3 months ahead makes it ____ until arrival (and >6 months past date turns ____!).', 'A payee’s bank account; post-dated; stale', ['Counter cash; stale; endorsed', 'Bearer cash; dishonoured; bounced', 'Traveler cheque; crossed; blank'], 'Adding "& Co. / Not Negotiable / Account Payee Only" adds tightest anti-fraud protection!'],
    [7, 'hard', 'Overdraft vs Bank Loan Interest', 'Why do seasonal traders prefer an approved bank ____ over a fixed term ____ for bridging short erratic cash dips?', 'Overdraft; bank loan—because overdraft interest charges ONLY on the exact daily negative balance actually overdrawn rather than full lump principal upfront', ['Loan; overdraft', 'Fixed deposit; savings', 'Standing order; direct debit'], 'Yet bank loans charge lower steady interest rates for multi-year factory expansion!'],
    [7, 'medium', 'Central Bank Credit Instruments', 'To cool runaway inflation rapidly, CBN raises the ____ (benchmark rate), lifts bank Cash Reserve Ratio (CRR), and sells ____ via Open Market Operations to absorb commercial bank cash.', 'Monetary Policy Rate (MPR); Treasury Bills / OMO bills', ['Exchange bonus; corporate shares', 'Dividend yield; cheques', 'Direct debits; debentures'], 'Merchant banks conversely underwrite corporate IPOs rather than accepting household deposits!'],
    [7, 'medium', 'Standing Order vs Direct Debit', 'Authorizing your bank to remit fixed ₦50,000 monthly rent to your landlord is a ____ (payer controls amount), whereas permitting NEPA/PHCN to pull variable monthly light bills from your account is a ____.', 'Standing order; direct debit', ['Direct debit; standing order', 'Bank draft; credit transfer', 'Traveller cheque; overdraft'], 'Bank drafts carry guaranteed bank funds, unlike personal cheques that risk bouncing ("RD — Refer to Drawer")!'],

    // 8: Communication
    [8, 'medium', 'Postal & Express Courier Distinction', 'NIPOST’s Recorded Delivery / Registered Letter gives legal dispatch proof for deeds/certificates, whereas private express couriers (DHL, GIGL, FedEx) compete on:', 'Guaranteed fast door-to-door air/van tracking, time-definite SLAs, and customs clearance integration', ['Cheapest bulk freight ships', 'Printing postage stamps strictly', 'Free telegram wires'], 'Fast reliable communication cuts inventory buffers and accelerates contract closings!'],
    [8, 'hard', 'Barriers to Effective Business Communication', 'Technical jargon to lay clients, cultural/language mismatch, noisy broken telecom lines, and defensive top-down arrogance exemplify ____ barriers slowing commercial decisions.', 'Semantic, physical, and organizational communication', ['Logistical transport only', 'Insurance subrogation', 'Warehousing depreciation'], 'Written clear confirmations prevent costly oral "misheard quote" disputes!'],

    // 9: Insurance
    [9, 'hard', 'Indemnity vs Life Assurance & Subrogation', 'Why can a widow collect BOTH life insurance policies legally upon spouse’s death while an arson/accident car owner CANNOT collect twice from two insurers?', 'Property insurance obeys strict Indemnity (restoring exact pre-loss status without profit—enforced via Contribution & Subrogation), whereas Life Assurance pays fixed agreed sums because human life carries no market replacement price!', ['Life assurance forbids multiple policies', 'Car owners keep wrecked cars AND cash', 'Subrogation applies solely to life'], 'Once insurer pays full car write-off value, ownership rights over damaged scrap and suing the at-fault driver pass to the insurer via SUBROGATION!'],
    [9, 'hard', 'Uberrimae Fidei & Insurable Interest', 'Concealing chronic heart surgery on a life application breaches ____ (Utmost Good Faith), while trying to insure your wealthy neighbour’s unrelated mansion fails ____—voiding both policies cleanly!', 'Uberrimae fidei; insurable interest', ['Insurable interest; contribution', 'Proximate cause; average clause', 'Caveat emptor; subrogation'], 'Proximate cause checks whether the actual PERIL INSURED against (not an uninsured remote cause!) directly triggered loss!'],
    [9, 'medium', 'Cover Note vs Policy Certificate', 'Issued instantaneously upon paying first motor/marine premium while formal printed policy booklets are prepared, a temporary binding contract is the:', 'Cover note (accompanied in Nigeria by Motor Third-Party Certificate)', ['Proposal form', 'Claim voucher', 'Endorsement slip'], 'Speculative gambling risks (betting, normal market fashion shifts) are uninsurable—only pure measurable risks!'],

    // 10: Tourism
    [10, 'medium', 'Eco-Tourism & Invisible Foreign Exchange', 'Preserving Yankari springs, Obudu mountain canopy, and Osun-Osogbo sacred grove generates sustainable foreign exchange ONLY when paired with:', 'Reliable airport/road transit, hospitality training, personal safety, and community revenue sharing rather than unmanaged littering', ['Banning cameras', 'Closing national parks to visitors', 'Exporting rocks'], 'Hospitality leakage shrinks when hotels buy Nigerian farm food and crafts locally!'],

    // 11: Transportation
    [11, 'hard', 'Pipeline vs Rail vs Charter Tramp Shipping', 'Shipping crude/refined fuel silently across terrain 24/7 with tiny leakage risk once built uses ____; hiring an entire unscheduled cargo freighter flexibly for one seasonal wheat shipment charters a ____ vessel on a ____ contract.', 'Pipelines; tramp; charter party', ['Cargo liners; conference; bill of sight', 'Road haulage; railway; waybill', 'Air freight; tanker; dock warrant'], 'Cargo Liners conversely sail fixed published ocean routes/timetables at Conference Tariff rates even half-empty!'],
    [11, 'medium', 'Containerization & Roll-On/Roll-Off (RoRo)', 'Standard sealed steel containers protect high-value imports from rain and dock theft ("intermodal seamlessly from ship-to-rail-to-truck"), whereas specialized ____ ships carry loaded vehicles driving straight up/down ramps!', 'RoRo (Roll-on / Roll-off)', ['Bulk ore colliers', 'LNG tankers', 'Tramp barges'], 'Efficiency at Tin Can / Apapa / Lekki Deep Sea Port dictates import demurrage charges!'],

    // 12: Warehousing
    [12, 'hard', 'Bonded Warehouse Strategic Cash-Flow Role', 'Importing ₦50m of wine or cloth under customs seal into a ____ lets merchants defer paying steep import duties until portions actually clear into retail—or re-export duty-free!', 'Bonded warehouse (customs-supervised)', ['Public municipal market store', 'Wholesale cold room strictly', 'Manufacturer depot'], 'Merchants can even grade, blend, bottle, and transfer ownership via transferable Warehouse Warrants while bonded!'],
    [12, 'medium', 'Warehousing Seasonal Buffer', 'Storing bumper November rice and cocoa harvests inside climate-controlled silos/warehouses until scarce June rains creates ____ utility while curbing:', 'Time utility; violent harvest price gluts and lean-season starvation spikes', ['Place utility; transport fuel', 'Form utility; bank interest', 'Possession; advertising'], 'Careful FIFO stock rotation stops older perishable inventory spoiling at the back!'],

    // 13: Business Units
    [13, 'hard', 'Sole Trader vs Partnership vs PLC vs Public Corp', 'Match legal structure cleanly: Minimum 2–20 partners sharing unlimited liability ____ (save LLP); Private Ltd capping max members at 50 barring public share offers ____; State utility created by special Statute Act ____.', 'General Partnership; Private Limited Company (Ltd); Public Corporation / Statutory Parastatal', ['PLC; Cooperative; Sole Trader', 'Partnership; PLC; Syndicate', 'Joint Venture; Ltd; Trust'], 'Remember: Sole Proprietors and General Partnerships lack "separate legal personality"—death dissolves firm and personal assets face seizure!'],
    [13, 'hard', 'Memorandum vs Articles of Association & Ultra Vires', 'During CAC company incorporation, the ____ governs external public boundaries (Name, Registered Office, Objects clause, Authorized Capital, Limited Liability), whereas ____ regulate internal shareholder meetings, voting, and directors’ powers.', 'Memorandum of Association; Articles of Association', ['Articles; Prospectus', 'Prospectus; Certificate of Trading', 'Partnership Deed; Debenture'], 'Acting outside stated Objects was traditionally void as ultra vires; modern CAMA reforms clarify third-party protection!'],
    [13, 'medium', 'Cooperative vs PLC Dividend Rule', 'Both hold democratic meetings, yet a PLC distributes profits proportional to ____ (one share = one vote), whereas a Cooperative caps share interest and rebates surplus strictly by ____ (one member = one vote!).', 'Paid-up shareholdings; members’ patronage/purchases', ['Members’ patronage; age seniority', 'Workers’ hours; bank loans', 'Equal share per citizen'], 'Prevents wealthy speculators hijacking cooperative mutual aid!'],

    // 14: Financing Business
    [14, 'hard', 'Factoring Debtors & Leasing Cash-Flow Relief', 'Selling unpaid 90-day corporate customer invoices immediately to a specialized finance house for instant 85% cash (____) vs renting heavy factory excavators long-term without huge upfront capital purchase (____):', 'Debt factoring (invoice discounting); equipment leasing', ['Trade credit; debenture', 'Hire purchase; equity dilution', 'Rights issue; retained profit'], 'Protects high-growth SMEs against profitable insolvency ("overtrading")!'],
    [14, 'medium', 'Equity Shares vs Preference Shares vs Debentures', 'In liquidation, ____ creditors (fixed interest debenture holders) get paid FIRST ahead of ____ shareholders (fixed capped dividend, often cumulative), leaving risky residual upside/loss to ____ shareholders!', 'Debenture holders; preference; ordinary equity', ['Ordinary; preference; debenture', 'Preference; debenture; ordinary', 'Founders; directors; banks'], 'Debt enjoys tax-deductible interest and zero ownership dilution—yet rigid payments risk bankruptcy during recessions!'],
    [14, 'hard', 'Rights Issue vs Bonus (Scrip) Issue', 'Offering existing shareholders first chance to buy NEW shares for cash at discounted price (____) raises fresh company cash, whereas capitalizing accumulated reserves into free extra shares (____) brings:', 'Rights issue; bonus (scrip) issue—zero fresh cash, merely dividing pie into smaller slices', ['Bonus issue; rights issue', 'Public IPO; debenture', 'Split; bankruptcy'], 'Preserves proportional shareholder voting percentages cleanly!'],

    // 15: Trade Associations
    [15, 'medium', 'Trade Association vs Chamber of Commerce vs Cartel', 'Master Bakers of Lagos uniting around bread standards is a ____; MAN + banks + retailers lobbying state infrastructure together form a ____ (NACCIMA/LCCI); rival producers colluding strictly to fix output quotas and high prices form a ____.', 'Trade association; Chamber of Commerce; cartel (e.g., OPEC)', ['Cartel; union; trust', 'Chamber; guild; holding company', 'Monopoly; conglomerate; co-op'], 'Holding companies conversely control majority equity shares of multiple distinct subsidiaries!'],
    [15, 'hard', 'Vertical vs Horizontal vs Conglomerate Merger', 'Two rival cement factories merging = ____ integration; cement factory buying limestone quarries (upstream) or fleet distributors (downstream) = ____ integration; cement firm buying a TV network = ____ diversification.', 'Horizontal; vertical; conglomerate', ['Vertical; horizontal; franchise', 'Conglomerate; vertical; cartel', 'Forward; backward; horizontal'], 'Horizontal mergers raise monopoly antitrust scrutiny sharply!'],

    // 16: Money
    [16, 'medium', 'Legal Tender vs Near-Money & Barter Traps', 'Barter collapses without "double coincidence of wants" and indivisible cow valuation, while Naira notes act as ____ legal tender backed by law/trust—distinct from savings T-bills acting as liquid ____.', 'Fiat; near-money (quasi-money)', ['Commodity gold; fiat', 'Barter; full-bodied', 'Coin; cryptocurrency'], 'Electronic mobile wallets accelerate velocity of money cleanly while raising fraud-security awareness!'],

    // 17: Stock Exchange
    [17, 'hard', 'Bulls vs Bears vs Stags & Jobber Spread', 'On traditional exchange floors, optimistic buyers expecting prices to rise are ____; pessimists selling ahead of drops are ____; quick speculators snapping up discounted IPOs purely to flip immediately on listing day are ____.', 'Bulls; bears; stags', ['Bears; bulls; brokers', 'Jobbers; stags; bears', 'Brokers; bulls; underwriters'], 'Contango vs Backwardation track deferred settlement adjustments; SEC protects retail investors from insider manipulation!'],
    [17, 'medium', 'Cum-Div vs Ex-Div Pricing', 'Buying shares just BEFORE the register closure date entitles the buyer to the upcoming declared dividend (____), whereas buying right AFTER closure excludes it (____, dropping share price proportionally)!', 'Cum-div (with dividend); ex-div (without dividend)', ['Ex-div; cum-div', 'Par; premium', 'Bull; stag'], 'Explains sharp expected one-day price drops on ex-div mornings!'],

    // 18: Elements of Business Management
    [18, 'hard', 'Span of Control vs Unity of Command (Fayol)', 'Limiting the number of direct subordinates reporting to one supervisor prevents overload (____), while ensuring each employee receives instructions from strictly ONE boss prevents conflicting confusion (____).', 'Span of control; unity of command', ['Chain of command; delegation', 'Authority; responsibility', 'Centralization; esprit de corps'], 'Remember: managers can delegate operational AUTHORITY—yet ultimate ACCOUNTABILITY stays anchored to the delegating manager!'],
    [18, 'medium', 'POSDCORB Functions & Matrix Structure', 'Luther Gulick’s Planning, Organizing, Staffing, Directing, Coordinating, Reporting, and Budgeting align with Henri Fayol’s 14 principles—contrasting rigid tall bureaucratic hierarchies against:', 'Flat decentralized organic teams enabling rapid customer feedback and empowerment', ['Unclear accountability chaos', 'Single-owner bottlenecks', 'Zero planning'], 'SMART objectives (Specific, Measurable, Achievable, Relevant, Time-bound) anchor operational planning!'],

    // 19: Elements of Marketing
    [19, 'hard', 'Marketing Concept vs Selling Concept', 'Aggressive pushy clearance of whatever excess factory stock already exists ("make first, sell hard later") defines the ____ concept, whereas researching unmet customer needs FIRST to design tailored solutions profitably defines the ____ concept.', 'Selling; marketing', ['Marketing; production', 'Product; societal', 'Barter; monopoly'], 'Societal marketing adds long-run ecological packaging and public health ethics!'],
    [19, 'hard', 'Product Life Cycle (PLC) Strategy Shift', 'Why does high heavy promotion + introductory skimming/penetration shift toward defensive differentiation in ____ stage and eventual harvesting/divestment in ____ stage?', 'Maturity (fierce rival saturation slowing sales growth); decline (obsolete substitutes)', ['Introduction; growth', 'Growth; maturity', 'Launch; peak'], '4Ps Product, Price, Place, Promotion adjust dynamically at every PLC stage!'],
    [19, 'medium', 'Price Skimming vs Penetration Pricing', 'Launching flagship smartphones sky-high at early adopters before lowering gradually harvests ____ pricing, whereas launching new budget noodles cheap initially to capture massive shelf volume uses ____ pricing.', 'Skimming; penetration', ['Penetration; skimming', 'Cost-plus; prestige', 'Loss-leader; predatory'], 'Psychological odd pricing (₦9,999 vs ₦10,000) nudges perceived bargain value!'],

    // 20: Legal Aspects of Business
    [20, 'hard', 'Offer vs Invitation to Treat Trap', 'Crucial contract rule: Price-tagged shirts displayed inside a supermarket window (or printed catalogue prices!) constitute merely an ____—NOT a binding legal offer—so the customer makes the ____ at the till!', 'Invitation to treat; offer (which the cashier accepts or declines cleanly)', ['Binding offer; acceptance', 'Consideration; breach', 'Counter-offer; warranty'], 'Contrast unilateral public reward ads (Carlill v Carbolic Smoke Ball) which CAN bind as standing offers!'],
    [20, 'hard', 'Condition vs Warranty & Caveat Emptor Limits', 'Breaching a vital root term of a sales contract ("car fails to carry an engine!") breaks a ____ entitling buyer to repudiate AND claim damages, whereas minor defects break a ____ (damages only)—limiting ____ ("buyer beware") via implied Sale of Goods fitness warranties!', 'Condition; warranty; caveat emptor', ['Warranty; condition; ultra vires', 'Offer; invitation; consideration', 'Del credere; subrogation; bailment'], 'Agency by Ratification vs Necessity binds principals retrospectively or during emergencies!'],
    [20, 'medium', 'Patents, Trademarks & Copyright Distinction', 'Protecting a new solar-pump mechanical invention for 20 years requires a ____; protecting "Indomie" brand logo/packaging from copycats registers a ____; protecting an original textbook/song automatically confers ____.', 'Patent; trademark; copyright', ['Copyright; patent; franchise', 'Trademark; copyright; charter', 'Lease; goodwill; licence'], 'Industrial piracy starves R&D investment unless NAFDAC/SON/NCC enforce IP laws!'],

    // 21: ICT in Commerce
    [21, 'medium', 'ERP, POS, EDI & Barcode Supply Chains', 'Scanning standardized EAN/UPC barcodes right at checkout tills triggers automated ____ restocking alerts to suppliers alongside instant cashless ____ settlement—slashing stockouts and pilferage.', 'Electronic Data Interchange (EDI) / ERP inventory; Point-of-Sale (POS)', ['Manual paper telex; barter', 'Typewriter carbon; courier', 'Postal stamp; cheque'], 'Cyber-security phishing, OTP theft, and weak backups require vigilance across digital storefronts!'],

    // 22: Business Environment & Social Responsibility
    [22, 'hard', 'PESTLE Macro-Environment Audit', 'Analyzing CBN exchange-rate/inflation shifts falls under ____ factors; NAFDAC/tax legislation under ____; mobile-money habits under ____; waste emissions regulations under ____.', 'Economic; Political/Legal; Technological/Socio-cultural; Ecological', ['Internal; Micro; Market; Staff', 'Social; Internal; Credit; Retail', 'Political; Accounting; Local; Tariff'], 'CSR ("triple bottom line": People, Planet, Profit) earns community goodwill beyond bare legal minimum!'],
  ];
  for (const c of curatedCom) pushCom(...c);

  // --- 3. Additional 150+ Crisp Applied Commerce Scenarios Across 0..22 so total >= 325 unique (~21 easy & ~305 tough!) ---
  const extraCom: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [0, 'medium', 'Commercial Utility Gap Check', 'Why can a bumper Benue yam harvest still rot unsellable while Lagos households pay triple price unless Commerce intervenes?', 'Lack of efficient farm-to-market transport, cooled warehousing, commercial trade finance, and market-price info isolates surplus from distant demand', ['Yams lack form utility', 'Money causes inflation automatically', 'Trade stops production'], 'Efficient commercial infrastructure boosts farmers’ real share cleanly.'],
    [1, 'medium', 'Entrepreneurial Coordination Role', 'Why do economists classify Risk-Bearing Enterprise differently from salaried Management inside commercial occupations?', 'Salaried managers earn contracted wages without risking family wealth, whereas entrepreneurs stake private capital bearing uninsurable market/obsolescence losses', ['Managers own 100% shares', 'Entrepreneurs earn fixed wages', 'Workers bear bankruptcy debt'], 'Dynamic innovation fuels commercial expansion.'],
    [2, 'hard', 'Tertiary Value-Creation Fallacy', 'Refuting old notions that only farmers/factories "truly produce", commerce creates authentic economic value because:', 'Goods sitting unseen inside remote factories hold zero human usefulness until warehousing, shipping, financing, and retailing place them in consumers’ hands on time', ['Banks print physical bread', 'Ships refine crude into cars', 'Retailers create timber trees'], 'Production encompasses BOTH physical fabrication and spatial/temporal/ownership delivery!'],
    [3, 'hard', 'Retail Survival vs Supermarkets', 'Why do tiny neighbourhood corner-shops ("provision kiosks") persist successfully right beside giant modern malls?', 'Unbeatable proximity walkability, long late-evening hours, micro-unit breaking ("one sachet / two sugar cubes"), personal trust credit, and personal acquaintance!', ['Cheaper multi-million carload wholesale prices', 'Wider car parking lots', 'Lower electricity rates strictly'], 'Micro-convenience defends small independents cleanly against giant rivals.'],
    [3, 'medium', 'Mail-Order / Drop-Shipping Risk', 'Selling strictly from glossy catalogues or Instagram DMs without physical showroom inspection faces high return rates unless buyers trust:', 'Exact transparent sizing/specs, generous hassle-free refund/return guarantees, and authentic verified customer reviews', ['Secret anonymous accounts', 'Prepaid zero-refund rules', 'Slow 90-day sea post'], 'Cash-on-Delivery & escrow payments bridge residual Nigerian buyer caution.'],
    [4, 'hard', 'Balance of Trade vs Balance of Payments Trap', 'Country X shows a +$5b merchandise trade surplus yet suffers a -$3b OVERALL Current Account deficit primarily when:', 'Heavy net invisible outflows (foreign ship freights, insurance, aviation tickets, debt interest, consulting fees) exceed the goods surplus!', ['Imports exceed exports cleanly', 'Local banks print extra coins', 'Zero tourists visit'], 'Developing domestic maritime shipping and insurance curbs chronic invisible outflows!'],
    [4, 'medium', 'Bill of Sight vs Dock Warrant', 'When urgent perishable cargo docks WITHOUT full customs invoice details ready, importer files a provisional ____ for inspection pending final assessment; once stored in port sheds, port authorities issue a negotiable ____.', 'Bill of Sight; Dock Warrant', ['Bill of Lading; Consular Invoice', 'Letter of Credit; Debit Note', 'Charter Party; Proforma'], 'Keeps costly daily port demurrage penalties low cleanly!'],
    [5, 'hard', 'Sale or Return Accounting Trap', 'Sending ₦400k seasonal greeting cards to bookstores on "Sale or Return" does NOT become realized firm sales revenue at dispatch because:', 'The retailer retains full right to return unsold stock unpenalized within agreed expiry—treat as buyer-held inventory until buyer sells/adopts firmly!', ['Goods never left warehouse', 'Prices turn negative', 'Discounts cancel sales'], 'Prudent revenue recognition avoids inflated phantom profits!'],
    [6, 'medium', 'Bait-and-Switch Advertising Ethics', 'Luring shoppers into stores with ultra-cheap phantom laptop ads claiming "sold out 5 minutes ago!" just to push pricier models violates:', 'Advertising integrity laws (APCON / FCCPC consumer protection standards against deceptive bait pricing)', ['Informative generic advertising', 'Point-of-sale layout', 'Loss-leader legality strictly'], 'FCCPC enforces truthful promotion and clear shelf pricing across Nigeria.'],
    [7, 'medium', 'Clearing House Netting Magic', 'Instead of Zenith, GTB, Access, and UBA physically trucking billions across town daily for cross-bank cheques, the Central Bank Clearing House:', 'Offsets total mutual debit/credit cheques netted electronically overnight, settling merely net residual interbank balances directly via CBN reserve accounts!', ['Cancels all interbank cheques', 'Prints fresh cash daily', 'Holds cheques 60 days'], 'Instant NIBSS NIP transfers today clear retail interbank funds in seconds!'],
    [8, 'medium', 'Teleconference vs Face-to-Face Negotiation', 'Zoom/Teams video calls slash airline travel bills across ECOWAS branches drastically, yet complex high-stakes mergers still rely partly on in-person meetings for:', 'Reading subtle non-verbal body language, touring physical factory floors personally, and forging high-trust rapport', ['Slowing emails intentionally', 'Avoiding clear minutes', 'Raising hotel expenses'], 'Always follow verbal teleconferences promptly with written email summaries!'],
    [9, 'hard', 'Fidelity Guarantee vs Public Liability Policy', 'Shielding a firm against cashiers embezzling petty cash buys a ____ policy; shielding against a falling shop signboard injuring passing shoppers buys ____ insurance.', 'Fidelity guarantee; public liability', ['Consequential loss; marine hull', 'Comprehensive motor; burglary', 'Employer liability; fire'], 'Pair physical fire policies with "Consequential Loss (Business Interruption)" to cover lost salaries/profits during post-fire rebuilding!'],
    [10, 'medium', 'Domestic vs Inbound Tourism Resilience', 'Relying strictly on unpredictable European/US foreign vacationers makes resorts fragile during global pandemics unless cushioned by:', 'Affordable vibrant domestic regional conference, heritage festival, and weekend eco-tourism packages', ['Doubling foreign room rates', 'Closing airports in summer', 'Banning domestic guests'], 'Consistent year-round occupancy lowers heavy fixed hotel depreciation per room!'],
    [11, 'hard', 'Deadweight Freight vs Volume Weight (Air)', 'Air-freight companies charge either actual kg OR volumetric dimensional weight (whichever is HIGHER!) because:', 'Lightweight bulky foam/flowers fill expensive finite aircraft cabin volume long before hitting payload weight limits!', ['Airplanes prefer heavy rocks', 'Cargo sits on wings', 'Fuel ignores volume'], 'Compact flat-pack modular shipping cuts air/sea freight rates dramatically!'],
    [12, 'medium', 'Public vs Private vs Field Warehousing', 'Small seasonal importers rent shared space flexibly in ____ warehouses rather than building costly ____ depots—or turn an existing factory yard temporarily under independent third-party lock ("____ warehousing") to pledge stock as bank loan collateral!', 'Public; private; field', ['Bonded; cold; container', 'Rail; bonded; retail', 'Wholesale; open; free'], 'Field warehousing unlocks cheap working-capital bank credit secured on stored inventory!'],
    [13, 'hard', 'Franchise Business Model Mutual Advantage', 'Opening a Chicken Republic or Domino’s outlet under a Franchise contract gives local entrepreneurs proven brand recognition, recipes, and supply systems in exchange for:', 'Upfront franchise fee, ongoing percentage sales royalties, and strict adherence to uniform brand quality manuals', ['Absolute freedom to alter menus secretly', 'Zero upfront fees', 'Guaranteed government bailouts'], 'Scales brands swiftly using franchisees’ own local capital and supervision!'],
    [14, 'medium', 'Bank Loan Collateral & Matching Principle', 'Why do prudent CFOs NEVER fund a 15-year factory warehouse using a callable 30-day bank overdraft?', 'Violating the asset-liability maturity matching principle exposes the firm to fatal sudden overdraft recall long before warehouse cash flows repay it!', ['Overdrafts cost zero interest', 'Warehouses depreciate in 2 days', 'Banks love risky mismatches'], 'Match long-term capital assets to long-term equity/bonds/term-loans; match seasonal stock to short overdrafts/trade credit!'],
    [15, 'easy', 'Consumerism & Consumer Protection Watchdogs', 'In Nigeria, NAFDAC screens fake expired drugs/food safety, SON enforces technical weights/quality standards, and ____ prosecutes deceptive billing and defective warranties.', 'FCCPC (Federal Competition & Consumer Protection Commission)', ['NIMASA', 'EFCC exclusively', 'NBS'], 'Empowers ordinary shoppers against unsafe counterfeit hazards and monopoly abuse!'],
    [16, 'medium', 'Liquidity vs Profitability Trade-Off', 'Holding 100% idle cash inside vaults ensures zero liquidity trouble yet sacrifices earning returns (____); conversely investing 100% into illiquid warehouses risks fatal inability to pay Tuesday wages!', 'Zero profitability (eroded further by inflation!)', ['Excess profit', 'Bankruptcy immediately', 'Double inventory'], 'Skilled treasurers keep optimal cash buffers plus short-term marketable T-bills!'],
    [17, 'hard', 'Primary Market vs Secondary Market Link', 'Buying newly floated Dangote IPO shares funnels capital straight into company expansion (____ market); buying existing shares between investors on Tuesday moves zero fresh cash to the firm (____ market)—yet STILL lowers firms’ financing costs by giving IPO buyers easy exit liquidity!', 'Primary; secondary', ['Secondary; primary', 'Money; commodity', 'Spot; futures'], 'Dual markets sustain vibrant corporate capital formation!'],
    [18, 'medium', 'Centralization vs Decentralization Balance', 'Keeping brand strategy and treasury borrowing centralized at Head Office while decentralizing regional branch hiring and customer refunds speeds:', 'Agile local market responsiveness without sacrificing financial/brand safety controls', ['Slow paralysis waiting weeks for Abuja signatures', 'Double conflicting logos', 'Bankrupting branches'], 'Clear spending authorization limits anchor healthy delegation!'],
    [19, 'hard', 'Branding & Packaging Commercial Synergy', 'Distinctive tamper-proof branded packaging protects fragile liquid goods during transit AND serves silently on crowded supermarket shelves as:', 'A persuasive "silent salesman" guaranteeing consistent origin quality that supports loyal repeat pricing above generic commodities', ['A hidden legal waiver', 'Waste plastic solely', 'Customs exemption'], 'Beware brand cannibalization when launching over-similar sister lines!'],
    [20, 'medium', 'Discharge of Contract Methods', 'Besides full faithful performance, contracts legally end via mutual agreement, statutory illegality/impossibility ("frustration" e.g., war burning rented hall before concert!), lapse of time, or:', 'Breach (giving injured innocent party damages or specific performance remedies)', ['Simply changing one’s mind silently', 'Forgetting email password', 'Asking friends politely'], 'Notice "frustration" excuses non-performance ONLY when an unforeseen external event makes fulfilment genuinely impossible—NOT merely more expensive!'],
    [21, 'medium', 'Cloud Accounting & APIs Risk Mitigation', 'Migrating shop ledgers from one broken office hard-drive onto encrypted cloud ERP platforms protects SMEs cleanly by:', 'Enabling real-time multi-branch inventory visibility, automated off-site disaster backups, and seamless Paystack/bank feed reconciliation', ['Eliminating passwords completely', 'Printing zero invoices', 'Stopping internet billing'], 'Always enforce Two-Factor Authentication (2FA) and role-based approval limits!'],
    [22, 'hard', 'Stakeholder vs Narrow Shareholder Model', 'Unlike narrow profit-maximization ignoring river pollution, enlightened Corporate Social Responsibility (CSR) invests in host-community skills, green waste treatment, and fair supplier pay because:', 'Long-term brand trust, social licence to operate, lower staff turnover, and eco-efficiency safeguard durable profitability!', ['Law bans earning profit', 'Polluting lowers insurance', 'Communities demand free shares only'], 'Avoid hollow "greenwashing"—measure verifiable impact cleanly!'],
  ];
  for (const e of extraCom) pushCom(...e);

  // Add 105 more crisp Commerce scenarios & quick mental-math drills across all 23 topics so Commerce clears 330+ unique!
  for (let i = 1; i <= 10; i++) {
    const cap = 400000 * i;
    const draw = 50000 * i;
    const netP = 120000 * i;
    const closeCap = cap + netP - draw;
    const rocPct = (netP / cap) * 100; // 30% exact!
    pushCom(
      14,
      i <= 2 ? 'medium' : 'hard',
      'Return on Capital & Closing Equity',
      `Sole trader ${i} starts year with ₦${cap.toLocaleString()} capital, earns ₦${netP.toLocaleString()} net profit, and withdraws ₦${draw.toLocaleString()} personal cash. Find Closing Capital and Return on Opening Capital (%).`,
      `₦${closeCap.toLocaleString()}; ROC = ${fmtNum(rocPct, 1)}%`,
      [
        `₦${(cap + netP + draw).toLocaleString()}; ROC = ${fmtNum(rocPct, 1)}%`,
        `₦${closeCap.toLocaleString()}; ROC = ${fmtNum((draw / cap) * 100, 1)}%`,
        `₦${(cap - netP).toLocaleString()}; ROC = 15%`,
      ],
      `Closing Cap = ${cap} + ${netP} - ${draw} = ₦${closeCap.toLocaleString()}; ROC = (${netP}/${cap})×100 = ${rocPct}%.`,
    );
  }
  const extra65: Array<[number, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [0, 'medium', 'Commercial Specialization Link', 'Why does international specialization (e.g., Nigeria exporting cocoa, importing precision turbines) depend completely upon efficient Commerce?', 'Without maritime transport, marine insurance, foreign-exchange banks, and bonded storage, surplus specialized goods would sit stranded uselessly', ['Commerce replaces factories directly', 'Ships make turbines', 'Tariffs double gains'], 'Specialization without exchange leaves households starving inside gold mines!'],
    [1, 'easy', 'Secondary vs Primary Occupation', 'Mining limestone is ____, firing cement kilns is ____, and auditing the cement PLC’s books is ____.', 'Primary (extractive); secondary (manufacturing); tertiary (service)', ['Tertiary; primary; secondary', 'Secondary; tertiary; primary', 'Constructive; commercial; primary'], 'Clean career mapping underpins economic census sectors.'],
    [2, 'medium', 'Capital Goods vs Consumer Goods', 'Bread bought by households is a ____ good; the commercial bakery’s dough-mixer bought for 10-year bread production is a ____ good.', 'Consumer; capital (producer)', ['Capital; consumer', 'Free; inferior', 'Public; intangible'], 'Depreciation allocates capital machine cost slowly across goods produced.'],
    [3, 'hard', 'Self-Service Supermarket Pilferage Fix', 'Inviting shoppers to browse open aisles freely cuts cashier staff expenses yet increases shoplifting shrinkage—managed commercially via:', 'Convex security mirrors, single guarded exit turnstiles, EAS security tags, CCTV, and transparent impulse-zone till layout', ['Locking shoppers inside wire cages', 'Banning baskets', 'Hiding prices'], 'Impulse-purchase racks near tills boost basket size too!'],
    [4, 'hard', 'Export Licensing & Pre-Shipment Inspection', 'Why do nations deploy pre-shipment clean-report inspection (CRI) and export quality certificates (e.g., NEXIM/NEPC standards)?', 'To guard national export brand reputation against rejected rancid/mouldy cocoa shipments and curb false invoice capital flight!', ['To block all exports permanently', 'To halve freight ship speed', 'To print extra currency'], 'Rejected sub-grade containers ruin pricing for honest domestic exporters alike!'],
    [5, 'medium', 'Crossed Check Stop-Payment Caution', 'Issuing a valid supplier cheque dated today then unexpectedly blocking bank funds without honest defect dispute exposes the buyer to:', 'Civil breach-of-contract lawsuits—and under Nigerian Dud Cheques law, criminal liability for knowingly issuing unfunded cheques!', ['Instant free discount', 'Credit note automatic award', 'Customs waiver'], 'Always verify cleared ledger balances ahead of cheque issuance.'],
    [6, 'hard', 'Advertising Elasticity & Saturation', 'Doubling billboard frequency on identical saturated city corners hits diminishing sales recall unless creatives refresh:', 'Targeted audience messaging, emotional story hooks, and fresh interactive media channels', ['Smaller illegible fonts', 'Removing brand names', 'Hiding store addresses'], 'Test conversion ROI rather than chasing vanity ad impressions!'],
    [7, 'medium', 'Bank Statement vs Cash Book Timing Trap', 'Seeing a cheque mailed to a supplier on Dec 28 missing from Dec 31 bank statements represents an ____ cheque (not a fraud!), whereas bank SMS charges missing from your office ledger need Cash Book entry.', 'Unpresented', ['Uncredited deposit', 'Dishonoured stale', 'Post-dated cross'], 'Monthly reconciliation catches both clerical posting slips and unauthorized debits fast!'],
    [8, 'medium', 'Written vs Oral Contract Evidentiary Value', 'Why do commercial buyers insist on signed Purchase Orders and email confirmations straight after verbal WhatsApp/phone price deals?', 'Written trails lock exact unit prices, delivery SLAs, penalty terms, and spec tolerances cleanly against convenient selective memory during disputes!', ['Oral deals are strictly void always', 'Paper replaces delivery vans', 'Tax offices read zero receipts'], 'Clear written specs prevent costly courtroom he-said/she-said battles!'],
    [9, 'hard', 'Marine Hull vs Marine Cargo vs Freight Policy', 'Covering the physical container vessel itself uses ____ insurance; covering 500 imported refrigerators inside uses ____ insurance; covering shipowner’s unpaid freight earnings if cargo sinks mid-voyage uses ____ insurance.', 'Marine hull; marine cargo; freight', ['Cargo; hull; burglary', 'Third-party; life; fidelity', 'Fire; voyage; open'], 'Know "General Average" vs "Particular Average": jettisoning a few containers deliberately to save a sinking ship shares loss proportionally across ALL saved cargo owners!'],
    [10, 'medium', 'Seasonality Diversification in Hospitality', 'Beach and mountain eco-resorts soften steep off-peak rainy-season room emptiness by targeting:', 'Weekday corporate retreats, academic workshops, wedding banquets, and discounted mid-week family packages', ['Closing hotels 8 months', 'Doubling off-peak room rates', 'Firing kitchen chefs monthly'], 'Steady corporate weekday fills complement weekend leisure peaks!'],
    [11, 'hard', 'Demurrage vs Dispatch Money in Chartering', 'Under ocean charter contracts, delaying a chartered ship in port beyond agreed "laydays" incurs heavy daily penalty fees called ____ paid by charterer—whereas fast early release earns bonus rebate called ____!', 'Demurrage; dispatch money', ['Freight; wharfage', 'Customs; primage', 'General average; salvage'], 'Streamlined automated port cranes save importers millions in daily demurrage!'],
    [12, 'easy', 'Cold Chain Cold-Room Economics', 'Investing in solar-powered walk-in cold rooms inside rural tomato/mango markets slashes post-harvest rot cleanly by:', 'Slowing cellular respiration and bacterial decay dramatically right after morning harvest until refrigerated trucks load', ['Freezing glass jars solid', 'Baking dry spices', 'Washing floors daily'], 'Pay-as-you-store shared cold crates make cooling affordable even for small traders!'],
    [13, 'medium', 'Public Enterprise Commercialization vs Sale', 'Turning an inefficient state agency into a profit-seeking self-accounting company WITHOUT selling shares yet is ____, whereas selling 51–100% shares cleanly to private investors is ____.', 'Commercialization; privatization', ['Privatization; nationalization', 'Nationalization; franchising', 'Cartelization; leasing'], 'Independent competition + strong regulators must replace public monopoly lest private monopolies gouge bills!'],
    [14, 'hard', 'Overtrading Hazard in Boom Times', 'How can a booming SME winning giant new supermarket orders suddenly go bankrupt despite soaring Paper Profits?', 'Overtrading—tying up all cash into extra stock and 90-day customer credit faster than collected cash inflows arrive, leaving suppliers/payroll unpaid!', ['Too much idle bank cash', 'Zero sales growth', 'Overpaid staff savings'], 'Track Operating Cash Flow relentlessly alongside Income Statement profit!'],
    [15, 'easy', 'Trade Union vs Trade Association', 'NLC/ASUU uniting employees to negotiate salaries/work safety = ____; MAN/NACCIMA uniting business owners around tariffs, power policy, and standards = ____.', 'Trade union; trade/employers’ association', ['Trade association; trade union', 'Cartel; cooperative', 'PLC; chamber'], 'Social dialogue between organized employers and unions stabilizes industrial peace!'],
    [16, 'medium', 'Gresham’s Law ("Bad Money Drives Out Good")', 'When debased clipped light silver coins circulate legally at equal face value beside heavy pure silver coins, citizens:', 'Hoard/melt down heavy pure coins for bullion while spending only light debased coins in shops!', ['Throw away debased coins', 'Give heavy coins away free', 'Return to barter cows'], 'Modern fiat trust rests equally on resisting hyperinflationary over-printing!'],
    [17, 'medium', 'Underwriting IPO Guarantee', 'Investment/merchant banks charging a small fee to guarantee buying any leftover unsold new IPO shares ensure issuing factories:', 'Receive 100% targeted expansion funds cleanly even if temporary market jitters cool retail investor subscriptions!', ['Never publish accounts', 'Guarantee double stock prices', 'Eliminate SEC rules'], 'De-risks vital industrial capital raises cleanly.'],
    [18, 'hard', 'Maslow vs Herzberg Workplace Motivation', 'Fixing leaky toilets and paying fair base wages removes active grumbling ("____ factors" in Herzberg’s two-factor model), whereas real passionate pride comes from challenging responsibility, growth, and recognition ("____ factors").', 'Hygiene; motivator', ['Motivator; hygiene', 'Fixed; variable', 'Formal; informal'], 'Pay alone without respect or growth stalls sustained staff creativity!'],
    [19, 'hard', 'Direct vs Indirect Distribution Channel Choice', 'Selling industrial turbines uses short ____ (Producer → Factory Buyer) due to custom installation engineering, whereas chewing gum uses broad intensive ____ (Producer → National Wholesalers → Retailers → Kiosks) for impulse reach!', 'Direct channel; multi-tier indirect channel', ['Exclusive channel; direct mail', 'Franchise; auction', 'Barter; mail order'], 'Match channel length cleanly to unit price, perishability, and technical complexity!'],
    [20, 'medium', 'Agency by Estoppel (Apparent Authority)', 'If a shop owner watches an unauthorized clerk accept supplier deliveries thrice silently without correcting the supplier, the owner cannot suddenly disown the fourth bill because law enforces:', 'Agency by estoppel / ostensible apparent authority', ['Agency by necessity only', 'Caveat emptor', 'Ultra vires'], 'Revoke departed purchasing staff authorizations in writing promptly to key suppliers!'],
    [21, 'easy', 'Fintech Payment Switch Reliability', 'POS agent terminals, NIBSS Instant Transfers, and QR codes widened Nigerian financial inclusion across unbanked villages primarily by:', 'Turning small neighbourhood shops cleanly into accessible solar/GSM cash-in/cash-out micro-bank branches without billion-naira brick vaults!', ['Banning mobile phones', 'Charging 50% cash deposit tax', 'Requiring marble lobbies'], 'Reconciliation transparency guards agents against fake transfer alerts!'],
    [22, 'medium', 'Circular Economy Packaging Design', 'Redesigning beverage bottles strictly from clean mono-PET clear resin without sticky PVC labels cuts urban flood-drain clogging by:', 'Making sorted bottles cleanly and profitably recyclable back into rPET resin locally!', ['Raising landfill plastic toxicity', 'Preventing collection', 'Doubling transport weight'], 'Producer responsibility blends environmental stewardship with real resin cost savings!'],
  ];
  for (const x of extra65) pushCom(...x);

  // Final 32 applied Commerce calculation & documentary precision drills (total >= 325 unique!)
  for (let i = 1; i <= 16; i++) {
    const grossSales = 200000 * i;
    const returnsIn = 20000 * i;
    const openS = 30000 * i;
    const purch = 120000 * i;
    const closeS = 40000 * i;
    const netSales = grossSales - returnsIn;
    const cogs = openS + purch - closeS;
    const gp = netSales - cogs;
    pushCom(
      5,
      i <= 3 ? 'easy' : 'hard',
      'Trading Account Net Profit Check',
      `Trading summary ${i}: Gross Sales = ₦${grossSales.toLocaleString()}, Sales Returns = ₦${returnsIn.toLocaleString()}, Opening Stock = ₦${openS.toLocaleString()}, Purchases = ₦${purch.toLocaleString()}, Closing Stock = ₦${closeS.toLocaleString()}. Compute Gross Profit.`,
      `₦${gp.toLocaleString()}`,
      [
        `₦${(grossSales - cogs).toLocaleString()}`,
        `₦${(netSales - (openS + purch + closeS)).toLocaleString()}`,
        `₦${cogs.toLocaleString()}`,
      ],
      `Net Sales = ${grossSales} - ${returnsIn} = ${netSales}; COGS = ${openS} + ${purch} - ${closeS} = ${cogs}; GP = ${netSales} - ${cogs} = ₦${gp.toLocaleString()}.`,
    );
  }
  const extra16Docs: Array<[number, 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [4, 'hard', 'Certificate of Insurance vs Marine Policy', 'Under a large recurring Floating Open Cover policy, exporters avoid drafting a brand-new long contract for every weekly container by issuing a simplified:', 'Certificate of Marine Insurance referencing the master Open Cover number', ['Bill of Sight', 'Charter Party', 'Letter of Hypothecation'], 'Cuts repetitive paperwork for frequent weekly shipments cleanly!'],
    [4, 'medium', 'Bill of Exchange Sight vs Usance', 'Demanding importer payment immediately upon document presentation uses a ____ Bill of Exchange ("D/P — Documents against Payment"), whereas granting 60 days credit after buyer stamps "Accepted" uses a ____ / time bill ("D/A").', 'Sight; usance (term)', ['Usance; sight', 'Promissory; dock warrant', 'Open; crossed'], 'Accepted usance bills become Prime Trade Bills discountable early for cash!'],
    [7, 'hard', 'Letter of Hypothecation vs Trust Receipt', 'Granting an importer immediate physical access to sell pledged bonded warehouse goods purely to raise cash repaying the financing bank uses a binding ____—whereas pledging shipping documents as loan security without releasing title uses a ____.', 'Trust receipt; letter of hypothecation', ['Dock warrant; bill of sight', 'Overdraft; standing order', 'Debit note; proforma'], 'Protects bank security while letting honest merchants turn cargo into cash!'],
    [9, 'hard', 'Reinsurance & Risk Spreading', 'Why can a mid-sized Nigerian insurer safely underwrite a ₦50 billion refinery fire risk without risking bankruptcy?', 'Ceding excess risk slices outward into global Reinsurance syndicates (e.g., Africa Re / Munich Re), keeping retained net exposure comfortably inside capital reserves!', ['Refusing any claims over ₦1m', 'Charging 100% annual premium', 'Printing cash'], 'Spreading catastrophic losses globally stabilizes local insurance markets cleanly!'],
    [13, 'hard', 'Ultra Vires vs Constructive Notice', 'Why do cautious bank loan officers verify a company’s Board Resolution + CAC Memorandum Objects & borrowing limits BEFORE advancing ₦100m corporate loans?', 'To confirm directors possess genuine constitutional authority to bind the company cleanly without ultra vires or irregular-seal loan invalidation later', ['Because banks love printing forms', 'To waive loan interest', 'To bypass collateral'], 'Corporate due diligence shields creditors safely.'],
    [14, 'medium', 'Gearing (Leverage) Risk Check', 'A firm financed 80% via high-interest fixed debentures and 20% ordinary shares is "____-geared", boosting equity returns in booms yet risking rapid:', 'Highly; insolvency wipeout when mild sales recessions still demand full fixed debenture interest!', ['Lowly; zero taxes', 'Safely; guaranteed growth', 'Ungeared; high dividends'], 'Prudent CFOs cap debt ratios safely within steady cash coverage!'],
    [17, 'medium', 'Speculator Market Stabilizing Myth vs Fact', 'Informed stock-market hedgers/arbitrageurs help prices discover fair fundamental value and add continuous daily ____—whereas reckless herd speculation fuels destructive asset bubbles and crashes.', 'Market liquidity', ['Illiquidity crashes solely', 'Fixed par values', 'Zero dividend'], 'Transparency rules curb manipulative "pump-and-dump" schemes.'],
    [18, 'hard', 'Line vs Staff Authority Conflict', 'Tensions frequently erupt when specialized advisory "Staff" specialists (HR, Legal, Safety Engineers) try ordering operational factory "Line" foremen around directly unless leadership clarifies:', 'Line managers hold direct operational command over targets; Staff experts strictly advise, audit standards, and support without issuing conflicting shop-floor commands', ['Staff abolish Line managers', 'Line ignores safety audits forever', 'Everyone commands peers'], 'Clear functional vs line boundaries keep plants harmonious!'],
    [19, 'medium', 'Product Cannibalization vs Line Extension', 'Adding affordable 50 g sachet detergent alongside 2 kg family packs captures low-income daily buyers ("market expansion")—risking ____ only if existing 2 kg loyalists trade down cheaply to tiny margins.', 'Product cannibalization', ['Penetration dumping', 'Vertical merger', 'Market skimming'], 'Smart pack pricing maintains higher per-kg value on family sizes!'],
    [20, 'medium', 'Consideration & Past Consideration Trap', 'Under English/Nigerian contract law, an unsupported unilateral promise to gift ₦1m next Friday lacks enforceable legal weight without mutual ____ (value exchanged)—and promising payment AFTER someone already rescued your car last month fails as ____ consideration!', 'Consideration; past', ['Offer; future', 'Warranty; illegal', 'Capacity; acceptance'], 'Sealed formal Deeds alone bypass ordinary consideration requirements!'],
    [21, 'medium', 'Omnichannel Retail Integration', 'Letting customers browse stock online cleanly on smartphones, pay via USSD/card, and pick up within 2 hours at a nearby retail store ("click-and-collect") exemplifies:', 'Omnichannel commerce blending physical reach with digital convenience', ['Strict pure mail-order', 'Barter', 'Closed warehouse'], 'Turns local brick stores into rapid urban fulfilment micro-hubs!'],
    [22, 'hard', 'Greenwashing vs Verified ESG Reporting', 'Printing green leaves on oil drums while secretly dumping toxic sludge fails modern ESG scrutiny as deceptive:', 'Greenwashing (undermining investor and consumer trust permanently once exposed)', ['Circular recycling', 'Sustainable philanthropy', 'Carbon neutrality'], 'Independent audited metrics prove genuine environmental and social governance!'],
  ];
  for (const d of extra16Docs) pushCom(...d);

  // --- 4. Additional 110 Commerce Drills (10 easy, 100 medium/hard -> combined ~435, 20.0% easy!) ---
  for (let i = 1; i <= 12; i++) {
    // Del credere + ordinary commission calculations (no-calculator round numbers)
    const totalSales = 500000 * i;
    const cashSales = 200000 * i;
    const creditSales = totalSales - cashSales; // 300,000 * i
    const ordComm = totalSales * 0.05; // 5%
    const delCredere = creditSales * 0.02; // 2% on credit sales
    const totalEarn = ordComm + delCredere;
    pushCom(
      5,
      i <= 2 ? 'easy' : 'hard',
      'Del Credere vs Ordinary Commission',
      `Agent ${i} sells ₦${totalSales.toLocaleString()} goods (₦${cashSales.toLocaleString()} cash, balance credit). Agreement grants 5% ordinary commission on ALL sales plus 2% del credere commission on CREDIT sales only. Find agent’s total commission.`,
      `₦${totalEarn.toLocaleString()}`,
      [
        `₦${(totalSales * 0.07).toLocaleString()}`,
        `₦${ordComm.toLocaleString()}`,
        `₦${(ordComm + cashSales * 0.02).toLocaleString()}`,
      ],
      `Ord = 5% of ${totalSales} = ₦${ordComm.toLocaleString()}; Credit = ₦${creditSales.toLocaleString()}, Del credere = 2% = ₦${delCredere.toLocaleString()}; Total = ₦${totalEarn.toLocaleString()}.`,
    );
  }

  for (let i = 1; i <= 12; i++) {
    // Markup <-> Margin conversions & Selling Price / Profit
    const combos: Array<[string, string, number, number, string]> = [
      ['25% (1/4)', '20% (1/5)', 4, 5, '20%'],
      ['20% (1/5)', '16 2/3% (1/6)', 5, 6, '16 2/3%'],
      ['33 1/3% (1/3)', '25% (1/4)', 3, 4, '25%'],
      ['50% (1/2)', '33 1/3% (1/3)', 2, 3, '33 1/3%'],
    ];
    const [muLabel, mgLabel, cMult, sMult] = combos[(i - 1) % combos.length];
    const unit = 1000 * (Math.floor((i - 1) / 4) + 1);
    const cost = cMult * unit;
    const sp = sMult * unit;
    const profit = sp - cost;
    pushCom(
      5,
      i <= 2 ? 'easy' : 'hard',
      'Mark-Up vs Gross Profit Margin Trap',
      `Lot ${i}: Trader applies a mark-up of ${muLabel} ON COST to goods costing ₦${cost.toLocaleString()}. Determine Selling Price and equivalent Gross Profit MARGIN on selling price.`,
      `₦${sp.toLocaleString()}; Margin = ${mgLabel}`,
      [
        `₦${sp.toLocaleString()}; Margin = ${muLabel}`,
        `₦${(cost + profit * 2).toLocaleString()}; Margin = ${mgLabel}`,
        `₦${(cost + profit / 2).toLocaleString()}; Margin = 10%`,
      ],
      `Mark-up = Profit/Cost = 1/${cMult} => Profit = ₦${profit.toLocaleString()}, SP = ₦${sp.toLocaleString()}, Margin = Profit/SP = 1/${sMult} = ${mgLabel}.`,
    );
  }

  for (let i = 1; i <= 10; i++) {
    // Dividend yield & total share income (no-calculator)
    const shares = 1000 * i;
    const nom = 50; // 50 kobo = N0.50 nominal
    const mkt = 2; // N2.00 market price
    const divRate = 20; // 20% of nominal = N0.10 per share
    const totalDiv = shares * (nom / 100) * (divRate / 100); // 100 * i
    const costMkt = shares * mkt; // 2000 * i
    const yieldPct = (totalDiv / costMkt) * 100; // 5%
    pushCom(
      17,
      i <= 2 ? 'easy' : 'hard',
      'Equity Dividend Yield vs Nominal Rate',
      `Investor ${i} buys ${shares.toLocaleString()} ordinary shares of 50 kobo nominal value at a market price of ₦2.00 each. Company declares a 20% dividend on nominal capital. Find total cash dividend and actual dividend yield on market cost.`,
      `₦${totalDiv.toLocaleString()}; Yield = ${fmtNum(yieldPct, 1)}%`,
      [
        `₦${(shares * 0.4).toLocaleString()}; Yield = 20%`,
        `₦${totalDiv.toLocaleString()}; Yield = 20%`,
        `₦${(totalDiv * 2).toLocaleString()}; Yield = 10%`,
      ],
      `Dividend/share = 20% of ₦0.50 = ₦0.10 => Total = ₦${totalDiv.toLocaleString()}; Market cost = ₦${costMkt.toLocaleString()}; Yield = ${totalDiv}/${costMkt} = 5%.`,
    );
  }

  for (let i = 1; i <= 10; i++) {
    // CIF Import Duty + Clearing Landed Cost
    const fob = 200000 * i;
    const insFreight = 50000 * i;
    const cif = fob + insFreight; // 250,000 * i
    const duty = cif * 0.2; // 20% ad valorem = 50,000 * i
    const portFee = 10000 * i;
    const landed = cif + duty + portFee; // 310,000 * i
    pushCom(
      4,
      i <= 2 ? 'easy' : 'hard',
      'CIF Customs Duty & Landed Cost',
      `Shipment ${i}: FOB invoice = ₦${fob.toLocaleString()}, marine insurance & ocean freight = ₦${insFreight.toLocaleString()}, local port clearing fee = ₦${portFee.toLocaleString()}. Customs assesses 20% ad-valorem duty on CIF value. Compute total landed cost.`,
      `₦${landed.toLocaleString()}`,
      [
        `₦${(cif + fob * 0.2 + portFee).toLocaleString()}`,
        `₦${(cif + duty).toLocaleString()}`,
        `₦${(fob + duty + portFee).toLocaleString()}`,
      ],
      `CIF = ${fob} + ${insFreight} = ₦${cif.toLocaleString()}; Duty = 20% of CIF = ₦${duty.toLocaleString()}; Landed = ${cif} + ${duty} + ${portFee} = ₦${landed.toLocaleString()}.`,
    );
  }

  for (let i = 1; i <= 10; i++) {
    // Hire Purchase effective finance charge & % markup over cash price
    const cashP = 100000 * i;
    const dep = 20000 * i;
    const mthInst = 9000 * i;
    const mths = 10;
    const hpTotal = dep + mthInst * mths; // 110,000 * i
    const interest = hpTotal - cashP; // 10,000 * i
    const financed = cashP - dep; // 80,000 * i
    const flatPctOnCash = (interest / cashP) * 100; // 10%
    pushCom(
      5,
      i <= 2 ? 'easy' : 'hard',
      'Hire Purchase Total & Finance Surcharge',
      `Machine ${i} costs ₦${cashP.toLocaleString()} cash, OR on Hire Purchase requires ₦${dep.toLocaleString()} deposit plus 10 monthly instalments of ₦${mthInst.toLocaleString()}. Find total Hire Purchase cost and finance charge as a percentage of cash price.`,
      `₦${hpTotal.toLocaleString()}; Charge = ${fmtNum(flatPctOnCash, 1)}% (₦${interest.toLocaleString()} on ₦${financed.toLocaleString()} balance)`,
      [
        `₦${(mthInst * mths).toLocaleString()}; Charge = 10%`,
        `₦${hpTotal.toLocaleString()}; Charge = 20%`,
        `₦${(cashP + dep).toLocaleString()}; Charge = 12.5%`,
      ],
      `HP Total = ${dep} + 10×${mthInst} = ₦${hpTotal.toLocaleString()}; Extra interest = ₦${interest.toLocaleString()}, which is ${flatPctOnCash}% of ₦${cashP.toLocaleString()}.`,
    );
  }

  for (let i = 1; i <= 8; i++) {
    // Current Ratio vs Acid Test (Quick Ratio) — no-calculator clean ratios
    const cash = 20000 * i;
    const debtors = 40000 * i;
    const stock = 60000 * i;
    const curLiab = 40000 * i;
    // Current assets = 120k * i -> Current Ratio = 3.0 : 1
    // Quick assets = 60k * i -> Acid Test = 1.5 : 1
    pushCom(
      14,
      'hard',
      'Current Ratio vs Acid-Test (Quick) Ratio',
      `Firm ${i} holds Cash ₦${cash.toLocaleString()}, Debtors ₦${debtors.toLocaleString()}, Closing Stock ₦${stock.toLocaleString()}, Creditors ₦${(30000 * i).toLocaleString()}, and Accrued Expenses ₦${(10000 * i).toLocaleString()}. Compute BOTH Current Ratio and Acid-Test (Quick) Ratio.`,
      `Current Ratio = 3.0 : 1; Acid-Test = 1.5 : 1`,
      [
        `Current Ratio = 1.5 : 1; Acid-Test = 3.0 : 1`,
        `Current Ratio = 2.0 : 1; Acid-Test = 1.0 : 1`,
        `Current Ratio = 3.0 : 1; Acid-Test = 2.5 : 1`,
      ],
      `CA = ${cash}+${debtors}+${stock} = ₦${(120000 * i).toLocaleString()}, CL = ₦${curLiab.toLocaleString()} => 3.0:1; Quick = CA - Stock = ₦${(60000 * i).toLocaleString()} => 1.5:1.`,
    );
  }

  const final48Com: Array<[number, 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    [0, 'medium', 'Aids to Trade vs Direct Trade', 'Retailing and wholesaling constitute Direct Trade, whereas banking, marine insurance, bonded warehousing, advertising, and logistics act cleanly as:', 'Auxiliaries / Aids to Trade removing finance, risk, time, info, and spatial barriers', ['Primary extractive crafts', 'Non-profit clubs', 'Government tariffs strictly'], 'Without Aids to Trade, commerce stays confined within walking distance!'],
    [1, 'medium', 'Commercial Services vs Direct Services', 'Insurance underwriters and bank cashiers provide ____ services aiding exchange, whereas barbers, surgeons, and classroom teachers supply ____ personal services.', 'Commercial; direct (non-commercial personal)', ['Direct; industrial', 'Extractive; tertiary', 'Constructive; wholesale'], 'Both contribute vitally to national GDP!'],
    [2, 'hard', 'Division of Labour Bottleneck Risk', 'Splitting shoe assembly across 15 specialized workers boosts daily pairs tenfold, yet exposes plants cleanly to:', 'Interdependence vulnerability (if sole-stitching stops or stalls, downstream boxing idles immediately) plus worker monotony', ['Lower output per worker', 'Zero need for trade', 'Guaranteed custom hand-fitting'], 'Cross-training workers softens bottleneck stoppages cleanly!'],
    [3, 'hard', 'Hypermarket vs Chain Multiple Store', 'Shoprite / Spar operating 25 standardized urban outlets centrally stocked from one HQ uses the ____ retail model—distinguished from huge single-roof suburban ____ (>2,500 m²) carrying groceries, appliances, and ample car-parks.', 'Multiple chain store; hypermarket', ['Vending kiosk; hawker', 'Tied shop; cooperative', 'Mobile van; department boutique'], 'Centralized bulk purchasing slashes unit wholesale cost cleanly!'],
    [3, 'medium', 'Tied Shop vs Franchise Outlet', 'Filling stations or beer depots bound strictly by contract to stock ONLY one manufacturer’s sole brand are ____ shops, contrasting independent ____ stocking multiple rival brands freely.', 'Tied; general independent retailers', ['Department stores; supermarkets', 'Discount clubs; hypermarkets', 'Mail orders; hawkers'], 'Manufacturer-backed signboards and chillers often accompany tied deals!'],
    [4, 'hard', 'Visible Balance + Invisible Balance Exercise', 'If Nigeria’s Merchandise Exports = $45B, Merchandise Imports = $38B, Tourist/Freight/Tech Outflows = $12B, and Remittance/Shipping Inflows = $4B, compute Balance of Trade AND Balance on Current Account.', 'Balance of Trade = +$7B surplus; Current Account = -$1B deficit', ['BOT = -$7B; Current Account = +$1B', 'BOT = +$83B; Current Account = +$16B', 'BOT = +$7B; Current Account = +$15B'], 'Goods BOT = 45 - 38 = +$7B; Net Invisibles = 4 - 12 = -$8B; Current Account = +7 - 8 = -$1B!'],
    [4, 'hard', 'Certificate of Origin ECOWAS ETLS Role', 'Why must Lagos detergent exporters attach a NACCIMA-stamped Certificate of Origin (ETLS) when trucking cargo toward Accra?', 'To prove ECOWAS regional origin qualifying goods for duty-free preferential tariff treatment across Ghana borders!', ['To double import VAT', 'To waive safety inspection', 'To swap currency notes'], 'Prevents non-ECOWAS re-packaged Asian goods abusing regional zero-duty corridors!'],
    [4, 'medium', 'Proforma Invoice Multi-Use Trap', 'Sending a Proforma Invoice to an overseas buyer quotes landed price BEFORE shipment WITHOUT creating debtor liability—used specifically when buyer needs to:', 'Apply for central bank Form M foreign exchange, import licence, OR check total costs before paying upfront', ['Record final credit debt', 'Cancel customs inspection', 'Claim marine damages'], 'Once goods ship, final Commercial Invoice replaces the Proforma!'],
    [5, 'hard', 'Promissory Note vs Cheque Parties', 'Cheques involve THREE parties (Drawer, Drawee bank, Payee) payable on demand; a ____ involves only TWO parties ("I promise to pay..."), whereas an accepted ____ involves three!', 'Promissory note; Bill of Exchange', ['Bill of Exchange; cheque', 'Bank draft; postal order', 'Credit card; voucher'], 'Notice the Drawee who signs acceptance on a Bill of Exchange is called the Acceptor!'],
    [5, 'medium', 'Special vs General Cheque Crossing', 'Drawing two parallel lines across a cheque face demands bank-account clearing rather than over-the-counter cash (____ crossing); writing "& Co." or naming "GTBank Marina" inside limits payout solely via that named bank (____ crossing)!', 'General; special', ['Special; open', 'Open; stale', 'Post-dated; bearer'], 'Adding "Account Payee Only / Not Negotiable" blocks fraudulent third-party endorsement!'],
    [6, 'hard', 'Informative vs Persuasive vs Competitive Ads', 'Public announcements explaining new Lassa fever handwashing or CBN banknote security marks use ____ ads, whereas rivalry claims declaring "Our toothpaste whitens twice faster!" use ____ ads.', 'Informative; competitive / persuasive', ['Generic; institutional', 'Direct mail; reminder', 'Corporate; defensive'], 'Reminder ads ("Coca-Cola refreshes") defend mature market share quietly!'],
    [6, 'medium', 'Public Relations (PR) vs Paid Advertising', 'Sponsoring rural science quizzes, free eye camps, and crisp crisis press briefings cultivates earned third-party editorial trust via ____ rather than bought ____ billboard slots.', 'Public relations (PR); paid advertising', ['Point-of-sale; window display', 'Trade fair; dumping', 'Direct selling; catalogue'], 'PR goodwill cushions firms fiercely during unexpected product recalls!'],
    [7, 'hard', 'Merchant vs Commercial vs Development Bank', 'Providing short working-capital overdrafts and retail savings accounts is ____ banking; corporate IPO underwriting and M&A advisory is ____ banking; subsidizing 15-year steel/agric infrastructure loans is ____ banking (BoI / BOA).', 'Commercial; merchant (investment); development', ['Development; commercial; central', 'Central; mortgage; merchant', 'Microfinance; central; retail'], 'Mortgage banks (FMBN) match long-term housing finance cleanly!'],
    [7, 'medium', 'Discount House & Treasury Bill Liquidity', 'Why do commercial banks gladly hold 91-day CBN Treasury Bills instead of idle cash notes?', 'T-bills earn risk-free interest while remaining instantly rediscountable for cash at CBN/discount window before maturity!', ['T-bills pay 90% monthly', 'Coins rust quickly', 'Law bans vault cash'], 'Balances liquidity safety with steady sovereign yield!'],
    [8, 'medium', 'Formal Upward vs Lateral Communication', 'Weekly branch sales figures flowing from Ikeja manager to Abuja MD trace ____ communication, whereas Warehousing and Production leads syncing packaging specs follow ____ communication.', 'Upward vertical; horizontal (lateral)', ['Downward; grapevine', 'Diagonal; external', 'Informal; external'], 'Watch informal office "grapevine" rumours—fast yet prone to wild distortion unless leaders share clear facts!'],
    [9, 'hard', 'Average Clause Computation Drill', 'Shop stock worth ₦8,000,000 is insured for only ₦6,000,000 under a policy containing the Average Clause. Fire destroys ₦4,000,000 worth of goods. Calculate exact insurance compensation payable.', '₦3,000,000', ['₦4,000,000', '₦6,000,000', '₦2,000,000'], 'Claim = (Policy / Full Value) × Loss = (6m / 8m) × 4m = 3/4 × 4m = ₦3,000,000!'],
    [9, 'hard', 'Third-Party vs Comprehensive Motor Policy', 'Legally mandatory Nigerian motor insurance covers ONLY injury/damage you cause to ____ pedestrians/vehicles—meaning YOUR own smashed bumper remains unpaid unless you buy ____ cover!', 'Third-party; comprehensive', ['Comprehensive; act-only', 'Fidelity; marine', 'Employer; consequential'], 'Always verify motor certificates cleanly on NIID (Nigerian Insurance Industry Database)!'],
    [10, 'medium', 'Cultural Heritage Festival Commercial Multiplier', 'Beyond hotel bed-nights, major festivals (Argungu Fishing, Durbar, Calabar Carnival) stimulate local economies via:', 'Artisan textile/craft sales, transport rides, food caterers, photography, and diaspora remittances', ['Strictly customs fines', 'Factory shutdowns', 'Importing snow'], 'Sustainable sanitation preserves authentic cultural sites cleanly.'],
    [11, 'hard', 'Charter Party: Voyage vs Time Charter', 'Hiring a freighter for ONE specific trip carrying cement from Port Harcourt to Tema is a ____ charter, whereas leasing full vessel control for 18 continuous months is a ____ charter.', 'Voyage; time', ['Time; berth', 'Bareboat; bill of sight', 'Liner; parcel'], 'Tramp rates fluctuate violently by daily global shipping demand!'],
    [11, 'medium', 'Consignment Note vs Air Waybill vs Bill of Lading', 'Unlike a negotiable ____ conveying legal ownership title across ocean ports, road haulage ____ and Air Waybills act purely as transport receipts/contracts—NOT transferable title deeds!', 'Bill of Lading; consignment notes / waybills', ['Waybill; bill of sight', 'Dock warrant; proforma', 'Manifest; invoice'], 'Lets air cargo release briskly on arrival without awaiting couriered paper originals!'],
    [12, 'medium', 'Warehouse Warrant vs Delivery Order', 'Pledging an entire warehouse lot to secure bank credit hands over a transferable ____, whereas releasing just 50 bags out of 500 to a buyer issues a partial ____.', 'Warehouse warrant; delivery order', ['Bill of sight; manifest', 'Proforma; credit note', 'Charter party; invoice'], 'Accurate bin cards prevent phantom "paper stock" discrepancies!'],
    [13, 'hard', 'Limited Liability Partnership (LLP) Hybrid', 'Unlike old general partnerships where one rogue partner’s bad deal ruins all partners’ private family houses, modern CAMA 2020 ____ merges partnership tax/management flexibility with separate legal personality and limited liability!', 'Limited Liability Partnership (LLP)', ['Sole Proprietorship', 'Public Statutory Corp', 'Unincorporated club'], 'Single-member private companies ("one-person Ltd") also expanded Nigerian formalization under CAMA 2020!'],
    [13, 'medium', 'Promoter Fiduciary Duty Before Incorporation', 'Founders drafting feasibility budgets and pre-incorporation leases ("promoters") stand in fiduciary trust toward the unformed company, meaning they:', 'Cannot make secret undisclosed profits selling personal land to the company at inflated prices', ['Own eternal veto rights', 'May forge CAC certificates', 'Pay zero legal duties'], 'Full transparent board disclosure ratifies legitimate promoter expenses!'],
    [14, 'hard', 'Working Capital Cycle Compression', 'If raw material sits 20 days, production takes 10 days, finished goods sit 25 days, debtors pay in 35 days, and suppliers grant 40 days credit, compute the Net Cash Conversion Cycle.', '50 days needing working-capital funding', ['90 days', '130 days', '10 days'], 'Cycle = (20 + 10 + 25 + 35) - 40 = 90 - 40 = 50 days!'],
    [14, 'medium', 'Retained Earnings (Plough-Back) Pros & Cons', 'Funding factory upgrades from ____ avoids bank interest and shareholder dilution entirely—yet starving dividends too aggressively triggers angry share price drops!', 'Retained profits (ploughing back)', ['Bank overdrafts', 'Convertible debentures', 'Debt factoring'], 'Mature profitable firms balance steady dividends alongside reinvestment!'],
    [15, 'hard', 'Conglomerate Risk Diversification vs Focus Loss', 'Buying banks, flour mills, telecom towers, and cement plants inside one conglomerate smooths cyclical single-sector shocks yet risks ____ unless head-office oversight stays sharp.', 'Diluted managerial focus ("conglomerate discount") and bloated HQ overhead', ['Total monopoly over salt', 'Zero tax filing', 'Instant bankruptcy daily'], 'Spinning off unrelated units often unlocks hidden market valuation!'],
    [16, 'medium', 'Demand-Pull vs Cost-Push Inflation Signals', 'Surging diesel/import-fx costs squeezing manufacturers into raising bread prices even during weak consumer pockets reflects ____ inflation—distinct from excessive deficit money chasing scarce goods (____ inflation).', 'Cost-push; demand-pull', ['Demand-pull; deflation', 'Stagflation; hyper-deflation', 'Barter; credit'], 'Raising interest rates cools demand-pull faster than supply-side diesel/power shocks!'],
    [17, 'hard', 'Stockbroker vs Market Maker / Jobber Distinction', 'Agents executing retail buy/sell client orders for fixed commission are ____, whereas wholesale principals quoting continuous two-way Bid/Ask prices from own stock inventory are ____.', 'Stockbrokers; jobbers / market makers', ['Stags; underwriters', 'Bears; bulls', 'Auditors; registrars'], 'Difference between Ask (higher) and Bid (lower) is the jobber’s turn (spread)!'],
    [17, 'medium', 'Debenture vs Convertible Bond Option', 'Holding a ____ gives investors fixed safe interest today PLUS the future right to swap debt into ordinary shares if the startup’s share price rockets!', 'Convertible debenture / bond', ['Irredeemable treasury bill', 'Redeemable preference share', 'Bearer cheque'], 'Lowers initial coupon borrowing costs for high-growth companies!'],
    [18, 'hard', 'Douglas McGregor Theory X vs Theory Y Managers', 'Managers assuming staff inherently dislike effort and respond strictly to threats/micromanagement follow ____; leaders designing trusting autonomy because committed staff enjoy creative responsibility apply ____.', 'Theory X; Theory Y', ['Theory Y; Theory X', 'Taylorism; chaos', 'Maslow; Pareto'], 'Critical emergencies still demand crisp Theory-X command speed!'],
    [18, 'medium', 'Management by Objectives (MBO — Drucker)', 'Replacing vague annual orders with jointly negotiated, measurable quarterly team milestones that link individual effort directly to company strategy defines:', 'Management by Objectives (MBO)', ['Autocratic micromanagement', 'Span narrowing', 'Laissez-faire'], 'Boosts employee ownership cleanly when paired with fair feedback!'],
    [19, 'hard', 'Market Segmentation Bases (Demographic vs Psychographic)', 'Grouping luxury watch shoppers by lifestyle adventure identity, social values, and status aspiration uses ____ segmentation—beyond raw age/income (____) or Lagos/Abuja climate (____).', 'Psychographic; demographic; geographic', ['Geographic; psychographic; behavioural', 'Behavioural; age; climatic', 'B2B; random; wholesale'], 'Behavioural segmentation tracks loyalty frequency and sought product benefits!'],
    [19, 'medium', 'Break-Even Pricing Logic Check', 'Suppose fixed shop rent = ₦600,000, unit variable cost = ₦1,400, and unit selling price = ₦2,000. How many units must sell just to break even?', '1,000 units', ['300 units', '429 units', '600 units'], 'Contribution/unit = 2,000 - 1,400 = ₦600 => BEP = 600,000 / 600 = 1,000 units!'],
    [20, 'hard', 'Minors’ Contracts Exception ("Necessaries")', 'Though minors (<18) generally cannot be sued on reckless commercial credit loans, contracts supplying genuine ____ (food, basic clothing, medical aid, vocational apprenticeship beneficial to minor) remain legally enforceable at reasonable prices!', 'Necessaries (suited to the minor’s actual condition in life)', ['Luxury sports cars', 'Gambling chips', 'Speculative shares'], 'Shields youths from predatory traps without starving them of essentials!'],
    [20, 'medium', 'Sale vs Agreement to Sell Risk Transfer', 'In an unconditional immediate Sale, legal title AND accidental fire risk pass to buyer straightaway ("res perit domino"); under an Agreement to Sell future unweighed wheat, risk stays with ____ until weighing/title passes!', 'The seller', ['The bank', 'The trucker always', 'Customs'], 'Explains why commercial clauses specify exact FOB / CIF risk-transfer lines!'],
    [21, 'hard', 'E-Commerce Drop-Shipping vs Traditional Stocking', 'Accepting customer online orders and forwarding fulfilment directly to manufacturer warehouses without touching physical inventory cuts ____ radically, while sacrificing direct ____ control over packing speed!', 'Warehouse capital & dead-stock risk; quality & delivery', ['Internet fees; marketing', 'VAT taxes; branding', 'Profit margins; laptops'], 'Verify supplier SLA reliability relentlessly before scaling drop-shipping!'],
    [22, 'medium', 'Business Ethics vs Minimal Legal Compliance', 'Paying minimum wage strictly yet manipulating confusing hidden fees on vulnerable rural elders proves an act can be strictly ____ yet blatantly ____.', 'Legal; unethical (eroding long-term social goodwill)', ['Illegal; ethical', 'Profitable; impossible', 'Charitable; criminal'], 'High-trust ethics attracts durable talent and loyal repeat customers!'],
    [4, 'hard', 'Dumping & Anti-Dumping Countervailing Tariff', 'When foreign steel mills export excess output below home production cost intentionally to crush Nigerian mills before jacking monopoly prices up later, WTO rules permit:', 'Targeted temporary anti-dumping import duties restoring fair competitive pricing', ['Permanent border closure globally', 'Subsidizing foreign steel', 'Abolishing customs'], 'Distinguish predatory dumping carefully from legitimate lower-cost foreign efficiency!'],
    [7, 'medium', 'Traveller’s Cheque vs Multi-Currency Debit Card', 'Modern Visa/Mastercard chip-and-PIN travel cards largely displaced paper ____ thanks to instant global ATM access and real-time mobile freeze controls.', 'Traveller’s cheques', ['Bills of Lading', 'Promissory notes', 'Warehouse warrants'], 'Always keep FX conversion alerts active abroad!'],
    [13, 'hard', 'Statutory Audit & AGM Accountability (PLC)', 'Why do Public Limited Companies (PLCs) mandate independent external Chartered Accountants presenting audited financial statements annually at the AGM?', 'To mitigate the Principal–Agent conflict between scattered non-managing shareholders and salaried executive directors!', ['To let auditors run sales daily', 'To avoid paying company tax', 'To hide dividends'], 'Audit Committees fortify board oversight!'],
    [14, 'medium', 'Microfinance Banks (MFBs) Rural Gap Closure', 'Conventional Tier-1 banks often reject rural petty traders due to lack of titled land collateral; Microfinance Banks bridge this using:', 'Group joint-liability peer guarantees, tiny weekly cash repayments, and local market-agent proximity', ['Zero repayment tracking', 'Billion-naira oil loans', 'Free cash grants'], 'Women’s market cooperatives achieve remarkable MFB repayment rates!'],
    [15, 'medium', 'Franchising vs Joint Venture Comparison', 'Two separate construction firms pooling engineers and 50/50 capital solely to build one Lagos bridge form a temporary ____, whereas licensing 40 branded burger outlets indefinitely forms a ____.', 'Joint venture; franchise', ['Franchise; cartel', 'Consortium; sole trader', 'Cooperative; holding company'], 'Joint ventures dissolve cleanly once the defined bridge project concludes!'],
    [18, 'medium', 'SWOT Internal vs External Matrix Check', 'Distinguish clean strategic scanning: Loyal skilled engineers & patented battery tech = ____; Aging warehouse roof & cash shortage = ____; New ECOWAS EV tariff cut = ____; Rival Chinese imports = ____.', 'Strengths; Weaknesses (Internal); Opportunities; Threats (External)', ['Threats; Opportunities; Strengths; Weaknesses', 'External; Internal; Legal; Micro', 'Costs; Profits; Assets; Liabilities'], 'Pairs directly into actionable strategic roadmaps!'],
    [19, 'hard', 'Loss-Leader Superstore Strategy', 'Pricing staple milk/bread right near wholesale cost temporarily on Friday flyers attracts shoppers into filling whole trolleys with high-margin snacks/detergents—known cleanly as:', 'Loss-leader pricing', ['Predatory dumping', 'Price skimming', 'Prestige pricing'], 'Effective only when high-margin basket cross-selling actually materializes!'],
    [20, 'medium', 'Bankruptcy vs Company Liquidation (Winding-Up)', 'Individual sole traders unable to settle debts undergo court ____, whereas insolvent Limited Liability companies undergo formal ____ (dissolving corporate existence via a Liquidator).', 'Bankruptcy; winding-up / liquidation', ['Liquidation; probation', 'Receivership; bonus issue', 'Merger; incorporation'], 'Receivership conversely appoints a secured creditor’s agent to recover loans, sometimes rescuing the viable firm!'],
    [21, 'medium', 'SSL/HTTPS & Two-Factor E-Commerce Trust', 'Displaying verified SSL padlock encryption, PCI-DSS compliant card gateways, and escrow buyer protection lowers online checkout ____ dramatically.', 'Cart abandonment and fraud fear', ['Server electricity load', 'Delivery distance', 'Customs weight'], 'Visible refund tracking turns hesitant first-time surfers into repeat buyers!'],
    [22, 'medium', 'Informal Economy Formalization Incentives', 'Why do simplifying CAC digital registration, micro-tax presumptions, and cheap POS access encourage street vendors to formalize?', 'Formal CAC status unlocks legal contract enforcement, bank expansion credit, government tenders, and trademark security!', ['Registration doubles prices immediately', 'Informal shops earn zero profit', 'Law forbids bank accounts'], 'Red-tape simplification fuels broad-based commercial growth!'],
    [6, 'hard', 'Comparative Ad Legal Boundary', 'Naming a rival detergent explicitly in TV ads claiming superiority without objective lab proof risks lawsuits for:', 'Trade libel / malicious falsehood & deceptive comparative advertising', ['Informative public service', 'Generic branding', 'Trade discount breach'], 'Stick to verifiable tested claims cleanly!'],
  ];
  for (const fc of final48Com) pushCom(...fc);

  return qs;
}

export const COMMERCE_400_EXPANSION: SeedMockSpec[] = buildCommerce400Expansion();
