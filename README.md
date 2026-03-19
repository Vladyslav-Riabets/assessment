# Playwright JavaScript Assessment

This repository contains smoke UI tests written with Playwright for a music playlist web application.

The suite checks core user flows:

- search functionality
- adding tracks to the playlist
- validating total playlist duration logic

The project also includes ESLint and Prettier configuration to keep test code consistent and maintainable.

## Tech Stack

- Node.js + npm
- Playwright Test (`@playwright/test`)
- ESLint (flat config)
- Prettier
- dotenv for environment variable loading

## Project Structure

```text
.
|- tests/
|  \- test.spec.js              # Playwright test scenarios
|- utils/
|  \- toSeconds.js              # Helper for duration conversion
|- playwright.config.js         # Playwright configuration
|- eslint.config.js             # ESLint flat configuration
|- .prettierrc.json             # Prettier formatting rules
|- .env.example                 # Environment variables template
\- package.json                # Scripts and dependencies
```

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+ (comes with modern Node.js versions)

## Setup Testing Environment

1. Install dependencies:

```bash
npm install
```

2. Create your environment file from the example:

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

3. Set the target application URL in `.env`:

```env
BASE_URL=https://your-app-url.example
```

4. Install Playwright browser binaries:

```bash
npx playwright install
```

## Run Tests

Run all tests in headless mode:

```bash
npm test
```

Run tests with Playwright UI mode:

```bash
npm run test:ui
```

Open the latest HTML report:

```bash
npm run report
```

## Linting and Formatting

Check lint issues:

```bash
npm run lint
```

Auto-fix lint issues where possible:

```bash
npm run lint:fix
```

Format all files:

```bash
npm run format
```

Check formatting without changing files:

```bash
npm run format:check
```

## Notes

- Playwright config reads environment variables via `dotenv/config`.
- The test suite uses `BASE_URL` from `.env` and navigates from `/` in tests.
- Report and test artifact folders are ignored in lint/format and git where configured.
