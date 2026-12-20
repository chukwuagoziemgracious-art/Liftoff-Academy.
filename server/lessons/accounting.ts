import type { AuthoredLesson } from './types.ts';
import { ACCOUNTING_PART_1A } from './accounting-1a.ts';
import { ACCOUNTING_PART_1B } from './accounting-1b.ts';
import { ACCOUNTING_PART_2A } from './accounting-2a.ts';
import { ACCOUNTING_PART_2B } from './accounting-2b.ts';

export const ACCOUNTING_LESSONS: Record<string, AuthoredLesson> = {
  ...ACCOUNTING_PART_1A,
  ...ACCOUNTING_PART_1B,
  ...ACCOUNTING_PART_2A,
  ...ACCOUNTING_PART_2B,
};
