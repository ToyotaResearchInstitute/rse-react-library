// ESLint 9 flat config — migrated from .eslintrc.json.
//
// The old config extended: eslint:recommended,
// plugin:@typescript-eslint/recommended, plugin:react/recommended,
// plugin:react/jsx-runtime, plugin:react-hooks/recommended,
// plugin:jest-dom/recommended, plugin:storybook/recommended, prettier
// (which only disables formatting rules that conflict with Prettier).
// This file mirrors that setup with each plugin's native flat config.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jestDom from 'eslint-plugin-jest-dom';
import storybook from 'eslint-plugin-storybook';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  // was: "ignorePatterns": ["dist"] — also skip the other gitignored build
  // outputs (the old `--ext ts,tsx` script never linted their .js bundles) and
  // .github/modernize, which is untracked local tooling with its own .gitignore.
  { ignores: ['dist', 'storybook-static', 'coverage', '.github/modernize'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  // was: "env": { "browser": true, "es2021": true }
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.es2021 },
    },
  },
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  // was: "settings": { "react": { "version": "detect" } }
  {
    settings: { react: { version: 'detect' } },
  },
  reactHooks.configs.flat.recommended,
  jestDom.configs['flat/recommended'],
  ...storybook.configs['flat/recommended'],
  {
    rules: {
      // react/prop-types is redundant in this TypeScript-only codebase — types
      // replace runtime propTypes (see the eslint-plugin-react docs) — and it
      // reports false positives on forwardRef generics, where the HTMLAttributes
      // props (className, type, ...) are invisible to the rule.
      'react/prop-types': 'off',
      // New rule in eslint-plugin-storybook 11: it wants story type imports
      // (Meta, StoryObj) from the framework package. Storybook 8.6 only exports
      // those types from the renderer package (@storybook/react) — @storybook/
      // react-vite exports just definePreview + framework config types. The
      // rule's guidance applies to Storybook 9+; revisit after that upgrade.
      'storybook/no-renderer-packages': 'off',
    },
  },
  // must come last: disables rules that conflict with Prettier
  prettier,
);
