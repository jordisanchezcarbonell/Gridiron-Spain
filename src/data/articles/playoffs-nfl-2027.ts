import type { Article } from "@/types";

const NFL = "[[src:nfl-important-dates-2026-27]]";
const FORMATO = "[[src:nbc-formato-playoffs-nfl]] [[src:nfl-desempates-playoffs]]";
const MEDIASET = "[[src:madrid26-mediaset-season-launch]]";
const DAZN = "[[src:dazn-game-pass-precio-2026]]";

/**
 * Evergreen playoff calendar. Kick-off times and matchups do not exist until
 * the regular season ends on 10 January 2027: add them, with sources, the
 * night the NFL publishes the Wild Card schedule.
 */
export const playoffsNfl2027: Article = {
  id: "playoffs-nfl-2027",
  slug: "playoffs-nfl-2027-calendario-fechas-horarios-espana",
  title: {
    es: "Play-offs de la NFL 2027: calendario, fechas y cómo funcionan",
    en: "NFL playoffs 2027: schedule, dates and how they work",
  },
  subtitle: {
    es: "Las eliminatorias empiezan el 16 de enero y acaban en la Super Bowl LXI, el 14 de febrero. Estas son las fechas de cada ronda, el formato y dónde verlas en España.",
    en: "The postseason starts on 16 January and ends with Super Bowl LXI on 14 February. These are the dates of each round, the format and where to watch in Spain.",
  },
  excerpt: {
    es: "Wild Card, ronda divisional, finales de conferencia y Super Bowl: fechas oficiales, cuántos equipos entran, quién descansa y qué canales dan los partidos en España.",
    en: "Wild Card, Divisional round, conference championships and Super Bowl: official dates, how many teams qualify, who gets a bye and which channels show the games in Spain.",
  },
  seo: {
    title: {
      es: "Play-offs NFL 2027: calendario, fechas y formato",
      en: "NFL playoffs 2027: schedule, dates and format",
    },
    description: {
      es: "Calendario de los play-offs de la NFL 2026-27: Wild Card del 16 al 18 de enero, divisional el 23 y 24, finales de conferencia el 31 y Super Bowl LXI el 14 de febrero. Formato y dónde verlos en España.",
      en: "2026-27 NFL playoff schedule: Wild Card 16-18 January, Divisional 23-24, conference championships on the 31st and Super Bowl LXI on 14 February. Format and where to watch in Spain.",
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
  updatedAt: "2026-11-28",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-11-28",
  readingTimeMinutes: 3,
  sourceIds: [
    "nfl-important-dates-2026-27", "nbc-formato-playoffs-nfl", "nfl-desempates-playoffs",
    "nfl-flexible-scheduling", "madrid26-mediaset-season-launch", "dazn-game-pass-precio-2026",
  ],
  content: [
    {
      type: "paragraph",
      text: {
        es: `La temporada regular de la NFL termina el fin de semana del 9 y 10 de enero de 2027, con la jornada 18. Una semana después empiezan las eliminatorias, que acaban el 14 de febrero en la Super Bowl LXI. ${NFL}`,
        en: `The NFL regular season ends on the weekend of 9-10 January 2027, with Week 18. The postseason starts a week later and ends on 14 February with Super Bowl LXI. ${NFL}`,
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
        es: `Mediaset España emite en abierto partidos de los play-offs, incluidas las dos finales de conferencia y la Super Bowl LXI. ${MEDIASET} NFL Game Pass, dentro de DAZN, tiene todos los partidos de las eliminatorias. ${DAZN} Qué canal dará cada partido se sabrá cuando haya emparejamientos.`,
        en: `Mediaset España shows playoff games free-to-air, including both conference championships and Super Bowl LXI. ${MEDIASET} NFL Game Pass, inside DAZN, has every postseason game. ${DAZN} Which channel shows each game will be known once the matchups are set.`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Todo sobre la final, en la [[link:articles/super-bowl-2027-fecha-horario-espana-donde-verla|guía de la Super Bowl 2027]].",
        en: "Everything about the final is in the [[link:articles/super-bowl-2027-fecha-horario-espana-donde-verla|Super Bowl 2027 guide]].",
      },
    },
  ],
};
