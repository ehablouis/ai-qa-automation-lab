# UI Smoke Test Scenarios

This folder contains the initial UI smoke test scenarios for the **QA Practice Dashboard**.

Each scenario is documented in a separate Markdown file and linked to an automated Playwright test using a shared test case ID.

---

## Purpose

The goal of this documentation is to make the test intent clear before reading the automation code.

This improves:

- Test readability
- Traceability
- Portfolio value
- Reviewability on GitHub
- Alignment between manual test design and automated test implementation

---

## Scope

Phase:

`02 — Playwright Setup & First UI Tests`

Test level:

`UI Smoke Tests`

Automation tool:

`Playwright with TypeScript`

Browser scope:

`Chromium only for the initial setup`

---

## Test Scenario Index

| Test Case ID | Scenario | Scenario File | Automation File |
|---|---|---|---|
| TC-001 | App loads the main V1 sections | [TC-001](./TC-001-app-loads-main-v1-sections.md) | `tests/app.smoke.spec.ts` |
| TC-002 | Products search filters matching products | [TC-002](./TC-002-products-search-filters-matching-products.md) | `tests/app.smoke.spec.ts` |
| TC-003 | Products search shows empty state when no product matches | [TC-003](./TC-003-products-search-shows-empty-state.md) | `tests/app.smoke.spec.ts` |

---

## Out of Scope

The following items are intentionally out of scope for this phase:

- Page Object Model
- CI/CD
- Visual testing
- API testing
- Authentication flow
- Mock API
- Advanced reporting
- Cross-browser testing strategy beyond Chromium
- Complex product management workflows

---

## Automation Mapping Rule

Each automated Playwright test should include:

1. The test case ID in the test title.
2. A reference to the matching scenario file.
3. Clear `test.step` blocks that reflect the documented scenario steps.

Example:

```ts
test('TC-001: App loads the main V1 sections', async ({ page }) => {
  // Scenario:
  // docs/test-scenarios/ui-smoke/TC-001-app-loads-main-v1-sections.md
});
```

## Notes

These scenarios intentionally focus on smoke-level confidence.

They verify that the core V1 UI is available and that the Products search behavior works at a basic level.

More advanced test design will be added later when the project introduces features such as product creation, validation, mock APIs, API testing, and CI/CD.
