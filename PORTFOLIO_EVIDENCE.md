# Portfolio Evidence

This file records concrete evidence produced during the **AI QA Automation Lab** project.

The purpose is to collect proof of progress that can later be reused in:

* GitHub README
* CV
* LinkedIn
* Interview explanations
* Portfolio walkthroughs

The focus is on practical QA Automation / SDET evidence, not on listing every small code change.

---

## Portfolio Evidence — Project Direction Defined

Date recorded: 2026-06-22

Project:
AI QA Automation Lab

Application:
QA Practice Dashboard

Target role:
QA Automation Engineer / SDET

Evidence:
Defined a practical portfolio project focused on QA Automation Engineering and SDET growth.

What this demonstrates:

* Ability to plan a focused technical portfolio project.
* Understanding of QA/SDET skill progression.
* Awareness of market-relevant skills such as Playwright, TypeScript, API Testing, CI/CD, and AI-assisted testing.
* Ability to connect implementation work with professional evidence.

Professional relevance:
This supports interview discussions around project ownership, learning strategy, automation roadmap design, and practical QA engineering growth.

---

## Portfolio Evidence — V1 Scope Controlled

Date recorded: 2026-06-22

Phase:
V1 UI Foundation

Evidence:
Defined and followed a small V1 scope for the QA Practice Dashboard.

V1 scope includes:

* Login page / Login skeleton
* Dashboard page
* Products table
* Products search/filter
* Basic product status
* Empty state for filtered results
* Basic README
* First Playwright tests later in Phase 02

What this demonstrates:

* Ability to control scope.
* Ability to avoid premature complexity.
* Understanding that automation should be built on stable product behavior.
* Practical delivery mindset.

Professional relevance:
In real QA/SDET work, controlling scope reduces risk and helps teams deliver testable increments.

---

## Portfolio Evidence — UI Foundation Implemented

Date recorded: 2026-06-22

Phase:
V1 UI Foundation

Evidence:
Implemented the first stable UI foundation for the QA Practice Dashboard.

Completed UI areas:

* Login skeleton
* Dashboard overview
* Products table
* Product status display
* Products search/filter
* Empty state for filtered products

What this demonstrates:

* Ability to build a small testable application for automation practice.
* Understanding of UI states that are useful for testing.
* Awareness of how user-facing behavior becomes automation coverage.
* Ability to create meaningful test targets instead of testing artificial examples.

Professional relevance:
This provides a realistic base for Playwright UI automation and later test strategy documentation.

---

## Portfolio Evidence — Products Search and Empty State Implemented

Date recorded: 2026-06-22

Phase:
V1 UI Foundation

Evidence:
Implemented basic products search/filter behavior and an empty state.

Behavior covered:

* Products can be filtered by search input.
* Matching products are displayed.
* No-match search produces an empty state.

What this demonstrates:

* Ability to design testable UI behavior.
* Understanding of positive and negative UI test scenarios.
* Preparation for Playwright coverage using user-visible behavior.

Potential test scenarios:

* Verify products table is visible.
* Search for an existing product.
* Verify matching product appears.
* Search for a non-existing product.
* Verify empty state appears.

Professional relevance:
Search/filter behavior is a common business UI pattern and is useful for demonstrating practical end-to-end test design.

---

## Portfolio Evidence — README Updated

Date recorded: 2026-06-22

Phase:
V1 UI Foundation

Evidence:
Updated the project README to reflect the current project state.

What this demonstrates:

* Ability to document project purpose and progress.
* Awareness that portfolio projects need clear explanations, not only code.
* Ability to make the repository understandable for reviewers, recruiters, and interviewers.

Professional relevance:
A strong README improves the credibility of a QA/SDET portfolio project and supports interview walkthroughs.

---

## Portfolio Evidence — Local Verification Script Added

Date recorded: 2026-06-22

Phase:
V1 UI Foundation

Evidence:
Added a local verification script for checking the project before moving forward.

What this demonstrates:

* Ability to create repeatable local checks.
* Understanding of basic quality gates.
* Preparation for future CI/CD integration.

Professional relevance:
Repeatable verification steps are part of professional engineering workflows and support stable automation development.

---

## Portfolio Evidence — GitHub Project Workflow Working

Date recorded: 2026-06-22

Phase:
Project Control & Planning

Evidence:
Confirmed that the GitHub Project workflow is working.

