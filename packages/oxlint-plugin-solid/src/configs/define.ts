type Severity = "off" | "warn" | "error";

export interface SolidConfig {
  jsPlugins: { name: string; specifier: string }[];
  settings?: { solid: { version: number } };
  rules: Record<string, Severity | [Severity, Record<string, unknown>]>;
}

/** An Oxlint config object, for `extends` in `oxlint.config.ts`. */
export const defineSolidConfig = (config: Omit<SolidConfig, "jsPlugins">): SolidConfig => ({
  jsPlugins: [{ name: "solid", specifier: "@huudev/oxlint-plugin-solid" }],
  ...config,
});
