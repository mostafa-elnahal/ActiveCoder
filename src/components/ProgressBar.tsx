type Props = {
  current: number;
  total: number;
  label?: string;
};

export default function ProgressBar({ current, total, label }: Props) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="progress-bar-container">
      {label && <div className="progress-label">{label}</div>}
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%` }}
        />
        <div className="progress-segments">
          {Array.from({ length: total }, (_, i) => (
            <div
              key={i}
              className={`progress-segment ${i < current ? 'segment-done' : ''}`}
            />
          ))}
        </div>
      </div>
      <div className="progress-text">{current} / {total}</div>
    </div>
  );
}
