import { defineSolidConfig } from "./define";
import recommended from "./recommended";

export default defineSolidConfig({
  rules: {
    ...recommended.rules,
    "solid/jsx-no-undef": ["error", { typescriptEnabled: true }],
    // namespaces taken care of by TS
    "solid/no-unknown-namespaces": "off",
  },
});
