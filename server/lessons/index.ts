import type { AuthoredLesson } from './types.ts';
import { PHYSICS_LESSONS } from './physics.ts';
import { CHEMISTRY_LESSONS } from './chemistry.ts';
import { BIOLOGY_LESSONS } from './biology.ts';
import { GOVERNMENT_LESSONS } from './government.ts';
import { ECONOMICS_LESSONS } from './economics.ts';
import { LITERATURE_GEOGRAPHY_LESSONS } from './literature-geography.ts';
import { AGRIC_LESSONS } from './agric.ts';
import { CRS_LESSONS } from './crs.ts';
import { COMMERCE_LESSONS } from './commerce.ts';
import { ACCOUNTING_LESSONS } from './accounting.ts';

export type { AuthoredLesson } from './types.ts';
export { FLAGSHIP_LESSONS_BY_ID, getFlagshipLesson } from './flagship.ts';
export {
  buildSubjectFrontMatterLesson,
  buildSubjectBackMatterLesson,
} from './textbook-matter.ts';
export {
  cleanOptionsList,
  cleanPlainQuestionText,
  sanitizeConceptCheck,
  sanitizeLessonContentForReader,
  stripUnrenderedMarkdownStars,
} from './sanitizer.ts';

export const AUTHORED_LESSONS_BY_TOPIC_ID: Record<string, AuthoredLesson> = {
  ...PHYSICS_LESSONS,
  ...CHEMISTRY_LESSONS,
  ...BIOLOGY_LESSONS,
  ...GOVERNMENT_LESSONS,
  ...ECONOMICS_LESSONS,
  ...LITERATURE_GEOGRAPHY_LESSONS,
  ...AGRIC_LESSONS,
  ...CRS_LESSONS,
  ...COMMERCE_LESSONS,
  ...ACCOUNTING_LESSONS,
};

export function getAuthoredLesson(topicId?: string | null): AuthoredLesson | undefined {
  if (!topicId) return undefined;
  return AUTHORED_LESSONS_BY_TOPIC_ID[topicId];
}
