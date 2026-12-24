import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/configs/{recommended,typescript,v2,v2-strict}.ts"],
  format: "esm",
  platform: "node",
  fixedExtension: false,
  dts: true,
  // `@eslint-community/eslint-utils` is bundled on purpose: it has a required peer dependency on
  // ESLint, which this package must never pull in.
  deps: { onlyBundle: ["@eslint-community/eslint-utils"] },
});
