import type { PlayerSpotlight } from "@/types";

const HEISMAN = ["ncaa-heisman-2026", "flm-heisman-2026", "br-heisman-2026", "espn-heisman-finalists-2026", "yahoo-heisman-finalists-2026"];
const BOARD = ["espn-reid-rankings-2027-dec", "br-reid-rankings-2027-dec"];

/**
 * Final result of the 2026 Heisman vote (ceremony of 12 Dec 2026). The winner, the
 * order of the four finalists and Smith's 618 first-place votes are in two sources;
 * NCAA.com's 497-point margin matches Field Level Media's totals for the top two.
 * Lopez's and Mensah's points come from a single source and are left out.
 * Stats only where ESPN and Yahoo agree: Mensah's passing yards are left out
 * because the sources differ (3,970 and 3,977).
 */
const heisman: [string, string, string, string, string, string, string][] = [
  // [name, position, school, result es, result en, stats es, stats en]
  ["Jeremiah Smith", "WR", "Ohio State", "Ganador del Heisman de 2026, con 2.341 puntos y 618 votos de primer puesto.", "Winner of the 2026 Heisman Trophy, with 2,341 points and 618 first-place votes.", "94 recepciones, 1.572 yardas y 20 touchdowns", "94 catches, 1,572 yards and 20 touchdowns"],
  ["Devon Dampier", "QB", "Utah", "Segundo en la votación del Heisman de 2026, con 1.844 puntos.", "Second in the 2026 Heisman vote, with 1,844 points.", "3.329 yardas de pase y 45 touchdowns, 33 de pase y 12 de carrera", "3,329 passing yards and 45 touchdowns, 33 passing and 12 rushing"],
  ["Gio Lopez", "QB", "Wake Forest", "Tercero en la votación del Heisman de 2026.", "Third in the 2026 Heisman vote.", "3.123 yardas de pase y 37 touchdowns, 25 de pase y 12 de carrera", "3,123 passing yards and 37 touchdowns, 25 passing and 12 rushing"],
  ["Darian Mensah", "QB", "Miami (Fla.)", "Cuarto en la votación del Heisman de 2026.", "Fourth in the 2026 Heisman vote.", "36 pases de touchdown y 4 intercepciones", "36 touchdown passes and 4 interceptions"],
];

/** Jordan Reid's ESPN top-50 rankings for the 2027 Draft (updated 2 Dec 2026), top 10. Analyst opinion. */
const board: [string, string, string][] = [
  ["Jeremiah Smith", "WR", "Ohio State"],
  ["Leonard Moore", "CB", "Notre Dame"],
  ["Colin Simmons", "EDGE", "Texas"],
  ["Chris Cole", "LB", "Georgia"],
  ["Drew Mestemaker", "QB", "Oklahoma State"],
  ["Charlie Becker", "WR", "Indiana"],
  ["Xavier Gilliam", "DT", "Tennessee"],
  ["Dylan Stewart", "EDGE", "South Carolina"],
  ["Ellis Robinson IV", "CB", "Georgia"],
  ["Ashton Hampton", "CB", "Clemson"],
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const ncaaPlayers: PlayerSpotlight[] = [
  ...heisman.map(([name, position, team, resultEs, resultEn, es, en]): PlayerSpotlight => ({
    id: `heisman-2026-${slug(name)}`,
    name,
    position,
    team,
    league: "NCAA FBS",
    group: "ncaa-star",
    note: {
      es: `${resultEs} Antes del Playoff suma ${es}.`,
      en: `${resultEn} Before the Playoff: ${en}.`,
    },
    sourceIds: HEISMAN,
    verificationStatus: "partial",
  })),
  ...board.map(([name, position, team], i): PlayerSpotlight => ({
    id: `draft-2027-${slug(name)}`,
    name,
    position,
    team,
    league: "NCAA FBS",
    group: "ncaa-prospect",
    note: {
      es: `N.º ${i + 1} en el ranking de Jordan Reid (ESPN) para el Draft de 2027, actualizado el 2 de diciembre de 2026.`,
      en: `No. ${i + 1} in Jordan Reid's (ESPN) 2027 Draft rankings, updated 2 December 2026.`,
    },
    sourceIds: BOARD,
    verificationStatus: "partial",
  })),
];
