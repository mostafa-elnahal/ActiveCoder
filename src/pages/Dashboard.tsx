import { lessons } from '../data/lessons';
import { useProgress } from '../contexts/ProgressContext';
import LessonCard from '../components/LessonCard';

export default function Dashboard() {
  const { progress } = useProgress();

  const getLessonStatus = (lessonId: string, index: number) => {
    if (progress.completedLessons.includes(lessonId)) return 'completed' as const;

    // Check if any section has progress
    const hasProgress = Object.keys(progress.sectionStates).some((k) =>
      k.startsWith(lessonId)
    );
    if (hasProgress) return 'in-progress' as const;

    // First lesson is always available
    if (index === 0) return 'available' as const;

    // Unlock if previous lesson is completed
    const prevLesson = lessons[index - 1];
    if (progress.completedLessons.includes(prevLesson.id)) return 'available' as const;

    return 'locked' as const;
  };

  const getSectionsDone = (lessonId: string, totalSections: number) => {
    let done = 0;
    const lesson = lessons.find((l) => l.id === lessonId);
    if (!lesson) return 0;

    for (let i = 0; i < lesson.sections.length; i++) {
      if (progress.sectionStates[`${lessonId}_section_${i}`]?.passed) done++;
    }
    for (let i = 0; i < lesson.mcqs.length; i++) {
      if (progress.mcqAnswers[`${lessonId}_mcq_${i}`]) done++;
    }
    // Free response
    if (progress.completedLessons.includes(lessonId)) done = totalSections;

    return done;
  };

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            ActiveCoder
          </h1>
          <p className="hero-subtitle">
            Active practice for programmers
          </p>
          <p className="hero-tagline" style={{ marginTop: '12px', fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            Type every concept. Answer questions. Get AI feedback. No passive reading.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">{lessons.length}</span>
              <span className="stat-label">Lessons</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">{progress.completedLessons.length}</span>
              <span className="stat-label">Completed</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">
                {Math.round((progress.completedLessons.length / lessons.length) * 100)}%
              </span>
              <span className="stat-label">Progress</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-lessons">
        <h2 className="section-title">Lessons</h2>
        <div className="lesson-grid">
          {lessons.map((lesson, index) => {
            const totalSteps = lesson.sections.length + lesson.mcqs.length + 1;
            return (
              <LessonCard
                key={lesson.id}
                id={lesson.id}
                title={lesson.title}
                description={lesson.description}
                icon={lesson.icon}
                status={getLessonStatus(lesson.id, index)}
                sectionsDone={getSectionsDone(lesson.id, totalSteps)}
                sectionsTotal={totalSteps}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
