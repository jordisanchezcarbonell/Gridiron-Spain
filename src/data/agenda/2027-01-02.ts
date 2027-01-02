import type { AgendaWeek, ScheduledGame } from "@/types";

const nfl = ["nfl-reg17-2026", "espn-nfl-schedule-2026-week-17"];
const cfp = ["ncaa-cfp-2026-27-schedule", "espn-cfp-bowl-schedule-2026-27"];
const tv = "futbolenlatv-nfl-w17-2026";
const ways = "nfl-ways-to-watch-spain-2026";

/**
 * Built on 31 December 2026. CayoTV had not announced its Sunday 19:00 game,
 * nor Mediaset Infinity its 22:00 one: add them once the channel does.
 */
const games: ScheduledGame[] = [
  { id: "nfl-2026-w17-ravens-bengals", competitionId: "nfl", kickoffUtc: "2027-01-01T01:15:00Z", away: "Baltimore Ravens", home: "Cincinnati Bengals", usTv: "Prime Video", featured: true, note: { es: "Si gana Cincinnati, es campeón de la AFC Norte.", en: "A Cincinnati win makes them AFC North champions." }, sourceIds: [...nfl, "nfl-escenarios-2026-week-17"], verificationStatus: "verified" },
  { id: "cfp-2026-iowa-notre-dame", competitionId: "ncaa-fbs", kickoffUtc: "2027-01-01T17:00:00Z", away: "Iowa", home: "Notre Dame", usTv: "TNT / truTV", venue: "AT&T Stadium, Arlington", note: { es: "Cotton Bowl, cuartos de final del Playoff. El ganador jugará la semifinal contra Utah.", en: "Cotton Bowl, Playoff quarterfinal. The winner plays Utah in the semifinal." }, sourceIds: [...cfp, "cfp-fiesta-bowl-2026"], verificationStatus: "verified" },
  { id: "cfp-2026-byu-georgia", competitionId: "ncaa-fbs", kickoffUtc: "2027-01-01T21:00:00Z", away: "BYU", home: "Georgia", usTv: "ABC / ESPN", venue: "Mercedes-Benz Stadium, Atlanta", featured: true, note: { es: "Peach Bowl, cuartos de final del Playoff. Georgia es el cabeza de serie número 1.", en: "Peach Bowl, Playoff quarterfinal. Georgia are the No. 1 seed." }, sourceIds: [...cfp], verificationStatus: "verified" },
  { id: "cfp-2026-texas-wake-forest", competitionId: "ncaa-fbs", kickoffUtc: "2027-01-02T01:00:00Z", away: "Texas", home: "Wake Forest", usTv: "ESPN", venue: "Rose Bowl, Pasadena", note: { es: "Rose Bowl, cuartos de final del Playoff. El desfile de Pasadena se aplazó por la lluvia; el partido mantiene su hora.", en: "Rose Bowl, Playoff quarterfinal. The Pasadena parade was postponed because of rain; the kick-off time is unchanged." }, sourceIds: [...cfp, "yahoo-rose-parade-2027"], verificationStatus: "verified" },
  { id: "nfl-2026-w17-commanders-jaguars", competitionId: "nfl", kickoffUtc: "2027-01-02T21:30:00Z", away: "Washington Commanders", home: "Jacksonville Jaguars", usTv: "NBC", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w17-chiefs-chargers", competitionId: "nfl", kickoffUtc: "2027-01-03T01:00:00Z", away: "Kansas City Chiefs", home: "Los Angeles Chargers", usTv: "Peacock", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w17-bills-dolphins", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "Buffalo Bills", home: "Miami Dolphins", usTv: "CBS", note: { es: "A Buffalo le vale ganar o empatar para asegurarse el número 1 de la AFC.", en: "A win or a tie gives Buffalo the AFC's No. 1 seed." }, sourceIds: [...nfl, "nfl-escenarios-2026-week-17"], verificationStatus: "verified" },
  { id: "nfl-2026-w17-colts-browns", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "Indianapolis Colts", home: "Cleveland Browns", usTv: "FOX", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w17-rams-buccaneers", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "Los Angeles Rams", home: "Tampa Bay Buccaneers", usTv: "FOX", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w17-vikings-jets", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "Minnesota Vikings", home: "New York Jets", usTv: "CBS", watchInSpain: { es: "Según FútbolenlaTV, gratis en DAZN con registro.", en: "FútbolenlaTV lists this game as free on DAZN with registration." }, note: { es: "Minnesota se clasifica si gana o empata.", en: "Minnesota qualify with a win or a tie." }, sourceIds: [...nfl, "dazn-w17-vikings-jets-2026", tv, ways, "nfl-escenarios-2026-week-17"], verificationStatus: "verified" },
  { id: "nfl-2026-w17-saints-falcons", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "New Orleans Saints", home: "Atlanta Falcons", usTv: "FOX", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w17-giants-cowboys", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "New York Giants", home: "Dallas Cowboys", usTv: "FOX", watchInSpain: { es: "DAZN España anuncia el partido en castellano.", en: "DAZN Spain lists the game with Spanish commentary." }, sourceIds: [...nfl, "dazn-w17-giants-cowboys-2026"], verificationStatus: "verified" },
  { id: "nfl-2026-w17-steelers-titans", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "Pittsburgh Steelers", home: "Tennessee Titans", usTv: "CBS", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w17-seahawks-panthers", competitionId: "nfl", kickoffUtc: "2027-01-03T18:00:00Z", away: "Seattle Seahawks", home: "Carolina Panthers", usTv: "CBS", note: { es: "Seattle se clasifica si gana o empata.", en: "Seattle qualify with a win or a tie." }, sourceIds: [...nfl, "nfl-escenarios-2026-week-17"], verificationStatus: "verified" },
  { id: "nfl-2026-w17-raiders-cardinals", competitionId: "nfl", kickoffUtc: "2027-01-03T21:05:00Z", away: "Las Vegas Raiders", home: "Arizona Cardinals", usTv: "CBS", sourceIds: [...nfl], verificationStatus: "verified" },
  { id: "nfl-2026-w17-lions-bears", competitionId: "nfl", kickoffUtc: "2027-01-03T21:25:00Z", away: "Detroit Lions", home: "Chicago Bears", usTv: "FOX", featured: true, note: { es: "Los dos están 12-3: el ganador es campeón de la NFC Norte.", en: "Both are 12-3: the winner takes the NFC North." }, watchInSpain: { es: "DAZN España anuncia el partido en castellano.", en: "DAZN Spain lists the game with Spanish commentary." }, sourceIds: [...nfl, "dazn-w17-lions-bears-2026", "nfl-escenarios-2026-week-17"], verificationStatus: "verified" },
  { id: "nfl-2026-w17-eagles-49ers", competitionId: "nfl", kickoffUtc: "2027-01-03T21:25:00Z", away: "Philadelphia Eagles", home: "San Francisco 49ers", usTv: "FOX", watchInSpain: { es: "DAZN España anuncia el partido en castellano.", en: "DAZN Spain lists the game with Spanish commentary." }, sourceIds: [...nfl, "dazn-w17-eagles-49ers-2026"], verificationStatus: "verified" },
  { id: "nfl-2026-w17-broncos-patriots", competitionId: "nfl", kickoffUtc: "2027-01-04T01:20:00Z", away: "Denver Broncos", home: "New England Patriots", usTv: "NBC", featured: true, watchInSpain: { es: "En abierto en Cuatro y Mediaset Infinity.", en: "Free on Cuatro and Mediaset Infinity." }, sourceIds: [...nfl, tv, ways], verificationStatus: "verified" },
  { id: "nfl-2026-w17-texans-packers", competitionId: "nfl", kickoffUtc: "2027-01-05T01:15:00Z", away: "Houston Texans", home: "Green Bay Packers", usTv: "ESPN", watchInSpain: { es: "DAZN España anuncia el partido en castellano.", en: "DAZN Spain lists the game with Spanish commentary." }, sourceIds: [...nfl, "dazn-w17-texans-packers-2026"], verificationStatus: "verified" },
];

export const agenda20270102: AgendaWeek = {
  id: "2027-01-02",
  from: "2027-01-01",
  to: "2027-01-05",
  title: { es: "Qué ver en Año Nuevo: Lions–Bears por la división y tres cuartos del Playoff universitario", en: "What to watch at New Year: Lions–Bears for the division and three college Playoff quarterfinals" },
  intro: {
    es: "La jornada 17 de la NFL arranca en Nochevieja: Ravens–Bengals, el viernes a las 02:15. El día de Año Nuevo se juegan tres cuartos de final del Playoff universitario, a las 18:00, a las 22:00 y a las 02:00. El domingo a las 22:25, Lions y Bears se disputan la NFC Norte. Ya de madrugada, Cuatro da en abierto el Broncos–Patriots.",
    en: "NFL Week 17 starts on New Year's Eve: Ravens at Bengals, at 02:15 on Friday. New Year's Day brings three college Playoff quarterfinals, at 18:00, 22:00 and 02:00. On Sunday at 22:25 the Lions and Bears play for the NFC North. Overnight, Cuatro shows Broncos at Patriots free-to-air.",
  },
  seo: {
    title: { es: "NFL jornada 17: horarios en España y TV", en: "NFL Week 17 in Spain: kickoff times and TV" },
    description: {
      es: "Todos los partidos de la jornada 17 de la NFL en hora peninsular, del 1 al 5 de enero, cuáles son gratis en España y tres cuartos del Playoff universitario.",
      en: "Every NFL Week 17 game in mainland Spain time, 1 to 5 January, which ones are free to watch, plus three College Football Playoff quarterfinals.",
    },
  },
  howToWatch: [
    { competitionId: "nfl", text: { es: "En abierto, Broncos–Patriots en Cuatro y Mediaset Infinity. FútbolenlaTV [5] anuncia Vikings–Jets gratis con registro en DAZN [17]. La guía de DAZN España incluye cuatro partidos en castellano. El domingo, Giants–Cowboys [13] a las 19:00 y, a las 22:25, Lions–Bears [14] y Eagles–49ers [15]. El martes, Texans–Packers [16] a las 02:15. Son horas de inicio del juego. CayoTV da cada domingo a las 19:00 un partido gratis en YouTube y Mediaset Infinity otro hacia las 22:00: a 1 de enero no hemos encontrado cuáles serán. Todos los partidos, en NFL Game Pass a través de DAZN.", en: "Broncos at Patriots is free on Cuatro and Mediaset Infinity. FútbolenlaTV [5] lists Vikings at Jets as free with registration on DAZN [17]. DAZN Spain lists four games with Spanish commentary. Sunday brings Giants at Cowboys [13] at 19:00, then Lions at Bears [14] and Eagles at 49ers [15] at 22:25. Texans at Packers [16] kicks off at 02:15 on Tuesday. All times are kickoffs. CayoTV streams a free game on YouTube every Sunday at 19:00 and Mediaset Infinity shows another at around 22:00: as of 1 January we have not found which ones. Every game is on NFL Game Pass through DAZN." }, sourceIds: [tv, ways, "dazn-nfl-game-pass-2026", "dazn-w17-giants-cowboys-2026", "dazn-w17-lions-bears-2026", "dazn-w17-eagles-49ers-2026", "dazn-w17-texans-packers-2026", "dazn-w17-vikings-jets-2026"] },
    { competitionId: "ncaa-fbs", text: { es: "DAZN y Disney+ ofrecen fútbol universitario en España. No hemos confirmado cuál de los dos da estos partidos.", en: "DAZN and Disney+ carry college football in Spain. We have not confirmed which of them shows these games." }, sourceIds: ["mundoplus-dazn-ncaa-2026", "mundoplus-disney-ncaa-2026"] },
  ],
  games,
  sourceIds: [...nfl, ...cfp, tv, ways, "nfl-escenarios-2026-week-17", "cfp-fiesta-bowl-2026", "yahoo-rose-parade-2027", "dazn-nfl-game-pass-2026", "mundoplus-dazn-ncaa-2026", "mundoplus-disney-ncaa-2026", "dazn-w17-giants-cowboys-2026", "dazn-w17-lions-bears-2026", "dazn-w17-eagles-49ers-2026", "dazn-w17-texans-packers-2026", "dazn-w17-vikings-jets-2026"],
  lastVerifiedAt: "2027-01-01",
};
