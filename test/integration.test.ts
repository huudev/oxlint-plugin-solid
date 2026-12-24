import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { expect, test } from "vitest";

// Runs the real `oxlint` binary against the built package, the way a consumer does.
const cwd = import.meta.dirname;
const require = createRequire(import.meta.url);
const oxlintDir = path.dirname(require.resolve("oxlint/package.json"));

interface Report {
  diagnostics: { code: string; message: string; filename: string }[];
  number_of_files: number;
}
const oxlint = (config: string, target: string): Report => {
  const { stdout, stderr } = spawnSync(
    process.execPath,
    [path.join(oxlintDir, "bin/oxlint"), "-c", config, "--format=json", target],
    { cwd, encoding: "utf8" }
  );
  expect(stdout, stderr).toMatch(/^\s*\{/);
  return JSON.parse(stdout);
};

test("recommended: the Solid docs examples lint clean", () => {
  const { diagnostics, number_of_files } = oxlint("recommended.config.ts", "valid");
  expect(number_of_files).toBeGreaterThan(50);
  expect(diagnostics).toEqual([]);
});

test("recommended: invalid fixtures are reported under the solid/ prefix", () => {
  const { diagnostics } = oxlint("recommended.config.ts", "invalid");
  const found = diagnostics.map((d) => `${path.basename(d.filename)} ${d.code}`);
  expect(found).toContain("jsx-undef.jsx solid(jsx-no-undef)");
  expect(found.some((f) => f.startsWith("reactivity-renaming.jsx"))).toBe(true);
});

test("v2: the Solid 2.0 templates lint clean", () => {
  const { diagnostics, number_of_files } = oxlint("v2.config.ts", "templates-v2");
  expect(number_of_files).toBeGreaterThan(5);
  expect(diagnostics).toEqual([]);
});

test("the package never pulls in ESLint", () => {
  const manifest = JSON.parse(
    readFileSync(require.resolve("@huudev/oxlint-plugin-solid/package.json"), "utf8")
  );
  const deps = { ...manifest.dependencies, ...manifest.peerDependencies };
  // eslint-utils has a required peer dependency on ESLint, so it has to stay bundled
  expect(deps).not.toHaveProperty("eslint");
  expect(deps).not.toHaveProperty("@eslint-community/eslint-utils");
});
