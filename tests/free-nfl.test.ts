import test from "node:test";
import assert from "node:assert/strict";
import { agendaWeeks } from "../src/data/agenda";
import { freeMilestones } from "../src/data/nfl-hub";
import { sources } from "../src/data/sources";
import { buildCalendar } from "../src/lib/ics";
import { isFreeInSpain, nextFreeGames, pendingMilestones } from "../src/lib/nfl";
import type { ScheduledGame } from "../src/types";

const game = (id: string, kickoffUtc: string, es?: string): ScheduledGame => ({
  id, kickoffUtc, competitionId: "nfl", away: "A", home: "B", sourceIds: [], verificationStatus: "verified",
  ...(es ? { watchInSpain: { es, en: es } } : {}),
});
const ids = (games: ScheduledGame[]) => games.map((g) => g.id);
const week16 = agendaWeeks.find((w) => w.id === "2026-12-26")!.games;

test("free games are the ones whose sourced listing says so, never paid ones", () => {
  assert.ok(isFreeInSpain(game("a", "2027-01-03T18:00:00Z", "En abierto en Cuatro.")));
  assert.ok(!isFreeInSpain(game("b", "2027-01-03T18:00:00Z", "En directo en Netflix.")));
  assert.ok(!isFreeInSpain(game("c", "2027-01-03T18:00:00Z")));
});
test("tonight includes the early hours and drops games that are over", () => {
  const sunday = nextFreeGames(week16, new Date("2026-12-27T11:00:00Z"));
  assert.equal(sunday.tonight, true);
  assert.deepEqual(ids(sunday.games), ["nfl-2026-w16-browns-ravens", "nfl-2026-w16-49ers-chiefs", "nfl-2026-w16-jaguars-cowboys"]);
  const overnight = nextFreeGames(week16, new Date("2026-12-28T02:00:00Z"));
  assert.equal(overnight.tonight, true);
  assert.deepEqual(ids(overnight.games), ["nfl-2026-w16-jaguars-cowboys"]);
  assert.deepEqual(nextFreeGames(week16, new Date("2026-12-28T12:00:00Z")), { tonight: false, games: [] });
});
test("without a free game tonight, the next night is announced as such", () => {
  const next = nextFreeGames([game("x", "2027-01-04T01:20:00Z", "Gratis")], new Date("2027-01-02T12:00:00Z"));
  assert.equal(next.tonight, false);
  assert.deepEqual(ids(next.games), ["x"]);
});
test("a round's placeholder leaves the calendar once a free game is listed", () => {
  const pending = pendingMilestones(freeMilestones, [
    game("mnf", "2027-01-19T01:15:00Z", "Gratis"),
    game("sb", "2027-02-14T23:30:00Z", "Gratis"),
  ]);
  assert.deepEqual(pending.map((m) => m.id), ["divisional", "conference"]);
});
test("the free calendar carries valid events and registered sources", () => {
  for (const m of freeMilestones) for (const id of m.sourceIds) assert.ok(sources.some((s) => s.id === id), id);
  const ics = buildCalendar({
    weeks: [], nationalTeams: [], competitions: [], milestones: freeMilestones, locale: "es",
    calendarName: "a;b", url: "https://example.com", generatedAt: "2026-12-27T00:00:00.000Z",
  });
  assert.match(ics, /X-WR-CALNAME:a\\;b/);
  assert.match(ics, /DTSTART;VALUE=DATE:20270116\r\nDTEND;VALUE=DATE:20270119/);
  assert.match(ics, /DTSTART:20270214T233000Z\r\nDURATION:PT3H30M/);
  assert.equal(ics.match(/BEGIN:VEVENT/g)?.length, freeMilestones.length);
});
