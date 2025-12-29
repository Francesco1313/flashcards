import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import FlashcardStudyPage from './pages/FlashcardStudyPage';
import QuizSelectionPage from './pages/QuizSelectionPage';
import StatsPage from './pages/StatsPage';
import { ROUTES } from './constants/routes';

/**
 * Main application component
 * Sets up routing for all pages in the flashcard app
 */
function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.STUDY} element={<CategorySelectionPage />} />
        <Route path={`${ROUTES.STUDY}/:categoryId`} element={<FlashcardStudyPage />} />
        <Route path={ROUTES.QUIZ} element={<QuizSelectionPage />} />
        <Route path={ROUTES.STATS} element={<StatsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
