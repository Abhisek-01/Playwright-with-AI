# Playwright Automation Framework

This project is a complete test automation framework using Playwright and Node.js. It follows the **Page Object Model (POM)** design pattern for maintainability and reusability.

## 📁 Project Structure

```text
project-root/
├── tests/              # Test files containing the actual tests (e.g., login.spec.js)
├── pages/              # Page Object classes (BasePage.js, LoginPage.js)
├── fixtures/           # Test fixtures and setups
├── utils/              # Reusable helper functions (WaitHelpers, CommonActions)
├── test-data/          # Static test data files (e.g., JSON, CSV files)
├── reports/            # Generated HTML reports after execution
├── playwright.config.js # Main Playwright configuration file
├── package.json        # Node.js project file with scripts and dependencies
├── .env                # Environment variables (do not commit sensitive data)
└── README.md           # Project documentation
```

## 🚀 Prerequisites

- Node.js (v16 or higher)
- npm (Node Package Manager)

## 📦 Installation

1. Install module dependencies:
   ```sh
   npm install
   ```
2. Install Playwright browsers:
   ```sh
   npx playwright install
   ```

## ⚙️ Configuration
The configuration is maintained in `playwright.config.js` and `.env` files. 
Update `.env` to manage test environments like `BASE_URL`, `TEST_USERNAME` and `TEST_PASSWORD`.

## 🏃 Running Tests

The framework provides several npm scripts for running tests:

- **Run all tests (headless default):**
  ```sh
  npm run test
  ```
- **Run tests in UI (headed) mode:**
  ```sh
  npm run test:headed
  ```
- **Run tests only in Chromium:**
  ```sh
  npm run test:chromium
  ```
- **Run tests only in Firefox:**
  ```sh
  npm run test:firefox
  ```
- **Run tests only in WebKit:**
  ```sh
  npm run test:webkit
  ```
- **Show HTML execution report:**
  ```sh
  npm run report
  ```

## 🛠️ Design Patterns & Best Practices

- **Page Object Model (POM):** UI operations are abstracted within the `pages/` directory representing sections of the application interface. Tests call these abstractions.
- **Shared Helpers:** Repeated Playwright operations, such as explicit waits or text/input tasks, are handled dynamically in the `utils/` directory.
- **Data Encapsulation:** Configuration specific constants & secrets are stored in `.env`.
