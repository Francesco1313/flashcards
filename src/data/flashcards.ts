export type Category = 'animals' | 'food' | 'verbs';

export interface QuizOption {
  type: 'multiple-choice' | 'fill-in-the-blank';
  options?: string[]; // For multiple choice
}

export interface Flashcard {
  id: string;
  category: Category;
  spanish: string;
  english: string;
  quiz: QuizOption;
}

export const CATEGORIES: { id: Category; name: string; color: string }[] = [
  { id: 'animals', name: 'Animals', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { id: 'food', name: 'Food', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  { id: 'verbs', name: 'Verbs', color: 'bg-blue-100 text-blue-800 border-blue-200' },
];

export const flashcards: Flashcard[] = [
  // Animals
  {
    id: 'a1',
    category: 'animals',
    spanish: 'el gato',
    english: 'the cat',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the house', 'the cat', 'the bird']
    }
  },
  {
    id: 'a2',
    category: 'animals',
    spanish: 'el perro',
    english: 'the dog',
    quiz: {
      type: 'multiple-choice',
      options: ['the cat', 'the dog', 'the mouse', 'the horse']
    }
  },
  {
    id: 'a3',
    category: 'animals',
    spanish: 'el pájaro',
    english: 'the bird',
    quiz: {
      type: 'multiple-choice',
      options: ['the fish', 'the bird', 'the cat', 'the cow']
    }
  },
  // Food
  {
    id: 'f1',
    category: 'food',
    spanish: 'la manzana',
    english: 'the apple',
    quiz: {
      type: 'multiple-choice',
      options: ['the banana', 'the apple', 'the orange', 'the grape']
    }
  },
  {
    id: 'f2',
    category: 'food',
    spanish: 'el pan',
    english: 'the bread',
    quiz: {
      type: 'multiple-choice',
      options: ['the milk', 'the bread', 'the cheese', 'the water']
    }
  },
  {
    id: 'f3',
    category: 'food',
    spanish: 'la leche',
    english: 'the milk',
    quiz: {
      type: 'multiple-choice',
      options: ['the juice', 'the coffee', 'the milk', 'the tea']
    }
  },
  // Verbs
  {
    id: 'v1',
    category: 'verbs',
    spanish: 'comer',
    english: 'to eat',
    quiz: {
      type: 'multiple-choice',
      options: ['to drink', 'to eat', 'to sleep', 'to run']
    }
  },
  {
    id: 'v2',
    category: 'verbs',
    spanish: 'beber',
    english: 'to drink',
    quiz: {
      type: 'multiple-choice',
      options: ['to eat', 'to drink', 'to walk', 'to speak']
    }
  },
  {
    id: 'v3',
    category: 'verbs',
    spanish: 'hablar',
    english: 'to speak',
    quiz: {
      type: 'multiple-choice',
      options: ['to listen', 'to speak', 'to read', 'to write']
    }
  }
];
