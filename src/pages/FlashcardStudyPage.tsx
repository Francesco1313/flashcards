import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Flashcard from '../components/Flashcard';
import { flashcards, CATEGORIES } from '../data/flashcards';

const FlashcardStudyPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [wrongCards, setWrongCards] = useState<string[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);

  const categoryCards = useMemo(() => {
    if (!categoryId) return [];
    return flashcards.filter(card => card.category === categoryId);
  }, [categoryId]);

  const categoryInfo = CATEGORIES.find(c => c.id === categoryId);

  const handleAnswer = (isCorrect: boolean) => {
    const currentCard = categoryCards[currentCardIndex];
    
    // Track wrong answers
    if (!isCorrect && currentCard) {
      setWrongCards(prev => [...prev, currentCard.id]);
    }

    // Check if this was the last card
    if (currentCardIndex >= categoryCards.length - 1) {
      // Mark session as complete after answering the last card
      setSessionComplete(true);
    } else {
      // Move to next card
      setCurrentCardIndex(prev => prev + 1);
    }
  };

  if (!categoryInfo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Category not found</h2>
        <Link to="/study" className="text-indigo-600 hover:underline">Return to Selection</Link>
      </div>
    );
  }

  if (categoryCards.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-gray-600 mb-4">No cards found for this category</h2>
        <Link to="/study" className="text-indigo-600 hover:underline">Return to Selection</Link>
      </div>
    );
  }

  const currentCard = categoryCards[currentCardIndex];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <div className="w-full max-w-4xl mb-8 flex items-center justify-between">
        <Link 
          to="/study" 
          className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Categories
        </Link>
        <h1 className="text-xl font-bold text-gray-800">
          Studying: <span className="text-indigo-600">{categoryInfo.name}</span>
        </h1>
        <div className="w-32"></div> {/* Spacer for centering */}
      </div>

      <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[400px]">
        <Flashcard 
          spanish={currentCard.spanish} 
          english={currentCard.english}
          onAnswer={handleAnswer}
        />
        
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm mb-2">
            Card {currentCardIndex + 1} of {categoryCards.length}
          </p>
          
          {sessionComplete && (
            <div className="mt-6 p-6 bg-white rounded-xl shadow-lg max-w-md">
              <div className="flex items-center justify-center mb-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Session Complete!</h2>
              <p className="text-gray-600 mb-4">
                You've reviewed all {categoryCards.length} cards in {categoryInfo.name}.
              </p>
              {wrongCards.length > 0 && (
                <p className="text-orange-600 font-medium mb-4">
                  You marked {wrongCards.length} card{wrongCards.length > 1 ? 's' : ''} as wrong.
                </p>
              )}
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => navigate('/study')}
                  className="px-6 py-2 border-2 border-indigo-500 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
                >
                  Choose Another Category
                </button>
                <button
                  onClick={() => {
                    setCurrentCardIndex(0);
                    setWrongCards([]);
                    setSessionComplete(false);
                  }}
                  className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Study Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlashcardStudyPage;
