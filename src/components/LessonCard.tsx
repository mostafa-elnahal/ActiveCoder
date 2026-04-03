import { Link } from 'react-router-dom';

type Props = {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  sectionsDone: number;
  sectionsTotal: number;
};

export default function LessonCard({
  id,
  title,
  description,
  icon,
  status,
  sectionsDone,
  sectionsTotal,
}: Props) {
  const pct = sectionsTotal > 0 ? Math.round((sectionsDone / sectionsTotal) * 100) : 0;

  return (
    <Link
      to={status === 'locked' ? '#' : `/lesson/${id}`}
      className={`lesson-card lesson-card-${status}`}
      onClick={(e) => status === 'locked' && e.preventDefault()}
    >
      <div className="lesson-card-header">
        <span className="lesson-card-icon">{icon}</span>
        <span className={`lesson-card-badge badge-${status}`}>
          {status === 'completed'
            ? '✓ Done'
            : status === 'in-progress'
            ? '● In Progress'
            : status === 'locked'
            ? '🔒 Locked'
            : 'Start'}
        </span>
      </div>

      <h3 className="lesson-card-title">{title}</h3>
      <p className="lesson-card-desc">{description}</p>

      {status !== 'locked' && (
        <div className="lesson-card-progress">
          <div className="lesson-card-progress-bar">
            <div
              className="lesson-card-progress-fill"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="lesson-card-progress-text">
            {sectionsDone}/{sectionsTotal}
          </span>
        </div>
      )}
    </Link>
  );
}
