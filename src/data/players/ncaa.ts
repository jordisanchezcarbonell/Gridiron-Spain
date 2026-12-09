import type { PlayerSpotlight } from "@/types";

const HEISMAN = ["espn-heisman-odds-2026-12-08", "espn-heisman-finalists-2026", "yahoo-heisman-finalists-2026"];
const BOARD = ["espn-reid-rankings-2027-dec", "br-reid-rankings-2027-dec"];

/**
 * The four Heisman finalists (announced 7 Dec 2026; ceremony 12 Dec) as priced by
 * DraftKings on 8 Dec 2026, via ESPN: NBC Sports published no odds piece that week.
 * ESPN quotes 10-1, 130-1 and 200-1; they are written here in the American format.
 * Odds, not votes. Stats only where ESPN and Yahoo agree: Mensah's passing yards
 * are left out because the sources differ (3,970 and 3,977).
 */
const heisman: [string, string, string, string, string, string][] = [
  // [name, position, school, odds, stats es, stats en]
  ["Jeremiah Smith", "WR", "Ohio State", "-2000", "94 recepciones, 1.572 yardas y 20 touchdowns", "94 catches, 1,572 yards and 20 touchdowns"],
  ["Devon Dampier", "QB", "Utah", "+1000", "3.329 yardas de pase y 45 touchdowns, 33 de pase y 12 de carrera", "3,329 passing yards and 45 touchdowns, 33 passing and 12 rushing"],
  ["Gio Lopez", "QB", "Wake Forest", "+13000", "3.123 yardas de pase y 37 touchdowns, 25 de pase y 12 de carrera", "3,123 passing yards and 37 touchdowns, 25 passing and 12 rushing"],
  ["Darian Mensah", "QB", "Miami (Fla.)", "+20000", "36 pases de touchdown y 4 intercepciones", "36 touchdown passes and 4 interceptions"],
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
  ...heisman.map(([name, position, team, odds, es, en]): PlayerSpotlight => ({
    id: `heisman-2026-${slug(name)}`,
    name,
    position,
    team,
    league: "NCAA FBS",
    group: "ncaa-star",
    note: {
      es: `Finalista del Heisman, que se entrega el 12 de diciembre. Cuota ${odds} en DraftKings (8 dic).${es ? ` Lleva ${es} en 2026.` : ""}`,
      en: `Heisman finalist; the trophy is awarded on 12 December. ${odds} at DraftKings (8 Dec).${en ? ` ${en[0].toUpperCase()}${en.slice(1)} in 2026.` : ""}`,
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
