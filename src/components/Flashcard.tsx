import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';

interface FlashcardProps {
  spanish: string;
  english: string;
  onAnswer?: (isCorrect: boolean) => void;
  showButtons?: boolean;
}

/**
 * Flashcard component with 3D flip animation
 * Displays Spanish word on front, English translation on back
 * Supports keyboard navigation and answer tracking
 */
const Flashcard: React.FC<FlashcardProps> = ({ 
  spanish, 
  english, 
  onAnswer, 
  showButtons = true 
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  /**
   * Toggles the card flip state
   */
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  /**
   * Handles keyboard events for accessibility
   * Enter or Space key flips the card
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  /**
   * Handles user's answer selection (right or wrong)
   * Resets the card flip state after answering
   */
  const handleAnswer = (isCorrect: boolean) => {
    if (onAnswer) {
      onAnswer(isCorrect);
      // Reset card for next one
      setIsFlipped(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div 
        className="perspective-1000 w-full h-64 cursor-pointer group"
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`Flashcard: ${isFlipped ? english : spanish}. Click to flip.`}
      >
        <div 
          className={`relative w-full h-full duration-500 transform-style-3d transition-all ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* Front Face (Spanish) */}
          <div className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center p-8 border-2 border-indigo-100">
            <span className="text-sm uppercase tracking-wider text-indigo-400 font-semibold mb-4">Spanish</span>
            <h2 className="text-4xl font-bold text-gray-800 text-center break-words">{spanish}</h2>
            <div className="absolute bottom-4 right-4 text-indigo-200">
              <RotateCw className="w-6 h-6" />
            </div>
          </div>

          {/* Back Face (English) */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-indigo-600 rounded-2xl shadow-xl flex flex-col items-center justify-center p-8 text-white">
            <span className="text-sm uppercase tracking-wider text-indigo-200 font-semibold mb-4">English</span>
            <h2 className="text-4xl font-bold text-center break-words">{english}</h2>
            <div className="absolute bottom-4 right-4 text-indigo-200">
              <RotateCw className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Right/Wrong Buttons - Only show when flipped and buttons are enabled */}
      {isFlipped && showButtons && onAnswer && (
        <div className="flex gap-4 mt-6 justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnswer(false);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-lg transition-all transform hover:scale-105"
            aria-label="Mark as wrong"
          >
            <span className="text-xl">❌</span>
            Wrong
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnswer(true);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-lg transition-all transform hover:scale-105"
            aria-label="Mark as correct"
          >
            <span className="text-xl">✅</span>
            Right
          </button>
        </div>
      )}
    </div>
  );
};

export default Flashcard;
