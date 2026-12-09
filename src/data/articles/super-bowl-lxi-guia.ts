import type { Article } from "@/types";

const NFL = "[[src:nfl-important-dates-2026-27]]";
const ESPN = "[[src:espn-super-bowl-lxi-guide]]";
const MEDIASET = "[[src:madrid26-mediaset-season-launch]]";
const LX_TV = "[[src:mediaset-super-bowl-lx-2026]]";
const DAZN = "[[src:dazn-game-pass-precio-2026]]";
const HORA = "[[src:nfl-super-bowl-lxi-pregame]]";
const LX = "[[src:espn-super-bowl-lx-resultado]] [[src:cbs-super-bowl-historial]]";

/**
 * Evergreen guide, written eleven weeks ahead. The NFL published the kick-off
 * time (6:30 p.m. ET, 00:30 in mainland Spain) and the anthem singer on
 * 7 December 2026. Still to add: Mediaset's channel and commentators, and the
 * two teams after 31 January 2027.
 */
export const superBowlLxiGuia: Article = {
  id: "super-bowl-lxi-guia",
  slug: "super-bowl-2027-fecha-horario-espana-donde-verla",
  title: {
    es: "Super Bowl 2027: a las 00:30 en España. Fecha, hora y dónde verla gratis",
    en: "Super Bowl 2027: 00:30 Spanish time. Date, kick-off and where to watch it free",
  },
  subtitle: {
    es: "La Super Bowl LXI se juega el domingo 14 de febrero de 2027 en el SoFi Stadium de Los Ángeles. En España empieza a las 00:30 de la madrugada del domingo al lunes y se podrá ver en abierto en Mediaset.",
    en: "Super Bowl LXI is played on Sunday 14 February 2027 at SoFi Stadium in Los Angeles. In Spain it kicks off at 00:30, overnight from Sunday to Monday, and will be free-to-air on Mediaset.",
  },
  excerpt: {
    es: "Cuándo es, a qué hora empieza en horario peninsular (00:30), qué canales la dan en España, quién actúa en el descanso y qué queda por confirmar. Con fuentes.",
    en: "When it is, what time it starts in Spain (00:30), which channels show it, who plays the halftime show and what is still to be confirmed. With sources.",
  },
  seo: {
    title: {
      es: "Super Bowl 2027: hora en España (00:30), fecha y dónde verla",
      en: "Super Bowl 2027: time in Spain (00:30), date and where to watch",
    },
    description: {
      es: "La Super Bowl LXI es el domingo 14 de febrero de 2027 en el SoFi Stadium y empieza a las 00:30 del lunes 15, hora española. Dónde verla gratis (Mediaset) y de pago (DAZN), el himno con Mariah Carey y el descanso con Jay-Z.",
      en: "Super Bowl LXI is on Sunday 14 February 2027 at SoFi Stadium and kicks off at 00:30 on Monday 15 Spanish time. Where to watch free (Mediaset) and paid (DAZN), Mariah Carey's anthem and the Jay-Z halftime show.",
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
  updatedAt: "2026-12-09",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-09",
  readingTimeMinutes: 4,
  sourceIds: [
    "nfl-important-dates-2026-27", "nfl-super-bowl-lxi-pregame", "espn-super-bowl-lxi-guide", "nfl-halftime-jay-z-lxi",
    "madrid26-mediaset-season-launch", "mediaset-super-bowl-lx-2026", "dazn-game-pass-precio-2026",
    "dazn-nfl-game-pass-2026", "espn-super-bowl-lx-resultado", "cbs-super-bowl-historial",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `Domingo 14 de febrero de 2027, SoFi Stadium (Inglewood, Los Ángeles). En España empieza a las 00:30 de la madrugada del domingo 14 al lunes 15 (23:30 del domingo en Canarias). Gratis en Mediaset y, de pago, en DAZN. ${NFL} ${HORA} ${MEDIASET} ${DAZN}`,
        en: `Sunday 14 February 2027, SoFi Stadium (Inglewood, Los Angeles). In Spain it kicks off at 00:30, overnight from Sunday 14 to Monday 15 (23:30 on Sunday in the Canary Islands). Free on Mediaset and, paid, on DAZN. ${NFL} ${HORA} ${MEDIASET} ${DAZN}`,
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
        es: `El partido empieza a las 18:30, hora del Este de Estados Unidos, según anunció la NFL el 7 de diciembre. ${HORA} En la España peninsular son las 00:30 del lunes 15 de febrero, seis horas más; en Canarias, las 23:30 del domingo 14. La ceremonia previa arranca poco después de las 18:00 del Este, las 00:00 en la Península. ${HORA} Es la misma hora a la que empezó la emisión de la Super Bowl LX en Cuatro el año pasado. ${LX_TV}`,
        en: `Kick-off is at 6:30 p.m. Eastern Time, the NFL announced on 7 December. ${HORA} In mainland Spain that is 00:30 on Monday 15 February, six hours ahead; in the Canary Islands, 23:30 on Sunday 14. The opening ceremony starts shortly after 6 p.m. Eastern, midnight in mainland Spain. ${HORA} It is the same time at which Cuatro's broadcast of Super Bowl LX began last year. ${LX_TV}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Mediaset todavía no ha dicho a qué hora empieza su emisión ni en qué canal.",
        en: "Mediaset has not yet said what time its broadcast starts or on which channel.",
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

    { type: "heading", level: 2, id: "descanso", text: { es: "Quién actúa en el descanso y quién canta el himno", en: "Who plays the halftime show and who sings the anthem" } },
    {
      type: "paragraph",
      text: {
        es: `Jay-Z encabezará el espectáculo del descanso, según ha anunciado la NFL. [[src:nfl-halftime-jay-z-lxi]] Antes del partido, Mariah Carey cantará el himno de Estados Unidos, Lainey Wilson «America the Beautiful» y John Legend «Lift Every Voice and Sing». ${HORA} En Estados Unidos, el partido lo emiten ESPN y ABC. ${ESPN}`,
        en: `Jay-Z will headline the halftime show, the NFL has announced. [[src:nfl-halftime-jay-z-lxi]] Before the game, Mariah Carey will sing the US national anthem, Lainey Wilson 'America the Beautiful' and John Legend 'Lift Every Voice and Sing'. ${HORA} In the United States the game airs on ESPN and ABC. ${ESPN}`,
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
        { es: "Los dos equipos, que saldrán de las finales de conferencia del 31 de enero.", en: "The two teams, decided in the conference championships on 31 January." },
        { es: "El canal de Mediaset, la hora a la que empieza su emisión y sus comentaristas para la final.", en: "Mediaset's channel, the time its broadcast starts and its commentators for the final." },
      ],
    },
  ],
};
