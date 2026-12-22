import { defineConfig } from "rolldown";

export default defineConfig({
  input: "src/index.ts",
  external: ["@mcastiello/cancellable-promise"],
  platform: "neutral",
  transform: { target: "es2020" },
  output: [
    { file: "dist/index.js", format: "cjs", minify: true },
    { file: "dist/index.modern.mjs", format: "esm", minify: true },
  ],
});
