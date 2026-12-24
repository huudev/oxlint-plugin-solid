import type { Context, CreateRule, Diagnostic, RuleMeta, Visitor } from "@oxlint/plugins";
import * as eslintUtils from "@eslint-community/eslint-utils";
import type * as T from "./ast";

// These helpers only rely on the ESTree shape and the scope manager, which Oxlint provides, but
// they're typed against `estree`/`eslint`.
export const getStaticValue = eslintUtils.getStaticValue as unknown as (
  node: T.Node,
  initialScope?: T.Scope | null
) => { value: unknown } | null;
export const getPropertyName = eslintUtils.getPropertyName as unknown as (
  node: T.Node,
  initialScope?: T.Scope
) => string | null;
export const getStringIfConstant = eslintUtils.getStringIfConstant as unknown as (
  node: T.Node,
  initialScope?: T.Scope | null
) => string | null;
export const getFunctionHeadLocation = eslintUtils.getFunctionHeadLocation as unknown as (
  node: T.FunctionDeclaration | T.ArrowFunctionExpression,
  sourceCode: T.SourceCode
) => T.SourceLocation;
export const findVariableInScope = eslintUtils.findVariable as unknown as (
  initialScope: T.Scope,
  nameOrNode: string | T.Identifier
) => T.Variable | null;

const isObjectNotArray = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value != null && !Array.isArray(value);

function deepMerge(
  first: Record<string, unknown>,
  second: Record<string, unknown>
): Record<string, unknown> {
  const keys = new Set([...Object.keys(first), ...Object.keys(second)]);
  return Object.fromEntries(
    [...keys].map((key) => {
      const firstValue = first[key];
      const secondValue = second[key];
      if (key in first && key in second) {
        return [
          key,
          isObjectNotArray(firstValue) && isObjectNotArray(secondValue)
            ? deepMerge(firstValue, secondValue)
            : secondValue,
        ];
      }
      return [key, key in first ? firstValue : secondValue];
    })
  );
}

function applyDefault(defaultOptions: readonly unknown[], userOptions: readonly unknown[]) {
  const options = structuredClone(defaultOptions) as unknown[];
  options.forEach((option, i) => {
    const userOption = userOptions?.[i];
    if (userOption !== undefined) {
      options[i] =
        isObjectNotArray(userOption) && isObjectNotArray(option)
          ? deepMerge(option, userOption)
          : userOption;
    }
  });
  return options;
}

type RuleContext<Options extends readonly unknown[], MessageIds extends string> = Omit<
  Context,
  "options" | "report"
> & {
  options: Partial<Options>;
  report(diagnostic: Diagnostic & { messageId: MessageIds }): void;
};

interface RuleDefinition<Options extends readonly unknown[], MessageIds extends string> {
  meta: Omit<RuleMeta, "messages"> & { messages: Record<MessageIds, string> };
  defaultOptions: Options;
  create(context: RuleContext<Options, MessageIds>, options: Options): Visitor;
}

/** Defines an Oxlint rule, merging the user's options into `defaultOptions`. */
export function createRule<Options extends readonly unknown[], MessageIds extends string>({
  create,
  defaultOptions,
  meta,
}: RuleDefinition<Options, MessageIds>): CreateRule {
  return {
    meta,
    create: (context) =>
      create(
        context as unknown as RuleContext<Options, MessageIds>,
        applyDefault(defaultOptions, context.options) as unknown as Options
      ),
  };
}

/** All the helpers need from a rule context. */
export type HasSourceCode = Pick<Context, "sourceCode">;

export const getSourceCode = (context: HasSourceCode) =>
  context.sourceCode as unknown as T.SourceCode;

export const getScope = (context: HasSourceCode, node: T.Node): T.Scope =>
  getSourceCode(context).getScope(node);

export const findVariable = (context: HasSourceCode, node: T.Identifier): T.Variable | null =>
  findVariableInScope(getScope(context, node), node);
