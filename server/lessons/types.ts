export interface AuthoredLesson {
  /** Clean, readable chapter title replacing truncated/awkward syllabus strings */
  title: string;
  /** Very short 1-line outline (a quick glance list, never verbose) */
  outline: string;
  /** Genuine textbook teaching prose with clear explanations, formulas, comparisons, and examples */
  body: string;
  /** Real, topic-specific examination traps (2–3 crisp points) */
  traps?: string[];
}
