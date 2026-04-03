import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { Progress, SectionState } from '../types/lesson';

const STORAGE_KEY = 'codescribe_progress';

const initialProgress: Progress = {
  completedLessons: [],
  currentLessonId: 'lesson_1',
  currentSectionIndex: 0,
  sectionStates: {},
  mcqAnswers: {},
  freeResponseAttempts: {},
};

type Action =
  | { type: 'SET_CURRENT_LESSON'; lessonId: string }
  | { type: 'SET_CURRENT_SECTION'; index: number }
  | { type: 'COMPLETE_SECTION'; key: string; state: SectionState }
  | { type: 'SUBMIT_MCQ'; key: string; answer: string }
  | { type: 'FREE_RESPONSE_RESULT'; lessonId: string; passed: boolean }
  | { type: 'COMPLETE_LESSON'; lessonId: string }
  | { type: 'RESET_LESSON'; lessonId: string }
  | { type: 'LOAD_PROGRESS'; progress: Progress };

function progressReducer(state: Progress, action: Action): Progress {
  switch (action.type) {
    case 'SET_CURRENT_LESSON':
      return { ...state, currentLessonId: action.lessonId, currentSectionIndex: 0 };

    case 'SET_CURRENT_SECTION':
      return { ...state, currentSectionIndex: action.index };

    case 'COMPLETE_SECTION':
      return {
        ...state,
        sectionStates: {
          ...state.sectionStates,
          [action.key]: action.state,
        },
      };

    case 'SUBMIT_MCQ':
      return {
        ...state,
        mcqAnswers: {
          ...state.mcqAnswers,
          [action.key]: action.answer,
        },
      };

    case 'FREE_RESPONSE_RESULT': {
      const prevAttempts = state.freeResponseAttempts[action.lessonId] || 0;
      return {
        ...state,
        freeResponseAttempts: {
          ...state.freeResponseAttempts,
          [action.lessonId]: prevAttempts + 1,
        },
      };
    }

    case 'COMPLETE_LESSON':
      if (state.completedLessons.includes(action.lessonId)) return state;
      return {
        ...state,
        completedLessons: [...state.completedLessons, action.lessonId],
      };

    case 'RESET_LESSON': {
      const newSectionStates = { ...state.sectionStates };
      const newMcqAnswers = { ...state.mcqAnswers };
      // Remove all keys for this lesson
      Object.keys(newSectionStates).forEach((k) => {
        if (k.startsWith(action.lessonId)) delete newSectionStates[k];
      });
      Object.keys(newMcqAnswers).forEach((k) => {
        if (k.startsWith(action.lessonId)) delete newMcqAnswers[k];
      });
      return {
        ...state,
        currentSectionIndex: 0,
        sectionStates: newSectionStates,
        mcqAnswers: newMcqAnswers,
        freeResponseAttempts: {
          ...state.freeResponseAttempts,
          [action.lessonId]: 0,
        },
        completedLessons: state.completedLessons.filter((id) => id !== action.lessonId),
      };
    }

    case 'LOAD_PROGRESS':
      return action.progress;

    default:
      return state;
  }
}

type ProgressContextType = {
  progress: Progress;
  dispatch: React.Dispatch<Action>;
};

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, dispatch] = useReducer(progressReducer, initialProgress, () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored) as Progress;
    } catch {
      // Ignore parse errors
    }
    return initialProgress;
  });

  // Sync to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  return (
    <ProgressContext.Provider value={{ progress, dispatch }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
