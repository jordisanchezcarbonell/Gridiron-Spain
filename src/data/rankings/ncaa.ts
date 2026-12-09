import type { Ranking } from "@/types";

// [rank, team, record, previous rank (null = unranked), first-place votes]
// Rank is explicit because the poll can have ties (Week 9 had two teams at No. 20).
// Previous rank is the one in the poll of 29 November (Week 14), which this page never carried.
const AP_WEEK_15: [number, string, string, number | null, number][] = [
  [1, "Georgia", "12-1", 1, 57],
  [2, "Utah", "13-0", 2, 9],
  [3, "Notre Dame", "11-1", 3, 0],
  [4, "Wake Forest", "12-1", 7, 0],
  [5, "Texas", "10-3", 5, 0],
  [6, "Miami (Fla.)", "11-2", 4, 0],
  [7, "Tennessee", "10-2", 6, 0],
  [8, "Indiana", "11-2", 10, 0],
  [9, "Texas Tech", "11-2", 8, 0],
  [10, "BYU", "10-2", 9, 0],
  [11, "Iowa", "10-2", 11, 0],
  [12, "USC", "9-3", 12, 0],
  [13, "Alabama", "9-3", 13, 0],
  [14, "Arizona", "9-3", 14, 0],
  [15, "UCLA", "10-3", 15, 0],
  [16, "Houston", "9-3", 16, 0],
  [17, "Oklahoma", "8-4", 17, 0],
  [18, "Florida", "8-4", 18, 0],
  [19, "Washington", "8-4", 19, 0],
  [20, "Oregon", "8-4", 21, 0],
  [21, "Boise State", "11-2", 23, 0],
  [22, "Ohio State", "8-4", 20, 0],
  [23, "Auburn", "8-4", 25, 0],
  [24, "Ole Miss", "8-4", 24, 0],
  [25, "New Mexico", "11-2", null, 0],
];

export const ncaaRankings: Ranking[] = [
  {
    id: "ap-top-25-2026-week-15",
    slug: "ap-top-25",
    scope: "ncaa",
    kind: "poll",
    title: { es: "AP Top 25 · Semana 15", en: "AP Top 25 · Week 15" },
    description: {
      es: "La encuesta de periodistas de Associated Press publicada el domingo 6 de diciembre de 2026, después de las finales de conferencia y antes del anuncio del cuadro del Playoff. Georgia sigue n.º 1 con 57 votos al primer puesto tras ganar 34-17 a Texas la final de la SEC; Utah, único invicto del país (13-0) tras remontar 34-33 a Texas Tech en la final de la Big 12, es segundo con 9 votos. Wake Forest sube del 7 al 4 al ganar 34-31 a Miami la final de la ACC, y Miami baja del 4 al 6. Indiana, campeón de la Big Ten con un 31-21 a UCLA, pasa del 10 al 8. New Mexico entra en el 25 tras ganar 30-27 a North Dakota State la final de la Mountain West; sale Liberty, que perdió 20-17 con Jacksonville State la final de la Conference USA. La columna de puesto anterior compara con la encuesta del 29 de noviembre.",
      en: "The Associated Press media poll released on Sunday 6 December 2026, after the conference championship games and before the Playoff bracket was announced. Georgia stay No. 1 with 57 first-place votes after beating Texas 34-17 in the SEC title game; Utah, the country's only unbeaten team (13-0) after coming back to beat Texas Tech 34-33 in the Big 12 title game, are second with 9 votes. Wake Forest climb from 7 to 4 after beating Miami 34-31 in the ACC title game, and Miami drop from 4 to 6. Indiana, Big Ten champions with a 31-21 win over UCLA, move from 10 to 8. New Mexico come in at 25 after beating North Dakota State 30-27 in the Mountain West title game; Liberty drop out after losing the Conference USA title game 20-17 to Jacksonville State. The previous-rank column compares with the poll of 29 November.",
    },
    asOf: "2026-12-06",
    competitionId: "ncaa-fbs",
    // AP releases a new poll every Sunday until the national championship game.
    refresh: { everyDays: 8, activeFrom: "2026-08-23", activeUntil: "2027-01-25" },
    groups: [
      {
        entries: AP_WEEK_15.map(([rank, name, record, prev, votes]) => ({
          rank,
          name,
          detail: record,
          previousRank: prev ?? undefined,
          note: prev === null
            ? { es: "Entra en el ranking", en: "New to the ranking" }
            : votes > 0
              ? { es: `${votes} ${votes === 1 ? "voto" : "votos"} al n.º 1`, en: `${votes} first-place ${votes === 1 ? "vote" : "votes"}` }
              : undefined,
        })),
      },
    ],
    sourceIds: ["espn-cfb-rankings-week15-2026", "cbs-ap-poll-week15-2026", "espn-ap-poll-story-week15-2026", "espn-cfb-rankings-week14-2026", "espn-cfb-scoreboard-2026-week-14", "cbs-cfb-scoreboard-2026-week-14"],
    verificationStatus: "verified",
    lastVerifiedAt: "2026-12-09",
  },
];
