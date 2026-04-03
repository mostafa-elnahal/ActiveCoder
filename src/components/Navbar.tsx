import { Link, useLocation } from 'react-router-dom';

type Props = {
  lessonTitle?: string;
};

export default function Navbar({ lessonTitle }: Props) {
  const location = useLocation();
  const isLesson = location.pathname.startsWith('/lesson/');

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo">{'</>'}</span>
          <span className="navbar-title">ActiveCoder</span>
        </Link>

        {isLesson && lessonTitle && (
          <div className="navbar-lesson-title">
            <span className="navbar-separator">›</span>
            {lessonTitle}
          </div>
        )}

        {isLesson && (
          <Link to="/" className="btn btn-ghost navbar-back">
            ← Dashboard
          </Link>
        )}
      </div>
    </nav>
  );
}
