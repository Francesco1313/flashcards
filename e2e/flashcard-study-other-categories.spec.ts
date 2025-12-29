import { test, expect } from '@playwright/test';

test.describe('Flashcard Study Mode - Food Category', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study/food');
    await page.waitForLoadState('networkidle');
  });

  test('should display Food category study page', async ({ page }) => {
    await expect(page.getByText(/Studying: Food/i)).toBeVisible();
    await expect(page.getByText(/Card 1 of 3/i)).toBeVisible();
  });

  test('should show first card with Spanish word (la manzana)', async ({ page }) => {
    await expect(page.getByText(/la manzana/i)).toBeVisible();
  });

  test('should navigate through all food cards', async ({ page }) => {
    for (let i = 0; i < 3; i++) {
      await expect(page.getByText(new RegExp(`Card ${i + 1} of 3`, 'i'))).toBeVisible({ timeout: 2000 });
      
      const cardContainer = page.locator('.perspective-1000').first();
      await cardContainer.click();
      await page.waitForTimeout(600);
      
      await page.getByRole('button', { name: /Right/i }).click();
      await page.waitForTimeout(500);
    }
    
    await expect(page.getByText(/Session Complete!/i)).toBeVisible({ timeout: 2000 });
  });
});

test.describe('Flashcard Study Mode - Verbs Category', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study/verbs');
    await page.waitForLoadState('networkidle');
  });

  test('should display Verbs category study page', async ({ page }) => {
    await expect(page.getByText(/Studying: Verbs/i)).toBeVisible();
    await expect(page.getByText(/Card 1 of 3/i)).toBeVisible();
  });

  test('should show first card with Spanish word (comer)', async ({ page }) => {
    await expect(page.getByText(/comer/i)).toBeVisible();
  });

  test('should navigate through all verb cards', async ({ page }) => {
    for (let i = 0; i < 3; i++) {
      await expect(page.getByText(new RegExp(`Card ${i + 1} of 3`, 'i'))).toBeVisible({ timeout: 2000 });
      
      const cardContainer = page.locator('.perspective-1000').first();
      await cardContainer.click();
      await page.waitForTimeout(600);
      
      await page.getByRole('button', { name: /Right/i }).click();
      await page.waitForTimeout(500);
    }
    
    await expect(page.getByText(/Session Complete!/i)).toBeVisible({ timeout: 2000 });
  });
});


