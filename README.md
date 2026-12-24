# Solid Oxlint Plugin

[![CI](https://github.com/huudev/oxlint-plugin-solid/actions/workflows/ci.yml/badge.svg)](https://github.com/huudev/oxlint-plugin-solid/actions/workflows/ci.yml)

[Solid](https://www.solidjs.com/)-specific linting rules for [Oxlint](https://oxc.rs/docs/guide/usage/linter).
This is a fork of [`eslint-plugin-solid`](https://github.com/solidjs/eslint-plugin-solid) 0.20.1,
converted to Oxlint: the rules are typed against oxc's AST, tested with Oxlint's `RuleTester`, and
ESLint is neither required nor supported. It supports both Solid 1.x and 2.0 APIs.

## Installation

The simplest way is the tarball attached to each
[release](https://github.com/huudev/oxlint-plugin-solid/releases). It needs no authentication, so it
also works in CI and on hosts like Cloudflare Pages:

```sh
pnpm add -D oxlint https://github.com/huudev/oxlint-plugin-solid/releases/download/v0.21.0/oxlint-plugin-solid.tgz
```

The same package is published to GitHub Packages as `@huudev/oxlint-plugin-solid`. **GitHub's npm
registry requires a token even for public packages**, so every machine that installs it, CI
included, needs a token with the `read:packages` scope:

```ini
# .npmrc
@huudev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

Requires Node.js 22+ (22.18+ to use `oxlint.config.ts`).

## Configuration

### With a preset

Presets are Oxlint config objects, to be extended from `oxlint.config.ts`:

```ts
import solid from "@huudev/oxlint-plugin-solid/configs/typescript";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [solid],
});
```

| Preset | Use it for |
| :--- | :--- |
| `configs/recommended` | Solid 1.x, JavaScript |
| `configs/typescript` | Solid 1.x, TypeScript. Turns off what overlaps with type checking. |
| `configs/v2` | Solid 2.0. Sets `settings.solid.version` to `2` and enables the 2.0 rules. |
| `configs/v2-strict` | `v2` plus the most opinionated rules. |

### Without a preset

In `.oxlintrc.json`, load the plugin and pick the rules:

```json
{
  "jsPlugins": ["@huudev/oxlint-plugin-solid"],
  "rules": {
    "solid/reactivity": "warn",
    "solid/no-destructure": "error",
    "solid/jsx-no-undef": ["error", { "typescriptEnabled": true }]
  }
}
```

### Settings

- `settings.solid.version`: set to `2` to switch the version-aware rules (`reactivity`, `imports`,
  `no-unknown-namespaces`, `event-handlers`, `jsx-no-undef`) to strict Solid 2.0 semantics.
- `settings.solid.moduleSources`: module names (exact) that re-export Solid's primitives, such as a
  custom renderer, so that import-gated rules recognize them.

## Differences from `eslint-plugin-solid`

- `solid/jsx-uses-vars` is gone. It told ESLint's `no-unused-vars` which variables JSX uses, but
  Oxlint's `no-unused-vars` is native and can't receive that from a JS plugin. It understands
  `<Component />` by itself, but **reports variables that are only used as directives
  (`use:directive`)**. Add an `oxlint-disable-next-line no-unused-vars` comment for those.
- Presets are Oxlint configs, not ESLint flat configs.
- `eslint-solid-standalone` (ESLint bundled for the browser) is gone.

## Rules

✔: Enabled in the `recommended` configuration.

🔧: Fixable with `oxlint --fix`.

<!-- doc-gen RULES -->
| ✔ | 🔧 | Rule | Description |
| :---: | :---: | :--- | :--- |
|  | 🔧 | [solid/action-yield-after-await](/packages/oxlint-plugin-solid/docs/action-yield-after-await.md) | Require a bare yield after await in Solid action generators. |
| ✔ | 🔧 | [solid/components-return-once](/packages/oxlint-plugin-solid/docs/components-return-once.md) | Disallow early returns in components. Solid components only run once, and so conditionals should be inside JSX. |
| ✔ | 🔧 | [solid/event-handlers](/packages/oxlint-plugin-solid/docs/event-handlers.md) | Enforce naming DOM element event handlers consistently and prevent Solid's analysis from misunderstanding whether a prop should be an event handler. |
| ✔ | 🔧 | [solid/imports](/packages/oxlint-plugin-solid/docs/imports.md) | Enforce consistent imports from "solid-js", "solid-js/web", and "solid-js/store". |
| ✔ |  | [solid/jsx-no-duplicate-props](/packages/oxlint-plugin-solid/docs/jsx-no-duplicate-props.md) | Disallow passing the same prop twice in JSX. |
| ✔ |  | [solid/jsx-no-script-url](/packages/oxlint-plugin-solid/docs/jsx-no-script-url.md) | Disallow javascript: URLs. |
| ✔ | 🔧 | [solid/jsx-no-undef](/packages/oxlint-plugin-solid/docs/jsx-no-undef.md) | Disallow references to undefined variables in JSX. Handles custom directives. |
|  |  | [solid/no-accessor-as-prop](/packages/oxlint-plugin-solid/docs/no-accessor-as-prop.md) | Disallow passing uncalled signal accessors or other functions as value-typed DOM element attributes. |
| ✔ |  | [solid/no-array-handlers](/packages/oxlint-plugin-solid/docs/no-array-handlers.md) | Disallow usage of type-unsafe event handlers. |
|  | 🔧 | [solid/no-boolean-enumerated-attribute](/packages/oxlint-plugin-solid/docs/no-boolean-enumerated-attribute.md) | Disallow boolean values on enumerated attributes like draggable and tristate aria-*, which take string tokens — a boolean false removes the attribute instead of writing "false". |
|  |  | [solid/no-browser-globals-in-server-function](/packages/oxlint-plugin-solid/docs/no-browser-globals-in-server-function.md) | Disallow browser-only globals inside server functions, which run exclusively on the server. |
| ✔ | 🔧 | [solid/no-destructure](/packages/oxlint-plugin-solid/docs/no-destructure.md) | Disallow destructuring props. In Solid, props must be used with property accesses (`props.foo`) to preserve reactivity. This rule only tracks destructuring in the parameter list. |
| ✔ | 🔧 | [solid/no-innerhtml](/packages/oxlint-plugin-solid/docs/no-innerhtml.md) | Disallow usage of the innerHTML attribute, which can often lead to security vulnerabilities. |
|  |  | [solid/no-invalid-server-capture](/packages/oxlint-plugin-solid/docs/no-invalid-server-capture.md) | Disallow server functions from capturing variables in enclosing non-module scopes, mirroring the compiler's build-time validation. |
|  |  | [solid/no-module-scope-reactive-primitive](/packages/oxlint-plugin-solid/docs/no-module-scope-reactive-primitive.md) | Disallow reactive primitives at module scope, where state is shared across SSR requests. |
| ✔ |  | [solid/no-proxy-apis](/packages/oxlint-plugin-solid/docs/no-proxy-apis.md) | Disallow usage of APIs that use ES6 Proxies, only to target environments that don't support them. |
| ✔ | 🔧 | [solid/no-react-deps](/packages/oxlint-plugin-solid/docs/no-react-deps.md) | Disallow usage of dependency arrays in `createEffect` and `createMemo`. |
| ✔ | 🔧 | [solid/no-react-specific-props](/packages/oxlint-plugin-solid/docs/no-react-specific-props.md) | Disallow usage of React-specific `className`/`htmlFor` props, which were deprecated in v1.4.0. |
|  | 🔧 | [solid/no-restated-default-options](/packages/oxlint-plugin-solid/docs/no-restated-default-options.md) | Disallow restating a prop or option value that is already the default. |
|  |  | [solid/no-single-arg-create-effect](/packages/oxlint-plugin-solid/docs/no-single-arg-create-effect.md) | Require the two-argument `createEffect(compute, effect)` form used by Solid 2.0. |
|  |  | [solid/no-store-mutation-outside-setter](/packages/oxlint-plugin-solid/docs/no-store-mutation-outside-setter.md) | Disallow mutating a store's read proxy; store state changes only through the setter's mutable draft. |
| ✔ |  | [solid/no-unassigned-vars](/packages/oxlint-plugin-solid/docs/no-unassigned-vars.md) | Disallow `let` and `var` variables that are read but never assigned, counting `ref={el}` as an assignment. Replaces ESLint's `no-unassigned-vars`. |
| ✔ |  | [solid/no-unknown-namespaces](/packages/oxlint-plugin-solid/docs/no-unknown-namespaces.md) | Enforce using only Solid-specific namespaced attribute names (i.e. `'on:'` in `<div on:click={...} />`). |
|  |  | [solid/no-unused-signal](/packages/oxlint-plugin-solid/docs/no-unused-signal.md) | Disallow signals that are never written (use a plain value) or never read (dead state). |
|  |  | [solid/no-write-in-pure-computation](/packages/oxlint-plugin-solid/docs/no-write-in-pure-computation.md) | Disallow writing signals or stores inside `createMemo`, the compute half of `createEffect`, or a component body, which are pure owned scopes. |
| ✔ | 🔧 | [solid/prefer-classlist](/packages/oxlint-plugin-solid/docs/prefer-classlist.md) | Enforce using the classlist prop over importing a classnames helper. The classlist prop accepts an object `{ [class: string]: boolean }` just like classnames. |
| ✔ | 🔧 | [solid/prefer-for](/packages/oxlint-plugin-solid/docs/prefer-for.md) | Enforce using Solid's `<For />` component for mapping an array to JSX elements. |
|  |  | [solid/prefer-onSettled-for-side-effects](/packages/oxlint-plugin-solid/docs/prefer-onSettled-for-side-effects.md) | Enforce running side-effectful setup (timers, global listeners, observers) inside `onSettled` instead of the component body. |
| ✔ | 🔧 | [solid/prefer-show](/packages/oxlint-plugin-solid/docs/prefer-show.md) | Enforce using Solid's `<Show />` component for conditionally showing content. Solid's compiler covers this case, so it's a stylistic rule only. |
|  |  | [solid/prefer-structured-class](/packages/oxlint-plugin-solid/docs/prefer-structured-class.md) | Enforce using the structured array/object forms of the `class` prop over manually-built class strings. |
| ✔ |  | [solid/reactivity](/packages/oxlint-plugin-solid/docs/reactivity.md) | Enforce that reactivity (props, signals, memos, etc.) is properly used, so changes in those values will be tracked and update the view as expected. |
|  | 🔧 | [solid/removed-api](/packages/oxlint-plugin-solid/docs/removed-api.md) | Disallow Solid 1.x APIs that were removed or renamed in Solid 2.0, with migration guidance. |
|  | 🔧 | [solid/require-async-server-function](/packages/oxlint-plugin-solid/docs/require-async-server-function.md) | Require server functions to be async, matching their client-side contract. |
| ✔ | 🔧 | [solid/self-closing-comp](/packages/oxlint-plugin-solid/docs/self-closing-comp.md) | Disallow extra closing tags for components without children. |
| ✔ | 🔧 | [solid/style-prop](/packages/oxlint-plugin-solid/docs/style-prop.md) | Require CSS properties in the `style` prop to be valid and kebab-cased (ex. 'font-size'), not camel-cased (ex. 'fontSize') like in React, and that property values with dimensions are strings, not numbers with implicit 'px' units. |
|  |  | [solid/valid-use-server](/packages/oxlint-plugin-solid/docs/valid-use-server.md) | Enforce that "use server" directives are placed where the compiler honors them, and that module-level directive files export working server functions. |
| ✔ |  | [solid/validate-jsx-nesting](/packages/oxlint-plugin-solid/docs/validate-jsx-nesting.md) | Disallow HTML nesting the browser refuses to keep, like `<p><div /></p>`, which silently renders a different DOM than the JSX describes. |
<!-- end-doc-gen -->

## Troubleshooting

There may be times where you know better than a rule and want to ignore a warning. To do that, add a
comment like the following (`eslint-disable-next-line` works too):

```jsx
// oxlint-disable-next-line solid/reactivity
const [editedValue, setEditedValue] = createSignal(props.value);
```

There may also be times where a rule correctly warns about a subtle problem, even if it looks like a
false positive at first. With `solid/reactivity`, please look at the
[reactivity docs](/packages/oxlint-plugin-solid/docs/reactivity.md#troubleshooting) before disabling
the rule.

## Releasing

Bump `version` in `packages/oxlint-plugin-solid/package.json`, commit, and push a matching `vX.Y.Z`
tag. The [release workflow](/.github/workflows/release.yml) tests the package, publishes it to GitHub
Packages, and attaches the tarball to a GitHub release.
