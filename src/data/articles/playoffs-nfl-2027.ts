import type { Article } from "@/types";

const NFL = "[[src:nfl-important-dates-2026-27]]";
const FORMATO = "[[src:nbc-formato-playoffs-nfl]] [[src:nfl-desempates-playoffs]]";
const MEDIASET = "[[src:madrid26-mediaset-season-launch]]";
const DAZN = "[[src:dazn-game-pass-precio-2026]]";
const NFLES = "[[src:nfl-ways-to-watch-spain-2026]]";
const PICTURE = "[[src:nfl-playoff-picture-2026-12-31]] [[src:fox-nfl-scores-2026-week-16]]";

/**
 * Evergreen playoff calendar. Kick-off times and matchups do not exist until
 * the regular season ends on 10 January 2027: add them, with sources, the
 * night the NFL publishes the Wild Card schedule. Until then, refresh the
 * "asi-van" section every Monday from the NFL playoff picture and ESPN.
 */
export const playoffsNfl2027: Article = {
  id: "playoffs-nfl-2027",
  slug: "playoffs-nfl-2027-calendario-fechas-horarios-espana",
  title: {
    es: "Playoffs de la NFL 2027: así van, calendario y cómo funcionan",
    en: "NFL playoffs 2027: current picture, dates and how they work",
  },
  subtitle: {
    es: "Quién estaría dentro a 31 de diciembre, las fechas de cada ronda, el formato y dónde ver en España unas eliminatorias que empiezan el 16 de enero y acaban en la Super Bowl LXI, el 14 de febrero.",
    en: "Who would be in as of 31 December, the dates of each round, the format and where to watch in Spain. The postseason starts on 16 January and ends with Super Bowl LXI on 14 February.",
  },
  excerpt: {
    es: "Wild Card, ronda divisional, finales de conferencia y Super Bowl: fechas oficiales, cuántos equipos entran, quién descansa y qué canales dan los partidos en España.",
    en: "Wild Card, Divisional round, conference championships and Super Bowl: official dates, how many teams qualify, who gets a bye and which channels show the games in Spain.",
  },
  seo: {
    title: {
      es: "Playoffs NFL 2027: clasificación, calendario y formato",
      en: "NFL playoffs 2027: current picture, dates and format",
    },
    description: {
      es: "Así van los playoffs de la NFL tras la jornada 16: equipos clasificados y eliminados. Wild Card del 16 al 18 de enero, Super Bowl LXI el 14 de febrero y dónde verlos en España.",
      en: "NFL playoff picture after Week 16: who is in and who is out. Wild Card 16-18 January, Super Bowl LXI on 14 February and where to watch in Spain.",
    },
  },
  heroImage: {
    url: "/images/nfl/ford-field-jets-lions-2026-commons.jpg",
    alt: {
      es: "El Ford Field de Detroit antes de un partido de la NFL, el 27 de septiembre de 2026. Imagen de archivo.",
      en: "Ford Field in Detroit before an NFL game on 27 September 2026. Archive image.",
    },
    width: 1600,
    height: 1200,
    photographer: "Michael Barera",
    source: "https://commons.wikimedia.org/wiki/File:New_York_Jets_vs._Detroit_Lions_2026_02_(Ford_Field).jpg",
    license: "CC BY-SA 4.0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "Play-offs", "Calendario", "Wild Card", "Super Bowl LXI", "2027"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["nfl"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-12-31",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-31",
  readingTimeMinutes: 4,
  sourceIds: [
    "nfl-important-dates-2026-27", "nbc-formato-playoffs-nfl", "nfl-desempates-playoffs",
    "nfl-flexible-scheduling", "madrid26-mediaset-season-launch", "dazn-game-pass-precio-2026",
    "nfl-playoff-picture-2026-12-31", "fox-nfl-scores-2026-week-16", "nfl-escenarios-2026-week-17", "fox-playoff-picture-2026-week-16",
    "espn-nfl-schedule-2026-week-17", "cbs-nfl-schedule-2026-week-17", "nfl-ways-to-watch-spain-2026", "netflix-directos-espana-2026",
  ],
  content: [
    {
      type: "paragraph",
      text: {
        es: `La temporada regular de la NFL termina el fin de semana del 9 y 10 de enero de 2027, con la jornada 18. Una semana después empiezan las eliminatorias, que acaban el 14 de febrero en la Super Bowl LXI. ${NFL}`,
        en: `The NFL regular season ends on the weekend of 9-10 January 2027, with Week 18. The postseason starts a week later and ends on 14 February with Super Bowl LXI. ${NFL}`,
      },
    },

    { type: "heading", level: 2, id: "asi-van", text: { es: "Así van tras la jornada 16", en: "The playoff picture after Week 16" } },
    {
      type: "paragraph",
      text: {
        es: `Si la temporada regular acabara hoy, jueves 31 de diciembre, entrarían estos 14 equipos. Faltan dos jornadas; los marcadores de la última están en [[link:articles/resultados-nfl-jornada-16-2026|los resultados de la jornada 16]]. Siete equipos ya tienen plaza: Bills, Jaguars, 49ers y Panthers, como campeones de división, y Broncos, Bears y Lions. ${PICTURE}`,
        en: `If the regular season ended today, Thursday 31 December, these 14 teams would be in. Two weeks remain; the latest scores are in [[link:articles/resultados-nfl-jornada-16-2026|the Week 16 results]]. Seven teams already have a place: the Bills, Jaguars, 49ers and Panthers as division champions, plus the Broncos, Bears and Lions. ${PICTURE}`,
      },
    },
    { type: "heading", level: 3, id: "afc", text: { es: "AFC", en: "AFC" } },
    {
      type: "list",
      ordered: true,
      items: [
        { es: "Buffalo Bills (13-2), campeón de la AFC Este. Descansaría.", en: "Buffalo Bills (13-2), AFC East champions. Would have the bye." },
        { es: "Denver Broncos (11-4), clasificado.", en: "Denver Broncos (11-4), qualified." },
        { es: "Jacksonville Jaguars (11-4), campeón de la AFC Sur.", en: "Jacksonville Jaguars (11-4), AFC South champions." },
        { es: "Cincinnati Bengals (10-5).", en: "Cincinnati Bengals (10-5)." },
        { es: "Kansas City Chiefs (10-5).", en: "Kansas City Chiefs (10-5)." },
        { es: "Pittsburgh Steelers (8-6-1).", en: "Pittsburgh Steelers (8-6-1)." },
        { es: "New England Patriots (8-7).", en: "New England Patriots (8-7)." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Fuera, pero con opciones, solo quedan los Browns (8-7): tienen el mismo balance que los Patriots y pierden el desempate. Los otros ocho equipos de la AFC están eliminados. ${PICTURE} [[src:fox-playoff-picture-2026-week-16]] A Buffalo le basta con ganar o empatar el domingo en Miami para asegurarse el n.º 1 y el descanso. [[src:nfl-escenarios-2026-week-17]]`,
        en: `Outside but still alive are only the Browns (8-7): they have the same record as the Patriots and lose the tiebreaker. The other eight AFC teams are eliminated. ${PICTURE} [[src:fox-playoff-picture-2026-week-16]] A win or a tie in Miami on Sunday is enough for Buffalo to secure the No. 1 seed and the bye. [[src:nfl-escenarios-2026-week-17]]`,
      },
    },
    { type: "heading", level: 3, id: "nfc", text: { es: "NFC", en: "NFC" } },
    {
      type: "list",
      ordered: true,
      items: [
        { es: "San Francisco 49ers (13-2), campeón de la NFC Oeste. Descansaría.", en: "San Francisco 49ers (13-2), NFC West champions. Would have the bye." },
        { es: "Chicago Bears (12-3), clasificado.", en: "Chicago Bears (12-3), qualified." },
        { es: "Carolina Panthers (9-6), campeón de la NFC Sur.", en: "Carolina Panthers (9-6), NFC South champions." },
        { es: "New York Giants (8-6-1).", en: "New York Giants (8-6-1)." },
        { es: "Detroit Lions (12-3), clasificado.", en: "Detroit Lions (12-3), qualified." },
        { es: "Minnesota Vikings (10-5).", en: "Minnesota Vikings (10-5)." },
        { es: "Seattle Seahawks (10-5).", en: "Seattle Seahawks (10-5)." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Fuera, pero con opciones, están los Rams y los Packers (8-7) y los Commanders (7-7-1). Los otros seis equipos de la NFC están eliminados. ${PICTURE} San Francisco se asegura el n.º 1 si gana los dos partidos que le quedan. [[src:fox-playoff-picture-2026-week-16]]`,
        en: `Outside but still alive are the Rams and Packers (8-7) and the Commanders (7-7-1). The other six NFC teams are eliminated. ${PICTURE} San Francisco secure the No. 1 seed if they win their two remaining games. [[src:fox-playoff-picture-2026-week-16]]`,
      },
    },
    { type: "heading", level: 3, id: "partidos-clave", text: { es: "Los próximos partidos que pueden moverlo", en: "The next games that could change it" } },
    {
      type: "list",
      items: [
        { es: "Viernes 1 de enero, 02:15 (madrugada de Nochevieja): Ravens – Bengals. Si gana Cincinnati, es campeón de la AFC Norte. [[src:nfl-escenarios-2026-week-17]] [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]", en: "Friday 1 January, 02:15 (New Year's Eve night): Ravens at Bengals. A Cincinnati win makes them AFC North champions. [[src:nfl-escenarios-2026-week-17]] [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]" },
        { es: "Domingo 3 de enero, 22:25: Lions – Bears. El ganador es campeón de la NFC Norte. [[src:nfl-escenarios-2026-week-17]] [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]", en: "Sunday 3 January, 22:25: Lions at Bears. The winner takes the NFC North. [[src:nfl-escenarios-2026-week-17]] [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]" },
        { es: "Lunes 4 de enero, 02:20 (madrugada del domingo): Broncos – Patriots. [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]", en: "Monday 4 January, 02:20 (overnight from Sunday): Broncos at Patriots. [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]" },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Todas las horas son peninsulares. Lo que se puede ver gratis cada día, en [[link:nflToday|NFL hoy]].`,
        en: `All times are mainland Spain time. What is free to watch each day is in [[link:nflToday|NFL today]].`,
      },
    },

    { type: "heading", level: 2, id: "fechas", text: { es: "Las fechas de cada ronda", en: "The dates of each round" } },
    {
      type: "list",
      items: [
        { es: `Wild Card: del sábado 16 al lunes 18 de enero. ${NFL}`, en: `Wild Card: Saturday 16 to Monday 18 January. ${NFL}` },
        { es: `Ronda divisional: sábado 23 y domingo 24 de enero. ${NFL}`, en: `Divisional round: Saturday 23 and Sunday 24 January. ${NFL}` },
        { es: `Finales de conferencia (AFC y NFC): domingo 31 de enero. ${NFL}`, en: `Conference championships (AFC and NFC): Sunday 31 January. ${NFL}` },
        { es: `Super Bowl LXI: domingo 14 de febrero, en el SoFi Stadium de Inglewood (Los Ángeles). ${NFL}`, en: `Super Bowl LXI: Sunday 14 February, at SoFi Stadium in Inglewood (Los Angeles). ${NFL}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `La NFL no ha publicado todavía los horarios ni los emparejamientos: dependen de cómo acabe la temporada regular. El horario de la jornada 18 se anuncia al terminar la 17. [[src:nfl-flexible-scheduling]] Los partidos de la tarde y la noche en Estados Unidos caen en España entre la tarde y la madrugada; los horarios de cada semana están en la [[link:agenda|agenda]].`,
        en: `The NFL has not yet published kick-off times or matchups: they depend on how the regular season ends. The Week 18 schedule is announced at the end of Week 17. [[src:nfl-flexible-scheduling]] Afternoon and evening games in the United States fall between the evening and the early hours in Spain; each week's times are in the [[link:agenda|schedule]].`,
      },
    },

    { type: "heading", level: 2, id: "formato", text: { es: "Cómo funcionan", en: "How they work" } },
    {
      type: "paragraph",
      text: {
        es: `Se clasifican 14 equipos, siete por conferencia: los cuatro campeones de división y tres equipos más, los wild cards, con el mejor balance entre los que no han ganado su división. ${FORMATO}`,
        en: `Fourteen teams qualify, seven per conference: the four division winners and three more teams, the wild cards, with the best records among those that did not win their division. ${FORMATO}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Los campeones de división son los cabezas de serie 1 a 4; los wild cards, del 5 al 7. [[src:nbc-formato-playoffs-nfl]]", en: "Division winners are seeds 1 to 4; wild cards are seeds 5 to 7. [[src:nbc-formato-playoffs-nfl]]" },
        { es: "Solo el n.º 1 de cada conferencia descansa en la primera ronda. [[src:nbc-formato-playoffs-nfl]]", en: "Only the No. 1 seed in each conference has a first-round bye. [[src:nbc-formato-playoffs-nfl]]" },
        { es: "Todas las eliminatorias son a partido único, en el campo del equipo mejor clasificado. La Super Bowl se juega en sede neutral. [[src:nbc-formato-playoffs-nfl]]", en: "Every tie is a single game, at the higher seed's stadium. The Super Bowl is played at a neutral venue. [[src:nbc-formato-playoffs-nfl]]" },
        { es: "En la ronda divisional, el n.º 1 se enfrenta al clasificado con peor puesto que siga vivo. [[src:nbc-formato-playoffs-nfl]]", en: "In the Divisional round, the No. 1 seed plays the lowest remaining seed. [[src:nbc-formato-playoffs-nfl]]" },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Este es el formato con el que se jugaron los últimos play-offs. No hemos encontrado ninguna comunicación de la NFL que lo cambie para esta temporada. Si quieres entender antes las divisiones y conferencias, están explicadas en [[link:articles/equipos-nfl|los 32 equipos de la NFL]].",
        en: "This is the format used in the most recent playoffs. We have found no NFL announcement changing it for this season. If you want to understand divisions and conferences first, they are explained in [[link:articles/equipos-nfl|the 32 NFL teams]].",
      },
    },

    { type: "heading", level: 2, id: "donde-verlos", text: { es: "Dónde verlos en España", en: "Where to watch in Spain" } },
    {
      type: "paragraph",
      text: {
        es: `Mediaset España emite en abierto partidos de los play-offs, incluidas las dos finales de conferencia y la Super Bowl LXI. ${MEDIASET} NFL Game Pass, dentro de DAZN, tiene todos los partidos de las eliminatorias. ${DAZN} Según la NFL, también están completas en los planes Made in USA, Fútbol y Premium de DAZN. ${NFLES} Qué canal dará cada partido se sabrá cuando haya emparejamientos.`,
        en: `Mediaset España shows playoff games free-to-air, including both conference championships and Super Bowl LXI. ${MEDIASET} NFL Game Pass, inside DAZN, has every postseason game. ${DAZN} According to the NFL, DAZN's Made in USA, Fútbol and Premium plans also include all of them. ${NFLES} Which channel shows each game will be known once the matchups are set.`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Antes, el sábado 9 de enero a las 19:00, Netflix emite en España un partido de la jornada 18 que está por confirmar. [[src:netflix-directos-espana-2026]] Todo sobre la final, en la [[link:articles/super-bowl-2027-fecha-horario-espana-donde-verla|guía de la Super Bowl 2027]].",
        en: "Before that, on Saturday 9 January at 19:00, Netflix shows a Week 18 game in Spain, matchup to be confirmed. [[src:netflix-directos-espana-2026]] Everything about the final is in the [[link:articles/super-bowl-2027-fecha-horario-espana-donde-verla|Super Bowl 2027 guide]].",
      },
    },
  ],
};
