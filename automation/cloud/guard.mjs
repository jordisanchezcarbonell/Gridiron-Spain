// Treat model output as untrusted. Only allow literal editorial data modules.
import ts from "typescript";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { posix } from "node:path";

function check(ok, label) {
  if (!ok) throw Error("Cambio editorial rechazado: " + label);
}
function literal(n) {
  if (ts.isStringLiteralLike(n))
    return !/^(?:javascript|data|file):/i.test(n.text.trim());
  if (
    ts.isNumericLiteral(n) ||
    ts.isIdentifier(n) ||
    [
      ts.SyntaxKind.TrueKeyword,
      ts.SyntaxKind.FalseKeyword,
      ts.SyntaxKind.NullKeyword,
    ].includes(n.kind)
  )
    return true;
  if (ts.isTemplateExpression(n))
    return n.templateSpans.every((s) => ts.isIdentifier(s.expression));
  if (ts.isAsExpression(n) || ts.isSatisfiesExpression(n))
    return literal(n.expression);
  if (ts.isSpreadElement(n) || ts.isSpreadAssignment(n))
    return ts.isIdentifier(n.expression);
  if (ts.isArrayLiteralExpression(n)) return n.elements.every(literal);
  if (ts.isObjectLiteralExpression(n))
    return n.properties.every((p) =>
      ts.isSpreadAssignment(p)
        ? literal(p)
        : ts.isShorthandPropertyAssignment(p)
          ? !p.objectAssignmentInitializer
          : ts.isPropertyAssignment(p) &&
            (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) &&
            p.name.text !== "__proto__" &&
            literal(p.initializer),
    );
  return false;
}
export function validate(file, text) {
  check(/^src\/data\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.ts$/.test(file), file);
  const tree = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  check(
    !tree.parseDiagnostics.length &&
      !/@ts-(?:ignore|nocheck)|<reference\s/i.test(text),
    file,
  );
  for (const n of tree.statements) {
    if (ts.isImportDeclaration(n)) {
      const spec = n.moduleSpecifier.text;
      check(
        n.importClause &&
          ((n.importClause.isTypeOnly && /^@\/types(\/common)?$/.test(spec)) ||
            (/^\.\/[a-z0-9-]+$/.test(spec) &&
              posix.normalize(spec) !== "index")),
        file,
      );
    } else {
      check(
        ts.isVariableStatement(n) &&
          n.declarationList.flags & ts.NodeFlags.Const &&
          n.declarationList.declarations.every(
            (d) =>
              ts.isIdentifier(d.name) &&
              d.initializer &&
              literal(d.initializer),
          ),
        file,
      );
    }
  }
}

if (process.argv[1]?.endsWith("/guard.mjs")) {
  const git = (...args) =>
    execFileSync("git", args, { encoding: "utf8" }).trim();
  const files = git("diff", "--cached", "--name-only", "--no-renames").split(
    "\n",
  );
  check(files.length <= 30, "demasiados archivos");
  for (const file of files) {
    check(/^100644 /.test(git("ls-files", "-s", "--", file)), file);
    validate(file, readFileSync(file, "utf8"));
  }
}
