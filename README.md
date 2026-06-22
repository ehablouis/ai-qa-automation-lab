# AI QA Automation Lab

A portfolio-oriented QA Automation / SDET project focused on building a small QA Practice Dashboard and using it as a realistic target for UI automation, API testing, CI/CD, and AI-assisted QA workflows.

## Project Goal

The goal of this project is to demonstrate a structured QA Automation workflow, not only application code.

The project is built step by step with:

- clear scope per feature
- GitHub Issues and Project Board tracking
- small meaningful Git commits
- local verification before commits
- testability-focused UI decisions
- future Playwright and API testing expansion

## Current V1 Status

The current V1 UI includes:

- Login Page Skeleton
- Dashboard Overview
- Products Table
- Products Search and Filter
- Local verification script

The app is still intentionally small. The current focus is to create a stable, testable UI foundation before adding Playwright tests.

## Implemented Features

### Login Page Skeleton

Static login area prepared for future authentication and Playwright scenarios.

Includes:

- email input
- password input
- sign in button
- demo credentials hint
- semantic labels

### Dashboard Overview

Static dashboard section for quality-oriented portfolio scenarios.

Includes:

- Quality Score
- Automated Checks
- Open Risks
- Last Build
- Recent Activity

### Products Table

Static product table prepared for table-based QA practice.

Includes:

- product name
- category
- status
- owner
- last checked
- status badges
- semantic table structure

### Products Search and Filter

Client-side product filtering prepared for future Playwright tests.

Includes:

- search by product name
- search by category
- status filter
- results summary
- empty state

## Tech Stack

Current stack:

- React
- TypeScript
- Vite
- npm
- ESLint
- Git / GitHub

Planned later:

- Playwright
- GitHub Actions
- API Testing
- AI-assisted testing documentation
- LLM Evaluation checklist

## Run Locally

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Local Verification

This project includes a reusable local verification script.

Run the full local verification:

```bash
npm run verify:local
```

Run verification with expected files for a specific step:

```bash
npm run verify:local -- --expected src/App.tsx src/App.css
```

The script generates local reports inside:

```text
.verification/
```

The latest report is available locally at:

```text
.verification/latest.md
```

Verification reports are intentionally ignored by Git.

## Quality Workflow

The current workflow follows this pattern:

```text
Scope → GitHub Issue → Implementation → Local Verification → Commit → Push → Done
```

Before each feature commit, the project should pass:

- scope check
- whitespace check
- `npm run lint`
- `npm run build`

## GitHub Project Workflow

This project uses GitHub Issues and a GitHub Project Board for lightweight project management.

Board columns:

- Backlog
- Ready
- In Progress
- Done

Each feature should have a GitHub Issue before implementation.

## Current Portfolio Evidence

Current evidence available in the repository history:

- base React/Vite setup
- QA dashboard shell
- portfolio README
- login page skeleton
- local verification script
- dashboard page skeleton
- products table skeleton
- products search and filter

This shows a structured engineering workflow suitable for QA Automation / SDET portfolio discussions.

## Roadmap Snapshot

Next planned steps:

1. Update README with current V1 progress
2. Start Playwright setup
3. Add first smoke tests
4. Add UI tests for login, dashboard, and products visibility
5. Add tests for products search/filter behavior
6. Add GitHub Actions CI
7. Expand documentation with AI-assisted QA notes

## Portfolio Focus

This project is designed to support conversations around:

- testability
- automation strategy
- semantic locators
- UI state testing
- local quality gates
- clean Git history
- GitHub-based workflow management
- QA/SDET ownership mindset
