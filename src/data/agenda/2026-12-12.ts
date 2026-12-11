import type { AgendaWeek, ScheduledGame } from "@/types";

const NFL = ["espn-nfl-schedule-2026-week-14", "cbs-nfl-schedule-2026-week-14", "espn-nfl-standings-2026-12-11"];
const MEDIASET = "eldesmarque-mediaset-nfl-week14-2026";
const ARMY_NAVY = ["espn-cfb-schedule-2026-12-12", "cbs-cfb-schedule-2026-12-12", "anavy26-faq-oficial"];

// Winter time in both countries: Spain = ET + 6 hours (ET = UTC-5).
// NFL records are ESPN's standings of 11 December, before the Sunday games.
const games: ScheduledGame[] = [
  // NCAA · Saturday 12 December
  { id: "navy-vs-army-2026", competitionId: "ncaa-fbs", kickoffUtc: "2026-12-12T20:00:00Z", away: "Navy", home: "Army", usTv: "CBS", venue: "MetLife Stadium, East Rutherford", featured: true, note: { es: "El 127.º Army–Navy Game, a las 21:00 en hora peninsular. Navy juega como visitante.", en: "The 127th Army–Navy Game, at 21:00 Spanish time. Navy are the away team." }, sourceIds: [...ARMY_NAVY, "anavy26-wiki-serie"], verificationStatus: "verified" },

  // NFL · Week 14, Sunday and Monday
  { id: "nfl-2026-w14-chiefs-bengals", competitionId: "nfl", kickoffUtc: "2026-12-13T18:00:00Z", away: "Kansas City Chiefs", home: "Cincinnati Bengals", usTv: "FOX", venue: "Paycor Stadium, Cincinnati", featured: true, note: { es: "Los Chiefs (9-3) visitan a los Bengals (8-4).", en: "The Chiefs (9-3) visit the Bengals (8-4)." }, sourceIds: NFL, verificationStatus: "verified" },
  { id: "nfl-2026-w14-rams-49ers", competitionId: "nfl", kickoffUtc: "2026-12-13T21:25:00Z", away: "Los Angeles Rams", home: "San Francisco 49ers", usTv: "FOX", venue: "Levi's Stadium, Santa Clara", note: { es: "Los 49ers (11-1), el mejor balance de la liga, reciben a los Rams (7-5).", en: "The 49ers (11-1), the best record in the league, host the Rams (7-5)." }, sourceIds: NFL, verificationStatus: "verified" },
  { id: "nfl-2026-w14-giants-seahawks", competitionId: "nfl", kickoffUtc: "2026-12-13T21:25:00Z", away: "New York Giants", home: "Seattle Seahawks", usTv: "FOX", venue: "Lumen Field, Seattle", watchInSpain: { es: "En Mediaset Infinity a las 22:25.", en: "On Mediaset Infinity at 22:25 Spanish time." }, note: { es: "Los Giants (7-4-1) visitan a los Seahawks (7-5).", en: "The Giants (7-4-1) visit the Seahawks (7-5)." }, sourceIds: [...NFL, MEDIASET], verificationStatus: "verified" },
  { id: "nfl-2026-w14-bills-packers", competitionId: "nfl", kickoffUtc: "2026-12-14T01:20:00Z", away: "Buffalo Bills", home: "Green Bay Packers", usTv: "NBC", venue: "Lambeau Field, Green Bay", featured: true, watchInSpain: { es: "En abierto en Cuatro a las 02:20 de la madrugada del domingo al lunes.", en: "Free-to-air on Cuatro at 02:20 Spanish time, overnight Sunday into Monday." }, note: { es: "Sunday Night Football: los Bills (10-2) visitan a los Packers (7-5).", en: "Sunday Night Football: the Bills (10-2) visit the Packers (7-5)." }, sourceIds: [...NFL, MEDIASET], verificationStatus: "verified" },
  { id: "nfl-2026-w14-steelers-jaguars", competitionId: "nfl", kickoffUtc: "2026-12-15T01:15:00Z", away: "Pittsburgh Steelers", home: "Jacksonville Jaguars", usTv: "ESPN", venue: "EverBank Stadium, Jacksonville", note: { es: "Monday Night Football, de madrugada del lunes al martes: Steelers y Jaguars llegan con 8-4.", en: "Monday Night Football, overnight Monday into Tuesday in Spain: the Steelers and the Jaguars are both 8-4." }, sourceIds: NFL, verificationStatus: "verified" },
];

