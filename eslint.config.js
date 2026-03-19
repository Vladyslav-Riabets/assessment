const js = require('@eslint/js');
const globals = require('globals');
const playwright = require('eslint-plugin-playwright');
const prettierConfig = require('eslint-config-prettier/flat');

const playwrightRecommended = playwright.configs['flat/recommended'];

module.exports = [
  {
    ignores: ['node_modules/**', 'playwright-report/**', 'test-results/**'],
  },
  js.configs.recommended,
  {
    files: ['**/*.js', '**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
  },
  {
    files: ['**/*.cjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
  },
  {
    files: [
      'tests/**/*.js',
      'playwright/**/*.js',
      '**/*.spec.js',
      '**/*.test.js',
    ],
    languageOptions: {
      ...(playwrightRecommended.languageOptions || {}),
      globals: {
        ...globals.node,
        ...(playwrightRecommended.languageOptions?.globals || {}),
      },
    },
    plugins: playwrightRecommended.plugins,
    rules: {
      ...(playwrightRecommended.rules || {}),
      'playwright/no-skipped-test': 'warn',
    },
    ...(playwrightRecommended.settings
      ? { settings: playwrightRecommended.settings }
      : {}),
  },
  prettierConfig,
];
