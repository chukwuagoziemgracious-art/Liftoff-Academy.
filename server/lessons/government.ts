import type { AuthoredLesson } from './types.ts';
import { GOV_PART_1A } from './government-1a.ts';
import { GOV_PART_1B } from './government-1b.ts';
import { GOV_PART_1C } from './government-1c.ts';
import { GOV_PART_2A } from './government-2a.ts';
import { GOV_PART_2B } from './government-2b.ts';

export const GOVERNMENT_LESSONS: Record<string, AuthoredLesson> = {
  ...GOV_PART_1A,
  ...GOV_PART_1B,
  ...GOV_PART_1C,
  ...GOV_PART_2A,
  ...GOV_PART_2B,
};