What this demonstrates:

* Ability to organize project work visibly.
* Understanding of lightweight delivery tracking.
* Ability to connect planning, implementation, and evidence.

Professional relevance:
This supports Arbeitsorganisation and delivery visibility, which are important in German engineering teams and agile QA environments.

---

## Portfolio Evidence — Project Governance Files Added

Date recorded: 2026-06-22

Phase:
Step 3.20A — Create Missing Project Documentation Files

Evidence:
Created missing project governance files:

* `DECISION_LOG.md`
* `PORTFOLIO_EVIDENCE.md`

Reason:
The files were referenced as part of the documentation system but did not exist in the repository yet.

What this demonstrates:

* Ability to identify and close documentation gaps.
* Ability to maintain project traceability.
* Ability to document decisions before major technical changes.
* Professional project hygiene.

Professional relevance:
This shows that the project is managed with structure, not only implemented as code.

---

## Portfolio Evidence — Playwright Setup Scope Defined

Date recorded: 2026-06-22

Phase:
02 — Playwright Setup & First UI Tests

Evidence:
Defined a narrow, portfolio-oriented Playwright setup scope for the QA Practice Dashboard.

Approved Playwright setup scope:

* Install Playwright
* Add basic Playwright config
* Add first smoke test
* Verify app loads
* Verify Login, Dashboard, and Products sections are visible
* Verify Products search/filter behavior at a basic level
* Add npm scripts for Playwright

Out of scope for this phase:

* Page Object Model
* CI/CD
* Visual testing
* API testing
* Authentication flow
* Mock API
* Advanced reporting
* Cross-browser strategy beyond default setup

What this demonstrates:

* Ability to introduce UI automation at the right project stage.
* Understanding of smoke testing as an early confidence layer.
* Avoidance of premature test architecture such as Page Object Model.
* Preference for user-facing semantic locators before test-specific selectors.
* Ability to define test automation scope before implementation.

Professional relevance:
This reflects a practical QA Automation / SDET approach: start with stable smoke coverage, then evolve the framework only when the application and tests justify it.

## Portfolio Evidence — Playwright Smoke Tests with Scenario Traceability

Date recorded: 2026-06-23

Phase:
02 — Playwright Setup & First UI Tests

Evidence:
Added initial Playwright UI smoke tests and documented each smoke test scenario as a separate Markdown file.

Implemented test cases:
- TC-001 — App loads the main V1 sections
- TC-002 — Products search filters matching products
- TC-003 — Products search shows empty state when no product matches

What this demonstrates:
- Ability to set up Playwright with TypeScript
- Ability to design smoke-level UI automation
- Ability to separate test scenarios from automation implementation
- Ability to link test documentation and automation code using test case IDs
- Use of semantic locators and clear test steps

Professional relevance:
This demonstrates traceable test automation, readable test design, and portfolio-ready QA/SDET documentation.

## Portfolio Evidence — Phase 02 Playwright Smoke Test Layer Completed

Date recorded: 2026-06-23

Phase:
02 — Playwright Setup & First UI Tests

Evidence:
Completed the first Playwright UI smoke test layer for the QA Practice Dashboard.

Implemented:
- Playwright setup with TypeScript
- Chromium-only initial browser scope
- Vite web server integration through Playwright config
- npm scripts for Playwright execution
- 3 automated UI smoke tests
- Separate Markdown scenario files for each test case
- Test case ID mapping between documentation and automation
- README section explaining Playwright test coverage and execution

Automated test cases:
- TC-001 — App loads the main V1 sections
- TC-002 — Products search filters matching products
- TC-003 — Products search shows empty state when no product matches

Validation:
- `npm run test:e2e` passed with 3 tests
- `npm run verify:local` passed
- GitHub commits pushed successfully
- Working tree clean after commit

Relevant commits:
- `f6d87e4 test: set up playwright smoke tests`
- `208fdcd docs: document playwright smoke tests`

What this demonstrates:
- Ability to set up Playwright with TypeScript
- Ability to design smoke-level UI automation
- Ability to use semantic locators
- Ability to document test scenarios separately
- Ability to link test documentation and automation code using Test Case IDs
- Ability to keep the first automation layer small and maintainable

Professional relevance:
This demonstrates traceable test automation, readable test design, GitHub-ready QA documentation, and practical SDET workflow discipline.