import type { Article } from "@/types";

const HORAS = "[[src:nfl-reg16-2026]] [[src:espn-nfl-schedule-2026-week-16]] [[src:cbs-nfl-schedule-2026-week-16]]";
const NETFLIX = "[[src:netflix-directos-espana-2026]]";
const NFLES = "[[src:nfl-ways-to-watch-spain-2026]]";
const PICTURE = "[[src:nfl-playoff-picture-2026-week-15]] [[src:espn-playoff-standings-2026-week-15]]";

export const nflNavidad2026: Article = {
  id: "nfl-navidad-2026",
  slug: "nfl-navidad-2026-partidos-horarios-donde-ver-espana",
  title: {
    es: "NFL en Navidad 2026: partidos, horarios en España y dónde verlos",
    en: "NFL Christmas games 2026: times in Spain and where to watch",
  },
  subtitle: {
    es: "Packers–Bears a las 19:00 y Bills–Broncos a las 22:30 del 25 de diciembre, los dos en Netflix. Horas peninsulares de toda la jornada 16.",
    en: "Packers–Bears at 19:00 and Bills–Broncos at 22:30 on 25 December, both on Netflix. Mainland Spain times for all of Week 16.",
  },
  excerpt: {
    es: "Qué partidos de la NFL se juegan en Nochebuena y Navidad, a qué hora empiezan en España, cuáles da Netflix y cuáles se pueden ver gratis el domingo y la madrugada del lunes.",
    en: "Which NFL games are played on Christmas Eve and Christmas Day, when they start in Spain, which ones Netflix shows and which are free on Sunday and early Monday.",
  },
  seo: {
    title: {
      es: "NFL Navidad 2026: horarios en España y dónde ver los partidos",
      en: "NFL Christmas 2026: times in Spain and where to watch",
    },
    description: {
      es: "Partidos de la NFL el 25 de diciembre de 2026 en hora española: Packers–Bears (19:00) y Bills–Broncos (22:30) en Netflix, y Rams–Seahawks de madrugada. Jornada 16 completa.",
      en: "NFL games on 25 December 2026 in Spanish time: Packers–Bears (19:00) and Bills–Broncos (22:30) on Netflix, plus Rams–Seahawks overnight. Full Week 16 schedule.",
    },
  },
  heroImage: {
    url: "/images/nfl/empower-field-seahawks-broncos-2026-commons.jpg",
    alt: {
      es: "El Empower Field at Mile High de Denver, lleno durante el Seahawks–Broncos del 15 de octubre de 2026. Imagen de archivo.",
      en: "A full Empower Field at Mile High in Denver during Seahawks–Broncos on 15 October 2026. Archive image.",
    },
    width: 1600,
    height: 1200,
    photographer: "MhcL947",
    source: "https://commons.wikimedia.org/wiki/File:EmpowerFieldAtMileHigh_2026_SEA@DEN.jpg",
    license: "CC BY-SA 4.0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "Navidad", "Dónde ver", "Netflix", "Horarios", "Bills", "Broncos", "Bears", "Packers", "2026"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["nfl"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-31",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-25",
  readingTimeMinutes: 3,
  sourceIds: [
    "espn-nfl-scoreboard-2026-week-16", "fox-nfl-scores-2026-week-16",
    "mediaset-nfl-w16-2026", "cuatro-directo-w16-2026", "netflix-packers-bears-2026", "netflix-bills-broncos-2026", "nfl-reg16-2026",
    "espn-nfl-schedule-2026-week-16", "cbs-nfl-schedule-2026-week-16", "netflix-directos-espana-2026",
    "nfl-ways-to-watch-spain-2026", "cayotv-browns-ravens-2026",
    "nfl-playoff-picture-2026-week-15", "espn-playoff-standings-2026-week-15", "nbc-formato-playoffs-nfl",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Ya se jugaron", en: "Full time" },
      text: {
        es: "Bears 21-19 Packers, Bills 24-20 Broncos, Texans 17-13 Eagles y Seahawks 20-13 Rams. [[src:espn-nfl-scoreboard-2026-week-16]] [[src:fox-nfl-scores-2026-week-16]] Lo contamos en [[link:articles/resultados-nfl-jornada-16-2026|los resultados de la jornada 16]].",
        en: "Bears 21-19 Packers, Bills 24-20 Broncos, Texans 17-13 Eagles and Seahawks 20-13 Rams. [[src:espn-nfl-scoreboard-2026-week-16]] [[src:fox-nfl-scores-2026-week-16]] Read [[link:articles/resultados-nfl-jornada-16-2026|the Week 16 results]].",
      },
    },
    {
      type: "callout",
      title: { es: "En resumen", en: "In short" },
      text: {
        es: `El viernes 25 de diciembre hay dos partidos a buena hora en España y los dos van en Netflix: Packers–Bears a las 19:00 y Bills–Broncos a las 22:30. ${NETFLIX} Si solo ves uno, el segundo: juegan los dos primeros de la AFC. ${PICTURE}`,
        en: `On Friday 25 December two games kick off at a good time in Spain, both on Netflix: Packers–Bears at 19:00 and Bills–Broncos at 22:30. ${NETFLIX} If you only watch one, make it the second: it is first against second in the AFC. ${PICTURE}`,
      },
    },

    { type: "heading", level: 2, id: "horarios", text: { es: "Horarios de Nochebuena y Navidad", en: "Christmas Eve and Christmas Day times" } },
    {
      type: "paragraph",
      text: {
        es: `Horas de la Península; en Canarias, una menos. El primer equipo es el visitante. ${HORAS}`,
        en: `Mainland Spain times; one hour earlier in the Canary Islands. The first team is the visitor. ${HORAS}`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Viernes 25, 02:15 (la noche del 24): Texans–Eagles. NFL Game Pass en DAZN. ${NFLES}`, en: `Friday 25, 02:15 (the night of the 24th): Texans–Eagles. NFL Game Pass on DAZN. ${NFLES}` },
        { es: `Viernes 25, 19:00: Packers–Bears. Netflix, con previa desde las 17:00. ${NETFLIX} [[src:netflix-packers-bears-2026]]`, en: `Friday 25, 19:00: Packers–Bears. Netflix, with a pregame show from 17:00. ${NETFLIX} [[src:netflix-packers-bears-2026]]` },
        { es: `Viernes 25, 22:30: Bills–Broncos. Netflix. ${NETFLIX} [[src:netflix-bills-broncos-2026]]`, en: `Friday 25, 22:30: Bills–Broncos. Netflix. ${NETFLIX} [[src:netflix-bills-broncos-2026]]` },
        { es: `Sábado 26, 02:15 (la noche del 25): Rams–Seahawks. NFL Game Pass en DAZN. ${NFLES}`, en: `Saturday 26, 02:15 (the night of the 25th): Rams–Seahawks. NFL Game Pass on DAZN. ${NFLES}` },
      ],
    },

    { type: "heading", level: 2, id: "donde-ver", text: { es: "Dónde verlos en España", en: "Where to watch in Spain" } },
    {
      type: "paragraph",
      text: {
        es: `Netflix incluye los partidos en todos sus planes, sin coste añadido, y ofrece la emisión en español y en inglés. Avisa de que desaparecen poco después de acabar, así que no cuentes con verlos al día siguiente. ${NETFLIX}`,
        en: `Netflix includes the games in every plan at no extra cost, with Spanish and English streams. It warns that they disappear shortly after the final whistle, so do not count on watching them the next day. ${NETFLIX}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `NFL Game Pass, dentro de DAZN, tiene según la NFL todos los partidos de la temporada regular, en directo y bajo demanda. ${NFLES} Mediaset ofrece dos partidos en abierto, 49ers–Chiefs en Mediaset Infinity y Jaguars–Cowboys en Cuatro. [[src:mediaset-nfl-w16-2026]] El resto de opciones está en [[link:articles/donde-ver-nfl-espana-2026|dónde ver la NFL en España]].`,
        en: `NFL Game Pass, inside DAZN, has every regular-season game live and on demand, according to the NFL. ${NFLES} Mediaset has two free games this week, 49ers–Chiefs on Mediaset Infinity and Jaguars–Cowboys on Cuatro. [[src:mediaset-nfl-w16-2026]] The other options are in [[link:articles/donde-ver-nfl-espana-2026|where to watch the NFL in Spain]].`,
      },
    },

    { type: "heading", level: 2, id: "en-juego", text: { es: "Qué se juegan", en: "What is at stake" } },
    {
      type: "paragraph",
      text: {
        es: `Situación a 21 de diciembre, antes del Patriots–Chiefs que cierra la jornada 15. ${PICTURE}`,
        en: `Standings as of 21 December, before the Patriots–Chiefs game that closes Week 15. ${PICTURE}`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Bills (12-2) – Broncos (11-3): primero y segundo de la AFC. El primer puesto descansa en la primera ronda de los playoffs. ${PICTURE} [[src:nbc-formato-playoffs-nfl]]`, en: `Bills (12-2) – Broncos (11-3): first and second in the AFC. The top seed has a first-round playoff bye. ${PICTURE} [[src:nbc-formato-playoffs-nfl]]` },
        { es: `Packers (8-6) – Bears (11-3): Chicago lidera la NFC Norte con el mismo balance que Detroit. Green Bay está fuera de los puestos de playoffs. ${PICTURE}`, en: `Packers (8-6) – Bears (11-3): Chicago lead the NFC North with the same record as Detroit. Green Bay are outside the playoff places. ${PICTURE}` },
        { es: `Rams (8-6) – Seahawks (9-5): Seattle tiene la última plaza de la NFC y los Rams son los primeros que se quedan fuera. ${PICTURE}`, en: `Rams (8-6) – Seahawks (9-5): Seattle hold the last NFC place and the Rams are the first team out. ${PICTURE}` },
        { es: `Texans (5-9) – Eagles (4-10): Filadelfia ya está eliminada. ${PICTURE}`, en: `Texans (5-9) – Eagles (4-10): Philadelphia are already eliminated. ${PICTURE}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "El orden completo de las dos conferencias, en [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|la guía de los playoffs]].",
        en: "The full order in both conferences is in [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|our playoff guide]].",
      },
    },

    { type: "heading", level: 2, id: "resto", text: { es: "El resto de la jornada 16", en: "The rest of Week 16" } },
    {
      type: "list",
      items: [
        { es: `Sábado 26, 22:30: Bengals–Colts. ${HORAS}`, en: `Saturday 26, 22:30: Bengals–Colts. ${HORAS}` },
        { es: `Domingo 27, 02:00: Commanders–Vikings. ${HORAS}`, en: `Sunday 27, 02:00: Commanders–Vikings. ${HORAS}` },
        { es: "Domingo 27, 19:00: Browns–Ravens, gratis en el canal de YouTube de CayoTV, que conecta a las 18:45. [[src:cayotv-browns-ravens-2026]]", en: "Sunday 27, 19:00: Browns–Ravens, free on CayoTV's YouTube channel, live from 18:45. [[src:cayotv-browns-ravens-2026]]" },
        { es: `Domingo 27, 19:00: Buccaneers–Falcons, Chargers–Dolphins, Cardinals–Saints, Patriots–Jets y Panthers–Steelers. ${HORAS}`, en: `Sunday 27, 19:00: Buccaneers–Falcons, Chargers–Dolphins, Cardinals–Saints, Patriots–Jets and Panthers–Steelers. ${HORAS}` },
        { es: `Domingo 27, 22:05: Titans–Raiders. ${HORAS}`, en: `Sunday 27, 22:05: Titans–Raiders. ${HORAS}` },
        { es: `Domingo 27, 22:25: 49ers–Chiefs. Mediaset Infinity (Eventos 2), con previa desde las 22:10. [[src:mediaset-nfl-w16-2026]]`, en: `Sunday 27, 22:25: 49ers–Chiefs. Mediaset Infinity (Eventos 2), with coverage from 22:10. [[src:mediaset-nfl-w16-2026]]` },
        { es: `Lunes 28, 02:20: Jaguars–Cowboys. Cuatro, con previa desde las 02:05. [[src:mediaset-nfl-w16-2026]] [[src:cuatro-directo-w16-2026]]`, en: `Monday 28, 02:20: Jaguars–Cowboys. Cuatro, with coverage from 02:05. [[src:mediaset-nfl-w16-2026]] [[src:cuatro-directo-w16-2026]]` },
        { es: `Martes 29, 02:15: Giants–Lions. ${HORAS}`, en: `Tuesday 29, 02:15: Giants–Lions. ${HORAS}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Netflix tendrá un partido más de temporada regular: uno de la jornada 18, por confirmar, el sábado 9 de enero a las 19:00. ${NETFLIX}`,
        en: `Netflix has one more regular-season game: a Week 18 matchup to be confirmed, on Saturday 9 January at 19:00. ${NETFLIX}`,
      },
    },
  ],
};
