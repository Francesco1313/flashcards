import { useParams } from 'react-router-dom';
import { flashcards, CATEGORIES } from '../data/flashcards';

/**
 * Custom hook to get category information and validate categoryId
 * @returns Object containing category info, cards, and validation status
 */
export const useCategoryData = () => {
  const { categoryId } = useParams<{ categoryId: string }>();

  const categoryInfo = categoryId 
    ? CATEGORIES.find(c => c.id === categoryId)
    : null;

  const categoryCards = categoryId
    ? flashcards.filter(card => card.category === categoryId)
    : [];

  const isValidCategory = categoryInfo !== null;
  const hasCards = categoryCards.length > 0;

  return {
    categoryId: categoryId || null,
    categoryInfo,
    categoryCards,
    isValidCategory,
    hasCards,
  };
};

