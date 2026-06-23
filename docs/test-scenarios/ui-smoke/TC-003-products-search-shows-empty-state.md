# TC-003 — Products search shows empty state when no product matches

## Objective

Verify that the Products section shows an empty state when the search term does not match any product.

---

## Preconditions

- The application can be started locally.
- The Products section is visible.
- The product search input is visible.

---

## Test Data

Use a search term that should not match any existing product.

Example:

`no-product-should-match-this-search`

---

## Test Steps

1. Open the QA Practice Dashboard application.
2. Verify that the product search input is visible.
3. Search for a product name that should not exist.
4. Verify that the empty state is visible.

---

## Expected Result

The Products section displays an empty state message when no product matches the search term.

---

## Automation Mapping

Playwright file:

`tests/app.smoke.spec.ts`

Playwright test:

`TC-003: Products search shows empty state when no product matches`

---

## Automation Notes

The automated test should verify the empty state using user-visible text.

Acceptable empty state wording can include patterns such as:

- No products
- No matching products
- No results
- Nothing found

If the application uses different wording, the Playwright assertion should be updated to match the actual user-facing text.

---

## Status

Planned for automation in Phase 02.
