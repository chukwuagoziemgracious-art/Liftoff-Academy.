import type { SeedMockSpec } from './types.ts';

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function fmtFrac(num: number, den = 1): string {
  if (den === 0) return 'undefined';
  const sign = (num < 0) !== (den < 0) ? -1 : 1;
  const an = Math.abs(Math.round(num));
  const ad = Math.abs(Math.round(den));
  if (an === 0) return '0';
  const g = gcd(an, ad);
  const rn = (an / g) * sign;
  const rd = ad / g;
  return rd === 1 ? `${rn}` : `${rn}/${rd}`;
}

export function fmtNum(n: number, maxDecimals = 4): string {
  if (Number.isInteger(n)) return `${n}`;
  return Number(n.toFixed(maxDecimals)).toString();
}

/**
 * Builds 4 strictly distinct answer options with deterministic rotation of the correct option.
 */
export function buildCalcOptions(
  correct: string,
  wrongs: string[],
  salt: number,
  fallbackPool: string[] = ['0', '1', '2', '4', '8', '10', '12', '16', '24', '32'],
): { options: [string, string, string, string]; correctIndex: number } {
  const uniqueWrongs: string[] = [];
  for (const w of wrongs) {
    if (w !== correct && !uniqueWrongs.includes(w) && w.trim().length > 0) {
      uniqueWrongs.push(w);
    }
    if (uniqueWrongs.length === 3) break;
  }
  for (const fb of fallbackPool) {
    if (uniqueWrongs.length === 3) break;
    if (fb !== correct && !uniqueWrongs.includes(fb)) {
      uniqueWrongs.push(fb);
    }
  }
  let extra = 1;
  while (uniqueWrongs.length < 3) {
    const cand = `${extra * 7 + 3}`;
    if (cand !== correct && !uniqueWrongs.includes(cand)) {
      uniqueWrongs.push(cand);
    }
    extra += 1;
  }

  const targetIdx = Math.abs(salt) % 4;
  const arr: string[] = [];
  let wIdx = 0;
  for (let i = 0; i < 4; i++) {
    if (i === targetIdx) arr.push(correct);
    else arr.push(uniqueWrongs[wIdx++]);
  }
  return {
    options: [arr[0], arr[1], arr[2], arr[3]],
    correctIndex: targetIdx,
  };
}

export function makeCalcQuestion(params: {
  subjectId: string;
  syllabusTopicId: string;
  syllabusTopicTitle: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionText: string;
  correct: string;
  wrongs: string[];
  explanation: string;
  salt: number;
  fallbackPool?: string[];
}): SeedMockSpec {
  const { options, correctIndex } = buildCalcOptions(
    params.correct,
    params.wrongs,
    params.salt,
    params.fallbackPool,
  );
  return {
    subjectId: params.subjectId,
    syllabusTopicId: params.syllabusTopicId,
    syllabusTopicTitle: params.syllabusTopicTitle,
    topic: params.topic,
    difficulty: params.difficulty,
    questionText: params.questionText,
    options,
    correctIndex,
    explanation: params.explanation,
  };
}
