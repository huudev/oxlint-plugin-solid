import { defineSolidConfig } from "./define";
import recommended from "./recommended";

// The Solid 2.0 config. Sets `settings.solid.version: 2`, which switches
// version-aware rules (reactivity, imports, no-unknown-namespaces,
// event-handlers, jsx-no-undef) into strict 2.0 semantics, and enables the
// 2.0-specific rules. Errors are reserved for near-certain bugs; heuristics
// stay warnings. This is the config the official templates ship.
export default defineSolidConfig({
  settings: { solid: { version: 2 } },
  rules: {
    ...recommended.rules,
    // 1.x APIs that no longer exist; prescriptive migration guidance
    "solid/removed-api": "error",
    // 2.0 requires the split createEffect(compute, effect) form
    "solid/no-single-arg-create-effect": "error",
    // the store read proxy is read-only; mutations go through the setter's draft
    "solid/no-store-mutation-outside-setter": "error",
    // writes inside memos/compute halves create cycles and throw in 2.0 dev
    "solid/no-write-in-pure-computation": "error",
    // signals that are never written (or never read) aren't being used as signals
    "solid/no-unused-signal": "warn",
    // uncalled accessors as DOM attributes render stringified functions
    "solid/no-accessor-as-prop": "error",
    // enumerated attributes (draggable, tristate aria-*) want string tokens;
    // boolean false removes the attribute, a different state than "false"
    "solid/no-boolean-enumerated-attribute": "error",
    // manual class-string building works but defeats granular class toggling
    "solid/prefer-structured-class": "warn",
    // graduated from style to correctness in 2.0: only camelCase `onClick` is
    // an event handler; lowercase forms are literal attributes
    "solid/event-handlers": "error",
    // className/htmlFor pass through as literal attributes the DOM ignores
    "solid/no-react-specific-props": "error",
    // server functions are core in 2.0; misplaced/ignored "use server"
    // directives and broken module-level directive files are silent failures
    "solid/valid-use-server": "error",
    // a sync server function returns T during SSR but Promise<T> on the client
    "solid/require-async-server-function": "error",
    // editor-time mirror of the compiler's closure-capture validation
    "solid/no-invalid-server-capture": "error",
    // server functions never run where browser globals exist
    "solid/no-browser-globals-in-server-function": "error",
    // premise no longer exists in 2.0 (rule also self-gates on version)
    "solid/no-react-deps": "off",
    // anti-advice in 2.0: classList was removed in favor of class objects/arrays
    "solid/prefer-classlist": "off",
  },
});
