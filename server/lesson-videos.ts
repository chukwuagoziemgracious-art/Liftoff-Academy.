import type { LessonVideoEmbed } from '../src/types/app.ts';

export const LESSON_VIDEO_EMBEDS_BY_ID: Record<string, LessonVideoEmbed> = {
  // MATHEMATICS (< 5 min verified YouTube tutorials)
  'les-math-1': {
    youtubeId: 'ZLlwb4syPx4',
    title: 'Powers & Laws of Indices in Under 4 Minutes',
    channelName: 'Cognito',
    durationLabel: '3:28',
    durationSeconds: 208,
    keyTakeaway:
      'Multiply matching bases by adding powers, divide by subtracting powers, and convert roots into fractional exponents.',
  },
  'les-topic-syl-ibass-math-6': {
    youtubeId: 'BUJKEDqGp1U',
    title: 'Laws of Indices — Quick Visual Rules',
    channelName: 'FuseSchool',
    durationLabel: '3:45',
    durationSeconds: 225,
    keyTakeaway:
      'Master index simplification steps fast without needing a scientific calculator.',
  },
  'les-math-3': {
    youtubeId: 'w4Ovhsqdghg',
    title: 'Pythagoras Theorem & Special Angle Triangles',
    channelName: 'FuseSchool',
    durationLabel: '3:49',
    durationSeconds: 229,
    keyTakeaway:
      'Spot 3-4-5 and 5-12-13 Pythagorean triples and derive exact surds for 30°, 45°, and 60° immediately.',
  },
  'les-topic-syl-ibass-math-18': {
    youtubeId: 'LJbqlULJcec',
    title: 'SOHCAHTOA — Solving Sides & Missing Angles',
    channelName: 'FuseSchool',
    durationLabel: '4:20',
    durationSeconds: 260,
    keyTakeaway:
      'Label Hypotenuse, Opposite, and Adjacent relative to the marked angle before picking sin, cos, or tan.',
  },
  'les-topic-syl-ibass-math-8': {
    youtubeId: 'HVTBP0ANjeI',
    title: 'Quadratic Formula & Polynomial Roots Shortcut',
    channelName: 'FuseSchool',
    durationLabel: '4:16',
    durationSeconds: 256,
    keyTakeaway:
      'Substitute a, b, and c cleanly with brackets around negative coefficients to avoid sign errors.',
  },
  'les-math-4': {
    youtubeId: 'HVTBP0ANjeI',
    title: 'Quadratic Formula & Root Relationships Recap',
    channelName: 'FuseSchool',
    durationLabel: '4:16',
    durationSeconds: 256,
    keyTakeaway:
      'Connect coefficients a, b, and c directly to root sum (-b/a) and product (c/a) questions in UTME.',
  },

  // CHEMISTRY (< 5 min verified YouTube tutorials)
  'les-chem-1': {
    youtubeId: 'kBlmEfS_P00',
    title: 'Mole Concept, Molar Mass & Avogadro Constant',
    channelName: 'Cognito',
    durationLabel: '4:38',
    durationSeconds: 278,
    keyTakeaway:
      'Use moles = mass / molar mass to convert between grams, moles, and reacting particles cleanly.',
  },
  'les-topic-syl-ibass-chemistry-103': {
    youtubeId: 'kBlmEfS_P00',
    title: 'Stoichiometry & Mole Calculations Explained Fast',
    channelName: 'Cognito',
    durationLabel: '4:38',
    durationSeconds: 278,
    keyTakeaway:
      'Always convert given reacting masses into moles before applying the balanced equation ratio.',
  },
  'les-chem-2': {
    youtubeId: 'FOgZgMBbnXM',
    title: 'Strong vs Weak Acids & the pH Scale',
    channelName: 'Cognito',
    durationLabel: '4:38',
    durationSeconds: 278,
    keyTakeaway:
      'Strong acids ionise completely in water; every 1-unit drop in pH means 10× higher H⁺ concentration.',
  },
  'les-topic-syl-ibass-chemistry-113': {
    youtubeId: 'FOgZgMBbnXM',
    title: 'Acids, Ionisation & pH Scale Visualised',
    channelName: 'Cognito',
    durationLabel: '4:38',
    durationSeconds: 278,
    keyTakeaway:
      'Distinguish acid strength (degree of dissociation) from concentration (mol/dm³) in pH calculations.',
  },
  'les-chem-3': {
    youtubeId: 'RAEm-kJ_QkU',
    title: 'Electrolysis Basics & Electrode Reactions',
    channelName: 'Cognito',
    durationLabel: '4:19',
    durationSeconds: 259,
    keyTakeaway:
      'Remember PANIC (Positive Anode, Negative Is Cathode) and OIL RIG for oxidation at the anode and reduction at the cathode.',
  },
  'les-topic-syl-ibass-chemistry-115': {
    youtubeId: 'RAEm-kJ_QkU',
    title: 'How Electrolysis & Ion Discharge Work',
    channelName: 'Cognito',
    durationLabel: '4:19',
    durationSeconds: 259,
    keyTakeaway:
      'Positive cations migrate to the negative cathode to gain electrons; negative anions lose electrons at the positive anode.',
  },
  'les-topic-syl-ibass-chemistry-116': {
    youtubeId: 'RAEm-kJ_QkU',
    title: 'Industrial & Molten Electrolysis Applications',
    channelName: 'Cognito',
    durationLabel: '4:19',
    durationSeconds: 259,
    keyTakeaway:
      'Track half-equations and electron moles carefully before applying Faraday’s laws.',
  },
  'les-chem-4': {
    youtubeId: 'MEQ1YGxfAQ4',
    title: 'Moles, Concentration & Titration Volume Math',
    channelName: 'Cognito',
    durationLabel: '4:20',
    durationSeconds: 260,
    keyTakeaway:
      'Convert cm³ to dm³ by dividing by 1000 so CAVA / CBVB = nA / nB works every time.',
  },
  'les-topic-syl-ibass-chemistry-120': {
    youtubeId: 'KZPO23kia_o',
    title: "Le Chatelier's Principle & Shifting Equilibrium",
    channelName: 'Cognito',
    durationLabel: '4:13',
    durationSeconds: 253,
    keyTakeaway:
      'Changing temperature shifts the equilibrium constant Kp/Kc, while pressure only affects sides with fewer gas moles.',
  },

  // PHYSICS (< 5 min verified YouTube tutorials)
  'les-phy-2': {
    youtubeId: 'nEaVoqzL6Rg',
    title: "Resistance, V-I Graphs & Ohm's Law Setup",
    channelName: 'Physics Online',
    durationLabel: '2:54',
    durationSeconds: 174,
    keyTakeaway:
      'Resistance R = V / I increases with length and temperature; remember internal resistance drops terminal PD (V = E − Ir).',
  },
  'les-topic-syl-ibass-physics-87': {
    youtubeId: 'nEaVoqzL6Rg',
    title: 'Current Electricity, Resistance & EMF Drop',
    channelName: 'Physics Online',
    durationLabel: '2:54',
    durationSeconds: 174,
    keyTakeaway:
      'Ammeter connects in series and voltmeter in parallel; lost volt equals I·r inside the cell.',
  },
  'les-topic-syl-ibass-physics-88': {
    youtubeId: 'nEaVoqzL6Rg',
    title: 'Electrical Resistance & Circuit Energy Foundations',
    channelName: 'Physics Online',
    durationLabel: '2:54',
    durationSeconds: 174,
    keyTakeaway:
      'Connect V = IR cleanly with P = I²R and E = VIt for quick UTME power calculations.',
  },
  'les-topic-syl-ibass-physics-91': {
    youtubeId: 'pkzY7QfTowM',
    title: 'Generator Effect & Electromagnetic Induction',
    channelName: 'Cognito',
    durationLabel: '4:35',
    durationSeconds: 275,
    keyTakeaway:
      'An EMF is induced only when a conductor cuts magnetic flux lines—faster cutting or stronger magnet increases induced EMF.',
  },
  'les-topic-syl-ibass-physics-92': {
    youtubeId: '7RtBUEZbKmI',
    title: 'Mutual Inductance & How Transformers Work',
    channelName: 'Cognito',
    durationLabel: '4:11',
    durationSeconds: 251,
    keyTakeaway:
      'Alternating current in the primary coil creates changing magnetic flux in the soft-iron core to induce voltage in the secondary coil.',
  },
  'les-topic-syl-ibass-physics-93': {
    youtubeId: 'IxqUjM8cOcU',
    title: 'Transformer Ratios & Core Loss Calculations',
    channelName: 'Cognito',
    durationLabel: '4:40',
    durationSeconds: 280,
    keyTakeaway:
      'Use Vp/Vs = Np/Ns and remember laminated soft-iron cores reduce eddy current heat loss.',
  },
  'les-topic-syl-ibass-physics-94': {
    youtubeId: 'B1XiX3sNV-c',
    title: 'Alternating Current (AC) vs Direct Current (DC)',
    channelName: 'Cognito',
    durationLabel: '3:15',
    durationSeconds: 195,
    keyTakeaway:
      'AC reverses direction periodically and suits transformers/national grids; RMS values relate to peak by Vrms = V0 / √2.',
  },
  'les-phy-4': {
    youtubeId: 'B1XiX3sNV-c',
    title: 'AC Waveforms vs DC & Peak/RMS Foundations',
    channelName: 'Cognito',
    durationLabel: '3:15',
    durationSeconds: 195,
    keyTakeaway:
      'Understand alternating current waveforms before computing inductive/capacitive reactance and resonance.',
  },
};

export function attachLessonVideoEmbeds<T extends { id: string; videoEmbed?: LessonVideoEmbed }>(
  lessons: T[],
): T[] {
  return lessons.map((lesson) => {
    const mapped = LESSON_VIDEO_EMBEDS_BY_ID[lesson.id];
    if (!mapped) return lesson;
    return {
      ...lesson,
      videoEmbed: mapped,
    };
  });
}
