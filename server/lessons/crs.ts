import type { AuthoredLesson } from './types.ts';
import { CRS_PART_1 } from './crs-1.ts';
import { CRS_PART_2 } from './crs-2.ts';
import { CRS_PART_3 } from './crs-3.ts';
import { CRS_PART_4 } from './crs-4.ts';
import { CRS_PART_5 } from './crs-5.ts';
import { CRS_PART_6 } from './crs-6.ts';
import { CRS_PART_7 } from './crs-7.ts';
import { CRS_PART_8 } from './crs-8.ts';
import { CRS_PART_9 } from './crs-9.ts';
import { CRS_PART_10 } from './crs-10.ts';

export const CRS_LESSONS: Record<string, AuthoredLesson> = {
  ...CRS_PART_1,
  ...CRS_PART_2,
  ...CRS_PART_3,
  ...CRS_PART_4,
  ...CRS_PART_5,
  ...CRS_PART_6,
  ...CRS_PART_7,
  ...CRS_PART_8,
  ...CRS_PART_9,
  ...CRS_PART_10,
};
