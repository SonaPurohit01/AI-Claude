# Playwright TodoMVC Demo

End-to-end test suite for the [TodoMVC](https://demo.playwright.dev/todomvc/) app using Playwright.

## Prerequisites

- Node.js 18+

## Install

```bash
npm install
npx playwright install
```

## Run Tests

**Headed (browser visible):**
```bash
npx playwright test --headed
```

**Headless (default):**
```bash
npx playwright test
```

**Single browser:**
```bash
npx playwright test --project=chromium
```

## View HTML Report

```bash
npx playwright show-report
```

The report opens at `http://localhost:9323` and shows pass/fail results, traces, and screenshots.

## Test Coverage

| Test | Description |
|------|-------------|
| Add single todo | Verifies item appears with unchecked checkbox |
| Add multiple todos | Verifies all items render and count is correct |
| Mark complete | Verifies checkbox state and `completed` CSS class |
| Input cleared | Verifies input empties and refocuses after add |

## Tech Stack

Playwright 1.59 · Node.js · Chromium / Firefox / WebKit
