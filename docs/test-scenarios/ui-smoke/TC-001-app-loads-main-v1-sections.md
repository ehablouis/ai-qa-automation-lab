# TC-001 — App loads the main V1 sections

## Objective

Verify that the **QA Practice Dashboard** loads successfully and displays the main V1 sections.

---

## Preconditions

- The application can be started locally.
- Playwright can open the application using the configured base URL.
- The V1 UI foundation is available.

---

## Test Data

No special test data is required.

---

## Test Steps

1. Open the QA Practice Dashboard application.
2. Verify that the Login section is visible.
3. Verify that the Dashboard section is visible.
4. Verify that the Products section is visible.

---

## Expected Result

The application loads successfully and the following V1 sections are visible:

- Login
- Dashboard
- Products

---

## Automation Mapping

Playwright file:

`tests/app.smoke.spec.ts`

Playwright test:

`TC-001: App loads the main V1 sections`

---

## Automation Notes

The automated test should prefer semantic locators such as:

- `getByRole`
- `getByText`

Test IDs should not be added unless semantic locators are insufficient.

---

## Status

Planned for automation in Phase 02.
