import type { AuthoredLesson } from './types.ts';
import { LITERATURE_FULL } from './literature.ts';
import { GEOGRAPHY_PART_1 } from './geography-1.ts';
import { GEOGRAPHY_PART_2 } from './geography-2.ts';

export const LITERATURE_GEOGRAPHY_LESSONS: Record<string, AuthoredLesson> = {
  ...LITERATURE_FULL,
  ...GEOGRAPHY_PART_1,
  ...GEOGRAPHY_PART_2,
};
