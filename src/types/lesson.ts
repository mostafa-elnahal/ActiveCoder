export type Section =
  | { type: 'explanation'; content: string }
  | { type: 'code_to_type'; code: string; hint?: string }
  | { type: 'definition_to_type'; term: string; definition: string; hint?: string };

export type MCQ = {
  question: string;
  options: string[];
  correct: string;
};

export type FreeResponse = {
  prompt: string;
  expectedPatterns: string[];
  hint: string;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  icon: string;
  sections: Section[];
  mcqs: MCQ[];
  freeResponse: FreeResponse;
};

export type SectionState = {
  attempts: number;
  passed: boolean;
};

export type Progress = {
  completedLessons: string[];
  currentLessonId: string;
  currentSectionIndex: number;
  sectionStates: Record<string, SectionState>;
  mcqAnswers: Record<string, string>;
  freeResponseAttempts: Record<string, number>;
};
