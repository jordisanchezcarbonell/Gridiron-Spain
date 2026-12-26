import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validate } from "./guard.mjs";

for (const path of [
  "src/data/agenda/2026-12-26.ts",
  "src/data/agenda/index.ts",
  "src/data/articles/nfl-navidad-2026.ts",
  "src/data/nfl-hub.ts",
]) {
  test(path, () => validate(path, readFileSync(path, "utf8")));
}
test("reject executable data and unrelated files", () => {
  for (const payload of [
    "fetch('a')",
    "{get a(){return 1}}",
    "{[run()]: 3}",
    "\u0060${run()}\u0060",
    "import('node:fs')",
    "{__proto__:foo}",
  ]) {
    assert.throws(() =>
      validate("src/data/file.ts", "export const x = " + payload),
    );
  }
  assert.throws(() => validate("src/lib/other.ts", "export const x = 1"));
  assert.throws(() =>
    validate("src/data/test.ts", "import {x} from 'node:fs'"),
  );
});
