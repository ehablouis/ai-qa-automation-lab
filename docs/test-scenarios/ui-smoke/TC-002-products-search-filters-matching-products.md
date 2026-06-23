# TC-002 — Products search filters matching products

## Objective

Verify that the Products search field filters products when the search term matches an existing product.

---

## Preconditions

- The application can be started locally.
- The Products section is visible.
- The products table contains at least one product.
- The product search input is visible.

---

## Test Data

Use an existing product from the products table.

The automated test may read the first product name dynamically from the table to avoid hardcoding product data too early.

---

## Test Steps

1. Open the QA Practice Dashboard application.
2. Verify that the product search input is visible.
3. Read the first product name from the products table.
4. Search using part of the first product name.
5. Verify that the matching product is still visible.

---

## Expected Result

The products table shows the matching product after entering a valid search term.

---

## Automation Mapping

Playwright file:

`tests/app.smoke.spec.ts`

Playwright test:

`TC-002: Products search filters matching products`

---

## Automation Notes

The automated test should prefer semantic locators for the search input, such as:

- `getByPlaceholder`
- `getByLabel`

The product name can be read dynamically from the first row of the products table for the initial smoke test.

This keeps the test flexible while the V1 product data is still simple.

---

## Status

Planned for automation in Phase 02.
