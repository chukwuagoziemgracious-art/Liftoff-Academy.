import type { AuthoredLesson } from './types.ts';
import { FLAGSHIP_ENGLISH_1 } from './flagship-english-1.ts';
import { FLAGSHIP_ENGLISH_2 } from './flagship-english-2.ts';
import { FLAGSHIP_MATH_1 } from './flagship-math-1.ts';
import { FLAGSHIP_PHYSICS_1 } from './flagship-physics-1.ts';
import { FLAGSHIP_CHEMISTRY_1 } from './flagship-chemistry-1.ts';
import { FLAGSHIP_BIOLOGY_1 } from './flagship-biology-1.ts';

export const FLAGSHIP_LESSONS_BY_ID: Record<string, AuthoredLesson> = {
  ...FLAGSHIP_ENGLISH_1,
  ...FLAGSHIP_ENGLISH_2,
  ...FLAGSHIP_MATH_1,
  ...FLAGSHIP_PHYSICS_1,
  ...FLAGSHIP_CHEMISTRY_1,
  ...FLAGSHIP_BIOLOGY_1,
};

export function getFlagshipLesson(lessonId?: string | null): AuthoredLesson | undefined {
  if (!lessonId) return undefined;
  return FLAGSHIP_LESSONS_BY_ID[lessonId];
}
