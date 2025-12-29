import { test, expect } from '@playwright/test';

test.describe('Flashcard Study Mode - Animals Category', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study/animals');
    await page.waitForLoadState('networkidle');
  });

  test('should display the first card with Spanish word', async ({ page }) => {
    // Check page header
    await expect(page.getByText(/Studying: Animals/i)).toBeVisible();
    
    // Check card counter
    await expect(page.getByText(/Card 1 of 3/i)).toBeVisible();
    
    // Check Spanish word is visible (first card should be "el gato")
    await expect(page.getByText(/el gato/i)).toBeVisible();
    await expect(page.getByText(/Spanish/i)).toBeVisible();
  });

  test('should flip card to show English translation when clicked', async ({ page }) => {
    // Initially Spanish side should be visible
    await expect(page.getByText(/el gato/i)).toBeVisible();
    await expect(page.getByText(/the cat/i)).not.toBeVisible();
    
    // Click the card container to flip
    const cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    
    // Wait for flip animation (CSS transition is 500ms)
    await page.waitForTimeout(600);
    
    // Now English side should be visible
    await expect(page.getByText(/the cat/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/English/i)).toBeVisible({ timeout: 2000 });
  });

  test('should show Right and Wrong buttons after flipping', async ({ page }) => {
    // Initially buttons should not be visible
    await expect(page.getByRole('button', { name: /Right/i })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /Wrong/i })).not.toBeVisible();
    
    // Flip the card
    const cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    
    // Wait for flip animation
    await page.waitForTimeout(600);
    
    // Buttons should now be visible
    await expect(page.getByRole('button', { name: /Right/i })).toBeVisible({ timeout: 2000 });
    await expect(page.getByRole('button', { name: /Wrong/i })).toBeVisible({ timeout: 2000 });
  });

  test('should advance to next card when Right button is clicked', async ({ page }) => {
    // Flip first card
    const cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    
    // Click Right button
    await page.getByRole('button', { name: /Right/i }).click();
    
    // Wait for state update
    await page.waitForTimeout(500);
    
    // Should show second card
    await expect(page.getByText(/Card 2 of 3/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/el perro/i)).toBeVisible({ timeout: 2000 });
  });

  test('should advance to next card when Wrong button is clicked', async ({ page }) => {
    // Flip first card
    const cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    
    // Click Wrong button
    await page.getByRole('button', { name: /Wrong/i }).click();
    
    // Wait for state update
    await page.waitForTimeout(500);
    
    // Should show second card
    await expect(page.getByText(/Card 2 of 3/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/el perro/i)).toBeVisible({ timeout: 2000 });
  });

  test('should navigate through all cards in the category', async ({ page }) => {
    // Card 1: el gato
    await expect(page.getByText(/Card 1 of 3/i)).toBeVisible();
    await expect(page.getByText(/el gato/i)).toBeVisible();
    
    // Flip and answer card 1
    let cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: /Right/i }).click();
    await page.waitForTimeout(500);
    
    // Card 2: el perro
    await expect(page.getByText(/Card 2 of 3/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/el perro/i)).toBeVisible({ timeout: 2000 });
    
    // Flip and answer card 2
    cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: /Right/i }).click();
    await page.waitForTimeout(500);
    
    // Card 3: el pájaro
    await expect(page.getByText(/Card 3 of 3/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/el pájaro/i)).toBeVisible({ timeout: 2000 });
    
    // Flip and answer card 3
    cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: /Right/i }).click();
    await page.waitForTimeout(500);
    
    // Should show completion screen
    await expect(page.getByText(/Session Complete!/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/You've reviewed all 3 cards/i)).toBeVisible({ timeout: 2000 });
  });

  test('should show completion screen with correct statistics', async ({ page }) => {
    // Go through all cards marking one as wrong
    for (let i = 0; i < 3; i++) {
      const cardContainer = page.locator('.perspective-1000').first();
      await cardContainer.click();
      await page.waitForTimeout(600);
      
      // Mark first card as wrong, others as right
      if (i === 0) {
        await page.getByRole('button', { name: /Wrong/i }).click();
      } else {
        await page.getByRole('button', { name: /Right/i }).click();
      }
      await page.waitForTimeout(500);
    }
    
    // Check completion screen
    await expect(page.getByText(/Session Complete!/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/You marked 1 card as wrong/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByRole('button', { name: /Choose Another Category/i })).toBeVisible({ timeout: 2000 });
    await expect(page.getByRole('button', { name: /Study Again/i })).toBeVisible({ timeout: 2000 });
  });

  test('should have back button that navigates to category selection', async ({ page }) => {
    const backButton = page.getByRole('link', { name: /Back to Categories/i });
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('/study');
  });
});


