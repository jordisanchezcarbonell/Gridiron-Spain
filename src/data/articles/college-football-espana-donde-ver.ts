import type { Article } from "@/types";

const DAZN = "[[src:dazn-ncaa-college-sports-2026]]";
const MP_DAZN = "[[src:mundoplus-dazn-ncaa-2026]]";
const MP_DISNEY = "[[src:mundoplus-disney-ncaa-2026]]";
const ESPN = "[[src:espn-disney-plus-expansion-2026]]";
const CFP = "[[src:fox-cfp-calendario-2026-27]] [[src:fbschedules-cfp-2026-27]]";
const CUADRO = "[[src:ncaa-cfp-2026-27-schedule]] [[src:espn-cfp-bowl-schedule-2026-27]]";

/**
 * How to watch college football from Spain. The rights picture is recent
 * (DAZN's NCAA channel launched in August 2026) and partly unclear: no
 * official page read on 28-11-2026 or 9-12-2026 says which service shows the College
 * Football Playoff in Spain. Say so until one does.
 */
export const collegeFootballEspanaDondeVer: Article = {
  id: "college-football-espana-donde-ver",
  slug: "como-ver-college-football-en-espana",
  title: {
    es: "Cómo ver el college football en España: DAZN, Disney+ y los horarios del Playoff",
    en: "How to watch college football in Spain: DAZN, Disney+ and the Playoff schedule",
  },
  subtitle: {
    es: "Desde 2026 hay dos formas legales de ver fútbol americano universitario en España. Qué da cada una, a qué hora se juega y cuándo son los partidos del College Football Playoff.",
    en: "Since 2026 there are two legal ways to watch college football in Spain. What each one shows, when the games kick off and when the College Football Playoff is played.",
  },
  excerpt: {
    es: "DAZN tiene un canal de la NCAA con toda la Big Ten y Disney+ emite partidos a través de ESPN. El calendario del Playoff 2026-27, en hora española, y lo que aún no está claro.",
    en: "DAZN has an NCAA channel with the whole Big Ten and Disney+ shows games through ESPN. The 2026-27 Playoff schedule in Spanish time, and what is still unclear.",
  },
  seo: {
    title: {
      es: "Cómo ver college football en España (2026-27)",
      en: "How to watch college football in Spain (2026-27)",
    },
    description: {
      es: "Dónde ver el fútbol americano universitario en España: NCAA College Sports en DAZN y ESPN en Disney+. Horarios en España y calendario del College Football Playoff 2026-27.",
      en: "Where to watch college football in Spain: NCAA College Sports on DAZN and ESPN on Disney+. Spanish kick-off times and the 2026-27 College Football Playoff schedule.",
    },
  },
  heroImage: {
    url: "/images/ncaaf/estadios/memorial-stadium-lincoln-2026-commons.jpg",
    alt: {
      es: "El Memorial Stadium de Lincoln, casa de Nebraska, lleno durante un partido el 12 de septiembre de 2026. Imagen de archivo.",
      en: "Memorial Stadium in Lincoln, home of Nebraska, full during a game on 12 September 2026. Archive image.",
    },
    width: 1600,
    height: 1085,
    photographer: "HuskerPower",
    source: "https://commons.wikimedia.org/wiki/File:MemorialStadium_260912.jpg",
    license: "CC0",
  },
  authorId: "jordi-sanchez",
  category: "ncaa",
  tags: ["NCAA", "College football", "Dónde ver", "DAZN", "Disney+", "College Football Playoff", "2026"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["ncaa-fbs"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-12-31",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-31",
  readingTimeMinutes: 4,
  sourceIds: [
    "cfp-fiesta-bowl-2026",
    "iowa-cfp-r1-2026",
    "tennessee-cfp-r1-2026",
    "boise-cfp-r1-2026",
    "texas-cfp-r1-2026",
    "texas-tech-cfp-r1-2026",
    "miami-cfp-r1-2026",
    "byu-cfp-indiana-2026",
    "indiana-cfp-byu-2026",
    "dazn-ncaa-college-sports-2026", "mundoplus-dazn-ncaa-2026", "dazn-ncaa-semana-13-2026",
    "mundoplus-disney-ncaa-2026", "espn-disney-plus-expansion-2026",
    "fox-cfp-calendario-2026-27", "fbschedules-cfp-2026-27",
    "ncaa-cfp-2026-27-schedule", "espn-cfp-bowl-schedule-2026-27",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `Hay dos opciones de pago: el canal NCAA College Sports de DAZN, con todos los partidos de la Big Ten, y Disney+, que emite partidos a través de ESPN. ${MP_DAZN} ${MP_DISNEY} No hemos encontrado ninguna emisión en abierto, ni una confirmación oficial de quién dará el Playoff en España.`,
        en: `There are two paid options: DAZN's NCAA College Sports channel, with every Big Ten game, and Disney+, which shows games through ESPN. ${MP_DAZN} ${MP_DISNEY} We have found no free-to-air broadcast, and no official confirmation of who will show the Playoff in Spain.`,
      },
    },

    { type: "heading", level: 2, id: "dazn", text: { es: "DAZN: toda la Big Ten", en: "DAZN: the whole Big Ten" } },
    {
      type: "paragraph",
      text: {
        es: `DAZN lanzó en agosto de 2026 NCAA College Sports, un canal de suscripción aparte. Su nota de prensa describe dos paquetes según el territorio, sin nombrar países: uno con el College Football Playoff completo y otro, para «otros territorios», con todos los partidos de temporada regular y la final de la Big Ten, más una selección de la Big 12 y la Mountain West. ${DAZN} Según Mundoplus, el de España es el segundo. ${MP_DAZN}`,
        en: `In August 2026 DAZN launched NCAA College Sports, a separate subscription channel. Its press release describes two packages depending on territory, without naming countries: one with the full College Football Playoff and another, for "other territories", with every Big Ten regular-season game and its championship, plus a selection from the Big 12 and Mountain West. ${DAZN} According to Mundoplus, Spain gets the second. ${MP_DAZN}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Eso significa que la SEC y la ACC, donde juegan Georgia, Alabama, Texas o Miami, no entran. La propia DAZN avisa en su web española de que «algunos partidos solo están disponibles en territorios seleccionados». [[src:dazn-ncaa-semana-13-2026]] Mundoplus publica precios de 79,99 euros al año para el plan Standard y 99,99 para el Ultimate; no los hemos podido confirmar en una página de DAZN, así que compruébalos antes de contratar. ${MP_DAZN}`,
        en: `That means the SEC and the ACC, home to Georgia, Alabama, Texas or Miami, are not included. DAZN itself warns on its Spanish site that "some games are only available in selected territories". [[src:dazn-ncaa-semana-13-2026]] Mundoplus reports prices of 79.99 euros a year for the Standard plan and 99.99 for Ultimate; we could not confirm them on a DAZN page, so check before subscribing. ${MP_DAZN}`,
      },
    },

    { type: "heading", level: 2, id: "disney", text: { es: "Disney+: partidos de ESPN", en: "Disney+: ESPN games" } },
    {
      type: "paragraph",
      text: {
        es: `ESPN anunció en abril de 2026 su llegada a Disney+ en 53 países y territorios de Europa y Asia-Pacífico, con college football, Playoff y bowls en la oferta, pero con un aviso: «el contenido variará en cada mercado según los derechos». La nota no nombra a España. ${ESPN} Mundoplus recogió en agosto que Disney+ España emitía partidos de college football desde la primera jornada. ${MP_DISNEY}`,
        en: `In April 2026 ESPN announced its arrival on Disney+ in 53 countries and territories across Europe and Asia-Pacific, with college football, the Playoff and bowl games in the line-up, but with a caveat: "content will vary in each market depending on rights". The release does not name Spain. ${ESPN} In August Mundoplus reported that Disney+ Spain was showing college football games from the opening weekend. ${MP_DISNEY}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Cuántos partidos da cada semana, de qué conferencias y si incluye el Playoff en España no figura en ninguna página oficial que hayamos podido leer.",
        en: "How many games it shows each week, from which conferences, and whether it includes the Playoff in Spain does not appear on any official page we have been able to read.",
      },
    },

    { type: "heading", level: 2, id: "horarios", text: { es: "A qué hora se juega", en: "What time the games are" } },
    {
      type: "paragraph",
      text: {
        es: "Casi todo el college football se juega en sábado. En invierno, España va seis horas por delante de la costa este de Estados Unidos, así que las tres franjas habituales (12:00, 15:30 y 19:30, hora del este) caen aquí a las 18:00, a las 21:30 y a la 01:30 de la madrugada del domingo. Los partidos de cada semana, ya convertidos, están en la [[link:agenda|agenda]].",
        en: "Almost all college football is played on Saturday. In winter Spain is six hours ahead of the US East Coast, so the three usual windows (noon, 3:30 pm and 7:30 pm Eastern) fall here at 18:00, 21:30 and 01:30 early on Sunday. Each week's games, already converted, are in the [[link:agenda|schedule]].",
      },
    },

    { type: "heading", level: 2, id: "playoff", text: { es: "College Football Playoff 2026-27: fechas y horas en España", en: "College Football Playoff 2026-27: dates and times in Spain" } },
    {
      type: "paragraph",
      text: {
        es: `El Playoff lo juegan 12 equipos, que se conocieron el domingo 6 de diciembre: Georgia, Utah, Notre Dame y Wake Forest descansaron en la primera ronda. Las horas son las anunciadas en Estados Unidos, convertidas a hora peninsular. ${CFP} ${CUADRO}`,
        en: `The Playoff is contested by 12 teams, announced on Sunday 6 December: Georgia, Utah, Notre Dame and Wake Forest sat out the first round. Times are those announced in the United States, converted to mainland Spanish time. ${CFP} ${CUADRO}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Primera ronda. BYU ganó 31-21 a Indiana. [[src:byu-cfp-indiana-2026]] [[src:indiana-cfp-byu-2026]] Iowa venció 25-24 a Tennessee. [[src:iowa-cfp-r1-2026]] [[src:tennessee-cfp-r1-2026]] Texas superó 44-18 a Boise State. [[src:boise-cfp-r1-2026]] [[src:texas-cfp-r1-2026]] Miami eliminó a Texas Tech por 35-33 tras dos prórrogas. [[src:texas-tech-cfp-r1-2026]] [[src:miami-cfp-r1-2026]]", en: "First round. BYU beat Indiana 31-21. [[src:byu-cfp-indiana-2026]] [[src:indiana-cfp-byu-2026]] Iowa edged Tennessee 25-24. [[src:iowa-cfp-r1-2026]] [[src:tennessee-cfp-r1-2026]] Texas beat Boise State 44-18. [[src:boise-cfp-r1-2026]] [[src:texas-cfp-r1-2026]] Miami knocked out Texas Tech 35-33 in double overtime. [[src:texas-tech-cfp-r1-2026]] [[src:miami-cfp-r1-2026]]" },
        { es: "Cuartos de final: Utah ganó 35-18 a Miami en el Fiesta Bowl. [[src:cfp-fiesta-bowl-2026]] Quedan el Cotton Bowl (Notre Dame contra Iowa), viernes 1 de enero a las 18:00; Peach Bowl (Georgia contra BYU), a las 22:00 [[src:byu-cfp-indiana-2026]], y Rose Bowl (Wake Forest contra Texas), sábado 2 a las 02:00.", en: "Quarter-finals: Utah beat Miami 35-18 in the Fiesta Bowl. [[src:cfp-fiesta-bowl-2026]] Still to come: the Cotton Bowl (Notre Dame v Iowa), Friday 1 January at 18:00; Peach Bowl (Georgia v BYU) at 22:00 [[src:byu-cfp-indiana-2026]], and Rose Bowl (Wake Forest v Texas), Saturday 2 at 02:00." },
        { es: "Semifinales: Orange Bowl, viernes 15 de enero a la 01:30. Sugar Bowl, con Utah, sábado 16 de enero a la 01:30.", en: "Semi-finals: Orange Bowl, Friday 15 January at 01:30. Sugar Bowl, with Utah, Saturday 16 January at 01:30." },
        { es: "Final: martes 26 de enero de 2027 a la 01:30, en el Allegiant Stadium de Las Vegas.", en: "Final: Tuesday 26 January 2027 at 01:30, at Allegiant Stadium in Las Vegas." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "El cuadro completo, con los doce equipos y los cuatro cruces de cuartos, está en [[link:articles/college-football-playoff-2026-cuadro-fechas-horarios-espana|nuestra guía del Playoff]]. Para entender el formato y por qué importan los rankings, tienes [[link:articles/que-es-el-college-football|qué es el college football]] y nuestros [[link:rankings|rankings]].",
        en: "The full bracket, with the twelve teams and all four quarterfinal matchups, is in [[link:articles/college-football-playoff-2026-cuadro-fechas-horarios-espana|our Playoff guide]]. To understand the format and why the rankings matter, see [[link:articles/que-es-el-college-football|what college football is]] and our [[link:rankings|rankings]].",
      },
    },

    { type: "heading", level: 2, id: "pendiente", text: { es: "Lo que no está claro", en: "What is unclear" } },
    {
      type: "list",
      items: [
        { es: "Quién emite el Playoff en España. El paquete de DAZN que describe la prensa para España no lo incluye, y Disney+ no lo ha confirmado en ninguna página oficial que hayamos leído.", en: "Who shows the Playoff in Spain. The DAZN package the press describes for Spain does not include it, and Disney+ has not confirmed it on any official page we have read." },
        { es: "Los precios oficiales en España de los dos servicios.", en: "The two services' official prices in Spain." },
        { es: "Si las retransmisiones tienen comentarios en español.", en: "Whether the broadcasts have Spanish commentary." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Actualizaremos esta página cuando alguno de los dos operadores lo aclare. Para la NFL, la guía es [[link:articles/donde-ver-nfl-espana-2026|dónde ver la NFL en España]].",
        en: "We will update this page when either broadcaster clarifies it. For the NFL, the guide is [[link:articles/donde-ver-nfl-espana-2026|where to watch the NFL in Spain]].",
      },
    },
  ],
};
