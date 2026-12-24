import { defaultExclude } from "vitest/config";

export default {
  test: {
    globals: true,
    // each test starts oxlint and lints a whole fixture tree
    testTimeout: 30_000,
    // templates-v2/ contains lint fixtures copied from the Solid templates
    // repo, including a *.test.tsx file that is not a test of this package
    exclude: [...defaultExclude, "templates-v2/**"],
  },
};
