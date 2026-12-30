<<<<<<< HEAD
# OrangeHRM Playwright Automation

UI test automation for the public [OrangeHRM demo](https://opensource-demo.orangehrmlive.com)
using **Playwright (JavaScript)** and the **Page Object Model (POM)**.

## What is covered
| Module         | Tests |
|----------------|-------|
| Login          | valid login, wrong credentials, empty fields, forgot-password link |
| Dashboard      | widgets, sidebar navigation, sidebar search, user name, logout |
| Employee (PIM) | list, record count, add, search, reset, edit screen, delete |

## Project structure
```
.github/workflows/ci.yml   GitHub Actions pipeline
fixtures/baseTest.js       Custom test: injects page objects into tests
pages/                     Page Objects (locators + actions, no assertions)
  basePage.js              Shared parent class
  loginPage.js
  dashboardPage.js
  employeePage.js
tests/                     Test specs (steps + assertions, no locators)
test-data/                 Static test data (users, employees)
utils/dataGenerator.js     Generates unique employee data per run
playwright.config.js       Framework configuration
.env.example               Template for environment variables
```

## Setup
```bash
npm install
npx playwright install chromium
cp .env.example .env        # Windows PowerShell: copy .env.example .env
```

## Run
```bash
npm test                    # headless
npm run test:headed         # watch the browser
npm run test:ui             # Playwright UI mode
npm run test:debug          # step through with the Inspector
npm run report              # open the last HTML report
npx playwright test -g "delete"      # run tests matching a title
```

## Design rules used in this project
- **Page objects** hold locators and user actions. **Specs** hold test steps and `expect()` assertions.
- **No hard-coded waits**: Playwright auto-waits, and `expect()` retries until it passes.
- **Each test creates its own data** (unique names), so tests are independent and re-runnable.
- **Credentials and URL live in `.env`**, not in code.
=======
# Orangehrm-playwright-automation
Automation practise of Orange HRM Demo Website
>>>>>>> fefdd6889fdf38495d1a7094089572422156d5b7
