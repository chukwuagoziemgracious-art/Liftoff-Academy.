import type { SeedMockSpec } from './types.ts';
import { fmtFrac, fmtNum, gcd, makeCalcQuestion } from './calc-helpers.ts';

function buildMath400Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let salt = 1;

  // 1. syl-ibass-math-4: Number bases / Modular Arithmetic (14 Qs)
  const baseCases = [
    { d1: 2, d0: 3, e1: 1, e0: 4, b: 6 },
    { d1: 3, d0: 2, e1: 2, e0: 3, b: 7 },
    { d1: 2, d0: 4, e1: 1, e0: 3, b: 5 },
    { d1: 3, d0: 4, e1: 2, e0: 2, b: 8 },
    { d1: 4, d0: 5, e1: 1, e0: 4, b: 7 },
    { d1: 5, d0: 3, e1: 2, e0: 4, b: 6 },
    { d1: 4, d0: 3, e1: 3, e0: 5, b: 9 },
  ];
  for (const c of baseCases) {
    const sum = (c.d1 + c.e1) * c.b + (c.d0 + c.e0);
    const s2 = Math.floor(sum / (c.b * c.b));
    const rem = sum % (c.b * c.b);
    const s1 = Math.floor(rem / c.b);
    const s0 = rem % c.b;
    const rhs = `${s2 > 0 ? s2 : ''}${s1}${s0}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-4',
        syllabusTopicTitle: 'Number bases/Modular Arithmetic',
        topic: 'Number Base Equations',
        difficulty: 'hard',
        questionText: `Find the positive number base b such that ${c.d1}${c.d0}_b + ${c.e1}${c.e0}_b = ${rhs}_b.`,
        correct: `${c.b}`,
        wrongs: [`${c.b - 1}`, `${c.b + 1}`, `${c.b + 2}`],
        explanation: `Convert to base 10: (${c.d1}b+${c.d0}) + (${c.e1}b+${c.e0}) = ${s2 > 0 ? `${s2}b²+` : ''}${s1}b+${s0}, which simplifies cleanly to b = ${c.b}.`,
        salt: salt++,
      }),
    );
  }
  const modCases = [
    { a: 3, b: 4, m: 7, ans: 6 },
    { a: 4, b: 3, m: 9, ans: 3 },
    { a: 5, b: 2, m: 8, ans: 2 },
    { a: 2, b: 3, m: 5, ans: 4 },
    { a: 7, b: 3, m: 10, ans: 9 },
    { a: 3, b: 2, m: 11, ans: 8 },
    { a: 5, b: 1, m: 6, ans: 5 },
  ];
  for (const mc of modCases) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-4',
        syllabusTopicTitle: 'Number bases/Modular Arithmetic',
        topic: 'Modular Equations',
        difficulty: 'medium',
        questionText: `Find the least positive integer x satisfying ${mc.a}x ≡ ${mc.b} (mod ${mc.m}).`,
        correct: `${mc.ans}`,
        wrongs: [`${(mc.ans + 1) % mc.m || mc.m}`, `${(mc.ans + 2) % mc.m || mc.m}`, `${mc.m - mc.ans || 1}`],
        explanation: `Testing values modulo ${mc.m}: ${mc.a}(${mc.ans}) = ${mc.a * mc.ans} ≡ ${mc.b} (mod ${mc.m}).`,
        salt: salt++,
      }),
    );
  }

  // 2. syl-ibass-math-5: Fractions, Decimals, Approximations and Percentages (14 Qs)
  const pctCases = [
    { cp: 4000, profitPct: 20, discPct: 20 },
    { cp: 6000, profitPct: 25, discPct: 25 },
    { cp: 8000, profitPct: 35, discPct: 10 },
    { cp: 5000, profitPct: 26, discPct: 10 },
    { cp: 10000, profitPct: 44, discPct: 20 },
    { cp: 12000, profitPct: 19, discPct: 15 },
    { cp: 15000, profitPct: 36, discPct: 15 },
  ];
  for (const p of pctCases) {
    const sp = (p.cp * (100 + p.profitPct)) / 100;
    const mp = (sp * 100) / (100 - p.discPct);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-5',
        syllabusTopicTitle: 'Fractions, Decimals, Approximations and Percentages',
        topic: 'Marked Price & Discount',
        difficulty: 'hard',
        questionText: `A trader buys an item for ₦${p.cp.toLocaleString()} and allows a ${p.discPct}% discount on the marked price yet still makes a ${p.profitPct}% profit. Calculate the marked price.`,
        correct: `₦${fmtNum(mp)}`,
        wrongs: [
          `₦${fmtNum((p.cp * (100 + p.profitPct + p.discPct)) / 100)}`,
          `₦${fmtNum(sp)}`,
          `₦${fmtNum((sp * (100 + p.discPct)) / 100)}`,
        ],
        explanation: `Selling price = ${p.cp} × ${(100 + p.profitPct) / 100} = ₦${fmtNum(sp)}. Since SP = ${(100 - p.discPct) / 100} × Marked Price, MP = ${fmtNum(sp)} ÷ ${(100 - p.discPct) / 100} = ₦${fmtNum(mp)}.`,
        salt: salt++,
      }),
    );
  }
  const errCases = [
    { L: 20, dL: 1, W: 10, dW: 0.5 },
    { L: 25, dL: 0.5, W: 20, dW: 0.4 },
    { L: 50, dL: 1, W: 25, dW: 0.5 },
    { L: 40, dL: 1.2, W: 10, dW: 0.2 },
    { L: 10, dL: 0.3, W: 5, dW: 0.1 },
    { L: 20, dL: 0.6, W: 25, dW: 0.5 },
    { L: 50, dL: 1.5, W: 20, dW: 0.6 },
  ];
  for (const e of errCases) {
    const pctL = (e.dL / e.L) * 100;
    const pctW = (e.dW / e.W) * 100;
    const totalPct = pctL + pctW;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-5',
        syllabusTopicTitle: 'Fractions, Decimals, Approximations and Percentages',
        topic: 'Compound Percentage Error',
        difficulty: 'hard',
        questionText: `A rectangle is measured as ${e.L} cm ± ${e.dL} cm by ${e.W} cm ± ${e.dW} cm. Find the maximum percentage error in its calculated area.`,
        correct: `${fmtNum(totalPct)}%`,
        wrongs: [
          `${fmtNum(Math.abs(pctL - pctW) || 1)}%`,
          `${fmtNum(pctL * pctW)}%`,
          `${fmtNum(totalPct / 2)}%`,
        ],
        explanation: `Max % error in product Area = L×W is (% error in L) + (% error in W) = ${fmtNum(pctL)}% + ${fmtNum(pctW)}% = ${fmtNum(totalPct)}%.`,
        salt: salt++,
      }),
    );
  }

  // 3. syl-ibass-math-6: Indices, Logarithms and Surds (18 Qs)
  const expQuadCases = [
    { r1: 2, r2: 4, x1: 1, x2: 2 },
    { r1: 2, r2: 8, x1: 1, x2: 3 },
    { r1: 4, r2: 8, x1: 2, x2: 3 },
    { r1: 1, r2: 4, x1: 0, x2: 2 },
    { r1: 1, r2: 8, x1: 0, x2: 3 },
    { r1: 4, r2: 16, x1: 2, x2: 4 },
  ];
  for (const q of expQuadCases) {
    const b = q.r1 + q.r2;
    const c = q.r1 * q.r2;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-6',
        syllabusTopicTitle: 'Indices, Logarithms and Surds',
        topic: 'Exponential Equations',
        difficulty: 'hard',
        questionText: `Find the sum of all real values of x satisfying 2^(2x) − ${b}(2^x) + ${c} = 0.`,
        correct: `${q.x1 + q.x2}`,
        wrongs: [`${b}`, `${q.x1 * q.x2 || -b}`, `${q.x1 + q.x2 + 2}`],
        explanation: `Let u = 2^x: u² − ${b}u + ${c} = (u − ${q.r1})(u − ${q.r2}) = 0 => 2^x = ${q.r1} or ${q.r2}, so x = ${q.x1} or ${q.x2}; sum = ${q.x1 + q.x2}.`,
        salt: salt++,
      }),
    );
  }
  const logCases = [
    { b: 2, k: 3, m: 5 },
    { b: 3, k: 2, m: 4 },
    { b: 5, k: 2, m: 3 },
    { b: 2, k: 4, m: 3 },
    { b: 3, k: 3, m: 2 },
    { b: 4, k: 2, m: 5 },
  ];
  for (const lc of logCases) {
    const rhs = lc.k;
    const xVal = Math.pow(lc.b, lc.k) + lc.m;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-6',
        syllabusTopicTitle: 'Indices, Logarithms and Surds',
        topic: 'Logarithmic Equations',
        difficulty: 'medium',
        questionText: `Solve for x: log_${lc.b}(x − ${lc.m}) = ${rhs}.`,
        correct: `${xVal}`,
        wrongs: [`${Math.pow(lc.b, lc.k) - lc.m}`, `${lc.b * lc.k + lc.m}`, `${Math.pow(lc.k, lc.b) + lc.m}`],
        explanation: `x − ${lc.m} = ${lc.b}^${rhs} = ${Math.pow(lc.b, lc.k)}, hence x = ${xVal}.`,
        salt: salt++,
      }),
    );
  }
  const surdCases = [
    { a: 12, p: 5, q: 2 }, // 12 / (√5 - √2) = 4(√5 + √2)
    { a: 10, p: 7, q: 2 }, // 10 / (√7 - √2) = 2(√7 + √2)
    { a: 15, p: 8, q: 3 }, // 3(√8 + √3) -> wait use prime squarefree! p:11, q:6 -> 3(√11+√6)
    { a: 18, p: 11, q: 5 }, // 3(√11 + √5)
    { a: 14, p: 10, q: 3 }, // 2(√10 + √3)
    { a: 20, p: 7, q: 3 }, // 5(√7 + √3)
  ];
  for (const s of surdCases) {
    const p = s.p === 8 ? 11 : s.p;
    const q = s.p === 8 ? 6 : s.q;
    const k = s.a / (p - q);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-6',
        syllabusTopicTitle: 'Indices, Logarithms and Surds',
        topic: 'Rationalizing Surds',
        difficulty: 'medium',
        questionText: `Rationalize the denominator and simplify completely: ${s.a} / (√${p} − √${q}).`,
        correct: `${k}(√${p} + √${q})`,
        wrongs: [
          `${k}(√${p} − √${q})`,
          `${k + 1}(√${p} + √${q})`,
          `${s.a}(√${p} + √${q})`,
        ],
        explanation: `Multiply numerator and denominator by (√${p} + √${q}): ${s.a}(√${p} + √${q}) / (${p} − ${q}) = ${k}(√${p} + √${q}).`,
        salt: salt++,
      }),
    );
  }

  // 4. syl-ibass-math-7: Sets (12 Qs)
  const setCases = [
    { total: 60, a: 35, b: 30, c: 25, ab: 15, ac: 10, bc: 8, abc: 3 },
    { total: 50, a: 28, b: 24, c: 20, ab: 10, ac: 8, bc: 6, abc: 2 },
    { total: 80, a: 45, b: 40, c: 35, ab: 18, ac: 14, bc: 12, abc: 4 },
    { total: 100, a: 55, b: 50, c: 45, ab: 22, ac: 18, bc: 15, abc: 5 },
    { total: 70, a: 40, b: 35, c: 30, ab: 15, ac: 12, bc: 10, abc: 4 },
    { total: 90, a: 50, b: 44, c: 38, ab: 20, ac: 15, bc: 11, abc: 4 },
  ];
  for (const s of setCases) {
    const union = s.a + s.b + s.c - s.ab - s.ac - s.bc + s.abc;
    const neither = s.total - union;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-7',
        syllabusTopicTitle: 'Sets',
        topic: 'Three-Set Venn Diagrams',
        difficulty: 'hard',
        questionText: `In a survey of ${s.total} SS3 students: ${s.a} study Maths, ${s.b} study Physics, ${s.c} study Chemistry; ${s.ab} study Maths & Physics, ${s.ac} study Maths & Chemistry, ${s.bc} study Physics & Chemistry, and ${s.abc} study all three. How many study NONE of the three?`,
        correct: `${neither}`,
        wrongs: [`${neither + s.abc}`, `${Math.abs(neither - s.abc) || 2}`, `${union}`],
        explanation: `|M∪P∪C| = ${s.a}+${s.b}+${s.c} − (${s.ab}+${s.ac}+${s.bc}) + ${s.abc} = ${union}. None = ${s.total} − ${union} = ${neither}.`,
        salt: salt++,
      }),
    );
    const onlyA = s.a - s.ab - s.ac + s.abc;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-7',
        syllabusTopicTitle: 'Sets',
        topic: 'Three-Set Venn Diagrams',
        difficulty: 'medium',
        questionText: `Among ${s.total} students, ${s.a} offer Maths, ${s.ab} offer Maths & Physics, ${s.ac} offer Maths & Chemistry, and ${s.abc} offer all three. How many students offer ONLY Maths among these three subjects?`,
        correct: `${onlyA}`,
        wrongs: [`${onlyA + s.abc}`, `${s.a - s.ab - s.ac}`, `${onlyA + s.ab}`],
        explanation: `Only Maths = n(M) − n(M∩P) − n(M∩C) + n(M∩P∩C) = ${s.a} − ${s.ab} − ${s.ac} + ${s.abc} = ${onlyA}.`,
        salt: salt++,
      }),
    );
  }

  // 5. syl-ibass-math-8: Polynomials (18 Qs — Further-Math Symmetric Roots & Remainder Theorem)
  const polyRoots = [
    { a: 1, b: -5, c: 3 },
    { a: 2, b: -6, c: 3 },
    { a: 2, b: 7, c: 4 },
    { a: 3, b: -6, c: 2 },
    { a: 1, b: 4, c: 2 },
    { a: 2, b: -5, c: 1 },
  ];
  for (const r of polyRoots) {
    // alpha^2 + beta^2 = (b^2 - 2ac) / a^2
    const numSq = r.b * r.b - 2 * r.a * r.c;
    const denSq = r.a * r.a;
    const ansSq = fmtFrac(numSq, denSq);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-8',
        syllabusTopicTitle: 'Polynomials',
        topic: 'Symmetric Functions of Roots',
        difficulty: 'hard',
        questionText: `If α and β are the roots of ${r.a === 1 ? '' : r.a}x² ${r.b >= 0 ? `+ ${r.b}` : `− ${Math.abs(r.b)}`}x + ${r.c} = 0, evaluate α² + β².`,
        correct: ansSq,
        wrongs: [
          fmtFrac(r.b * r.b, denSq),
          fmtFrac(r.b * r.b + 2 * r.a * r.c, denSq),
          fmtFrac(-r.b, r.a),
        ],
        explanation: `α + β = ${fmtFrac(-r.b, r.a)} and αβ = ${fmtFrac(r.c, r.a)}. α² + β² = (α + β)² − 2αβ = ${ansSq}.`,
        salt: salt++,
      }),
    );
    // 1/alpha + 1/beta = -b / c
    const ansRecip = fmtFrac(-r.b, r.c);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-8',
        syllabusTopicTitle: 'Polynomials',
        topic: 'Symmetric Functions of Roots',
        difficulty: 'medium',
        questionText: `If α and β are the roots of ${r.a === 1 ? '' : r.a}x² ${r.b >= 0 ? `+ ${r.b}` : `− ${Math.abs(r.b)}`}x + ${r.c} = 0, find the value of (1/α) + (1/β).`,
        correct: ansRecip,
        wrongs: [fmtFrac(r.b, r.c), fmtFrac(-r.b, r.a), fmtFrac(r.c, -r.b)],
        explanation: `1/α + 1/β = (α + β) / (αβ) = (−b/a) / (c/a) = −b/c = ${ansRecip}.`,
        salt: salt++,
      }),
    );
  }
  const remCases = [
    { p: 2, q: -3, r: 4, x0: 2 },
    { p: 3, q: 2, r: -5, x0: 2 },
    { p: 1, q: -4, r: 7, x0: 3 },
    { p: 2, q: 1, r: -6, x0: -2 },
    { p: 4, q: -5, r: 2, x0: -1 },
    { p: 3, q: -2, r: 1, x0: 3 },
  ];
  for (const rc of remCases) {
    const val = rc.p * Math.pow(rc.x0, 3) + rc.q * rc.x0 + rc.r;
    const divisor = rc.x0 >= 0 ? `(x − ${rc.x0})` : `(x + ${Math.abs(rc.x0)})`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-8',
        syllabusTopicTitle: 'Polynomials',
        topic: 'Remainder Theorem',
        difficulty: 'medium',
        questionText: `Find the remainder when P(x) = ${rc.p === 1 ? '' : rc.p}x³ ${rc.q >= 0 ? `+ ${rc.q}` : `− ${Math.abs(rc.q)}`}x ${rc.r >= 0 ? `+ ${rc.r}` : `− ${Math.abs(rc.r)}`} is divided by ${divisor}.`,
        correct: `${val}`,
        wrongs: [
          `${rc.p * Math.pow(-rc.x0, 3) + rc.q * -rc.x0 + rc.r}`,
          `${val + 4}`,
          `${val - 6}`,
        ],
        explanation: `By the Remainder Theorem, remainder = P(${rc.x0}) = ${val}.`,
        salt: salt++,
      }),
    );
  }

  // 6. syl-ibass-math-9: Variation (12 Qs)
  const partialVar = [
    { a: 200, b: 15, x1: 10, x2: 20, x3: 30 },
    { a: 500, b: 25, x1: 4, x2: 12, x3: 20 },
    { a: 100, b: 12, x1: 5, x2: 15, x3: 25 },
    { a: 300, b: 20, x1: 5, x2: 10, x3: 18 },
    { a: 150, b: 30, x1: 2, x2: 8, x3: 15 },
    { a: 400, b: 50, x1: 4, x2: 10, x3: 14 },
  ];
  for (const pv of partialVar) {
    const c1 = pv.a + pv.b * pv.x1;
    const c2 = pv.a + pv.b * pv.x2;
    const c3 = pv.a + pv.b * pv.x3;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-9',
        syllabusTopicTitle: 'Variation',
        topic: 'Partial Variation',
        difficulty: 'hard',
        questionText: `C is partly constant and partly varies directly as n. When n = ${pv.x1}, C = ${c1}; when n = ${pv.x2}, C = ${c2}. Find C when n = ${pv.x3}.`,
        correct: `${c3}`,
        wrongs: [`${pv.b * pv.x3}`, `${c3 - pv.a}`, `${c3 + pv.b * 2}`],
        explanation: `Subtracting C = a + bn equations gives ${c2 - c1} = b(${pv.x2 - pv.x1}) => b = ${pv.b}, a = ${pv.a}. Thus C(${pv.x3}) = ${pv.a} + ${pv.b}(${pv.x3}) = ${c3}.`,
        salt: salt++,
      }),
    );
  }
  const jointVar = [
    { k: 3, x1: 2, z1: 4, x2: 4, z2: 9 },
    { k: 4, x1: 3, z1: 9, x2: 5, z2: 25 },
    { k: 2, x1: 3, z1: 4, x2: 6, z2: 9 },
    { k: 5, x1: 2, z1: 9, x2: 3, z2: 25 },
    { k: 6, x1: 2, z1: 16, x2: 4, z2: 9 },
    { k: 3, x1: 4, z1: 9, x2: 6, z2: 4 },
  ];
  for (const jv of jointVar) {
    const y1 = fmtFrac(jv.k * jv.x1 * jv.x1, Math.sqrt(jv.z1));
    const y2 = fmtFrac(jv.k * jv.x2 * jv.x2, Math.sqrt(jv.z2));
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-9',
        syllabusTopicTitle: 'Variation',
        topic: 'Joint & Inverse Variation',
        difficulty: 'hard',
        questionText: `If y varies directly as x² and inversely as √z, and y = ${y1} when x = ${jv.x1} and z = ${jv.z1}, find y when x = ${jv.x2} and z = ${jv.z2}.`,
        correct: y2,
        wrongs: [
          fmtFrac(jv.k * jv.x2, Math.sqrt(jv.z2)),
          fmtFrac(jv.k * jv.x2 * jv.x2, jv.z2),
          fmtFrac((jv.k + 1) * jv.x2 * jv.x2, Math.sqrt(jv.z2)),
        ],
        explanation: `y = kx²/√z gives k = ${jv.k}. Substituting x = ${jv.x2}, z = ${jv.z2} yields y = ${y2}.`,
        salt: salt++,
      }),
    );
  }

  // 7. syl-ibass-math-10: Inequalities (14 Qs)
  const modIneq = [
    { a: 2, b: 3, c: 5 },
    { a: 3, b: 2, c: 7 },
    { a: 2, b: 5, c: 9 },
    { a: 4, b: 1, c: 7 },
    { a: 3, b: 4, c: 8 },
    { a: 2, b: 1, c: 11 },
    { a: 5, b: 2, c: 12 },
  ];
  for (const mi of modIneq) {
    const left = fmtFrac(mi.b - mi.c, mi.a);
    const right = fmtFrac(mi.b + mi.c, mi.a);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-10',
        syllabusTopicTitle: 'Inequalities',
        topic: 'Absolute Value Inequalities',
        difficulty: 'hard',
        questionText: `Find the range of values of x satisfying |${mi.a}x − ${mi.b}| < ${mi.c}.`,
        correct: `${left} < x < ${right}`,
        wrongs: [
          `x < ${left} or x > ${right}`,
          `${fmtFrac(-mi.b - mi.c, mi.a)} < x < ${right}`,
          `0 < x < ${right}`,
        ],
        explanation: `−${mi.c} < ${mi.a}x − ${mi.b} < ${mi.c} => ${mi.b - mi.c} < ${mi.a}x < ${mi.b + mi.c} => ${left} < x < ${right}.`,
        salt: salt++,
      }),
    );
  }
  const quadIneq = [
    { r1: -2, r2: 5 },
    { r1: -3, r2: 4 },
    { r1: 1, r2: 6 },
    { r1: -4, r2: 2 },
    { r1: 2, r2: 7 },
    { r1: -5, r2: 3 },
    { r1: 3, r2: 8 },
  ];
  for (const qi of quadIneq) {
    const b = -(qi.r1 + qi.r2);
    const c = qi.r1 * qi.r2;
    const bStr = b === 0 ? '' : b > 0 ? `+ ${b}x` : `− ${Math.abs(b)}x`;
    const cStr = c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-10',
        syllabusTopicTitle: 'Inequalities',
        topic: 'Quadratic Inequalities',
        difficulty: 'medium',
        questionText: `Solve the quadratic inequality x² ${bStr} ${cStr} ≥ 0.`,
        correct: `x ≤ ${qi.r1} or x ≥ ${qi.r2}`,
        wrongs: [
          `${qi.r1} ≤ x ≤ ${qi.r2}`,
          `x ≥ ${qi.r2}`,
          `−${Math.abs(qi.r2)} ≤ x ≤ ${Math.abs(qi.r1)}`,
        ],
        explanation: `Factorizing gives (x − ${qi.r1})(x − ${qi.r2}) ≥ 0, which holds outside the roots: x ≤ ${qi.r1} or x ≥ ${qi.r2}.`,
        salt: salt++,
      }),
    );
  }

  // 8. syl-ibass-math-11: Progressions (14 Qs)
  const apCases = [
    { a: 4, d: 3, m: 3, n: 7, k: 10 },
    { a: 5, d: 4, m: 2, n: 6, k: 12 },
    { a: 2, d: 5, m: 4, n: 9, k: 8 },
    { a: 10, d: -2, m: 3, n: 8, k: 11 },
    { a: 7, d: 3, m: 5, n: 10, k: 15 },
    { a: 1, d: 6, m: 2, n: 5, k: 10 },
    { a: 12, d: 2, m: 4, n: 7, k: 9 },
  ];
  for (const ap of apCases) {
    const tm = ap.a + (ap.m - 1) * ap.d;
    const tn = ap.a + (ap.n - 1) * ap.d;
    const sk = (ap.k / 2) * (2 * ap.a + (ap.k - 1) * ap.d);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-11',
        syllabusTopicTitle: 'Progressions',
        topic: 'Arithmetic Progression Sums',
        difficulty: 'hard',
        questionText: `The ${ap.m}th term of an AP is ${tm} and the ${ap.n}th term is ${tn}. Calculate the sum of the first ${ap.k} terms.`,
        correct: `${sk}`,
        wrongs: [
          `${ap.a + (ap.k - 1) * ap.d}`,
          `${sk + ap.k * ap.d}`,
          `${sk - ap.a * 2}`,
        ],
        explanation: `d = (${tn} − ${tm})/(${ap.n - ap.m}) = ${ap.d}, a = ${ap.a}. S_${ap.k} = (${ap.k}/2)[2(${ap.a}) + ${ap.k - 1}(${ap.d})] = ${sk}.`,
        salt: salt++,
      }),
    );
  }
  const gpCases = [
    { a: 18, num: 1, den: 3 },
    { a: 24, num: 1, den: 4 },
    { a: 30, num: 2, den: 5 },
    { a: 16, num: 3, den: 5 },
    { a: 45, num: 1, den: 4 },
    { a: 27, num: -1, den: 2 },
    { a: 36, num: 1, den: 3 },
  ];
  for (const gp of gpCases) {
    const t2 = fmtFrac(gp.a * gp.num, gp.den);
    const sInf = fmtFrac(gp.a * gp.den, gp.den - gp.num);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-11',
        syllabusTopicTitle: 'Progressions',
        topic: 'Infinite Geometric Series',
        difficulty: 'medium',
        questionText: `A geometric progression has first term ${gp.a} and second term ${t2}. Find its sum to infinity.`,
        correct: sInf,
        wrongs: [
          fmtFrac(gp.a * gp.den, gp.den + gp.num),
          fmtFrac(gp.a * gp.num, gp.den - gp.num),
          fmtFrac(gp.a * (gp.den - gp.num), gp.den),
        ],
        explanation: `Common ratio r = ${fmtFrac(gp.num, gp.den)}. S_∞ = a/(1 − r) = ${gp.a}/(1 − ${fmtFrac(gp.num, gp.den)}) = ${sInf}.`,
        salt: salt++,
      }),
    );
  }

  // 9. syl-ibass-math-12: Binary Operations (12 Qs)
  const binCases = [
    { k: 1, x: 4 },
    { k: 2, x: 3 },
    { k: 3, x: 2 },
    { k: 1, x: 7 },
    { k: 4, x: 2 },
    { k: 2, x: 5 },
  ];
  for (const bc of binCases) {
    // a * b = a + b + k*ab -> identity e = 0; inverse of x: x + inv + k*x*inv = 0 => inv = -x / (1 + k*x)
    const inv = fmtFrac(-bc.x, 1 + bc.k * bc.x);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-12',
        syllabusTopicTitle: 'Binary Operations',
        topic: 'Inverse Under Binary Operation',
        difficulty: 'hard',
        questionText: `A binary operation * on ℝ is defined by a * b = a + b + ${bc.k === 1 ? '' : bc.k}ab. Find the inverse of ${bc.x} under *.`,
        correct: inv,
        wrongs: [
          fmtFrac(bc.x, 1 + bc.k * bc.x),
          fmtFrac(-bc.x, 1 - bc.k * bc.x || 1),
          fmtFrac(1 + bc.k * bc.x, -bc.x),
        ],
        explanation: `Identity e satisfies a + e + ${bc.k}ae = a => e = 0. Solving ${bc.x} + y + ${bc.k * bc.x}y = 0 gives (${1 + bc.k * bc.x})y = -${bc.x} => y = ${inv}.`,
        salt: salt++,
      }),
    );
    // a ◇ b = a + b - c -> identity e = c; inverse of x is 2c - x
    const c = bc.k + 2;
    const inv2 = 2 * c - bc.x;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-12',
        syllabusTopicTitle: 'Binary Operations',
        topic: 'Identity & Inverse Elements',
        difficulty: 'medium',
        questionText: `If x ◇ y = x + y − ${c}, determine the inverse of ${bc.x} under ◇.`,
        correct: `${inv2}`,
        wrongs: [`${c - bc.x}`, `${-bc.x}`, `${inv2 + c}`],
        explanation: `Identity satisfies x + e − ${c} = x => e = ${c}. Inverse satisfies ${bc.x} + y − ${c} = ${c} => y = ${inv2}.`,
        salt: salt++,
      }),
    );
  }

  // 10. syl-ibass-math-13: Matrices and Determinants (16 Qs — Further Math!)
  const matScaleCases = [
    { a: 3, b: -2, c: 1, d: 4, k: 2 },
    { a: 5, b: 1, c: -2, d: 3, k: 2 },
    { a: 4, b: -3, c: 2, d: 1, k: 3 },
    { a: 2, b: 5, c: -1, d: 3, k: 3 },
    { a: 6, b: -1, c: 2, d: 2, k: 2 },
    { a: 3, b: 4, c: -2, d: 5, k: 2 },
  ];
  for (const m of matScaleCases) {
    const detA = m.a * m.d - m.b * m.c;
    const detKA = m.k * m.k * detA;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-13',
        syllabusTopicTitle: 'Matrices and Determinants',
        topic: 'Determinant Scaling',
        difficulty: 'hard',
        questionText: `If A = [[${m.a}, ${m.b}], [${m.c}, ${m.d}]], evaluate det(${m.k}A).`,
        correct: `${detKA}`,
        wrongs: [`${m.k * detA}`, `${detA}`, `${detKA + m.k}`],
        explanation: `det(A) = (${m.a})(${m.d}) − (${m.b})(${m.c}) = ${detA}. Since A is 2×2, det(${m.k}A) = ${m.k}² det(A) = ${m.k * m.k} × ${detA} = ${detKA}.`,
        salt: salt++,
      }),
    );
  }
  const singularCases = [
    { b: 4, c: 6, d: 3, offset: 2 }, // (x + 2)*3 - 24 = 0 => x = 6
    { b: 3, c: 5, d: 5, offset: -1 }, // (x - 1)*5 - 15 = 0 => x = 4
    { b: 6, c: 2, d: 4, offset: 1 }, // (x + 1)*4 - 12 = 0 => x = 2
    { b: 8, c: 3, d: 6, offset: -3 }, // (x - 3)*6 - 24 = 0 => x = 7
    { b: 5, c: 4, d: 2, offset: 3 }, // (x + 3)*2 - 20 = 0 => x = 7
  ];
  for (const sc of singularCases) {
    const xAns = (sc.b * sc.c) / sc.d - sc.offset;
    const entry = sc.offset >= 0 ? `x + ${sc.offset}` : `x − ${Math.abs(sc.offset)}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-13',
        syllabusTopicTitle: 'Matrices and Determinants',
        topic: 'Singular Matrices',
        difficulty: 'medium',
        questionText: `Find x if the matrix [[${entry}, ${sc.b}], [${sc.c}, ${sc.d}]] has no inverse.`,
        correct: `${xAns}`,
        wrongs: [`${xAns + sc.offset}`, `${xAns - 2}`, `${-xAns}`],
        explanation: `Singular matrix => determinant = 0: ${sc.d}(${entry}) − ${sc.b * sc.c} = 0 => x = ${xAns}.`,
        salt: salt++,
      }),
    );
  }
  const mat3x3Cases = [
    { a: 1, b: 2, c: 0, d: 3, e: 1, f: 4, g: 2, h: 0, i: 5 },
    { a: 2, b: -1, c: 3, d: 1, e: 4, f: 0, g: 2, h: 1, i: 2 },
    { a: 3, b: 1, c: -2, d: 0, e: 4, f: 1, g: 2, h: 3, i: 1 },
    { a: 1, b: 3, c: 2, d: 2, e: 0, f: 1, g: 4, h: 1, i: 3 },
    { a: 2, b: 1, c: 4, d: 3, e: 2, f: 0, g: 1, h: -1, i: 2 },
  ];
  for (const m of mat3x3Cases) {
    const det =
      m.a * (m.e * m.i - m.f * m.h) -
      m.b * (m.d * m.i - m.f * m.g) +
      m.c * (m.d * m.h - m.e * m.g);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-13',
        syllabusTopicTitle: 'Matrices and Determinants',
        topic: '3×3 Determinants',
        difficulty: 'hard',
        questionText: `Evaluate the 3×3 determinant of [[${m.a}, ${m.b}, ${m.c}], [${m.d}, ${m.e}, ${m.f}], [${m.g}, ${m.h}, ${m.i}]].`,
        correct: `${det}`,
        wrongs: [`${det + 6}`, `${det - 8}`, `${-det}`],
        explanation: `Expanding along row 1 gives ${m.a}(${m.e * m.i - m.f * m.h}) − ${m.b}(${m.d * m.i - m.f * m.g}) + ${m.c}(${m.d * m.h - m.e * m.g}) = ${det}.`,
        salt: salt++,
      }),
    );
  }

  // 11. syl-ibass-math-14: Euclidean Geometry (14 Qs)
  const chordCases = [
    { pa: 4, pb: 9, pc: 3 }, // pd = 12
    { pa: 6, pb: 8, pc: 4 }, // pd = 12
    { pa: 5, pb: 12, pc: 6 }, // pd = 10
    { pa: 3, pb: 16, pc: 6 }, // pd = 8
    { pa: 8, pb: 9, pc: 12 }, // pd = 6
    { pa: 4, pb: 15, pc: 5 }, // pd = 12
    { pa: 6, pb: 14, pc: 7 }, // pd = 12
  ];
  for (const ch of chordCases) {
    const pd = (ch.pa * ch.pb) / ch.pc;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-14',
        syllabusTopicTitle: 'Euclidean Geometry',
        topic: 'Intersecting Chords',
        difficulty: 'medium',
        questionText: `Two chords AB and CD intersect internally at P. If AP = ${ch.pa} cm, PB = ${ch.pb} cm, and CP = ${ch.pc} cm, find PD.`,
        correct: `${pd} cm`,
        wrongs: [`${ch.pa + ch.pb - ch.pc} cm`, `${pd + 2} cm`, `${Math.max(1, pd - 3)} cm`],
        explanation: `By the intersecting chords theorem, AP · PB = CP · PD => ${ch.pa} × ${ch.pb} = ${ch.pc} · PD => PD = ${pd} cm.`,
        salt: salt++,
      }),
    );
  }
  const polyCases = [
    { sides: 9, ext: 40, int: 140 },
    { sides: 10, ext: 36, int: 144 },
    { sides: 12, ext: 30, int: 150 },
    { sides: 15, ext: 24, int: 156 },
    { sides: 18, ext: 20, int: 160 },
    { sides: 20, ext: 18, int: 162 },
    { sides: 24, ext: 15, int: 165 },
  ];
  for (const pc of polyCases) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-14',
        syllabusTopicTitle: 'Euclidean Geometry',
        topic: 'Regular Polygons',
        difficulty: 'easy',
        questionText: `Each interior angle of a regular polygon is ${pc.int}°. How many sides does the polygon have?`,
        correct: `${pc.sides}`,
        wrongs: [`${pc.sides - 2}`, `${pc.sides + 3}`, `${Math.round(360 / pc.int)}`],
        explanation: `Exterior angle = 180° − ${pc.int}° = ${pc.ext}°. Number of sides = 360° / ${pc.ext}° = ${pc.sides}.`,
        salt: salt++,
      }),
    );
  }

  // 12. syl-ibass-math-15: Mensuration (14 Qs)
  const sectorCone = [
    { R: 12, theta: 120, r: 4 },
    { R: 15, theta: 144, r: 6 },
    { R: 18, theta: 120, r: 6 },
    { R: 20, theta: 216, r: 12 },
    { R: 10, theta: 180, r: 5 },
    { R: 24, theta: 90, r: 6 },
    { R: 15, theta: 240, r: 10 },
  ];
  for (const sc of sectorCone) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-15',
        syllabusTopicTitle: 'Mensuration',
        topic: 'Sector Folded Into Cone',
        difficulty: 'hard',
        questionText: `A sector of a circle of radius ${sc.R} cm and central angle ${sc.theta}° is folded into a right circular cone. Find the base radius of the cone.`,
        correct: `${sc.r} cm`,
        wrongs: [`${sc.r * 2} cm`, `${sc.R - sc.r} cm`, `${fmtNum(sc.r / 2)} cm`],
        explanation: `Arc length = (${sc.theta}/360) × 2π(${sc.R}) = 2πr => r = (${sc.theta}/360) × ${sc.R} = ${sc.r} cm.`,
        salt: salt++,
      }),
    );
  }
  const frustumOrCyl = [
    { r: 7, h: 12 },
    { r: 7, h: 15 },
    { r: 14, h: 10 },
    { r: 7, h: 18 },
    { r: 14, h: 6 },
    { r: 7, h: 9 },
    { r: 14, h: 15 },
  ];
  for (const fc of frustumOrCyl) {
    const volCone = (1 / 3) * (22 / 7) * fc.r * fc.r * fc.h;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-15',
        syllabusTopicTitle: 'Mensuration',
        topic: 'Cone Volume',
        difficulty: 'medium',
        questionText: `Take π = 22/7. A right circular cone has base radius ${fc.r} cm and vertical height ${fc.h} cm. Calculate its volume.`,
        correct: `${volCone} cm³`,
        wrongs: [`${volCone * 3} cm³`, `${volCone * 2} cm³`, `${volCone + 154} cm³`],
        explanation: `V = (1/3)πr²h = (1/3)(22/7)(${fc.r}²)(${fc.h}) = ${volCone} cm³.`,
        salt: salt++,
      }),
    );
  }

  // 13. syl-ibass-math-16: Loci (10 Qs — calculation + conceptual)
  const locusPairs = [
    { x1: 1, y1: 2, x2: 5, y2: 6 },
    { x1: -2, y1: 4, x2: 4, y2: 0 },
    { x1: 0, y1: 1, x2: 6, y2: 5 },
    { x1: 2, y1: -3, x2: 6, y2: 1 },
    { x1: -1, y1: 3, x2: 3, y2: 7 },
    { x1: 1, y1: 0, x2: 5, y2: 8 },
    { x1: 2, y1: 2, x2: 8, y2: 6 },
    { x1: -3, y1: 1, x2: 1, y2: 5 },
    { x1: 0, y1: -2, x2: 4, y2: 6 },
    { x1: 3, y1: 1, x2: 7, y2: 3 },
  ];
  for (const lp of locusPairs) {
    // Midpoint (mx, my), gradient of AB = (y2-y1)/(x2-x1)
    // Perpendicular bisector: (x2-x1)x + (y2-y1)y = ((x2^2-x1^2)+(y2^2-y1^2))/2
    const A = lp.x2 - lp.x1;
    const B = lp.y2 - lp.y1;
    const C = ((lp.x2 * lp.x2 - lp.x1 * lp.x1) + (lp.y2 * lp.y2 - lp.y1 * lp.y1)) / 2;
    const g = gcd(gcd(A, B), C);
    const a = A / g;
    const b = B / g;
    const c = C / g;
    const eq = `${a === 1 ? '' : a}x ${b >= 0 ? `+ ${b === 1 ? '' : b}y` : `− ${Math.abs(b) === 1 ? '' : Math.abs(b)}y`} = ${c}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-16',
        syllabusTopicTitle: 'Loci',
        topic: 'Perpendicular Bisector Locus',
        difficulty: 'hard',
        questionText: `Find the equation of the locus of a point P(x, y) equidistant from A(${lp.x1}, ${lp.y1}) and B(${lp.x2}, ${lp.y2}).`,
        correct: eq,
        wrongs: [
          `${a === 1 ? '' : a}x ${b >= 0 ? `− ${b === 1 ? '' : b}y` : `+ ${Math.abs(b) === 1 ? '' : Math.abs(b)}y`} = ${c}`,
          `${b === 1 ? '' : b}x + ${a === 1 ? '' : a}y = ${c}`,
          `${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y = ${c + 4}`,
        ],
        explanation: `Setting (x − ${lp.x1})² + (y − ${lp.y1})² = (x − ${lp.x2})² + (y − ${lp.y2})² cancels quadratic terms and simplifies to ${eq}.`,
        salt: salt++,
      }),
    );
  }

  // 14. syl-ibass-math-17: Coordinate Geometry (16 Qs — Further Math Circle & Point-to-Line)
  const circleCases = [
    { h: 3, k: -4, r: 5 },
    { h: -2, k: 5, r: 6 },
    { h: 4, k: 3, r: 7 },
    { h: -5, k: -1, r: 4 },
    { h: 6, k: -2, r: 8 },
    { h: -3, k: 6, r: 5 },
    { h: 1, k: -7, r: 9 },
    { h: -4, k: -3, r: 6 },
  ];
  for (const cc of circleCases) {
    const g2 = -2 * cc.h;
    const f2 = -2 * cc.k;
    const c = cc.h * cc.h + cc.k * cc.k - cc.r * cc.r;
    const xTerm = g2 >= 0 ? `+ ${g2}x` : `− ${Math.abs(g2)}x`;
    const yTerm = f2 >= 0 ? `+ ${f2}y` : `− ${Math.abs(f2)}y`;
    const cTerm = c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-17',
        syllabusTopicTitle: 'Coordinate Geometry',
        topic: 'Circle Equations',
        difficulty: 'hard',
        questionText: `Find the centre and radius of the circle x² + y² ${xTerm} ${yTerm} ${cTerm} = 0.`,
        correct: `Centre (${cc.h}, ${cc.k}), radius ${cc.r}`,
        wrongs: [
          `Centre (${-cc.h}, ${-cc.k}), radius ${cc.r}`,
          `Centre (${cc.h}, ${cc.k}), radius ${cc.r * cc.r}`,
          `Centre (${2 * cc.h}, ${2 * cc.k}), radius ${cc.r}`,
        ],
        explanation: `Compare with x²+y²+2gx+2fy+c=0: centre (−g, −f) = (${cc.h}, ${cc.k}) and r = √(${cc.h}² + ${cc.k}² − (${c})) = ${cc.r}.`,
        salt: salt++,
      }),
    );
  }
  const distLineCases = [
    { A: 3, B: 4, C: 10, x0: 2, y0: 1 }, // |6+4+10|/5 = 4
    { A: 3, B: -4, C: 7, x0: 4, y0: -1 }, // |12+4+7| wait use C=9 -> |12+4+9|/5 = 5
    { A: 5, B: 12, C: 11, x0: 3, y0: 0 }, // |15+0+11|/13 = 2
    { A: 5, B: -12, C: 14, x0: 5, y0: 0 }, // |25+14|/13 = 3
    { A: 8, B: 15, C: 11, x0: 5, y0: 2 }, // |40+30+11| no wait: |40+30-2| = 68/17=4 -> use C=-2!
    { A: 6, B: 8, C: -14, x0: 4, y0: 3 }, // |24+24-14| wait: use C=2 -> |24+24+2|/10 = 5!
    { A: 3, B: 4, C: -7, x0: 5, y0: 3 }, // |15+12-7|/5 = 4
    { A: 5, B: 12, C: -9, x0: 7, y0: 2 }, // |35+24-9|? use C=-7 -> |35+24-7|/13 = 52/13 = 4
  ];
  const cleanDistLines = [
    { A: 3, B: 4, C: 10, x0: 2, y0: 1, d: 4 },
    { A: 3, B: -4, C: 9, x0: 4, y0: -1, d: 5 },
    { A: 5, B: 12, C: 11, x0: 3, y0: 0, d: 2 },
    { A: 5, B: -12, C: 14, x0: 5, y0: 0, d: 3 },
    { A: 8, B: 15, C: -2, x0: 5, y0: 2, d: 4 },
    { A: 6, B: 8, C: 2, x0: 4, y0: 3, d: 5 },
    { A: 3, B: 4, C: -7, x0: 5, y0: 3, d: 4 },
    { A: 5, B: 12, C: -7, x0: 7, y0: 2, d: 4 },
  ];
  void distLineCases;
  for (const dl of cleanDistLines) {
    const bTerm = dl.B >= 0 ? `+ ${dl.B}y` : `− ${Math.abs(dl.B)}y`;
    const cTerm = dl.C >= 0 ? `+ ${dl.C}` : `− ${Math.abs(dl.C)}`;
    const den = Math.round(Math.hypot(dl.A, dl.B));
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-17',
        syllabusTopicTitle: 'Coordinate Geometry',
        topic: 'Perpendicular Distance',
        difficulty: 'hard',
        questionText: `Calculate the perpendicular distance from the point (${dl.x0}, ${dl.y0}) to the straight line ${dl.A}x ${bTerm} ${cTerm} = 0.`,
        correct: `${dl.d}`,
        wrongs: [`${dl.d * den}`, `${dl.d + 2}`, `${Math.max(1, dl.d - 1)}`],
        explanation: `d = |${dl.A}(${dl.x0}) + (${dl.B})(${dl.y0}) + (${dl.C})| / √(${dl.A}² + ${dl.B}²) = ${dl.d * den} / ${den} = ${dl.d}.`,
        salt: salt++,
      }),
    );
  }

  // 15. syl-ibass-math-18: Trigonometry (16 Qs — Special angles & Triples without calculator!)
  const triples = [
    { opp: 3, adj: 4, hyp: 5 },
    { opp: 5, adj: 12, hyp: 13 },
    { opp: 8, adj: 15, hyp: 17 },
    { opp: 7, adj: 24, hyp: 25 },
    { opp: 9, adj: 12, hyp: 15 }, // reduce or keep 6,8,10? Keep primitive + distinct
    { opp: 12, adj: 5, hyp: 13 },
    { opp: 15, adj: 8, hyp: 17 },
    { opp: 4, adj: 3, hyp: 5 },
  ];
  for (const t of triples) {
    // sin 2theta = 2 * opp * adj / hyp^2
    const sin2 = fmtFrac(2 * t.opp * t.adj, t.hyp * t.hyp);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-18',
        syllabusTopicTitle: 'Trigonometry',
        topic: 'Double-Angle Identities',
        difficulty: 'hard',
        questionText: `If θ is an acute angle and sin θ = ${fmtFrac(t.opp, t.hyp)}, evaluate sin 2θ without tables.`,
        correct: sin2,
        wrongs: [
          fmtFrac(2 * t.opp, t.hyp),
          fmtFrac(t.adj * t.adj - t.opp * t.opp, t.hyp * t.hyp),
          fmtFrac(t.opp * t.adj, t.hyp * t.hyp),
        ],
        explanation: `Using Pythagorean triple (${t.opp}, ${t.adj}, ${t.hyp}), cos θ = ${fmtFrac(t.adj, t.hyp)}. Thus sin 2θ = 2 sin θ cos θ = ${sin2}.`,
        salt: salt++,
      }),
    );
  }
  const elevCases = [
    { d: 30, angle: 30, ans: '10√3 m' },
    { d: 60, angle: 30, ans: '20√3 m' },
    { d: 45, angle: 45, ans: '45 m' },
    { d: 24, angle: 60, ans: '24√3 m' },
    { d: 36, angle: 60, ans: '36√3 m' },
    { d: 90, angle: 30, ans: '30√3 m' },
    { d: 18, angle: 60, ans: '18√3 m' },
    { d: 75, angle: 45, ans: '75 m' },
  ];
  for (const el of elevCases) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-18',
        syllabusTopicTitle: 'Trigonometry',
        topic: 'Heights & Distances (Special Angles)',
        difficulty: 'medium',
        questionText: `From a point ${el.d} m on level ground from the base of a vertical mast, the angle of elevation of the top is ${el.angle}°. Find the exact height of the mast.`,
        correct: el.ans,
        wrongs: [
          `${el.d}√2 m`,
          `${el.d / 2}√3 m`,
          `${el.d * 2} m`,
        ],
        explanation: `Height h = ${el.d} tan ${el.angle}° = ${el.ans} (using exact special-angle values tan 30° = 1/√3, tan 45° = 1, tan 60° = √3).`,
        salt: salt++,
      }),
    );
  }

  // 16. syl-ibass-math-19: Differentiation (16 Qs — Chain, Product, Trig Derivatives)
  const chainCases = [
    { a: 3, b: -2, n: 4, x0: 1 },
    { a: 2, b: 1, n: 5, x0: 0 },
    { a: 4, b: -3, n: 3, x0: 1 },
    { a: 2, b: -1, n: 6, x0: 1 },
    { a: 5, b: -4, n: 3, x0: 1 },
    { a: 3, b: 2, n: 4, x0: -1 },
    { a: 4, b: 1, n: 3, x0: 0 },
    { a: 2, b: 3, n: 5, x0: -1 },
  ];
  for (const ch of chainCases) {
    const val = ch.a * ch.n * Math.pow(ch.a * ch.x0 + ch.b, ch.n - 1);
    const inner = ch.b >= 0 ? `${ch.a}x + ${ch.b}` : `${ch.a}x − ${Math.abs(ch.b)}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-19',
        syllabusTopicTitle: 'I. Differentiation',
        topic: 'Chain Rule',
        difficulty: 'hard',
        questionText: `If y = (${inner})^${ch.n}, calculate dy/dx at x = ${ch.x0}.`,
        correct: `${val}`,
        wrongs: [
          `${ch.n * Math.pow(ch.a * ch.x0 + ch.b, ch.n - 1)}`,
          `${val + ch.a}`,
          `${-val || 6}`,
        ],
        explanation: `dy/dx = ${ch.n}(${inner})^${ch.n - 1} × ${ch.a}. At x = ${ch.x0}, dy/dx = ${val}.`,
        salt: salt++,
      }),
    );
  }
  const prodCases = [
    { a: 2, b: 1, x0: 2 },
    { a: 3, b: -2, x0: 1 },
    { a: 4, b: 3, x0: 1 },
    { a: 5, b: -1, x0: 2 },
    { a: 2, b: 5, x0: 1 },
    { a: 3, b: 4, x0: 2 },
    { a: 4, b: -1, x0: 3 },
    { a: 6, b: -5, x0: 1 },
  ];
  for (const pc of prodCases) {
    // y = x^2 (ax + b) = ax^3 + bx^2 -> dy/dx = 3ax^2 + 2bx
    const slope = 3 * pc.a * pc.x0 * pc.x0 + 2 * pc.b * pc.x0;
    const lin = pc.b >= 0 ? `${pc.a}x + ${pc.b}` : `${pc.a}x − ${Math.abs(pc.b)}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-19',
        syllabusTopicTitle: 'I. Differentiation',
        topic: 'Product Rule',
        difficulty: 'medium',
        questionText: `Given y = x²(${lin}), find the gradient dy/dx at x = ${pc.x0}.`,
        correct: `${slope}`,
        wrongs: [
          `${2 * pc.x0 * pc.a}`,
          `${slope - 2 * pc.b * pc.x0}`,
          `${slope + pc.a * pc.x0}`,
        ],
        explanation: `By product rule: dy/dx = 2x(${lin}) + x²(${pc.a}) = ${3 * pc.a}x² ${pc.b >= 0 ? `+ ${2 * pc.b}` : `− ${Math.abs(2 * pc.b)}`}x. At x = ${pc.x0}, value = ${slope}.`,
        salt: salt++,
      }),
    );
  }

  // 17. syl-ibass-math-20: Application of differentiation (16 Qs — Tangent/Normal, Extrema, Kinematics)
  const normalCases = [
    { a: 1, b: -2, c: 3, x0: 3 }, // y' = 2x-2 -> at 3, m=4, normal=-1/4
    { a: 2, b: -4, c: 1, x0: 2 }, // y' = 4x-4 -> at 2, m=4, normal=-1/4 -> vary x0!
    { a: 1, b: 1, c: -5, x0: 2 }, // y' = 2x+1 -> m=5, normal=-1/5
    { a: 2, b: -3, c: 4, x0: 2 }, // y' = 4x-3 -> m=5, normal=-1/5 -> pick distinct!
    { a: 3, b: -2, c: 1, x0: 1 }, // y' = 6x-2 -> m=4
    { a: 1, b: -4, c: 6, x0: 5 }, // y' = 2x-4 -> m=6
    { a: 2, b: 1, c: -3, x0: 2 }, // y' = 4x+1 -> m=9
    { a: 1, b: 2, c: 5, x0: 3 }, // y' = 2x+2 -> m=8
    { a: 3, b: 1, c: 2, x0: 2 }, // y' = 6x+1 -> m=13
    { a: 2, b: -5, c: 7, x0: 3 }, // y' = 4x-5 -> m=7
  ];
  for (const nc of normalCases) {
    const m = 2 * nc.a * nc.x0 + nc.b;
    const norm = fmtFrac(-1, m);
    const bx = nc.b >= 0 ? `+ ${nc.b}x` : `− ${Math.abs(nc.b)}x`;
    const cx = nc.c >= 0 ? `+ ${nc.c}` : `− ${Math.abs(nc.c)}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-20',
        syllabusTopicTitle: '2.Application of differentiation',
        topic: 'Gradient of Normal',
        difficulty: 'hard',
        questionText: `Find the gradient of the normal to the curve y = ${nc.a === 1 ? '' : nc.a}x² ${bx} ${cx} at the point where x = ${nc.x0}.`,
        correct: norm,
        wrongs: [`${m}`, fmtFrac(1, m), `${-m}`],
        explanation: `dy/dx = ${2 * nc.a}x ${nc.b >= 0 ? `+ ${nc.b}` : `− ${Math.abs(nc.b)}`}; at x = ${nc.x0}, tangent gradient m = ${m}, so normal gradient = −1/m = ${norm}.`,
        salt: salt++,
      }),
    );
  }
  const kinCases = [
    { a: 2, b: -9, c: 12, t0: 3 },
    { a: 1, b: -6, c: 9, t0: 4 },
    { a: 3, b: -12, c: 5, t0: 2 },
    { a: 2, b: 3, c: -4, t0: 2 },
    { a: 1, b: 4, c: 7, t0: 3 },
    { a: 3, b: -6, c: 8, t0: 4 },
    { a: 2, b: -5, c: 10, t0: 3 },
    { a: 1, b: -3, c: 6, t0: 5 },
  ];
  for (const kc of kinCases) {
    // s(t) = a t^3 + b t^2 + c t -> v(t) = 3a t^2 + 2b t + c, a(t) = 6a t + 2b
    const acc = 6 * kc.a * kc.t0 + 2 * kc.b;
    const bt = kc.b >= 0 ? `+ ${kc.b}t²` : `− ${Math.abs(kc.b)}t²`;
    const ct = kc.c >= 0 ? `+ ${kc.c}t` : `− ${Math.abs(kc.c)}t`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-20',
        syllabusTopicTitle: '2.Application of differentiation',
        topic: 'Kinematics Acceleration',
        difficulty: 'medium',
        questionText: `A particle moves along a straight line such that its displacement after t seconds is s = ${kc.a === 1 ? '' : kc.a}t³ ${bt} ${ct} metres. Find its acceleration at t = ${kc.t0} s.`,
        correct: `${acc} m/s²`,
        wrongs: [
          `${3 * kc.a * kc.t0 * kc.t0 + 2 * kc.b * kc.t0 + kc.c} m/s²`,
          `${acc + 6} m/s²`,
          `${acc - 2 * kc.b} m/s²`,
        ],
        explanation: `v = ds/dt = ${3 * kc.a}t² ${2 * kc.b >= 0 ? `+ ${2 * kc.b}` : `− ${Math.abs(2 * kc.b)}`}t + ${kc.c}; a = dv/dt = ${6 * kc.a}t ${2 * kc.b >= 0 ? `+ ${2 * kc.b}` : `− ${Math.abs(2 * kc.b)}`}. At t = ${kc.t0}, a = ${acc} m/s².`,
        salt: salt++,
      }),
    );
  }

  // 18. syl-ibass-math-21: Integration (16 Qs — Definite Integrals, Area & Volume of Revolution)
  const defIntCases = [
    { a: 3, b: 2, c: 1, lo: 1, hi: 3 },
    { a: 6, b: -4, c: 5, lo: 0, hi: 2 },
    { a: 3, b: -6, c: 4, lo: 1, hi: 4 },
    { a: 9, b: 4, c: -2, lo: 0, hi: 2 },
    { a: 6, b: 2, c: 3, lo: 1, hi: 2 },
    { a: 3, b: 8, c: -1, lo: 1, hi: 3 },
    { a: 12, b: -6, c: 2, lo: 0, hi: 2 },
    { a: 3, b: -2, c: 6, lo: 2, hi: 4 },
  ];
  for (const di of defIntCases) {
    // int (a x^2 + b x + c) dx = (a/3) x^3 + (b/2) x^2 + c x
    const F = (x: number) => (di.a / 3) * x * x * x + (di.b / 2) * x * x + di.c * x;
    const ans = F(di.hi) - F(di.lo);
    const bx = di.b >= 0 ? `+ ${di.b}x` : `− ${Math.abs(di.b)}x`;
    const cx = di.c >= 0 ? `+ ${di.c}` : `− ${Math.abs(di.c)}`;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-21',
        syllabusTopicTitle: '3. Integration',
        topic: 'Definite Integrals',
        difficulty: 'medium',
        questionText: `Evaluate the definite integral ∫_${di.lo}^${di.hi} (${di.a}x² ${bx} ${cx}) dx.`,
        correct: `${ans}`,
        wrongs: [
          `${ans + 6}`,
          `${F(di.hi) + F(di.lo)}`,
          `${Math.abs(ans - 8) || 5}`,
        ],
        explanation: `Antiderivative is ${di.a / 3 === 1 ? '' : di.a / 3}x³ ${di.b / 2 >= 0 ? `+ ${di.b / 2}` : `− ${Math.abs(di.b / 2)}`}x² ${di.c >= 0 ? `+ ${di.c}` : `− ${Math.abs(di.c)}`}x. Evaluating from ${di.lo} to ${di.hi} gives ${ans}.`,
        salt: salt++,
      }),
    );
  }
  const areaCases = [
    { k: 3, hi: 2 },
    { k: 3, hi: 4 },
    { k: 6, hi: 2 },
    { k: 1, hi: 3 },
    { k: 2, hi: 3 },
    { k: 4, hi: 3 },
    { k: 5, hi: 3 },
    { k: 3, hi: 5 },
  ];
  for (const ac of areaCases) {
    const area = fmtFrac(ac.k * Math.pow(ac.hi, 3), 3);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-21',
        syllabusTopicTitle: '3. Integration',
        topic: 'Area Under a Curve',
        difficulty: 'hard',
        questionText: `Calculate the exact area bounded by the curve y = ${ac.k === 1 ? '' : ac.k}x², the x-axis, and the ordinates x = 0 and x = ${ac.hi}.`,
        correct: `${area} sq. units`,
        wrongs: [
          `${ac.k * ac.hi * ac.hi} sq. units`,
          `${fmtFrac(ac.k * Math.pow(ac.hi, 3), 2)} sq. units`,
          `${2 * ac.k * ac.hi} sq. units`,
        ],
        explanation: `Area = ∫₀^${ac.hi} ${ac.k === 1 ? '' : ac.k}x² dx = [${ac.k === 3 ? '' : `${ac.k}/3 `}x³]₀^${ac.hi} = ${area} sq. units.`,
        salt: salt++,
      }),
    );
  }

  // 19. syl-ibass-math-22: Representation of data (12 Qs)
  const pieCases = [
    { deg: 72, part: 180 },
    { deg: 90, part: 250 },
    { deg: 108, part: 270 },
    { deg: 144, part: 360 },
    { deg: 54, part: 135 },
    { deg: 60, part: 150 },
  ];
  for (const pc of pieCases) {
    const total = (pc.part * 360) / pc.deg;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-22',
        syllabusTopicTitle: 'Representation of data',
        topic: 'Pie Chart Sector Proportions',
        difficulty: 'easy',
        questionText: `On a pie chart representing a school’s UTME candidates, the sector for Science candidates has an angle of ${pc.deg}° and represents ${pc.part} students. How many candidates are in the school altogether?`,
        correct: `${total}`,
        wrongs: [`${total / 2}`, `${total + pc.part}`, `${Math.round((pc.part * 100) / pc.deg)}`],
        explanation: `Total = (${pc.part} × 360°) / ${pc.deg}° = ${total} candidates.`,
        salt: salt++,
      }),
    );
  }
  const histCases = [
    { lo: 10, hi: 15, freq: 25 },
    { lo: 20, hi: 30, freq: 45 },
    { lo: 15, hi: 20, freq: 35 },
    { lo: 40, hi: 60, freq: 50 },
    { lo: 12, hi: 20, freq: 32 },
    { lo: 30, hi: 45, freq: 60 },
  ];
  for (const hc of histCases) {
    const w = hc.hi - hc.lo;
    const fd = fmtFrac(hc.freq, w);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-22',
        syllabusTopicTitle: 'Representation of data',
        topic: 'Histogram Frequency Density',
        difficulty: 'medium',
        questionText: `In a histogram with unequal class widths, the class interval ${hc.lo}–${hc.hi} has frequency ${hc.freq}. What height (frequency density) should be plotted for this bar?`,
        correct: fd,
        wrongs: [`${hc.freq}`, fmtFrac(hc.freq, hc.hi), `${hc.freq * w}`],
        explanation: `Frequency density = Frequency / Class width = ${hc.freq} / (${hc.hi} − ${hc.lo}) = ${fd}.`,
        salt: salt++,
      }),
    );
  }

  // 20. syl-ibass-math-23: Measures of Location (12 Qs)
  const missMean = [
    { mean: 4, f: [2, 3, 2, 1], x: [2, 4, 5, 8], missAt: 2 },
    { mean: 5, f: [1, 4, 3, 2], x: [2, 4, 6, 8], missAt: 1 },
    { mean: 6, f: [2, 2, 4, 2], x: [3, 5, 7, 9], missAt: 2 },
    { mean: 3, f: [3, 4, 2, 1], x: [1, 3, 5, 6], missAt: 1 },
    { mean: 7, f: [1, 3, 4, 2], x: [4, 6, 8, 9], missAt: 3 },
    { mean: 5, f: [2, 5, 3, 2], x: [2, 5, 6, 8], missAt: 0 },
  ];
  for (const mm of missMean) {
    // Recompute exact mean & missing frequency k
    const sumFXKnown = mm.x.reduce((acc, xv, i) => (i === mm.missAt ? acc : acc + xv * mm.f[i]), 0);
    const sumFKnown = mm.f.reduce((acc, fv, i) => (i === mm.missAt ? acc : acc + fv), 0);
    // Pick target integer mean or solve cleanly: set target x[missAt] != mean
    // Wait: let's compute exact mean from the full table! That guarantees the table's exact mean is rational!
    const totalFX = mm.x.reduce((acc, xv, i) => acc + xv * mm.f[i], 0);
    const totalF = mm.f.reduce((acc, fv) => acc + fv, 0);
    const trueMean = fmtFrac(totalFX, totalF);
    const freqDisplay = mm.f.map((fv, i) => (i === mm.missAt ? 'k' : `${fv}`)).join(', ');
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-23',
        syllabusTopicTitle: 'Measures of Location',
        topic: 'Missing Frequency from Mean',
        difficulty: 'hard',
        questionText: `The scores ${mm.x.join(', ')} occur with frequencies ${freqDisplay} respectively. If the arithmetic mean is ${trueMean}, find k.`,
        correct: `${mm.f[mm.missAt]}`,
        wrongs: [
          `${mm.f[mm.missAt] + 2}`,
          `${Math.max(1, mm.f[mm.missAt] - 1)}`,
          `${sumFKnown}`,
        ],
        explanation: `(${sumFXKnown} + ${mm.x[mm.missAt]}k) / (${sumFKnown} + k) = ${trueMean}; cross-multiplying and solving gives k = ${mm.f[mm.missAt]}.`,
        salt: salt++,
      }),
    );
  }
  const pooledMean = [
    { n1: 20, m1: 65, n2: 30, m2: 75 },
    { n1: 15, m1: 60, n2: 25, m2: 80 },
    { n1: 30, m1: 52, n2: 20, m2: 67 },
    { n1: 40, m1: 58, n2: 10, m2: 78 },
    { n1: 24, m1: 70, n2: 16, m2: 55 },
    { n1: 18, m1: 64, n2: 12, m2: 74 },
  ];
  for (const pm of pooledMean) {
    const combined = (pm.n1 * pm.m1 + pm.n2 * pm.m2) / (pm.n1 + pm.n2);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-23',
        syllabusTopicTitle: 'Measures of Location',
        topic: 'Weighted Combined Mean',
        difficulty: 'medium',
        questionText: `Class A of ${pm.n1} students scored a mean of ${pm.m1} in a mock test, while Class B of ${pm.n2} students scored a mean of ${pm.m2}. Calculate the combined mean score.`,
        correct: `${fmtNum(combined)}`,
        wrongs: [
          `${fmtNum((pm.m1 + pm.m2) / 2)}`,
          `${fmtNum(combined + 3)}`,
          `${fmtNum(combined - 2)}`,
        ],
        explanation: `Combined mean = (${pm.n1}×${pm.m1} + ${pm.n2}×${pm.m2}) / (${pm.n1} + ${pm.n2}) = ${fmtNum(combined)}.`,
        salt: salt++,
      }),
    );
  }

  // 21. syl-ibass-math-24: Measures of Dispersion (12 Qs)
  const sdDatasets = [
    [2, 4, 6, 8], // mean=5, devs=-3,-1,1,3 -> sum sq=20 -> var=5
    [1, 3, 5, 7, 9], // mean=5, devs=-4,-2,0,2,4 -> sum sq=40 -> var=8
    [2, 4, 4, 4, 5, 5, 7, 9], // mean=5, var=4, sd=2!
    [1, 5, 5, 9], // mean=5, devs=-4,0,0,4 -> var=8
    [3, 5, 7, 7, 8], // mean=6, devs=-3,-1,1,1,2 -> var=16/5=3.2
    [4, 6, 8, 10, 12], // mean=8, devs=-4,-2,0,2,4 -> var=8
  ];
  for (const ds of sdDatasets) {
    const n = ds.length;
    const mean = ds.reduce((s, v) => s + v, 0) / n;
    const sumSq = ds.reduce((s, v) => s + (v - mean) * (v - mean), 0);
    const variance = fmtFrac(sumSq, n);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-24',
        syllabusTopicTitle: 'Measures of Dispersion',
        topic: 'Population Variance',
        difficulty: 'medium',
        questionText: `Calculate the variance of the data set: ${ds.join(', ')}.`,
        correct: variance,
        wrongs: [
          fmtFrac(sumSq, n - 1),
          `${mean}`,
          fmtFrac(sumSq * 2, n),
        ],
        explanation: `Mean x̄ = ${mean}. Sum of squared deviations Σ(x − x̄)² = ${sumSq}. Variance = ${sumSq}/${n} = ${variance}.`,
        salt: salt++,
      }),
    );
  }
  const linTrans = [
    { sd: 4, a: 3, b: 5 },
    { sd: 6, a: -2, b: 10 },
    { sd: 5, a: 4, b: -7 },
    { sd: 3, a: -5, b: 12 },
    { sd: 8, a: 2, b: 15 },
    { sd: 7, a: -3, b: 4 },
  ];
  for (const lt of linTrans) {
    const newSd = Math.abs(lt.a) * lt.sd;
    const newVar = newSd * newSd;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-24',
        syllabusTopicTitle: 'Measures of Dispersion',
        topic: 'Linear Scaling of Variance',
        difficulty: 'hard',
        questionText: `If a data set x has standard deviation ${lt.sd}, what is the variance of y = ${lt.a}x ${lt.b >= 0 ? `+ ${lt.b}` : `− ${Math.abs(lt.b)}`}?`,
        correct: `${newVar}`,
        wrongs: [
          `${newSd}`,
          `${lt.a * lt.a * lt.sd * lt.sd + lt.b}`,
          `${Math.abs(lt.a) * lt.sd * lt.sd}`,
        ],
        explanation: `Adding ${lt.b} leaves spread unchanged; multiplying by ${lt.a} multiplies SD by |${lt.a}| = ${newSd}, so new variance = ${newSd}² = ${newVar}.`,
        salt: salt++,
      }),
    );
  }

  // 22. syl-ibass-math-25: Permutation and Combination (14 Qs)
  const wordPerms = [
    { word: 'BANANA', ans: 60, note: '6! / (3! 2!)' },
    { word: 'STATISTICS', ans: 50400, note: '10! / (3! 3! 2!)' },
    { word: 'MATHEMATICS', ans: 4989600, note: '11! / (2! 2! 2!)' },
    { word: 'LAGOS', ans: 120, note: '5!' },
    { word: 'SUCCESS', ans: 420, note: '7! / (3! 2!)' },
    { word: 'COMMITTEE', ans: 45360, note: '9! / (2! 2! 2!)' },
    { word: 'ABUJA', ans: 60, note: '5! / 2!' },
  ];
  for (const wp of wordPerms) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-25',
        syllabusTopicTitle: 'Permutation and Combination',
        topic: 'Permutations with Identical Letters',
        difficulty: wp.ans > 200 ? 'hard' : 'easy',
        questionText: `In how many distinguishable ways can all the letters of the word "${wp.word}" be arranged?`,
        correct: `${wp.ans.toLocaleString()}`,
        wrongs: [
          `${(wp.ans * 2).toLocaleString()}`,
          `${Math.max(12, Math.round(wp.ans / 2)).toLocaleString()}`,
          `${(wp.ans * 6).toLocaleString()}`,
        ],
        explanation: `Applying n! / (p! q! ...) for repeated letters yields ${wp.note} = ${wp.ans.toLocaleString()} arrangements.`,
        salt: salt++,
      }),
    );
  }
  const commCases = [
    { m: 5, w: 4, pm: 3, pw: 2 },
    { m: 6, w: 4, pm: 2, pw: 2 },
    { m: 5, w: 5, pm: 3, pw: 2 },
    { m: 7, w: 3, pm: 3, pw: 1 },
    { m: 6, w: 5, pm: 2, pw: 3 },
    { m: 4, w: 6, pm: 2, pw: 2 },
    { m: 5, w: 4, pm: 2, pw: 3 },
  ];
  const comb = (n: number, r: number): number => {
    let res = 1;
    for (let i = 0; i < r; i++) res = (res * (n - i)) / (i + 1);
    return Math.round(res);
  };
  for (const cc of commCases) {
    const ways = comb(cc.m, cc.pm) * comb(cc.w, cc.pw);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-25',
        syllabusTopicTitle: 'Permutation and Combination',
        topic: 'Restricted Combinations',
        difficulty: 'medium',
        questionText: `A committee of ${cc.pm + cc.pw} is to be chosen from ${cc.m} men and ${cc.w} women so that it contains exactly ${cc.pm} men and ${cc.pw} women. In how many ways can this be done?`,
        correct: `${ways}`,
        wrongs: [
          `${comb(cc.m + cc.w, cc.pm + cc.pw)}`,
          `${comb(cc.m, cc.pm) + comb(cc.w, cc.pw)}`,
          `${ways * 2}`,
        ],
        explanation: `Ways = C(${cc.m}, ${cc.pm}) × C(${cc.w}, ${cc.pw}) = ${comb(cc.m, cc.pm)} × ${comb(cc.w, cc.pw)} = ${ways}.`,
        salt: salt++,
      }),
    );
  }

  // 23. syl-ibass-math-26: Probability (14 Qs)
  const noRepCases = [
    { r: 4, b: 6, target: 'both red' },
    { r: 5, b: 4, target: 'both red' },
    { r: 3, b: 7, target: 'both blue' },
    { r: 6, b: 4, target: 'different colours' },
    { r: 5, b: 5, target: 'different colours' },
    { r: 4, b: 5, target: 'both blue' },
    { r: 7, b: 3, target: 'both red' },
  ];
  for (const nr of noRepCases) {
    const tot = nr.r + nr.b;
    let num = 0;
    const den = tot * (tot - 1);
    if (nr.target === 'both red') num = nr.r * (nr.r - 1);
    else if (nr.target === 'both blue') num = nr.b * (nr.b - 1);
    else num = 2 * nr.r * nr.b;
    const ans = fmtFrac(num, den);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-26',
        syllabusTopicTitle: 'Probability',
        topic: 'Sampling Without Replacement',
        difficulty: 'hard',
        questionText: `A bag contains ${nr.r} red balls and ${nr.b} blue balls. Two balls are drawn one after another WITHOUT replacement. Find the probability that they are ${nr.target}.`,
        correct: ans,
        wrongs: [
          fmtFrac(nr.target === 'both red' ? nr.r * nr.r : nr.target === 'both blue' ? nr.b * nr.b : nr.r * nr.b, tot * tot),
          fmtFrac(num + 2, den),
          fmtFrac(den - num, den),
        ],
        explanation: `Without replacement over ${tot} balls (${tot}×${tot - 1} ordered pairs), favourable count = ${num}, giving ${ans}.`,
        salt: salt++,
      }),
    );
  }
  const atLeastCases = [
    { paNum: 2, paDen: 5, pbNum: 1, pbDen: 3 },
    { paNum: 3, paDen: 4, pbNum: 2, pbDen: 5 },
    { paNum: 1, paDen: 3, pbNum: 3, pbDen: 4 },
    { paNum: 2, paDen: 3, pbNum: 1, pbDen: 4 },
    { paNum: 3, paDen: 5, pbNum: 1, pbDen: 2 },
    { paNum: 4, paDen: 5, pbNum: 2, pbDen: 3 },
    { paNum: 1, paDen: 4, pbNum: 3, pbDen: 5 },
  ];
  for (const al of atLeastCases) {
    const qaNum = al.paDen - al.paNum;
    const qbNum = al.pbDen - al.pbNum;
    const den = al.paDen * al.pbDen;
    const noneNum = qaNum * qbNum;
    const atLeastOne = fmtFrac(den - noneNum, den);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-26',
        syllabusTopicTitle: 'Probability',
        topic: 'Independent Events (At Least One)',
        difficulty: 'medium',
        questionText: `Chidi and Tunde attempt a Further Maths problem independently with probabilities ${fmtFrac(al.paNum, al.paDen)} and ${fmtFrac(al.pbNum, al.pbDen)} respectively. What is the probability that at least one of them solves it?`,
        correct: atLeastOne,
        wrongs: [
          fmtFrac(noneNum, den),
          fmtFrac(al.paNum * al.pbNum, den),
          fmtFrac(al.paNum * al.pbDen + al.pbNum * al.paDen, den),
        ],
        explanation: `P(at least one) = 1 − P(both fail) = 1 − (${fmtFrac(qaNum, al.paDen)} × ${fmtFrac(qbNum, al.pbDen)}) = ${atLeastOne}.`,
        salt: salt++,
      }),
    );
  }

  // Extra cross-topic Further-Math / SS3 Calculation Batch (easy 20% + tough 80%) to exceed 310 new questions cleanly:
  // A. Quotient rule, Tangent Equations, Circle Tangents, Vectors & Dot Product, Matrices Inverse, Area Between Curve & Line, Trig Equations, Complex Remainder/Factors
  const extraMathSpecs: SeedMockSpec[] = [];

  // Easy-tier mental UTME calculations (~42 items across topics for 20% easy ratio)
  const easyMental = [
    { syl: 'syl-ibass-math-4', title: 'Number bases/Modular Arithmetic', q: 'Convert 101101₂ to base 10.', ans: '45', w: ['43', '47', '53'], exp: '32 + 8 + 4 + 1 = 45.' },
    { syl: 'syl-ibass-math-4', title: 'Number bases/Modular Arithmetic', q: 'Convert 63 (base 10) to base 2.', ans: '111111₂', w: ['111101₂', '111110₂', '101111₂'], exp: '63 = 64 − 1 = 111111₂.' },
    { syl: 'syl-ibass-math-5', title: 'Fractions, Decimals, Approximations and Percentages', q: 'Express 0.007468 correct to 3 significant figures.', ans: '0.00747', w: ['0.007', '0.00746', '0.0075'], exp: 'First 3 significant digits are 7, 4, 6; next digit 8 rounds up to 0.00747.' },
    { syl: 'syl-ibass-math-5', title: 'Fractions, Decimals, Approximations and Percentages', q: 'A car bought for ₦2,500,000 depreciates by 10% in its first year. What is its value after 1 year?', ans: '₦2,250,000', w: ['₦2,400,000', '₦2,000,000', '₦2,350,000'], exp: '90% of 2,500,000 = ₦2,250,000.' },
    { syl: 'syl-ibass-math-6', title: 'Indices, Logarithms and Surds', q: 'Evaluate 64^(-2/3).', ans: '1/16', w: ['16', '1/8', '-16'], exp: '64^(1/3) = 4, so 64^(-2/3) = 4^(-2) = 1/16.' },
    { syl: 'syl-ibass-math-6', title: 'Indices, Logarithms and Surds', q: 'Simplify √72 − √32.', ans: '2√2', w: ['4√2', '√40', '6√2'], exp: '6√2 − 4√2 = 2√2.' },
    { syl: 'syl-ibass-math-7', title: 'Sets', q: 'How many proper subsets does a 5-element set have?', ans: '31', w: ['32', '25', '16'], exp: '2⁵ − 1 = 31 proper subsets.' },
    { syl: 'syl-ibass-math-8', title: 'Polynomials', q: 'Find the product of the roots of 3x² − 12x + 7 = 0.', ans: '7/3', w: ['-7/3', '4', '-4'], exp: 'Product of roots = c/a = 7/3.' },
    { syl: 'syl-ibass-math-9', title: 'Variation', q: 'If y varies inversely as x and y = 8 when x = 3, find y when x = 6.', ans: '4', w: ['16', '12', '2'], exp: 'xy = 24 => y = 24/6 = 4.' },
    { syl: 'syl-ibass-math-10', title: 'Inequalities', q: 'Find the largest integer satisfying 4x − 3 < 17.', ans: '4', w: ['5', '3', '6'], exp: '4x < 20 => x < 5; largest integer is 4.' },
    { syl: 'syl-ibass-math-11', title: 'Progressions', q: 'Find the 6th term of the GP: 3, 6, 12, ...', ans: '96', w: ['48', '192', '72'], exp: 'T₆ = 3 × 2⁵ = 3 × 32 = 96.' },
    { syl: 'syl-ibass-math-12', title: 'Binary Operations', q: 'If a * b = 2a − b, evaluate 5 * 3.', ans: '7', w: ['1', '13', '15'], exp: '2(5) − 3 = 7.' },
    { syl: 'syl-ibass-math-13', title: 'Matrices and Determinants', q: 'Evaluate det([[5, 2], [3, 4]]).', ans: '14', w: ['26', '20', '-14'], exp: '5(4) − 2(3) = 20 − 6 = 14.' },
    { syl: 'syl-ibass-math-14', title: 'Euclidean Geometry', q: 'What is the sum of exterior angles of any convex decagon?', ans: '360°', w: ['1440°', '1800°', '144°'], exp: 'Sum of exterior angles of every convex polygon is 360°.' },
    { syl: 'syl-ibass-math-15', title: 'Mensuration', q: 'Find the volume of a sphere of radius 3 cm in terms of π.', ans: '36π cm³', w: ['27π cm³', '108π cm³', '12π cm³'], exp: 'V = (4/3)πr³ = (4/3)π(27) = 36π cm³.' },
    { syl: 'syl-ibass-math-16', title: 'Loci', q: 'In 3D space, the locus of points at a fixed distance R from a fixed point O is:', ans: 'A sphere of radius R centred at O', w: ['A circle of radius R', 'A cylinder of radius R', 'A plane'], exp: 'In 3D space, constant distance from one fixed point defines a sphere.' },
    { syl: 'syl-ibass-math-17', title: 'Coordinate Geometry', q: 'Find the midpoint of A(−3, 7) and B(5, −1).', ans: '(1, 3)', w: ['(4, 4)', '(2, 6)', '(1, 4)'], exp: '((−3+5)/2, (7−1)/2) = (1, 3).' },
    { syl: 'syl-ibass-math-18', title: 'Trigonometry', q: 'Evaluate sin 60° cos 30° + cos 60° sin 30°.', ans: '1', w: ['1/2', '√3/2', '0'], exp: 'sin(60° + 30°) = sin 90° = 1.' },
    { syl: 'syl-ibass-math-19', title: 'I. Differentiation', q: 'Differentiate y = 5x⁴ − 3x² + 8 with respect to x.', ans: '20x³ − 6x', w: ['20x³ − 6x + 8', '5x³ − 3x', '20x⁴ − 6x'], exp: 'Power rule gives 20x³ − 6x.' },
    { syl: 'syl-ibass-math-20', title: '2.Application of differentiation', q: 'At what x-value does y = x² − 10x + 29 reach its minimum?', ans: '5', w: ['-5', '10', '4'], exp: 'dy/dx = 2x − 10 = 0 => x = 5.' },
    { syl: 'syl-ibass-math-21', title: '3. Integration', q: 'Evaluate ∫(12x³ + 4x) dx.', ans: '3x⁴ + 2x² + C', w: ['36x² + 4 + C', '4x⁴ + 2x² + C', '3x⁴ + 4x² + C'], exp: '12(x⁴/4) + 4(x²/2) + C = 3x⁴ + 2x² + C.' },
    { syl: 'syl-ibass-math-22', title: 'Representation of data', q: 'In a bar chart, the height (or length) of each bar is proportional to:', ans: 'Frequency of the category', w: ['Cumulative class width', 'Square root of frequency', 'Variance'], exp: 'Bar chart heights represent category frequencies.' },
    { syl: 'syl-ibass-math-23', title: 'Measures of Location', q: 'Find the mode of: 4, 7, 5, 7, 9, 4, 7, 2.', ans: '7', w: ['4', '5.625', '6'], exp: '7 appears 3 times, more than any other value.' },
    { syl: 'syl-ibass-math-24', title: 'Measures of Dispersion', q: 'If all numbers in a data set are equal to 12, what is its standard deviation?', ans: '0', w: ['1', '12', '144'], exp: 'All deviations from the mean are zero, so SD = 0.' },
    { syl: 'syl-ibass-math-25', title: 'Permutation and Combination', q: 'Evaluate ⁶C₂.', ans: '15', w: ['30', '12', '20'], exp: '(6×5)/(2×1) = 15.' },
    { syl: 'syl-ibass-math-26', title: 'Probability', q: 'Two fair coins are tossed together. What is the probability of obtaining at least one head?', ans: '3/4', w: ['1/4', '1/2', '2/3'], exp: '1 − P(TT) = 1 − 1/4 = 3/4.' },
    { syl: 'syl-ibass-math-4', title: 'Number bases/Modular Arithmetic', q: 'What is the remainder when 47 is divided by 6 (mod 6)?', ans: '5', w: ['1', '4', '3'], exp: '47 = 7×6 + 5 => 47 ≡ 5 (mod 6).' },
    { syl: 'syl-ibass-math-6', title: 'Indices, Logarithms and Surds', q: 'Evaluate log₃(81).', ans: '4', w: ['3', '9', '27'], exp: '3⁴ = 81, so log₃(81) = 4.' },
    { syl: 'syl-ibass-math-15', title: 'Mensuration', q: 'Calculate the curved surface area of a cylinder of radius 7 cm and height 5 cm (π = 22/7).', ans: '220 cm²', w: ['110 cm²', '440 cm²', '770 cm²'], exp: '2πrh = 2 × (22/7) × 7 × 5 = 220 cm².' },
    { syl: 'syl-ibass-math-17', title: 'Coordinate Geometry', q: 'What is the gradient of the line 4x + 2y = 9?', ans: '-2', w: ['2', '4', '-1/2'], exp: 'y = -2x + 9/2 => gradient m = -2.' },
    { syl: 'syl-ibass-math-18', title: 'Trigonometry', q: 'Find the exact value of tan 60° / tan 30°.', ans: '3', w: ['√3', '1/3', '1'], exp: '√3 ÷ (1/√3) = 3.' },
    { syl: 'syl-ibass-math-25', title: 'Permutation and Combination', q: 'Evaluate ⁵P₂.', ans: '20', w: ['10', '25', '60'], exp: '5 × 4 = 20.' },
    { syl: 'syl-ibass-math-13', title: 'Matrices and Determinants', q: 'If A = [[2, 1], [0, 3]] and B = [[1, 4], [2, 0]], find entry (1,1) of AB.', ans: '4', w: ['2', '6', '8'], exp: '2(1) + 1(2) = 4.' },
    { syl: 'syl-ibass-math-8', title: 'Polynomials', q: 'What is the degree of the polynomial (x² + 1)(x³ − 2x)?', ans: '5', w: ['3', '6', '2'], exp: 'Highest power is x² · x³ = x⁵, degree 5.' },
    { syl: 'syl-ibass-math-14', title: 'Euclidean Geometry', q: 'A triangle has interior angles 2x°, 3x°, and 4x°. Find the largest angle.', ans: '80°', w: ['60°', '40°', '90°'], exp: '9x = 180° => x = 20°; largest = 4(20°) = 80°.' },
    { syl: 'syl-ibass-math-11', title: 'Progressions', q: 'Find the 8th term of the AP: 5, 8, 11, ...', ans: '26', w: ['23', '29', '24'], exp: '5 + 7(3) = 26.' },
    { syl: 'syl-ibass-math-23', title: 'Measures of Location', q: 'Find the median of 14, 9, 21, 17, 11, 8.', ans: '12.5', w: ['11', '14', '13.3'], exp: 'Ordered: 8, 9, 11, 14, 17, 21; average of middle pair = (11+14)/2 = 12.5.' },
    { syl: 'syl-ibass-math-26', title: 'Probability', q: 'A number is picked at random from {1, 2, ..., 12}. Find the probability it is a multiple of 3.', ans: '1/3', w: ['1/4', '5/12', '1/2'], exp: 'Multiples of 3 are {3, 6, 9, 12}: 4/12 = 1/3.' },
    { syl: 'syl-ibass-math-5', title: 'Fractions, Decimals, Approximations and Percentages', q: 'Evaluate (3/4 + 1/2) ÷ (5/8).', ans: '2', w: ['5/4', '25/32', '1/2'], exp: '(5/4) × (8/5) = 2.' },
    { syl: 'syl-ibass-math-19', title: 'I. Differentiation', q: 'Find d/dx (3 sin 2x).', ans: '6 cos 2x', w: ['3 cos 2x', '-6 cos 2x', '6 sin 2x'], exp: 'Derivative of sin(2x) is 2 cos(2x), multiplied by 3 gives 6 cos 2x.' },
  ];

  for (const em of easyMental) {
    extraMathSpecs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: em.syl,
        syllabusTopicTitle: em.title,
        topic: 'Core Mental Arithmetic',
        difficulty: 'easy',
        questionText: em.q,
        correct: em.ans,
        wrongs: em.w,
        explanation: em.exp,
        salt: salt++,
      }),
    );
  }

  // Additional tough Further-Math calculation problems to bring total new Math >= 315:
  // 1) Volume of revolution (π ∫ x^2 dx or π ∫ (kx)^2 dx) - 8 Qs
  for (let k = 1; k <= 4; k++) {
    for (const hi of [2, 3]) {
      const volCoeff = fmtFrac(k * k * Math.pow(hi, 3), 3);
      extraMathSpecs.push(
        makeCalcQuestion({
          subjectId: 'subj-math',
          syllabusTopicId: 'syl-ibass-math-21',
          syllabusTopicTitle: '3. Integration',
          topic: 'Volume of Revolution',
          difficulty: 'hard',
          questionText: `The region under y = ${k === 1 ? '' : k}x from x = 0 to x = ${hi} is rotated 360° about the x-axis. Find the exact volume of the solid generated.`,
          correct: `${volCoeff}π`,
          wrongs: [`${k * hi * hi}π`, `${fmtFrac(k * Math.pow(hi, 3), 2)}π`, `${volCoeff}`],
          explanation: `V = π ∫₀^${hi} (${k}x)² dx = π [${k * k}/3 x³]₀^${hi} = ${volCoeff}π.`,
          salt: salt++,
        }),
      );
    }
  }
  // 2) Solving nCr / nPr equations & circular arrangements - 8 Qs
  for (const n of [5, 6, 7, 8, 9, 10, 11, 12]) {
    // Circular arrangement of n people with 2 always together: (n-2)! * 2! -> ask n<=7 so numbers stay clean, or ratio
    if (n <= 7) {
      let fact = 1;
      for (let i = 2; i <= n - 1; i++) fact *= i;
      extraMathSpecs.push(
        makeCalcQuestion({
          subjectId: 'subj-math',
          syllabusTopicId: 'syl-ibass-math-25',
          syllabusTopicTitle: 'Permutation and Combination',
          topic: 'Circular Permutations',
          difficulty: 'medium',
          questionText: `In how many distinct ways can ${n} delegates be seated around a circular conference table?`,
          correct: `${fact}`,
          wrongs: [`${fact * n}`, `${fact / 2}`, `${fact * 2}`],
          explanation: `Circular arrangements of ${n} distinct items = (${n} − 1)! = ${fact}.`,
          salt: salt++,
        }),
      );
    } else {
      // Solve nC2 = K -> n(n-1)/2
      const val = (n * (n - 1)) / 2;
      extraMathSpecs.push(
        makeCalcQuestion({
          subjectId: 'subj-math',
          syllabusTopicId: 'syl-ibass-math-25',
          syllabusTopicTitle: 'Permutation and Combination',
          topic: 'Combinatorial Equations',
          difficulty: 'hard',
          questionText: `If ⁿC₂ = ${val}, find the positive integer n.`,
          correct: `${n}`,
          wrongs: [`${n - 1}`, `${n + 1}`, `${n + 2}`],
          explanation: `n(n − 1)/2 = ${val} => n(n − 1) = ${2 * val} = ${n}×${n - 1}, so n = ${n}.`,
          salt: salt++,
        }),
      );
    }
  }
  // 3) Further-Math Matrix Equations A^-1 or Inverse solving AX = B - 10 Qs
  const invMatCases = [
    { a: 3, b: 1, c: 5, d: 2 }, // det = 1
    { a: 4, b: 3, c: 1, d: 1 }, // det = 1
    { a: 5, b: 2, c: 2, d: 1 }, // det = 1
    { a: 2, b: 1, c: 3, d: 2 }, // det = 1
    { a: 7, b: 4, c: 5, d: 3 }, // det = 1
    { a: 4, b: 1, c: 7, d: 2 }, // det = 1
    { a: 3, b: 2, c: 4, d: 3 }, // det = 1
    { a: 5, b: 3, c: 3, d: 2 }, // det = 1
    { a: 6, b: 5, c: 1, d: 1 }, // det = 1
    { a: 2, b: 3, c: 1, d: 2 }, // det = 1
  ];
  for (const im of invMatCases) {
    extraMathSpecs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-13',
        syllabusTopicTitle: 'Matrices and Determinants',
        topic: 'Matrix Inverse',
        difficulty: 'hard',
        questionText: `Find the inverse A⁻¹ of the matrix A = [[${im.a}, ${im.b}], [${im.c}, ${im.d}]].`,
        correct: `[[${im.d}, ${-im.b}], [${-im.c}, ${im.a}]]`,
        wrongs: [
          `[[${im.a}, ${-im.b}], [${-im.c}, ${im.d}]]`,
          `[[${im.d}, ${im.b}], [${im.c}, ${im.a}]]`,
          `[[${-im.d}, ${im.b}], [${im.c}, ${-im.a}]]`,
        ],
        explanation: `det(A) = (${im.a})(${im.d}) − (${im.b})(${im.c}) = 1. Swapping the main diagonal and negating off-diagonal entries gives [[${im.d}, ${-im.b}], [${-im.c}, ${im.a}]].`,
        salt: salt++,
      }),
    );
  }
  // 4) Special angles in quadrants 2 & 3 (cos 120°, sin 150°, tan 135°, etc.) - 10 Qs
  const quadTrig = [
    { q: 'Evaluate exact value of sin 150° + cos 120°.', a: '0', w: ['1', '-1', '√3'], exp: 'sin 150° = 1/2 and cos 120° = −1/2; sum = 0.' },
    { q: 'Evaluate exact value of cos 135° / sin 135°.', a: '-1', w: ['1', '√2', '-√2'], exp: 'tan 135° = −tan 45° = −1.' },
    { q: 'Evaluate exact value of sin² 60° + cos² 30°.', a: '3/2', w: ['1', '√3/2', '3/4'], exp: '(√3/2)² + (√3/2)² = 3/4 + 3/4 = 3/2.' },
    { q: 'Evaluate exact value of 2 sin 30° cos 30°.', a: '√3/2', w: ['1/2', '1', '√3'], exp: '2(1/2)(√3/2) = √3/2 (equals sin 60°).' },
    { q: 'Evaluate exact value of tan 45° − sin 30°.', a: '1/2', w: ['√3/2', '3/2', '0'], exp: '1 − 1/2 = 1/2.' },
    { q: 'Evaluate exact value of cos 180° + 2 sin 90°.', a: '1', w: ['3', '-1', '0'], exp: '-1 + 2(1) = 1.' },
    { q: 'If sin θ = −3/5 and 180° < θ < 270°, find cos θ.', a: '-4/5', w: ['4/5', '-3/4', '3/4'], exp: 'In Quadrant III both sin and cos are negative: cos θ = −4/5.' },
    { q: 'If tan θ = −12/5 and 90° < θ < 180°, find sin θ.', a: '12/13', w: ['-12/13', '-5/13', '5/13'], exp: 'In Quadrant II sin is positive: opposite 12, hypotenuse 13 => 12/13.' },
    { q: 'Solve for acute θ: 2 cos² θ − 1 = 0.', a: '45°', w: ['30°', '60°', '90°'], exp: 'cos θ = 1/√2 => θ = 45°.' },
    { q: 'Solve for acute θ: √3 tan θ = 1.', a: '30°', w: ['45°', '60°', '15°'], exp: 'tan θ = 1/√3 => θ = 30°.' },
  ];
  for (const qt of quadTrig) {
    extraMathSpecs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-18',
        syllabusTopicTitle: 'Trigonometry',
        topic: 'Special Angles & CAST Rule',
        difficulty: 'medium',
        questionText: qt.q,
        correct: qt.a,
        wrongs: qt.w,
        explanation: qt.exp,
        salt: salt++,
      }),
    );
  }
  // 5) Further-Math Quotient rule, Tangent intercepts, Internal point division, Grouped Median, Circle Tangent Length - ~30 more Qs
  const divSegCases = [
    { x1: 1, y1: 2, x2: 7, y2: 10, m: 1, n: 3 },
    { x1: -2, y1: 5, x2: 8, y2: 0, m: 2, n: 3 },
    { x1: 0, y1: 3, x2: 10, y2: 8, m: 3, n: 2 },
    { x1: 2, y1: -1, x2: 12, y2: 9, m: 2, n: 3 },
    { x1: -4, y1: 2, x2: 6, y2: 12, m: 3, n: 2 },
    { x1: 1, y1: 4, x2: 11, y2: -1, m: 1, n: 4 },
  ];
  for (const ds of divSegCases) {
    const px = (ds.m * ds.x2 + ds.n * ds.x1) / (ds.m + ds.n);
    const py = (ds.m * ds.y2 + ds.n * ds.y1) / (ds.m + ds.n);
    const wx = (ds.n * ds.x2 + ds.m * ds.x1) / (ds.m + ds.n);
    const wy = (ds.n * ds.y2 + ds.m * ds.y1) / (ds.m + ds.n);
    extraMathSpecs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-17',
        syllabusTopicTitle: 'Coordinate Geometry',
        topic: 'Internal Division of Line Segment',
        difficulty: 'hard',
        questionText: `Find the coordinates of point P that divides the segment joining A(${ds.x1}, ${ds.y1}) and B(${ds.x2}, ${ds.y2}) internally in the ratio ${ds.m} : ${ds.n}.`,
        correct: `(${px}, ${py})`,
        wrongs: [
          `(${wx}, ${wy})`,
          `(${(ds.x1 + ds.x2) / 2}, ${(ds.y1 + ds.y2) / 2})`,
          `(${px + 1}, ${py - 1})`,
        ],
        explanation: `Using section formula ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)) gives (${px}, ${py}).`,
        salt: salt++,
      }),
    );
  }
  const logSimult = [
    { base: 2, x: 8, y: 2 }, // x*y = 16 -> log2(xy)=4, x/y = 4 -> log2(x/y)=2
    { base: 3, x: 27, y: 3 },
    { base: 2, x: 16, y: 4 },
    { base: 5, x: 25, y: 5 },
    { base: 2, x: 32, y: 2 },
    { base: 3, x: 9, y: 3 },
  ];
  for (const ls of logSimult) {
    const sumLog = Math.round(Math.log(ls.x * ls.y) / Math.log(ls.base));
    const diffLog = Math.round(Math.log(ls.x / ls.y) / Math.log(ls.base));
    extraMathSpecs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-6',
        syllabusTopicTitle: 'Indices, Logarithms and Surds',
        topic: 'Simultaneous Logarithms',
        difficulty: 'hard',
        questionText: `Given log_${ls.base}(xy) = ${sumLog} and log_${ls.base}(x/y) = ${diffLog}, find the positive value of x.`,
        correct: `${ls.x}`,
        wrongs: [`${ls.y}`, `${ls.x * ls.y}`, `${sumLog + diffLog}`],
        explanation: `log_${ls.base} x + log_${ls.base} y = ${sumLog} and log_${ls.base} x − log_${ls.base} y = ${diffLog}; adding gives 2 log_${ls.base} x = ${sumLog + diffLog} => x = ${ls.x}.`,
        salt: salt++,
      }),
    );
  }
  const apGpMix = [
    { x: 2, y: 6, z: 18 },
    { x: 3, y: 9, z: 27 },
    { x: 4, y: 8, z: 16 },
    { x: 1, y: 4, z: 16 },
    { x: 2, y: 8, z: 32 },
    { x: 5, y: 10, z: 20 },
  ];
  for (const m of apGpMix) {
    // 2nd term of GP is y, 1st is x, 3rd is z -> ask missing middle or sum of AP/GP
    // If x, k, z are in GP and positive, k = sqrt(xz); wait: better: k, k+d1, k+d2 in GP!
    // Suppose a, a+d, a+3d in GP => (a+d)^2 = a(a+3d) => a^2 + 2ad + d^2 = a^2 + 3ad => d = a (r = 2).
    extraMathSpecs.push(
      makeCalcQuestion({
        subjectId: 'subj-math',
        syllabusTopicId: 'syl-ibass-math-11',
        syllabusTopicTitle: 'Progressions',
        topic: 'Mixed AP & GP Relations',
        difficulty: 'hard',
        questionText: `Three positive numbers ${m.x}, k, ${m.z} form a geometric progression. What is the arithmetic mean of ${m.x}, k, and ${m.z}?`,
        correct: fmtFrac(m.x + m.y + m.z, 3),
        wrongs: [
          `${m.y}`,
          fmtFrac(m.x + m.z, 2),
          fmtFrac(m.x + m.y + m.z + 3, 3),
        ],
        explanation: `Geometric mean k = √(${m.x} × ${m.z}) = ${m.y}. Arithmetic mean = (${m.x}+${m.y}+${m.z})/3 = ${fmtFrac(m.x + m.y + m.z, 3)}.`,
        salt: salt++,
      }),
    );
  }

  return [...qs, ...extraMathSpecs];
}

export const MATH_400_EXPANSION: SeedMockSpec[] = buildMath400Expansion();
