import React from 'react';
import type { Flashcard } from '../data/flashcards';

/**
 * Custom hook for managing flashcard study session state
 * Handles card progression, wrong answer tracking, and session completion
 */
export const useFlashcardStudy = (cards: Flashcard[]) => {
  const [currentCardIndex, setCurrentCardIndex] = React.useState(0);
  const [wrongCards, setWrongCards] = React.useState<string[]>([]);
  const [sessionComplete, setSessionComplete] = React.useState(false);

  const currentCard = cards[currentCardIndex] || null;
  const isLastCard = currentCardIndex >= cards.length - 1;

  /**
   * Handles user's answer (correct or incorrect)
   * Tracks wrong answers and manages card progression
   */
  const handleAnswer = React.useCallback((isCorrect: boolean) => {
    const card = cards[currentCardIndex];
    
    // Track wrong answers for potential redo functionality
    if (!isCorrect && card) {
      setWrongCards(prev => [...prev, card.id]);
    }

    // Check if this was the last card
    if (isLastCard) {
      // Mark session as complete after answering the last card
      setSessionComplete(true);
    } else {
      // Move to next card
      setCurrentCardIndex(prev => prev + 1);
    }
  }, [currentCardIndex, cards, isLastCard]);

  /**
   * Resets the study session to start over
   */
  const resetSession = React.useCallback(() => {
    setCurrentCardIndex(0);
    setWrongCards([]);
    setSessionComplete(false);
  }, []);

  return {
    currentCardIndex,
    currentCard,
    wrongCards,
    sessionComplete,
    isLastCard,
    handleAnswer,
    resetSession,
    totalCards: cards.length,
  };
};
