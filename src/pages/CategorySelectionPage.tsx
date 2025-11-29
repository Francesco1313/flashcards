import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Utensils, Zap } from 'lucide-react';
import { CATEGORIES, type Category } from '../data/flashcards';

const CategorySelectionPage: React.FC = () => {
  const navigate = useNavigate();

  const getIcon = (id: Category) => {
    switch (id) {
      case 'animals': return <BookOpen className="w-8 h-8" />;
      case 'food': return <Utensils className="w-8 h-8" />;
      case 'verbs': return <Zap className="w-8 h-8" />;
      default: return <BookOpen className="w-8 h-8" />;
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    navigate(`/study/${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <Link 
          to="/" 
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Link>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Select a Category</h1>
        <p className="text-gray-600 mb-8">Choose a topic to start studying</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategorySelect(category.id)}
              className={`flex flex-col items-center p-8 rounded-2xl border-2 transition-all hover:shadow-lg transform hover:-translate-y-1 ${category.color} bg-white border-transparent hover:border-current`}
            >
              <div className={`p-4 rounded-full mb-4 bg-opacity-20 bg-current`}>
                {getIcon(category.id)}
              </div>
              <h3 className="text-xl font-bold mb-2">{category.name}</h3>
              <span className="text-sm opacity-75 font-medium">Start Session</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySelectionPage;
