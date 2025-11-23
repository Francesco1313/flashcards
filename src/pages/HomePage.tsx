import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Brain, BarChart3 } from 'lucide-react';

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
          <button
            onClick={() => navigate('/study')}
            className="w-full flex items-center p-4 bg-white border-2 border-indigo-100 rounded-xl hover:border-indigo-500 hover:shadow-md transition-all group text-left"
            aria-label="Start Study Mode"
          >
            <div className="bg-indigo-100 p-3 rounded-lg group-hover:bg-indigo-600 transition-colors">
              <BookOpen className="w-6 h-6 text-indigo-600 group-hover:text-white" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-gray-800">Study Mode</h2>
              <p className="text-sm text-gray-500">Learn new words and review</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/quiz')}
            className="w-full flex items-center p-4 bg-white border-2 border-purple-100 rounded-xl hover:border-purple-500 hover:shadow-md transition-all group text-left"
            aria-label="Start Quiz Mode"
          >
            <div className="bg-purple-100 p-3 rounded-lg group-hover:bg-purple-600 transition-colors">
              <Brain className="w-6 h-6 text-purple-600 group-hover:text-white" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-gray-800">Quiz Mode</h2>
              <p className="text-sm text-gray-500">Test your knowledge</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/stats')}
            className="w-full flex items-center p-4 bg-white border-2 border-emerald-100 rounded-xl hover:border-emerald-500 hover:shadow-md transition-all group text-left"
            aria-label="View Statistics"
          >
            <div className="bg-emerald-100 p-3 rounded-lg group-hover:bg-emerald-600 transition-colors">
              <BarChart3 className="w-6 h-6 text-emerald-600 group-hover:text-white" />
            </div>
            <div className="ml-4">
              <h2 className="text-lg font-semibold text-gray-800">Statistics</h2>
              <p className="text-sm text-gray-500">Track your progress</p>
            </div>
          </button>
        </div>
        
        <div className="bg-gray-50 p-4 text-center text-sm text-gray-500">
          Ready to learn Spanish? ¡Vamos!
        </div>
      </div>
    </div>
  );
};

export default HomePage;


