import { useState, useRef, useEffect } from 'react';
import { getHighlightData } from '../utils/highlighting';
import { isExactMatch } from '../utils/normalize';

type Props = {
  targetText: string;
  onComplete: () => void;
  hint?: string;
  isPast?: boolean;
};

export default function TypingInput({ targetText, onComplete, hint, isPast }: Props) {
  const [input, setInput] = useState(isPast ? targetText : '');
  const [, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(isPast || false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isPast && !completed) textareaRef.current?.focus();
  }, [isPast, completed]);

  useEffect(() => {
    if (isPast) {
      setInput(targetText);
      setCompleted(true);
    } else {
      setInput('');
      setAttempts(0);
      setShowHint(false);
      setCompleted(false);
    }
  }, [targetText, isPast]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (completed) return;
    const value = e.target.value;
    setInput(value);

    if (isExactMatch(value, targetText)) {
      setCompleted(true);
    } else if (value.length >= targetText.length && !isExactMatch(value, targetText)) {
      setAttempts((a) => {
        const next = a + 1;
        if (next >= 3 && hint) setShowHint(true);
        return next;
      });
    }
  };

  const handleReset = () => {
    setInput('');
    setCompleted(false);
    textareaRef.current?.focus();
  };

  const highlight = getHighlightData(input, targetText);

  const lines = targetText.split('\n').length;
  const rows = Math.max(lines, 2);

  return (
    <div className="typing-input-container">
      <div className="typing-target">
        <div className="typing-target-label">Type this code:</div>
        <pre className="typing-target-code">{targetText}</pre>
      </div>

      <div className="typing-area">
        <div className="typing-highlight-overlay" aria-hidden="true">
          <span className="highlight-correct">{highlight.correct}</span>
          <span className="highlight-wrong">{highlight.wrong}</span>
          <span className="highlight-remaining">{highlight.remaining}</span>
        </div>
        <textarea
          ref={textareaRef}
          className="typing-textarea"
          value={input}
          onChange={handleChange}
          rows={rows}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          placeholder="Start typing here..."
          disabled={completed}
        />
      </div>

      {showHint && hint && (
        <div className="typing-hint">
          <span className="hint-icon">💡</span> {hint}
        </div>
      )}

      <div className="typing-actions">
        {!isPast && (
          <button className="btn btn-ghost" onClick={handleReset}>
            Reset
          </button>
        )}
        {completed && !isPast && (
          <button className="btn btn-primary" onClick={onComplete}>
            Next →
          </button>
        )}
      </div>

      {completed && (
        <div className="typing-success">
          ✅ Perfect match!
        </div>
      )}
    </div>
  );
}
