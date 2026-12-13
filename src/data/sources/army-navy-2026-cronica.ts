import type { Source } from "@/types/common";

const A = "2026-12-13";

/**
 * Sources for Army's 27-24 win over Navy on 12 December 2026.
 *
 * ESPN's game page, box score and recap (the recap carries the AP text) agree
 * on the score, the scoring plays and the stats. Two details differ and the
 * article follows ESPN's play-by-play: Casey Smith's touchdown catch is 66
 * yards there and 65 in the AP text, and the AP text spells Noah Dolbin as
 * "Doblin". The clock times of the scoring plays differ by a few seconds
 * between ESPN and CBS, so the article gives none. No source read states the
 * Commander-in-Chief's Trophy outcome or the date of the Military Bowl.
 */
export const armyNavy2026CronicaSources: Source[] = [
  { id: "espn-army-navy-2026-partido", title: "Army 27-24 Navy (Dec 12, 2026) Final Score", publisher: "ESPN", url: "https://www.espn.com/college-football/game/_/gameId/401862844", publishedAt: "2026-12-12", accessedAt: A, sourceType: "press", notes: { es: "Marcador por cuartos (Navy 7-10-7-0, Army 7-10-0-10), las nueve jugadas de anotación, asistencia de 82.312 espectadores y balances finales: Army 7-5, Navy 5-7.", en: "Score by quarter (Navy 7-10-7-0, Army 7-10-0-10), the nine scoring plays, attendance of 82,312 and final records: Army 7-5, Navy 5-7." } },
  { id: "espn-army-navy-2026-estadisticas", title: "Army 27-24 Navy (Dec 12, 2026) Box Score", publisher: "ESPN", url: "https://www.espn.com/college-football/boxscore/_/gameId/401862844", publishedAt: "2026-12-12", accessedAt: A, sourceType: "press", notes: { es: "Hellums 4 de 4, 68 yardas y 2 TD; Luter 19 carreras y 188 yardas; Army 48 carreras y 285 yardas; Gutierrez 12 de 19, 173 yardas y 3 TD, más 27 carreras y 118 yardas; yardas totales 353-352; cuartos downs 3 de 3 y 2 de 3; una pérdida de Navy y ninguna de Army.", en: "Hellums 4 of 4, 68 yards and 2 TD; Luter 19 carries for 188 yards; Army 48 carries for 285 yards; Gutierrez 12 of 19, 173 yards and 3 TD, plus 27 carries for 118 yards; total yards 353-352; fourth downs 3 of 3 and 2 of 3; one Navy turnover and none for Army." } },
  { id: "ap-army-navy-2026-cronica", title: "Army beats Navy 27-24 in a high-scoring offensive showcase game with 5 touchdown passes", publisher: "The Associated Press (vía ESPN)", url: "https://www.espn.com/college-football/recap/_/gameId/401862844", publishedAt: "2026-12-12", accessedAt: A, sourceType: "press", notes: { es: "Primera victoria de Army sobre Navy desde 2023; Navy pierde por primera vez desde el 31 de octubre tras tres victorias y termina su temporada; Army jugará el Military Bowl contra Virginia Tech en el estadio de Navy, en Annapolis; declaraciones de Jeff Monken y Brian Newberry.", en: "Army's first win over Navy since 2023; Navy lose for the first time since 31 October after three wins and their season is over; Army will play the Military Bowl against Virginia Tech at Navy's stadium in Annapolis; quotes from Jeff Monken and Brian Newberry." } },
  { id: "navysports-army-navy-serie-2026", title: "Army-Navy Schedule", publisher: "Naval Academy Athletics (navysports.com)", url: "https://navysports.com/sports/2026/7/28/army-navy-schedule.aspx", accessedAt: A, sourceType: "club-official", notes: { es: "Fila del 12 de diciembre: «Army, 27-24»; serie de fútbol americano: «Navy, 64-56-7».", en: "12 December row: \"Army, 27-24\"; football series: \"Navy, 64-56-7\"." } },
];
