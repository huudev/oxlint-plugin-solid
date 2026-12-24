import { defineSolidConfig } from "./define";
import v2 from "./v2";

// Everything in the v2 config, plus opinionated rules that are valid patterns
// in some apps (e.g. client-only) but hazards in others. Intended for teams
// that want the plugin's strongest opinions.
export default defineSolidConfig({
  settings: v2.settings,
  rules: {
    ...v2.rules,
    // module-scope reactive state is shared across SSR requests
    "solid/no-module-scope-reactive-primitive": "error",
    // side-effectful setup in component bodies belongs in onSettled;
    // warn-level because detection is a heuristic over a known-call list
    "solid/prefer-onSettled-for-side-effects": "warn",
    // restating default prop/option values is noise
    "solid/no-restated-default-options": "error",
    // graduate the class-string heuristic to an error
    "solid/prefer-structured-class": "error",
    // graduate the half-unused signal check to an error
    "solid/no-unused-signal": "error",
  },
});
