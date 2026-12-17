import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import ts from 'typescript';

describe('Methods', () => {
  it('links each bound method to its own API reference', () => {
    const path = new URL('./methods.ts', import.meta.url);
    const source = ts.createSourceFile(path.pathname, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
    const actual: Record<string, string | undefined> = {};
    const expected: Record<string, string> = {};
    const visit = (node: ts.Node): void => {
      if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        ['bindApiCall', 'bindApiCallWithOptionalArgument'].includes(node.expression.text)
      ) {
        const method = node.arguments[1];
        assert.ok(ts.isStringLiteral(method), `expected a method name at ${node.getText()}`);
        const see = ts.getJSDocTags(node.parent).find((tag) => tag.tagName.text === 'see');
        assert.ok(!(method.text in expected), `duplicate binding for ${method.text}`);
        actual[method.text] = see?.getText().trimEnd();
        expected[method.text] =
          `@see {@link https://docs.slack.dev/reference/methods/${method.text} \`${method.text}\` API reference}.`;
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
    assert.deepStrictEqual(actual, expected);
  });
});
