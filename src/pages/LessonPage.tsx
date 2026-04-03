import { useParams, Navigate } from 'react-router-dom';
import { lessons } from '../data/lessons';
import LessonPlayer from '../components/LessonPlayer';
import Navbar from '../components/Navbar';

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!lesson) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="lesson-page">
      <Navbar lessonTitle={lesson.title} />
      <div className="lesson-page-content">
        <LessonPlayer lesson={lesson} />
      </div>
    </div>
  );
}
