import type { AuthoredLesson } from './types.ts';
import { CHEMISTRY_PART_1 } from './chemistry-1.ts';
import { CHEMISTRY_PART_2 } from './chemistry-2.ts';
import { CHEMISTRY_PART_3 } from './chemistry-3.ts';

export const CHEMISTRY_LESSONS: Record<string, AuthoredLesson> = {
  ...CHEMISTRY_PART_1,
  ...CHEMISTRY_PART_2,
  ...CHEMISTRY_PART_3,
};
