import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Brain, BarChart3 } from 'lucide-react';
import { NavigationButton } from '../components/NavigationButton';
import { ROUTES } from '../constants/routes';

/**
 * Home page component
 * Displays welcome message and navigation buttons for different app modes
 */
const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-8 text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Spanish Flashcards</h1>
          <p className="text-indigo-100">Master your vocabulary with ease</p>
        </div>
        
        <div className="p-8 space-y-4">
          <NavigationButton
            icon={BookOpen}
            title="Study Mode"
            description="Learn new words and review"
            onClick={() => navigate(ROUTES.STUDY)}
            colorScheme="indigo"
            ariaLabel="Start Study Mode"
          />

          <NavigationButton
            icon={Brain}
            title="Quiz Mode"
            description="Test your knowledge"
            onClick={() => navigate(ROUTES.QUIZ)}
            colorScheme="purple"
            ariaLabel="Start Quiz Mode"
          />

          <NavigationButton
            icon={BarChart3}
            title="Statistics"
            description="Track your progress"
            onClick={() => navigate(ROUTES.STATS)}
            colorScheme="emerald"
            ariaLabel="View Statistics"
          />
        </div>
        
        <div className="bg-gray-50 p-4 text-center text-sm text-gray-500">
          Ready to learn Spanish? ¡Vamos!
        </div>
      </div>
    </div>
  );
};

export default HomePage;


