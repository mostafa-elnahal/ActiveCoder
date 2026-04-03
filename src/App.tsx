import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './contexts/ProgressContext';
import Dashboard from './pages/Dashboard';
import LessonPage from './pages/LessonPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Dashboard />
              </>
            }
          />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  );
}

export default App;
