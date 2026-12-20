import type { AuthoredLesson } from './types.ts';
import { BIOLOGY_PART_1 } from './biology-1.ts';
import { BIOLOGY_PART_2 } from './biology-2.ts';
import { BIOLOGY_PART_3 } from './biology-3.ts';

export const BIOLOGY_LESSONS: Record<string, AuthoredLesson> = {
  ...BIOLOGY_PART_1,
  ...BIOLOGY_PART_2,
  ...BIOLOGY_PART_3,
};
