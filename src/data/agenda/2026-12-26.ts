import type { AgendaWeek, ScheduledGame } from "@/types";

const nfl = ["nfl-reg16-2026", "espn-nfl-schedule-2026-week-16", "cbs-nfl-schedule-2026-week-16"];
const netflix = "netflix-directos-espana-2026";
const mediaset = "mediaset-nfl-w16-2026";
const cuatro = "cuatro-directo-w16-2026";
const cayo = "cayotv-browns-ravens-2026";

/** Built early, on 21 December, because the week starts on Christmas Eve. Re-checked on 24 December (ESPN, CayoTV, Netflix): no changes, US networks added. */
const games: ScheduledGame[] = [
  { id: "nfl-2026-w16-texans-eagles", competitionId: "nfl", kickoffUtc: "2026-12-25T01:15:00Z", away: "Houston Texans", home: "Philadelphia Eagles", usTv: "Prime Video", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-packers-bears", competitionId: "nfl", kickoffUtc: "2026-12-25T18:00:00Z", away: "Green Bay Packers", home: "Chicago Bears", usTv: "Netflix", watchInSpain: { es: "En directo en Netflix, en español e inglés.", en: "Live on Netflix, in Spanish and English." }, sourceIds: [...nfl, netflix, "netflix-packers-bears-2026"], verificationStatus: "verified" },
  { id: "nfl-2026-w16-bills-broncos", competitionId: "nfl", kickoffUtc: "2026-12-25T21:30:00Z", away: "Buffalo Bills", home: "Denver Broncos", usTv: "Netflix", featured: true, watchInSpain: { es: "En directo en Netflix, en español e inglés.", en: "Live on Netflix, in Spanish and English." }, sourceIds: [...nfl, netflix, "netflix-bills-broncos-2026"], verificationStatus: "verified" },
  { id: "nfl-2026-w16-rams-seahawks", competitionId: "nfl", kickoffUtc: "2026-12-26T01:15:00Z", away: "Los Angeles Rams", home: "Seattle Seahawks", usTv: "FOX", featured: true, sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-bengals-colts", competitionId: "nfl", kickoffUtc: "2026-12-26T21:30:00Z", away: "Cincinnati Bengals", home: "Indianapolis Colts", usTv: "NFL Network", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-commanders-vikings", competitionId: "nfl", kickoffUtc: "2026-12-27T01:00:00Z", away: "Washington Commanders", home: "Minnesota Vikings", usTv: "NFL Network", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-buccaneers-falcons", competitionId: "nfl", kickoffUtc: "2026-12-27T18:00:00Z", away: "Tampa Bay Buccaneers", home: "Atlanta Falcons", usTv: "CBS", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-chargers-dolphins", competitionId: "nfl", kickoffUtc: "2026-12-27T18:00:00Z", away: "Los Angeles Chargers", home: "Miami Dolphins", usTv: "FOX", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-cardinals-saints", competitionId: "nfl", kickoffUtc: "2026-12-27T18:00:00Z", away: "Arizona Cardinals", home: "New Orleans Saints", usTv: "FOX", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-patriots-jets", competitionId: "nfl", kickoffUtc: "2026-12-27T18:00:00Z", away: "New England Patriots", home: "New York Jets", usTv: "CBS", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-panthers-steelers", competitionId: "nfl", kickoffUtc: "2026-12-27T18:00:00Z", away: "Carolina Panthers", home: "Pittsburgh Steelers", usTv: "FOX", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-browns-ravens", competitionId: "nfl", kickoffUtc: "2026-12-27T18:00:00Z", away: "Cleveland Browns", home: "Baltimore Ravens", usTv: "CBS", featured: true, watchInSpain: { es: "Gratis en YouTube con CayoTV desde las 18:45 (hora peninsular).", en: "Free on CayoTV’s YouTube channel from 18:45 mainland Spain time." }, sourceIds: [...nfl, cayo], verificationStatus: "verified" },
  { id: "nfl-2026-w16-titans-raiders", competitionId: "nfl", kickoffUtc: "2026-12-27T21:05:00Z", away: "Tennessee Titans", home: "Las Vegas Raiders", usTv: "FOX", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w16-49ers-chiefs", competitionId: "nfl", kickoffUtc: "2026-12-27T21:25:00Z", away: "San Francisco 49ers", home: "Kansas City Chiefs", usTv: "CBS", watchInSpain: { es: "Mediaset Infinity (Eventos 2) en abierto. Previa a las 22:10.", en: "Free on Mediaset Infinity (Eventos 2). Coverage starts at 22:10." }, sourceIds: [...nfl, mediaset], verificationStatus: "verified" },
  { id: "nfl-2026-w16-jaguars-cowboys", competitionId: "nfl", kickoffUtc: "2026-12-28T01:20:00Z", away: "Jacksonville Jaguars", home: "Dallas Cowboys", usTv: "NBC", watchInSpain: { es: "En abierto en Cuatro. Previa a las 02:05 del lunes.", en: "Free on Cuatro. Coverage starts at 02:05 on Monday." }, sourceIds: [...nfl, mediaset, cuatro], verificationStatus: "verified" },
  { id: "nfl-2026-w16-giants-lions", competitionId: "nfl", kickoffUtc: "2026-12-29T01:15:00Z", away: "New York Giants", home: "Detroit Lions", usTv: "ESPN/ABC", sourceIds: [...nfl], verificationStatus: "verified" },
];

export const agenda20261226: AgendaWeek = {
  id: "2026-12-26",
  from: "2026-12-25",
  to: "2026-12-29",
  title: { es: "Qué ver en Navidad: Bills–Broncos y Packers–Bears, en Netflix", en: "What to watch at Christmas: Bills–Broncos and Packers–Bears on Netflix" },
  intro: {
    es: "La NFL juega en Nochebuena y en Navidad. El viernes 25 hay dos partidos a buena hora en la Península, los dos en Netflix: Packers–Bears a las 19:00 y Bills–Broncos a las 22:30. El domingo se pueden ver gratis Browns–Ravens en CayoTV y 49ers–Chiefs en Mediaset Infinity. Ya de madrugada, Cuatro ofrece Jaguars–Cowboys.",
    en: "The NFL plays on Christmas Eve and Christmas Day. On Friday 25 two games kick off at a good time in mainland Spain, both on Netflix: Packers–Bears at 19:00 and Bills–Broncos at 22:30. Sunday’s free games are Browns–Ravens on CayoTV and 49ers–Chiefs on Mediaset Infinity, followed by Jaguars–Cowboys on Cuatro early on Monday.",
  },
  howToWatch: [
    { competitionId: "nfl", text: { es: "Packers–Bears y Bills–Broncos en Netflix, incluidos en todos los planes. En abierto, Browns–Ravens en CayoTV (YouTube), 49ers–Chiefs en Mediaset Infinity (Eventos 2) y Jaguars–Cowboys en Cuatro. Todos los partidos en NFL Game Pass a través de DAZN.", en: "Packers–Bears and Bills–Broncos are on Netflix, included in every plan. Watch Browns–Ravens for free on CayoTV (YouTube), 49ers–Chiefs on Mediaset Infinity (Eventos 2) and Jaguars–Cowboys on Cuatro. Every game is on NFL Game Pass through DAZN." }, sourceIds: [netflix, cayo, mediaset, cuatro, "nfl-ways-to-watch-spain-2026", "dazn-nfl-game-pass-2026"] },
  ],
  games,
  sourceIds: [...nfl, "netflix-packers-bears-2026", "netflix-bills-broncos-2026", netflix, cayo, mediaset, cuatro, "nfl-ways-to-watch-spain-2026", "dazn-nfl-game-pass-2026"],
  lastVerifiedAt: "2026-12-25",
};
