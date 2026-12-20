import nkzw from '@nkzw/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  env: {
    browser: true,
    es2024: true,
    node: true,
  },
  extends: [nkzw],
  ignorePatterns: ['node_modules/**', '.next/**', 'out/**', 'storage/**', 'next-env.d.ts'],
  options: {
    denyWarnings: true,
    reportUnusedDisableDirectives: 'error',
    typeAware: true,
  },
  overrides: [
    {
      // Tailwind and Next config files are CommonJS.
      files: ['*.config.js'],
      rules: {
        '@typescript-eslint/no-require-imports': 'off',
      },
    },
  ],
  rules: {
    // The API routes and the crawler log their progress to the server console on purpose.
    'no-console': 'off',
    // No React Compiler here: the footer year and the random beam animation read Date and Math.random in render on purpose.
    'react/purity': 'off',
    // Effects load client-only state (localStorage, fetched rows); moving that out of effects changes behavior.
    'react/set-state-in-effect': 'off',
    // Style only: it fights small helpers kept next to the code that uses them.
    'unicorn/consistent-function-scoping': 'off',
  },
})
