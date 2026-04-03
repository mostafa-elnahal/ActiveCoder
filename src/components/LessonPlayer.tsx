import { useState, useMemo, useRef, useEffect } from 'react';
import type { Lesson } from '../types/lesson';
import { useProgress } from '../contexts/ProgressContext';
import TypingInput from './TypingInput';
import MCQ from './MCQ';
import FreeResponse from './FreeResponse';
import ProgressBar from './ProgressBar';

type Props = {
  lesson: Lesson;
};

type Phase = 'sections' | 'mcqs' | 'freeResponse' | 'complete';

export default function LessonPlayer({ lesson }: Props) {
  const { progress, dispatch } = useProgress();

  const totalSteps = lesson.sections.length + lesson.mcqs.length + 1; // +1 for free response

  // Compute initial step from saved progress
  const savedIndex = useMemo(() => {
    let count = 0;
    for (let i = 0; i < lesson.sections.length; i++) {
      const key = `${lesson.id}_section_${i}`;
      if (progress.sectionStates[key]?.passed) count++;
      else return count;
    }
    for (let i = 0; i < lesson.mcqs.length; i++) {
      const key = `${lesson.id}_mcq_${i}`;
      if (progress.mcqAnswers[key]) count++;
      else return count;
    }
    return count;
  }, []);

  const [currentStep, setCurrentStep] = useState(savedIndex);

  const allSteps = useMemo(() => {
    const steps: Array<{ type: Phase; index: number; data: any; key: string }> = [];
    lesson.sections.forEach((sec, idx) =>
      steps.push({ type: 'sections', index: idx, data: sec, key: `sec_${idx}` })
    );
    lesson.mcqs.forEach((mcq, idx) =>
      steps.push({ type: 'mcqs', index: idx, data: mcq, key: `mcq_${idx}` })
    );
    steps.push({
      type: 'freeResponse',
      index: 0,
      data: lesson.freeResponse,
      key: `fr_0`,
    });
    steps.push({ type: 'complete', index: 0, data: null, key: 'complete' });
    return steps;
  }, [lesson]);

  const advance = () => {
    const next = currentStep + 1;
    if (next >= totalSteps) {
      dispatch({ type: 'COMPLETE_LESSON', lessonId: lesson.id });
      setCurrentStep(next);
    } else {
      setCurrentStep(next);
      dispatch({ type: 'SET_CURRENT_SECTION', index: next });
    }
  };

  const handleSectionComplete = (sectionIndex: number) => {
    const key = `${lesson.id}_section_${sectionIndex}`;
    dispatch({
      type: 'COMPLETE_SECTION',
      key,
      state: { attempts: 1, passed: true },
    });
    advance();
  };

  const handleMCQAnswer = (mcqIndex: number, correct: boolean) => {
    const key = `${lesson.id}_mcq_${mcqIndex}`;
    dispatch({ type: 'SUBMIT_MCQ', key, answer: correct ? 'correct' : 'wrong' });
    advance();
  };

  const handleFreeResponseComplete = () => {
    dispatch({ type: 'FREE_RESPONSE_RESULT', lessonId: lesson.id, passed: true });
    advance();
  };

  // Scroll to bottom when a new step is revealed
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentStep]);

  const visibleSteps = allSteps.slice(0, currentStep + 1);

  return (
    <div className="lesson-player">
      <div className="lesson-player-header">
        <ProgressBar
          current={currentStep}
          total={totalSteps}
          label={`Lesson Progress — Step ${Math.min(currentStep + 1, totalSteps)} of ${totalSteps}`}
        />
      </div>
      
      <div className="lesson-player-content-vertical">
        {visibleSteps.map((step, idx) => {
          const isPast = idx < currentStep;

          if (step.type === 'sections') {
            const section = step.data;
            if (section.type === 'explanation') {
              return (
                <div className={`explanation-section fade-in ${isPast ? 'step-past' : ''}`} key={step.key}>
                  <div className="explanation-icon">📖</div>
                  <div className="explanation-content">
                    {section.content.split('`').map((part: string, i: number) =>
                      i % 2 === 1 ? (
                        <code key={i} className="inline-code">{part}</code>
                      ) : (
                        <span key={i}>{part}</span>
                      )
                    )}
                  </div>
                  {!isPast && (
                    <button className="btn btn-primary" onClick={() => handleSectionComplete(step.index)}>
                      I understand →
                    </button>
                  )}
                </div>
              );
            }
            if (section.type === 'code_to_type') {
              return (
                <div className={`fade-in ${isPast ? 'step-past' : ''}`} key={step.key}>
                  <TypingInput
                    targetText={section.code}
                    onComplete={() => handleSectionComplete(step.index)}
                    hint={section.hint}
                    isPast={isPast}
                  />
                </div>
              );
            }
            if (section.type === 'definition_to_type') {
              return (
                <div className={`fade-in ${isPast ? 'step-past' : ''}`} key={step.key}>
                  <div className="definition-header">
                    <span className="definition-label">Define:</span>
                    <span className="definition-term">{section.term}</span>
                  </div>
                  <TypingInput
                    targetText={section.definition}
                    onComplete={() => handleSectionComplete(step.index)}
                    hint={section.hint}
                    isPast={isPast}
                  />
                </div>
              );
            }
          }

          if (step.type === 'mcqs') {
            return (
              <div className={`fade-in ${isPast ? 'step-past' : ''}`} key={step.key}>
                <MCQ
                  mcq={step.data}
                  questionIndex={step.index}
                  onAnswer={(correct) => handleMCQAnswer(step.index, correct)}
                  isPast={isPast}
                />
              </div>
            );
          }

          if (step.type === 'freeResponse') {
            return (
              <div className={`fade-in ${isPast ? 'step-past' : ''}`} key={step.key}>
                <FreeResponse
                  freeResponse={step.data}
                  onComplete={handleFreeResponseComplete}
                  isPast={isPast}
                />
              </div>
            );
          }

          if (step.type === 'complete') {
            return (
              <div className="lesson-complete fade-in" key={step.key}>
                <div className="complete-icon">🎉</div>
                <h2 className="complete-title">Lesson Complete!</h2>
                <p className="complete-message">
                  You've finished <strong>{lesson.title}</strong>. Great work!
                </p>
                <a href="/" className="btn btn-primary">
                  ← Back to Dashboard
                </a>
              </div>
            );
          }

          return null;
        })}
        <div ref={bottomRef} style={{ height: '20px' }} />
      </div>
    </div>
  );
}
