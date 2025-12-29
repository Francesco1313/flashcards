import { test, expect } from '@playwright/test';

test.describe('Category Selection Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study');
  });

  test('should display all three categories', async ({ page }) => {
    // Check heading
    await expect(page.getByRole('heading', { name: /Select a Category/i })).toBeVisible();
    await expect(page.getByText(/Choose a topic to start studying/i)).toBeVisible();
    
    // Check all three categories are visible
    await expect(page.getByText(/Animals/i)).toBeVisible();
    await expect(page.getByText(/Food/i)).toBeVisible();
    await expect(page.getByText(/Verbs/i)).toBeVisible();
  });

  test('should have a back button that navigates to home', async ({ page }) => {
    const backButton = page.getByRole('link', { name: /Back to Home/i });
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('/');
  });

  test('should navigate to Animals study session when Animals category is clicked', async ({ page }) => {
    // Find and click the Animals category button
    const animalsButton = page.getByRole('button', { name: /Animals/i }).first();
    await animalsButton.click();
    
    // Should navigate to study page with animals category
    await expect(page).toHaveURL('/study/animals');
    await expect(page.getByText(/Studying: Animals/i)).toBeVisible();
  });

  test('should navigate to Food study session when Food category is clicked', async ({ page }) => {
    const foodButton = page.getByRole('button', { name: /Food/i }).first();
    await foodButton.click();
    
    await expect(page).toHaveURL('/study/food');
    await expect(page.getByText(/Studying: Food/i)).toBeVisible();
  });

  test('should navigate to Verbs study session when Verbs category is clicked', async ({ page }) => {
    const verbsButton = page.getByRole('button', { name: /Verbs/i }).first();
    await verbsButton.click();
    
    await expect(page).toHaveURL('/study/verbs');
    await expect(page.getByText(/Studying: Verbs/i)).toBeVisible();
  });
});


