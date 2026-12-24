import { RuleTester } from "oxlint/plugins-dev";
import type { Rule } from "@oxlint/plugins";

// Vitest provides `describe`/`it` as globals. They're absent when scripts/docs.mts imports these
// files to extract their cases for doc generation.
const { describe, it } = globalThis as any;
const isVitest = typeof describe === "function";
if (isVitest) {
  RuleTester.describe = describe;
  RuleTester.it = it;
  RuleTester.itOnly = it.only;
}

// add `[tsOnly]: true` into a test case to enforce it only runs with TypeScript syntax enabled
export const tsOnly = Symbol("ts only");

const createTester = (lang: "jsx" | "tsx") =>
  new RuleTester({
    // 1-based columns in expected errors, like the upstream suite
    eslintCompat: true,
    languageOptions: { sourceType: "module", parserOptions: { lang } },
  });

type TsOnly = { [tsOnly]?: boolean };
interface Tests {
  valid?: Array<(RuleTester.ValidTestCase & TsOnly) | string>;
  invalid?: Array<RuleTester.InvalidTestCase & TsOnly>;
}

export const run = (name: string, rule: Rule, tests: Tests) => {
  if (!isVitest) return tests;

  const { valid = [], invalid = [] } = tests;
  const isJs = (test: TsOnly | string) => !(typeof test === "object" && test[tsOnly]);

  describe("tsx", () => createTester("tsx").run(name, rule, { valid, invalid }));
  describe("jsx", () =>
    createTester("jsx").run(name, rule, {
      valid: valid.filter(isJs),
      invalid: invalid.filter(isJs),
    }));

  return tests;
};
