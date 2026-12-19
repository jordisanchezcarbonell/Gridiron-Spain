import test from "node:test";
import assert from "node:assert/strict";
import { href, translatePathname } from "../src/lib/i18n/routes";
import { localizedRewrites } from "../src/lib/i18n/route-rules";
import { dailyIndex, divisional, madridDay } from "../src/lib/nfl";
import { questions, results, bowl } from "../src/data/nfl-hub";
import { sources } from "../src/data/sources";
import { articles } from "../src/data/articles";

test("TikTok keeps its own path and language switch", () => {
  assert.equal(href("es", "tiktok"), "/es/tt");
  assert.equal(translatePathname("/es/tt", "en"), "/en/tt");
  assert.ok(!localizedRewrites().some((rule) => rule.source.endsWith("/tt")));
  assert.equal(translatePathname("/es/nfl-hoy", "en"), "/en/nfl-today");
});
test("Madrid dates rotate the challenge across midnight and summer time", () => {
  assert.equal(madridDay(new Date("2026-12-19T23:00Z")), "2026-12-20");
  assert.equal(madridDay(new Date("2026-06-01T22:00Z")), "2026-06-02");
  assert.equal(madridDay(new Date(bowl.kickoff)), "2027-02-15");
  assert.notEqual(dailyIndex("2026-12-19", questions.length), dailyIndex("2026-12-20", questions.length));
});
test("NFL reseeds the wild card winners before divisional games", () => {
  assert.deepEqual(divisional([7, 3, 5]), [
    [1, 7],
    [3, 5],
  ]);
  assert.deepEqual(divisional([2, 3, 4]), [
    [1, 4],
    [2, 3],
  ]);
});
test("hub data has registered sources and unambiguous answers", () => {
  for (const item of [...questions, results, bowl])
    for (const id of item.sourceIds)
      assert.ok(
        sources.some((s) => s.id === id && s.url),
        id,
      );
  for (const q of questions) {
    assert.ok(q.choices.includes(q.answer));
    assert.equal(new Set(q.choices).size, 3);
  }
  assert.ok(new Set(results.sourceIds.map((id) => sources.find((s) => s.id === id)?.publisher)).size >= 2);
  assert.ok(
    articles.some(
      (a) =>
        a.slug === results.recap &&
        a.status === "published" &&
        results.sourceIds.every((id) => a.sourceIds.includes(id)),
    ),
  );
});
