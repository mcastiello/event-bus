import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig({
  files: ["src/**/*.ts"],
  extends: [js.configs.recommended, tseslint.configs.recommended],
  plugins: { "@stylistic": stylistic },
  rules: {
    "@stylistic/comma-dangle": ["error", "always-multiline"],
    "@stylistic/indent": ["error", 2],
    "@stylistic/quotes": ["error", "double", { avoidEscape: true }],
    "@stylistic/semi": ["error", "always"],
  },
});
