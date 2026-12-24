# Contributing to `@huudev/oxlint-plugin-solid`

Thanks for your interest in improving this project! We welcome questions, bug reports, and feature
requests. Please file an issue before submitting a PR, and fill out applicable details in the chosen
issue template.

> Please see our [Code of Conduct](./CODE_OF_CONDUCT.md) before contributing.

## Development

This project uses `pnpm`. Run `pnpm i` to install dependencies after cloning the repo.

- `pnpm run ci` runs everything CI does: lint, type-check, build, and test.
- `pnpm run docs` regenerates `docs/` and the README's rule table from rule metadata and test cases.
- `pnpm run format` formats the source.

In `packages/oxlint-plugin-solid`, `pnpm test reactivity` runs the tests of a single rule. Every rule
is tested with Oxlint's `RuleTester`, as TSX and as JSX. The tests in `test/` run the `oxlint` binary
against the built package.

### Adding a new rule

1. Create `src/rules/some-name.ts`. [`no-react-specific-props`](./packages/oxlint-plugin-solid/src/rules/no-react-specific-props.ts)
   is a good, brief example.
2. Create `test/rules/some-name.test.ts` with `valid` and `invalid` cases. Be sure to
   `export const cases` so that `scripts/docs.mts` can pick them up.
3. Create `docs/some-name.md` by copying `docs/no-react-specific-props.md`, then run `pnpm run docs`.
4. Add the rule to `src/plugin.ts`, and to the presets in `src/configs/` as appropriate.

## Publishing

See [Releasing](./README.md#releasing).
