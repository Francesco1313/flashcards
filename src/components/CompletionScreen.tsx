import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { ROUTES } from '../constants/routes';

interface CompletionScreenProps {
  totalCards: number;
  categoryName: string;
  wrongCount: number;
  onStudyAgain: () => void;
}

/**
 * Completion screen component displayed after finishing a study session
 * Shows statistics and provides options to continue or restart
 */
export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  totalCards,
  categoryName,
  wrongCount,
  onStudyAgain,
}) => {
  const navigate = useNavigate();

  return (
    <div className="mt-6 p-6 bg-white rounded-xl shadow-lg max-w-md">
      <div className="flex items-center justify-center mb-4">
        <CheckCircle2 className="w-12 h-12 text-emerald-500" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Session Complete!</h2>
      <p className="text-gray-600 mb-4">
        You've reviewed all {totalCards} cards in {categoryName}.
      </p>
      {wrongCount > 0 && (
        <p className="text-orange-600 font-medium mb-4">
          You marked {wrongCount} card{wrongCount > 1 ? 's' : ''} as wrong.
        </p>
      )}
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => navigate(ROUTES.STUDY)}
          className="px-6 py-2 border-2 border-indigo-500 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
        >
          Choose Another Category
        </button>
        <button
          onClick={onStudyAgain}
          className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Study Again
        </button>
      </div>
    </div>
  );
};