export const agenda20261212: AgendaWeek = {
  id: "2026-12-12",
  from: "2026-12-12",
  to: "2026-12-15",
  title: { es: "Qué ver este finde: el Army–Navy, la final de la Copa de Aragón y Bills–Packers en Cuatro", en: "What to watch this weekend: Army–Navy, the Copa de Aragón final and Bills–Packers on Cuatro" },
  intro: {
    es: "El sábado a las 21:00 se juega el 127.º Army–Navy Game en el MetLife Stadium de Nueva Jersey. El domingo a las 12:00, Zaragoza Hurricanes y Gijón Mariners juegan la final de la Copa de Aragón en Movera, según la federación aragonesa. En la NFL, jornada 14: Chiefs–Bengals a las 19:00, Mediaset Infinity da el Giants–Seahawks a las 22:25 y Cuatro, el Bills–Packers a las 02:20 de la madrugada del domingo al lunes. Las horas son de España.",
    en: "The 127th Army–Navy Game is on Saturday at 21:00 Spanish time at MetLife Stadium in New Jersey. On Sunday at 12:00, Zaragoza Hurricanes and Gijón Mariners play the Copa de Aragón final in Movera, according to the Aragonese federation. In the NFL it is Week 14: Chiefs–Bengals at 19:00, Mediaset Infinity shows Giants–Seahawks at 22:25 and Cuatro shows Bills–Packers at 02:20, overnight Sunday into Monday. Times are Spanish time.",
  },
  howToWatch: [
    { competitionId: "nfl", text: { es: "En abierto, Mediaset anuncia dos partidos esta jornada: el Giants–Seahawks en Mediaset Infinity y el Bills–Packers en Cuatro. Todos los partidos, en NFL Game Pass dentro de DAZN.", en: "Free-to-air, Mediaset lists two games this week: Giants–Seahawks on Mediaset Infinity and Bills–Packers on Cuatro. Every game is on NFL Game Pass inside DAZN." }, sourceIds: [MEDIASET, "dazn-nfl-game-pass-2026"] },
    { competitionId: "ncaa-fbs", text: { es: "En España hay dos opciones de pago para el fútbol universitario: el canal NCAA College Sports de DAZN y Disney+, a través de ESPN. El Army–Navy lo emite CBS en Estados Unidos y no hemos encontrado ninguna emisión confirmada en España.", en: "Spain has two paid options for college football: DAZN's NCAA College Sports channel and Disney+, through ESPN. Army–Navy is shown by CBS in the United States and we found no confirmed broadcast in Spain." }, sourceIds: ["mundoplus-dazn-ncaa-2026", "mundoplus-disney-ncaa-2026", "anavy26-faq-oficial"] },
  ],
  games,
  sourceIds: [
    "espn-cfb-schedule-2026-12-12", "cbs-cfb-schedule-2026-12-12", "anavy26-faq-oficial", "anavy26-wiki-serie", "fafa-copa-aragon-final-2026",
    "espn-nfl-schedule-2026-week-14", "cbs-nfl-schedule-2026-week-14", "espn-nfl-standings-2026-12-11",
    "eldesmarque-mediaset-nfl-week14-2026", "dazn-nfl-game-pass-2026", "mundoplus-dazn-ncaa-2026", "mundoplus-disney-ncaa-2026",
  ],
  lastVerifiedAt: "2026-12-11",
};
