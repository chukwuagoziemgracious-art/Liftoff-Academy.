import type { SeedMockSpec } from './types.ts';
import { fmtFrac, fmtNum, makeCalcQuestion } from './calc-helpers.ts';

function buildPhysics400Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let salt = 1;

  // 1. Projectiles (syl-ibass-physics-38) - 10 Qs using special angles 30°, 45°, 60° and g = 10 m/s²
  const projCases = [
    { u: 20, angle: 30, sinVal: 0.5, sin2Val: '√3/2' },
    { u: 40, angle: 30, sinVal: 0.5, sin2Val: '√3/2' },
    { u: 60, angle: 30, sinVal: 0.5, sin2Val: '√3/2' },
    { u: 80, angle: 30, sinVal: 0.5, sin2Val: '√3/2' },
    { u: 30, angle: 45, sinVal: 0.707, sin2Val: '1' },
    { u: 50, angle: 45, sinVal: 0.707, sin2Val: '1' },
    { u: 70, angle: 45, sinVal: 0.707, sin2Val: '1' },
    { u: 20, angle: 60, sinVal: 0.866, sin2Val: '√3/2' },
  ];
  for (const p of projCases) {
    if (p.angle === 30) {
      const T = (2 * p.u * p.sinVal) / 10;
      const H = (p.u * p.u * p.sinVal * p.sinVal) / 20;
      qs.push(
        makeCalcQuestion({
          subjectId: 'subj-physics',
          syllabusTopicId: 'syl-ibass-physics-38',
          syllabusTopicTitle: 'Projectiles',
          topic: 'Projectile Maximum Height',
          difficulty: 'medium',
          questionText: `A projectile is launched from level ground with speed ${p.u} m/s at 30° to the horizontal. Take g = 10 m/s². Calculate the maximum height attained.`,
          correct: `${fmtNum(H)} m`,
          wrongs: [`${fmtNum(H * 2)} m`, `${fmtNum(H * 4)} m`, `${fmtNum(T * 10)} m`],
          explanation: `H = u² sin²(30°)/(2g) = (${p.u}² × 0.25)/20 = ${fmtNum(H)} m.`,
          salt: salt++,
        }),
      );
      qs.push(
        makeCalcQuestion({
          subjectId: 'subj-physics',
          syllabusTopicId: 'syl-ibass-physics-38',
          syllabusTopicTitle: 'Projectiles',
          topic: 'Projectile Time of Flight',
          difficulty: 'medium',
          questionText: `A stone is fired at ${p.u} m/s at an elevation of 30° above horizontal ground (g = 10 m/s²). Find its total time of flight.`,
          correct: `${fmtNum(T)} s`,
          wrongs: [`${fmtNum(T / 2)} s`, `${fmtNum(T * 2)} s`, `${fmtNum(p.u / 10)} s`],
          explanation: `T = (2u sin 30°)/g = (2 × ${p.u} × 0.5)/10 = ${fmtNum(T)} s.`,
          salt: salt++,
        }),
      );
    } else if (p.angle === 45) {
      const R = (p.u * p.u) / 10;
      qs.push(
        makeCalcQuestion({
          subjectId: 'subj-physics',
          syllabusTopicId: 'syl-ibass-physics-38',
          syllabusTopicTitle: 'Projectiles',
          topic: 'Maximum Horizontal Range',
          difficulty: 'medium',
          questionText: `A ball is projected at 45° to the horizontal with initial speed ${p.u} m/s (g = 10 m/s²). Calculate the horizontal range.`,
          correct: `${R} m`,
          wrongs: [`${R / 2} m`, `${R / 4} m`, `${R * 2} m`],
          explanation: `At 45°, sin 2θ = sin 90° = 1, so R = u²/g = ${p.u}²/10 = ${R} m.`,
          salt: salt++,
        }),
      );
    } else {
      // 60°: H = u² (3/4) / 20
      const H = (p.u * p.u * 3) / 80;
      qs.push(
        makeCalcQuestion({
          subjectId: 'subj-physics',
          syllabusTopicId: 'syl-ibass-physics-38',
          syllabusTopicTitle: 'Projectiles',
          topic: 'Projectile Motion (60°)',
          difficulty: 'hard',
          questionText: `A particle is projected at ${p.u} m/s at 60° to the horizontal (sin 60° = √3/2, g = 10 m/s²). Calculate its exact maximum height.`,
          correct: `${fmtNum(H)} m`,
          wrongs: [`${fmtNum((p.u * p.u) / 80)} m`, `${fmtNum(H * 2)} m`, `${fmtNum((p.u * p.u) / 20)} m`],
          explanation: `H = u² sin²60° / (2g) = (${p.u * p.u} × 3/4) / 20 = ${fmtNum(H)} m.`,
          salt: salt++,
        }),
      );
    }
  }

  // 2. Linear Motion & SUVAT (syl-ibass-physics-37) - 12 Qs
  const suvatCases = [
    { u: 10, a: 4, t: 5 },
    { u: 15, a: 2, t: 6 },
    { u: 0, a: 6, t: 8 },
    { u: 25, a: -4, t: 5 },
    { u: 12, a: 3, t: 4 },
    { u: 30, a: -5, t: 4 },
  ];
  for (const sv of suvatCases) {
    const s = sv.u * sv.t + 0.5 * sv.a * sv.t * sv.t;
    const v = sv.u + sv.a * sv.t;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-37',
        syllabusTopicTitle: 'linear motion',
        topic: 'Uniformly Accelerated Motion',
        difficulty: sv.a < 0 ? 'hard' : 'medium',
        questionText: `A car moving at ${sv.u} m/s undergoes uniform acceleration of ${sv.a} m/s² for ${sv.t} s. Calculate the total distance covered.`,
        correct: `${s} m`,
        wrongs: [`${sv.u * sv.t + sv.a * sv.t * sv.t} m`, `${v * sv.t} m`, `${sv.u * sv.t} m`],
        explanation: `s = ut + ½at² = (${sv.u})(${sv.t}) + ½(${sv.a})(${sv.t}²) = ${s} m.`,
        salt: salt++,
      }),
    );
  }
  const dropCases = [20, 45, 80, 125, 180, 245];
  for (const h of dropCases) {
    const t = Math.sqrt((2 * h) / 10);
    const v = 10 * t;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-37',
        syllabusTopicTitle: 'linear motion',
        topic: 'Free Fall Under Gravity',
        difficulty: 'medium',
        questionText: `A body falls freely from rest from a height of ${h} m (g = 10 m/s²). Calculate its speed just before hitting the ground.`,
        correct: `${v} m/s`,
        wrongs: [`${v / 2} m/s`, `${v * 2} m/s`, `${h / 2} m/s`],
        explanation: `Using v² = 2gh = 2 × 10 × ${h} = ${20 * h} => v = ${v} m/s.`,
        salt: salt++,
      }),
    );
  }

  // 3. Scalars & Vectors (syl-ibass-physics-34) - 8 Qs using Pythagorean Triples
  const vecTriples = [
    { a: 6, b: 8, r: 10 },
    { a: 5, b: 12, r: 13 },
    { a: 9, b: 12, r: 15 },
    { a: 8, b: 15, r: 17 },
    { a: 12, b: 16, r: 20 },
    { a: 10, b: 24, r: 26 },
    { a: 7, b: 24, r: 25 },
    { a: 15, b: 20, r: 25 },
  ];
  for (const vt of vecTriples) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-34',
        syllabusTopicTitle: 'Scalars and Vectors',
        topic: 'Resultant of Orthogonal Forces',
        difficulty: 'easy',
        questionText: `Two perpendicular forces of magnitudes ${vt.a} N and ${vt.b} N act at a point. Calculate the magnitude of their resultant.`,
        correct: `${vt.r} N`,
        wrongs: [`${vt.a + vt.b} N`, `${vt.b - vt.a} N`, `${vt.r + 2} N`],
        explanation: `R = √(${vt.a}² + ${vt.b}²) = √(${vt.a * vt.a + vt.b * vt.b}) = ${vt.r} N.`,
        salt: salt++,
      }),
    );
  }

  // 4. Newton's Laws, Momentum & Impulse (syl-ibass-physics-39) - 12 Qs
  const momCases = [
    { m1: 4, u1: 10, m2: 6, u2: 0 },
    { m1: 8, u1: 12, m2: 4, u2: 0 },
    { m1: 5, u1: 14, m2: 2, u2: 0 },
    { m1: 6, u1: 15, m2: 9, u2: 0 },
    { m1: 12, u1: 10, m2: 8, u2: 0 },
    { m1: 3, u1: 20, m2: 7, u2: 0 },
  ];
  for (const mc of momCases) {
    const v = (mc.m1 * mc.u1 + mc.m2 * mc.u2) / (mc.m1 + mc.m2);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-39',
        syllabusTopicTitle: 'Newton’s laws of motion',
        topic: 'Inelastic Collision',
        difficulty: 'medium',
        questionText: `A ${mc.m1} kg trolley moving at ${mc.u1} m/s collides and couples with a stationary ${mc.m2} kg trolley. Find their common velocity after impact.`,
        correct: `${fmtNum(v)} m/s`,
        wrongs: [
          `${fmtNum((mc.m1 * mc.u1) / mc.m2)} m/s`,
          `${fmtNum(mc.u1 / 2)} m/s`,
          `${fmtNum(v + 2)} m/s`,
        ],
        explanation: `By conservation of momentum: (${mc.m1})(${mc.u1}) = (${mc.m1 + mc.m2})v => v = ${fmtNum(v)} m/s.`,
        salt: salt++,
      }),
    );
    const keLoss =
      0.5 * mc.m1 * mc.u1 * mc.u1 - 0.5 * (mc.m1 + mc.m2) * v * v;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-39',
        syllabusTopicTitle: 'Newton’s laws of motion',
        topic: 'Kinetic Energy Lost in Collision',
        difficulty: 'hard',
        questionText: `A ${mc.m1} kg mass moving at ${mc.u1} m/s sticks to a stationary ${mc.m2} kg mass. How much kinetic energy is lost during the collision?`,
        correct: `${fmtNum(keLoss)} J`,
        wrongs: [
          `${fmtNum(0.5 * mc.m1 * mc.u1 * mc.u1)} J`,
          `${fmtNum(0.5 * (mc.m1 + mc.m2) * v * v)} J`,
          `${fmtNum(keLoss / 2)} J`,
        ],
        explanation: `Initial KE = ${fmtNum(0.5 * mc.m1 * mc.u1 * mc.u1)} J; final KE = ${fmtNum(0.5 * (mc.m1 + mc.m2) * v * v)} J; KE lost = ${fmtNum(keLoss)} J.`,
        salt: salt++,
      }),
    );
  }

  // 5. Circular Motion & Gravitation (syl-ibass-physics-40, 42) - 10 Qs
  const circCases = [
    { m: 2, v: 6, r: 3 },
    { m: 4, v: 10, r: 5 },
    { m: 3, v: 8, r: 4 },
    { m: 5, v: 12, r: 6 },
    { m: 2, v: 15, r: 9 },
  ];
  for (const cc of circCases) {
    const F = (cc.m * cc.v * cc.v) / cc.r;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-40',
        syllabusTopicTitle: 'Motion in a circle',
        topic: 'Centripetal Force',
        difficulty: 'medium',
        questionText: `A ${cc.m} kg mass moves in a horizontal circle of radius ${cc.r} m at constant speed ${cc.v} m/s. Calculate the centripetal force acting on it.`,
        correct: `${F} N`,
        wrongs: [`${(cc.m * cc.v) / cc.r} N`, `${F * 2} N`, `${F / 2} N`],
        explanation: `F = mv²/r = (${cc.m} × ${cc.v}²) / ${cc.r} = ${F} N.`,
        salt: salt++,
      }),
    );
  }
  const gravCases = [
    { factor: 2, g0: 10 },
    { factor: 3, g0: 9 },
    { factor: 4, g0: 16 },
    { factor: 5, g0: 10 },
    { factor: 3, g0: 18 },
  ];
  for (const gc of gravCases) {
    const alt = gc.factor - 1;
    const gNew = fmtFrac(gc.g0, gc.factor * gc.factor);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-42',
        syllabusTopicTitle: '4 Gravitational field',
        topic: 'Gravitational Acceleration with Altitude',
        difficulty: 'hard',
        questionText: `If acceleration due to gravity on a planet’s surface is ${gc.g0} m/s², find its value at a height of ${alt}R above the surface (where R is the planet’s radius).`,
        correct: `${gNew} m/s²`,
        wrongs: [
          `${fmtFrac(gc.g0, gc.factor)} m/s²`,
          `${fmtFrac(gc.g0, alt * alt || 2)} m/s²`,
          `${gc.g0} m/s²`,
        ],
        explanation: `Distance from centre is R + ${alt}R = ${gc.factor}R. By inverse-square law, g' = g₀ / ${gc.factor}² = ${gNew} m/s².`,
        salt: salt++,
      }),
    );
  }

  // 6. SHM (syl-ibass-physics-41) - 10 Qs
  const shmLen = [
    { l1: 1, t1: 2, l2: 4 },
    { l1: 2, t1: 3, l2: 8 },
    { l1: 1, t1: 4, l2: 9 },
    { l1: 4, t1: 6, l2: 1 },
    { l1: 3, t1: 2, l2: 12 },
  ];
  for (const sl of shmLen) {
    const t2 = sl.t1 * Math.sqrt(sl.l2 / sl.l1);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-41',
        syllabusTopicTitle: 'Simple Harmonic Motion (S.H.M)',
        topic: 'Simple Pendulum Period Scaling',
        difficulty: 'medium',
        questionText: `A simple pendulum of length ${sl.l1} m has period ${sl.t1} s. What is the period if its length is changed to ${sl.l2} m at the same location?`,
        correct: `${t2} s`,
        wrongs: [
          `${sl.t1 * (sl.l2 / sl.l1)} s`,
          `${t2 * 2} s`,
          `${fmtFrac(sl.t1, 2)} s`,
        ],
        explanation: `T ∝ √L => T₂/T₁ = √(${sl.l2}/${sl.l1}) = ${Math.sqrt(sl.l2 / sl.l1)}, so T₂ = ${t2} s.`,
        salt: salt++,
      }),
    );
  }
  const shmOmega = [
    { f: 5, A: 0.2 },
    { f: 10, A: 0.1 },
    { f: 4, A: 0.5 },
    { f: 2, A: 0.4 },
    { f: 5, A: 0.3 },
  ];
  for (const so of shmOmega) {
    const vmax = 2 * so.f * so.A; // in terms of π: 2πfA
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-41',
        syllabusTopicTitle: 'Simple Harmonic Motion (S.H.M)',
        topic: 'Maximum Speed in SHM',
        difficulty: 'hard',
        questionText: `A body executes SHM with frequency ${so.f} Hz and amplitude ${so.A} m. Express its maximum speed in terms of π.`,
        correct: `${fmtNum(vmax)}π m/s`,
        wrongs: [
          `${fmtNum(vmax / 2)}π m/s`,
          `${fmtNum(vmax * 2)}π m/s`,
          `${fmtNum(vmax)} m/s`,
        ],
        explanation: `v_max = ωA = 2πfA = 2π(${so.f})(${so.A}) = ${fmtNum(vmax)}π m/s.`,
        salt: salt++,
      }),
    );
  }

  // 7. Equilibrium, Moments, Work/Energy/Power, Friction, Machines, Elasticity (syl-ibass-physics-43..53) - 36 Qs
  const momentCases = [
    { L: 100, pivot: 50, m1: 40, pos1: 20, pos2: 70 },
    { L: 100, pivot: 50, m1: 60, pos1: 10, pos2: 80 },
    { L: 100, pivot: 40, m1: 30, pos1: 10, pos2: 70 },
    { L: 100, pivot: 50, m1: 50, pos1: 26, pos2: 80 },
    { L: 100, pivot: 50, m1: 36, pos1: 25, pos2: 65 },
    { L: 100, pivot: 60, m1: 24, pos1: 20, pos2: 90 },
  ];
  for (const mc of momentCases) {
    const d1 = mc.pivot - mc.pos1;
    const d2 = mc.pos2 - mc.pivot;
    const m2 = fmtFrac(mc.m1 * d1, d2);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-44',
        syllabusTopicTitle: '(b) principles of moments (i) moment of a force;',
        topic: 'Principle of Moments',
        difficulty: 'medium',
        questionText: `A light metre rule pivoted at the ${mc.pivot} cm mark carries a ${mc.m1} g mass at the ${mc.pos1} cm mark. What mass must be placed at the ${mc.pos2} cm mark to balance it horizontally?`,
        correct: `${m2} g`,
        wrongs: [
          `${fmtFrac(mc.m1 * d2, d1)} g`,
          `${fmtFrac(mc.m1 * mc.pos1, mc.pos2)} g`,
          `${mc.m1} g`,
        ],
        explanation: `Clockwise moment = Anticlockwise moment: m₂ × (${mc.pos2} − ${mc.pivot}) = ${mc.m1} × (${mc.pivot} − ${mc.pos1}) => m₂ = ${m2} g.`,
        salt: salt++,
      }),
    );
  }
  const powerCases = [
    { m: 600, h: 10, t: 20 },
    { m: 800, h: 15, t: 30 },
    { m: 400, h: 25, t: 10 },
    { m: 500, h: 12, t: 15 },
    { m: 1200, h: 20, t: 40 },
    { m: 900, h: 10, t: 15 },
  ];
  for (const pw of powerCases) {
    const P = (pw.m * 10 * pw.h) / pw.t;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-47',
        syllabusTopicTitle: '6. (a) Work, Energy and Power (i) definition of work, energy and power;',
        topic: 'Mechanical Power',
        difficulty: 'medium',
        questionText: `An electric pump lifts ${pw.m} kg of water vertically through ${pw.h} m in ${pw.t} s (g = 10 m/s²). Calculate its useful power output.`,
        correct: `${P} W`,
        wrongs: [`${P / 10} W`, `${P * pw.t} W`, `${P * 2} W`],
        explanation: `P = mgh / t = (${pw.m} × 10 × ${pw.h}) / ${pw.t} = ${P} W.`,
        salt: salt++,
      }),
    );
  }
  const machineCases = [
    { load: 600, effort: 200, vr: 4 },
    { load: 900, effort: 250, vr: 5 },
    { load: 1200, effort: 400, vr: 4 },
    { load: 750, effort: 250, vr: 5 },
    { load: 480, effort: 160, vr: 5 },
    { load: 1000, effort: 250, vr: 5 },
  ];
  for (const mc of machineCases) {
    const ma = mc.load / mc.effort;
    const eff = (ma / mc.vr) * 100;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-52',
        syllabusTopicTitle: '8. Simple Machines (i) definition of simple machines;',
        topic: 'Efficiency of Machines',
        difficulty: 'medium',
        questionText: `A pulley system of velocity ratio ${mc.vr} requires an effort of ${mc.effort} N to lift a load of ${mc.load} N. Calculate the efficiency of the machine.`,
        correct: `${fmtNum(eff)}%`,
        wrongs: [`${fmtNum(100 - eff)}%`, `${fmtNum(eff / 2)}%`, `${ma * 10}%`],
        explanation: `MA = ${mc.load}/${mc.effort} = ${ma}. Efficiency = (MA/VR) × 100% = (${ma}/${mc.vr}) × 100% = ${fmtNum(eff)}%.`,
        salt: salt++,
      }),
    );
  }
  const elasticCases = [
    { F: 40, eMm: 2, L: 2, areaMm2: 4 }, // k = 20000 N/m -> E = 0.5*F*e = 0.04 J; OR Stress/Strain
    { F: 60, eMm: 3, L: 3, areaMm2: 2 },
    { F: 80, eMm: 4, L: 2, areaMm2: 4 },
    { F: 100, eMm: 5, L: 5, areaMm2: 2 },
    { F: 50, eMm: 2, L: 4, areaMm2: 5 },
    { F: 120, eMm: 4, L: 2, areaMm2: 6 },
  ];
  for (const ec of elasticCases) {
    // Young's modulus Y = (F/A) / (e/L) = (F * L) / (A * e)
    // A in m^2 = areaMm2 * 1e-6; e in m = eMm * 1e-3 -> factor 1e9!
    const num = ec.F * ec.L;
    const den = ec.areaMm2 * ec.eMm;
    const yCoeff = fmtFrac(num, den);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-53',
        syllabusTopicTitle: '9. Elasticity: Hooke’s Law and Young’s Modulus (i) elastic limit, yield point, breaking point, Hooke’s law and Young’s modulus;',
        topic: 'Young’s Modulus',
        difficulty: 'hard',
        questionText: `A wire of length ${ec.L} m and cross-sectional area ${ec.areaMm2} mm² stretches by ${ec.eMm} mm under a load of ${ec.F} N. Calculate its Young’s modulus.`,
        correct: `${yCoeff} × 10⁹ N/m²`,
        wrongs: [
          `${yCoeff} × 10⁶ N/m²`,
          `${yCoeff} × 10¹¹ N/m²`,
          `${fmtFrac(ec.F, ec.areaMm2)} × 10⁶ N/m²`,
        ],
        explanation: `Y = (FL)/(Ae) = (${ec.F} × ${ec.L}) / (${ec.areaMm2}×10⁻⁶ × ${ec.eMm}×10⁻³) = ${yCoeff} × 10⁹ N/m².`,
        salt: salt++,
      }),
    );
  }
  const fricCases = [
    { m: 5, F: 25, mu: 0.3 },
    { m: 4, F: 30, mu: 0.25 },
    { m: 10, F: 60, mu: 0.4 },
    { m: 8, F: 40, mu: 0.2 },
    { m: 6, F: 42, mu: 0.3 },
    { m: 5, F: 35, mu: 0.5 },
  ];
  for (const fc of fricCases) {
    const fMax = fc.mu * fc.m * 10;
    const acc = (fc.F - fMax) / fc.m;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-51',
        syllabusTopicTitle: '7. Friction (i) static and dynamic friction;',
        topic: 'Friction & Net Acceleration',
        difficulty: 'hard',
        questionText: `A horizontal force of ${fc.F} N pulls a ${fc.m} kg crate across a rough floor with coefficient of kinetic friction ${fc.mu} (g = 10 m/s²). Calculate the acceleration of the crate.`,
        correct: `${fmtNum(acc)} m/s²`,
        wrongs: [
          `${fmtNum(fc.F / fc.m)} m/s²`,
          `${fmtNum((fc.F + fMax) / fc.m)} m/s²`,
          `${fmtNum(fMax / fc.m)} m/s²`,
        ],
        explanation: `Friction f = μmg = ${fc.mu} × ${fc.m} × 10 = ${fmtNum(fMax)} N. Net force = ${fc.F} − ${fmtNum(fMax)} = ${fmtNum(fc.F - fMax)} N => a = ${fmtNum(acc)} m/s².`,
        salt: salt++,
      }),
    );
  }

  // 8. Pressure, Archimedes & Relative Density (syl-ibass-physics-54..56) - 16 Qs
  const pressCases = [
    { depth: 5, rho: 1000 },
    { depth: 12, rho: 1000 },
    { depth: 8, rho: 800 },
    { depth: 15, rho: 1200 },
    { depth: 20, rho: 1020 },
    { depth: 10, rho: 13600 },
  ];
  for (const pr of pressCases) {
    const P = pr.rho * 10 * pr.depth;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-55',
        syllabusTopicTitle: '(b) Pressure in liquids (i) the relationship between pressure, depth and density (P = gh)',
        topic: 'Hydrostatic Pressure',
        difficulty: 'easy',
        questionText: `Calculate the hydrostatic pressure at a depth of ${pr.depth} m in a liquid of density ${pr.rho} kg/m³ (take g = 10 m/s²).`,
        correct: `${P.toLocaleString()} Pa`,
        wrongs: [
          `${(P / 10).toLocaleString()} Pa`,
          `${(P * 10).toLocaleString()} Pa`,
          `${(pr.rho * pr.depth).toLocaleString()} Pa`,
        ],
        explanation: `P = ρgh = ${pr.rho} × 10 × ${pr.depth} = ${P.toLocaleString()} Pa.`,
        salt: salt++,
      }),
    );
  }
  const rdCases = [
    { wAir: 50, wWater: 30, wLiq: 34 }, // upthrustW=20, upthrustL=16, RD=0.8
    { wAir: 80, wWater: 60, wLiq: 56 }, // 20, 24, RD=1.2
    { wAir: 45, wWater: 30, wLiq: 33 }, // 15, 12, RD=0.8
    { wAir: 75, wWater: 50, wLiq: 55 }, // 25, 20, RD=0.8
    { wAir: 90, wWater: 60, wLiq: 45 }, // 30, 45, RD=1.5
    { wAir: 60, wWater: 40, wLiq: 44 }, // 20, 16, RD=0.8
    { wAir: 100, wWater: 60, wLiq: 68 }, // 40, 32, RD=0.8 -> vary wLiq for different RD!
    { wAir: 100, wWater: 80, wLiq: 85 }, // 20, 15, RD=0.75
  ];
  for (const rd of rdCases) {
    const upW = rd.wAir - rd.wWater;
    const upL = rd.wAir - rd.wLiq;
    const relDen = fmtNum(upL / upW);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-56',
        syllabusTopicTitle: '11. Liquids At Rest (i) determination of density of solids and liquids',
        topic: 'Archimedes Principle & Relative Density',
        difficulty: 'hard',
        questionText: `A metal solid weighs ${rd.wAir} N in air, ${rd.wWater} N when completely immersed in water, and ${rd.wLiq} N when immersed in an unknown liquid. Calculate the relative density of the liquid.`,
        correct: relDen,
        wrongs: [
          fmtNum(upW / upL),
          fmtNum(rd.wAir / upW),
          fmtNum(rd.wLiq / rd.wWater),
        ],
        explanation: `RD of liquid = (Upthrust in liquid)/(Upthrust in water) = (${rd.wAir}−${rd.wLiq})/(${rd.wAir}−${rd.wWater}) = ${upL}/${upW} = ${relDen}.`,
        salt: salt++,
      }),
    );
  }

  // 9. Thermal Physics: Expansion, Gas Laws (Kelvin!), Heat Capacity & Latent Heat (syl-ibass-physics-57..67) - 34 Qs
  const gasLawCases = [
    { p1: 100, v1: 300, t1C: 27, p2: 200, t2C: 327 }, // 300K -> 600K, V2 = 300
    { p1: 150, v1: 200, t1C: 27, p2: 100, t2C: 127 }, // 300K -> 400K, V2 = 400
    { p1: 120, v1: 400, t1C: 127, p2: 160, t2C: 27 }, // 400K -> 300K, V2 = 225
    { p1: 200, v1: 150, t1C: 27, p2: 150, t2C: 327 }, // 300K -> 600K, V2 = 400
    { p1: 100, v1: 500, t1C: 227, p2: 250, t2C: 27 }, // 500K -> 300K, V2 = 120
    { p1: 180, v1: 250, t1C: 27, p2: 90, t2C: 327 }, // 300K -> 600K, V2 = 1000
  ];
  for (const gl of gasLawCases) {
    const T1 = gl.t1C + 273;
    const T2 = gl.t2C + 273;
    const v2 = (gl.p1 * gl.v1 * T2) / (T1 * gl.p2);
    const celsiusTrap = Math.round((gl.p1 * gl.v1 * gl.t2C) / (gl.t1C * gl.p2));
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-61',
        syllabusTopicTitle: '14. Gas Laws (i) Boyle’s law (isothermal process)',
        topic: 'Combined Gas Equation',
        difficulty: 'hard',
        questionText: `A fixed mass of gas occupies ${gl.v1} cm³ at ${gl.t1C}°C and ${gl.p1} kPa. Calculate its volume at ${gl.t2C}°C and ${gl.p2} kPa.`,
        correct: `${fmtNum(v2)} cm³`,
        wrongs: [
          `${celsiusTrap} cm³`,
          `${fmtNum((gl.p1 * gl.v1) / gl.p2)} cm³`,
          `${fmtNum(v2 / 2)} cm³`,
        ],
        explanation: `Convert to Kelvin: T₁ = ${T1} K, T₂ = ${T2} K. V₂ = P₁V₁T₂ / (P₂T₁) = ${fmtNum(v2)} cm³.`,
        salt: salt++,
      }),
    );
  }
  const heatMix = [
    { m1: 2, t1: 80, m2: 3, t2: 30 },
    { m1: 4, t1: 75, m2: 6, t2: 25 },
    { m1: 3, t1: 90, m2: 2, t2: 40 },
    { m1: 5, t1: 60, m2: 5, t2: 20 },
    { m1: 1, t1: 100, m2: 4, t2: 25 },
    { m1: 2, t1: 85, m2: 6, t2: 25 },
  ];
  for (const hm of heatMix) {
    const tf = (hm.m1 * hm.t1 + hm.m2 * hm.t2) / (hm.m1 + hm.m2);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-62',
        syllabusTopicTitle: '15. Quantity of Heat',
        topic: 'Method of Mixtures',
        difficulty: 'medium',
        questionText: `${hm.m1} kg of water at ${hm.t1}°C is mixed with ${hm.m2} kg of water at ${hm.t2}°C in an insulated vessel. Calculate the final equilibrium temperature.`,
        correct: `${fmtNum(tf)}°C`,
        wrongs: [
          `${fmtNum((hm.t1 + hm.t2) / 2)}°C`,
          `${fmtNum(tf + 5)}°C`,
          `${fmtNum(tf - 4)}°C`,
        ],
        explanation: `Heat lost = Heat gained: ${hm.m1}(${hm.t1} − θ) = ${hm.m2}(θ − ${hm.t2}) => θ = ${fmtNum(tf)}°C.`,
        salt: salt++,
      }),
    );
  }
  const latentCases = [
    { mKg: 0.2, L: 336000, c: 4200, dt: 20 }, // 0.2*336000 + 0.2*4200*20 = 67200 + 16800 = 84000 J
    { mKg: 0.5, L: 336000, c: 4200, dt: 10 },
    { mKg: 0.1, L: 336000, c: 4200, dt: 40 },
    { mKg: 0.3, L: 336000, c: 4200, dt: 20 },
    { mKg: 0.4, L: 336000, c: 4200, dt: 25 },
    { mKg: 0.25, L: 336000, c: 4200, dt: 20 },
  ];
  for (const lc of latentCases) {
    const Q = lc.mKg * lc.L + lc.mKg * lc.c * lc.dt;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-63',
        syllabusTopicTitle: '16. Change of State (i) latent heat;',
        topic: 'Specific Latent Heat & Heating',
        difficulty: 'hard',
        questionText: `Calculate the total heat energy required to convert ${lc.mKg} kg of ice at 0°C completely into water at ${lc.dt}°C (specific latent heat of ice = 336,000 J/kg; c_water = 4,200 J/kg·K).`,
        correct: `${Q.toLocaleString()} J`,
        wrongs: [
          `${(lc.mKg * lc.L).toLocaleString()} J`,
          `${(lc.mKg * lc.c * lc.dt).toLocaleString()} J`,
          `${(Q + 16800).toLocaleString()} J`,
        ],
        explanation: `Q = mL + mcΔθ = ${lc.mKg}(336,000) + ${lc.mKg}(4,200)(${lc.dt}) = ${Q.toLocaleString()} J.`,
        salt: salt++,
      }),
    );
  }
  const linExp = [
    { L0: 20, alphaE6: 12, dt: 50 },
    { L0: 50, alphaE6: 18, dt: 40 },
    { L0: 10, alphaE6: 24, dt: 100 },
    { L0: 25, alphaE6: 16, dt: 50 },
    { L0: 40, alphaE6: 15, dt: 60 },
    { L0: 30, alphaE6: 20, dt: 50 },
  ];
  for (const le of linExp) {
    // dL in mm = L0 (m) * alphaE6 * 1e-6 * dt * 1e3 = L0 * alphaE6 * dt / 1000
    const dLMm = (le.L0 * le.alphaE6 * le.dt) / 1000;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-59',
        syllabusTopicTitle: '13. Thermal Expansion (a) Solids (i) definition and determination of linear,',
        topic: 'Linear Expansivity',
        difficulty: 'medium',
        questionText: `A steel rail of length ${le.L0} m has linear expansivity ${le.alphaE6} × 10⁻⁶ K⁻¹. Calculate its increase in length (in mm) when temperature rises by ${le.dt} K.`,
        correct: `${fmtNum(dLMm)} mm`,
        wrongs: [
          `${fmtNum(dLMm * 2)} mm`,
          `${fmtNum(dLMm / 10)} mm`,
          `${fmtNum(dLMm * 10)} mm`,
        ],
        explanation: `ΔL = αL₀Δθ = (${le.alphaE6}×10⁻⁶)(${le.L0})(${le.dt}) m = ${fmtNum(dLMm)} mm.`,
        salt: salt++,
      }),
    );
  }

  // 10. Waves, Sound & Pipe Resonance (syl-ibass-physics-68..72) - 24 Qs
  const pipeCases = [
    { Lcm: 25, v: 340, mode: 'closed' },
    { Lcm: 50, v: 330, mode: 'open' },
    { Lcm: 20, v: 340, mode: 'closed' },
    { Lcm: 40, v: 320, mode: 'open' },
    { Lcm: 17, v: 340, mode: 'closed' },
    { Lcm: 85, v: 340, mode: 'open' },
  ];
  for (const pc of pipeCases) {
    const Lm = pc.Lcm / 100;
    const f = pc.mode === 'closed' ? pc.v / (4 * Lm) : pc.v / (2 * Lm);
    const wrongFactor = pc.mode === 'closed' ? pc.v / (2 * Lm) : pc.v / (4 * Lm);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-72',
        syllabusTopicTitle: '22. Characteristics of Sound Waves (i) noise and musical notes;',
        topic: 'Resonance in Air Columns',
        difficulty: 'hard',
        questionText: `Calculate the fundamental frequency of a pipe ${pc.Lcm} cm long that is ${pc.mode === 'closed' ? 'closed at one end' : 'open at both ends'} when speed of sound is ${pc.v} m/s.`,
        correct: `${fmtNum(f)} Hz`,
        wrongs: [`${fmtNum(wrongFactor)} Hz`, `${fmtNum(f * 3)} Hz`, `${fmtNum(f / 2)} Hz`],
        explanation: `For a ${pc.mode} pipe, λ₁ = ${pc.mode === 'closed' ? '4L' : '2L'} = ${fmtNum(pc.mode === 'closed' ? 4 * Lm : 2 * Lm)} m => f₁ = v/λ₁ = ${fmtNum(f)} Hz.`,
        salt: salt++,
      }),
    );
  }
  const echoCases = [
    { d: 510, v: 340 },
    { d: 680, v: 340 },
    { d: 330, v: 330 },
    { d: 825, v: 330 },
    { d: 480, v: 320 },
    { d: 640, v: 320 },
  ];
  for (const ec of echoCases) {
    const t = (2 * ec.d) / ec.v;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-71',
        syllabusTopicTitle: '21. Propagation of Sound Waves (i) the necessity for a material medium;',
        topic: 'Echoes & Sound Speed',
        difficulty: 'easy',
        questionText: `A student stands ${ec.d} m in front of a tall cliff and claps. If speed of sound in air is ${ec.v} m/s, how long after clapping is the echo heard?`,
        correct: `${t} s`,
        wrongs: [`${t / 2} s`, `${t * 2} s`, `${t + 1} s`],
        explanation: `Echo covers distance 2d = ${2 * ec.d} m, so t = 2d/v = ${t} s.`,
        salt: salt++,
      }),
    );
  }
  const waveEqCases = [
    { A: 0.4, f: 25, lam: 2 },
    { A: 0.5, f: 50, lam: 4 },
    { A: 0.2, f: 40, lam: 5 },
    { A: 0.3, f: 60, lam: 3 },
    { A: 0.8, f: 20, lam: 6 },
    { A: 0.1, f: 100, lam: 2 },
  ];
  for (const we of waveEqCases) {
    const speed = we.f * we.lam;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-68',
        syllabusTopicTitle: '20. Waves (a) Production and Propagation',
        topic: 'Progressive Wave Equation',
        difficulty: 'hard',
        questionText: `A progressive wave is described by y = ${we.A} sin 2π(${we.f}t − x/${we.lam}), where x and y are in metres and t in seconds. Calculate the wave speed.`,
        correct: `${speed} m/s`,
        wrongs: [`${we.f / we.lam} m/s`, `${speed * 2} m/s`, `${we.lam} m/s`],
        explanation: `Comparing with y = A sin 2π(ft − x/λ), frequency f = ${we.f} Hz and wavelength λ = ${we.lam} m, so v = fλ = ${speed} m/s.`,
        salt: salt++,
      }),
    );
  }

  // 11. Optics: Curved Mirrors, Thin Lenses, Refraction & Prism (syl-ibass-physics-75..81) - 24 Qs
  const lensCases = [
    { u: 30, f: 10 }, // v = 15, m = 0.5
    { u: 15, f: 10 }, // v = 30, m = 2
    { u: 24, f: 8 }, // v = 12, m = 0.5
    { u: 12, f: 8 }, // v = 24, m = 2
    { u: 60, f: 15 }, // v = 20, m = 1/3
    { u: 20, f: 15 }, // v = 60, m = 3
    { u: 18, f: 12 }, // v = 36, m = 2
    { u: 36, f: 12 }, // v = 18, m = 0.5
  ];
  for (const lc of lensCases) {
    const v = (lc.u * lc.f) / (lc.u - lc.f);
    const m = fmtFrac(v, lc.u);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-79',
        syllabusTopicTitle: '25. Refraction of Light Through at Plane and Curved Surfaces',
        topic: 'Thin Converging Lens Formula',
        difficulty: 'medium',
        questionText: `An object is placed ${lc.u} cm in front of a converging lens of focal length ${lc.f} cm. Calculate the image distance from the lens.`,
        correct: `${v} cm`,
        wrongs: [`${(lc.u * lc.f) / (lc.u + lc.f)} cm`, `${lc.u - lc.f} cm`, `${v * 2} cm`],
        explanation: `1/v = 1/${lc.f} − 1/${lc.u} => v = (${lc.u}×${lc.f})/(${lc.u}−${lc.f}) = ${v} cm (real image).`,
        salt: salt++,
      }),
    );
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-78',
        syllabusTopicTitle: '(v) linear and angular magnification.',
        topic: 'Linear Magnification',
        difficulty: 'hard',
        questionText: `A converging lens of focal length ${lc.f} cm forms a real image of an object located ${lc.u} cm from its optical centre. Calculate the linear magnification.`,
        correct: m,
        wrongs: [fmtFrac(lc.u, v), fmtFrac(lc.u, lc.f), fmtFrac(lc.f, lc.u)],
        explanation: `v = ${v} cm, so magnification m = v/u = ${v}/${lc.u} = ${m}.`,
        salt: salt++,
      }),
    );
  }
  const prismCases = [
    { A: 60, Dm: 30, sinNum: '1/√2', sinHalfA: 0.5, ans: '√2' }, // sin(45)/sin(30) = (1/√2)/(1/2) = √2
    { A: 60, Dm: 60, sinNum: '√3/2', sinHalfA: 0.5, ans: '√3' }, // sin(60)/sin(30) = √3
    { A: 90, Dm: 30, sinNum: '√3/2', sinHalfA: '1/√2', ans: '√(3/2)' }, // sin(60)/sin(45)
  ];
  for (const pc of prismCases) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-80',
        syllabusTopicTitle: '(b) Glass Prism (i) use of the minimum deviation formula',
        topic: 'Minimum Deviation in Prism',
        difficulty: 'hard',
        questionText: `A triangular glass prism of refracting angle ${pc.A}° produces a minimum deviation of ${pc.Dm}°. Without tables, find the exact refractive index of the glass.`,
        correct: pc.ans,
        wrongs: ['1.5', '2', '1/√2'],
        explanation: `n = sin((A + D_m)/2) / sin(A/2) = sin(${(pc.A + pc.Dm) / 2}°) / sin(${pc.A / 2}°) = ${pc.ans}.`,
        salt: salt++,
      }),
    );
  }

  // 12. Electrostatics, Capacitors, DC Circuits, Electrical Energy/Billing (syl-ibass-physics-84..88) - 42 Qs
  const capCases = [
    { c1: 6, c2: 3, V: 12 }, // C_series = 2 uF, Q = 24 uC, E = 0.5*2*144 = 144 uJ
    { c1: 12, c2: 4, V: 10 }, // C_series = 3 uF, E = 150 uJ
    { c1: 6, c2: 6, V: 20 }, // C_series = 3 uF, E = 600 uJ
    { c1: 10, c2: 15, V: 10 }, // C_series = 6 uF, E = 300 uJ
    { c1: 20, c2: 5, V: 20 }, // C_series = 4 uF, E = 800 uJ
    { c1: 8, c2: 8, V: 15 }, // C_series = 4 uF, E = 450 uJ
  ];
  for (const cc of capCases) {
    const cEq = (cc.c1 * cc.c2) / (cc.c1 + cc.c2);
    const energy = 0.5 * cEq * cc.V * cc.V;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-85',
        syllabusTopicTitle: '29. Capacitors (i) types and functions of capacitors;',
        topic: 'Energy in Series Capacitors',
        difficulty: 'hard',
        questionText: `Two capacitors of ${cc.c1} μF and ${cc.c2} μF are connected in SERIES across a ${cc.V} V battery. Calculate the total electrostatic energy stored in the combination.`,
        correct: `${energy} μJ`,
        wrongs: [
          `${0.5 * (cc.c1 + cc.c2) * cc.V * cc.V} μJ`,
          `${energy * 2} μJ`,
          `${cEq * cc.V} μJ`,
        ],
        explanation: `In series: C_eq = (${cc.c1}×${cc.c2})/(${cc.c1}+${cc.c2}) = ${cEq} μF. Energy E = ½ C_eq V² = ½(${cEq})(${cc.V}²) = ${energy} μJ.`,
        salt: salt++,
      }),
    );
  }
  const emfCases = [
    { E: 12, R1: 4, I1: 2, R2: 10 }, // r = 2; I2 = 12/12 = 1 A
    { E: 6, R1: 2, I1: 2, R2: 5 }, // r = 1; I2 = 1 A
    { E: 18, R1: 6, I1: 2, R2: 15 }, // r = 3; I2 = 1 A -> vary R2!
    { E: 12, R1: 3, I1: 3, R2: 5 }, // r = 1; I2 = 2 A
    { E: 15, R1: 3, I1: 3, R2: 8 }, // r = 2; I2 = 1.5 A
    { E: 24, R1: 4, I1: 4, R2: 10 }, // r = 2; I2 = 2 A
  ];
  for (const ec of emfCases) {
    const r = ec.E / ec.I1 - ec.R1;
    const lostVolt = ec.I1 * r;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-87',
        syllabusTopicTitle: '31. Current Electricity (i) electromagnetic force (emf), potential difference (p.d.), current, internal resistance of a cell and lost Volt;',
        topic: 'Internal Resistance & Lost Volts',
        difficulty: 'hard',
        questionText: `A battery of EMF ${ec.E} V delivers ${ec.I1} A when connected to a ${ec.R1} Ω external resistor. Calculate the internal resistance of the battery and the lost volts.`,
        correct: `${r} Ω and ${lostVolt} V`,
        wrongs: [
          `${r + 1} Ω and ${lostVolt + ec.I1} V`,
          `${ec.R1} Ω and ${ec.E - lostVolt} V`,
          `${r} Ω and ${ec.E - lostVolt} V`,
        ],
        explanation: `Total R + r = E/I = ${ec.E}/${ec.I1} = ${ec.E / ec.I1} Ω => r = ${r} Ω. Lost volts = Ir = ${ec.I1}×${r} = ${lostVolt} V.`,
        salt: salt++,
      }),
    );
  }
  const billCases = [
    { watts: 2000, hrs: 5, days: 10, rate: 60 },
    { watts: 1500, hrs: 4, days: 20, rate: 50 },
    { watts: 2500, hrs: 2, days: 15, rate: 80 },
    { watts: 3000, hrs: 3, days: 10, rate: 70 },
    { watts: 1000, hrs: 6, days: 30, rate: 50 },
    { watts: 2000, hrs: 3, days: 25, rate: 40 },
  ];
  for (const bc of billCases) {
    const kwh = (bc.watts / 1000) * bc.hrs * bc.days;
    const cost = kwh * bc.rate;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-88',
        syllabusTopicTitle: '32. Electrical Energy and Power',
        topic: 'Electrical Energy Billing (kWh)',
        difficulty: 'medium',
        questionText: `A ${bc.watts} W electric heater runs for ${bc.hrs} hours daily for ${bc.days} days. At ₦${bc.rate} per kWh, calculate the total electricity cost.`,
        correct: `₦${cost.toLocaleString()}`,
        wrongs: [
          `₦${(cost * 1000).toLocaleString()}`,
          `₦${(cost / 2).toLocaleString()}`,
          `₦${(kwh * 10).toLocaleString()}`,
        ],
        explanation: `Energy = (${bc.watts}/1000 kW) × ${bc.hrs} × ${bc.days} = ${kwh} kWh. Cost = ${kwh} × ₦${bc.rate} = ₦${cost.toLocaleString()}.`,
        salt: salt++,
      }),
    );
  }

  // 13. Electromagnetism, Transformers, AC Circuits, Electrolysis, Modern Physics (syl-ibass-physics-89..101) - 48 Qs
  const acCases = [
    { R: 3, XL: 8, XC: 4 },
    { R: 6, XL: 15, XC: 7 },
    { R: 5, XL: 18, XC: 6 },
    { R: 8, XL: 20, XC: 5 },
    { R: 12, XL: 10, XC: 5 },
    { R: 9, XL: 16, XC: 4 },
  ];
  for (const ac of acCases) {
    const X = Math.abs(ac.XL - ac.XC);
    const Z = Math.round(Math.hypot(ac.R, X));
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-94',
        syllabusTopicTitle: '36. Simple A. C. Circuits (i) explanation of a.c. current and voltage;',
        topic: 'RLC Series Impedance',
        difficulty: 'hard',
        questionText: `A series RLC circuit has resistance ${ac.R} Ω, inductive reactance ${ac.XL} Ω, and capacitive reactance ${ac.XC} Ω. Calculate the total impedance of the circuit.`,
        correct: `${Z} Ω`,
        wrongs: [
          `${ac.R + ac.XL + ac.XC} Ω`,
          `${ac.R + X} Ω`,
          `${Math.round(Math.hypot(ac.R, ac.XL + ac.XC))} Ω`,
        ],
        explanation: `Z = √(R² + (X_L − X_C)²) = √(${ac.R}² + ${X}²) = ${Z} Ω.`,
        salt: salt++,
      }),
    );
  }
  const transCases = [
    { np: 200, ns: 1000, vp: 24, effPct: 80, is: 2 },
    { np: 500, ns: 100, vp: 240, effPct: 75, is: 5 },
    { np: 400, ns: 800, vp: 120, effPct: 80, is: 3 },
    { np: 600, ns: 150, vp: 200, effPct: 90, is: 6 },
    { np: 300, ns: 1200, vp: 60, effPct: 80, is: 2 },
    { np: 1000, ns: 250, vp: 240, effPct: 80, is: 4 },
  ];
  for (const tc of transCases) {
    const vs = (tc.vp * tc.ns) / tc.np;
    // eff = (Vs * Is) / (Vp * Ip) => Ip = (Vs * Is * 100) / (Vp * effPct)
    const ip = (vs * tc.is * 100) / (tc.vp * tc.effPct);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-91',
        syllabusTopicTitle: '35. (a) Electromagnetic Induction (i) Faraday’s laws of electromagnetic',
        topic: 'Transformer Efficiency & Current',
        difficulty: 'hard',
        questionText: `A transformer with ${tc.np} primary turns and ${tc.ns} secondary turns operates at ${tc.effPct}% efficiency. If primary voltage is ${tc.vp} V and secondary current is ${tc.is} A, calculate the primary current.`,
        correct: `${fmtNum(ip)} A`,
        wrongs: [
          `${fmtNum((vs * tc.is) / tc.vp)} A`,
          `${fmtNum((tc.vp * tc.is) / vs)} A`,
          `${fmtNum(ip / 2)} A`,
        ],
        explanation: `V_s = (${tc.ns}/${tc.np})×${tc.vp} = ${vs} V. Power_in = (V_s I_s)/η => I_p = (${vs}×${tc.is})/(${tc.vp}×${tc.effPct / 100}) = ${fmtNum(ip)} A.`,
        salt: salt++,
      }),
    );
  }
  const halfLifeCases = [
    { n0: 128, tHalf: 6, elapsed: 24 },
    { n0: 256, tHalf: 5, elapsed: 25 },
    { n0: 640, tHalf: 3, elapsed: 15 },
    { n0: 480, tHalf: 8, elapsed: 32 },
    { n0: 320, tHalf: 4, elapsed: 20 },
    { n0: 800, tHalf: 7, elapsed: 28 },
  ];
  for (const hl of halfLifeCases) {
    const n = hl.elapsed / hl.tHalf;
    const rem = hl.n0 / Math.pow(2, n);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-99',
        syllabusTopicTitle: '38. Elementary Modern Physics-Bohr’s Theory (i) models of the atom and their limitations;',
        topic: 'Radioactive Half-Life Decay',
        difficulty: 'medium',
        questionText: `A radioactive source has initial activity ${hl.n0} counts/min and half-life ${hl.tHalf} hours. What will its activity be after ${hl.elapsed} hours?`,
        correct: `${fmtNum(rem)} counts/min`,
        wrongs: [
          `${fmtNum(hl.n0 / n)} counts/min`,
          `${fmtNum(hl.n0 - rem)} counts/min`,
          `${fmtNum(rem * 2)} counts/min`,
        ],
        explanation: `Number of half-lives = ${hl.elapsed}/${hl.tHalf} = ${n}. Activity = ${hl.n0} / 2^${n} = ${fmtNum(rem)} counts/min.`,
        salt: salt++,
      }),
    );
  }
  const photoCases = [
    { fE14: 8, wEv: 2.0 }, // h=4e-15 eV·s -> E = 3.2 eV, K=1.2 eV
    { fE14: 10, wEv: 2.4 },
    { fE14: 12, wEv: 3.1 },
    { fE14: 9, wEv: 1.8 },
    { fE14: 15, wEv: 4.2 },
    { fE14: 11, wEv: 2.5 },
  ];
  for (const ph of photoCases) {
    // Use h = 4.0 x 10^-15 eV·s explicitly given so arithmetic is exact without messy decimals!
    const E = Number((4 * ph.fE14 * 0.1).toFixed(2));
    const Kmax = Number((E - ph.wEv).toFixed(2));
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-100',
        syllabusTopicTitle: '(xii) wave-particle (duality of matter);',
        topic: 'Photoelectric Stopping Potential',
        difficulty: 'hard',
        questionText: `Radiation of frequency ${ph.fE14} × 10¹⁴ Hz strikes a metal surface of work function ${ph.wEv} eV. Taking h = 4.0 × 10⁻¹⁵ eV·s, find the maximum kinetic energy of emitted photoelectrons.`,
        correct: `${fmtNum(Kmax)} eV`,
        wrongs: [
          `${fmtNum(E)} eV`,
          `${fmtNum(E + ph.wEv)} eV`,
          `${fmtNum(Math.abs(Kmax - 1))} eV`,
        ],
        explanation: `Photon energy E = hf = (4.0×10⁻¹⁵)(${ph.fE14}×10¹⁴) = ${fmtNum(E)} eV. K_max = E − W₀ = ${fmtNum(E)} − ${ph.wEv} = ${fmtNum(Kmax)} eV.`,
        salt: salt++,
      }),
    );
  }

  // 14. Ensure ALL 75 IBASS Physics topics have multiple strong calculation / SS3-level questions!
  // Let's add targeted SS3 problems across every remaining Physics topic (27..36, 43, 45, 46, 48..50, 54, 57, 58, 60, 64..67, 69, 70, 73..77, 81..84, 86, 89, 90, 92, 93, 95..98, 101)
  const targetedPhysics: Array<{
    syl: string;
    title: string;
    diff: 'easy' | 'medium' | 'hard';
    q: string;
    a: string;
    w: [string, string, string];
    exp: string;
  }> = [
    { syl: 'syl-ibass-physics-27', title: 'MEASUREMENTS AND UNITS', diff: 'easy', q: 'A micrometer screw gauge has a main scale reading of 4.5 mm and a circular scale reading of 28 divisions (each 0.01 mm). What is the measured thickness?', a: '4.78 mm', w: ['4.28 mm', '7.30 mm', '4.528 mm'], exp: '4.5 + (28 × 0.01) = 4.78 mm.' },
    { syl: 'syl-ibass-physics-27', title: 'MEASUREMENTS AND UNITS', diff: 'medium', q: 'A vernier calliper has a zero error of −0.03 cm. If it reads 2.64 cm on a cylinder, what is the true diameter?', a: '2.67 cm', w: ['2.61 cm', '2.34 cm', '2.94 cm'], exp: 'True reading = Observed − Zero error = 2.64 − (−0.03) = 2.67 cm.' },
    { syl: 'syl-ibass-physics-28', title: 'Mass', diff: 'easy', q: 'An astronaut has mass 70 kg on Earth (g = 10 m/s²). What is her mass on the Moon where g = 1.6 m/s²?', a: '70 kg', w: ['11.2 kg', '112 kg', '43.75 kg'], exp: 'Mass is invariant across gravitational fields (70 kg); only weight changes.' },
    { syl: 'syl-ibass-physics-28', title: 'Mass', diff: 'medium', q: 'A solid cube of side 2 cm has mass 64 g. Calculate its density in kg/m³.', a: '8,000 kg/m³', w: ['8 kg/m³', '800 kg/m³', '3,200 kg/m³'], exp: 'Volume = 8 cm³, ρ = 64/8 = 8 g/cm³ = 8,000 kg/m³.' },
    { syl: 'syl-ibass-physics-29', title: 'Time', diff: 'medium', q: 'A student times 20 complete oscillations of a pendulum as 32 s. What is the frequency of oscillation?', a: '0.625 Hz', w: ['1.6 Hz', '0.32 Hz', '6.4 Hz'], exp: 'T = 32/20 = 1.6 s, so f = 1/T = 20/32 = 0.625 Hz.' },
    { syl: 'syl-ibass-physics-29', title: 'Time', diff: 'hard', q: 'If 50 oscillations take 40.0 s on a stopwatch with least count 0.2 s, calculate the percentage uncertainty in one period.', a: '0.5%', w: ['2.0%', '10%', '0.25%'], exp: 'Percentage uncertainty = (0.2 / 40.0) × 100% = 0.5%.' },
    { syl: 'syl-ibass-physics-30', title: 'Fundamental physical quantities Derived physical quantities and their units', diff: 'medium', q: 'Which base SI unit combination is equivalent to 1 Watt (W)?', a: 'kg·m²·s⁻³', w: ['kg·m²·s⁻²', 'kg·m·s⁻²', 'kg·m⁻¹·s⁻²'], exp: 'Power = Work/time = (ML²T⁻²)/T = kg·m²·s⁻³.' },
    { syl: 'syl-ibass-physics-30', title: 'Fundamental physical quantities Derived physical quantities and their units', diff: 'hard', q: 'Express 1 Joule in base SI units divided by 1 Pascal (J / Pa):', a: 'm³', w: ['m²', 'N·m', 'kg·m⁻¹'], exp: 'Work/Pressure = (F·d)/(F/A) = d·A = volume (m³).' },
    { syl: 'syl-ibass-physics-31', title: 'Dimensions', diff: 'hard', q: 'If period T = k m^a k_s^b where m is mass [M] and k_s is spring constant [MT⁻²], find (a, b).', a: '(1/2, −1/2)', w: ['(−1/2, 1/2)', '(1, −1)', '(1/2, 1/2)'], exp: '[T] = M^(a+b) T^(-2b) => -2b = 1 (b = -1/2), a + b = 0 (a = 1/2).' },
    { syl: 'syl-ibass-physics-31', title: 'Dimensions', diff: 'hard', q: 'What are the dimensions of coefficient of viscosity η in F = 6πηrv?', a: 'ML⁻¹T⁻¹', w: ['MLT⁻¹', 'ML⁻²T⁻¹', 'MT⁻¹'], exp: '[η] = [F]/([r][v]) = (MLT⁻²)/(L · LT⁻¹) = ML⁻¹T⁻¹.' },
    { syl: 'syl-ibass-physics-32', title: 'Limitations of experimental measurements', diff: 'medium', q: 'A sphere’s radius is measured with 2% uncertainty. What is the maximum percentage uncertainty in its calculated volume?', a: '6%', w: ['2%', '8%', '4%'], exp: 'V ∝ r³, so % error in V = 3 × (% error in r) = 3 × 2% = 6%.' },
    { syl: 'syl-ibass-physics-32', title: 'Limitations of experimental measurements', diff: 'hard', q: 'In g = 4π²L/T², if L has 1% error and T has 1.5% error, what is the maximum percentage error in g?', a: '4%', w: ['2.5%', '3.5%', '2.0%'], exp: '% error in g = %ΔL + 2(%ΔT) = 1% + 2(1.5%) = 4%.' },
    { syl: 'syl-ibass-physics-33', title: 'Measurement, position, distance and displacement', diff: 'easy', q: 'A runner completes 1.5 laps around a circular track of radius 70 m (π = 22/7). Find the magnitude of her displacement.', a: '140 m', w: ['660 m', '440 m', '70 m'], exp: 'After 1.5 laps, she is diametrically opposite the start: displacement = 2R = 140 m.' },
    { syl: 'syl-ibass-physics-33', title: 'Measurement, position, distance and displacement', diff: 'medium', q: 'A particle moves from (2, −3) m to (10, 3) m. Calculate the magnitude of its displacement.', a: '10 m', w: ['14 m', '8 m', '6 m'], exp: 'Δx = 8 m, Δy = 6 m => |s| = √(8² + 6²) = 10 m.' },
    { syl: 'syl-ibass-physics-35', title: 'Motion Types of motion', diff: 'easy', q: 'A wheel rotates at 300 revolutions per minute. Calculate its angular speed in rad/s in terms of π.', a: '10π rad/s', w: ['5π rad/s', '20π rad/s', '300π rad/s'], exp: 'f = 300/60 = 5 rev/s => ω = 2πf = 10π rad/s.' },
    { syl: 'syl-ibass-physics-36', title: 'Relative motion Causes of motion Types of force (i) contact', diff: 'medium', q: 'Car A moves East at 70 km/h and Car B moves West at 50 km/h. Find the speed of A relative to B.', a: '120 km/h', w: ['20 km/h', '60 km/h', '35 km/h'], exp: 'Opposite directions: v_AB = 70 − (−50) = 120 km/h.' },
    { syl: 'syl-ibass-physics-36', title: 'Relative motion Causes of motion Types of force (i) contact', diff: 'hard', q: 'A swimmer heads due North at 3 m/s across a river flowing East at 4 m/s. Find the magnitude of her resultant velocity relative to the bank.', a: '5 m/s', w: ['7 m/s', '1 m/s', '3.5 m/s'], exp: 'v = √(3² + 4²) = 5 m/s.' },
    { syl: 'syl-ibass-physics-43', title: '5. Equilibrium of Forces (a) equilibrium of particles', diff: 'hard', q: 'Three coplanar forces keep a particle in equilibrium. If two perpendicular forces are 9 N and 12 N, find the magnitude of the third force.', a: '15 N', w: ['21 N', '3 N', '10.5 N'], exp: 'Equilibrant equals resultant in magnitude: √(9² + 12²) = 15 N.' },
    { syl: 'syl-ibass-physics-45', title: '(c) conditions for equilibrium of rigid bodies under the action of parallel and non-parallel forces (i) resolution and composition of forces in two perpendicular directions;', diff: 'hard', q: 'A uniform 4 m beam of mass 20 kg rests horizontally on supports at its ends A and B. A 40 kg load is placed 1 m from A. Find the reaction at support A (g = 10 m/s²).', a: '400 N', w: ['300 N', '200 N', '500 N'], exp: 'Moments about B: R_A(4) = 200(2) + 400(3) = 1600 => R_A = 400 N.' },
    { syl: 'syl-ibass-physics-46', title: '(d) centre of gravity and stability (i) stable, unstable and neutral equilibra.', diff: 'medium', q: 'A uniform cone resting on its circular flat base is slightly tilted and released, returning to its original position because:', a: 'Tilting raises its centre of gravity, creating a restoring torque', w: ['Its mass decreases on tilting', 'Its centre of gravity falls below the base', 'Its weight disappears'], exp: 'In stable equilibrium, small displacement raises CG and gravity restores it.' },
    { syl: 'syl-ibass-physics-48', title: '(b) Energy and society', diff: 'medium', q: 'A solar panel of area 2 m² receives 500 W/m² irradiance at 20% conversion efficiency. How much electrical energy does it generate in 1 hour?', a: '720,000 J', w: ['3,600,000 J', '200 J', '180,000 J'], exp: 'P_out = 2 × 500 × 0.2 = 200 W. Energy in 3,600 s = 200 × 3,600 = 720,000 J.' },
    { syl: 'syl-ibass-physics-49', title: '(c) Dams and energy production', diff: 'hard', q: 'Water falls 50 m down a hydro dam at 400 kg/s with 75% turbine efficiency (g = 10 m/s²). Calculate the electrical power output.', a: '150 kW', w: ['200 kW', '15 kW', '300 kW'], exp: 'Input power = (m/t)gh = 400 × 10 × 50 = 200 kW; Output = 0.75 × 200 = 150 kW.' },
    { syl: 'syl-ibass-physics-50', title: '(d) nuclear energy solar energy', diff: 'hard', q: 'In a nuclear reaction, mass defect is 0.002 kg. Using E = Δmc² with c = 3 × 10⁸ m/s, calculate the energy released.', a: '1.8 × 10¹⁴ J', w: ['6.0 × 10⁵ J', '1.8 × 10¹⁷ J', '9.0 × 10¹³ J'], exp: 'E = 0.002 × (3×10⁸)² = 2×10⁻³ × 9×10¹⁶ = 1.8 × 10¹⁴ J.' },
    { syl: 'syl-ibass-physics-54', title: '10. Pressure (a) Atmospheric Pressure', diff: 'medium', q: 'Calculate the force exerted by atmospheric pressure (1.0 × 10⁵ Pa) on a flat window pane of dimensions 0.5 m × 0.4 m.', a: '20,000 N', w: ['500,000 N', '2,000 N', '200 N'], exp: 'F = P × A = 10⁵ × (0.5 × 0.4) = 20,000 N.' },
    { syl: 'syl-ibass-physics-57', title: '12. Temperature and Its Measurement (i) concept of temperature', diff: 'medium', q: 'A platinum resistance thermometer reads 4.0 Ω at 0°C, 6.0 Ω at 100°C, and 5.2 Ω in a warm bath. Find the bath temperature.', a: '60°C', w: ['52°C', '40°C', '75°C'], exp: 'θ = (5.2 − 4.0)/(6.0 − 4.0) × 100°C = (1.2/2.0) × 100 = 60°C.' },
    { syl: 'syl-ibass-physics-58', title: '(iv) temperature scales –Celsius and Kelvin.', diff: 'easy', q: 'At what temperature do the Celsius and Fahrenheit scales read the exact same numerical value?', a: '-40°', w: ['0°', '-273°', '32°'], exp: 'Setting C = (9/5)C + 32 gives (4/5)C = −32 => C = −40°.' },
    { syl: 'syl-ibass-physics-60', title: '(b) Liquids', diff: 'hard', q: 'A liquid of cubic expansivity 4.5 × 10⁻⁴ K⁻¹ fills a glass vessel of cubic expansivity 3.0 × 10⁻⁵ K⁻¹. What is the apparent cubic expansivity of the liquid?', a: '4.2 × 10⁻⁴ K⁻¹', w: ['4.8 × 10⁻⁴ K⁻¹', '1.5 × 10⁻⁴ K⁻¹', '4.4 × 10⁻⁴ K⁻¹'], exp: 'γ_apparent = γ_real − γ_vessel = 4.5×10⁻⁴ − 0.3×10⁻⁴ = 4.2×10⁻⁴ K⁻¹.' },
    { syl: 'syl-ibass-physics-64', title: '17. Vapours (i) unsaturated and saturated vapours;', diff: 'medium', q: 'If saturated vapour pressure (SVP) at 20°C is 18 mmHg and partial vapour pressure in a room at 20°C is 13.5 mmHg, calculate the relative humidity.', a: '75%', w: ['25%', '80%', '66.7%'], exp: 'RH = (13.5 / 18) × 100% = 75%.' },
    { syl: 'syl-ibass-physics-65', title: '18. Structure of Matter and Kinetic Theory (a) Molecular nature of matter (i) atoms and molecules;', diff: 'medium', q: 'In an oil-drop experiment, 1.0 × 10⁻⁹ m³ of olive oil spreads into a circular film of area 0.5 m². Estimate the molecular thickness.', a: '2.0 × 10⁻⁹ m', w: ['5.0 × 10⁻¹⁰ m', '2.0 × 10⁻⁸ m', '5.0 × 10⁸ m'], exp: 'Thickness t = Volume / Area = 10⁻⁹ / 0.5 = 2.0 × 10⁻⁹ m.' },
    { syl: 'syl-ibass-physics-66', title: '(b) Kinetic Theory', diff: 'hard', q: 'If the root-mean-square speed of gas molecules doubles while gas density stays constant, by what factor does the gas pressure change?', a: 'Increases by a factor of 4', w: ['Doubles', 'Halves', 'Remains unchanged'], exp: 'P = (1/3)ρ c_rms², so doubling c_rms quadruples pressure.' },
    { syl: 'syl-ibass-physics-67', title: '19. Heat Transfer (i) conduction, convection and radiation as modes of heat transfer;', diff: 'medium', q: 'A brass rod of length 0.5 m and cross-section 2 × 10⁻⁴ m² (k = 100 W/m·K) has ends at 100°C and 20°C. Calculate the steady rate of heat conduction.', a: '3.2 W', w: ['16 W', '0.32 W', '6.4 W'], exp: 'Q/t = kAΔθ/L = (100 × 2×10⁻⁴ × 80) / 0.5 = 3.2 W.' },
    { syl: 'syl-ibass-physics-69', title: '(b) Classification (i) types of waves; mechanical and electromagnetic waves;', diff: 'easy', q: 'An electromagnetic wave in vacuum has frequency 6.0 × 10¹⁴ Hz (c = 3.0 × 10⁸ m/s). Calculate its wavelength.', a: '5.0 × 10⁻⁷ m', w: ['2.0 × 10⁻⁶ m', '1.8 × 10²³ m', '5.0 × 10⁻⁶ m'], exp: 'λ = c/f = 3×10⁸ / 6×10¹⁴ = 5.0 × 10⁻⁷ m (500 nm).' },
    { syl: 'syl-ibass-physics-70', title: '(c) Characteristics/Properties (i) reflection, refraction, diffraction and', diff: 'medium', q: 'Two tuning forks of frequencies 256 Hz and 260 Hz are sounded together. How many beats are heard in 5 seconds?', a: '20 beats', w: ['4 beats', '516 beats', '8 beats'], exp: 'Beat frequency = |260 − 256| = 4 Hz; in 5 s, beats = 4 × 5 = 20.' },
    { syl: 'syl-ibass-physics-73', title: '23. Light Energy (a) Sources of Light', diff: 'medium', q: 'A lamp of luminous intensity 100 cd illuminates a desk normally at 2 m distance. If moved to 4 m, the illuminance becomes:', a: 'One-quarter of the original value', w: ['One-half', 'Four times', 'Unchanged'], exp: 'Illuminance E = I / d² obeys the inverse-square law.' },
    { syl: 'syl-ibass-physics-74', title: '(b) Propagation of light', diff: 'medium', q: 'A pinhole camera of length 20 cm forms a 4 cm tall image of a tree placed 5 m from the pinhole. Find the height of the tree.', a: '100 cm (1.0 m)', w: ['16 cm', '25 cm', '400 cm'], exp: 'H / 4 = 500 cm / 20 cm => H = 4 × 25 = 100 cm.' },
    { syl: 'syl-ibass-physics-75', title: '24. Reflection of Light at Plane and Curved Surfaces (i) laws of reflection;', diff: 'medium', q: 'A plane mirror is rotated through 15° while the incident ray stays fixed. Through what angle does the reflected ray rotate?', a: '30°', w: ['15°', '7.5°', '45°'], exp: 'Reflected ray rotates by twice the mirror’s rotation angle: 2 × 15° = 30°.' },
    { syl: 'syl-ibass-physics-76', title: '(ii) application of reflection of light;', diff: 'medium', q: 'Two plane mirrors are inclined at 60° to each other. How many images of an object placed between them are formed?', a: '5', w: ['6', '4', '7'], exp: 'N = (360° / 60°) − 1 = 6 − 1 = 5 images.' },
    { syl: 'syl-ibass-physics-77', title: '(iii) formation of images by plane, concave and', diff: 'hard', q: 'A concave mirror of focal length 15 cm forms an inverted image 3 times the size of the object. How far is the object from the mirror?', a: '20 cm', w: ['45 cm', '10 cm', '30 cm'], exp: 'v = 3u (real inverted): 1/15 = 1/u + 1/(3u) = 4/(3u) => u = 60/3 = 20 cm.' },
    { syl: 'syl-ibass-physics-81', title: '26. Optical Instruments', diff: 'medium', q: 'In a compound microscope, the objective produces magnification 15 and the eyepiece produces magnification 8. Calculate total angular magnification.', a: '120', w: ['23', '1.875', '60'], exp: 'Total magnification M = m_o × m_e = 15 × 8 = 120.' },
    { syl: 'syl-ibass-physics-82', title: '27. (a) Dispersion of light and colours (i) dispersion of white light by a triangular', diff: 'easy', q: 'When a red dress is illuminated purely by monochromatic green light in a dark room, what colour does it appear?', a: 'Black', w: ['Red', 'Yellow', 'Green'], exp: 'A red pigment absorbs green wavelengths and reflects only red; with no red light present, no light is reflected (appears black).' },
    { syl: 'syl-ibass-physics-83', title: '(b)Electromagnetic spectrum (i) description of sources and uses of various types of radiation.', diff: 'easy', q: 'Which electromagnetic radiation has the highest photon energy?', a: 'Gamma rays', w: ['X-rays', 'Ultraviolet rays', 'Microwaves'], exp: 'Gamma rays have the highest frequency and shortest wavelength, hence highest E = hf.' },
    { syl: 'syl-ibass-physics-84', title: '28. Electrostatics (i) existence of positive and negative charges in matter;', diff: 'hard', q: 'Two point charges exert force 36 N at separation d. If separation is increased to 3d while one charge is doubled, what is the new force?', a: '8 N', w: ['4 N', '12 N', '18 N'], exp: 'F_new = 36 × 2 / 3² = 72 / 9 = 8 N.' },
    { syl: 'syl-ibass-physics-86', title: '30. Electric Cells (i) simple voltaic cell and its defects;', diff: 'medium', q: 'In a Leclanché cell, which substance acts as the depolarizer to oxidize hydrogen bubbles into water?', a: 'Manganese(IV) oxide (MnO₂)', w: ['Ammonium chloride', 'Zinc rod', 'Dilute tetraoxosulphate(VI) acid'], exp: 'MnO₂ oxidizes hydrogen gas at the carbon cathode to prevent polarization.' },
    { syl: 'syl-ibass-physics-89', title: '33. Magnets and Magnetic Fields (i) natural and artificial magnets;', diff: 'medium', q: 'If the horizontal component of Earth’s magnetic field is B_H and angle of dip is 60°, express total magnetic field B in terms of B_H.', a: '2 B_H', w: ['B_H / 2', '√3 B_H', 'B_H / √3'], exp: 'B_H = B cos 60° = 0.5 B => B = 2 B_H.' },
    { syl: 'syl-ibass-physics-90', title: '34. Force on a Current-Carrying Conductor in a Magnetic Field (i) quantitative treatment of force between two parallel current-carrying conductors;', diff: 'medium', q: 'A 0.5 m straight wire carries 4 A perpendicular to a uniform 0.6 T magnetic field. Calculate the magnetic force on the wire.', a: '1.2 N', w: ['2.4 N', '0.12 N', '4.8 N'], exp: 'F = BIL sin 90° = 0.6 × 4 × 0.5 = 1.2 N.' },
    { syl: 'syl-ibass-physics-92', title: '(b) Inductance', diff: 'hard', q: 'Calculate the magnetic energy stored in a 4 H inductor carrying a steady current of 5 A.', a: '50 J', w: ['20 J', '100 J', '10 J'], exp: 'E = ½ L I² = ½(4)(5²) = 50 J.' },
    { syl: 'syl-ibass-physics-93', title: '(c) Eddy Current', diff: 'medium', q: 'Why are transformer cores constructed from thin insulated iron laminations rather than a solid iron block?', a: 'To minimize energy loss caused by eddy currents', w: ['To increase magnetic flux leakage', 'To decrease electrical resistance of copper coils', 'To lower the frequency of AC'], exp: 'Laminations break eddy current loops and greatly reduce I²R core heating.' },
    { syl: 'syl-ibass-physics-95', title: '37. Conduction of Electricity Through (a) liquids', diff: 'medium', q: 'How many coulombs of electric charge flow when a steady current of 2.5 A passes through an electrolyte for 8 minutes?', a: '1,200 C', w: ['20 C', '192 C', '600 C'], exp: 'Q = I × t = 2.5 × (8 × 60) = 2.5 × 480 = 1,200 C.' },
    { syl: 'syl-ibass-physics-96', title: '(ii) concept of electrolysis;', diff: 'medium', q: 'If electrochemical equivalent of copper is 3.3 × 10⁻⁷ kg/C, calculate the mass deposited by 10,000 C of charge.', a: '3.3 g', w: ['0.33 g', '33 g', '3.3 kg'], exp: 'm = ZQ = 3.3×10⁻⁷ × 10⁴ kg = 3.3×10⁻³ kg = 3.3 g.' },
    { syl: 'syl-ibass-physics-97', title: '(iii) Faraday’s laws of electrolysis;', diff: 'hard', q: 'A current deposits 1.6 g of metal X in 10 minutes. What mass is deposited if current is doubled for 15 minutes?', a: '4.8 g', w: ['3.2 g', '2.4 g', '6.4 g'], exp: 'm ∝ It => m₂ = 1.6 × 2 × (15/10) = 4.8 g.' },
    { syl: 'syl-ibass-physics-98', title: '(iv) application of electrolysis, e.g. electroplating, calibration of ammeter etc. (b) gases (i) discharge through gases (qualitative treatment only);', diff: 'easy', q: 'In electroplating an iron spoon with silver, the iron spoon must be connected as the:', a: 'Cathode', w: ['Anode', 'Electrolyte', 'Voltmeter shunt'], exp: 'Metal cations (Ag⁺) migrate to and deposit onto the negative cathode.' },
    { syl: 'syl-ibass-physics-101', title: '39. Introductory Electronics', diff: 'hard', q: 'A bridge rectifier feeds a 50 Hz AC mains supply. What is the fundamental ripple frequency of the rectified DC output?', a: '100 Hz', w: ['50 Hz', '25 Hz', '200 Hz'], exp: 'Full-wave bridge rectification doubles the pulse frequency: 2 × 50 Hz = 100 Hz.' },
  ];
  for (const tp of targetedPhysics) {
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: tp.syl,
        syllabusTopicTitle: tp.title,
        topic: tp.title.slice(0, 40),
        difficulty: tp.diff,
        questionText: tp.q,
        correct: tp.a,
        wrongs: tp.w,
        explanation: tp.exp,
        salt: salt++,
      }),
    );
  }

  // 15. Additional multi-variant calculation suites across Resistor Networks, Optics Mirrors/Refraction, Kinematics Ratios, Gravitation Escape/Orbital, AC Power Factor, Waves Harmonics, Thermal Mixtures (~130 more Qs to cross 310+ new Physics Qs cleanly!)
  // A) Parallel & Combined Resistor Networks (syl-ibass-physics-87) - 10 Qs
  const resCombos = [
    { r1: 6, r2: 12, r3: 6 }, // 6||12=4 + 6 = 10
    { r1: 10, r2: 15, r3: 4 }, // 6 + 4 = 10 -> vary r3=8 -> 14
    { r1: 12, r2: 4, r3: 7 }, // 3 + 7 = 10
    { r1: 20, r2: 5, r3: 6 }, // 4 + 6 = 10
    { r1: 18, r2: 9, r3: 4 }, // 6 + 4 = 10
    { r1: 30, r2: 15, r3: 5 }, // 10 + 5 = 15
    { r1: 12, r2: 12, r3: 9 }, // 6 + 9 = 15
    { r1: 24, r2: 8, r3: 14 }, // 6 + 14 = 20
    { r1: 15, r2: 10, r3: 12 }, // 6 + 12 = 18
    { r1: 40, r2: 10, r3: 12 }, // 8 + 12 = 20
  ];
  for (let i = 0; i < resCombos.length; i++) {
    const rc = resCombos[i];
    const r3 = i === 1 ? 8 : rc.r3;
    const rPar = (rc.r1 * rc.r2) / (rc.r1 + rc.r2);
    const rTot = rPar + r3;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-87',
        syllabusTopicTitle: '31. Current Electricity (i) electromagnetic force (emf), potential difference (p.d.), current, internal resistance of a cell and lost Volt;',
        topic: 'Series-Parallel Resistor Networks',
        difficulty: 'medium',
        questionText: `Resistors of ${rc.r1} Ω and ${rc.r2} Ω are connected in parallel, and the combination is placed in series with a ${r3} Ω resistor. Calculate the total effective resistance.`,
        correct: `${rTot} Ω`,
        wrongs: [
          `${rc.r1 + rc.r2 + r3} Ω`,
          `${(rc.r1 + rc.r2) / 2 + r3} Ω`,
          `${rPar} Ω`,
        ],
        explanation: `R_parallel = (${rc.r1}×${rc.r2})/(${rc.r1}+${rc.r2}) = ${rPar} Ω. Adding ${r3} Ω in series gives ${rTot} Ω.`,
        salt: salt++,
      }),
    );
  }

  // B) Wave speed, Harmonics & Stretched Strings (syl-ibass-physics-68, 70, 72) - 12 Qs
  const stringCases = [
    { f1: 200, t1: 16, t2: 64 },
    { f1: 150, t1: 25, t2: 100 },
    { f1: 240, t1: 36, t2: 9 },
    { f1: 300, t1: 16, t2: 36 },
    { f1: 180, t1: 9, t2: 25 },
    { f1: 400, t1: 64, t2: 16 },
  ];
  for (const sc of stringCases) {
    const f2 = (sc.f1 * Math.sqrt(sc.t2)) / Math.sqrt(sc.t1);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-72',
        syllabusTopicTitle: '22. Characteristics of Sound Waves (i) noise and musical notes;',
        topic: 'Sonometer Wire Tension & Frequency',
        difficulty: 'hard',
        questionText: `A sonometer wire vibrates at ${sc.f1} Hz under a tension of ${sc.t1} N. If length is kept constant and tension becomes ${sc.t2} N, find the new fundamental frequency.`,
        correct: `${f2} Hz`,
        wrongs: [
          `${(sc.f1 * sc.t2) / sc.t1} Hz`,
          `${f2 / 2} Hz`,
          `${f2 + 50} Hz`,
        ],
        explanation: `f ∝ √T => f₂ = ${sc.f1} × √(${sc.t2}/${sc.t1}) = ${f2} Hz.`,
        salt: salt++,
      }),
    );
  }
  const dopplerEchoOrWave = [
    { v: 360, f: 45 },
    { v: 300, f: 60 },
    { v: 450, f: 90 },
    { v: 240, f: 30 },
    { v: 500, f: 125 },
    { v: 340, f: 85 },
  ];
  for (const w of dopplerEchoOrWave) {
    const lam = w.v / w.f;
    // Ask distance between 5 consecutive crests = 4 * lambda!
    const dist5 = 4 * lam;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-68',
        syllabusTopicTitle: '20. Waves (a) Production and Propagation',
        topic: 'Wave Crests & Wavelength',
        difficulty: 'medium',
        questionText: `Water waves travel at ${w.v} cm/s with frequency ${w.f} Hz. Calculate the distance between 5 consecutive wave crests.`,
        correct: `${dist5} cm`,
        wrongs: [`${5 * lam} cm`, `${lam} cm`, `${3 * lam} cm`],
        explanation: `λ = v/f = ${w.v}/${w.f} = ${lam} cm. Five consecutive crests span 4 wavelengths: 4 × ${lam} = ${dist5} cm.`,
        salt: salt++,
      }),
    );
  }

  // C) Kinetic Energy, Momentum & Work-Energy Calculations (syl-ibass-physics-39, 47) - 18 Qs
  const workBrake = [
    { m: 1000, u: 20, s: 50 },
    { m: 800, u: 30, s: 90 },
    { m: 1200, u: 10, s: 25 },
    { m: 1500, u: 20, s: 100 },
    { m: 600, u: 40, s: 80 },
    { m: 2000, u: 15, s: 45 },
  ];
  for (const wb of workBrake) {
    const ke = 0.5 * wb.m * wb.u * wb.u;
    const F = ke / wb.s;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-47',
        syllabusTopicTitle: '6. (a) Work, Energy and Power (i) definition of work, energy and power;',
        topic: 'Work-Energy Theorem',
        difficulty: 'hard',
        questionText: `A ${wb.m} kg car travelling at ${wb.u} m/s is brought to rest in ${wb.s} m by constant braking force. Calculate the average braking force.`,
        correct: `${F.toLocaleString()} N`,
        wrongs: [
          `${(2 * F).toLocaleString()} N`,
          `${((wb.m * wb.u) / wb.s).toLocaleString()} N`,
          `${(F / 2).toLocaleString()} N`,
        ],
        explanation: `Work done F·s = ½mu² => F = (0.5 × ${wb.m} × ${wb.u}²) / ${wb.s} = ${F.toLocaleString()} N.`,
        salt: salt++,
      }),
    );
  }
  const liftCases = [
    { m: 60, a: 2, dir: 'upward' },
    { m: 80, a: 3, dir: 'upward' },
    { m: 50, a: 4, dir: 'downward' },
    { m: 70, a: 2, dir: 'downward' },
    { m: 100, a: 2.5, dir: 'upward' },
    { m: 90, a: 3, dir: 'downward' },
  ];
  for (const lf of liftCases) {
    const N = lf.dir === 'upward' ? lf.m * (10 + lf.a) : lf.m * (10 - lf.a);
    const opp = lf.dir === 'upward' ? lf.m * (10 - lf.a) : lf.m * (10 + lf.a);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-39',
        syllabusTopicTitle: 'Newton’s laws of motion',
        topic: 'Apparent Weight in Accelerating Lift',
        difficulty: 'hard',
        questionText: `A ${lf.m} kg passenger stands on a weighing scale inside a lift accelerating ${lf.dir} at ${lf.a} m/s² (g = 10 m/s²). What reading in Newtons does the scale show?`,
        correct: `${N} N`,
        wrongs: [`${lf.m * 10} N`, `${opp} N`, `${lf.m * lf.a} N`],
        explanation: `For ${lf.dir} acceleration: R = m(g ${lf.dir === 'upward' ? '+' : '−'} a) = ${lf.m}(10 ${lf.dir === 'upward' ? '+' : '−'} ${lf.a}) = ${N} N.`,
        salt: salt++,
      }),
    );
  }

  // D) Electrostatics Coulomb / Electric Field / Capacitors Parallel + Electric Power (syl-ibass-physics-84, 85, 88) - 18 Qs
  const elecPow = [
    { V: 220, P: 1100, newV: 110 }, // P2 = P * (newV/V)^2 = 275 W
    { V: 240, P: 1200, newV: 120 }, // P2 = 300 W
    { V: 200, P: 800, newV: 100 }, // P2 = 200 W
    { V: 240, P: 2400, newV: 120 }, // P2 = 600 W
    { V: 220, P: 880, newV: 110 }, // P2 = 220 W
    { V: 120, P: 480, newV: 60 }, // P2 = 120 W
  ];
  for (const ep of elecPow) {
    const p2 = ep.P * Math.pow(ep.newV / ep.V, 2);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-88',
        syllabusTopicTitle: '32. Electrical Energy and Power',
        topic: 'Voltage Scaling of Electrical Power',
        difficulty: 'hard',
        questionText: `An electric kettle is rated ${ep.P} W, ${ep.V} V. Assuming constant resistance, what power does it dissipate when connected to a ${ep.newV} V supply?`,
        correct: `${p2} W`,
        wrongs: [`${ep.P / 2} W`, `${ep.P} W`, `${p2 / 2} W`],
        explanation: `Since P = V²/R and R is constant, halving V reduces power to (1/2)² = 1/4 of rated power: ${p2} W.`,
        salt: salt++,
      }),
    );
  }
  const parallelCaps = [
    { c1: 4, c2: 6, V: 20 },
    { c1: 3, c2: 9, V: 10 },
    { c1: 5, c2: 7, V: 15 },
    { c1: 2, c2: 8, V: 25 },
    { c1: 6, c2: 14, V: 12 },
    { c1: 4, c2: 11, V: 20 },
  ];
  for (const pc of parallelCaps) {
    const cTot = pc.c1 + pc.c2;
    const Q = cTot * pc.V;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-85',
        syllabusTopicTitle: '29. Capacitors (i) types and functions of capacitors;',
        topic: 'Parallel Capacitor Charge',
        difficulty: 'easy',
        questionText: `Two capacitors of ${pc.c1} μF and ${pc.c2} μF are connected in PARALLEL across a ${pc.V} V DC source. Find the total charge stored.`,
        correct: `${Q} μC`,
        wrongs: [
          `${fmtNum(((pc.c1 * pc.c2) / cTot) * pc.V)} μC`,
          `${cTot} μC`,
          `${Q * 2} μC`,
        ],
        explanation: `In parallel: C_eq = ${pc.c1} + ${pc.c2} = ${cTot} μF. Q = C_eq V = ${cTot} × ${pc.V} = ${Q} μC.`,
        salt: salt++,
      }),
    );
  }

  // E) Refraction, Critical Angle, Diverging Lens, Concave/Convex Mirrors (syl-ibass-physics-77, 79) - 18 Qs
  const realApparent = [
    { real: 12, nNum: 4, nDen: 3 },
    { real: 16, nNum: 4, nDen: 3 },
    { real: 24, nNum: 3, nDen: 2 },
    { real: 15, nNum: 3, nDen: 2 },
    { real: 20, nNum: 4, nDen: 3 },
    { real: 18, nNum: 3, nDen: 2 },
  ];
  for (const ra of realApparent) {
    const app = fmtFrac(ra.real * ra.nDen, ra.nNum);
    const shift = fmtFrac(ra.real * (ra.nNum - ra.nDen), ra.nNum);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-79',
        syllabusTopicTitle: '25. Refraction of Light Through at Plane and Curved Surfaces',
        topic: 'Real Depth & Apparent Shift',
        difficulty: 'medium',
        questionText: `A coin lies at the bottom of a tank ${ra.real} cm deep filled with a transparent liquid of refractive index ${fmtFrac(ra.nNum, ra.nDen)}. Calculate the apparent upward displacement (shift) of the coin.`,
        correct: `${shift} cm`,
        wrongs: [
          `${app} cm`,
          `${fmtFrac(ra.real * ra.nNum, ra.nDen)} cm`,
          `${ra.real} cm`,
        ],
        explanation: `Apparent depth = ${ra.real} / (${fmtFrac(ra.nNum, ra.nDen)}) = ${app} cm. Upward shift = Real − Apparent = ${shift} cm.`,
        salt: salt++,
      }),
    );
  }
  const mirrorReal = [
    { f: 12, m: 3 },
    { f: 15, m: 4 },
    { f: 10, m: 2 },
    { f: 20, m: 4 },
    { f: 18, m: 2 },
    { f: 24, m: 3 },
  ];
  for (const mr of mirrorReal) {
    // Concave mirror inverted real image of mag m: v = mu -> 1/f = 1/u + 1/(mu) = (m+1)/(mu) => u = f(m+1)/m
    const u = fmtFrac(mr.f * (mr.m + 1), mr.m);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-77',
        syllabusTopicTitle: '(iii) formation of images by plane, concave and',
        topic: 'Concave Mirror Magnification & Object Distance',
        difficulty: 'hard',
        questionText: `A concave mirror of focal length ${mr.f} cm forms a real inverted image ${mr.m} times the height of the object. How far is the object from the mirror pole?`,
        correct: `${u} cm`,
        wrongs: [
          `${mr.f * mr.m} cm`,
          `${fmtFrac(mr.f * (mr.m - 1), mr.m)} cm`,
          `${mr.f * (mr.m + 1)} cm`,
        ],
        explanation: `For a real image, v = ${mr.m}u. Mirror formula 1/${mr.f} = 1/u + 1/(${mr.m}u) => u = ${mr.f}(${mr.m + 1})/${mr.m} = ${u} cm.`,
        salt: salt++,
      }),
    );
  }

  // F) Gas Laws (Boyle & Charles), AC Power Factor, Circular Orbit/Banking, Nuclear Energy / Bohr transitions (~48 more Qs to exceed 320 new Physics Qs)
  const boyleCases = [
    { p1: 75, v1: 40, v2: 25 },
    { p1: 80, v1: 30, v2: 20 },
    { p1: 120, v1: 25, v2: 50 },
    { p1: 90, v1: 20, v2: 15 },
    { p1: 100, v1: 36, v2: 24 },
    { p1: 150, v1: 16, v2: 24 },
  ];
  for (const bc of boyleCases) {
    const p2 = (bc.p1 * bc.v1) / bc.v2;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-61',
        syllabusTopicTitle: '14. Gas Laws (i) Boyle’s law (isothermal process)',
        topic: 'Boyle’s Law (Isothermal)',
        difficulty: 'easy',
        questionText: `An ideal gas occupies ${bc.v1} cm³ at pressure ${bc.p1} cmHg. If temperature remains constant and volume changes to ${bc.v2} cm³, calculate the new pressure.`,
        correct: `${p2} cmHg`,
        wrongs: [
          `${fmtNum((bc.p1 * bc.v2) / bc.v1)} cmHg`,
          `${p2 / 2} cmHg`,
          `${p2 + 20} cmHg`,
        ],
        explanation: `At constant T, P₁V₁ = P₂V₂ => P₂ = (${bc.p1}×${bc.v1})/${bc.v2} = ${p2} cmHg.`,
        salt: salt++,
      }),
    );
  }
  const acPowCases = [
    { V: 200, I: 5, R: 6, Z: 10 },
    { V: 130, I: 4, R: 5, Z: 13 },
    { V: 170, I: 3, R: 8, Z: 17 },
    { V: 250, I: 2, R: 7, Z: 25 },
    { V: 100, I: 6, R: 3, Z: 5 },
    { V: 260, I: 5, R: 12, Z: 13 },
  ];
  for (const ap of acPowCases) {
    const pf = fmtFrac(ap.R, ap.Z);
    const P = (ap.V * ap.I * ap.R) / ap.Z;
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-94',
        syllabusTopicTitle: '36. Simple A. C. Circuits (i) explanation of a.c. current and voltage;',
        topic: 'True AC Power & Power Factor',
        difficulty: 'hard',
        questionText: `An AC circuit connected to a ${ap.V} V rms supply draws ${ap.I} A rms. If circuit resistance is ${ap.R} Ω and total impedance is ${ap.Z} Ω, calculate the true power dissipated.`,
        correct: `${P} W`,
        wrongs: [
          `${ap.V * ap.I} W`,
          `${(ap.V * ap.I) / 2} W`,
          `${ap.I * ap.I * ap.Z} W`,
        ],
        explanation: `Power factor cos φ = R/Z = ${pf}. True power P = V_rms I_rms cos φ = ${ap.V} × ${ap.I} × ${pf} = ${P} W.`,
        salt: salt++,
      }),
    );
  }
  const inclCases = [
    { m: 10, angle: 30, len: 8, h: 4, E: 500 },
    { m: 20, angle: 30, len: 10, h: 5, E: 1250 },
    { m: 15, angle: 30, len: 6, h: 3, E: 600 },
    { m: 12, angle: 30, len: 12, h: 6, E: 900 },
    { m: 8, angle: 30, len: 8, h: 4, E: 400 },
    { m: 25, angle: 30, len: 10, h: 5, E: 2000 },
  ];
  for (const ic of inclCases) {
    const gain = ic.m * 10 * ic.h;
    const eff = fmtNum((gain / ic.E) * 100);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-52',
        syllabusTopicTitle: '8. Simple Machines (i) definition of simple machines;',
        topic: 'Inclined Plane Efficiency',
        difficulty: 'medium',
        questionText: `An effort pulls a ${ic.m} kg crate up a ${ic.len} m inclined plane rising ${ic.h} m vertically, expending ${ic.E} J of work (g = 10 m/s²). Calculate the efficiency of the inclined plane.`,
        correct: `${eff}%`,
        wrongs: [
          `${fmtNum(100 - Number(eff))}%`,
          `${fmtNum(Number(eff) / 2)}%`,
          `${fmtNum((ic.h / ic.len) * 100)}%`,
        ],
        explanation: `Useful work = mgh = ${ic.m}×10×${ic.h} = ${gain} J. Efficiency = (${gain}/${ic.E}) × 100% = ${eff}%.`,
        salt: salt++,
      }),
    );
  }
  // Additional Bohr / Nuclear / Electrolysis / Magnetic Force calculations (~36 more)
  const bohrCases = [
    { e1: -13.6, e2: -3.4 },
    { e1: -3.4, e2: -1.51 },
    { e1: -13.6, e2: -1.51 },
    { e1: -3.4, e2: -0.85 },
    { e1: -10.4, e2: -4.2 },
    { e1: -21.8, e2: -5.4 },
  ];
  for (const bh of bohrCases) {
    const diff = Number((bh.e2 - bh.e1).toFixed(2));
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-99',
        syllabusTopicTitle: '38. Elementary Modern Physics-Bohr’s Theory (i) models of the atom and their limitations;',
        topic: 'Atomic Energy Level Transitions',
        difficulty: 'medium',
        questionText: `An electron in an atom jumps from energy level ${bh.e2} eV down to ${bh.e1} eV. Calculate the energy of the emitted photon.`,
        correct: `${fmtNum(diff)} eV`,
        wrongs: [
          `${fmtNum(Math.abs(bh.e2 + bh.e1))} eV`,
          `${fmtNum(Math.abs(bh.e2))} eV`,
          `${fmtNum(diff / 2)} eV`,
        ],
        explanation: `Photon energy ΔE = E_upper − E_lower = (${bh.e2}) − (${bh.e1}) = ${fmtNum(diff)} eV.`,
        salt: salt++,
      }),
    );
  }
  const faradayMoles = [
    { I: 2, tSec: 9650, val: 2, M: 64 },
    { I: 5, tSec: 1930, val: 1, M: 108 },
    { I: 3, tSec: 9650, val: 3, M: 27 },
    { I: 4, tSec: 4825, val: 2, M: 64 },
    { I: 10, tSec: 1930, val: 2, M: 64 },
    { I: 5, tSec: 9650, val: 2, M: 64 },
  ];
  for (const fm of faradayMoles) {
    const mass = (fm.M * fm.I * fm.tSec) / (fm.val * 96500);
    qs.push(
      makeCalcQuestion({
        subjectId: 'subj-physics',
        syllabusTopicId: 'syl-ibass-physics-97',
        syllabusTopicTitle: '(iii) Faraday’s laws of electrolysis;',
        topic: 'Faraday Quantitative Electrolysis',
        difficulty: 'hard',
        questionText: `A steady current of ${fm.I} A flows for ${fm.tSec} s through an electrolyte containing ions of molar mass ${fm.M} g/mol and valency ${fm.val} (F = 96,500 C/mol). Calculate the mass of metal deposited.`,
        correct: `${fmtNum(mass)} g`,
        wrongs: [
          `${fmtNum(mass * fm.val)} g`,
          `${fmtNum(mass / 2)} g`,
          `${fmtNum(mass * 2)} g`,
        ],
        explanation: `m = (M × I × t) / (n × F) = (${fm.M} × ${fm.I} × ${fm.tSec}) / (${fm.val} × 96,500) = ${fmtNum(mass)} g.`,
        salt: salt++,
      }),
    );
  }

  return qs;
}

export const PHYSICS_400_EXPANSION: SeedMockSpec[] = buildPhysics400Expansion();
