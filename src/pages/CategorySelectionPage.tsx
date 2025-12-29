import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/flashcards';
import { BackButton } from '../components/BackButton';
import { getCategoryIcon } from '../utils/categoryIcons';
import { ROUTES } from '../constants/routes';

/**
 * Category selection page
 * Displays all available categories for study mode
 */
const CategorySelectionPage: React.FC = () => {
  const navigate = useNavigate();

  const handleCategorySelect = (categoryId: string) => {
    navigate(ROUTES.STUDY_CATEGORY(categoryId));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <BackButton 
          to={ROUTES.HOME}
          label="Back to Home"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8 font-medium transition-colors"
        />
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Select a Category</h1>
        <p className="text-gray-600 mb-8">Choose a topic to start studying</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => {
            const Icon = getCategoryIcon(category.id);
            return (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                className={`flex flex-col items-center p-8 rounded-2xl border-2 transition-all hover:shadow-lg transform hover:-translate-y-1 ${category.color} bg-white border-transparent hover:border-current`}
              >
                <div className="p-4 rounded-full mb-4 bg-opacity-20 bg-current">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                <span className="text-sm opacity-75 font-medium">Start Session</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategorySelectionPage;
