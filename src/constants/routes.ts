/**
 * Application route paths
 * Centralized route definitions to avoid magic strings throughout the codebase
 */
export const ROUTES = {
  HOME: '/',
  STUDY: '/study',
  STUDY_CATEGORY: (categoryId: string) => `/study/${categoryId}`,
  QUIZ: '/quiz',
  STATS: '/stats',
} as const;

/**
 * Animation and transition constants
 */
export const ANIMATION = {
  CARD_FLIP_DURATION_MS: 500,
  CARD_FLIP_WAIT_MS: 600, // Slightly longer than duration for safety
  STATE_UPDATE_WAIT_MS: 500,
} as const;

/**
 * UI constants
 */
export const UI = {
  CARD_HEIGHT: 'h-64',
  MAX_CARD_WIDTH: 'max-w-md',
} as const;

