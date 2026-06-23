# Decision Log

This file records important project decisions for the **AI QA Automation Lab**.

The goal is not to document every small implementation detail.
The goal is to preserve key architectural, testing, scope, and portfolio decisions that explain how the project evolved.

---

## Decision — Build a Portfolio-Oriented QA/SDET Project

Date recorded: 2026-06-22

Project:
AI QA Automation Lab

Application:
QA Practice Dashboard

Decision:
Build a practical portfolio project focused on AI-assisted QA Automation / SDET skills.

Purpose:
Create a small but realistic application that can demonstrate QA Automation Engineering capabilities in GitHub, CV, LinkedIn, and interviews.

Target role:
QA Automation Engineer / SDET

Primary skills demonstrated:

* Playwright
* TypeScript
* UI test automation
* API Testing later
* CI/CD later
* AI-assisted testing documentation later
* LLM Evaluation checklist later

Reasoning:
A focused portfolio project is more valuable than disconnected exercises because it shows project ownership, test strategy thinking, incremental delivery, and maintainable automation design.

Impact:
The project will stay portfolio-oriented and will evolve through small, controlled phases.

---

## Decision — Use a Small V1 Scope

Date recorded: 2026-06-22

Decision:
Keep V1 intentionally small and avoid adding advanced features too early.

V1 in scope:

* Login page / Login skeleton
* Dashboard page
* Products table
* Products search/filter
* Basic product status
* Empty state for filtered products
* First Playwright tests
* Basic README

V1 out of scope:

* Add/Edit/Delete product
* Complex validation
* Mock API
* API tests
* GitHub Actions
* Docker
* Visual testing
* Advanced accessibility testing
* Advanced reporting
* Full authentication flow

Reasoning:
The project should first become stable, testable, and easy to explain before expanding into advanced QA topics.

Impact:
The team will avoid premature complexity and focus on clean, testable UI foundations first.

---

## Decision — Use React, TypeScript, Vite, Fluent UI, and Playwright

Date recorded: 2026-06-22

Decision:
Use the following main stack for the QA Practice Dashboard:

Frontend:

* React
* TypeScript
* Vite
* Fluent UI React Components

Testing:

* Playwright
* TypeScript

Future additions:

* GitHub Actions
* API Testing
* AI-assisted testing documentation
* LLM Evaluation checklist

Reasoning:
This stack is modern, practical, and relevant for QA Automation Engineer / SDET roles. It supports fast local development, clean UI implementation, and reliable end-to-end testing.

Impact:
The project can demonstrate both frontend testability and professional automation practices.

---

## Decision — Prioritize Testability and Maintainability

Date recorded: 2026-06-22

Decision:
Build the application in a way that supports clean automated testing.

Guidelines:

* Prefer semantic HTML and accessible UI patterns.
* Use user-facing locators where possible.
* Keep UI behavior predictable.
* Keep V1 components simple.
* Avoid adding test-only implementation details too early.
* Use `data-testid` only when semantic locators are insufficient.

Reasoning:
Good QA automation starts with a testable application. Stable selectors and clear UI structure reduce flaky tests and make automation easier to maintain.

Impact:
Playwright tests should start with semantic locators such as:

* `getByRole`
* `getByText`
* `getByLabel`
* `getByPlaceholder`

---

## Decision — Use Incremental Project Governance

Date recorded: 2026-06-22

Decision:
Maintain lightweight project governance files to keep the work structured.

Project documentation files:

* `README.md`
* `PROJECT_CONTEXT_PACK.md`
* `BACKLOG.md`
* `DECISION_LOG.md`
* `PORTFOLIO_EVIDENCE.md`
* Handoff files when needed

Reasoning:
A QA/SDET portfolio project should show not only code and tests, but also planning, decision-making, scope control, and evidence of professional delivery.

Impact:
Important decisions and portfolio achievements will be documented as the project evolves.

---

## Decision — Create Missing Governance Files

Date recorded: 2026-06-22

Decision:
Create the missing governance files before starting Playwright setup.

Files:

* `DECISION_LOG.md`
* `PORTFOLIO_EVIDENCE.md`

Context:
These files were referenced as part of the project documentation system, but they were not yet present in the repository.

Approach:
Add a concise baseline backfill for completed V1 work, then continue with Phase 02 — Playwright Setup & First UI Tests.

Reasoning:
The documentation gap should be fixed before adding the first automated test layer. This creates a clear project history and improves portfolio quality.

Impact:
No change to application scope.
No change to Playwright scope.
No blocker for starting Playwright after this documentation commit.

---

## Decision — Start Playwright Setup

Date recorded: 2026-06-22

Approved phase:
02 — Playwright Setup & First UI Tests

Decision:
Start Playwright now, but only after defining a narrow setup scope.

In scope:

* Install Playwright
* Add basic Playwright config
* Add first smoke test
* Verify app loads
* Verify Login, Dashboard, and Products sections are visible
* Verify Products search/filter behavior at a basic level
* Add npm scripts for Playwright

Out of scope:

* Page Object Model
* CI/CD
* Visual testing
* API testing
* Authentication flow
* Mock API
* Advanced reporting
* Cross-browser strategy beyond default setup

Rules:

* Do not refactor `App.tsx` before Playwright setup.
* Do not add Page Objects yet.
* Use semantic locators first.
* Add test ids only if semantic locators are insufficient.

Reasoning:
The first Playwright layer should provide smoke-level confidence without introducing framework architecture too early.

## Decision — Store UI Smoke Scenarios as Separate Files

Date recorded: 2026-06-23

Decision:
Store each UI smoke test scenario as a separate Markdown file and link it to the Playwright automation using a shared test case ID.

Location:
`docs/test-scenarios/ui-smoke/`

Reason:
Separate scenario files improve readability, traceability, GitHub reviewability, and portfolio value.

Impact:
Each automated Playwright test should include:
- A test case ID in the test title
- A reference to the matching scenario file
- `test.step` blocks that reflect the documented scenario steps
