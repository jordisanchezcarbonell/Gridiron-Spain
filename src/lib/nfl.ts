import type { LocalizedString, ScheduledGame } from "@/types";

export const madridDay = (instant: Date) =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(instant);

export const dailyIndex = (day: string, count: number) =>
  Math.floor(Date.parse(day + "T00:00:00Z") / 86400000) % count;

export function divisional(winners: number[]) {
  const [best, middle, worst] = [...winners].sort((a, b) => a - b);
  return [
    [1, worst],
    [best, middle],
  ];
}

export const playoffSlug = "playoffs-nfl-2027-calendario-fechas-horarios-espana";
export const bowlSlug = "super-bowl-2027-fecha-horario-espana-donde-verla";

/** Same event length as the calendar feed. */
const GAME_MS = 3.5 * 3600_000;
/** A night of football ends at 08:00: a 02:20 kick-off belongs to the evening before. */
const footballDay = (instant: Date) => madridDay(new Date(instant.getTime() - 8 * 3600_000));

/**
 * True when the sourced Spanish listing says the game costs nothing. Agenda
 * entries must therefore write "gratis" or "en abierto" in `watchInSpain.es`.
 */
export const isFreeInSpain = (game: ScheduledGame) =>
  /gratis|en abierto/i.test(game.watchInSpain?.es ?? "");

/** Free games not yet over: those of tonight, or else the next night that has any. */
export function nextFreeGames(games: ScheduledGame[], now: Date) {
  const free = games
    .filter((g) => isFreeInSpain(g) && Date.parse(g.kickoffUtc) + GAME_MS > now.getTime())
    .sort((a, b) => a.kickoffUtc.localeCompare(b.kickoffUtc));
  const day = free.length ? footballDay(new Date(free[0].kickoffUtc)) : undefined;
  return {
    tonight: day === footballDay(now),
    games: free.filter((g) => footballDay(new Date(g.kickoffUtc)) === day),
  };
}

export type Milestone = {
  id: string;
  /** Inclusive dates (YYYY-MM-DD) in the United States. */
  from: string;
  to: string;
  /** Set once the league has published it; otherwise the event is all-day. */
  kickoffUtc?: string;
  title: LocalizedString;
  text: LocalizedString;
  sourceIds: string[];
};

/** Drops a round's placeholder once the agenda lists a free game played in it. */
export const pendingMilestones = (milestones: Milestone[], freeGames: ScheduledGame[]) =>
  milestones.filter(
    (m) =>
      !freeGames.some((g) => {
        const day = footballDay(new Date(g.kickoffUtc));
        return day >= m.from && day <= m.to;
      }),
  );
