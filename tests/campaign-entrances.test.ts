import test from "node:test";
import assert from "node:assert/strict";
import { campaignRewrites, localizedRewrites } from "../src/lib/i18n/route-rules";

test("/tt serves the home page of each locale under its own path", () => {
  assert.deepEqual(campaignRewrites(), [{ source: "/:lang(es|en)/tt", destination: "/:lang" }]);
});

test("a campaign entrance never shadows a real section", () => {
  const taken = new Set(localizedRewrites().map((rule) => rule.source.split("/")[2]));
  for (const rule of campaignRewrites()) assert.equal(taken.has(rule.source.split("/")[2]), false);
});
