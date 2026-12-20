import type { AuthoredLesson } from './types.ts';
import { COMMERCE_PART_1A } from './commerce-1a.ts';
import { COMMERCE_PART_1B } from './commerce-1b.ts';
import { COMMERCE_PART_2A } from './commerce-2a.ts';
import { COMMERCE_PART_2B } from './commerce-2b.ts';

export const COMMERCE_LESSONS: Record<string, AuthoredLesson> = {
  ...COMMERCE_PART_1A,
  ...COMMERCE_PART_1B,
  ...COMMERCE_PART_2A,
  ...COMMERCE_PART_2B,
};
