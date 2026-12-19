import type { AgendaWeek, ScheduledGame } from "@/types";

const copa = "fefa-final-copa-2026-previa";
const cfp = "fbschedules-cfp-2026-r1";
const nfl = "cbs-nfl-schedule-2026-week-15";
const directo = { es: "En directo en el canal de YouTube de la FEFA.", en: "Live on FEFA’s YouTube channel." };

const games: ScheduledGame[] = [
  { id: "cfp-2026-indiana-byu", competitionId: "ncaa-fbs", kickoffUtc: "2026-12-19T01:00:00Z", away: "Indiana", home: "BYU", usTv: "ESPN", venue: "LaVell Edwards Stadium, Provo", featured: true, sourceIds: [cfp], verificationStatus: "verified" },
  {
    id: "copa-espana-2026-final-badalona", competitionId: "copa-espana", kickoffUtc: "2026-12-19T16:00:00Z",
    away: "Mallorca Voltors", home: "Badalona Dracs", venue: "Municipal de Montigalà, Badalona",
    featured: true, watchInSpain: directo,
    note: {
      es: "Final de la XXXI Copa de España. Los Dracs defienden el título y aspiran a su novena Copa. Los Voltors buscan su primer título nacional.",
      en: "The 31st Copa de España final. Defending champions Dracs are chasing their ninth cup. Voltors are playing for their first national title.",
    },
    sourceIds: [copa], verificationStatus: "verified",
  },
  { id: "cfp-2026-iowa-tennessee", competitionId: "ncaa-fbs", kickoffUtc: "2026-12-19T17:00:00Z", away: "Iowa", home: "Tennessee", usTv: "ABC / ESPN", venue: "Neyland Stadium, Knoxville", sourceIds: [cfp], verificationStatus: "verified" },
  { id: "cfp-2026-boise-texas", competitionId: "ncaa-fbs", kickoffUtc: "2026-12-19T20:30:00Z", away: "Boise State", home: "Texas", usTv: "TNT / TBS / truTV", venue: "Darrell K Royal–Texas Memorial Stadium, Austin", sourceIds: [cfp], verificationStatus: "verified" },
  { id: "nfl-2026-w15-seahawks-eagles", competitionId: "nfl", kickoffUtc: "2026-12-19T22:00:00Z", away: "Seattle Seahawks", home: "Philadelphia Eagles", usTv: "FOX", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "cfp-2026-texas-tech-miami", competitionId: "ncaa-fbs", kickoffUtc: "2026-12-20T00:30:00Z", away: "Texas Tech", home: "Miami", usTv: "TNT / TBS / truTV", venue: "Hard Rock Stadium, Miami Gardens", sourceIds: [cfp], verificationStatus: "verified" },
  { id: "nfl-2026-w15-bears-bills", competitionId: "nfl", kickoffUtc: "2026-12-20T01:20:00Z", away: "Chicago Bears", home: "Buffalo Bills", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-ravens-steelers", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "Baltimore Ravens", home: "Pittsburgh Steelers", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-falcons-commanders", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "Atlanta Falcons", home: "Washington Commanders", usTv: "FOX", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-bengals-panthers", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "Cincinnati Bengals", home: "Carolina Panthers", usTv: "FOX", featured: true, watchInSpain: { es: "Gratis en YouTube con CayoTV desde las 18:45 (hora peninsular).", en: "Free on CayoTV’s YouTube channel from 18:45 mainland Spain time." }, sourceIds: [nfl, "cayotv-bengals-panthers-2026", "nfl-ways-to-watch-spain-2026"], verificationStatus: "verified" },
  { id: "nfl-2026-w15-browns-giants", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "Cleveland Browns", home: "New York Giants", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-colts-titans", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "Indianapolis Colts", home: "Tennessee Titans", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-jaguars-texans", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "Jacksonville Jaguars", home: "Houston Texans", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-dolphins-packers", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "Miami Dolphins", home: "Green Bay Packers", usTv: "FOX", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-saints-buccaneers", competitionId: "nfl", kickoffUtc: "2026-12-20T18:00:00Z", away: "New Orleans Saints", home: "Tampa Bay Buccaneers", usTv: "FOX", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-jets-cardinals", competitionId: "nfl", kickoffUtc: "2026-12-20T21:05:00Z", away: "New York Jets", home: "Arizona Cardinals", usTv: "FOX", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-cowboys-rams", competitionId: "nfl", kickoffUtc: "2026-12-20T21:25:00Z", away: "Dallas Cowboys", home: "Los Angeles Rams", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-broncos-raiders", competitionId: "nfl", kickoffUtc: "2026-12-20T21:25:00Z", away: "Denver Broncos", home: "Las Vegas Raiders", sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-lions-vikings", competitionId: "nfl", kickoffUtc: "2026-12-21T01:20:00Z", away: "Detroit Lions", home: "Minnesota Vikings", usTv: "NBC", featured: true, sourceIds: [nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w15-patriots-chiefs", competitionId: "nfl", kickoffUtc: "2026-12-22T01:15:00Z", away: "New England Patriots", home: "Kansas City Chiefs", usTv: "ABC", sourceIds: [nfl], verificationStatus: "verified" },
];

export const agenda20261219: AgendaWeek = {
  id: "2026-12-19",
  from: "2026-12-19",
  to: "2026-12-22",
  title: { es: "Qué ver este finde: Dracs y Voltors se juegan la Copa en Badalona", en: "What to watch this weekend: Dracs and Voltors meet in the cup final in Badalona" },
  intro: {
    es: "El sábado a las 17:00, la FEFA emite la final de la Copa de España por YouTube. La primera ronda del College Football Playoff empieza de madrugada con Indiana en casa de BYU y termina el domingo a la 01:30 con Texas Tech en Miami. La NFL adelanta dos partidos al sábado en Estados Unidos. En la Península, el Seattle–Philadelphia empieza a las 23:00 y el Chicago–Buffalo, ya el domingo a las 02:20.",
    en: "FEFA streams the Copa de España final on YouTube at 17:00 on Saturday. The College Football Playoff opens with Indiana at BYU and the first round ends with Texas Tech at Miami at 01:30 on Sunday. The NFL has two Saturday games in the US. In mainland Spain, Seattle at Philadelphia starts at 23:00 and Chicago at Buffalo follows at 02:20 on Sunday.",
  },
  howToWatch: [
    { competitionId: "copa-espana", text: directo, sourceIds: [copa] },
    { competitionId: "ncaa-fbs", text: { es: "DAZN y Disney+ ofrecen fútbol universitario en España. No hemos confirmado qué partidos de esta ronda emite cada plataforma.", en: "DAZN and Disney+ carry college football in Spain. We have not confirmed which games each platform will show this round." }, sourceIds: ["mundoplus-dazn-ncaa-2026", "mundoplus-disney-ncaa-2026"] },
    { competitionId: "nfl", text: { es: "Bengals–Panthers en abierto el domingo en CayoTV (YouTube). Todos los partidos de la jornada 15 en NFL Game Pass a través de DAZN.", en: "Bengals at Panthers is free on CayoTV (YouTube) on Sunday. Every Week 15 game is available on NFL Game Pass through DAZN." }, sourceIds: ["dazn-nfl-game-pass-2026", "cayotv-bengals-panthers-2026", "nfl-ways-to-watch-spain-2026"] },
  ],
  games,
  sourceIds: [copa, cfp, nfl, "cayotv-bengals-panthers-2026", "nfl-ways-to-watch-spain-2026", "mundoplus-dazn-ncaa-2026", "mundoplus-disney-ncaa-2026", "dazn-nfl-game-pass-2026"],
  lastVerifiedAt: "2026-12-19",
};
