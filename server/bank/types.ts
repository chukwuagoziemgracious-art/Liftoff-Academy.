export interface SeedMockSpec {
  subjectId: string;
  syllabusTopicId: string;
  syllabusTopicTitle: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionText: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}
