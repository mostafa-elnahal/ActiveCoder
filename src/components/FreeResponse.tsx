import { useState, useRef, useEffect } from 'react';
import { checkSyntax } from '../api/checkSyntax';
import type { FreeResponse as FreeResponseType } from '../types/lesson';

type Props = {
  freeResponse: FreeResponseType;
  onComplete: () => void;
  isPast?: boolean;
};

export default function FreeResponse({ freeResponse, onComplete, isPast }: Props) {
  const [code, setCode] = useState(isPast ? freeResponse.expectedPatterns[0] : '');
  const [feedback, setFeedback] = useState<string | null>(isPast ? 'Correct!' : null);
  const [passed, setPassed] = useState(isPast || false);
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleCheck = async () => {
    if (!code.trim() || loading) return;

    setLoading(true);
    setFeedback(null);

    try {
      const result = await checkSyntax(code, freeResponse.expectedPatterns);
      setFeedback(result.feedback);
      setPassed(result.pass);

      if (!result.pass) {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        if (newAttempts >= 3) setShowHint(true);
      }
    } catch {
      setFeedback('Error checking your code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleCheck();
    }
  };

  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 3) }, (_, i) => i + 1);

  return (
    <div className="free-response-container">
      <div className="free-response-prompt">
        <span className="prompt-icon">✍️</span>
        <p>{freeResponse.prompt}</p>
      </div>

      <div className="code-editor">
        <div className="line-numbers">
          {lineNumbers.map((n) => (
            <div key={n} className="line-number">{n}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          className="code-textarea"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          placeholder="Write your code here..."
          disabled={passed}
          rows={Math.max(lineCount, 3)}
        />
      </div>

      {feedback && (
        <div className={`free-response-feedback ${passed ? 'feedback-pass' : 'feedback-fail'}`}>
          {passed ? '✅' : '❌'} {feedback}
        </div>
      )}

      {showHint && !passed && (
        <div className="free-response-hint">
          <span className="hint-icon">💡</span> {freeResponse.hint}
        </div>
      )}

      <div className="free-response-actions">
        <span className="key-hint">Ctrl + Enter to submit</span>

        {!passed ? (
          <button
            className="btn btn-primary"
            onClick={handleCheck}
            disabled={!code.trim() || loading}
          >
            {loading ? (
              <span className="loading-spinner" />
            ) : (
              'Check Code'
            )}
          </button>
        ) : (
          !isPast && (
            <button className="btn btn-primary" onClick={onComplete}>
              Next →
            </button>
          )
        )}

        {attempts >= 3 && !passed && (
          <button className="btn btn-ghost" onClick={onComplete}>
            Skip →
          </button>
        )}
      </div>
    </div>
  );
}
