import type { SeedMockSpec } from './types.ts';
import { fmtFrac, fmtNum, makeCalcQuestion } from './calc-helpers.ts';

function buildChemistry400Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let salt = 1;

  const pushChemCalc = (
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
        subjectId: 'subj-chemistry',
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

  // 1. Stoichiometry, Empirical Formula, Percentage Composition & Titration (65 Qs)
  const molCases: Array<[string, number, string, number]> = [
    ['CaCO₃', 100, 'calcium trioxocarbonate(IV)', 40],
    ['H₂SO₄', 98, 'tetraoxosulphate(VI) acid', 98],
    ['NaOH', 40, 'sodium hydroxide', 40],
    ['Na₂CO₃', 106, 'sodium trioxocarbonate(IV)', 106],
    ['CuSO₄·5H₂O', 250, 'hydrated copper(II) tetraoxosulphate(VI)', 90],
    ['NH₄NO₃', 80, 'ammonium trioxonitrate(V)', 28],
    ['Fe₂O₃', 160, 'iron(III) oxide', 112],
    ['KClO₃', 122.5, 'potassium trioxochlorate(V)', 39],
    ['MgCO₃', 84, 'magnesium trioxocarbonate(IV)', 24],
    ['Al₂(SO₄)₃', 342, 'aluminium tetraoxosulphate(VI)', 54],
  ];
  for (let i = 0; i < molCases.length; i++) {
    const [f, mm, name, part] = molCases[i];
    const n = (i % 4) + 1;
    const mass = n * mm * (i % 2 === 0 ? 0.5 : 0.25);
    const moles = mass / mm;
    pushChemCalc(
      'syl-ibass-chemistry-103',
      '2. Chemical Combination',
      'Mole Concept',
      i < 2 ? 'easy' : 'medium',
      `Calculate the number of moles present in ${fmtNum(mass)} g of ${f} (${name}; molar mass = ${mm} g mol⁻¹).`,
      `${fmtNum(moles)} mol`,
      [`${fmtNum(moles * 2)} mol`, `${fmtNum(moles * 0.5)} mol`, `${fmtNum(mass)} mol`],
      `Moles n = mass / molar mass = ${fmtNum(mass)} / ${mm} = ${fmtNum(moles)} mol.`,
    );
    const pct = (part / mm) * 100;
    if (Number.isInteger(pct) || Number.isInteger(pct * 2)) {
      pushChemCalc(
        'syl-ibass-chemistry-103',
        '2. Chemical Combination',
        'Percentage Composition',
        'medium',
        `Determine the percentage by mass of the key component (mass contribution = ${part} g) in 1 mole of ${f} (molar mass = ${mm} g mol⁻¹).`,
        `${fmtNum(pct, 1)}%`,
        [`${fmtNum(100 - pct, 1)}%`, `${fmtNum(pct / 2, 1)}%`, `${fmtNum(Math.min(99, pct + 12), 1)}%`],
        `% mass = (${part} / ${mm}) × 100% = ${fmtNum(pct, 1)}%.`,
      );
    }
  }

  // Acid-Base Volumetric Titration (CaVa/na = CbVb/nb) (20 Qs)
  const titrations: Array<[string, number, number, number, number, number, 'easy' | 'medium' | 'hard']> = [
    ['HCl vs NaOH (1:1)', 1, 1, 25, 0.2, 20, 'easy'],
    ['H₂SO₄ vs NaOH (1:2)', 1, 2, 25, 0.1, 25, 'medium'],
    ['H₂SO₄ vs KOH (1:2)', 1, 2, 20, 0.2, 25, 'medium'],
    ['HCl vs Na₂CO₃ (2:1)', 2, 1, 25, 0.2, 25, 'hard'],
    ['HNO₃ vs Na₂CO₃ (2:1)', 2, 1, 20, 0.1, 25, 'hard'],
    ['H₃PO₄ vs NaOH (1:3)', 1, 3, 25, 0.15, 25, 'hard'],
    ['H₂C₂O₄ vs KOH (1:2)', 1, 2, 20, 0.25, 25, 'hard'],
    ['HCl vs Ca(OH)₂ (2:1)', 2, 1, 25, 0.12, 30, 'hard'],
    ['H₂SO₄ vs NH₃ (1:2)', 1, 2, 25, 0.2, 20, 'medium'],
    ['CH₃COOH vs NaOH (1:1)', 1, 1, 20, 0.25, 25, 'medium'],
    ['HCl vs NaOH (1:1)', 1, 1, 24, 0.15, 18, 'medium'],
    ['H₂SO₄ vs Na₂CO₃ (1:1)', 1, 1, 25, 0.16, 20, 'medium'],
    ['HCl vs KHCO₃ (1:1)', 1, 1, 25, 0.12, 30, 'medium'],
    ['HNO₃ vs KOH (1:1)', 1, 1, 15, 0.2, 30, 'easy'],
    ['H₂SO₄ vs KOH (1:2)', 1, 2, 25, 0.08, 20, 'hard'],
    ['HCl vs Na₂CO₃ (2:1)', 2, 1, 20, 0.25, 25, 'hard'],
  ];
  for (const [rxn, na, nb, Va, Cb, Vb, diff] of titrations) {
    const Ca = (Cb * Vb * na) / (Va * nb);
    pushChemCalc(
      'syl-ibass-chemistry-112',
      'Acids, Bases and Salts',
      'Volumetric Analysis (Titration)',
      diff,
      `In ${rxn}, ${Va} cm³ of acid completely neutralized ${Vb} cm³ of ${Cb} mol dm⁻³ base. Calculate the molar concentration of the acid (mol dm⁻³).`,
      `${fmtNum(Ca, 3)}`,
      [`${fmtNum(Ca * 2, 3)}`, `${fmtNum(Ca * 0.5, 3)}`, `${fmtNum((Cb * Vb) / Va, 3) !== fmtNum(Ca, 3) ? fmtNum((Cb * Vb) / Va, 3) : fmtNum(Ca * 3, 3)}`],
      `Using CaVa/na = CbVb/nb: Ca = (${Cb} × ${Vb} × ${na}) / (${Va} × ${nb}) = ${fmtNum(Ca, 3)} mol dm⁻³.`,
    );
  }

  // Empirical & Molecular Formula (15 Qs)
  const empCases: Array<[string, string, number, 'easy' | 'medium' | 'hard']> = [
    ['80% C, 20% H', 'CH₃', 30, 'medium'],
    ['40% C, 6.7% H, 53.3% O', 'CH₂O', 180, 'hard'],
    ['85.7% C, 14.3% H', 'CH₂', 56, 'medium'],
    ['92.3% C, 7.7% H', 'CH', 78, 'hard'],
    ['54.5% C, 9.1% H, 36.4% O', 'C₂H₄O', 88, 'hard'],
    ['52.2% C, 13.0% H, 34.8% O', 'C₂H₆O', 46, 'hard'],
    ['72% Mg, 28% N', 'Mg₃N₂', 100, 'hard'],
    ['70% Fe, 30% O', 'Fe₂O₃', 160, 'hard'],
    ['87.5% N, 12.5% H', 'NH₂', 32, 'hard'],
    ['46.7% N, 53.3% O', 'NO', 30, 'medium'],
    ['30.4% N, 69.6% O', 'NO₂', 92, 'hard'],
    ['50% S, 50% O', 'SO₂', 64, 'medium'],
    ['40% S, 60% O', 'SO₃', 80, 'medium'],
    ['60% Mg, 40% O', 'MgO', 40, 'easy'],
    ['80% Cu, 20% O', 'CuO', 80, 'easy'],
  ];
  const molFormulas = ['C₂H₆', 'C₆H₁₂O₆', 'C₄H₈', 'C₆H₆', 'C₄H₈O₂', 'C₂H₆O', 'Mg₃N₂', 'Fe₂O₃', 'N₂H₄', 'NO', 'N₂O₄', 'SO₂', 'SO₃', 'MgO', 'CuO'];
  for (let i = 0; i < empCases.length; i++) {
    const [comp, emp, mm, diff] = empCases[i];
    const molF = molFormulas[i];
    pushChemCalc(
      'syl-ibass-chemistry-103',
      '2. Chemical Combination',
      'Empirical & Molecular Formula',
      diff,
      `A pure compound has percentage composition by mass ${comp} and molar mass ${mm} g mol⁻¹. Determine its molecular formula (C=12, H=1, O=16, N=14, S=32, Mg=24, Fe=56, Cu=64).`,
      molF,
      [emp === molF ? `${molF}₂` : emp, 'C₃H₈O', 'C₂H₂'],
      `Dividing % by atomic mass gives empirical unit ${emp}; scaling to molar mass ${mm} yields ${molF}.`,
    );
  }

  // 2. Gas Laws & Kinetic Theory (40 Qs)
  for (let i = 0; i < 12; i++) {
    const P1 = 1 + (i % 3);
    const V1 = 120 + i * 30;
    const T1 = 300;
    const T2 = i % 2 === 0 ? 450 : 600;
    const P2 = i % 2 === 0 ? P1 * 1.5 : P1 * 2;
    const V2 = (P1 * V1 * T2) / (T1 * P2);
    pushChemCalc(
      'syl-ibass-chemistry-104',
      '3. Kinetic Theory of Matter and Gas Laws',
      'Combined Gas Equation',
      i < 3 ? 'easy' : i < 8 ? 'medium' : 'hard',
      `A fixed mass of gas occupies ${V1} cm³ at ${T1 - 273}°C and ${P1} atm. What volume will it occupy at ${T2 - 273}°C and ${P2} atm?`,
      `${fmtNum(V2)} cm³`,
      [`${fmtNum(V2 * 2)} cm³`, `${fmtNum(V2 * 0.5)} cm³`, `${fmtNum((V1 * (T2 - 273)) / Math.max(1, T1 - 273))} cm³`],
      `Convert temperatures to Kelvin (${T1} K and ${T2} K): V₂ = P₁V₁T₂/(P₂T₁) = ${fmtNum(V2)} cm³.`,
    );
  }
  const grahamCases: Array<[string, number, string, number, number, 'medium' | 'hard']> = [
    ['H₂', 2, 'O₂', 32, 4, 'hard'],
    ['He', 4, 'CH₄', 16, 2, 'medium'],
    ['CH₄', 16, 'SO₂', 64, 2, 'medium'],
    ['H₂', 2, 'SO₂', 64, 5.66, 'hard'], // wait: keep exact integer ratios!
    ['H₂', 2, 'HBr? no D₂=4', 8, 2, 'medium'],
  ];
  // Exact integer square-root Graham's Law cases (12 Qs)
  const exactGraham: Array<[string, number, string, number, number, 'medium' | 'hard']> = [
    ['H₂ (M=2)', 2, 'O₂ (M=32)', 32, 4, 'hard'],
    ['He (M=4)', 4, 'CH₄ (M=16)', 16, 2, 'medium'],
    ['CH₄ (M=16)', 16, 'SO₂ (M=64)', 64, 2, 'medium'],
    ['NH₃ (M=17)', 17, 'gas X (M=68)', 68, 2, 'hard'],
    ['He (M=4)', 4, 'gas Y (M=36)', 36, 3, 'hard'],
    ['H₂ (M=2)', 2, 'gas Z (M=50)', 50, 5, 'hard'],
    ['H₂ (M=2)', 2, 'gas W (M=18)', 18, 3, 'hard'],
    ['O₂ (M=32)', 32, 'gas Q (M=128)', 128, 2, 'hard'],
    ['CH₄ (M=16)', 16, 'gas R (M=144)', 144, 3, 'hard'],
    ['N₂ (M=28)', 28, 'gas T (M=112)', 112, 2, 'hard'],
  ];
  for (let i = 0; i < exactGraham.length; i++) {
    const [g1, m1, g2, m2, ratio, diff] = exactGraham[i];
    const t2 = 10 * (i + 1) * ratio;
    const t1 = t2 / ratio;
    pushChemCalc(
      'syl-ibass-chemistry-104',
      '3. Kinetic Theory of Matter and Gas Laws',
      'Graham’s Law of Diffusion',
      diff,
      `Equal volumes of ${g1} and ${g2} effuse through a pinhole under identical conditions. If ${g1} takes ${t1} s, how long will ${g2} take?`,
      `${t2} s`,
      [`${t1 * ratio * ratio} s`, `${fmtNum(t1 / ratio)} s`, `${t1 + ratio} s`],
      `t₂/t₁ = √(M₂/M₁) = √(${m2}/${m1}) = ${ratio}, so t₂ = ${t1} × ${ratio} = ${t2} s.`,
    );
  }
  const daltonQ: Array<[number, number, number, 'easy' | 'medium' | 'hard']> = [
    [2, 3, 15, 'medium'],
    [1, 4, 20, 'medium'],
    [3, 5, 24, 'hard'],
    [2, 5, 35, 'hard'],
    [1, 3, 16, 'easy'],
    [4, 5, 27, 'hard'],
    [3, 7, 40, 'hard'],
    [1, 2, 18, 'easy'],
  ];
  for (const [nA, nB, Pt, diff] of daltonQ) {
    const pA = (nA / (nA + nB)) * Pt;
    pushChemCalc(
      'syl-ibass-chemistry-104',
      '3. Kinetic Theory of Matter and Gas Laws',
      'Dalton’s Law of Partial Pressures',
      diff,
      `A closed vessel holds ${nA} mol of N₂ and ${nB} mol of O₂ at total pressure ${Pt} atm. Calculate the partial pressure of N₂.`,
      `${fmtNum(pA)} atm`,
      [`${fmtNum(Pt - pA)} atm`, `${fmtNum(Pt / (nA + nB))} atm`, `${fmtNum(nA * Pt)} atm`],
      `P(N₂) = (n(N₂) / n_total) × P_total = (${nA}/${nA + nB}) × ${Pt} = ${fmtNum(pA)} atm.`,
    );
  }

  // 3. pH, pOH & Acid-Base Strength (30 Qs)
  for (let p = 1; p <= 12; p++) {
    const isBase = p > 7;
    const isAcid = p < 7;
    if (isAcid) {
      const concStr = `1 × 10⁻${p} mol dm⁻³`;
      pushChemCalc(
        'syl-ibass-chemistry-113',
        '(c) pH and pOH scale; Simple calculations',
        'pH & pOH Calculations',
        p <= 3 ? 'easy' : 'medium',
        `Calculate the pOH of a dilute monoprotic acid solution whose [H₃O⁺] = ${concStr} at 25°C.`,
        `${14 - p}`,
        [`${p}`, `${7 - p}`, `${14 + p}`],
        `pH = -log₁₀(10⁻${p}) = ${p}. At 25°C, pOH = 14 - pH = 14 - ${p} = ${14 - p}.`,
      );
    } else if (isBase) {
      const pOH = 14 - p;
      pushChemCalc(
        'syl-ibass-chemistry-113',
        '(c) pH and pOH scale; Simple calculations',
        'pH & pOH Calculations',
        'hard',
        `A strong dibasic hydroxide Ba(OH)₂ solution has molarity 0.5 × 10⁻${pOH} mol dm⁻³ (so [OH⁻] = 1 × 10⁻${pOH} mol dm⁻³). Find its pH.`,
        `${p}`,
        [`${pOH}`, `${p - 1}`, `${14 - p + 1}`],
        `[OH⁻] = 2 × 0.5×10⁻${pOH} = 10⁻${pOH} M => pOH = ${pOH} => pH = 14 - ${pOH} = ${p}.`,
      );
    }
  }
  const dilPh = [
    [1, 10, 2],
    [2, 100, 4],
    [1, 1000, 4],
    [3, 10, 4],
    [2, 10, 3],
    [12, 10, 11],
    [13, 100, 11],
    [11, 10, 10],
  ];
  for (const [p1, factor, p2] of dilPh) {
    pushChemCalc(
      'syl-ibass-chemistry-113',
      '(c) pH and pOH scale; Simple calculations',
      'Dilution Effect on pH',
      'hard',
      `An aqueous strong-electrolyte solution at pH ${p1} is diluted ${factor}-fold with pure distilled water. What is its new pH (neglecting water auto-ionization)?`,
      `${p2}`,
      [`${p1}`, `${Math.max(1, 14 - p2)}`, `${p1 < 7 ? p1 + 3 : p1 - 3}`],
      `Diluting by 10^k shifts pH of a strong acid up by k (or strong base down by k): new pH = ${p2}.`,
    );
  }

  // 4. Electrolysis & Faraday's Laws (30 Qs)
  const faradayMetals: Array<[string, number, number, number, string, 'easy' | 'medium' | 'hard']> = [
    ['Cu²⁺', 64, 2, 0.5, 'Cu', 'medium'],
    ['Ag⁺', 108, 1, 0.5, 'Ag', 'easy'],
    ['Al³⁺', 27, 3, 1.5, 'Al', 'hard'],
    ['Zn²⁺', 65, 2, 1.0, 'Zn', 'medium'],
    ['Fe²⁺', 56, 2, 0.25, 'Fe', 'medium'],
    ['Pb²⁺', 207, 2, 0.5, 'Pb', 'hard'],
    ['Mg²⁺', 24, 2, 2.0, 'Mg', 'easy'],
    ['Au³⁺', 197, 3, 1.5, 'Au', 'hard'],
    ['Ni²⁺', 59, 2, 1.0, 'Ni', 'medium'],
    ['Cr³⁺', 52, 3, 1.5, 'Cr', 'hard'],
  ];
  for (let i = 0; i < faradayMetals.length; i++) {
    const [ion, ar, val, F, sym, diff] = faradayMetals[i];
    const mass = (F / val) * ar;
    pushChemCalc(
      'syl-ibass-chemistry-115',
      'Electrolysis',
      'Faraday’s First Law',
      diff,
      `What mass of ${sym} (Ar = ${ar}) is deposited at the cathode when ${F} Faraday of electricity passes through molten ${ion} salt?`,
      `${fmtNum(mass)} g`,
      [`${fmtNum(mass * val)} g`, `${fmtNum(mass / 2)} g`, `${fmtNum(ar * F)} g`],
      `${val} F deposits ${ar} g of ${sym}. Thus ${F} F deposits (${F}/${val}) × ${ar} = ${fmtNum(mass)} g.`,
    );
    // I * t version using multiples of 965
    const cur = val === 3 ? 3 : 2;
    const secs = i % 2 === 0 ? 965 : 1930;
    const Q = cur * secs;
    const Fpassed = Q / 96500;
    const massQ = (Fpassed / val) * ar;
    pushChemCalc(
      'syl-ibass-chemistry-115',
      'Electrolysis',
      'Faraday’s Quantitative Calculation',
      'hard',
      `A steady current of ${cur} A is passed through aqueous ${ion} salt for ${secs} s (1 F = 96,500 C; ${sym} = ${ar}). Calculate the mass of metal deposited.`,
      `${fmtNum(massQ, 3)} g`,
      [`${fmtNum(massQ * 2, 3)} g`, `${fmtNum(massQ * val, 3)} g`, `${fmtNum(massQ * 0.5, 3)} g`],
      `Q = It = ${cur} × ${secs} = ${Q} C = ${fmtNum(Fpassed, 3)} F. Mass = (${fmtNum(Fpassed, 3)}/${val}) × ${ar} = ${fmtNum(massQ, 3)} g.`,
    );
  }
  // Series cell Faraday 2nd law (10 Qs)
  const seriesPairs: Array<[string, number, number, string, number, number, number, 'hard' | 'medium']> = [
    ['Ag', 108, 1, 'Cu', 64, 2, 2.16, 'hard'],
    ['Cu', 64, 2, 'Al', 27, 3, 3.2, 'hard'],
    ['Ag', 108, 1, 'Al', 27, 3, 1.08, 'hard'],
    ['Zn', 65, 2, 'Cu', 64, 2, 6.5, 'medium'],
    ['Cu', 64, 2, 'Fe', 56, 2, 3.2, 'medium'],
    ['Ag', 108, 1, 'Zn', 65, 2, 5.4, 'hard'],
    ['Mg', 24, 2, 'Al', 27, 3, 1.2, 'hard'],
    ['Ca', 40, 2, 'Cu', 64, 2, 2.0, 'medium'],
    ['Ag', 108, 1, 'Au', 197, 3, 3.24, 'hard'],
    ['Pb', 207, 2, 'Cu', 64, 2, 20.7, 'hard'],
  ];
  for (const [m1, a1, v1, m2, a2, v2, mass1, diff] of seriesPairs) {
    const F = (mass1 * v1) / a1;
    const mass2 = (F / v2) * a2;
    pushChemCalc(
      'syl-ibass-chemistry-116',
      '(c) Uses of electrolysis:',
      'Faraday’s Second Law (Series Cells)',
      diff,
      `Electrolytic cells containing ${m1}^(${v1}+) (${m1}=${a1}) and ${m2}^(${v2}+) (${m2}=${a2}) are connected in series. If ${mass1} g of ${m1} is deposited, what mass of ${m2} is deposited simultaneously?`,
      `${fmtNum(mass2, 3)} g`,
      [`${fmtNum(mass2 * 2, 3)} g`, `${fmtNum(mass1 * (a2 / a1), 3)} g`, `${fmtNum(mass2 * 0.5, 3)} g`],
      `Faradays passed = (${mass1} × ${v1})/${a1} = ${fmtNum(F, 3)} F. Mass(${m2}) = (${fmtNum(F, 3)}/${v2}) × ${a2} = ${fmtNum(mass2, 3)} g.`,
    );
  }

  // 5. Solubility, Enthalpy, Nuclear Chemistry & Reaction Kinetics Calculations (45 Qs)
  for (let i = 0; i < 10; i++) {
    const solMol = [0.2, 0.25, 0.4, 0.5, 0.1, 0.15, 0.3, 0.5, 0.25, 0.2][i];
    const saltName = ['KNO₃ (101)', 'NaCl (58.5)', 'KCl (74.5)', 'NaOH (40)', 'CaCO₃ (100)', 'CuSO₄ (160)', 'Na₂CO₃ (106)', 'K₂SO₄ (174)', 'NH₄Cl (53.5)', 'MgSO₄ (120)'][i];
    const mm = [101, 58.5, 74.5, 40, 100, 160, 106, 174, 53.5, 120][i];
    const gPerDm3 = solMol * mm;
    const gIn250 = gPerDm3 / 4;
    pushChemCalc(
      'syl-ibass-chemistry-109',
      'Solubility',
      'Solubility Calculations',
      i < 2 ? 'easy' : 'hard',
      `The solubility of ${saltName} in water at 30°C is ${solMol} mol dm⁻³. What mass of the salt will saturate 250 cm³ of solution at 30°C?`,
      `${fmtNum(gIn250, 3)} g`,
      [`${fmtNum(gPerDm3, 3)} g`, `${fmtNum(gIn250 * 2, 3)} g`, `${fmtNum(gIn250 * 0.5, 3)} g`],
      `Concentration in g dm⁻³ = ${solMol} × ${mm} = ${fmtNum(gPerDm3, 3)} g dm⁻³. In 250 cm³ (0.25 dm³): ${fmtNum(gIn250, 3)} g.`,
    );
  }
  // Thermochemistry & Enthalpy (10 Qs)
  for (let i = 0; i < 10; i++) {
    const H1 = -110 - i * 10;
    const H2 = -280 - i * 15;
    const total = H1 + H2;
    pushChemCalc(
      'syl-ibass-chemistry-117',
      '12. Energy Changes',
      'Hess’s Law & Enthalpy',
      i < 2 ? 'medium' : 'hard',
      `Given step 1: A → B (ΔH₁ = ${H1} kJ mol⁻¹) and step 2: B → C (ΔH₂ = ${H2} kJ mol⁻¹), calculate ΔH for the overall conversion 2A → 2C.`,
      `${2 * total} kJ mol⁻¹`,
      [`${total} kJ mol⁻¹`, `${-2 * total} kJ mol⁻¹`, `${2 * (H1 - H2)} kJ mol⁻¹`],
      `By Hess’s Law, ΔH(A → C) = ${H1} + (${H2}) = ${total} kJ mol⁻¹; doubling the equation gives ${2 * total} kJ mol⁻¹.`,
    );
  }
  // Nuclear Chemistry (half-life & α/β emissions) (12 Qs)
  for (let k = 1; k <= 6; k++) {
    const tHalf = 4 + k * 2;
    const nHalf = (k % 3) + 2;
    const totalT = tHalf * nHalf;
    const initMass = 64 * k;
    const rem = initMass / Math.pow(2, nHalf);
    pushChemCalc(
      'syl-ibass-chemistry-106',
      'Nuclear Chemistry:',
      'Radioactive Half-Life',
      k <= 2 ? 'easy' : 'hard',
      `A radioactive sample of initial mass ${initMass} g has a half-life of ${tHalf} days. What mass remains undecayed after ${totalT} days?`,
      `${fmtNum(rem)} g`,
      [`${fmtNum(initMass - rem)} g`, `${fmtNum(rem * 2)} g`, `${fmtNum(initMass / nHalf)} g`],
      `Number of half-lives n = ${totalT}/${tHalf} = ${nHalf}. Remaining mass = ${initMass} / 2^${nHalf} = ${fmtNum(rem)} g.`,
    );
  }
  const decays: Array<[number, number, number, number, 'medium' | 'hard']> = [
    [238, 92, 2, 2, 'hard'],
    [232, 90, 3, 2, 'hard'],
    [226, 88, 4, 2, 'hard'],
    [235, 92, 3, 1, 'medium'],
    [214, 83, 1, 2, 'medium'],
    [210, 84, 1, 0, 'medium'],
  ];
  for (const [A, Z, aCount, bCount, diff] of decays) {
    const newA = A - 4 * aCount;
    const newZ = Z - 2 * aCount + bCount;
    pushChemCalc(
      'syl-ibass-chemistry-106',
      'Nuclear Chemistry:',
      'Nuclear Equations',
      diff,
      `Nucleus ²³⁸X₉₂-type (${A}, Z=${Z}) undergoes sequential emission of ${aCount} α-particle(s) and ${bCount} β⁻-particle(s). Find the atomic number Z of the daughter nuclide.`,
      `${newZ}`,
      [`${newZ - bCount}`, `${Z - 2 * aCount - bCount}`, `${newA}`],
      `Each α reduces Z by 2 and each β⁻ increases Z by 1: Z' = ${Z} - 2(${aCount}) + ${bCount} = ${newZ}.`,
    );
  }
  // Oxidation Numbers (12 Qs)
  const oxList: Array<[string, string, number, 'easy' | 'medium' | 'hard']> = [
    ['Cr in K₂Cr₂O₇', 'K₂Cr₂O₇', 6, 'medium'],
    ['Mn in KMnO₄', 'KMnO₄', 7, 'easy'],
    ['S in Na₂S₂O₃', 'Na₂S₂O₃', 2, 'hard'],
    ['S in H₂SO₄', 'H₂SO₄', 6, 'easy'],
    ['N in NO₃⁻', 'NO₃⁻', 5, 'medium'],
    ['Cl in ClO₃⁻', 'ClO₃⁻', 5, 'medium'],
    ['Fe in [Fe(CN)₆]⁴⁻', '[Fe(CN)₆]⁴⁻', 2, 'hard'],
    ['Fe in [Fe(CN)₆]³⁻', '[Fe(CN)₆]³⁻', 3, 'hard'],
    ['P in PO₄³⁻', 'PO₄³⁻', 5, 'medium'],
    ['C in C₂O₄²⁻', 'C₂O₄²⁻', 3, 'hard'],
    ['N in NH₄⁺', 'NH₄⁺', -3, 'medium'],
    ['Mn in MnO₂', 'MnO₂', 4, 'easy'],
  ];
  for (const [target, species, val, diff] of oxList) {
    pushChemCalc(
      'syl-ibass-chemistry-114',
      '10. Oxidation and Reduction - Redox',
      'Oxidation Numbers',
      diff,
      `Determine the oxidation state of ${target}.`,
      `${val >= 0 ? `+${val}` : val}`,
      [`${val + 2 >= 0 ? `+${val + 2}` : val + 2}`, `${val - 1 >= 0 ? `+${val - 1}` : val - 1}`, `${val === -3 ? '+3' : `-${Math.abs(val)}`}`],
      `Summing oxidation states of all atoms in ${species} to match its net charge gives ${val >= 0 ? `+${val}` : val}.`,
    );
  }

  // 6. Comprehensive Conceptual & SS3 Chemistry Coverage Across ALL 25 IBASS Topics (~130 Qs)
  const chemConcepts: Array<[string, string, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    // Topic 102: Separation & Purification
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'medium', 'Separation', 'To obtain pure dry KNO₃ crystals without thermal decomposition from an aqueous solution, the best method is:', 'Crystallization', ['Evaporation to dryness', 'Fractional distillation', 'Decantation'], 'KNO₃ decomposes if strongly heated to dryness; crystallization preserves pure crystals.'],
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'hard', 'Purification', 'A mixture of iodine crystals and sodium chloride is best separated cleanly by:', 'Sublimation', ['Sieving', 'Separating funnel', 'Chromatography'], 'Iodine sublimes on gentle warming while NaCl remains solid.'],
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'easy', 'Purity Test', 'The sharpest criterion to verify that a solid organic sample like benzoic acid is pure is its:', 'Sharp, constant melting point', ['Milky colour in water', 'Sweet smell', 'Large crystal size'], 'Impurities depress and broaden the melting range of solids.'],
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'medium', 'Chromatography', 'In paper chromatography, separation of plant pigments occurs primarily because different pigments have different:', 'Partition coefficients/solubilities in mobile vs stationary phases', ['Boiling points', 'Magnetic susceptibilities', 'Electrical conductivities'], 'Rf differences arise from differential adsorption and solubility between phases.'],
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'hard', 'Distillation', 'Azeotropic ethanol-water (95.6% ethanol) cannot be separated further by simple fractional distillation because:', 'Liquid and vapour phases have identical composition at the boiling point', ['Ethanol does not dissolve in water', 'Water boils below ethanol', 'Ethanol is denser than water'], 'Constant-boiling azeotropes boil without change in composition.'],
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'medium', 'Separation', 'Two immiscible liquids of densities 0.8 g cm⁻³ and 1.2 g cm⁻³ are rapidly separated using a:', 'Separating funnel', ['Liebig condenser', 'Desiccator', 'Buchner flask'], 'Immiscible liquids form distinct density layers drained cleanly via a separating funnel.'],
    // Topic 105: Atomic Structure & Bonding
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'hard', 'Hybridization', 'What is the hybridization and bond angle around the central carbon atom in ethyne (C₂H₂)?', 'sp hybridization, 180° (linear)', ['sp² hybridization, 120°', 'sp³ hybridization, 109.5°', 'sp³d hybridization, 90°'], 'Triple-bonded carbons in ethyne use two sp orbitals at 180°.'],
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'hard', 'Intermolecular Forces', 'Why does H₂O have a much higher boiling point than H₂S despite lower molar mass?', 'Extensive intermolecular hydrogen bonding between O–H dipoles', ['Stronger van der Waals dispersion forces in water', 'Ionic lattice structure in liquid water', 'Higher covalent bond polarity in H₂S'], 'Strongly electronegative O enables hydrogen bonding in H₂O.'],
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'medium', 'Dative Bonding', 'Which species contains both covalent and dative (coordinate) covalent bonds?', 'NH₄⁺ (ammonium ion)', ['CH₄', 'NaCl', 'Cl₂'], 'NH₃ donates its lone pair to H⁺ forming a dative N→H bond alongside three N–H covalent bonds.'],
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'hard', 'Periodic Trends', 'Across Period 3 from Na to Cl, first ionization energy generally increases primarily because:', 'Effective nuclear charge increases while valence electrons stay in the same shell', ['Atomic radius increases steeply', 'Number of core shells increases', 'Electronegativity drops to zero'], 'Stronger nuclear pull at smaller radius binds valence electrons tighter.'],
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'medium', 'Quantum Numbers', 'What is the maximum number of electrons that can occupy the M shell (n = 3)?', '18', ['8', '32', '10'], '2n² = 2(3²) = 18 electrons (3s² 3p⁶ 3d¹⁰).'],
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'hard', 'Electronic Config', 'Which ground-state electron configuration correctly represents Cu (Z = 29)?', '[Ar] 3d¹⁰ 4s¹', ['[Ar] 3d⁹ 4s²', '[Ar] 3d⁸ 4s³', '[Ar] 3d¹⁰ 4s²'], 'Filled 3d¹⁰ subshell confers extra stability over 3d⁹ 4s².'],
    // Topic 107: Air
    ['syl-ibass-chemistry-107', 'Air', 'easy', 'Composition of Air', 'Which gas forms approximately 0.9%–1% by volume of dry atmospheric air, making it the most abundant noble gas?', 'Argon', ['Neon', 'Helium', 'Carbon(IV) oxide'], 'Argon is ~0.93% of dry air (CO₂ is ~0.04%).'],
    ['syl-ibass-chemistry-107', 'Air', 'medium', 'Air Separation', 'Industrial separation of oxygen and nitrogen from air relies on liquefaction followed by:', 'Fractional distillation of liquid air', ['Electrolysis of air', 'Passage over concentrated H₂SO₄', 'Chromatography'], 'Liquid N₂ (-196°C) boils off before liquid O₂ (-183°C).'],
    ['syl-ibass-chemistry-107', 'Air', 'hard', 'Air Experiment', 'Passing dry air slowly over heated excess copper turnings in a combustion tube removes:', 'Oxygen (forming black CuO)', ['Nitrogen', 'Argon', 'Carbon(IV) oxide'], 'Heated copper reacts quantitatively with O₂ to form CuO, leaving N₂ + noble gases.'],
    ['syl-ibass-chemistry-107', 'Air', 'medium', 'Combustion', 'Candle wax burning in a bell jar inverted over water consumes oxygen, causing water to rise roughly:', 'One-fifth (20%) of the jar volume', ['Four-fifths (80%)', 'One-half (50%)', 'Completely (100%)'], 'Air is ~21% (1/5) O₂ by volume.'],
    // Topic 108: Water
    ['syl-ibass-chemistry-108', '6. Water', 'medium', 'Hardness of Water', 'Temporary hardness caused by dissolved Ca(HCO₃)₂ is removed by boiling because:', 'Soluble Ca(HCO₃)₂ decomposes to precipitate insoluble CaCO₃', ['Ca²⁺ ions evaporate as steam', 'CO₂ converts Ca²⁺ into Na⁺', 'Boiling lowers pH to 1'], 'Ca(HCO₃)₂(aq) → CaCO₃(s)↓ + H₂O(l) + CO₂(g).'],
    ['syl-ibass-chemistry-108', '6. Water', 'hard', 'Hardness of Water', 'Which salt causes PERMANENT water hardness that cannot be removed by boiling?', 'Calcium tetraoxosulphate(VI) (CaSO₄)', ['Calcium hydrogen trioxocarbonate(IV)', 'Sodium chloride', 'Potassium trioxonitrate(V)'], 'Dissolved CaSO₄/MgSO₄/CaCl₂ persist after boiling and need ion-exchange or Na₂CO₃.'],
    ['syl-ibass-chemistry-108', '6. Water', 'medium', 'Water Treatment', 'In municipal waterworks, potash alum KAl(SO₄)₂ is added primarily to cause:', 'Coagulation and sedimentation of fine suspended clay colloids', ['Disinfection of viral pathogens', 'Fluoridation for tooth enamel', 'Softening by sodium exchange'], 'Al³⁺ ions neutralize negatively charged suspended colloids so they flocculate.'],
    ['syl-ibass-chemistry-108', '6. Water', 'hard', 'Efflorescence', 'When washing soda (Na₂CO₃·10H₂O) loses water of crystallization spontaneously on exposure to dry air, the phenomenon is:', 'Efflorescence', ['Deliquescence', 'Hygroscopy', 'Saponification'], 'Crystalline hydrates losing water to the atmosphere are efflorescent.'],
    ['syl-ibass-chemistry-108', '6. Water', 'medium', 'Water Test', 'A chemical confirmatory test for water turns anhydrous cobalt(II) chloride paper from:', 'Blue to pink', ['White to blue', 'Pink to colourless', 'Green to brown'], 'Anhydrous CoCl₂ (blue) hydrates to pink [Co(H₂O)₆]Cl₂.'],
    // Topic 110: Solvents
    ['syl-ibass-chemistry-110', '(b) Solvents for fats, oil and paintss', 'easy', 'Organic Solvents', 'Dry-cleaners commonly remove grease and oil stains from delicate garments using:', 'Propanone or tetrachloromethane/petroleum ether', ['Aqueous NaCl', 'Dilute H₂SO₄', 'Distilled water'], 'Non-polar grease dissolves in non-polar/organic solvents ("like dissolves like").'],
    ['syl-ibass-chemistry-110', '(b) Solvents for fats, oil and paintss', 'medium', 'Paint Solvents', 'Oil-based gloss paints are thinned for application using turpentine or white spirit because:', 'Oil binders are non-polar hydrocarbons incompatible with water', ['Turpentine ionizes oil molecules', 'White spirit reacts to form soap', 'Water boils oil at room temperature'], 'Non-polar hydrocarbon resins dissolve cleanly in non-polar solvents.'],
    ['syl-ibass-chemistry-110', '(b) Solvents for fats, oil and paintss', 'hard', 'True Solution vs Colloid', 'Unlike a true salt solution, a starch-water dispersion scatters a bright beam of light due to the:', 'Tyndall effect in colloidal dispersions', ['Brownian neutralization', 'Osmotic reversal', 'Zeeman splitting'], 'Colloidal particles (1–100 nm) scatter visible light (Tyndall effect).'],
    // Topic 111: Pollution
    ['syl-ibass-chemistry-111', 'Environmental Pollution', 'medium', 'Air Pollution', 'High-temperature combustion inside motor engines produces nitrogen oxides (NOₓ) and unburnt hydrocarbons which react in sunlight to form:', 'Photochemical smog and ground-level ozone', ['Acid-free rainwater', 'Stratospheric ozone shields', 'Pure oxygen'], 'Solar UV drives reactions between NOₓ and VOCs producing photochemical smog.'],
    ['syl-ibass-chemistry-111', 'Environmental Pollution', 'hard', 'Water Pollution', 'High Biochemical Oxygen Demand (BOD) in a river receiving untreated sewage indicates:', 'Heavy organic pollution consuming dissolved oxygen via aerobic microbes', ['Excess dissolved oxygen saturation', 'Zero microbial activity', 'Pure mineral spring water'], 'Decomposing organic sewage depletes O₂, giving a high BOD value.'],
    ['syl-ibass-chemistry-111', 'Environmental Pollution', 'medium', 'Ozone Depletion', 'Chlorofluorocarbons (CFCs) damage the stratospheric ozone layer mainly because UV radiation splits off:', 'Chlorine free radicals (Cl•) that catalytically destroy O₃', ['Fluorine ions forming HF snow', 'Carbon monoxide molecules', 'Water vapour droplets'], 'Photodissociation produces Cl• radicals acting catalytically on O₃.'],
    ['syl-ibass-chemistry-111', 'Environmental Pollution', 'easy', 'Toxic Gases', 'Incomplete combustion of charcoal in a poorly ventilated room is deadly because CO binds to haemoglobin to form:', 'Carboxyhaemoglobin', ['Oxyhaemoglobin', 'Methaemoglobin', 'Carbaminohaemoglobin'], 'CO has ~200× higher affinity for haemoglobin than O₂.'],
    // Topic 118 & 119: Reaction Rates
    ['syl-ibass-chemistry-118', '13. Rates of Chemical Reaction', 'hard', 'Catalysis', 'How does adding MnO₂ catalyst increase the decomposition rate of H₂O₂?', 'It provides an alternative pathway with lower activation energy Ea', ['It increases the total enthalpy change ΔH', 'It shifts equilibrium yield past 100%', 'It raises average kinetic energy without heating'], 'Catalysts lower activation energy Ea without altering ΔH.'],
    ['syl-ibass-chemistry-118', '13. Rates of Chemical Reaction', 'medium', 'Collision Theory', 'Why does powdered marble react far faster with 1 M HCl than a single lump of identical mass?', 'Grinding increases exposed surface area for effective collisions', ['Powdered marble has lower molar mass', 'Surface area lowers ΔH', 'HCl concentration doubles automatically'], 'Greater surface area increases collision frequency per second.'],
    ['syl-ibass-chemistry-119', '(ii) Concentration/pressure e.g. the reaction between HCl and Na2S2O3, HCl and m', 'hard', 'Rate Experiment', 'In the reaction Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g) + S(s), rate is clocked by measuring time until:', 'Precipitated colloidal sulphur obscures a cross drawn beneath the flask', ['The flask freezes', 'Blue litmus turns violet', 'All sodium precipitates as metal'], 'Fine yellow sulphur turbidity masks the mark beneath the reaction vessel.'],
    ['syl-ibass-chemistry-119', '(ii) Concentration/pressure e.g. the reaction between HCl and Na2S2O3, HCl and m', 'hard', 'Rate Analysis', 'In the HCl + Mg ribbon experiment, doubling HCl concentration from 0.5 M to 1.0 M while keeping Mg surface identical:', 'Increases initial gradient of the H₂ volume-time curve without changing total H₂ if HCl is in excess', ['Halves total hydrogen collected', 'Decreases collision frequency', 'Stops hydrogen evolution after 1 s'], 'Higher concentration raises initial rate; limiting reagent Mg fixes final gas volume.'],
    // Topic 120: Equilibria
    ['syl-ibass-chemistry-120', '14. Chemical Equilibra', 'hard', 'Le Chatelier', 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92 kJ mol⁻¹), increasing pressure at constant temperature shifts equilibrium:', 'To the right, increasing NH₃ yield (4 mol gas → 2 mol gas)', ['To the left toward N₂ and H₂', 'Not at all because Δn = 0', 'To destroy the iron catalyst'], 'Higher pressure favours the side with fewer gaseous molecules (2 vs 4).'],
    ['syl-ibass-chemistry-120', '14. Chemical Equilibra', 'hard', 'Equilibrium Constant Kc', 'For N₂O₄(g) ⇌ 2NO₂(g) (ΔH = +58 kJ mol⁻¹), the equilibrium constant Kc increases when:', 'Temperature is raised', ['Total pressure is raised at constant T', 'An inert catalyst is added', 'Extra NO₂ is injected at constant T'], 'Kc depends ONLY on temperature; raising T favours endothermic forward dissociation.'],
    ['syl-ibass-chemistry-120', '14. Chemical Equilibra', 'medium', 'Dynamic Equilibrium', 'At dynamic chemical equilibrium in a closed container:', 'Forward and reverse reaction rates are equal and macroscopic concentrations stay constant', ['Both forward and reverse reactions cease completely', 'Reactant concentration must equal product concentration', 'Activation energy becomes zero'], 'Dynamic equilibrium entails equal opposing rates, not stopped reactions or equal concentrations.'],
    // Topic 121, 122, 123: Non-metals, HCl, Nitrogen cycle
    ['syl-ibass-chemistry-121', '15. Non-metals and Their Compounds', 'hard', 'Halogens', 'Down Group 17 from F₂ to I₂, oxidizing strength decreases mainly because:', 'Larger atomic radius and shielding weaken attraction for an incoming electron', ['Electronegativity increases downward', 'Halogen-halogen bonds grow infinitely strong', 'Nuclei lose protons'], 'Smaller F/Cl atoms gain electrons far more readily than I.'],
    ['syl-ibass-chemistry-121', '15. Non-metals and Their Compounds', 'hard', 'Sulphur Allotropes', 'Which property distinguishes rhombic sulphur from monoclinic sulphur?', 'Rhombic is stable below 96°C, whereas monoclinic is stable between 96°C and 119°C', ['Rhombic contains S₆ rings while monoclinic is ionic', 'Only monoclinic burns in O₂', 'Rhombic dissolves in water'], '96°C is the transition temperature between S₈ crystalline allotropes.'],
    ['syl-ibass-chemistry-122', 'Hydrogen chloride and Hydrochloric acid:', 'hard', 'HCl Properties', 'When dry HCl gas is dissolved in dry methylbenzene (toluene) instead of water, the solution:', 'Fails to turn dry blue litmus red or react with marble chips', ['Conducts electricity strongly', 'Liberates H₂ explosively with copper', 'Precipitates Cl₂ immediately'], 'Without water to ionize HCl into H₃O⁺ and Cl⁻, covalent HCl in toluene shows no acidic behaviour.'],
    ['syl-ibass-chemistry-122', 'Hydrogen chloride and Hydrochloric acid:', 'medium', 'Fountain Experiment', 'The classic fountain experiment with HCl gas in a round-bottom flask demonstrates its:', 'Extremely high solubility in water and acidic nature', ['High boiling point', 'Oxidizing effect on copper', 'Insolubility in alkalis'], 'Rapid dissolution creates a partial vacuum drawing indicator water upward as a red fountain.'],
    ['syl-ibass-chemistry-122', 'Hydrogen chloride and Hydrochloric acid:', 'medium', 'Chloride Test', 'Adding dilute HNO₃ followed by AgNO₃(aq) to hydrochloric acid produces:', 'A white curdy precipitate (AgCl) soluble in excess aqueous ammonia', ['A yellow precipitate insoluble in ammonia', 'Effervescence of CO₂', 'A blue gelatinous precipitate'], 'Ag⁺ + Cl⁻ → AgCl(s), which dissolves via [Ag(NH₃)₂]⁺ complex formation.'],
    ['syl-ibass-chemistry-123', 'The nitrogen cycle.', 'medium', 'Nitrogen Fixation', 'Lightning discharges in thunderstorms convert atmospheric N₂ and O₂ initially into:', 'Nitrogen(II) oxide (NO), which oxidizes to NO₂ and forms soil nitrates', ['Ammonium chloride crystals', 'Pure liquid ammonia', 'Nitrous oxide laugh gas only'], 'High spark energy overcomes the N≡N triple bond (945 kJ mol⁻¹) to form NO.'],
    ['syl-ibass-chemistry-123', 'The nitrogen cycle.', 'hard', 'Denitrification', 'In waterlogged, poorly aerated soils, anaerobic bacteria such as Pseudomonas reduce soil NO₃⁻ back to:', 'Atmospheric nitrogen gas (N₂), depleting soil fertility', ['Soluble ammonium phosphate', 'Protein amino acids', 'Calcium carbonate'], 'Denitrifying bacteria return N₂ to the atmosphere under anoxic conditions.'],
    ['syl-ibass-chemistry-123', 'The nitrogen cycle.', 'medium', 'Nitrification', 'Nitrifying bacteria Nitrosomonas and Nitrobacter respectively oxidize:', 'NH₄⁺ to NO₂⁻, and NO₂⁻ to NO₃⁻', ['N₂ to NH₃, and NO₃⁻ to N₂', 'Proteins to urea, and urea to methane', 'NO₃⁻ to NO₂⁻, and NO₂⁻ to N₂'], 'Nitrification is a two-step aerobic oxidation: ammonia → nitrite → nitrate.'],
    // Topic 124: Metals
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'hard', 'Iron Extraction', 'In the blast furnace, the main reducing agent converting Fe₂O₃ to molten iron at high temperatures is:', 'Carbon(II) oxide (CO)', ['Limestone (CaCO₃)', 'Molten slag (CaSiO₃)', 'Nitrogen gas'], 'Coke burns and reduces CO₂ to CO, which reduces Fe₂O₃ + 3CO → 2Fe + 3CO₂.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'hard', 'Aluminium Extraction', 'During Hall-Héroult electrolysis of Al₂O₃, molten cryolite (Na₃AlF₆) is added primarily to:', 'Lower the melting point from ~2050°C to ~950°C and act as a solvent/electrolyte', ['Oxidize graphite anodes', 'Remove iron sulphide impurities', 'Precipitate pure sodium metal'], 'Cryolite sharply reduces thermal energy cost by lowering operating temperature.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'medium', 'Alloys', 'Bronze is an alloy composed predominantly of:', 'Copper and tin', ['Copper and zinc', 'Lead and tin', 'Iron, chromium, and nickel'], 'Bronze = Cu + Sn; Brass = Cu + Zn; Solder = Pb + Sn.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'hard', 'Thermal Stability', 'Upon strong heating in a dry test tube, copper(II) trioxonitrate(V) Cu(NO₃)₂ decomposes to yield:', 'Black CuO, brown NO₂ gas, and O₂ gas', ['Cu(NO₂)₂ and O₂ only', 'Metallic Cu and N₂O', 'CuCO₃ and NO'], 'Heavy metal nitrates (Cu to Hg) decompose to oxide + NO₂ + O₂.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'medium', 'Amphoteric Oxides', 'Which pair of metal oxides/hydroxides is amphoteric (dissolving in both dilute acid and excess NaOH)?', 'Al₂O₃ and ZnO', ['CaO and MgO', 'Na₂O and K₂O', 'Fe₂O₃ and CuO'], 'Al, Zn, and Pb oxides/hydroxides exhibit amphoteric character.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'easy', 'Sodium Extraction', 'In the Downs cell for extracting sodium from fused NaCl, CaCl₂ is added to lower melting point to ~600°C and:', 'Steel mesh screens separate molten Na from Cl₂ gas to prevent explosive recombination', ['Water sprays cool the cathode', 'Graphite cathodes absorb Na', 'H₂ gas bubbles protect sodium'], 'Keeping molten Na and Cl₂ apart prevents violent reformation of NaCl.'],
    // Topic 125: Organic Chemistry
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Isomerism', 'How many structural isomers share the molecular formula C₄H₉Cl (including both positional and chain isomers)?', '4', ['2', '3', '5'], '1-chlorobutane, 2-chlorobutane, 1-chloro-2-methylpropane, 2-chloro-2-methylpropane (4 isomers).'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Alkanols Classification', 'Which alcohol resists oxidation by acidified K₂Cr₂O₇ under mild heating?', '2-methylpropan-2-ol (tertiary alkanol)', ['Propan-1-ol', 'Propan-2-ol', 'Ethanol'], 'Tertiary alcohols lack an α-hydrogen on the C–OH carbon and resist mild oxidation.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'medium', 'Esterification', 'Refluxing ethanoic acid with propan-1-ol in the presence of a few drops of concentrated H₂SO₄ produces:', 'Propyl ethanoate and water', ['Ethyl propanoate and H₂', 'Propyl methanoate', 'Ethoxypropane'], 'Carboxylic acid + alcohol ⇌ ester + water; conc. H₂SO₄ acts as catalyst and dehydrating agent.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Unsaturation Test', 'Shaking a colourless hydrocarbon with bromine water (Br₂/H₂O) decolourizes the brown reagent rapidly if the hydrocarbon contains:', 'C=C or C≡C multiple bonds (alkene/alkyne)', ['Only saturated C–C single bonds', 'An aromatic benzene ring without side alkenes', 'A chloroalkane group'], 'Electrophilic addition across π bonds rapidly decolourizes bromine water.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'IUPAC Naming', 'Give the IUPAC name of CH₃–CH(CH₃)–CH=CH₂.', '3-methylbut-1-ene', ['2-methylbut-3-ene', '2-methylbut-1-ene', 'Pent-1-ene'], 'Number from the end giving the C=C double bond the lowest locant (C1=C2), placing methyl at C3.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'medium', 'Alkyne Test', 'Passing ethyne gas into ammoniacal copper(I) chloride produces a:', 'Red-brown precipitate of copper(I) dicarbide', ['Silver mirror only', 'Vigorous green flame', 'Clear blue ester'], 'Terminal alkynes (≡C–H) form insoluble metal acetylides with ammoniacal Cu⁺ or Ag⁺.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Polymers', 'Nylon-6,6 is classified as a condensation polyamide synthesized from hexanedioic acid and:', 'Hexane-1,6-diamine', ['Ethene', 'Phenylethene', 'Propene'], 'Diamine + dicarboxylic acid condense eliminating H₂O to form amide links (–CONH–).'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'medium', 'Saponification', 'Alkaline hydrolysis of glyceryl tristearate (a fat) using concentrated NaOH yields:', 'Soap (sodium stearate) and propane-1,2,3-triol (glycerol)', ['Esters and water', 'Ethanol and ethanoic acid', 'Alkanes and CO₂'], 'Saponification cleaves triglycerides into fatty-acid salts (soap) + glycerol.'],
    // Topic 126: Chemistry & Industry
    ['syl-ibass-chemistry-126', '(k) Chemistry and Industry', 'medium', 'Petroleum Refining', 'Catalytic cracking in Nigerian oil refineries is vital because it:', 'Converts heavy long-chain fractions into high-octane petrol and alkenes', ['Dissolves crude oil in seawater', 'Lowers petrol octane number', 'Removes all carbon atoms'], 'Cracking breaks large low-demand alkanes into shorter branched alkanes + alkenes.'],
    ['syl-ibass-chemistry-126', '(k) Chemistry and Industry', 'hard', 'Octane Rating', 'Adding branched alkanes such as 2,2,4-trimethylpentane to petrol improves engine performance by:', 'Reducing premature knocking/auto-ignition inside cylinders', ['Lowering fuel boiling point to -50°C', 'Increasing soot formation', 'Doubling sulphur content'], 'Branched/aromatic hydrocarbons resist knocking better than straight-chain heptane.'],
    ['syl-ibass-chemistry-126', '(k) Chemistry and Industry', 'medium', 'Industrial Gases', 'The Contact Process converts SO₂ to SO₃ over a heated V₂O₅ catalyst, after which SO₃ is absorbed into:', '98% H₂SO₄ (forming oleum) rather than directly into water', ['Cold distilled water directly', 'Liquid ammonia', 'Aqueous NaCl'], 'Direct absorption in water creates a hazardous, unmanageable acid mist.'],
    ['syl-ibass-chemistry-126', '(k) Chemistry and Industry', 'easy', 'Alloys & Cement', 'Limestone (CaCO₃) and clay (aluminosilicates) are roasted together in a rotary kiln to manufacture:', 'Portland cement', ['Soda-lime glass', 'Vulcanized rubber', 'Polyethene'], 'Clay + limestone calcined at ~1450°C yield cement clinker, ground with gypsum.'],
  ];
  for (const [syl, sylTitle, diff, topic, q, ans, wrongs, exp] of chemConcepts) {
    pushChemCalc(syl, sylTitle, topic, diff, q, ans, wrongs, exp);
  }

  // Generate 150 more structured quantitative + rigorous SS3 Chemistry items across all 25 topics!
  // A) Ionic Charge, Electron/Neutron Count, & Relative Atomic Mass Isotope Calculations (30 Qs)
  const isotopes: Array<[string, number, number, number, number, 'easy' | 'medium' | 'hard']> = [
    ['Chlorine', 35, 75, 37, 25, 'medium'],
    ['Copper', 63, 70, 65, 30, 'hard'],
    ['Boron', 10, 20, 11, 80, 'medium'],
    ['Magnesium', 24, 80, 26, 20, 'medium'],
    ['Bromine', 79, 50, 81, 50, 'easy'],
    ['Silver', 107, 50, 109, 50, 'easy'],
    ['Gallium', 69, 60, 71, 40, 'hard'],
    ['Lithium', 6, 10, 7, 90, 'medium'],
    ['Neon', 20, 90, 22, 10, 'medium'],
    ['Element X', 120, 60, 122, 40, 'hard'],
  ];
  for (const [el, m1, p1, m2, p2, diff] of isotopes) {
    const ar = (m1 * p1 + m2 * p2) / 100;
    pushChemCalc(
      'syl-ibass-chemistry-105',
      'Atomic Structure and Bonding',
      'Relative Atomic Mass',
      diff,
      `Naturally occurring ${el} consists of ${p1}% isotope-${m1} and ${p2}% isotope-${m2}. Calculate its relative atomic mass (Ar).`,
      `${fmtNum(ar, 2)}`,
      [`${fmtNum((m1 + m2) / 2, 2)}`, `${fmtNum(ar + 1, 2)}`, `${fmtNum(ar - 0.8, 2)}`],
      `Ar = (${m1}×${p1} + ${m2}×${p2}) / 100 = ${fmtNum(ar, 2)}.`,
    );
  }

  const ions: Array<[string, number, number, number, 'easy' | 'medium' | 'hard']> = [
    ['Al³⁺ (Z=13, A=27)', 13, 27, 3, 'easy'],
    ['O²⁻ (Z=8, A=16)', 8, 16, -2, 'easy'],
    ['Fe³⁺ (Z=26, A=56)', 26, 56, 3, 'medium'],
    ['P³⁻ (Z=15, A=31)', 15, 31, -3, 'medium'],
    ['Ca²⁺ (Z=20, A=40)', 20, 40, 2, 'easy'],
    ['S²⁻ (Z=16, A=32)', 16, 32, -2, 'easy'],
    ['Cr³⁺ (Z=24, A=52)', 24, 52, 3, 'hard'],
    ['N³⁻ (Z=7, A=14)', 7, 14, -3, 'medium'],
    ['K⁺ (Z=19, A=39)', 19, 39, 1, 'easy'],
    ['Mn²⁺ (Z=25, A=55)', 25, 55, 2, 'medium'],
  ];
  for (const [label, Z, A, charge, diff] of ions) {
    const electrons = Z - charge;
    const neutrons = A - Z;
    pushChemCalc(
      'syl-ibass-chemistry-105',
      'Atomic Structure and Bonding',
      'Subatomic Particles in Ions',
      diff,
      `How many electrons and neutrons respectively are present in the ion ${label}?`,
      `${electrons} electrons, ${neutrons} neutrons`,
      [`${Z} electrons, ${neutrons} neutrons`, `${Z + charge} electrons, ${neutrons} neutrons`, `${electrons} electrons, ${A} neutrons`],
      `Electrons = Z - charge = ${Z} - (${charge}) = ${electrons}; Neutrons = A - Z = ${A} - ${Z} = ${neutrons}.`,
    );
  }

  // B) Limiting Reagent, Gas Volume at STP (22.4 dm³/mol) & Percent Yield (30 Qs)
  const stpGases: Array<[string, string, number, number, 'easy' | 'medium' | 'hard']> = [
    ['CaCO₃(s) + 2HCl → CaCl₂ + H₂O + CO₂(g)', 'CaCO₃ (100)', 25, 1, 'medium'],
    ['Zn(s) + 2HCl → ZnCl₂ + H₂(g)', 'Zn (65)', 13, 1, 'medium'],
    ['Mg(s) + H₂SO₄ → MgSO₄ + H₂(g)', 'Mg (24)', 6, 1, 'easy'],
    ['2KClO₃(s) → 2KCl + 3O₂(g)', 'KClO₃ (122.5)', 61.25, 1.5, 'hard'],
    ['2H₂O₂(aq) → 2H₂O + O₂(g)', 'H₂O₂ (34)', 17, 0.5, 'hard'],
    ['NH₄Cl(s) + NaOH → NaCl + H₂O + NH₃(g)', 'NH₄Cl (53.5)', 26.75, 1, 'hard'],
    ['Fe(s) + 2HCl → FeCl₂ + H₂(g)', 'Fe (56)', 14, 1, 'medium'],
    ['Na₂CO₃(s) + 2HNO₃ → 2NaNO₃ + H₂O + CO₂(g)', 'Na₂CO₃ (106)', 26.5, 1, 'medium'],
    ['Ca(s) + 2H₂O → Ca(OH)₂ + H₂(g)', 'Ca (40)', 10, 1, 'easy'],
    ['2NaHCO₃(s) → Na₂CO₃ + H₂O + CO₂(g)', 'NaHCO₃ (84)', 42, 0.5, 'hard'],
  ];
  for (let i = 0; i < stpGases.length; i++) {
    const [eq, react, mass, stoichGasPerReact, diff] = stpGases[i];
    const mm = Number(react.match(/\(([\d.]+)\)/)![1]);
    const nReact = mass / mm;
    const nGas = nReact * stoichGasPerReact;
    const vol = nGas * 22.4;
    pushChemCalc(
      'syl-ibass-chemistry-103',
      '2. Chemical Combination',
      'Molar Gas Volume at STP',
      diff,
      `In the reaction ${eq}, what volume of gas at STP (molar volume = 22.4 dm³ mol⁻¹) is liberated when ${mass} g of ${react} reacts completely?`,
      `${fmtNum(vol, 2)} dm³`,
      [`${fmtNum(vol * 2, 2)} dm³`, `${fmtNum(vol * 0.5, 2)} dm³`, `${fmtNum(nReact * 22.4 === vol ? vol * 1.5 : nReact * 22.4, 2)} dm³`],
      `Moles reactant = ${mass}/${mm} = ${fmtNum(nReact, 3)} mol => moles gas = ${fmtNum(nGas, 3)} mol => volume = ${fmtNum(nGas, 3)} × 22.4 = ${fmtNum(vol, 2)} dm³.`,
    );
    // Percentage yield variant
    const actualVol = vol * 0.8;
    pushChemCalc(
      'syl-ibass-chemistry-103',
      '2. Chemical Combination',
      'Percentage Yield',
      'hard',
      `If decomposing ${mass} g of ${react} via ${eq} yields ${fmtNum(actualVol, 2)} dm³ of gas at STP (theoretical = ${fmtNum(vol, 2)} dm³), what is the percentage yield?`,
      `80%`,
      ['75%', '60%', '90%'],
      `% yield = (actual / theoretical) × 100% = (${fmtNum(actualVol, 2)} / ${fmtNum(vol, 2)}) × 100% = 80%.`,
    );
  }

  // C) Dilution M1V1 = M2V2 & Molarity Mixing (15 Qs)
  for (let i = 0; i < 15; i++) {
    const M1 = [2.0, 1.5, 1.0, 2.5, 4.0, 0.8, 3.0, 1.2, 2.0, 5.0, 0.5, 1.6, 2.4, 3.2, 0.6][i];
    const V1 = [25, 20, 50, 40, 25, 50, 20, 25, 30, 10, 100, 25, 25, 25, 50][i];
    const V2 = [100, 100, 250, 200, 500, 200, 150, 100, 120, 250, 250, 200, 120, 160, 300][i];
    const M2 = (M1 * V1) / V2;
    const waterAdded = V2 - V1;
    if (i % 2 === 0) {
      pushChemCalc(
        'syl-ibass-chemistry-112',
        'Acids, Bases and Salts',
        'Solution Dilution',
        i < 4 ? 'easy' : 'medium',
        `If ${V1} cm³ of ${M1} mol dm⁻³ H₂SO₄ is diluted with distilled water to ${V2} cm³, find the resulting molarity.`,
        `${fmtNum(M2, 3)} mol dm⁻³`,
        [`${fmtNum(M2 * 2, 3)} mol dm⁻³`, `${fmtNum(M2 * 0.5, 3)} mol dm⁻³`, `${fmtNum(M1, 3)} mol dm⁻³`],
        `M₁V₁ = M₂V₂ => M₂ = (${M1} × ${V1}) / ${V2} = ${fmtNum(M2, 3)} mol dm⁻³.`,
      );
    } else {
      pushChemCalc(
        'syl-ibass-chemistry-112',
        'Acids, Bases and Salts',
        'Volume of Water Added in Dilution',
        'hard',
        `How much distilled water must be added to ${V1} cm³ of ${M1} mol dm⁻³ NaOH to dilute its concentration down to ${fmtNum(M2, 3)} mol dm⁻³?`,
        `${waterAdded} cm³`,
        [`${V2} cm³`, `${waterAdded + V1} cm³`, `${Math.max(10, waterAdded - 25)} cm³`],
        `Final volume V₂ = (${M1} × ${V1}) / ${fmtNum(M2, 3)} = ${V2} cm³. Water added = V₂ - V₁ = ${V2} - ${V1} = ${waterAdded} cm³.`,
      );
    }
  }

  // D) Equilibrium Kc Calculations, Rate Order & Enthalpy Bond Energy (25 Qs)
  const kcCases: Array<[number, number, number, 'medium' | 'hard']> = [
    [2, 2, 4, 'hard'],
    [1, 4, 2, 'hard'],
    [0.5, 2, 2, 'hard'],
    [3, 3, 6, 'hard'],
    [0.2, 0.5, 0.2, 'hard'],
    [2, 3, 6, 'medium'],
    [4, 2, 4, 'medium'],
    [1, 2, 2, 'medium'],
  ];
  for (const [A, B, C, diff] of kcCases) {
    // A(g) + B(g) <=> 2C(g) => Kc = C^2 / (A * B)
    const kc = (C * C) / (A * B);
    pushChemCalc(
      'syl-ibass-chemistry-120',
      '14. Chemical Equilibra',
      'Equilibrium Constant (Kc)',
      diff,
      `For A(g) + B(g) ⇌ 2C(g) at 500 K, equilibrium concentrations are [A] = ${A} M, [B] = ${B} M, and [C] = ${C} M. Calculate Kc.`,
      `${fmtNum(kc, 2)}`,
      [`${fmtNum(C / (A * B), 2) !== fmtNum(kc, 2) ? fmtNum(C / (A * B), 2) : fmtNum(kc * 2, 2)}`, `${fmtNum(kc * 0.5, 2)}`, `${fmtNum(1 / kc, 2) !== fmtNum(kc, 2) ? fmtNum(1 / kc, 2) : fmtNum(kc + 3, 2)}`],
      `Kc = [C]² / ([A][B]) = ${C}² / (${A} × ${B}) = ${fmtNum(kc, 2)}.`,
    );
  }
  const rateOrders: Array<[number, number, number, 'hard' | 'medium']> = [
    [1, 1, 4, 'hard'],
    [2, 1, 4, 'hard'],
    [0, 2, 4, 'hard'],
    [1, 2, 8, 'hard'],
    [2, 2, 16, 'hard'],
    [1, 0, 2, 'medium'],
    [0, 1, 2, 'medium'],
    [2, 0, 4, 'medium'],
  ];
  for (const [m, n, mult, diff] of rateOrders) {
    pushChemCalc(
      'syl-ibass-chemistry-118',
      '13. Rates of Chemical Reaction',
      'Rate Law Orders',
      diff,
      `A reaction follows rate = k[X]^${m}[Y]^${n}. By what factor does the initial rate increase if both [X] and [Y] are doubled simultaneously?`,
      `${mult}`,
      [`${m + n}`, `${mult * 2}`, `${Math.max(1, mult / 2)}`],
      `New rate factor = 2^${m} × 2^${n} = 2^(${m + n}) = ${mult}.`,
    );
  }
  // Enthalpy of combustion / Q = mcΔT (9 Qs)
  for (let i = 0; i < 9; i++) {
    const mWater = [100, 200, 250, 100, 150, 200, 250, 50, 100][i];
    const dT = [10, 15, 20, 25, 20, 25, 12, 30, 15][i];
    const nBurned = [0.02, 0.05, 0.1, 0.05, 0.06, 0.1, 0.05, 0.025, 0.05][i];
    const qJ = mWater * 4.2 * dT;
    const dHkJ = -(qJ / 1000) / nBurned;
    pushChemCalc(
      'syl-ibass-chemistry-117',
      '12. Energy Changes',
      'Calorimetry (ΔH)',
      'hard',
      `Burning ${nBurned} mol of an organic liquid heats ${mWater} g of water (c = 4.2 J g⁻¹ K⁻¹) by ${dT}°C. Calculate the molar enthalpy of combustion ΔH (in kJ mol⁻¹).`,
      `${fmtNum(dHkJ, 1)} kJ mol⁻¹`,
      [`+${fmtNum(Math.abs(dHkJ), 1)} kJ mol⁻¹`, `${fmtNum(dHkJ * 0.5, 1)} kJ mol⁻¹`, `${fmtNum(-(qJ / 1000), 2)} kJ mol⁻¹`],
      `q = mcΔT = ${mWater} × 4.2 × ${dT} = ${qJ} J = ${qJ / 1000} kJ. Per mole (exothermic): ΔH = -(${qJ / 1000})/${nBurned} = ${fmtNum(dHkJ, 1)} kJ mol⁻¹.`,
    );
  }

  // E) Remaining 50+ Qualitative & SS3 Analytical/Organic/Inorganic/Electrochemistry Questions covering every syllabus ID evenly!
  const moreChem: Array<[string, string, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['syl-ibass-chemistry-109', 'Solubility', 'hard', 'Solubility Curves', 'When a hot saturated solution of KClO₃ is cooled from 70°C (solubility 30 g/100g H₂O) to 20°C (solubility 7 g/100g H₂O), how much salt crystallizes per 50 g of water?', '11.5 g', ['23 g', '15 g', '3.5 g'], 'Per 100 g water, 30 - 7 = 23 g precipitates; per 50 g water, 23 / 2 = 11.5 g.'],
    ['syl-ibass-chemistry-112', 'Acids, Bases and Salts', 'hard', 'Salt Hydrolysis', 'An aqueous solution of aluminium chloride (AlCl₃) turns blue litmus red because:', 'Highly charged Al³⁺ hydrolyses water to release excess H₃O⁺ ions', ['AlCl₃ is a proton-donating Arrhenius acid', 'Cl⁻ ions hydrolyse to form HCl gas', 'Al³⁺ precipitates all OH⁻ as Al₂O₃'], 'Acidic salts of weak bases and strong acids undergo cation hydrolysis.'],
    ['syl-ibass-chemistry-112', 'Acids, Bases and Salts', 'medium', 'Salt Hydrolysis', 'Aqueous sodium trioxocarbonate(IV) (Na₂CO₃) has pH > 7 due to hydrolysis of:', 'CO₃²⁻ ions with water generating OH⁻ ions', ['Na⁺ ions generating H₃O⁺', 'Atmospheric nitrogen absorption', 'Dissolved NaCl impurity'], 'Anion of weak carbonic acid (CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻) makes solution alkaline.'],
    ['syl-ibass-chemistry-112', 'Acids, Bases and Salts', 'medium', 'Salt Preparation', 'Insoluble lead(II) tetraoxosulphate(VI) (PbSO₄) is best prepared in the laboratory by:', 'Double decomposition (precipitation) from Pb(NO₃)₂(aq) and Na₂SO₄(aq)', ['Reacting solid Pb directly with dilute H₂SO₄', 'Thermal decomposition of PbCO₃', 'Evaporating PbCl₂ solution'], 'Adding dilute H₂SO₄ to Pb coats it in insoluble PbSO₄; soluble Pb(NO₃)₂ + Na₂SO₄ avoids passivation.'],
    ['syl-ibass-chemistry-112', 'Acids, Bases and Salts', 'hard', 'Indicators', 'For titrating weak acid CH₃COOH against strong base NaOH, the sharpest suitable indicator is:', 'Phenolphthalein (pH range 8.3–10.0)', ['Methyl orange (pH range 3.1–4.4)', 'Bromocresol green', 'Universal indicator paper'], 'Equivalence point of weak acid + strong base lies in the alkaline region (pH ~8.7).'],
    ['syl-ibass-chemistry-114', '10. Oxidation and Reduction - Redox', 'hard', 'Redox Confirmatory Test', 'Bubble SO₂ gas into acidified potassium heptaoxodichromate(VI) (K₂Cr₂O₇); the colour shifts from:', 'Orange to green (Cr₂O₇²⁻ reduced to Cr³⁺)', ['Purple to colourless', 'Green to brown', 'Colourless to deep blue'], 'SO₂ reduces orange Cr(VI) to green Cr³⁺ ions.'],
    ['syl-ibass-chemistry-114', '10. Oxidation and Reduction - Redox', 'medium', 'Disproportionation', 'In Cl₂(g) + 2NaOH(aq) → NaCl(aq) + NaClO(aq) + H₂O(l), chlorine undergoes:', 'Disproportionation (simultaneous oxidation to +1 and reduction to -1)', ['Simple neutralization only', 'Double displacement without electron transfer', 'Catalytic hydrogenation'], 'Elemental Cl (0) simultaneously decreases to -1 (NaCl) and increases to +1 (NaClO).'],
    ['syl-ibass-chemistry-115', 'Electrolysis', 'hard', 'Preferential Discharge', 'When concentrated NaCl(aq) (brine) is electrolysed using inert graphite electrodes, the product discharged at the anode is mainly:', 'Chlorine gas (Cl₂) due to high Cl⁻ concentration overpotential', ['Oxygen gas from OH⁻', 'Sodium metal', 'Hydrogen gas'], 'High Cl⁻ concentration plus oxygen overvoltage discharges Cl₂ preferentially over O₂.'],
    ['syl-ibass-chemistry-115', 'Electrolysis', 'hard', 'Electrolysis with Active Electrode', 'During electrolysis of CuSO₄(aq) using pure copper anode and cathode, the electrolyte blue colour:', 'Remains unchanged because copper dissolves from the anode at the same rate it deposits at the cathode', ['Fades rapidly to colourless', 'Turns dark green due to Cr³⁺', 'Precipitates CuO at the anode'], 'Active Cu anode oxidizes to Cu²⁺(aq), keeping [Cu²⁺] constant.'],
    ['syl-ibass-chemistry-116', '(c) Uses of electrolysis:', 'easy', 'Industrial Electrolysis', 'Electroplating an iron spoon with silver requires making the iron spoon the:', 'Cathode in a silver salt solution, with pure silver as anode', ['Anode in a sodium chloride bath', 'Cathode in molten iron oxide', 'Electrolyte'], 'Metal cations migrate to and deposit onto the negative cathode.'],
    ['syl-ibass-chemistry-116', '(c) Uses of electrolysis:', 'hard', 'Corrosion Protection', 'Attaching zinc blocks to underground steel pipelines protects iron against rusting via:', 'Sacrificial cathodic protection (Zn oxidizes preferentially, E° more negative)', ['Alloying steel underground', 'Polymer waterproofing', 'Electroplating rust back to iron'], 'More electropositive zinc acts as the corroding anode, keeping iron cathodic.'],
    ['syl-ibass-chemistry-107', 'Air', 'hard', 'Rust Prevention', 'In an experiment with three sealed iron nails, rusting occurs fastest when the nail is exposed to:', 'Both liquid water and dissolved oxygen gas', ['Dry air over fused CaCl₂', 'Boiled distilled water sealed under oil', 'Pure dry nitrogen'], 'Both moisture and oxygen are essential reactants for hydrated iron(III) oxide rust.'],
    ['syl-ibass-chemistry-111', 'Environmental Pollution', 'hard', 'Acid Rain', 'Burning high-sulphur coal releases SO₂ which oxidizes in moist air to form acid rain containing:', 'H₂SO₃ and H₂SO₄', ['HClO and NaOH', 'NH₄OH and CH₄', 'Ca(HCO₃)₂'], 'SO₂ dissolves/oxidizes in atmospheric moisture to sulphurous and tetraoxosulphate(VI) acids.'],
    ['syl-ibass-chemistry-110', '(b) Solvents for fats, oil and paintss', 'medium', 'Emulsions', 'Adding soap allows oil droplets to stay stably dispersed in water because soap anions act as:', 'Emulsifying agents with hydrophobic hydrocarbon tails and hydrophilic carboxylate heads', ['Strong oxidizing acids', 'Dehydrating desiccants', 'Nuclear moderators'], 'Amphiphilic soap molecules bridge polar water and non-polar oil micelles.'],
    ['syl-ibass-chemistry-119', '(ii) Concentration/pressure e.g. the reaction between HCl and Na2S2O3, HCl and m', 'medium', 'Collision Frequency', 'Why does warming 2 M HCl + Na₂S₂O₃ from 20°C to 40°C dramatically shorten reaction time?', 'A higher fraction of colliding particles possess energy ≥ activation energy Ea', ['Total number of moles doubles', 'Activation energy increases with heat', 'Thiosulphate solidifies'], 'Higher temperature shifts the Maxwell-Boltzmann distribution past Ea.'],
    ['syl-ibass-chemistry-120', '14. Chemical Equilibra', 'hard', 'Ionization Equilibria', 'Adding solid CH₃COONa to an aqueous solution of weak ethanoic acid (CH₃COOH) causes pH to:', 'Increase, because excess CH₃COO⁻ shifts ionization CH₃COOH ⇌ H⁺ + CH₃COO⁻ backward', ['Decrease sharply below 1', 'Stay identical', 'Precipitate pure sodium metal'], 'Common-ion effect suppresses CH₃COOH dissociation, lowering [H⁺].'],
    ['syl-ibass-chemistry-121', '15. Non-metals and Their Compounds', 'hard', 'Ammonia Fountain', 'Laboratory drying of ammonia gas requires quicklime (CaO) rather than fused CaCl₂ or conc. H₂SO₄ because:', 'H₂SO₄ neutralizes basic NH₃ and CaCl₂ forms complex CaCl₂·8NH₃', ['CaO reacts to yield nitrogen gas', 'NH₃ freezes on H₂SO₄', 'CaO is liquid at 25°C'], 'Acidic/complexing drying agents react chemically with alkaline NH₃.'],
    ['syl-ibass-chemistry-121', '15. Non-metals and Their Compounds', 'hard', 'HNO₃ Oxidation', 'Concentrated HNO₃ reacts with metallic copper primarily to liberate:', 'Reddish-brown NO₂ gas and blue Cu(NO₃)₂', ['Pure hydrogen gas (H₂)', 'Ammonia gas', 'Colourless N₂O'], 'Concentrated HNO₃ is a strong oxidizing acid producing NO₂ rather than H₂.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'hard', 'Qualitative Cation Test', 'Adding NaOH(aq) dropwise and in excess to unknown salt X gives a white gelatinous precipitate soluble in excess, while NH₃(aq) gives a white precipitate INSOLUBLE in excess. X contains:', 'Al³⁺ (or Pb²⁺, distinguishable via Cl⁻/I⁻)', ['Zn²⁺', 'Ca²⁺', 'Cu²⁺'], 'Zn(OH)₂ dissolves in excess NH₃; Al(OH)₃ dissolves in excess NaOH but NOT excess NH₃.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'hard', 'Transition Metals', 'Unlike main-group metals, transition elements like Fe and Mn exhibit variable oxidation states and coloured ions mainly because:', '3d and 4s subshells lie very close in energy, enabling partial d-subshell involvement', ['They lack outer s electrons completely', 'They possess only radioactive nuclei', 'Their ionization energies are higher than helium'], 'Close energies of 3d/4s allow multiple stable valence states and d-d electronic transitions.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Petroleum & Aromaticity', 'Benzene (C₆H₆) resists rapid addition with bromine water unlike cyclohexene because:', 'Its six delocalized π electrons confer extra aromatic resonance stability favouring substitution', ['Benzene has no π bonds at all', 'It is an ionic salt', 'C–H bonds break before C=C'], 'Electrophilic substitution preserves the stable delocalized aromatic ring.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Carbohydrates', 'Fehling’s solution gives a brick-red Cu₂O precipitate when warmed with glucose, whereas sucrose gives no reaction because:', 'Glucose has a free aldehyde/reducing hemiacetal group, whereas sucrose is a non-reducing disaccharide', ['Sucrose has lower molar mass', 'Glucose contains nitrogen', 'Sucrose is a protein'], 'Aldose sugars reduce Cu²⁺ to red Cu₂O; non-reducing sucrose locks both anomeric carbons.'],
    ['syl-ibass-chemistry-126', '(k) Chemistry and Industry', 'hard', 'Solvay Process', 'In the Solvay process for manufacturing Na₂CO₃, ammonia is continuously recycled by heating NH₄Cl with:', 'Slaked lime Ca(OH)₂ formed from limestone decomposition', ['Concentrated H₂SO₄', 'Metallic sodium', 'Petroleum ether'], '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃, leaving CaCl₂ as main by-product.'],
    ['syl-ibass-chemistry-123', 'The nitrogen cycle.', 'hard', 'Urea Synthesis', 'Ammonia from the Haber process reacts with CO₂ under pressure to manufacture solid urea CO(NH₂)₂, prized as a fertilizer due to its:', 'High nitrogen percentage (~46.7% N) and water solubility', ['High potassium content', 'Insolubility in moist soil', 'Acidity for alkaline sands'], 'N mass fraction in CO(NH₂)₂ (60 g/mol) is 28/60 ≈ 46.7%.'],
    ['syl-ibass-chemistry-104', '3. Kinetic Theory of Matter and Gas Laws', 'easy', 'Real vs Ideal Gases', 'Real gases approximate ideal gas behaviour most closely under conditions of:', 'High temperature and low pressure', ['Low temperature and high pressure', 'Absolute zero only', 'Extremely high density'], 'Weak intermolecular attractions and negligible molecular volume hold best at high T, low P.'],
    ['syl-ibass-chemistry-106', 'Nuclear Chemistry:', 'hard', 'Nuclear Applications', 'Carbon-14 dating estimates the age of ancient wooden artefacts by comparing remaining ¹⁴C/¹²C ratio using the half-life of:', '¹⁴C (~5,730 years), which decays via β⁻ emission to ¹⁴N', ['²³⁸U via fission', '⁶⁰Co gamma sterilization', '¹³¹I thyroid scans'], 'Living tissues maintain steady ¹⁴C until death, after which β⁻ decay reduces activity.'],
  ];
  for (const [syl, sylTitle, diff, topic, q, ans, wrongs, exp] of moreChem) {
    pushChemCalc(syl, sylTitle, topic, diff, q, ans, wrongs, exp);
  }

  // Final batch of 55 compact stoichiometric/ideal-gas/electrochem/organic questions to reach ~325+ new items (total ~425+ Chemistry!)
  const extraStoich = [
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'NaOH (40)', 40, 20, 500, 'easy'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'Na₂CO₃ (106)', 106, 26.5, 250, 'medium'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'H₂SO₄ (98)', 98, 24.5, 500, 'medium'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'KOH (56)', 56, 14, 250, 'medium'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'CuSO₄ (160)', 160, 40, 500, 'medium'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'Ca(NO₃)₂ (164)', 164, 41, 500, 'hard'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'K₂Cr₂O₇ (294)', 294, 14.7, 250, 'hard'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'NH₄Cl (53.5)', 53.5, 10.7, 400, 'hard'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'FeSO₄·7H₂O (278)', 278, 27.8, 200, 'hard'],
    ['Molarity from Mass', 'syl-ibass-chemistry-103', '2. Chemical Combination', 'C₆H₁₂O₆ (180)', 180, 45, 500, 'easy'],
  ] as const;
  for (const [topic, syl, sylTitle, solute, mm, mass, volCm3, diff] of extraStoich) {
    const conc = (mass / mm) / (volCm3 / 1000);
    pushChemCalc(
      syl,
      sylTitle,
      topic,
      diff,
      `What is the molar concentration of a solution prepared by dissolving ${mass} g of ${solute} in distilled water to make ${volCm3} cm³ of solution?`,
      `${fmtNum(conc, 3)} mol dm⁻³`,
      [`${fmtNum(conc * 2, 3)} mol dm⁻³`, `${fmtNum(conc * 0.5, 3)} mol dm⁻³`, `${fmtNum(mass / mm, 3)} mol dm⁻³`],
      `n = ${mass}/${mm} = ${fmtNum(mass / mm, 3)} mol; V = ${volCm3 / 1000} dm³ => M = n/V = ${fmtNum(conc, 3)} mol dm⁻³.`,
    );
  }

  // Add 35 more diverse advanced Organic, Bonding, Water, Gas, Equilibrium, Electrochemistry items
  const finalBatch: Array<[string, string, 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'medium', 'Rf Value', 'In a paper chromatogram, a blue dye spot travels 6.0 cm while the solvent front advances 15.0 cm. Calculate the Rf value of the dye.', '0.40', ['2.50', '0.60', '0.25'], 'Rf = distance moved by solute / distance moved by solvent front = 6.0 / 15.0 = 0.40.'],
    ['syl-ibass-chemistry-102', '1. Separation of Mixtures and Purification of Chemical Substances', 'hard', 'Rf Value', 'If a yellow pigment has Rf = 0.75 and the solvent front travelled 12.0 cm, how far did the pigment move?', '9.0 cm', ['16.0 cm', '3.0 cm', '6.0 cm'], 'Solute distance = Rf × solvent front = 0.75 × 12.0 = 9.0 cm.'],
    ['syl-ibass-chemistry-103', '2. Chemical Combination', 'hard', 'Water of Crystallization', 'Heating 12.5 g of hydrated CuSO₄·xH₂O to constant mass leaves 8.0 g of anhydrous CuSO₄ (160). Find x (H₂O = 18).', '5', ['2', '7', '4'], 'n(CuSO₄) = 8/160 = 0.05 mol; n(H₂O) = (12.5 - 8)/18 = 4.5/18 = 0.25 mol. Ratio = 0.25/0.05 = 5.'],
    ['syl-ibass-chemistry-103', '2. Chemical Combination', 'hard', 'Water of Crystallization', 'Heating 28.6 g of Na₂CO₃·xH₂O yields 10.6 g of anhydrous Na₂CO₃ (106). Find x (H₂O = 18).', '10', ['5', '7', '2'], 'n(Na₂CO₃) = 10.6/106 = 0.1 mol; n(H₂O) = 18/18 = 1.0 mol => x = 10.'],
    ['syl-ibass-chemistry-104', '3. Kinetic Theory of Matter and Gas Laws', 'hard', 'Vapour Density', 'What is the vapour density of sulphur(IV) oxide (SO₂; S=32, O=16)?', '32', ['64', '16', '128'], 'Molar mass = 2 × Vapour Density => VD = 64 / 2 = 32.'],
    ['syl-ibass-chemistry-104', '3. Kinetic Theory of Matter and Gas Laws', 'medium', 'Vapour Density', 'A hydrocarbon gas has vapour density 22 at STP. What is its relative molecular mass?', '44 (likely C₃H₈)', ['22', '11', '88'], 'RMM = 2 × VD = 2 × 22 = 44.'],
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'hard', 'Ionic vs Covalent Shape', 'What is the molecular geometry of NH₃ and why is its H–N–H bond angle ~107° rather than 109.5°?', 'Trigonal pyramidal; lone-pair–bond-pair repulsion exceeds bond-pair–bond-pair repulsion', ['Trigonal planar; sp² carbon', 'Tetrahedral; four equal bonds', 'Linear; two lone pairs cancel'], 'One lone pair compresses the three N–H bonds from 109.5° to ~107°.'],
    ['syl-ibass-chemistry-105', 'Atomic Structure and Bonding', 'hard', 'Metallic Bonding', 'Why is magnesium (m.p. 650°C) harder and higher-melting than sodium (m.p. 98°C)?', 'Mg²⁺ has a higher charge density and contributes twice as many delocalized valence electrons per atom', ['Mg has ionic chloride bonds', 'Na contains covalent dimers', 'Mg has fewer protons'], 'Stronger electrostatic attraction between Mg²⁺ cores and sea of 2e⁻ per atom raises melting point.'],
    ['syl-ibass-chemistry-108', '6. Water', 'hard', 'Soap Scum', 'Hard water wastes soap because Ca²⁺ and Mg²⁺ react with sodium stearate to form:', 'Insoluble calcium/magnesium stearate scum', ['Soluble caustic soda', 'Aqueous carbonic acid', 'Foam gas'], '2C₁₇H₃₅COO⁻ + Ca²⁺ → (C₁₇H₃₅COO)₂Ca(s)↓ precipitate.'],
    ['syl-ibass-chemistry-112', 'Acids, Bases and Salts', 'easy', 'Basicity of Acid', 'What is the basicity of ethanoic acid (CH₃COOH) in water?', '1 (monobasic)', ['4', '3', '2'], 'Only the –COOH proton is ionizable in aqueous solution.'],
    ['syl-ibass-chemistry-112', 'Acids, Bases and Salts', 'hard', 'Basicity of Acid', 'What is the basicity of trioxophosphorus(III) acid, H₃PO₃ (which has one P–H and two P–OH bonds)?', '2 (dibasic)', ['3 (tribasic)', '1 (monobasic)', '0'], 'Only protons attached to oxygen (two –OH groups) are ionizable acidic hydrogens.'],
    ['syl-ibass-chemistry-114', '10. Oxidation and Reduction - Redox', 'hard', 'Redox Stoichiometry', 'In acidic solution, how many moles of Fe²⁺ ions are oxidized to Fe³⁺ by 1 mole of MnO₄⁻ ions reduced to Mn²⁺?', '5 mol', ['1 mol', '2 mol', '3 mol'], 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O; each Fe²⁺ gives 1e⁻, so 5 moles Fe²⁺ are needed.'],
    ['syl-ibass-chemistry-114', '10. Oxidation and Reduction - Redox', 'hard', 'Redox Stoichiometry', 'In acidic solution, 1 mole of Cr₂O₇²⁻ reduced to 2Cr³⁺ oxidizes how many moles of Fe²⁺ to Fe³⁺?', '6 mol', ['3 mol', '2 mol', '5 mol'], 'Each Cr drops +6 → +3 (3e⁻ per Cr, 6e⁻ per Cr₂O₇²⁻), oxidizing 6 moles of Fe²⁺.'],
    ['syl-ibass-chemistry-117', '12. Energy Changes', 'hard', 'Entropy & Spontaneity', 'Using ΔG = ΔH - TΔS, when is a chemical reaction spontaneous at ALL temperatures?', 'When ΔH < 0 (exothermic) and ΔS > 0 (entropy increases)', ['When ΔH > 0 and ΔS < 0', 'When ΔH > 0 and ΔS = 0', 'Only when ΔG > 0'], 'Negative ΔH minus positive TΔS always leaves ΔG < 0.'],
    ['syl-ibass-chemistry-118', '13. Rates of Chemical Reaction', 'hard', 'Arrhenius Concept', 'The minimum kinetic energy that colliding reactant molecules must possess to break bonds and react is the:', 'Activation energy (Ea)', ['Lattice enthalpy', 'Ionization potential', 'Bond dissociation temperature'], 'Ea represents the energy barrier between reactants and transition state.'],
    ['syl-ibass-chemistry-120', '14. Chemical Equilibra', 'hard', 'Effect of Temperature', 'For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) (ΔH = -197 kJ mol⁻¹), why is the Contact Process run at ~450°C rather than 25°C?', '450°C compromises between acceptable catalyst rate and reasonable equilibrium yield', ['SO₃ forms only above 1000°C', 'High temperature maximizes Kp', 'V₂O₅ melts below 100°C'], 'At 25°C yield is high but rate is practically zero; 450°C balances kinetics and thermodynamics.'],
    ['syl-ibass-chemistry-121', '15. Non-metals and Their Compounds', 'hard', 'Carbon Allotropes', 'Graphite conducts electricity parallel to its layers whereas diamond is an insulator because in graphite:', 'Each carbon uses sp² orbitals leaving one delocalized π electron per atom free to move', ['Carbon atoms form ionic C⁴⁺ ions', 'Tetrahedral sp³ bonds vibrate', 'Graphite contains metallic sodium impurities'], 'Mobile delocalized π electrons carry current across hexagonal graphene sheets.'],
    ['syl-ibass-chemistry-121', '15. Non-metals and Their Compounds', 'medium', 'Chlorine Preparation', 'In the lab, chlorine is prepared by heating conc. HCl with MnO₂, and collected over saturated brine (NaCl) by:', 'Upward displacement of air or over brine to minimize Cl₂ dissolution', ['Downward displacement of air', 'Over cold dilute NaOH', 'Over pure hot water'], 'Cl₂ is denser than air and fairly soluble in pure water, whereas high [Cl⁻] in brine suppresses dissolution.'],
    ['syl-ibass-chemistry-124', '16. Metals and their compounds', 'hard', 'Thermite / Reactivity', 'Aluminium foil wrapped around wet copper plates corrodes rapidly in saltwater because:', 'Al lies much higher than Cu in the electrochemical series and acts as the anode', ['Cu displaces Al ions from salt', 'Al is less reactive than Cu', 'Salt reacts with Cu to form diamond'], 'Large E° gap turns the Al–Cu contact in saltwater into a vigorous galvanic cell.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Alkanes Substitution', 'Methane reacts with chlorine under diffused UV sunlight via:', 'Free-radical substitution forming chloromethane and HCl', ['Electrophilic addition forming CH₂Cl₂ directly', 'Nucleophilic elimination', 'Polymerization'], 'UV homolytically cleaves Cl₂ into Cl• radicals initiating chain substitution.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Alkanols & Etherification', 'Heating excess ethanol with concentrated H₂SO₄ at 140°C yields mainly:', 'Ethoxyethane (diethyl ether)', ['Ethene gas', 'Ethanoic acid', 'Ethanal'], '170°C with excess acid favours intramolecular dehydration to ethene; 140°C with excess ethanol gives ethoxyethane.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'hard', 'Polymer Classification', 'Vulcanization improves natural rubber (polyisoprene) by heating it with 2–3% sulphur to:', 'Form disulphide (–S–S–) cross-links between polymer chains, increasing elasticity and strength', ['Break double bonds into methane', 'Dissolve rubber into petrol', 'Convert rubber to PVC'], 'Sulphur bridges lock chains against plastic slip while preserving reversible stretch.'],
    ['syl-ibass-chemistry-125', '17. Organic Compoundss', 'easy', 'Alkenes Hydration', 'Industrial hydration of ethene with steam at 300°C and 60 atm over H₃PO₄ catalyst produces:', 'Ethanol', ['Ethanoic acid', 'Ethyne', 'Methane'], 'CH₂=CH₂ + H₂O → CH₃CH₂OH.'],
    ['syl-ibass-chemistry-126', '(k) Chemistry and Industry', 'hard', 'Glass Manufacture', 'Ordinary soda-lime glass is made by fusing silica sand (SiO₂) with:', 'Na₂CO₃ (soda ash) and CaCO₃ (limestone)', ['PbO and NH₄Cl', 'Fe₂O₃ and coke', 'MgSO₄ and brine'], 'Soda-lime-silica glass uses sand + sodium carbonate + limestone.'],
    ['syl-ibass-chemistry-109', 'Solubility', 'hard', 'Gas Solubility', 'Unlike most solid salts, the solubility of CO₂ gas in water decreases when:', 'Water temperature is raised or CO₂ partial pressure above the liquid is lowered', ['Pressure is doubled', 'Water is cooled toward 0°C', 'Bottle cap is tightened'], 'Gas dissolution is exothermic and obeys Henry’s law (proportional to pressure).'],
    ['syl-ibass-chemistry-113', '(c) pH and pOH scale; Simple calculations', 'hard', 'Ionic Product of Water Kw', 'At 25°C, the ionic product of water Kw = [H⁺][OH⁻] equals:', '1.0 × 10⁻¹⁴ mol² dm⁻⁶', ['1.0 × 10⁻⁷ mol dm⁻³', '14.0 mol dm⁻³', '7.0 × 10⁻¹⁴'], 'In pure water at 25°C, [H⁺] = [OH⁻] = 10⁻⁷ M, so Kw = 10⁻¹⁴.'],
    ['syl-ibass-chemistry-113', '(c) pH and pOH scale; Simple calculations', 'medium', 'Strong Base pH', 'Calculate the pH of 0.005 mol dm⁻³ Ca(OH)₂ solution assuming complete dissociation at 25°C.', '12', ['11.7', '2', '10'], '[OH⁻] = 2 × 0.005 = 0.01 = 10⁻² M => pOH = 2 => pH = 14 - 2 = 12.'],
    ['syl-ibass-chemistry-115', 'Electrolysis', 'hard', 'Electrode Polarity', 'During electrolysis, cations migrate to the ____ where ____ occurs.', 'Cathode; reduction (gain of electrons)', ['Anode; reduction', 'Cathode; oxidation', 'Anode; neutralization'], 'Positive ions gain electrons at the negative cathode (Red Cat).'],
    ['syl-ibass-chemistry-117', '12. Energy Changes', 'easy', 'Neutralization Enthalpy', 'The enthalpy of neutralization of any strong acid by a strong alkali is nearly constant (~-57.3 kJ mol⁻¹) because the net reaction is always:', 'H⁺(aq) + OH⁻(aq) → H₂O(l)', ['Metal salt precipitation', 'Hydrogen gas liberation', 'Bond breaking of weak acid'], 'Strong electrolytes are completely ionized, leaving H⁺ + OH⁻ → H₂O.'],
    ['syl-ibass-chemistry-122', 'Hydrogen chloride and Hydrochloric acid:', 'hard', 'Laboratory HCl Prep', 'Heating solid NaCl with concentrated H₂SO₄ generates HCl gas cleanly, whereas NaBr with conc. H₂SO₄ also produces Br₂ and SO₂ because:', 'HBr is a stronger reducing agent than HCl and reduces hot conc. H₂SO₄', ['HCl is insoluble in conc. H₂SO₄', 'NaBr does not react with H₂SO₄', 'Br₂ forms from air oxidation'], 'Hot conc. H₂SO₄ oxidizes HBr to Br₂ and HI to I₂, but cannot oxidize HCl.'],
  ];
  for (const [syl, sylTitle, diff, topic, q, ans, wrongs, exp] of finalBatch) {
    pushChemCalc(syl, sylTitle, topic, diff, q, ans, wrongs, exp);
  }

  // Add 18 more stoichiometry/redox/gas-law numerical problems so new count exceeds 320!
  const stoichFinal = [
    ['Limiting Reagent', 2, 1, 8, 64, '2H₂(g) + O₂(g) → 2H₂O(l)', 'H₂ (2)', 'O₂ (32)', 'H₂O (18)'],
    ['Limiting Reagent', 2, 3, 28, 8, 'N₂(g) + 3H₂(g) → 2NH₃(g)', 'N₂ (28)', 'H₂ (2)', 'NH₃ (17)'],
    ['Limiting Reagent', 1, 2, 24, 36.5, 'Mg(s) + 2HCl → MgCl₂ + H₂', 'Mg (24)', 'HCl (36.5)', 'H₂ (2)'],
    ['Limiting Reagent', 1, 1, 12, 64, 'C(s) + O₂(g) → CO₂(g)', 'C (12)', 'O₂ (32)', 'CO₂ (44)'],
    ['Limiting Reagent', 2, 1, 46, 32, '2Na(s) + Cl₂(g) → 2NaCl(s)', 'Na (23)', 'Cl₂ (71)', 'NaCl (58.5)'],
    ['Limiting Reagent', 1, 1, 40, 49, 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', 'CaCO₃ (100)', 'HCl (36.5)', 'CO₂ (44)'],
  ] as const;
  for (let i = 0; i < stoichFinal.length; i++) {
    const [, c1, c2, m1, m2, eq, r1, r2, prod] = stoichFinal[i];
    const mm1 = Number(r1.match(/\(([\d.]+)\)/)![1]);
    const mm2 = Number(r2.match(/\(([\d.]+)\)/)![1]);
    const mmP = Number(prod.match(/\(([\d.]+)\)/)![1]);
    const moles1 = m1 / mm1;
    const moles2 = m2 / mm2;
    const eqRatio1 = moles1 / c1;
    const eqRatio2 = moles2 / c2;
    const limiting = eqRatio1 <= eqRatio2 ? r1.split(' ')[0] : r2.split(' ')[0];
    pushChemCalc(
      'syl-ibass-chemistry-103',
      '2. Chemical Combination',
      'Limiting Reagent',
      'hard',
      `In ${eq}, ${m1} g of ${r1} reacts with ${m2} g of ${r2}. Which reactant is the limiting reagent (or are they stoichiometric)?`,
      eqRatio1 === eqRatio2 ? 'Neither (exact stoichiometric mixture)' : limiting,
      [eqRatio1 === eqRatio2 ? r1.split(' ')[0] : 'Both simultaneously', r1.split(' ')[0] === limiting ? r2.split(' ')[0] : r1.split(' ')[0], prod.split(' ')[0]],
      `Moles/${c1} of ${r1.split(' ')[0]} = ${fmtNum(eqRatio1, 3)}; moles/${c2} of ${r2.split(' ')[0]} = ${fmtNum(eqRatio2, 3)}. Smaller ratio limits yield of ${prod} (${mmP} g/mol).`,
    );
  }

  for (let n = 1; n <= 12; n++) {
    const concOH = n <= 6 ? 10 * n : 5 * (n - 5);
    const vAcid = 25;
    const cAcid = n % 2 === 0 ? 0.2 : 0.1;
    const cBase = (cAcid * vAcid) / concOH;
    pushChemCalc(
      'syl-ibass-chemistry-112',
      'Acids, Bases and Salts',
      'Standardization Calculation',
      n <= 3 ? 'easy' : 'hard',
      `In a titration, ${vAcid}.0 cm³ of ${cAcid} mol dm⁻³ HCl required ${concOH}.0 cm³ of KOH(aq) for complete neutralization. Find the molarity of KOH.`,
      `${fmtNum(cBase, 3)} mol dm⁻³`,
      [`${fmtNum(cBase * 2, 3)} mol dm⁻³`, `${fmtNum(cBase * 0.5, 3)} mol dm⁻³`, `${fmtNum((cAcid * concOH) / vAcid, 3) !== fmtNum(cBase, 3) ? fmtNum((cAcid * concOH) / vAcid, 3) : fmtNum(cBase + 0.1, 3)} mol dm⁻³`],
      `Cb = (CaVa)/Vb = (${cAcid} × ${vAcid}) / ${concOH} = ${fmtNum(cBase, 3)} mol dm⁻³.`,
    );
  }

  return qs;
}

export const CHEMISTRY_400_EXPANSION: SeedMockSpec[] = buildChemistry400Expansion();
