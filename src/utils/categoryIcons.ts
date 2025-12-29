import { BookOpen, Utensils, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Category } from '../data/flashcards';

/**
 * Maps category IDs to their corresponding icons
 * Centralized icon mapping to avoid duplication
 */
export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  animals: BookOpen,
  food: Utensils,
  verbs: Zap,
};

/**
 * Gets the icon component for a given category
 */
export const getCategoryIcon = (categoryId: Category): LucideIcon => {
  return CATEGORY_ICONS[categoryId] || BookOpen;
};

