# QA Automation Tests

Playwright automation tests in JavaScript, written as part of my SQA
(manual + automation) learning. The suite runs against a small demo
student-portal app bundled in this repo, so every test actually executes
and passes locally — no external site needed.

## What is tested

| File | Coverage |
| --- | --- |
| `login.spec.js` | Valid login redirects to dashboard, invalid password error, empty-field validation, invalid email format |
| `search.spec.js` | Search filters results, case-insensitive search, clearing search restores the full list, no-match empty message |

8 tests total, all passing.

## Tech stack

- [Playwright Test](https://playwright.dev/) (JavaScript)
- Page Object Model (`pages/LoginPage.js`, `pages/StudentsPage.js`)
- Demo app: plain HTML/CSS/JavaScript with a zero-dependency Node server

## Project structure

```
qa-automation-tests/
├── demo-app/
│   ├── index.html        # Login + dashboard student search (test fixture)
│   └── server.js         # Zero-dependency static server (port 4173)
├── pages/
│   ├── LoginPage.js      # Page Object: login screen
│   └── StudentsPage.js   # Page Object: student search
├── login.spec.js
├── search.spec.js
└── playwright.config.js  # baseURL + auto-starts the demo app
```

## How to run

```bash
npm install
npx playwright install chromium   # first time only
npm test                          # headless run
npm run test:headed               # watch the browser
npm run report                    # open the HTML report
```

Playwright starts the demo app automatically (`webServer` in
`playwright.config.js`), so there is nothing else to launch.

Demo login used by the tests: `teacher@test.com` / `correct-password`
(test fixture only, not a real account).

## Concepts learned

- **Page Object Model** — selectors live in one class per screen, so a UI
  change is fixed in one place instead of in every test.
- **Web-first assertions** — `expect(locator).toBeVisible()` /
  `toHaveCount()` auto-wait, which removes flaky fixed sleeps.
- **`beforeEach` hooks** — search tests log in first instead of repeating
  the login steps in every test.
- **Test fixtures** — a bundled demo app makes the suite deterministic and
  runnable offline, unlike testing against a live third-party site.
- **Negative testing** — invalid password, empty fields, malformed email,
  and no-match search are covered alongside the happy paths.

## About

Part of my QA portfolio alongside manual test cases and bug reports in
[qa-test-cases](https://github.com/sohaib3294/qa-test-cases).
Currently learning automation testing (course in progress).
