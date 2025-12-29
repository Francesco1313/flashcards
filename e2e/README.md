# E2E Tests with Playwright

This directory contains end-to-end tests for the Spanish Flashcards app using Playwright.

## Test Files

- `home-page.spec.ts` - Tests for the home page navigation and buttons
- `category-selection.spec.ts` - Tests for category selection page
- `flashcard-study-animals.spec.ts` - Comprehensive tests for Animals category study flow
- `flashcard-study-other-categories.spec.ts` - Tests for Food and Verbs categories
- `user-journey.spec.ts` - Full user journey tests and error handling

## Running Tests

```bash
# Run all E2E tests
npm run test:e2e

# Run tests with UI mode (interactive)
npm run test:e2e:ui

# Run tests in headed mode (see browser)
npm run test:e2e:headed

# Run tests in debug mode
npm run test:e2e:debug
```

## Test Coverage

The tests cover all Phase 1 and Phase 2 features:

### Phase 1: Project Setup and Static Pages
- ✅ Home page loads correctly
- ✅ All navigation buttons are visible and functional
- ✅ Navigation to Study Mode, Quiz Mode, and Stats Page

### Phase 2: Flashcard Study Mode
- ✅ Category selection page displays all 3 categories
- ✅ Category selection navigates to correct study page
- ✅ Flashcard displays Spanish word by default
- ✅ Card flips to show English translation
- ✅ Right/Wrong buttons appear after flipping
- ✅ Clicking Right/Wrong advances to next card
- ✅ Navigation through all cards in category
- ✅ Completion screen appears after all cards
- ✅ Wrong answers are tracked and displayed
- ✅ Works for all categories (Animals, Food, Verbs)

## Notes

- Tests automatically start the dev server before running
- Tests use Chromium browser by default
- Screenshots are captured on test failures
- Traces are collected for debugging failed tests


