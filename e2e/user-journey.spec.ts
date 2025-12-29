import { test, expect } from '@playwright/test';

test.describe('Full User Journey - Study Flow', () => {
  test('should complete full study session from home to completion', async ({ page }) => {
    // Start at home page
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Spanish Flashcards/i })).toBeVisible();
    
    // Navigate to Study Mode
    await page.getByRole('button', { name: /Start Study Mode/i }).click();
    await expect(page).toHaveURL('/study');
    await expect(page.getByRole('heading', { name: /Select a Category/i })).toBeVisible();
    
    // Select Animals category
    await page.getByRole('button', { name: /Animals/i }).first().click();
    await expect(page).toHaveURL('/study/animals');
    await expect(page.getByText(/Studying: Animals/i)).toBeVisible();
    
    // Study first card
    await expect(page.getByText(/el gato/i)).toBeVisible();
    let cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    await expect(page.getByText(/the cat/i)).toBeVisible({ timeout: 2000 });
    await page.getByRole('button', { name: /Right/i }).click();
    await page.waitForTimeout(500);
    
    // Study second card
    await expect(page.getByText(/Card 2 of 3/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/el perro/i)).toBeVisible({ timeout: 2000 });
    cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    await expect(page.getByText(/the dog/i)).toBeVisible({ timeout: 2000 });
    await page.getByRole('button', { name: /Wrong/i }).click();
    await page.waitForTimeout(500);
    
    // Study third card
    await expect(page.getByText(/Card 3 of 3/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/el pájaro/i)).toBeVisible({ timeout: 2000 });
    cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.click();
    await page.waitForTimeout(600);
    await expect(page.getByText(/the bird/i)).toBeVisible({ timeout: 2000 });
    await page.getByRole('button', { name: /Right/i }).click();
    await page.waitForTimeout(500);
    
    // Verify completion screen
    await expect(page.getByText(/Session Complete!/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByText(/You marked 1 card as wrong/i)).toBeVisible({ timeout: 2000 });
    
    // Test "Choose Another Category" button
    await page.getByRole('button', { name: /Choose Another Category/i }).click();
    await expect(page).toHaveURL('/study');
  });

  test('should handle keyboard navigation for card flipping', async ({ page }) => {
    await page.goto('/study/animals');
    await page.waitForLoadState('networkidle');
    
    // Focus the card
    const cardContainer = page.locator('.perspective-1000').first();
    await cardContainer.focus();
    
    // Press Enter to flip
    await page.keyboard.press('Enter');
    await page.waitForTimeout(600);
    
    // Should show English side
    await expect(page.getByText(/the cat/i)).toBeVisible({ timeout: 2000 });
    await expect(page.getByRole('button', { name: /Right/i })).toBeVisible({ timeout: 2000 });
  });
});

test.describe('Error Handling', () => {
  test('should show error message for invalid category', async ({ page }) => {
    await page.goto('/study/invalid-category');
    
    // Should show error message
    await expect(page.getByText(/Category not found/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /Return to Selection/i })).toBeVisible();
  });

  test('should navigate back from error page', async ({ page }) => {
    await page.goto('/study/invalid-category');
    await page.getByRole('link', { name: /Return to Selection/i }).click();
    await expect(page).toHaveURL('/study');
  });
});


