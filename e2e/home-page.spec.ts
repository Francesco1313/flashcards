import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load and display the home page correctly', async ({ page }) => {
    await page.goto('/');
    
    // Check main heading
    await expect(page.getByRole('heading', { name: /Spanish Flashcards/i })).toBeVisible();
    await expect(page.getByText(/Master your vocabulary with ease/i)).toBeVisible();
    
    // Check footer message
    await expect(page.getByText(/Ready to learn Spanish/i)).toBeVisible();
  });

  test('should display all three navigation buttons', async ({ page }) => {
    await page.goto('/');
    
    // Check Study Mode button
    await expect(page.getByRole('button', { name: /Start Study Mode/i })).toBeVisible();
    await expect(page.getByText(/Study Mode/i)).toBeVisible();
    await expect(page.getByText(/Learn new words and review/i)).toBeVisible();
    
    // Check Quiz Mode button
    await expect(page.getByRole('button', { name: /Start Quiz Mode/i })).toBeVisible();
    await expect(page.getByText(/Quiz Mode/i)).toBeVisible();
    await expect(page.getByText(/Test your knowledge/i)).toBeVisible();
    
    // Check Statistics button
    await expect(page.getByRole('button', { name: /View Statistics/i })).toBeVisible();
    await expect(page.getByText(/Statistics/i)).toBeVisible();
    await expect(page.getByText(/Track your progress/i)).toBeVisible();
  });

  test('should navigate to Study Mode when Study Mode button is clicked', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Start Study Mode/i }).click();
    
    // Should navigate to category selection page
    await expect(page).toHaveURL('/study');
    await expect(page.getByRole('heading', { name: /Select a Category/i })).toBeVisible();
  });

  test('should navigate to Quiz Mode when Quiz Mode button is clicked', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Start Quiz Mode/i }).click();
    
    // Should navigate to quiz selection page
    await expect(page).toHaveURL('/quiz');
  });

  test('should navigate to Statistics when Statistics button is clicked', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /View Statistics/i }).click();
    
    // Should navigate to stats page
    await expect(page).toHaveURL('/stats');
  });
});


