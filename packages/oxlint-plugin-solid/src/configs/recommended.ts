import { defineSolidConfig } from "./define";

export default defineSolidConfig({
  rules: {
    // identifier usage is important
    "solid/jsx-no-duplicate-props": "error",
    "solid/jsx-no-undef": "error",
    // replaces the core rule, which can't see the compiler's `ref={el}` assignment
    "no-unassigned-vars": "off",
    "solid/no-unassigned-vars": "error",
    "solid/no-unknown-namespaces": "error",
    // markup the HTML parser silently restructures
    "solid/validate-jsx-nesting": "error",
    // security problems
    "solid/no-innerhtml": "error",
    "solid/jsx-no-script-url": "error",
    // reactivity
    "solid/components-return-once": "warn",
    "solid/no-destructure": "error",
    "solid/prefer-for": "error",
    "solid/reactivity": "warn",
    "solid/event-handlers": "warn",
    // these rules are mostly style suggestions
    "solid/imports": "warn",
    "solid/style-prop": "warn",
    "solid/no-react-deps": "warn",
    "solid/no-react-specific-props": "warn",
    "solid/self-closing-comp": "warn",
    "solid/no-array-handlers": "off",
    // handled by Solid compiler, opt-in style suggestion
    "solid/prefer-show": "off",
    // only necessary for resource-constrained environments
    "solid/no-proxy-apis": "off",
    // deprecated
    "solid/prefer-classlist": "off",
  },
});
