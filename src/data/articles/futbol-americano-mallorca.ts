import type { Article } from "@/types";

const CLUB = "[[src:voltors-club]]";
const COPA = "[[src:fefa-copa-espana-resultados]]";
const SEMI = "[[src:fefa-copa-espana-2026-semifinal]]";
const EVENTO = "[[src:fefa-evento-final-copa-espana-2026]]";
const LNFA = "[[src:fefa-lnfa-2025-26]]";
const CAL = "[[src:fefa-calendario-2026-27]]";
const PALMARES = "[[src:fefa-palmares]]";

/**
 * Guide to American football in Mallorca, written on 12-12-2026 from data
 * already verified in the repository: the Voltors team entry, the season
 * data and the sources behind the Copa de España preview.
 *
 * Nothing here was researched anew. The Copa de España final is on
 * 19-12-2026, a week after publication: the guide states it as a fixture and
 * has to be updated with the result. The club's claim of playing in Serie A
 * since 2017-18 has not been cross-checked with FEFA and is listed as pending
 * rather than stated.
 */
export const futbolAmericanoMallorca: Article = {
  id: "futbol-americano-mallorca",
  slug: "futbol-americano-mallorca",
  title: {
    es: "Fútbol americano en Mallorca: Mallorca Voltors, liga, Copa y dónde juegan",
    en: "American football in Mallorca: Mallorca Voltors, league, cup and where they play",
  },
  subtitle: {
    es: "Un club fundado en 1987, el único de fuera de Madrid en su conferencia de la LNFA y finalista de la Copa de España de 2026. En qué liga juega, qué ha ganado y dónde está su campo.",
    en: "A club founded in 1987, the only one from outside Madrid in its LNFA conference and a 2026 Copa de España finalist. Which league it plays in, what it has won and where its ground is.",
  },
  excerpt: {
    es: "Mallorca Voltors juega la LNFA, la máxima categoría, y el 19 de diciembre de 2026 disputa la final de la Copa de España ante Badalona Dracs. Guía del club de Palma: historia, palmarés, liga y campo.",
    en: "Mallorca Voltors play in the LNFA, the top flight, and on 19 December 2026 they contest the Copa de España final against Badalona Dracs. A guide to the Palma club: history, honours, league and ground.",
  },
  seo: {
    title: {
      es: "Fútbol americano en Mallorca: Mallorca Voltors, liga y Copa",
      en: "American football in Mallorca: Mallorca Voltors, league, cup",
    },
    description: {
      es: "Fútbol americano en Mallorca: Mallorca Voltors, club de Palma fundado en 1987, juega la LNFA en 2026-27 y la final de la Copa de España de 2026. Historia, palmarés y campo de Son Moix.",
      en: "American football in Mallorca: Mallorca Voltors, the Palma club founded in 1987, play the 2026-27 LNFA and the 2026 Copa de España final. History, honours and the Son Moix ground.",
    },
  },
  heroImage: {
    url: "/images/spain/voltors-pioners-2015-b-commons.jpg",
    alt: {
      es: "Choque en la línea de scrimmage en el Mallorca Voltors-L'Hospitalet Pioners del 31 de enero de 2015.",
      en: "Contact at the line of scrimmage in Mallorca Voltors vs L'Hospitalet Pioners on 31 January 2015.",
    },
    width: 1600,
    height: 1066,
    photographer: "Javier Rodríguez",
    source: "https://commons.wikimedia.org/wiki/File:Mallorca_VOLTORS_vs_L'Hospitalet_PIONERS_(16634444012).jpg",
    license: "CC BY-SA 2.0",
  },
  authorId: "jordi-sanchez",
  category: "equipos",
  tags: ["Mallorca", "Palma", "Islas Baleares", "Mallorca Voltors", "LNFA", "Copa de España", "Guía", "2026-27"],
  relatedTeamIds: ["mallorca-voltors", "badalona-dracs"],
  relatedCompetitionIds: ["lnfa", "lnfa-2", "copa-espana"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-12",
  updatedAt: "2026-12-12",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-12",
  readingTimeMinutes: 4,
  sourceIds: [
    "voltors-club",
    "fefa-team-voltors",
    "voltors-correo-2026-10-05",
    "fefa-palmares",
    "fefa-calendario-2026-27",
    "fefa-lnfa-2025-26",
    "fefa-copa-espana-resultados",
    "fefa-copa-espana-2026-semifinal",
    "fefa-copa-espana-2025-semifinal",
    "fefa-evento-final-copa-espana-2026",
  ],
  content: [
    {
      type: "callout",
      title: { es: "En resumen", en: "In short" },
      text: {
        es: `Mallorca Voltors es el club de [[link:teams/islas-baleares|fútbol americano de Mallorca]]: se fundó en 1987 según su propia web, tiene su base en Son Moix, en Palma, ${CLUB} y ganó la LNFA 2 en 2014. ${PALMARES} En 2026-27 juega la LNFA, la máxima categoría, ${CAL} y el 19 de diciembre de 2026 disputa la final de la Copa de España ante Badalona Dracs. ${EVENTO}`,
        en: `Mallorca Voltors are the club for [[link:teams/islas-baleares|American football in Mallorca]]: founded in 1987 according to their own website, based at Son Moix in Palma, ${CLUB} and LNFA 2 champions in 2014. ${PALMARES} In 2026-27 they play in the LNFA, the top flight, ${CAL} and on 19 December 2026 they contest the Copa de España final against Badalona Dracs. ${EVENTO}`,
      },
    },

    { type: "heading", level: 2, id: "mallorca-voltors", text: { es: "Mallorca Voltors: el club de fútbol americano de Palma", en: "Mallorca Voltors: Palma's American football club" } },
    {
      type: "paragraph",
      text: {
        es: `Según su propia web, los [[link:teams/mallorca-voltors|Mallorca Voltors]] se fundaron en 1987 y fueron el primer club de fútbol americano creado fuera de Cataluña. Es un club íntegramente amateur. ${CLUB} [[src:fefa-team-voltors]] La condición de primero fuera de Cataluña es una afirmación del club que no hemos podido contrastar con una segunda fuente.`,
        en: `According to their own website, the [[link:teams/mallorca-voltors|Mallorca Voltors]] were founded in 1987 and were the first American football club created outside Catalonia. It is a fully amateur club. ${CLUB} [[src:fefa-team-voltors]] Being the first outside Catalonia is the club's own claim, which we have not been able to check against a second source.`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `La misma página se presenta además como «los primeros en España». Esa versión más amplia no se sostiene: Badalona Dracs y Barcelona Búfals son anteriores. Lo que sí queda en pie es la fundación en 1987, el año en que nacieron los pioneros catalanes, como contamos en la [[link:articles/historia-futbol-americano-espana|historia del fútbol americano en España]]. ${CLUB}`,
        en: `The same page also presents the club as "the first in Spain". That broader version does not hold: Badalona Dracs and Barcelona Búfals are older. What does stand is the 1987 founding, the year the Catalan pioneers were born, as told in our [[link:articles/historia-futbol-americano-espana|history of American football in Spain]]. ${CLUB}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `El club se describe hoy reconstruido en torno a antiguos jugadores que ejercen funciones técnicas y directivas, y centrado en la cantera de 12 a 18 años. ${CLUB}`,
        en: `The club today describes itself as rebuilt around former players now in coaching and board roles, and focused on its 12-to-18 youth setup. ${CLUB}`,
      },
    },

    { type: "heading", level: 2, id: "liga", text: { es: "En qué liga juega: la LNFA 2026-27", en: "Which league they play in: the 2026-27 LNFA" } },
    {
      type: "paragraph",
      text: {
        es: `Los Voltors juegan en 2026-27 la [[link:competitions/lnfa|LNFA]], la máxima categoría del fútbol americano español, que disputan diez equipos en dos conferencias. Están en la Conferencia Oeste con cuatro clubes madrileños: Camioneros Coslada, Osos Rivas, Alcobendas Cavaliers y Las Rozas Black Demons, los vigentes campeones. La liga regular empieza el 16 de enero de 2027 y la Spanish Bowl XXXIII está fijada para el 22 de mayo de 2027. ${CAL}`,
        en: `In 2026-27 the Voltors play in the [[link:competitions/lnfa|LNFA]], the top flight of Spanish American football, contested by ten teams in two conferences. They are in the West Conference with four Madrid clubs: Camioneros Coslada, Osos Rivas, Alcobendas Cavaliers and Las Rozas Black Demons, the defending champions. The regular season starts on 16 January 2027 and Spanish Bowl XXXIII is set for 22 May 2027. ${CAL}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En la temporada anterior, la 2025-26, jugaron en la Conferencia Este y terminaron cuartos, con dos victorias, un empate y cinco derrotas, 154 puntos a favor y 175 en contra. ${LNFA} Cómo funcionan las categorías y los ascensos está explicado en la guía de la [[link:articles/liga-espanola-futbol-americano|liga española de fútbol americano]].`,
        en: `In the previous season, 2025-26, they played in the East Conference and finished fourth, with two wins, a tie and five losses, 154 points for and 175 against. ${LNFA} How the tiers and promotion work is explained in our guide to the [[link:articles/liga-espanola-futbol-americano|Spanish American football league]].`,
      },
    },

    { type: "heading", level: 2, id: "palmares", text: { es: "Palmarés de Mallorca Voltors", en: "Mallorca Voltors honours" } },
    {
      type: "paragraph",
      text: {
        es: `El único título nacional de los Voltors en el palmarés de la federación es la [[link:competitions/lnfa-2|LNFA 2]], la segunda categoría, de 2014, con Reus Imperials como finalista. ${PALMARES}`,
        en: `The Voltors' only national title in the federation's roll of honour is the 2014 [[link:competitions/lnfa-2|LNFA 2]], the second tier, with Reus Imperials as runners-up. ${PALMARES}`,
      },
    },

    { type: "heading", level: 2, id: "copa", text: { es: "La Copa de España: de dos semifinales perdidas a la final de 2026", en: "The Copa de España: from two lost semi-finals to the 2026 final" } },
    {
      type: "paragraph",
      text: {
        es: `Los Voltors juegan el sábado 19 de diciembre de 2026, a las 17:00, la final de la [[link:competitions/copa-de-espana|Copa de España]] ante los [[link:teams/badalona-dracs|Badalona Dracs]], en el Camp Municipal de Montigalà, en Badalona. ${EVENTO} La federación la presenta como la primera vez que el club lucha por un título nacional en sus casi 40 años. ${SEMI} Se clasificaron el 22 de noviembre al ganar 42-6 a los Santiago Black Ravens en Santiago de Compostela: empezaron perdiendo 6-0 y al descanso ganaban 35-6. El equipo lo dirige Isaac Delgado. ${SEMI}`,
        en: `On Saturday 19 December 2026, at 17:00, the Voltors play the [[link:competitions/copa-de-espana|Copa de España]] final against the [[link:teams/badalona-dracs|Badalona Dracs]] at the Camp Municipal de Montigalà in Badalona. ${EVENTO} The federation presents it as the first time the club has played for a national title in its almost 40 years. ${SEMI} They qualified on 22 November with a 42-6 win over the Santiago Black Ravens in Santiago de Compostela: they fell 6-0 behind and led 35-6 at half-time. The head coach is Isaac Delgado. ${SEMI}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Este es su recorrido en la Copa en las ediciones que recoge la federación: ${COPA}`,
        en: `This is their Copa record in the editions the federation lists: ${COPA}`,
      },
    },
    {
      type: "list",
      items: [
        { es: `2019: derrota 27-3 en el campo de Alcobendas Cavaliers, en octavos. ${COPA}`, en: `2019: a 27-3 loss at Alcobendas Cavaliers in the round of 16. ${COPA}` },
        { es: `2023: victoria 6-0 en el campo de Zaragoza Hurricanes, en octavos, y derrota 36-34 en el de Cavaliers, en cuartos. ${COPA}`, en: `2023: a 6-0 win at Zaragoza Hurricanes in the round of 16 and a 36-34 loss at Cavaliers in the quarter-finals. ${COPA}` },
        { es: `2024: victoria 27-26 en el campo de Cavaliers, en cuartos, y derrota 46-0 ante Las Rozas Black Demons, en semifinales. ${COPA}`, en: `2024: a 27-26 win at Cavaliers in the quarter-finals and a 46-0 loss to Las Rozas Black Demons in the semi-finals. ${COPA}` },
        { es: `2025: derrota 34-0 ante L'Hospitalet Pioners, en semifinales. ${COPA} [[src:fefa-copa-espana-2025-semifinal]]`, en: `2025: a 34-0 loss to L'Hospitalet Pioners in the semi-finals. ${COPA} [[src:fefa-copa-espana-2025-semifinal]]` },
        { es: `2026: victoria 42-6 ante Santiago Black Ravens, en semifinales, y final el 19 de diciembre. ${COPA} ${SEMI}`, en: `2026: a 42-6 win over the Santiago Black Ravens in the semi-finals, and the final on 19 December. ${COPA} ${SEMI}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Los cuatro partidos más recientes contra los Dracs son de liga: los Voltors ganaron 24-22 en enero de 2025 y empataron 20-20 en marzo de 2026, y perdieron los otros dos, 41-27 y 42-7. ${EVENTO} Fecha, entradas y cómo llegan los dos equipos están en la [[link:articles/final-copa-espana-2026-badalona-dracs-mallorca-voltors-previa|previa de la final de la Copa de España 2026]].`,
        en: `The four most recent games against the Dracs were league games: the Voltors won 24-22 in January 2025 and drew 20-20 in March 2026, and lost the other two, 41-27 and 42-7. ${EVENTO} Date, tickets and how both teams arrive are in our [[link:articles/final-copa-espana-2026-badalona-dracs-mallorca-voltors-previa|preview of the 2026 Copa de España final]].`,
      },
    },

    { type: "heading", level: 2, id: "campo", text: { es: "Dónde juega Mallorca Voltors", en: "Where Mallorca Voltors play" } },
    {
      type: "paragraph",
      text: {
        es: `Los Voltors tienen su base en Son Moix, en Palma. ${CLUB} El club nos confirmó por correo, el 5 de octubre de 2026, la ubicación de su campo en el Polideportivo Municipal de Son Moix. [[src:voltors-correo-2026-10-05]]`,
        en: `The Voltors are based at Son Moix, in Palma. ${CLUB} The club confirmed to us by email, on 5 October 2026, the location of its field at the Polideportivo Municipal de Son Moix. [[src:voltors-correo-2026-10-05]]`,
      },
    },

    {
      type: "placeholder",
      topic: { es: "Lo que aún falta", en: "Still to confirm" },
      pending: [
        { es: "El resultado de la final de la Copa de España del 19 de diciembre de 2026: esta guía se actualizará cuando se juegue.", en: "The result of the Copa de España final on 19 December 2026: this guide will be updated once it is played." },
        { es: "Desde cuándo juega el club en la máxima categoría: los Voltors dicen que desde 2017-18, y no lo hemos contrastado todavía con la federación.", en: "How long the club has been in the top flight: the Voltors say since 2017-18, and we have not yet checked it against the federation." },
        { es: "Otros clubes de fútbol americano o flag en las Islas Baleares: no tenemos ninguno documentado con fuente.", en: "Other American football or flag clubs in the Balearic Islands: we have none documented with a source." },
        { es: "Horarios de entrenamiento, categorías abiertas y cuotas, confirmados por el club.", en: "Training times, open age groups and fees, confirmed by the club." },
      ],
    },
    {
      type: "callout",
      title: { es: "¿Quieres jugar?", en: "Want to play?" },
      text: {
        es: "Edades, licencia, material y cuándo apuntarse a un club: lo explicamos en [[link:articles/como-empezar-a-jugar-futbol-americano-espana|cómo empezar a jugar al fútbol americano en España]].",
        en: "Ages, licence, equipment and when to join a club: it is all in [[link:articles/como-empezar-a-jugar-futbol-americano-espana|how to start playing American football in Spain]].",
      },
    },
  ],
};
