import { useState } from 'react';
import type { MCQ as MCQType } from '../types/lesson';

type Props = {
  mcq: MCQType;
  onAnswer: (correct: boolean) => void;
  questionIndex: number;
  isPast?: boolean;
};

export default function MCQ({ mcq, onAnswer, questionIndex, isPast }: Props) {
  const [selected, setSelected] = useState<string | null>(isPast ? mcq.correct : null);
  const [submitted, setSubmitted] = useState(isPast || false);
  const [attempts, setAttempts] = useState(0);
  const [showAnswer, setShowAnswer] = useState(isPast || false);

  const isCorrect = selected === mcq.correct;

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (selected === mcq.correct) {
      // correct — will show success state
    } else if (newAttempts >= 2) {
      setShowAnswer(true);
    }
  };

  const handleRetry = () => {
    setSelected(null);
    setSubmitted(false);
  };

  const handleProceed = () => {
    onAnswer(isCorrect || showAnswer);
  };

  return (
    <div className="mcq-container">
      <div className="mcq-question-number">Question {questionIndex + 1}</div>
      <h3 className="mcq-question">{mcq.question}</h3>

      <div className="mcq-options">
        {mcq.options.map((option) => {
          let optionClass = 'mcq-option';
          if (submitted) {
            if (option === mcq.correct) optionClass += ' mcq-correct';
            else if (option === selected && !isCorrect) optionClass += ' mcq-wrong';
          } else if (option === selected) {
            optionClass += ' mcq-selected';
          }

          return (
            <button
              key={option}
              className={optionClass}
              onClick={() => {
                if (!submitted) setSelected(option);
              }}
              disabled={submitted}
            >
              <span className="mcq-option-indicator">
                {submitted && option === mcq.correct
                  ? '✓'
                  : submitted && option === selected && !isCorrect
                  ? '✗'
                  : '○'}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {showAnswer && (
        <div className="mcq-reveal">
          The correct answer is: <strong>{mcq.correct}</strong>
        </div>
      )}

      <div className="mcq-actions">
        {!submitted && (
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!selected}
          >
            Submit
          </button>
        )}

        {submitted && isCorrect && !isPast && (
          <div className="mcq-result-row">
            <span className="mcq-result-text mcq-result-correct">✅ Correct!</span>
            <button className="btn btn-primary" onClick={handleProceed}>
              Next →
            </button>
          </div>
        )}
        
        {submitted && isCorrect && isPast && (
          <div className="mcq-result-row">
            <span className="mcq-result-text mcq-result-correct">✅ Correct!</span>
          </div>
        )}

        {submitted && !isCorrect && !showAnswer && (
          <div className="mcq-result-row">
            <span className="mcq-result-text mcq-result-wrong">❌ Not quite. Try again!</span>
            <button className="btn btn-ghost" onClick={handleRetry}>
              Retry
            </button>
          </div>
        )}

        {submitted && showAnswer && (
          <div className="mcq-result-row">
            {!isPast && (
              <button className="btn btn-primary" onClick={handleProceed}>
                Continue →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
