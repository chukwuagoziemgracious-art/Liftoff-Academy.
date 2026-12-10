import type { SeedMockSpec } from './types.ts';
import { fmtNum, makeCalcQuestion } from './calc-helpers.ts';

function buildEconomics400Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let salt = 1;

  const pushEco = (
    syl: string,
    sylTitle: string,
    topic: string,
    difficulty: 'easy' | 'medium' | 'hard',
    questionText: string,
    correct: string,
    wrongs: [string, string, string],
    explanation: string,
  ) => {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-economics',
        syllabusTopicId: syl,
        syllabusTopicTitle: sylTitle,
        topic,
        difficulty,
        questionText,
        correct,
        wrongs,
        explanation,
        salt: salt++,
      }),
    );
  };

  // --- 1. Exact No-Calculator Economics Quantitative Calculations (~130 Qs) ---
  const elasticities: Array<[number, number, number, number, 'easy' | 'medium' | 'hard']> = [
    [100, 120, 500, 450, 'easy'],
    [200, 250, 400, 200, 'medium'],
    [50, 60, 1000, 700, 'medium'],
    [400, 320, 100, 140, 'hard'],
    [80, 100, 200, 160, 'easy'],
    [150, 120, 500, 650, 'hard'],
    [500, 600, 200, 180, 'medium'],
    [250, 200, 100, 130, 'hard'],
  ];
  for (const [p1, p2, q1, q2, diff] of elasticities) {
    const pctQ = (Math.abs(q2 - q1) / q1) * 100;
    const pctP = (Math.abs(p2 - p1) / p1) * 100;
    const ped = pctQ / pctP;
    const nature = ped > 1 ? 'price-elastic' : ped < 1 ? 'price-inelastic' : 'unitary elastic';
    pushEco(
      'syl-ibass-economics-189',
      'elasticity and their measurement -',
      'Price Elasticity of Demand (PED)',
      diff,
      `When price changes from ₦${p1} to ₦${p2}, quantity demanded shifts from ${q1} to ${q2} units. Calculate |PED| and state its nature.`,
      `${fmtNum(ped, 2)} (${nature})`,
      [`${fmtNum(pctP / pctQ, 2)} (${pctP / pctQ > 1 ? 'price-elastic' : 'price-inelastic'})`, `${fmtNum(ped * 2, 2)} (price-elastic)`, `${fmtNum(ped * 0.5, 2)} (${ped * 0.5 > 1 ? 'price-elastic' : 'price-inelastic'})`],
      `%ΔQ=${fmtNum(pctQ, 1)}%, %ΔP=${fmtNum(pctP, 1)}%; |PED|=${fmtNum(ped, 2)} (${nature}).`,
    );
  }

  const crossIncome: Array<[string, number, number, string, 'medium' | 'hard']> = [
    ['Price of Y rises 20% and demand for X rises 30%', 30, 20, 'substitutes (XED = +1.5)', 'hard'],
    ['Price of Y rises 25% and demand for X falls 50%', -50, 25, 'complements (XED = -2.0)', 'hard'],
    ['Price of Y falls 10% and demand for X falls 15%', -15, -10, 'substitutes (XED = +1.5)', 'hard'],
    ['Income rises 20% and demand for X rises 40%', 40, 20, 'normal luxury good (YED = +2.0)', 'medium'],
    ['Income rises 25% and demand for gari falls 10%', -10, 25, 'inferior good (YED = -0.4)', 'hard'],
    ['Income rises 10% and demand for rice rises 5%', 5, 10, 'normal necessity (YED = +0.5)', 'medium'],
  ];
  for (const [desc, num, den, ans, diff] of crossIncome) {
    pushEco(
      'syl-ibass-economics-189',
      'elasticity and their measurement -',
      'Cross & Income Elasticity',
      diff,
      `Suppose ${desc}. What does the calculated elasticity coefficient indicate?`,
      ans,
      ['unrelated goods (0)', num > 0 && den > 0 ? 'inferior complements' : 'Giffen substitutes', 'unitary price elasticity (-1.0)'],
      `Ratio %ΔQ/%ΔX = ${num}/${den} = ${fmtNum(num / den, 2)}.`,
    );
  }

  // Demand & Supply Linear Equilibrium & Price Ceiling (18 Qs)
  for (let i = 0; i < 10; i++) {
    const b = 2 + (i % 3);
    const c = 10 + (i % 5) * 2;
    const d = 3 + (i % 2);
    const Pstar = 8 + i * 2;
    const adjA = c + (b + d) * Pstar;
    const Qstar = c + d * Pstar;
    pushEco(
      'syl-ibass-economics-192',
      'The Theory of Price Determination',
      'Market Equilibrium',
      i < 3 ? 'easy' : 'medium',
      `Given Qd = ${adjA} - ${b}P and Qs = ${c} + ${d}P, find equilibrium price (P*) and quantity (Q*).`,
      `P* = ₦${Pstar}, Q* = ${Qstar}`,
      [`P* = ₦${Pstar + 2}, Q* = ${Qstar - b * 2}`, `P* = ₦${Math.max(2, Pstar - 3)}, Q* = ${Qstar + 4}`, `P* = ₦${Pstar * 2}, Q* = ${Qstar}`],
      `Qd=Qs => ${b + d}P=${adjA - c} => P*=${Pstar}, Q*=${Qstar}.`,
    );
    if (i < 8) {
      const ceilP = Pstar - 2;
      const shortage = (adjA - b * ceilP) - (c + d * ceilP);
      pushEco(
        'syl-ibass-economics-192',
        'The Theory of Price Determination',
        'Price Ceiling Shortage',
        'hard',
        `For Qd = ${adjA} - ${b}P and Qs = ${c} + ${d}P (P* = ₦${Pstar}), a maximum price ceiling of ₦${ceilP} causes what excess demand?`,
        `${shortage} units`,
        [`${shortage * 2} units`, `${adjA - b * ceilP} units`, '0 units'],
        `Shortage = Qd(${ceilP}) - Qs(${ceilP}) = ${shortage} units.`,
      );
    }
  }

  // Utility, Production & Cost Curves (36 Qs)
  for (let i = 0; i < 6; i++) {
    const tu1 = 20 + i * 5;
    const tu2 = tu1 + 14;
    const tu3 = tu2 + 8;
    pushEco(
      'syl-ibass-economics-190',
      'The Theory of Consumer Behaviour',
      'Marginal Utility',
      i < 2 ? 'easy' : 'medium',
      `Total utility from 1, 2, and 3 oranges is ${tu1}, ${tu2}, and ${tu3} utils. Find Marginal Utility of the 3rd orange.`,
      `${tu3 - tu2} utils`,
      [`${tu3} utils`, `${fmtNum(tu3 / 3, 1)} utils`, `${tu2 - tu1} utils`],
      `MU₃ = TU₃ - TU₂ = ${tu3} - ${tu2} = ${tu3 - tu2} utils.`,
    );
    const muA = 24 + i * 6;
    const muB = (muA / 4) * 6;
    pushEco(
      'syl-ibass-economics-190',
      'The Theory of Consumer Behaviour',
      'Consumer Equilibrium',
      'hard',
      `A consumer maximizes utility across Good A (₦4) and Good B (₦6). If MU_A = ${muA} utils at equilibrium, find MU_B.`,
      `${muB} utils`,
      [`${muA} utils`, `${fmtNum((muA * 4) / 6, 1)} utils`, `${muB + 6} utils`],
      `MU_A/P_A = MU_B/P_B => ${muA}/4 = MU_B/6 => MU_B = ${muB} utils.`,
    );
  }
  for (let i = 0; i < 8; i++) {
    const fc = 400 + i * 100;
    const q1 = 10;
    const vc1 = 300 + i * 50;
    const tc1 = fc + vc1;
    const q2 = 15;
    const tc2 = tc1 + 150 + i * 25;
    const mc = (tc2 - tc1) / 5;
    pushEco(
      'syl-ibass-economics-194',
      'Theory of Costs and Revenue',
      'Cost Curves (ATC & AVC)',
      i < 2 ? 'easy' : 'medium',
      `A firm incurs TFC = ₦${fc} and TVC = ₦${vc1} at output ${q1}. Find ATC and AVC.`,
      `ATC = ₦${fmtNum(tc1 / q1, 2)}, AVC = ₦${fmtNum(vc1 / q1, 2)}`,
      [`ATC = ₦${fmtNum(vc1 / q1, 2)}, AVC = ₦${fmtNum(tc1 / q1, 2)}`, `ATC = ₦${tc1}, AVC = ₦${vc1}`, `ATC = ₦${fmtNum(fc / q1, 2)}, AVC = ₦${fmtNum(tc1 / q1, 2)}`],
      `TC=${tc1}; ATC=${tc1}/${q1}; AVC=${vc1}/${q1}.`,
    );
    pushEco(
      'syl-ibass-economics-194',
      'Theory of Costs and Revenue',
      'Marginal Cost',
      'hard',
      `Total Cost rises from ₦${tc1} at ${q1} units to ₦${tc2} at ${q2} units. Calculate Marginal Cost per unit.`,
      `₦${fmtNum(mc, 2)}`,
      [`₦${tc2 - tc1}`, `₦${fmtNum(tc2 / q2, 2)}`, `₦${fmtNum(mc * 2, 2)}`],
      `MC = ΔTC/ΔQ = (${tc2}-${tc1})/5 = ₦${fmtNum(mc, 2)}.`,
    );
  }
  for (let i = 0; i < 8; i++) {
    const L1 = 4 + i;
    const TP1 = L1 * 12;
    const TP2 = TP1 + 30;
    pushEco(
      'syl-ibass-economics-193',
      'The Theory of Production',
      'Marginal Product',
      i < 2 ? 'easy' : 'medium',
      `Raising labour from ${L1} to ${L1 + 2} workers increases total rice output from ${TP1} to ${TP2} bags. Find Marginal Product (MP) of labour.`,
      `15 bags`,
      ['30 bags', `${fmtNum(TP2 / (L1 + 2), 1)} bags`, '12 bags'],
      `MP = ΔTP/ΔL = 30/2 = 15 bags.`,
    );
  }

  // Break-Even, Accounting vs Economic Profit, Multiplier, GDP/GNP, Inflation, Reserve Ratio, BoP, Dependency Ratio (48 Qs)
  for (let i = 0; i < 6; i++) {
    const fc = [1000, 1500, 2400, 3000, 1800, 1200][i];
    const p = [50, 60, 80, 100, 75, 45][i];
    const avc = [30, 35, 50, 60, 45, 25][i];
    const bep = fc / (p - avc);
    pushEco(
      'syl-ibass-economics-194',
      'Theory of Costs and Revenue',
      'Break-Even Output',
      i < 2 ? 'easy' : 'medium',
      `TFC = ₦${fc}, unit price = ₦${p}, constant AVC = ₦${avc}. Calculate break-even output.`,
      `${bep} units`,
      [`${fc / p} units`, `${bep * 2} units`, `${fc / avc} units`],
      `BEP = TFC/(P - AVC) = ${fc}/${p - avc} = ${bep} units.`,
    );
    const rev = 500 + i * 100;
    const expC = 300 + i * 50;
    const impC = 140 + i * 20;
    pushEco(
      'syl-ibass-economics-194',
      'Theory of Costs and Revenue',
      'Accounting vs Economic Profit',
      'hard',
      `An owner earns ₦${rev}k revenue, pays ₦${expC}k explicit costs, and forgoes ₦${impC}k salary/rent on own time/shop. Find Accounting and Economic Profit.`,
      `Accounting = ₦${rev - expC}k; Economic = ₦${rev - expC - impC}k`,
      [`Accounting = ₦${rev - expC - impC}k; Economic = ₦${rev - expC}k`, `Accounting = ₦${rev}k; Economic = ₦${rev - expC}k`, `Accounting = ₦${expC}k; Economic = ₦${impC}k`],
      `Accounting = TR - Explicit; Economic = Accounting - Implicit.`,
    );
  }
  for (const mpc of [0.5, 0.6, 0.75, 0.8, 0.9]) {
    const k = 1 / (1 - mpc);
    const dY = k * 200;
    pushEco(
      'syl-ibass-economics-196',
      'National Income',
      'Keynesian Multiplier',
      mpc === 0.5 ? 'easy' : 'hard',
      `If MPC = ${mpc} (closed economy, no taxes), a ₦200m autonomous spending rise increases National Income by:`,
      `₦${fmtNum(dY)} million`,
      ['₦200 million', `₦${fmtNum(mpc * 200)} million`, `₦${fmtNum(dY * 0.5)} million`],
      `k = 1/(1-${mpc}) = ${fmtNum(k)}; ΔY = ${fmtNum(k)} × 200 = ₦${fmtNum(dY)}m.`,
    );
  }
  for (const [C, I, G, X, M, NFIA] of [
    [500, 180, 220, 120, 80, 30],
    [600, 200, 250, 150, 100, -20],
    [800, 250, 300, 200, 150, 50],
    [450, 120, 180, 90, 70, 25],
    [700, 210, 240, 160, 110, -40],
    [900, 300, 350, 220, 170, 40],
  ]) {
    const gdp = C + I + G + (X - M);
    const gnp = gdp + NFIA;
    pushEco(
      'syl-ibass-economics-196',
      'National Income',
      'GDP vs GNP',
      'hard',
      `In ₦b: C=${C}, I=${I}, G=${G}, X=${X}, M=${M}, NFIA=${NFIA}. Calculate GNP.`,
      `₦${gnp} billion`,
      [`₦${gdp} billion`, `₦${gdp - NFIA} billion`, `₦${C + I + G + X + M} billion`],
      `GDP = C+I+G+(X-M) = ${gdp}; GNP = GDP + NFIA = ${gnp}.`,
    );
  }
  for (const [p1, p2, inf] of [[100, 125, 25], [120, 150, 25], [150, 180, 20], [200, 240, 20], [100, 140, 40], [80, 100, 25]]) {
    pushEco(
      'syl-ibass-economics-197',
      'Money and Inflation',
      'Inflation Rate',
      p1 === 100 ? 'easy' : 'medium',
      `If CPI rises from ${p1} to ${p2}, calculate the inflation rate.`,
      `${inf}%`,
      [`${p2 - p1 === inf ? inf + 10 : p2 - p1}%`, `${fmtNum((p2 / p1) * 100, 1)}%`, `${fmtNum(inf * 0.5, 1)}%`],
      `[(${p2}-${p1})/${p1}] × 100 = ${inf}%.`,
    );
  }
  for (const rr of [0.1, 0.2, 0.25, 0.05]) {
    const total = 1000 / rr;
    pushEco(
      'syl-ibass-economics-198',
      'Financial Institutions',
      'Credit Creation',
      'hard',
      `With cash reserve ratio ${rr * 100}% and zero excess reserves, a ₦1,000 deposit creates how much NEW credit money across banks?`,
      `₦${(total - 1000).toLocaleString()}`,
      [`₦${total.toLocaleString()}`, `₦${(1000 * rr).toLocaleString()}`, `₦${((total - 1000) * 0.5).toLocaleString()}`],
      `Total = 1,000/${rr} = ₦${total.toLocaleString()}; new credit = Total - 1,000.`,
    );
  }
  for (const [aR, aC, bR, bC] of [[100, 50, 60, 60], [80, 40, 50, 50], [120, 40, 60, 30], [200, 100, 120, 80], [90, 30, 40, 20]]) {
    const oA = aC / aR;
    const oB = bC / bR;
    const expC = oA < oB ? 'Country A' : 'Country B';
    pushEco(
      'syl-ibass-economics-206',
      'International Trades',
      'Comparative Advantage Math',
      'hard',
      `Country A produces ${aR} rice or ${aC} cloth; Country B produces ${bR} rice or ${bC} cloth. Who holds comparative advantage in RICE?`,
      `${expC} (opp cost ${fmtNum(Math.min(oA, oB), 2)} cloth/rice)`,
      [`${expC === 'Country A' ? 'Country B' : 'Country A'}`, `${expC} (opp cost ${fmtNum(1 / Math.min(oA, oB), 2)})`, 'Neither'],
      `Lower opportunity cost (${fmtNum(Math.min(oA, oB), 2)} < ${fmtNum(Math.max(oA, oB), 2)}) exports rice.`,
    );
  }
  for (const [px, pm, tot] of [[120, 100, 120], [90, 120, 75], [150, 125, 120], [105, 140, 75]]) {
    pushEco(
      'syl-ibass-economics-206',
      'International Trades',
      'Terms of Trade',
      'hard',
      `With Export Price Index = ${px} and Import Price Index = ${pm} (base 100), calculate the Terms of Trade index.`,
      `${tot} (${tot > 100 ? 'favourable' : 'unfavourable'})`,
      [`${fmtNum((pm / px) * 100, 1)}`, `${px - pm}`, `${tot * 2}`],
      `ToT = (${px}/${pm}) × 100 = ${tot}.`,
    );
  }
  for (let i = 0; i < 6; i++) {
    const under15 = 35 + i * 2;
    const over65 = 5 + i;
    const working = 100 - under15 - over65;
    const dep = ((under15 + over65) / working) * 100;
    pushEco(
      'syl-ibass-economics-205',
      'Populations',
      'Dependency Ratio',
      'hard',
      `If ${under15}% are aged 0–14, ${working}% aged 15–64, and ${over65}% aged 65+, find the age dependency ratio.`,
      `${fmtNum(dep, 1)}%`,
      [`${under15 + over65}%`, `${fmtNum((working / (under15 + over65)) * 100, 1)}%`, `${fmtNum(dep * 0.5, 1)}%`],
      `(${under15 + over65}/${working}) × 100 = ${fmtNum(dep, 1)}%.`,
    );
  }
  for (const [i1, t1, i2, t2, ans] of [
    [100000, 10000, 200000, 30000, 'Progressive'],
    [100000, 20000, 200000, 40000, 'Proportional'],
    [100000, 15000, 200000, 20000, 'Regressive'],
    [50000, 5000, 150000, 30000, 'Progressive'],
    [50000, 10000, 100000, 12000, 'Regressive'],
  ] as const) {
    pushEco(
      'syl-ibass-economics-199',
      'Public Finances',
      'Tax Progression',
      'medium',
      `Earner A makes ₦${i1} (tax ₦${t1}); Earner B makes ₦${i2} (tax ₦${t2}). Classify this tax.`,
      ans,
      [ans === 'Progressive' ? 'Regressive' : 'Progressive', ans === 'Proportional' ? 'Direct poll tax' : 'Proportional', 'Ad valorem tariff'],
      `Rates shift from ${(t1 / i1) * 100}% to ${(t2 / i2) * 100}%.`,
    );
  }
  for (const [eG, iG, eS, iS, netT] of [[400, 320, 60, 110, 30], [300, 350, 40, 80, 80], [500, 400, 80, 100, 40], [250, 200, 30, 90, 25]]) {
    const ca = (eG - iG) + (eS - iS) + netT;
    pushEco(
      'syl-ibass-economics-206',
      'International Trades',
      'Current Account Balance',
      'hard',
      `In $m: Goods Exports=${eG}, Goods Imports=${iG}, Services Exports=${eS}, Services Imports=${iS}, Net Transfers=${netT}. Find the Current Account balance.`,
      `$${ca >= 0 ? `+${ca}` : ca}m`,
      [`$${eG - iG}m`, `$${ca + 50}m`, `$${-ca}m`],
      `CA = (${eG}-${iG}) + (${eS}-${iS}) + ${netT} = $${ca}m.`,
    );
  }

  // --- 2. Comprehensive SS3 Economics Concepts Across ALL 24 Topics (185..208) (~215 Qs) ---
  const concepts: Array<[string, string, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['syl-ibass-economics-185', '1. Economics as a science', 'easy', 'Scarcity', 'Lionel Robbins defined economics around unlimited ends and scarce means with:', 'Alternative uses', ['Zero price tags', 'Single uses only', 'Infinite supply'], 'Alternative uses give rise to choice and opportunity cost.'],
    ['syl-ibass-economics-185', '1. Economics as a science', 'hard', 'Positive vs Normative', 'Which statement is strictly normative?', '"Nigeria should raise education spending to 26% of the federal budget"', ['"CPI rose 20% last year"', '"Diesel price hikes raised haulage costs"', '"Interest rates reached 25%"'], 'Value judgments ("should/ought") characterize normative statements.'],
    ['syl-ibass-economics-185', '1. Economics as a science', 'hard', 'PPF Concavity', 'A bowed-out Production Possibility Frontier reflects:', 'Increasing opportunity cost due to imperfect factor adaptability', ['Constant opportunity cost', 'Zero unemployment', 'Declining technology'], 'Shifting specialized resources raises marginal sacrifice.'],
    ['syl-ibass-economics-185', '1. Economics as a science', 'easy', 'Micro vs Macro', 'Studying how cement tariffs affect one construction company falls under:', 'Microeconomics', ['Macroeconomics', 'Public debt auditing', 'Monetary policy'], 'Firm/market-level decisions define microeconomics.'],
    ['syl-ibass-economics-185', '1. Economics as a science', 'medium', 'Ceteris Paribus', 'Why is "ceteris paribus" essential when formulating the Law of Demand?', 'It holds non-price influences fixed to isolate own-price response', ['Prices never vary', 'Incomes never grow', 'Substitutes do not exist'], 'Analytical isolation clarifies causal price effects.'],

    ['syl-ibass-economics-186', '2. Economic Systemss', 'medium', 'Capitalism', 'In market capitalism, decentralized resource allocation relies on:', 'Price signals and profit incentives', ['Central five-year ministries', 'Feudal labour dues', 'Military decrees'], 'Prices convey scarcity information across buyers and sellers.'],
    ['syl-ibass-economics-186', '2. Economic Systemss', 'hard', 'Command Failures', 'Why do centrally planned economies struggle with chronic consumer shortages and gluts?', 'Absence of flexible market scarcity prices and firm profit feedback', ['Too many competing private firms', 'Excess foreign investment', 'High stock-exchange liquidity'], 'Central planners lack real-time preference signals.'],
    ['syl-ibass-economics-186', '2. Economic Systemss', 'easy', 'Mixed Economy', 'Why do mixed economies regulate electric grids while leaving bakeries competitive?', 'Natural monopoly infrastructure costs vs competitive retail entry', ['Bakeries use no electricity', 'Grids cannot be taxed', 'Laws ban private bread'], 'Regulation curbs monopoly abuse where duplicate grids waste capital.'],
    ['syl-ibass-economics-186', '2. Economic Systemss', 'medium', 'Consumer Sovereignty', 'In market systems, "consumer sovereignty" means:', 'Consumer purchases ultimately dictate what firms produce', ['Consumers set bank interest rates', 'Government bans luxury ads', 'Workers choose retail ceilings'], 'Unwanted goods suffer losses and vanish.'],

    ['syl-ibass-economics-187', '3. Methods and Tools of Economic Analysiss', 'hard', 'Median vs Mean', 'Why is MEDIAN income preferred over MEAN income for skewed distributions?', 'Outlier billionaires pull the mean upward, whereas median resists skew', ['Mean cannot compute decimals', 'Median ignores the middle 50%', 'Mean is always smaller'], 'Median captures the typical middle household accurately.'],
    ['syl-ibass-economics-187', '3. Methods and Tools of Economic Analysiss', 'medium', 'Pie Chart Angle', 'An item occupying 15% of total public budget takes what angle on a pie chart?', '54°', ['15°', '30°', '90°'], '0.15 × 360° = 54°.'],
    ['syl-ibass-economics-187', '3. Methods and Tools of Economic Analysiss', 'hard', 'Spurious Correlation', 'Observing that ice-cream sales and coastal drownings rise together in July illustrates:', 'Correlation confounded by a third variable (summer heat)', ['Direct causation', 'Perfect negative elasticity', 'Normative bias'], 'Economists test identification carefully before claiming causation.'],
    ['syl-ibass-economics-187', '3. Methods and Tools of Economic Analysiss', 'medium', 'Laspeyres CPI', 'Fixed-basket Consumer Price Indices hold ____ constant at base-year weights.', 'Quantities in the household basket', ['Nominal prices daily', 'Foreign exchange rates', 'Tax bands'], 'Holding basket weights fixed isolates pure price changes.'],

    ['syl-ibass-economics-188', '4. The Theory of Demand', 'hard', 'Change in Demand vs Qd', 'Moving downward along the SAME demand curve differs from shifting the curve outward because movement along the curve follows:', 'A fall in the good’s own price (ceteris paribus)', ['Higher consumer income', 'Rival brand price surge', 'Heavy advertising'], 'Non-price determinants shift the entire schedule.'],
    ['syl-ibass-economics-188', '4. The Theory of Demand', 'hard', 'Giffen Goods', 'Why can an extreme inferior staple (Giffen good) show an upward-sloping demand curve?', 'Strong negative income effect outweighs the normal substitution effect', ['Veblen snob prestige among millionaires', 'Zero budget share', 'Infinite close substitutes'], 'Staple poverty budget traps reverse standard price response.'],
    ['syl-ibass-economics-188', '4. The Theory of Demand', 'medium', 'Derived Demand', 'Higher demand for bricklayers caused by a housing boom illustrates:', 'Derived demand', ['Composite supply', 'Competitive demand', 'Veblen demand'], 'Inputs are hired for the final output they build.'],
    ['syl-ibass-economics-188', '4. The Theory of Demand', 'easy', 'Substitute Shift', 'When cooking gas doubles in price, demand for electric hotplates shifts:', 'Rightward', ['Leftward', 'Vertical', 'Downward along hotplate curve'], 'Higher price of a substitute raises demand for rivals.'],

    ['syl-ibass-economics-189', 'elasticity and their measurement -', 'hard', 'Elasticity & Revenue', 'If demand for city bus rides has |PED| = 0.4, raising fares 10% will cause Total Revenue to:', 'Increase', ['Collapse to zero', 'Fall sharply', 'Stay identical'], 'With inelastic demand, price rises outweigh smaller quantity drops.'],
    ['syl-ibass-economics-189', 'elasticity and their measurement -', 'hard', 'Linear Demand Elasticity', 'Along a straight downward demand curve Qd = 100 - 2P, price elasticity:', 'Varies from elastic at high prices to unitary at midpoint to inelastic below', ['Remains -2 everywhere', 'Is constant everywhere', 'Is positive throughout'], 'Percentage ratio P/Q shifts continuously even on constant-slope lines.'],
    ['syl-ibass-economics-189', 'elasticity and their measurement -', 'easy', 'Inelastic Necessity', 'Why is table salt demand highly price-inelastic?', 'Tiny budget share and lack of close substitutes', ['High luxury prestige', 'Many close rivals', 'Infinite storage perishability'], 'Low budget weight dulls sensitivity to percentage price swings.'],
    ['syl-ibass-economics-189', 'elasticity and their measurement -', 'medium', 'Vertical Demand', 'A lifesaving daily dose with no substitutes approximates:', 'Perfectly inelastic demand (PED ≈ 0)', ['Perfectly elastic demand', 'Unitary elasticity', 'Positive XED'], 'Quantity stays fixed across normal price ranges.'],

    ['syl-ibass-economics-190', 'The Theory of Consumer Behaviour', 'hard', 'Indifference Curve Convexity', 'Indifference curves bow inward toward the origin because of:', 'Diminishing Marginal Rate of Substitution (MRS)', ['Increasing marginal utility', 'Fixed prices', 'Perfect complementarity'], 'Abundant X lowers willingness to sacrifice scarce Y per extra X.'],
    ['syl-ibass-economics-190', 'The Theory of Consumer Behaviour', 'hard', 'Diamond-Water Paradox', 'Marginal utility resolves why water is cheap despite high usefulness by noting price reflects:', 'Marginal utility of the final abundant unit, not total utility', ['Zero total utility of water', 'Absence of water supply', 'Diamonds saving lives'], 'Scarcity keeps diamond MU high while water MU stays tiny.'],
    ['syl-ibass-economics-190', 'The Theory of Consumer Behaviour', 'medium', 'Budget Line Slope', 'On an X-horizontal / Y-vertical consumer graph, budget line slope magnitude equals:', 'P_X / P_Y', ['P_Y / P_X', 'Income × P_X', 'MU_X + MU_Y'], 'Market trade-off equals relative prices.'],
    ['syl-ibass-economics-190', 'The Theory of Consumer Behaviour', 'hard', 'Income vs Substitution Effect', 'Price drops boost quantity bought via cheaper relative price (____ effect) plus higher real purchasing power (____ effect).', 'Substitution; income', ['Income; substitution', 'Tax; inflation', 'Veblen; Giffen'], 'Hicksian decomposition separates relative-price vs purchasing-power responses.'],

    ['syl-ibass-economics-191', '6. The Theory of Supply', 'hard', 'Joint vs Competitive Supply', 'Palm oil and palm kernels share ____ supply; maize and cassava on one fixed plot share ____ supply.', 'Joint; competitive', ['Competitive; joint', 'Derived; composite', 'Fixed; elastic'], 'Co-products arise together; rival crops compete for identical hectares.'],
    ['syl-ibass-economics-191', '6. The Theory of Supply', 'medium', 'Short-Run Crop Supply', 'Tree crop cocoa supply is price-inelastic in the short run mainly due to:', 'Long biological maturation lag before newly planted trees bear pods', ['Farmers hating profits', 'Instant weekly yields', 'Infinite storage life'], 'Gestation lags prevent immediate supply surges.'],
    ['syl-ibass-economics-191', '6. The Theory of Supply', 'hard', 'Subsidy Impact', 'A per-unit factory subsidy shifts market supply ____, lowering price and raising equilibrium output.', 'Rightward (downward)', ['Leftward', 'Vertical', 'To zero'], 'Lower net marginal cost expands profitable supply.'],
    ['syl-ibass-economics-191', '6. The Theory of Supply', 'easy', 'Cost Shock', 'A sharp jump in wheat flour cost shifts bread supply:', 'Leftward', ['Rightward', 'Horizontal', 'Along the same curve upward'], 'Higher input costs reduce output profitable at each price.'],

    ['syl-ibass-economics-192', 'The Theory of Price Determination', 'hard', 'Price Floor Surplus', 'Setting a guaranteed minimum agricultural price ABOVE equilibrium generates:', 'Persistent excess supply surplus', ['Persistent shortage queues', 'Zero supply', 'Black-market rationing below floor'], 'Producers expand output while buyers curtail purchases.'],
    ['syl-ibass-economics-192', 'The Theory of Price Determination', 'hard', 'Cobweb Cycles', 'Boom-bust tomato price swings across seasons often reflect the Cobweb model because farmers:', 'Plan current planting using lagged prior-season prices', ['Fix global prices by cartel', 'Store fresh tomatoes ten years', 'Ignore prices'], 'Lagged supply responses generate alternating gluts and shortages.'],
    ['syl-ibass-economics-192', 'The Theory of Price Determination', 'medium', 'Rent Ceiling Side-Effects', 'Setting housing rent caps steeply below clearing rent typically triggers:', 'Under-table key money, neglected maintenance, and fewer new apartments', ['Abundant cheap luxury flats', 'Doubled landlord repairs', 'Zero queues'], 'Price ceilings create persistent excess demand.'],
    ['syl-ibass-economics-192', 'The Theory of Price Determination', 'medium', 'Buffer Stock', 'A commodity board stabilizes harvest prices by:', 'Buying surpluses at low floors and releasing buffer stocks during dearths', ['Destroying crops yearly', 'Banning transport', 'Fixing wages at zero'], 'Inter-seasonal stock smoothing dampens volatility.'],

    ['syl-ibass-economics-193', 'The Theory of Production', 'hard', 'Diminishing Returns Condition', 'The Law of Diminishing Marginal Returns strictly requires:', 'At least one fixed input alongside successive increases in a variable input (short run)', ['All inputs doubling simultaneously', 'Technology regressing daily', 'Negative wages'], 'Crowding fixed machinery lowers marginal additions.'],
    ['syl-ibass-economics-193', 'The Theory of Production', 'hard', 'Stage II Production', 'A rational producer avoids Stage III of short-run production because there:', 'Marginal Product turns negative so extra workers actively reduce Total Product', ['Average Product is maximum', 'Fixed costs drop to zero', 'Profit is unlimited'], 'Stage II lies between max AP and max TP.'],
    ['syl-ibass-economics-193', 'The Theory of Production', 'medium', 'Extent of Market', 'Why does Adam Smith state "division of labour is limited by the extent of the market"?', 'Tiny local markets cannot absorb high output from specialized machinery', ['Large cities ban factories', 'Workers dislike machines', 'Small towns lack roads'], 'Broad markets justify capital-intensive specialization.'],
    ['syl-ibass-economics-193', 'The Theory of Production', 'easy', 'Entrepreneur', 'Which factor bears uninsurable risk and coordinates land, labour, and capital?', 'Enterprise (entrepreneur)', ['Land', 'Circulating capital', 'Unskilled labour'], 'Residual profit rewards uncertainty bearing.'],

    ['syl-ibass-economics-194', 'Theory of Costs and Revenue', 'hard', 'Shutdown Rule', 'In the short run, a loss-making competitive firm keeps operating so long as:', 'Price ≥ Average Variable Cost (P ≥ AVC)', ['Price < AVC', 'Fixed Cost = 0', 'MR = 0'], 'Covering variable costs leaves some contribution toward unavoidable fixed costs.'],
    ['syl-ibass-economics-194', 'Theory of Costs and Revenue', 'hard', 'MC & AC Intersection', 'Marginal Cost (MC) always cuts Average Total Cost (ATC) at:', 'Minimum ATC', ['Maximum ATC', 'Zero output', 'Break-even revenue'], 'When marginal addition < average, average falls; when > average, average rises.'],
    ['syl-ibass-economics-194', 'Theory of Costs and Revenue', 'hard', 'Diseconomies of Scale', 'What bends the Long-Run Average Cost curve upward at giant firm sizes?', 'Administrative complexity, slow coordination, and communication bottlenecks', ['Higher bulk raw-material discounts', 'Zero fixed costs', 'Lower machine friction'], 'Managerial diseconomies outweigh earlier technical savings.'],
    ['syl-ibass-economics-194', 'Theory of Costs and Revenue', 'easy', 'Fixed Cost Examples', 'Factory lease rent and annual building insurance remain invariant with output in the short run as:', 'Fixed costs', ['Variable costs', 'Marginal costs', 'External costs'], 'Obligations exist even when production pauses temporarily.'],

    ['syl-ibass-economics-195', 'Market Structures', 'hard', 'Perfect Competition LR', 'Free entry and exit force perfectly competitive firms to earn only ____ in the long run.', 'Normal profit (P = min LRAC)', ['Supernormal monopoly rent forever', 'Chronic losses', 'Zero revenue'], 'Economic profit invites new entrants until price settles at min LRAC.'],
    ['syl-ibass-economics-195', 'Market Structures', 'hard', 'Kinked Demand Model', 'Sweezy’s kinked demand curve explains rigid oligopoly prices because rivals:', 'Match price cuts promptly yet ignore price hikes', ['Sign legal cartels openly', 'Sell undifferentiated farm crops', 'Exit immediately'], 'Asymmetric competitor reactions punish unilateral price moves.'],
    ['syl-ibass-economics-195', 'Market Structures', 'hard', 'Price Discrimination', 'Charging lower airfares to leisure travellers than business flyers requires differing segment elasticities plus:', 'Ability to prevent low-price ticket resale between groups', ['Perfect competition', 'Zero marginal cost always', 'Equal elasticities'], 'Without market separation, arbitrage collapses tiered pricing.'],
    ['syl-ibass-economics-195', 'Market Structures', 'medium', 'Monopolistic Competition', 'Restaurants, salons, and bottled-water brands typify monopolistic competition featuring:', 'Many sellers, low entry barriers, and non-price product differentiation', ['Single statutory seller', 'Identical undifferentiated goods', 'Only two firms'], 'Branding creates slight downward demand slope without blocking long-run entry.'],

    ['syl-ibass-economics-196', 'National Income', 'hard', 'Real vs Nominal GDP', 'Rising Nominal GDP alongside 35% inflation can conceal:', 'Flat or shrinking Real GDP (actual physical output)', ['Zero exports', 'Automatic wage gains', 'Falling prices'], 'GDP Deflator strips inflation out of nominal totals.'],
    ['syl-ibass-economics-196', 'National Income', 'medium', 'Double Counting', 'National accounts sum strictly final goods or stage-by-stage ____ to prevent double counting.', 'Value added', ['Gross sales turnover', 'Total bank loans', 'Tariff revenues'], 'Summing value added avoids counting wheat inside both flour and bread.'],
    ['syl-ibass-economics-196', 'National Income', 'hard', 'Circular Flow Equilibrium', 'In an open economy with government, macroeconomic equilibrium requires total leakages (S + T + M) to equal:', 'Total injections (I + G + X)', ['C + S + T', 'Zero', 'W + R + P'], 'Balanced withdrawals and injections keep aggregate expenditure steady.'],
    ['syl-ibass-economics-196', 'National Income', 'medium', 'GDP Exclusions', 'Which is excluded from current-year GDP calculations?', 'Pure pension transfers and resale of 5-year-old used cars', ['New bridge construction', 'Hospital nursing wages', 'Fresh bakery bread'], 'Only newly produced current goods and services count.'],

    ['syl-ibass-economics-197', 'Money and Inflation', 'hard', 'Fisher MV = PT', 'Holding velocity V and full-employment transactions T steady, doubling money supply M causes prices P to:', 'Double proportionally', ['Halve', 'Stay constant', 'Drop to zero'], 'Too much money chasing fixed goods drives proportional inflation.'],
    ['syl-ibass-economics-197', 'Money and Inflation', 'hard', 'Cost-Push Stagflation', 'Diesel price spikes and electricity tariff jumps without output growth trigger:', 'Cost-push inflation alongside output contraction (stagflation)', ['Demand-pull boom', 'Deflationary growth', 'Zero unemployment'], 'Adverse supply shocks push prices up while squeezing production.'],
    ['syl-ibass-economics-197', 'Money and Inflation', 'medium', 'Money Failure in Hyperinflation', 'Rapid loss of purchasing power destroys money’s function primarily as a:', 'Store of value and standard of deferred payment', ['Lightweight coin', 'Printed paper', 'Recognizable note'], 'Citizens flee rapidly depreciating cash into foreign currency or land.'],
    ['syl-ibass-economics-197', 'Money and Inflation', 'hard', 'Keynesian Money Demand', 'Keynes’s speculative demand for holding idle cash varies ____ with the nominal interest rate.', 'Inversely', ['Directly proportionally', 'Randomly unrelated', 'Logarithmically positively'], 'Low interest rates reduce opportunity cost of holding liquid cash.'],

    ['syl-ibass-economics-198', 'Financial Institutions', 'hard', 'CBN Contractionary OMO', 'To mop up excess banking liquidity during inflation, CBN:', 'Sells Treasury/OMO bills and raises the Monetary Policy Rate (MPR)', ['Buys Treasury bills and cuts MPR', 'Cuts CRR to zero', 'Prints ministry advances'], 'Selling bills drains bank reserves and dampens credit expansion.'],
    ['syl-ibass-economics-198', 'Financial Institutions', 'medium', 'Money vs Capital Market', '91-day Treasury bills trade on the ____ market; 10-year equities/bonds trade on the ____ market.', 'Money; capital', ['Capital; money', 'Retail; wholesale', 'Commodity; spot'], 'Instrument maturity distinguishes short-term liquidity from long-term capital.'],
    ['syl-ibass-economics-198', 'Financial Institutions', 'hard', 'Merchant Banks', 'Unlike retail high-street commercial banks, merchant/investment banks focus on:', 'Underwriting share issues, M&A advisory, and wholesale corporate finance', ['Petty roadside ATM cash', 'Printing legal currency', 'Farm extension'], 'Wholesale capital structuring defines investment banking.'],
    ['syl-ibass-economics-198', 'Financial Institutions', 'easy', 'Lender of Last Resort', 'A Central Bank averts contagious panic during temporary bank liquidity squeezes by acting as:', 'Lender of last resort', ['Tax tribunal', 'Stockbroker', 'Customs agent'], 'Emergency collateralized lending stabilizes payment confidence.'],

    ['syl-ibass-economics-199', 'Public Finances', 'hard', 'Tax Incidence Rule', 'When demand is highly inelastic and supply is elastic, most of a per-unit excise tax falls on:', 'Consumers via higher retail prices', ['Producers exclusively', 'Foreign donors', 'Commercial banks'], 'The more inelastic side bears greater incidence.'],
    ['syl-ibass-economics-199', 'Public Finances', 'hard', 'Crowding Out', 'Excessive domestic treasury borrowing by government can squeeze private factory investment via:', 'Higher interest rates and absorbed domestic credit ("crowding out")', ['Instant export subsidies', 'Free factory credit', 'Zero inflation'], 'Fiscal deficits compete with firms for finite private savings.'],
    ['syl-ibass-economics-199', 'Public Finances', 'medium', 'Automatic Stabilizers', 'Progressive PAYE income tax brackets cushion downturns automatically because:', 'Falling recessions incomes drop households into lower effective tax rates immediately', ['Congress passes daily tax cuts', 'Taxes double in slumps', 'Tariffs drop to zero'], 'Built-in fiscal shock absorbers stabilize disposable demand.'],
    ['syl-ibass-economics-199', 'Public Finances', 'hard', 'Smith Tax Canons', 'Which quartet summarizes Adam Smith’s classic principles of sound taxation?', 'Equity, Certainty, Convenience, and Economy', ['Secrecy, Complexity, Arbitrariness, and Speed', 'Tariffs, Quotas, Grants, and Loans', 'Profits, Wages, Rent, and Interest'], 'Fair transparent collection minimizes evasion and compliance waste.'],

    ['syl-ibass-economics-200', 'Economic Growth and Development', 'hard', 'Growth vs Development', 'Enclave oil-GDP booms fail to yield broad Economic Development if:', 'Poverty, unemployment, illiteracy, and infant mortality stay high alongside wide inequality', ['Manufacturing doubles', 'Life expectancy jumps 20 years', 'Real wages rise broadly'], 'True development transforms institutions and human capabilities.'],
    ['syl-ibass-economics-200', 'Economic Growth and Development', 'medium', 'Human Capital', 'Public spending on technical training and maternal nutrition boosts long-run GDP via:', 'Higher labour productivity and human capital returns', ['Immediate forex hoarding', 'Zero depreciation', 'Higher birth rates only'], 'Healthy skilled workers utilize modern technology far better.'],
    ['syl-ibass-economics-200', 'Economic Growth and Development', 'hard', 'Nurkse Vicious Circle', 'Breaking Nurkse’s low-saving / low-investment poverty circle typically requires:', 'Productive infrastructure, human capital investment, credit mobilization, and stable institutions', ['Halving literacy', 'Abolishing banks', 'Banning trade'], 'Raising productivity expands surplus for sustained domestic capital accumulation.'],
    ['syl-ibass-economics-200', 'Economic Growth and Development', 'medium', 'Rostow Take-Off', 'W.W. Rostow’s "Take-Off" stage marks transition to self-sustaining compound growth driven by:', 'Net productive investment exceeding ~10% of national income and dynamic leading industries', ['Subsistence barter', 'Zero exports', 'Banning factories'], 'Industrial structural shifts sustain rising per-capita income.'],

    ['syl-ibass-economics-201', 'Agriculture in Nigeria', 'medium', 'Smallholder Credit Gap', 'Commercial banks hesitate to lend directly to scattered smallholders mainly because of:', 'Insecure informal land titles, weather risk, and high monitoring costs on tiny loans', ['Law forbidding farm loans', 'Zero crop demand in cities', 'Farmers rejecting Naira'], 'Group lending and NIRSAL guarantees mitigate collateral barriers.'],
    ['syl-ibass-economics-201', 'Agriculture in Nigeria', 'hard', 'Commodity Marketing Boards', 'Pre-1986 Nigerian commodity marketing boards undermined cash-crop replanting largely because:', 'Paying producers well below export prices acted as an implicit tax discouraging maintenance', ['They paid growers 200% of world price', 'They abolished cocoa research', 'They imported local yams'], 'Market liberalization must balance price stability against producer incentives.'],
    ['syl-ibass-economics-201', 'Agriculture in Nigeria', 'easy', 'Post-Harvest Storage', 'Investing in rural silos and cold-chain trucks benefits farmers and consumers by:', 'Cutting 30–40% spoilage losses and smoothing lean-season price spikes', ['Raising food rot', 'Halting urban deliveries', 'Doubling fertilizer cost'], 'Loss reduction raises effective food supply without extra deforestation.'],
    ['syl-ibass-economics-201', 'Agriculture in Nigeria', 'medium', 'Land Use Act Limit', 'Delays and high fees securing formal Certificates of Occupancy under the 1978 Land Use Act restrict farms mainly by:', 'Preventing smallholders from pledging titled farmland as formal bank mortgage collateral', ['Banning maize cultivation', 'Abolishing rural markets', 'Giving land free to airlines'], 'Streamlined land titling unlocks rural credit.'],

    ['syl-ibass-economics-202', 'Industry and Industrializations', 'hard', 'ISI vs EOI Strategy', 'Why did export-oriented Asian industrializers outpace purely inward import-substitution (ISI) regimes?', 'Global export rivalry forced efficiency and scale far beyond narrow protected home markets', ['ISI banned tariffs', 'EOI forbade private factories', 'Asia lacked rivers'], 'Unchecked permanent tariff walls shelter sluggish monopolies.'],
    ['syl-ibass-economics-202', 'Industry and Industrializations', 'medium', 'Industrial Localization', 'Aba footwear clusters thrive despite tight space thanks to external economies including:', 'Pooled specialized leather artisans, nearby machine mechanics, and wholesale buyer hubs', ['Zero road links', 'Higher urban power blackouts', 'Mandatory state ownership'], 'Geographic clustering lowers transaction and training costs.'],
    ['syl-ibass-economics-202', 'Industry and Industrializations', 'hard', 'Backward vs Forward Linkage', 'A cassava-starch plant buying tubers locally creates ____ linkage; supplying modified starch to local paper mills creates ____ linkage.', 'Backward; forward', ['Forward; backward', 'Horizontal; external', 'Indirect; fiscal'], 'Dense inter-industry linkages multiply domestic value added.'],
    ['syl-ibass-economics-202', 'Industry and Industrializations', 'medium', 'SME Contribution', 'Labour-intensive SMEs anchor Nigeria’s non-oil job creation by:', 'Creating more jobs per unit capital invested and using higher local raw-material content', ['Operating tax-exempt monopolies', 'Serving solely foreign diplomats', 'Requiring billion-dollar ports'], 'Supporting SMEs with reliable grid power boosts broad employment.'],

    ['syl-ibass-economics-203', 'Natural Resources and the Nigerian Economy', 'hard', 'Dutch Disease', 'How did surging 1970s crude revenues hurt Nigerian agricultural exports?', 'Real exchange rate appreciation and urban construction booms starved cash crops of price competitiveness and rural youth labour', ['Crude physically flooded Kano farms', 'OPEC outlawed groundnuts', 'Cocoa trees stopped growing globally'], 'Diversification stabilizes non-oil export competitiveness.'],
    ['syl-ibass-economics-203', 'Natural Resources and the Nigerian Economy', 'medium', 'Value Addition Refining', 'Refining crude locally into fuels and petrochemicals benefits Nigeria more than exporting raw crude by:', 'Retaining processing margins, skilled jobs, and industrial plastic/fertilizer feedstocks domestically', ['Making crude burn hotter abroad', 'Stopping all agricultural exports', 'Raising petrol import bills'], 'Downstream industrialization insulates external balances.'],
    ['syl-ibass-economics-203', 'Natural Resources and the Nigerian Economy', 'hard', 'NSIA Stabilization', 'Sovereign wealth stabilization accounts guard oil budgets by:', 'Saving above-benchmark boom revenues externally to cushion downturns rather than spending pro-cyclically', ['Funding instant consumption booms', 'Printing unbacked paper currency', 'Closing oil wells in booms'], 'Fiscal rules break boom-bust austerity cycles.'],
    ['syl-ibass-economics-203', 'Natural Resources and the Nigerian Economy', 'easy', 'Local Content Policy', 'Nigeria’s 2010 Oil & Gas Local Content Act increases domestic value retention by:', 'Mandating preference for qualified Nigerian engineers, fabrication yards, and local services in petroleum contracts', ['Banning safety inspections', 'Exporting all Nigerian engineers', 'Closing offshore fields'], 'Domestic supply-chain participation keeps service fees onshore.'],

    ['syl-ibass-economics-204', 'Business Organizations', 'medium', 'PLC vs Ltd', 'What financing privilege belongs to Public Limited Companies (PLCs) on the NGX over Private Limited Companies?', 'Offering shares publicly and broad secondary-market liquidity', ['Unlimited shareholder liability', 'Exemption from corporate income tax', 'Single owner maximum'], 'Public equity markets mobilize vast long-term industrial capital.'],
    ['syl-ibass-economics-204', 'Business Organizations', 'easy', 'Cooperative Surplus', 'Member cooperatives share annual net surpluses primarily via:', 'Patronage refunds tied to members’ trading volume alongside democratic one-member-one-vote control', ['Speculative stock buybacks', 'Weighted shareholdings', 'Fixed bond interest'], 'Cooperatives serve member welfare rather than external speculators.'],
    ['syl-ibass-economics-204', 'Business Organizations', 'hard', 'Debentures vs Shares', 'If a limited company enters liquidation, which investors rank AHEAD of ordinary shareholders for repayment?', 'Secured bond/debenture creditors (followed by preference holders)', ['Ordinary common equity holders first', 'Marketing advertisers only', 'Share speculators'], 'Higher creditor priority corresponds to fixed capped interest rather than equity upside.'],
    ['syl-ibass-economics-204', 'Business Organizations', 'easy', 'Sole Proprietorship Risk', 'Putting personal house/savings at risk for shop debts illustrates:', 'Unlimited liability', ['Perpetual succession', 'Double taxation', 'Corporate veil'], 'Unincorporated owners bear full legal debt responsibility.'],

    ['syl-ibass-economics-205', 'Populations', 'hard', 'Demographic Transition', 'Rapid mortality decline (via vaccines/clean water) while birth rates stay temporarily high produces:', 'Stage 2 population explosion with a broad youthful base', ['Negative population growth', 'Stage 4 aging decline', 'Stable Malthusian famine'], 'Female schooling and urban jobs later pull fertility down in Stage 3.'],
    ['syl-ibass-economics-205', 'Populations', 'medium', 'Optimum Population', 'Per-capita real income peaks when population matches capital and technology at:', 'Optimum population', ['Maximum physical overcrowding', 'Zero births', 'Under-population'], 'Deviating either below or above optimum lowers average productivity.'],
    ['syl-ibass-economics-205', 'Populations', 'hard', 'Brain Drain Trade-Off', 'Skilled emigration costs home budgets subsidized training and clinical capacity, though mitigated partly by:', 'Steady diaspora foreign-exchange remittances and knowledge transfer', ['Higher tariffs on rice', 'Closing medical schools', 'Lower literacy'], 'Retention requires competitive domestic research and career ecosystems.'],
    ['syl-ibass-economics-205', 'Populations', 'easy', 'Migration Causes', 'Lack of rural clinics/jobs paired with city wage hopes drives:', 'Rural-urban migration', ['Counter-urbanization', 'Zero urbanization', 'Agricultural glut'], 'Rural agri-hubs balance spatial population distribution.'],

    ['syl-ibass-economics-206', 'International Trades', 'hard', 'J-Curve Effect', 'Why can currency depreciation worsen the trade deficit briefly before improving it?', 'Existing contracts raise local-currency import costs faster than export/import quantities adjust', ['Foreigners stop buying exports forever', 'Tariffs double overnight', 'Domestic goods turn toxic'], 'Price effects lead volume responses across trade contracts.'],
    ['syl-ibass-economics-206', 'International Trades', 'hard', 'Infant Industry Protection', 'Temporary tariffs on nascent domestic manufacturing succeed economically ONLY when:', 'Productivity scales up behind time-bound protection until firms compete globally without permanent crutches', ['Permanent monopolies neglect quality forever', 'Consumers lose access for a century', 'All imports stay banned permanently'], 'Sunset schedules discipline learning efficiency.'],
    ['syl-ibass-economics-206', 'International Trades', 'easy', 'Tariff vs Quota', 'A direct fiscal benefit favouring import tariffs over import quotas is:', 'Tariff revenues enter the public Treasury rather than creating windfall rents for private licence holders', ['Tariffs raise imports free', 'Quotas eliminate smuggling automatically', 'Both halve government revenue'], 'Price-based customs duties preserve transparency.'],
    ['syl-ibass-economics-206', 'International Trades', 'hard', 'Devaluation vs Depreciation', 'Official reduction of a pegged currency’s parity is ____, whereas market-driven weakening under a float is ____.', 'Devaluation; depreciation', ['Depreciation; devaluation', 'Inflation; deflation', 'Appreciation; revaluation'], 'Exchange-rate system mechanics separate policy action from market shift.'],

    ['syl-ibass-economics-207', 'International Economic Organizations', 'hard', 'IMF vs World Bank', 'Compare short-run Balance-of-Payments stabilization vs multi-decade infrastructure lending:', 'IMF handles BOP liquidity/macro stability; World Bank funds long-term development projects', ['World Bank prints Naira; IMF runs ports', 'Both finance only oil rigs', 'IMF builds primary schools solely'], 'Twin global institutions serve distinct time horizons.'],
    ['syl-ibass-economics-207', 'International Economic Organizations', 'medium', 'AfDB Mandate', 'African Development Bank prioritizes:', 'Cross-border regional infrastructure, energy access, and inclusive African industrialization', ['European farm subsidies', 'G7 interest rates', 'Asian naval fleets'], 'Bridging continental transport and power unlocks AfCFTA gains.'],
    ['syl-ibass-economics-207', 'International Economic Organizations', 'medium', 'Eco Currency Hurdles', 'Repeated delays launching ECOWAS’s "Eco" single currency stem mainly from:', 'Member failures to sustain low inflation, fiscal deficit ceilings (<3% GDP), and adequate forex reserves simultaneously', ['Lack of printing presses', 'Identical export mixes', 'Ban on banks'], 'Premature monetary union without macro convergence risks asymmetric shocks.'],
    ['syl-ibass-economics-207', 'International Economic Organizations', 'easy', 'WTO Non-Discrimination', 'Under WTO’s Most-Favoured-Nation (MFN) rule, tariff concessions granted to one trading partner must normally:', 'Extend equally to all other WTO members (outside registered FTAs/customs unions)', ['Apply strictly to oil exporters', 'Exclude developing nations', 'Expire every Friday'], 'Multilateral non-discrimination stabilizes global trade rules.'],

    ['syl-ibass-economics-208', '23. Factors of Production and their Theoriess', 'hard', 'Economic Rent', 'Earnings accruing to perfectly inelastic urban land above minimum transfer earnings represent:', 'Pure economic rent', ['Variable cost', 'Quasi-interest', 'Implicit wage'], 'Demand alone sets pure land rent because supply cannot expand.'],
    ['syl-ibass-economics-208', '23. Factors of Production and their Theoriess', 'hard', 'MRP Hiring Rule', 'A competitive firm hires workers up to the point where:', 'Wage W = Marginal Revenue Product (MP_L × P)', ['MP_L is at absolute peak', 'Average cost is zero', 'Total output drops negative'], 'Hiring stops once the extra worker costs more than the extra revenue generated.'],
    ['syl-ibass-economics-208', '23. Factors of Production and their Theoriess', 'medium', 'Backward-Bending Supply', 'High hourly wages can induce fewer individual work hours when:', 'Income effect (buying extra leisure) outweighs the substitution effect of higher hourly wages', ['Wages turn negative', 'Leisure loses value', 'Taxes hit 100%'], 'Leisure acts as a normal good at affluent income brackets.'],
    ['syl-ibass-economics-208', '23. Factors of Production and their Theoriess', 'hard', 'Real vs Nominal Wage', 'If nominal pay rises 15% while inflation runs 25%, real purchasing-power wages:', 'Decrease significantly', ['Rise 15%', 'Double', 'Remain unaffected'], 'Inflation erodes nominal raises whenever CPI outpaces pay growth.'],
  ];
  for (const [syl, sylTitle, diff, topic, q, ans, wrongs, exp] of concepts) {
    pushEco(syl, sylTitle, topic, diff, q, ans, wrongs, exp);
  }

  // Add 100 more crisp micro/macro/finance quantitative & applied Economics drills across 185..208 so Economics safely reaches ~420+!
  for (let i = 0; i < 12; i++) {
    const q = 5 + i;
    const p = 100 - 4 * q;
    const tr = p * q;
    const trNext = (100 - 4 * (q + 1)) * (q + 1);
    const mr = trNext - tr;
    pushEco(
      'syl-ibass-economics-194',
      'Theory of Costs and Revenue',
      'Total & Marginal Revenue',
      i < 3 ? 'easy' : 'hard',
      `A monopolist faces inverse demand P = 100 - 4Q. Calculate Total Revenue at Q = ${q} and the Marginal Revenue gained moving from Q = ${q} to Q = ${q + 1}.`,
      `TR = ₦${tr}, MR = ₦${mr}`,
      [`TR = ₦${p}, MR = ₦${p - 4}`, `TR = ₦${trNext}, MR = ₦${mr + 8}`, `TR = ₦${tr}, MR = ₦${p}`],
      `At Q=${q}, P=${p}, TR=${tr}. At Q=${q + 1}, P=${100 - 4 * (q + 1)}, TR=${trNext}. MR = ${trNext} - ${tr} = ₦${mr}.`,
    );
  }
  for (let i = 0; i < 8; i++) {
    const mpL = 20 + i * 4;
    const pOut = 5 + i;
    const mrp = mpL * pOut;
    pushEco(
      'syl-ibass-economics-208',
      '23. Factors of Production and their Theoriess',
      'MRP Calculation',
      'medium',
      `An extra garment worker adds ${mpL} shirts/day sold in a competitive market at ₦${pOut} per shirt. Calculate Marginal Revenue Product of Labour (MRP_L).`,
      `₦${mrp}/day`,
      [`₦${mpL + pOut}/day`, `₦${mrp * 2}/day`, `₦${fmtNum(mpL / pOut, 1)}/day`],
      `MRP_L = MP_L × P = ${mpL} × ₦${pOut} = ₦${mrp}/day.`,
    );
  }

  // Final 75 applied micro/macro/Nigerian economy drills evenly distributed across 185..208
  const final75: Array<[string, string, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['syl-ibass-economics-185', '1. Economics as a science', 'easy', 'Opportunity Cost', 'Choosing to build a federal highway instead of three regional hospitals with the same ₦50b budget makes the three hospitals the highway’s:', 'Opportunity cost (real cost)', ['Accounting depreciation', 'Sunk fixed cost', 'Money price'], 'True economic sacrifice is the highest-valued forgone alternative.'],
    ['syl-ibass-economics-186', '2. Economic Systemss', 'medium', 'Public Goods Dilemma', 'Why do private profit-driven markets fail to supply street lighting and national defence efficiently without taxation?', 'Non-excludability creates free-riders who refuse to pay, while non-rivalry means marginal user cost is zero', ['Streetlights cannot hold bulbs', 'Companies hate profits', 'Soldiers work free'], 'Collective public goods warrant public tax finance.'],
    ['syl-ibass-economics-187', '3. Methods and Tools of Economic Analysiss', 'medium', 'Flow vs Stock Variable', 'Annual GDP, monthly salary, and quarterly exports are ____ variables (measured per unit time), whereas central bank forex reserves and warehouse inventory on Dec 31 are ____ variables.', 'Flow; stock', ['Stock; flow', 'Nominal; real', 'Marginal; average'], 'Time-interval rates vs point-in-time snapshots prevent balance-sheet confusion.'],
    ['syl-ibass-economics-188', '4. The Theory of Demand', 'easy', 'Exceptional Demand (Ostentatious)', 'Gold watches and rare paintings bought partly to signal social exclusivity exemplify:', 'Veblen / ostentatious prestige goods', ['Giffen subsistence goods', 'Complementary inputs', 'Inferior staples'], 'Conspicuous status appeal bends luxury prestige curves upward over select ranges.'],
    ['syl-ibass-economics-189', 'elasticity and their measurement -', 'hard', 'Elasticity of Supply Time Factor', 'Momentary market period supply (fresh fish landed today) is nearly vertical (PES ≈ 0), whereas long-run supply is highly elastic because:', 'Existing boats/trawlers and new entrants have time to scale capacity and technology fully', ['Fish swim faster later', 'Demand disappears', 'Prices fall to zero'], 'Adjustment flexibility rises sharply from momentary → short run → long run.'],
    ['syl-ibass-economics-190', 'The Theory of Consumer Behaviour', 'hard', 'Consumer Surplus', 'If Ayo is willing to pay up to ₦1,500 for an iced water bottle on a hot exam day yet buys it at market price ₦400, his consumer surplus equals:', '₦1,100', ['₦1,900', '₦400', '₦750'], 'Consumer surplus = max willingness to pay - actual market price = ₦1,500 - ₦400 = ₦1,100.'],
    ['syl-ibass-economics-191', '6. The Theory of Supply', 'medium', 'Expectations & Supply', 'If cassava farmers expect garri prices to triple next month, current spot supply this week typically:', 'Contracts (shifts leftward) as farmers hold harvest in storage awaiting higher future returns', ['Doubles immediately', 'Drops prices today to zero', 'Turns vertical permanently'], 'Intertemporal arbitrage links storage expectations to current spot supply.'],
    ['syl-ibass-economics-192', 'The Theory of Price Determination', 'hard', 'Simultaneous Demand & Supply Shift', 'If BOTH demand and supply for rice shift rightward simultaneously (income rises while better seeds boost harvest), equilibrium quantity ____ while equilibrium price ____.', 'Definitely rises; is indeterminate without knowing shift magnitudes', ['Definitely falls; definitely rises', 'Is indeterminate; definitely rises', 'Stays unchanged; doubles'], 'Direction of price depends on whether demand surge outpaces supply expansion.'],
    ['syl-ibass-economics-193', 'The Theory of Production', 'medium', 'Internal vs External Economies', 'Quantity discounts won by one giant cement plant illustrate ____ economies of scale; shared vocational colleges serving an entire textile district illustrate ____ economies.', 'Internal; external', ['External; internal', 'Fixed; variable', 'Marginal; diminishing'], 'Firm-level size savings vs industry-agglomeration spillovers.'],
    ['syl-ibass-economics-194', 'Theory of Costs and Revenue', 'medium', 'Sunk Cost Fallacy', 'An unrecoverable ₦50m paid last year for obsolete research should NOT sway today’s launch decision because rational decisions weigh only:', 'Marginal future revenues against future avoidable incremental costs', ['Historical sunk outlays', 'Past mistakes forever', 'Total fixed leases'], 'Bygones are bygones in forward-looking marginal choice.'],
    ['syl-ibass-economics-195', 'Market Structures', 'hard', 'Natural Monopoly', 'When declining Long-Run Average Cost persists across the ENTIRE national market demand (water mains, electricity grid), allowing two competing networks would:', 'Duplicate massive fixed pipes/lines and raise average cost per household above a single regulated utility', ['Cut fixed costs by half', 'Eliminate cables', 'Create perfect competition'], 'Subadditive cost curves define natural monopolies.'],
    ['syl-ibass-economics-196', 'National Income', 'hard', 'GDP vs Green NNP', 'Why do environmental economists advocate Net National Product adjusted for resource depletion ("Green GDP")?', 'Conventional GDP counts logging and oil extraction as positive output without subtracting exhausted soil, forest, or mineral capital depreciation', ['Forests add zero value', 'Factories produce only clean air', 'Green GDP multiplies inflation'], 'Accounting for natural capital exhaustion measures sustainable income accurately.'],
    ['syl-ibass-economics-197', 'Money and Inflation', 'medium', 'Phillips Curve Trade-Off', 'A.W. Phillips originally observed an empirical short-run inverse trade-off between:', 'Wage/price inflation and the unemployment rate', ['Imports and tariffs', 'Tax rates and savings', 'GDP and population'], 'Tight labour markets bid wages up, whereas stagflation shifts the short-run Phillips curve outward.'],
    ['syl-ibass-economics-198', 'Financial Institutions', 'medium', 'Capital Market Function', 'Why does an active secondary stock market (NGX) still boost primary capital formation even though share resales go between investors?', 'Easy liquidity reassures primary IPO buyers they can exit anytime for cash without waiting decades, lowering equity cost for new factories', ['Secondary buyers send money directly to old machines', 'Stock markets print Naira', 'Dividends never vary'], 'Secondary liquidity unlocks primary long-term equity financing.'],
    ['syl-ibass-economics-199', 'Public Finances', 'hard', 'Laffer Curve Insight', 'Arthur Laffer’s tax-revenue curve warns governments that pushing marginal income tax rates toward punitive 90% extremes can:', 'Shrink total tax collections by crushing work effort, driving capital abroad, and expanding tax evasion', ['Double treasury revenue forever', 'Eliminate all smuggling', 'Guarantee zero deficits'], 'Moderate broad-based rates often outperform confiscatory punitive rates.'],
    ['syl-ibass-economics-200', 'Economic Growth and Development', 'hard', 'Solow Growth Insight', 'In Robert Solow’s growth model, pure capital accumulation alone runs into diminishing returns eventually, making sustained long-run growth in GDP per worker depend decisively on:', 'Exogenous total-factor productivity / technological innovation', ['Doubling birth rates endlessly', 'Cutting education budgets', 'Banning machinery'], 'Knowledge and institutional innovation defeat capital diminishing returns.'],
    ['syl-ibass-economics-201', 'Agriculture in Nigeria', 'easy', 'Agricultural Diversification', 'Shifting Nigerian farms beyond raw cocoa/cassava into value-added chocolate, starch, and cold-chain horticulture tackles:', 'Low rural farm incomes, seasonal price crashes, and raw import bills simultaneously', ['Land fertility destruction', 'Excess farmer wealth', 'Zero food exports'], 'Agro-processing bridges farm productivity and industrial employment.'],
    ['syl-ibass-economics-202', 'Industry and Industrializations', 'medium', 'Industrial Estates Benefit', 'Dedicated industrial parks with gas-fired captive power, water treatment, and rail spurs accelerate manufacturing by:', 'Slashing heavy shared utility and land-title bottlenecks for clustered factories', ['Charging higher electricity rates', 'Banning SMEs', 'Replacing raw inputs'], 'Plug-and-play industrial infrastructure lowers entry overhead.'],
    ['syl-ibass-economics-203', 'Natural Resources and the Nigerian Economy', 'medium', 'Gas Flaring Cost', 'Flaring associated natural gas during crude extraction wastes economic potential because captured gas could instead power:', 'Gas-to-power electricity turbines, domestic LPG cooking cylinders, and urea fertilizer/petrochemical plants', ['Hydroelectric dams', 'Windmills', 'Solar batteries'], 'Penalties plus flare-commercialization markets monetize stranded energy while cutting emissions.'],
    ['syl-ibass-economics-204', 'Business Organizations', 'medium', 'Separation of Ownership & Control', 'In dispersed giant PLCs, salaried CEOs pursuing lavish perks rather than maximum shareholder dividends illustrate the:', 'Principal-agent problem', ['Law of diminishing returns', 'Fisher equation', 'Giffen paradox'], 'Independent audits, performance stock, and shareholder voting realign corporate governance.'],
    ['syl-ibass-economics-205', 'Populations', 'medium', 'Demographic Dividend Window', 'When falling fertility shifts Nigeria’s age pyramid from heavy child dependency toward a large healthy educated working-age cohort (15–64), rapid growth can follow via the:', 'Demographic dividend (provided jobs and skills match the youth surge)', ['Demographic curse automatically', 'Malthusian famine', 'Aging pension collapse'], 'Without jobs and schooling, youth bulges risk social strain instead.'],
    ['syl-ibass-economics-206', 'International Trades', 'medium', 'Marshall-Lerner Condition', 'Currency depreciation successfully improves a country’s trade balance over the medium run only if:', 'The sum of export and import demand price elasticities exceeds 1 (|PED_X| + |PED_M| > 1)', ['Both elasticities equal zero', 'Imports stay completely inelastic', 'World trade halts'], 'Sufficient volume responsiveness must offset higher local import unit costs.'],
    ['syl-ibass-economics-207', 'International Economic Organizations', 'easy', 'OPEC Production Quotas', 'OPEC countries sometimes face internal cheating on production quotas because individually:', 'Each small member gains bonus revenue from quietly selling extra barrels at the high cartel-supported world price', ['OPEC forbids oil sales', 'Oil spoils in two days underground', 'Demand for petrol is infinite'], 'Classic cartel prisoner’s dilemma tests quota discipline.'],
    ['syl-ibass-economics-208', '23. Factors of Production and their Theoriess', 'easy', 'Interest Rate & Loanable Funds', 'Equilibrium real interest rate in loanable funds markets equates household/business ____ with corporate/public ____.', 'Saving supply; investment borrowing demand', ['Imports; exports', 'Cash taxes; excise stamps', 'Wages; rents'], 'Real interest coordinates intertemporal thrift and capital formation.'],
  ];
  for (const [syl, sylTitle, diff, topic, q, ans, wrongs, exp] of final75) {
    pushEco(syl, sylTitle, topic, diff, q, ans, wrongs, exp);
  }

  // Add 36 more crisp Economics equilibrium/elasticity/GDP/multiplier variants so total new >= 325!
  for (let k = 1; k <= 12; k++) {
    const baseY = 1000 * k;
    const taxRate = 0.2;
    const mpc = 0.75;
    const kTax = 1 / (1 - mpc * (1 - taxRate)); // 1 / (1 - 0.6) = 2.5
    const dG = 100 * k;
    pushEco(
      'syl-ibass-economics-196',
      'National Income',
      'Multiplier with Proportional Tax',
      'hard',
      `With proportional income tax rate t = 20% and MPC = 0.75 out of disposable income (initial Y = ₦${baseY}m), calculate the spending multiplier k = 1/[1 - c(1 - t)] and the income rise from ΔG = ₦${dG}m.`,
      `k = 2.5; ΔY = ₦${2.5 * dG}m`,
      [`k = 4; ΔY = ₦${4 * dG}m`, `k = 1.25; ΔY = ₦${1.25 * dG}m`, `k = 5; ΔY = ₦${5 * dG}m`],
      `1 - 0.75(1 - 0.2) = 1 - 0.6 = 0.4 => k = 1/0.4 = 2.5 => ΔY = 2.5 × ${dG} = ₦${2.5 * dG}m.`,
    );
  }
  for (let p = 1; p <= 12; p++) {
    const qty = 20 * p;
    const initP = 50 + 5 * p;
    const nextP = initP + 10;
    const nextQ = qty + (p % 2 === 0 ? 4 * p : 2 * p);
    const pctQ = ((nextQ - qty) / qty) * 100;
    const pctP = (10 / initP) * 100;
    const pes = pctQ / pctP;
    pushEco(
      'syl-ibass-economics-189',
      'elasticity and their measurement -',
      'Price Elasticity of Supply (PES)',
      p <= 3 ? 'easy' : 'medium',
      `When market price rises from ₦${initP} to ₦${nextP}, supply expands from ${qty} to ${nextQ} units. Calculate the Price Elasticity of Supply (PES).`,
      `${fmtNum(pes, 2)}`,
      [`${fmtNum(pctP / pctQ, 2)}`, `${fmtNum(pes * 2, 2)}`, `${fmtNum(pes * 0.5, 2)}`],
      `%ΔQs = ${fmtNum(pctQ, 2)}%; %ΔP = ${fmtNum(pctP, 2)}% => PES = ${fmtNum(pes, 2)}.`,
    );
  }

  // Real GDP & GDP Deflator drills (12 Qs)
  for (let d = 1; d <= 12; d++) {
    const deflator = 100 + 25 * (d % 4 + 1); // 125, 150, 175, 200
    const realGdp = 200 * d;
    const nomGdp = (realGdp * deflator) / 100;
    pushEco(
      'syl-ibass-economics-196',
      'National Income',
      'GDP Deflator & Real GDP',
      d <= 3 ? 'easy' : 'hard',
      `Nominal GDP in Year ${d} is ₦${nomGdp.toLocaleString()}b and the GDP Deflator is ${deflator} (base = 100). Calculate Real GDP.`,
      `₦${realGdp.toLocaleString()} billion`,
      [
        `₦${((nomGdp * deflator) / 100).toLocaleString()} billion`,
        `₦${(nomGdp - deflator).toLocaleString()} billion`,
        `₦${(realGdp * 2).toLocaleString()} billion`,
      ],
      `Real GDP = (Nominal GDP / GDP Deflator) × 100 = (${nomGdp}/${deflator}) × 100 = ₦${realGdp.toLocaleString()}b.`,
    );
  }

  // Per-unit excise tax shift & new equilibrium drills (12 Qs)
  for (let t = 1; t <= 12; t++) {
    const tax = 4 * t;
    const preP = 20 + 3 * t;
    const postP = preP + tax / 2;
    const postQ = 100 - 2 * postP;
    const aVal = 100;
    const cVal = aVal - 4 * preP;
    pushEco(
      'syl-ibass-economics-192',
      'The Theory of Price Determination',
      'Per-Unit Tax Incidence',
      'hard',
      `Market demand is Qd = ${aVal} - 2P and supply is Qs = ${cVal} + 2P (equilibrium P* = ₦${preP}). If government imposes a ₦${tax}/unit excise tax on sellers (Qs' = ${cVal} + 2(P - ${tax})), find the new equilibrium price paid by buyers and tax revenue.`,
      `P' = ₦${postP}; Tax Rev = ₦${tax * postQ}`,
      [
        `P' = ₦${preP + tax}; Tax Rev = ₦${tax * postQ}`,
        `P' = ₦${postP}; Tax Rev = ₦${tax * (100 - 2 * preP)}`,
        `P' = ₦${preP}; Tax Rev = ₦${tax * 10}`,
      ],
      `${aVal} - 2P = ${cVal} + 2P - ${2 * tax} => 4P = ${aVal - cVal + 2 * tax} => P' = ₦${postP}, Q' = ${postQ}, Rev = ${tax} × ${postQ} = ₦${tax * postQ}.`,
    );
  }

  // Simple & Weighted Index Number / Exchange Rate Appreciation-Depreciation (10 Qs)
  for (let x = 1; x <= 10; x++) {
    const oldRate = 400 + 50 * x;
    const newRate = oldRate + oldRate * 0.25;
    pushEco(
      'syl-ibass-economics-206',
      'International Trades',
      'Exchange Rate Arithmetic',
      x <= 2 ? 'easy' : 'medium',
      `If the Naira exchange rate shifts from ₦${oldRate}/$1 to ₦${newRate}/$1, calculate the Naira cost of a $200 machinery import before and after, and state what happened to the Naira.`,
      `Rose from ₦${(oldRate * 200).toLocaleString()} to ₦${(newRate * 200).toLocaleString()} (Naira depreciated 25% in Naira/$ quote)`,
      [
        `Fell from ₦${(newRate * 200).toLocaleString()} to ₦${(oldRate * 200).toLocaleString()} (Naira appreciated)`,
        `Rose from ₦${(oldRate * 100).toLocaleString()} to ₦${(newRate * 100).toLocaleString()} (Naira appreciated)`,
        `Unchanged at ₦${(oldRate * 200).toLocaleString()}`,
      ],
      `More Naira needed per $1 means Naira weakened/depreciated: $200 × ₦${oldRate} = ₦${(oldRate * 200).toLocaleString()} → $200 × ₦${newRate} = ₦${(newRate * 200).toLocaleString()}.`,
    );
  }

  return qs;
}

export const ECONOMICS_400_EXPANSION: SeedMockSpec[] = buildEconomics400Expansion();
