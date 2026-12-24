import { rules } from "./plugin";

// Structural, so the published types don't depend on `@oxlint/plugins`.
interface SolidPlugin {
  meta: { name: string };
  rules: Record<string, { meta?: object; create: (context: any) => object }>;
}

// Oxlint derives the rule prefix from `meta.name`, so rules are always `solid/*`.
const plugin: SolidPlugin = { meta: { name: "solid" }, rules };

export default plugin;
