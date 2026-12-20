import type { AuthoredLesson } from './types.ts';
import { PHYSICS_PART_1A } from './physics-1a.ts';
import { PHYSICS_PART_1B } from './physics-1b.ts';
import { PHYSICS_PART_1C } from './physics-1c.ts';
import { PHYSICS_PART_2A } from './physics-2a.ts';
import { PHYSICS_PART_2B } from './physics-2b.ts';
import { PHYSICS_PART_2C } from './physics-2c.ts';
import { PHYSICS_PART_3A } from './physics-3a.ts';
import { PHYSICS_PART_3B } from './physics-3b.ts';
import { PHYSICS_PART_3C } from './physics-3c.ts';
import { PHYSICS_PART_4A } from './physics-4a.ts';
import { PHYSICS_PART_4B } from './physics-4b.ts';
import { PHYSICS_PART_4C } from './physics-4c.ts';
import { PHYSICS_PART_5A } from './physics-5a.ts';
import { PHYSICS_PART_5B } from './physics-5b.ts';
import { PHYSICS_PART_5C } from './physics-5c.ts';
import { PHYSICS_PART_6A } from './physics-6a.ts';
import { PHYSICS_PART_6B } from './physics-6b.ts';

export const PHYSICS_LESSONS: Record<string, AuthoredLesson> = {
  ...PHYSICS_PART_1A,
  ...PHYSICS_PART_1B,
  ...PHYSICS_PART_1C,
  ...PHYSICS_PART_2A,
  ...PHYSICS_PART_2B,
  ...PHYSICS_PART_2C,
  ...PHYSICS_PART_3A,
  ...PHYSICS_PART_3B,
  ...PHYSICS_PART_3C,
  ...PHYSICS_PART_4A,
  ...PHYSICS_PART_4B,
  ...PHYSICS_PART_4C,
  ...PHYSICS_PART_5A,
  ...PHYSICS_PART_5B,
  ...PHYSICS_PART_5C,
  ...PHYSICS_PART_6A,
  ...PHYSICS_PART_6B,
};
