import React from 'react';
import Flashcard from '../components/Flashcard';
import { BackButton } from '../components/BackButton';
import { ErrorMessage } from '../components/ErrorMessage';
import { CompletionScreen } from '../components/CompletionScreen';
import { useCategoryData } from '../hooks/useCategoryData';
import { useFlashcardStudy } from '../hooks/useFlashcardStudy';
import { ROUTES } from '../constants/routes';

/**
 * Flashcard study page
 * Displays flashcards one at a time for the selected category
 * Handles card progression, answer tracking, and session completion
 */
const FlashcardStudyPage: React.FC = () => {
  const { categoryInfo, categoryCards, isValidCategory, hasCards } = useCategoryData();
  const {
    currentCard,
    currentCardIndex,
    wrongCards,
    sessionComplete,
    handleAnswer,
    resetSession,
    totalCards,
  } = useFlashcardStudy(categoryCards);

  // Handle invalid category
  if (!isValidCategory) {
    return (
      <ErrorMessage
        title="Category not found"
        backTo={ROUTES.STUDY}
        backLabel="Return to Selection"
      />
    );
  }

  // Handle empty category
  if (!hasCards) {
    return (
      <ErrorMessage
        title="No cards found for this category"
        backTo={ROUTES.STUDY}
        backLabel="Return to Selection"
      />
    );
  }

  // At this point, we know categoryInfo exists (checked by isValidCategory)
  if (!categoryInfo) {
    return null; // This should never happen, but TypeScript needs this check
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <div className="w-full max-w-4xl mb-8 flex items-center justify-between">
        <BackButton 
          to={ROUTES.STUDY}
          label="Back to Categories"
        />
        <h1 className="text-xl font-bold text-gray-800">
          Studying: <span className="text-indigo-600">{categoryInfo.name}</span>
        </h1>
        <div className="w-32"></div> {/* Spacer for centering */}
      </div>

      <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[400px]">
        {currentCard && (
          <Flashcard 
            spanish={currentCard.spanish} 
            english={currentCard.english}
            onAnswer={handleAnswer}
          />
        )}
        
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm mb-2">
            Card {currentCardIndex + 1} of {totalCards}
          </p>
          
          {sessionComplete && categoryInfo && (
            <CompletionScreen
              totalCards={totalCards}
              categoryName={categoryInfo.name}
              wrongCount={wrongCards.length}
              onStudyAgain={resetSession}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default FlashcardStudyPage;
