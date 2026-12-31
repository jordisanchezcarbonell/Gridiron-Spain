import type { Article } from "@/types";

const NFL = "[[src:nfl-mundo-vuelve-madrid-2026]]";
const CAM = "[[src:comunidad-madrid-nfl-protocolo-2026]]";
const CAM2 = "[[src:comunidad-madrid-nfl-patrocinio-2026]]";
const ENTRADAS = "[[src:nfl-entradas-madrid-2026]]";

/**
 * "What is known" page for the 2027 Madrid game. Nothing about the game
 * itself is announced yet. When the NFL names the team, the opponent, the
 * date or the ticket windows, update the summary, move the item out of the
 * pending list and add the source; once tickets are on sale this page should
 * become the full guide.
 */
export const nflMadrid2027: Article = {
  id: "nfl-madrid-2027",
  slug: "nfl-madrid-2027-fecha-equipos-entradas",
  title: {
    es: "NFL Madrid 2027: qué se sabe del partido, las fechas y las entradas",
    en: "NFL Madrid 2027: what is known about the game, the dates and the tickets",
  },
  subtitle: {
    es: "Habrá partido de la NFL en Madrid en 2027: lo dicen la liga y la Comunidad de Madrid. Lo que todavía no hay es fecha, equipos ni entradas a la venta.",
    en: "There will be an NFL game in Madrid in 2027: the league and the Madrid regional government say so. What does not exist yet is a date, teams or tickets on sale.",
  },
  excerpt: {
    es: "Qué está confirmado, qué no, cuándo se anunció cada cosa el año pasado y cuánto costaron las entradas de 2026. Con fuentes oficiales.",
    en: "What is confirmed, what is not, when each step was announced last year and what 2026 tickets cost. With official sources.",
  },
  seo: {
    title: {
      es: "NFL Madrid 2027: fecha, equipos y entradas, lo que se sabe",
      en: "NFL Madrid 2027: date, teams and tickets, what is known",
    },
    description: {
      es: "La NFL volverá a Madrid en 2027. Aún no hay fecha, equipos ni entradas: qué está confirmado, cuándo se anunció todo en 2026 y cuánto costaron las entradas.",
      en: "The NFL returns to Madrid in 2027. No date, teams or tickets yet: what is confirmed, when everything was announced in 2026 and what tickets cost.",
    },
  },
  heroImage: {
    url: "/images/nfl/madrid/bernabeu-falcons-bengals-2026-commons.jpg",
    alt: {
      es: "El Santiago Bernabéu lleno durante el Atlanta Falcons-Cincinnati Bengals, el 8 de noviembre de 2026. Imagen de archivo.",
      en: "A packed Santiago Bernabéu during Atlanta Falcons vs Cincinnati Bengals on 8 November 2026. Archive image.",
    },
    width: 1600,
    height: 1200,
    photographer: "Badefa",
    source: "https://commons.wikimedia.org/wiki/File:2026_NFL_Madrid_Game_2.jpg",
    license: "CC0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "NFL Madrid", "Madrid 2027", "Entradas", "Bernabéu", "2027"],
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
    "nfl-mundo-vuelve-madrid-2026", "comunidad-madrid-nfl-protocolo-2026", "comunidad-madrid-nfl-patrocinio-2026",
    "nfl-entradas-madrid-2026", "nfl-global-markets-2026", "madrid26-bengals-press-release",
    "ap-bengals-falcons-madrid-2026", "espn-madrid-recap-2025",
    "cardinals-internacionales-2027", "espn-internacionales-2027",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `Madrid tendrá partido de la NFL en 2027. A 31 de diciembre de 2026 no hemos encontrado anuncio oficial de la fecha, los equipos ni la venta de entradas, y no existe todavía ninguna venta oficial: desconfía de quien ofrezca entradas ahora. ${NFL} ${CAM}`,
        en: `Madrid will host an NFL game in 2027. As of 31 December 2026 we have found no official announcement of the date, the teams or ticket sales, and there is no official sale yet: be wary of anyone offering tickets now. ${NFL} ${CAM}`,
      },
    },

    { type: "heading", level: 2, id: "confirmado", text: { es: "Qué está confirmado", en: "What is confirmed" } },
    {
      type: "paragraph",
      text: {
        es: `Al anunciar el regreso de la liga en 2026, la NFL explicó que se había firmado «un acuerdo multianual para que Madrid sea también la casa de la NFL en 2027». ${NFL} La Comunidad de Madrid lo detalla más: el acuerdo «contempla, además, la llegada de un nuevo encuentro en 2027, estableciendo a Madrid como base exclusiva de la NFL en el país, en ese periodo». ${CAM} En mayo, el Gobierno regional volvió a hablar de «un tercer encuentro en 2027». ${CAM2}`,
        en: `When it announced the league's return in 2026, the NFL said that "a multi-year agreement" had been signed "for Madrid to be the home of the NFL in 2027 too". ${NFL} The Madrid regional government is more specific: the agreement "also provides for a further game in 2027, establishing Madrid as the NFL's exclusive base in the country during that period". ${CAM} In May, the regional government again referred to "a third game in 2027". ${CAM2}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los dos partidos jugados hasta ahora fueron en el Santiago Bernabéu, pero los textos oficiales que hemos leído no dicen expresamente que el de 2027 vaya a jugarse allí. ${CAM} ${CAM2}`,
        en: `Both games so far were played at the Santiago Bernabéu, but the official texts we have read do not expressly say that the 2027 game will be played there. ${CAM} ${CAM2}`,
      },
    },

    { type: "heading", level: 2, id: "pendiente", text: { es: "Qué no se sabe todavía", en: "What is not known yet" } },
    {
      type: "list",
      items: [
        { es: "La fecha del partido.", en: "The date of the game." },
        { es: "Los dos equipos y cuál será el local.", en: "The two teams and which one will be the home side." },
        { es: "El estadio, que no figura expresamente en los anuncios oficiales.", en: "The stadium, which is not expressly named in the official announcements." },
        { es: "Cuándo salen a la venta las entradas y a qué precio.", en: "When tickets go on sale and at what price." },
      ],
    },

    { type: "heading", level: 2, id: "cuando", text: { es: "Cuándo se anunció todo en 2026", en: "When everything was announced in 2026" } },
    {
      type: "paragraph",
      text: {
        es: "No hay calendario oficial para los anuncios de 2027. Como referencia, así fue el del partido de 2026:",
        en: "There is no official timetable for the 2027 announcements. For reference, this is how it went for the 2026 game:",
      },
    },
    {
      type: "list",
      items: [
        { es: `2 de febrero: la NFL y la Comunidad de Madrid anuncian que habrá partido. ${NFL} ${CAM}`, en: `2 February: the NFL and the Madrid regional government announce that there will be a game. ${NFL} ${CAM}` },
        { es: "12 de mayo: se conocen el rival y la fecha, Falcons–Bengals el 8 de noviembre. [[src:madrid26-bengals-press-release]]", en: "12 May: the opponent and the date are announced, Falcons–Bengals on 8 November. [[src:madrid26-bengals-press-release]]" },
        { es: `5 de junio: salen a la venta las entradas VIP. ${ENTRADAS}`, en: `5 June: VIP tickets go on sale. ${ENTRADAS}` },
        { es: `9 de julio: empieza la venta general. ${ENTRADAS}`, en: `9 July: general sale opens. ${ENTRADAS}` },
      ],
    },

    { type: "heading", level: 2, id: "precios", text: { es: "Cuánto costaron las entradas en 2026", en: "What tickets cost in 2026" } },
    {
      type: "paragraph",
      text: {
        es: `Los precios de 2027 no existen todavía. En 2026 hubo diez categorías, con precio final todo incluido: de 93,40 euros la más barata (categoría 10) a 438,75 euros la más cara (categoría 1). Las entradas infantiles costaban 47,08 euros en la categoría 10 y 66,15 en la 8. ${ENTRADAS}`,
        en: `2027 prices do not exist yet. In 2026 there were ten categories, with all-in final prices: from 93.40 euros for the cheapest (category 10) to 438.75 euros for the most expensive (category 1). Child tickets cost 47.08 euros in category 10 and 66.15 in category 8. ${ENTRADAS}`,
      },
    },

    { type: "heading", level: 2, id: "equipos", text: { es: "Qué equipos podrían venir", en: "Which teams could come" } },
    {
      type: "paragraph",
      text: {
        es: "No hay ningún equipo anunciado, y todo lo que se publique antes del anuncio oficial es especulación. El único dato objetivo es qué franquicias tienen derechos comerciales en España dentro del programa de mercados globales de la NFL: Chicago Bears, Kansas City Chiefs y Miami Dolphins. [[src:nfl-global-markets-2026]] Tener esos derechos no garantiza jugar aquí: los Falcons, locales en 2026, no los tenían en España.",
        en: "No team has been announced, and anything published before the official announcement is speculation. The only objective fact is which franchises hold marketing rights in Spain under the NFL's Global Markets Program: the Chicago Bears, Kansas City Chiefs and Miami Dolphins. [[src:nfl-global-markets-2026]] Holding those rights does not guarantee playing here: the Falcons, the home team in 2026, did not hold them in Spain.",
      },
    },

    {
      type: "paragraph",
      text: {
        es: "Sí ha cambiado una regla que amplía las opciones. En mayo de 2026 los propietarios aprobaron que la liga organice hasta diez partidos internacionales en 2027, y los equipos ya no podrán proteger ninguno de sus partidos en casa para evitar que se juegue fuera de Estados Unidos. [[src:cardinals-internacionales-2027]] [[src:espn-internacionales-2027]]",
        en: "One rule change does widen the options. In May 2026 the owners approved up to ten league-run international games for 2027, and teams can no longer protect any of their home games from being moved abroad. [[src:cardinals-internacionales-2027]] [[src:espn-internacionales-2027]]",
      },
    },

    { type: "heading", level: 2, id: "anteriores", text: { es: "Los dos partidos jugados", en: "The two games played so far" } },
    {
      type: "list",
      items: [
        { es: `16 de noviembre de 2025: Miami Dolphins 16-13 Washington Commanders, ante 78.610 espectadores. [[src:espn-madrid-recap-2025]] ${CAM2}`, en: `16 November 2025: Miami Dolphins 16-13 Washington Commanders, in front of 78,610 spectators. [[src:espn-madrid-recap-2025]] ${CAM2}` },
        { es: "8 de noviembre de 2026: Cincinnati Bengals 34-17 Atlanta Falcons, ante 78.660. La [[link:articles/nfl-madrid-2026-falcons-bengals-cronica|crónica]] y la [[link:articles/nfl-madrid-2026-falcons-bengals-guia|guía de aquel partido]] siguen disponibles. [[src:ap-bengals-falcons-madrid-2026]]", en: "8 November 2026: Cincinnati Bengals 34-17 Atlanta Falcons, in front of 78,660. The [[link:articles/nfl-madrid-2026-falcons-bengals-cronica|match report]] and the [[link:articles/nfl-madrid-2026-falcons-bengals-guia|guide to that game]] are still available. [[src:ap-bengals-falcons-madrid-2026]]" },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Actualizaremos esta página con cada anuncio oficial.",
        en: "We will update this page with every official announcement.",
      },
    },
  ],
};
