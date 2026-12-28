# QA Automation Tests

Playwright automation tests in JavaScript, written as part of my SQA
(manual + automation) learning. The suite runs against a small demo
student-portal app bundled in this repo, so every test actually executes
and passes locally — no external site needed.

## What is tested

| File | Coverage |
| --- | --- |
| `login.spec.js` | Valid login redirects to dashboard, invalid password error, empty-field validation, invalid email format, uppercase/spaced email normalization, whitespace-only password, show/hide password toggle (`aria-pressed`), error clears while correcting input |
| `search.spec.js` | Search filters results, case-insensitive search, clearing search restores the full list, no-match empty message, partial match with result count, extra spaces in the query ignored |
| `session.spec.js` | Login session survives a page reload, logout returns to login and clears the password, after logout a reload stays on the login screen |

17 tests total, all passing.

## Demo app behaviour under test

The bundled student portal (`demo-app/`) implements the behaviours a real
login + search screen should have, so the tests check real logic instead
of a static page:

- Email is trimmed and lowercased before comparison; a whitespace-only
  password counts as empty.
- Show/hide password toggle with `aria-pressed` state.
- The login error clears as soon as the user starts fixing the input.
- The session is kept in `sessionStorage`: a reload stays logged in,
  logout ends the session and clears the password field.
- Search normalizes case and repeated spaces, shows a live result count
  (`aria-live`), and renders rows with `textContent` (no `innerHTML`).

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
│   └── StudentsPage.js   # Page Object: student search + logout
├── login.spec.js
├── search.spec.js
├── session.spec.js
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
- **`beforeEach` hooks** — search and session tests log in first instead
  of repeating the login steps in every test.
- **Test fixtures** — a bundled demo app makes the suite deterministic and
  runnable offline, unlike testing against a live third-party site.
- **Negative testing** — invalid password, empty fields, malformed email,
  whitespace-only password, and no-match search are covered alongside the
  happy paths.
- **Session testing** — reload persistence and logout are verified with
  `page.reload()`, including that a logged-out reload cannot sneak back
  into the dashboard.
- **Input normalization** — case and spacing differences in email/search
  input are tested the way real users actually type them.
- **Accessibility state** — the password toggle's `aria-pressed` and the
  result count's `aria-live` region are asserted, not just visual text.

## About

Part of my QA portfolio alongside manual test cases and bug reports in
[qa-test-cases](https://github.com/sohaib3294/qa-test-cases).
Currently learning automation testing (course in progress).
