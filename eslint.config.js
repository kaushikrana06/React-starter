// eslint.config.js (ESLint v9 flat config)
import js from "@eslint/js";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  // 1) Ignores
  {
    ignores: ["dist", "coverage", "node_modules"],
  },

  // 2) Base JS recommended
  {
    ...js.configs.recommended,
  },

  // 3) TypeScript (non type-checked for speed)
  ...tseslint.configs.recommended,

  // 4) React + a11y (recommended)
  {
    plugins: {
      react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      import: importPlugin,
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parser: tseslint.parser,
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      // Keep these minimal, add more as your team prefers
      "react/react-in-jsx-scope": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "import/order": [
        "warn",
        {
          "newlines-between": "always",
          "alphabetize": { order: "asc", caseInsensitive: true },
        },
      ],
    },
  }
);
