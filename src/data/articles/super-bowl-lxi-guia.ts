import type { Article } from "@/types";

const NFL = "[[src:nfl-important-dates-2026-27]]";
const ESPN = "[[src:espn-super-bowl-lxi-guide]]";
const MEDIASET = "[[src:madrid26-mediaset-season-launch]]";
const LX_TV = "[[src:mediaset-super-bowl-lx-2026]]";
const DAZN = "[[src:dazn-game-pass-precio-2026]]";
const LX = "[[src:espn-super-bowl-lx-resultado]] [[src:cbs-super-bowl-historial]]";

/**
 * Evergreen guide, written eleven weeks ahead. The kick-off time is not
 * official yet: update the "hora" section and the summary as soon as the NFL
 * or Mediaset publish it, and add the two teams after 31 January 2027.
 */
export const superBowlLxiGuia: Article = {
  id: "super-bowl-lxi-guia",
  slug: "super-bowl-2027-fecha-horario-espana-donde-verla",
  title: {
    es: "Super Bowl 2027: fecha, a qué hora es en España y dónde verla gratis",
    en: "Super Bowl 2027: date, what time it is in Spain and where to watch it free",
  },
  subtitle: {
    es: "La Super Bowl LXI se juega el domingo 14 de febrero de 2027 en el SoFi Stadium de Los Ángeles. En España será de madrugada y se podrá ver en abierto en Mediaset.",
    en: "Super Bowl LXI is played on Sunday 14 February 2027 at SoFi Stadium in Los Angeles. In Spain it will be in the early hours and free-to-air on Mediaset.",
  },
  excerpt: {
    es: "Cuándo es, a qué hora empieza en horario peninsular, qué canales la dan en España, quién actúa en el descanso y qué queda por confirmar. Con fuentes.",
    en: "When it is, what time it starts in Spain, which channels show it, who plays the halftime show and what is still to be confirmed. With sources.",
  },
  seo: {
    title: {
      es: "Super Bowl 2027: fecha, hora en España y dónde verla",
      en: "Super Bowl 2027: date, time in Spain and where to watch",
    },
    description: {
      es: "La Super Bowl LXI es el domingo 14 de febrero de 2027 en el SoFi Stadium. Hora en España, dónde verla gratis (Mediaset) y de pago (DAZN), y el descanso con Jay-Z.",
      en: "Super Bowl LXI is on Sunday 14 February 2027 at SoFi Stadium. Time in Spain, where to watch free (Mediaset) and paid (DAZN), and the Jay-Z halftime show.",
    },
  },
  heroImage: {
    url: "/images/nfl/sofi-stadium-super-bowl-lvi-2022-commons.jpg",
    alt: {
      es: "El SoFi Stadium antes de la Super Bowl LVI, el 13 de febrero de 2022. Imagen de archivo.",
      en: "SoFi Stadium before Super Bowl LVI on 13 February 2022. Archive image.",
    },
    width: 1600,
    height: 1200,
    photographer: "Redspork02",
    source: "https://commons.wikimedia.org/wiki/File:LASBLVI2022.jpg",
    license: "CC BY-SA 4.0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "Super Bowl", "Super Bowl LXI", "Dónde ver", "Mediaset", "DAZN", "2027"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["nfl"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-11-28",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-11-28",
  readingTimeMinutes: 4,
  sourceIds: [
    "nfl-important-dates-2026-27", "espn-super-bowl-lxi-guide", "nfl-halftime-jay-z-lxi",
    "madrid26-mediaset-season-launch", "mediaset-super-bowl-lx-2026", "dazn-game-pass-precio-2026",
    "dazn-nfl-game-pass-2026", "espn-super-bowl-lx-resultado", "cbs-super-bowl-historial",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `Domingo 14 de febrero de 2027, SoFi Stadium (Inglewood, Los Ángeles). En España, madrugada del domingo al lunes; la hora exacta aún no es oficial. Gratis en Mediaset y, de pago, en DAZN. ${NFL} ${MEDIASET} ${DAZN}`,
        en: `Sunday 14 February 2027, SoFi Stadium (Inglewood, Los Angeles). In Spain, overnight from Sunday to Monday; the exact time is not official yet. Free on Mediaset and, paid, on DAZN. ${NFL} ${MEDIASET} ${DAZN}`,
      },
    },

    { type: "heading", level: 2, id: "cuando", text: { es: "Cuándo y dónde se juega", en: "When and where it is played" } },
    {
      type: "paragraph",
      text: {
        es: `La Super Bowl LXI, la final de la temporada 2026 de la NFL, se juega el domingo 14 de febrero de 2027 en el SoFi Stadium de Inglewood, en el área de Los Ángeles. ${NFL} ${ESPN}`,
        en: `Super Bowl LXI, the final of the 2026 NFL season, is played on Sunday 14 February 2027 at SoFi Stadium in Inglewood, in the Los Angeles area. ${NFL} ${ESPN}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los dos equipos no se conocerán hasta el 31 de enero, cuando se juegan las finales de conferencia. ${NFL} El calendario completo de las eliminatorias está en nuestra [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|guía de los play-offs]].`,
        en: `The two teams will not be known until 31 January, when the conference championships are played. ${NFL} The full playoff schedule is in our [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|playoff guide]].`,
      },
    },

    { type: "heading", level: 2, id: "hora", text: { es: "A qué hora es en España", en: "What time it is in Spain" } },
    {
      type: "paragraph",
      text: {
        es: `La NFL todavía no ha publicado la hora de inicio. ${NFL} ${ESPN} Lo seguro es que en España será de madrugada, entre el domingo 14 y el lunes 15 de febrero. Como referencia, la emisión de la Super Bowl LX en Cuatro arrancó a las 00:30, hora peninsular. ${LX_TV} En Canarias es una hora menos.`,
        en: `The NFL has not yet published the kick-off time. ${NFL} ${ESPN} What is certain is that in Spain it will be overnight, between Sunday 14 and Monday 15 February. For reference, Cuatro's broadcast of Super Bowl LX began at 00:30 mainland Spanish time. ${LX_TV} The Canary Islands are one hour behind.`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Actualizaremos esta página en cuanto la hora sea oficial.",
        en: "We will update this page as soon as the time is official.",
      },
    },

    { type: "heading", level: 2, id: "donde-verla", text: { es: "Dónde verla en España", en: "Where to watch it in Spain" } },
    {
      type: "list",
      items: [
        { es: `Gratis, en abierto: Mediaset España. Su acuerdo con la NFL para la temporada 2026 incluye los play-offs, las dos finales de conferencia y la Super Bowl LXI, con emisión en sus canales y en Mediaset Infinity. ${MEDIASET} El canal concreto y los comentaristas de la final no se han anunciado.`, en: `Free-to-air: Mediaset España. Its NFL deal for the 2026 season includes the playoffs, both conference championships and Super Bowl LXI, shown on its channels and on Mediaset Infinity. ${MEDIASET} The specific channel and commentators for the final have not been announced.` },
        { es: `De pago: DAZN. NFL Game Pass, que se contrata dentro de DAZN, emite todos los partidos de la temporada, incluidos los play-offs y la Super Bowl LXI. ${DAZN} [[src:dazn-nfl-game-pass-2026]]`, en: `Paid: DAZN. NFL Game Pass, sold inside DAZN, shows every game of the season, including the playoffs and Super Bowl LXI. ${DAZN} [[src:dazn-nfl-game-pass-2026]]` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `La del año pasado fue, según Mediaset, la primera Super Bowl emitida en abierto en España. ${LX_TV} Para el resto de la temporada, qué canal da cada partido está en [[link:articles/donde-ver-nfl-espana-2026|dónde ver la NFL en España]].`,
        en: `Last year's was, according to Mediaset, the first Super Bowl shown free-to-air in Spain. ${LX_TV} For the rest of the season, which channel shows each game is in [[link:articles/donde-ver-nfl-espana-2026|where to watch the NFL in Spain]].`,
      },
    },

    { type: "heading", level: 2, id: "descanso", text: { es: "Quién actúa en el descanso", en: "Who plays the halftime show" } },
    {
      type: "paragraph",
      text: {
        es: `Jay-Z encabezará el espectáculo del descanso, según ha anunciado la NFL. [[src:nfl-halftime-jay-z-lxi]] Quién cantará el himno todavía no se ha anunciado. En Estados Unidos, el partido lo emiten ESPN y ABC. ${ESPN}`,
        en: `Jay-Z will headline the halftime show, the NFL has announced. [[src:nfl-halftime-jay-z-lxi]] The national anthem singer has not been announced yet. In the United States the game airs on ESPN and ABC. ${ESPN}`,
      },
    },

    { type: "heading", level: 2, id: "ultima", text: { es: "Quién ganó la última", en: "Who won the last one" } },
    {
      type: "paragraph",
      text: {
        es: `Los Seattle Seahawks ganaron la Super Bowl LX por 29-13 a los New England Patriots, el 8 de febrero de 2026 en el Levi's Stadium de Santa Clara. El MVP fue el corredor Kenneth Walker III. ${LX}`,
        en: `The Seattle Seahawks won Super Bowl LX 29-13 over the New England Patriots on 8 February 2026 at Levi's Stadium in Santa Clara. Running back Kenneth Walker III was the MVP. ${LX}`,
      },
    },

    { type: "heading", level: 2, id: "pendiente", text: { es: "Lo que falta por confirmar", en: "What is still to be confirmed" } },
    {
      type: "list",
      items: [
        { es: "La hora oficial de inicio.", en: "The official kick-off time." },
        { es: "Los dos equipos, que saldrán de las finales de conferencia del 31 de enero.", en: "The two teams, decided in the conference championships on 31 January." },
        { es: "El canal de Mediaset y sus comentaristas para la final.", en: "Mediaset's channel and commentators for the final." },
        { es: "Quién interpreta el himno.", en: "Who performs the national anthem." },
      ],
    },
  ],
};
