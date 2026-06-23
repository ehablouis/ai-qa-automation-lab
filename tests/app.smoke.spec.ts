import { expect, test } from '@playwright/test';

test.describe('QA Practice Dashboard smoke tests', () => {
  test('TC-001: App loads the main V1 sections', async ({ page }) => {
    // Scenario:
    // docs/test-scenarios/ui-smoke/TC-001-app-loads-main-v1-sections.md

    await test.step('Open the QA Practice Dashboard application', async () => {
      await page.goto('/');
    });

    await test.step('Verify the Login section is visible', async () => {
      await expect(
        page.getByRole('heading', { name: 'Login' }),
      ).toBeVisible();
    });

    await test.step('Verify the Dashboard section is visible', async () => {
      await expect(
        page.getByRole('heading', { name: 'Dashboard Overview' }),
      ).toBeVisible();
    });

    await test.step('Verify the Products section is visible', async () => {
      await expect(
        page.getByRole('heading', { name: 'Products Search and Filter' }),
      ).toBeVisible();
    });
  });

  test('TC-002: Products search filters matching products', async ({ page }) => {
    // Scenario:
    // docs/test-scenarios/ui-smoke/TC-002-products-search-filters-matching-products.md

    let firstProductName = '';

    await test.step('Open the QA Practice Dashboard application', async () => {
      await page.goto('/');
    });

    await test.step('Verify the product search input is visible', async () => {
      const searchInput = page.getByRole('searchbox', {
        name: 'Search products',
      });

      await expect(searchInput).toBeVisible();
    });

    await test.step('Read the first product name from the products table', async () => {
      firstProductName = await page
        .locator('tbody tr')
        .first()
        .locator('td')
        .first()
        .innerText();

      expect(firstProductName.trim()).not.toBe('');
    });

    await test.step('Search using part of the first product name', async () => {
      const searchInput = page.getByRole('searchbox', {
        name: 'Search products',
      });

      await searchInput.fill(firstProductName.slice(0, 3));
    });

    await test.step('Verify the matching product is still visible', async () => {
      await expect(page.getByText(firstProductName)).toBeVisible();
    });
  });

  test('TC-003: Products search shows empty state when no product matches', async ({
    page,
  }) => {
    // Scenario:
    // docs/test-scenarios/ui-smoke/TC-003-products-search-shows-empty-state.md

    await test.step('Open the QA Practice Dashboard application', async () => {
      await page.goto('/');
    });

    await test.step('Verify the product search input is visible', async () => {
      const searchInput = page.getByRole('searchbox', {
        name: 'Search products',
      });

      await expect(searchInput).toBeVisible();
    });

    await test.step('Search for a product name that should not exist', async () => {
      const searchInput = page.getByRole('searchbox', {
        name: 'Search products',
      });

      await searchInput.fill('no-product-should-match-this-search');
    });

    await test.step('Verify the empty state is visible', async () => {
      await expect(
        page.getByText(/no products|no matching products|no results|nothing found/i),
      ).toBeVisible();
    });
  });
});