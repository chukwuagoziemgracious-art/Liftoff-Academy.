import type { AuthoredLesson } from './types.ts';
import { ECONOMICS_PART_1A } from './economics-1a.ts';
import { ECONOMICS_PART_1B } from './economics-1b.ts';
import { ECONOMICS_PART_2A } from './economics-2a.ts';
import { ECONOMICS_PART_2B } from './economics-2b.ts';

export const ECONOMICS_LESSONS: Record<string, AuthoredLesson> = {
  ...ECONOMICS_PART_1A,
  ...ECONOMICS_PART_1B,
  ...ECONOMICS_PART_2A,
  ...ECONOMICS_PART_2B,
};
