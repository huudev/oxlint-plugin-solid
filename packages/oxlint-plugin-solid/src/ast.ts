/**
 * The AST types the rules are written against: Oxlint's ESTree types, with the handful of
 * groupings (`Identifier`, `Property`, ...) that oxc's more granular node types split apart.
 */
import type * as Oxlint from "@oxlint/plugins";
import type { ESTree } from "@oxlint/plugins";

export type Node = ESTree.Node;
export type Program = ESTree.Program;
export type Statement = ESTree.Statement;
export type Expression = ESTree.Expression;
export type ExpressionStatement = ESTree.ExpressionStatement;
export type ReturnStatement = ESTree.ReturnStatement;
export type VariableDeclaration = ESTree.VariableDeclaration;
export type VariableDeclarator = ESTree.VariableDeclarator;
export type ImportDeclaration = ESTree.ImportDeclaration;
export type ImportSpecifier = ESTree.ImportSpecifier;
export type CallExpression = ESTree.CallExpression;
export type NewExpression = ESTree.NewExpression;
export type MemberExpression = ESTree.MemberExpression;
export type LogicalExpression = ESTree.LogicalExpression;
export type ConditionalExpression = ESTree.ConditionalExpression;
export type AssignmentExpression = ESTree.AssignmentExpression;
export type AwaitExpression = ESTree.AwaitExpression;
export type ArrowFunctionExpression = ESTree.ArrowFunctionExpression;
export type TaggedTemplateExpression = ESTree.TaggedTemplateExpression;
export type ObjectExpression = ESTree.ObjectExpression;
export type ObjectPattern = ESTree.ObjectPattern;
export type StringLiteral = ESTree.StringLiteral;
export type JSXElement = ESTree.JSXElement;
export type JSXFragment = ESTree.JSXFragment;
export type JSXOpeningElement = ESTree.JSXOpeningElement;
export type JSXAttribute = ESTree.JSXAttribute;
export type JSXSpreadAttribute = ESTree.JSXSpreadAttribute;
export type JSXExpressionContainer = ESTree.JSXExpressionContainer;
export type JSXIdentifier = ESTree.JSXIdentifier;
export type JSXNamespacedName = ESTree.JSXNamespacedName;
export type JSXChild = ESTree.JSXChild;
export type JSXTagNameExpression = ESTree.JSXElementName;
export type CallExpressionArgument = ESTree.Argument;
export type BindingName = ESTree.BindingPattern;

export type Identifier = Extract<Node, { type: "Identifier" }>;
export type Literal = Extract<Node, { type: "Literal" }>;
export type Property = Extract<Node, { type: "Property" }>;
export type RestElement = Extract<Node, { type: "RestElement" }>;
/** Function declarations and function expressions share a node type in oxc. */
export type FunctionDeclaration = ESTree.Function;
export type FunctionExpression = ESTree.Function;

export type { Comment, Location as SourceLocation } from "@oxlint/plugins";

/**
 * Oxlint types `Definition` as one interface with a generic `node`. These are the same objects,
 * typed so that checking `def.type` narrows `def.node`.
 */
export type Definition = Omit<Oxlint.Definition, "type" | "node"> &
  (
    | { type: "Variable"; node: VariableDeclarator; parent: VariableDeclaration }
    | { type: Exclude<Oxlint.DefinitionType, "Variable">; node: Node }
  );
export interface Variable extends Omit<Oxlint.Variable, "scope" | "references" | "defs"> {
  scope: Scope;
  references: Reference[];
  defs: Definition[];
}
export interface Reference extends Omit<Oxlint.Reference, "from" | "resolved"> {
  from: Scope;
  resolved: Variable | null;
}
export interface Scope
  extends Omit<
    Oxlint.Scope,
    "upper" | "childScopes" | "variableScope" | "variables" | "set" | "references" | "through"
  > {
  upper: Scope | null;
  childScopes: Scope[];
  variableScope: Scope;
  variables: Variable[];
  set: Map<string, Variable>;
  references: Reference[];
  through: Reference[];
}
export type SourceCode = Omit<
  Oxlint.SourceCode,
  "scopeManager" | "getScope" | "getDeclaredVariables"
> & {
  scopeManager: {
    scopes: Scope[];
    acquire(node: Node, inner?: boolean): Scope | null;
    getDeclaredVariables(node: Node): Variable[];
  };
  getScope(node: Node): Scope;
  getDeclaredVariables(node: Node): Variable[];
};
