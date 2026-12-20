import type { AuthoredLesson } from './types.ts';
import { AGRIC_PART_1A } from './agric-1a.ts';
import { AGRIC_PART_1B } from './agric-1b.ts';
import { AGRIC_PART_1C } from './agric-1c.ts';
import { AGRIC_PART_2A } from './agric-2a.ts';
import { AGRIC_PART_2B } from './agric-2b.ts';
import { AGRIC_PART_2C } from './agric-2c.ts';
import { AGRIC_PART_3A } from './agric-3a.ts';
import { AGRIC_PART_3B } from './agric-3b.ts';

export const AGRIC_LESSONS: Record<string, AuthoredLesson> = {
  ...AGRIC_PART_1A,
  ...AGRIC_PART_1B,
  ...AGRIC_PART_1C,
  ...AGRIC_PART_2A,
  ...AGRIC_PART_2B,
  ...AGRIC_PART_2C,
  ...AGRIC_PART_3A,
  ...AGRIC_PART_3B,
};
