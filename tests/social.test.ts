import test from "node:test";
import assert from "node:assert/strict";
import {
  candidates,
  eligible,
  madrid,
  shift,
  tracked,
} from "../automation/social/plan";

const now = new Date("2026-12-25T16:00:00Z");
test("social calendar uses Madrid in winter and summer", () => {
  assert.equal(madrid(new Date("2026-12-31T23:15Z")), "2027-01-01");
  assert.equal(madrid(new Date("2026-06-30T22:15Z")), "2026-07-01");
  assert.equal(shift("2026-12-31", 1), "2027-01-01");
  assert.throws(() => shift("2026-02-29", 1));
});
test("no stale agenda, no channel guessed from US rights", () => {
  const free = candidates("2026-12-25", now)[0];
  assert.ok(eligible(free));
  assert.match(free.cards.join(" "), /Eventos 2/);
  assert.doesNotMatch(free.cards.join(" "), /Netflix|Bills/);
  assert.deepEqual(candidates("2026-12-25", new Date("2026-12-30")), []);
});
test("social drafts require sources and reject scores with one publisher", () => {
  const quiz = candidates("2026-12-26", now)[0];
  assert.ok(eligible(quiz));
  assert.equal(eligible({ ...quiz, sourceIds: ["missing"] }), false);
  assert.equal(
    eligible({
      ...quiz,
      cards: ["Final 10-7"],
      sourceIds: ["equipos-nfl-nfl-teams"],
    }),
    false,
  );
  const url = new URL(tracked(quiz, "instagram"));
  assert.equal(url.pathname, "/es/reto");
  assert.equal(url.searchParams.get("utm_campaign"), quiz.key);
});
test("unpublished and future articles cannot be recycled", () => {
  assert.deepEqual(candidates("2026-12-26", now, "no-such-article"), []);
  assert.deepEqual(
    candidates("2026-12-26", new Date("2000-01-01"), "equipos-nfl"),
    [],
  );
});
