import js from "@eslint/js";
import ts from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default [
  {
    files: ["**/*.mjs"],
    rules: js.configs.recommended.rules,
    languageOptions: {
      globals: { URL: "readonly", document: "readonly", location: "readonly" },
    },
  },
  ...ts.configs.recommended.map((config) => ({
    ...config,
    files: ["**/*.ts", "**/*.astro"],
  })),
  ...astro.configs.recommended,
  {
    files: ["**/*.astro"],
    languageOptions: { parserOptions: { parser: ts.parser } },
  },
  { rules: { "no-empty": ["error", { allowEmptyCatch: true }] } },
];
