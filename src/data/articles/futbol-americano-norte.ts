import type { Article } from "@/types";

const L2 = "[[src:fefa-lnfa2-page-2026-27]]";
const L2_PREV = "[[src:fefa-lnfa2-2025-26]]";
const LNFA = "[[src:fefa-lnfa-2025-26]]";
const PALMARES = "[[src:fefa-palmares]]";
const FLAG = "[[src:fefa-palmares-flag]]";
const MAR = "[[src:mariners-historia]]";
const COY = "[[src:coyotes-historia-archivo]]";
const COY_WIKI = "[[src:wiki-coyotes-es]]";
const COPA_FINAL = "[[src:fafa-copa-aragon-final-2026]]";

/**
 * Guide to American football in Asturias, Cantabria and the Basque Country,
 * written on 12-12-2026 from the four team entries already in the repository
 * plus two FEFA pages read again that day: the 2025-26 LNFA table and the
 * 2026-27 LNFA 2 page (North group and schedule).
 *
 * The Copa de Aragón final (Hurricanes v Mariners) is on 13-12-2026, the day
 * after publication: it is stated as a fixture and has to be updated with the
 * result. Founding years the sources do not support are left out.
 */
export const futbolAmericanoNorte: Article = {
  id: "futbol-americano-norte",
  slug: "futbol-americano-asturias-cantabria-pais-vasco",
  title: {
    es: "Fútbol americano en Asturias, Cantabria y País Vasco: clubes, liga y dónde juegan",
    en: "American football in Asturias, Cantabria and the Basque Country: clubs, league and where they play",
  },
  subtitle: {
    es: "Gijón Mariners, Cantabria Bisons, Coyotes Santurtzi y Berserkers Torrelavega: en qué liga juega cada uno en 2026-27, qué han ganado y en qué campo.",
    en: "Gijón Mariners, Cantabria Bisons, Coyotes Santurtzi and Berserkers Torrelavega: which league each plays in for 2026-27, what they have won and where their grounds are.",
  },
  excerpt: {
    es: "Tres clubes del Cantábrico comparten grupo en la LNFA 2 2026-27, que empieza el 9 de enero de 2027: Gijón Mariners, Cantabria Bisons y Coyotes Santurtzi. Guía de los clubes de Asturias, Cantabria y País Vasco.",
    en: "Three clubs from Spain's north coast share a group in the 2026-27 LNFA 2, which starts on 9 January 2027: Gijón Mariners, Cantabria Bisons and Coyotes Santurtzi. A guide to the clubs of Asturias, Cantabria and the Basque Country.",
  },
  seo: {
    title: {
      es: "Fútbol americano en Asturias, Cantabria y País Vasco: clubes",
      en: "American football in Asturias, Cantabria and the Basque Country",
    },
    description: {
      es: "Fútbol americano en Asturias, Cantabria y País Vasco: Gijón Mariners, Cantabria Bisons, Coyotes Santurtzi y Berserkers Torrelavega. Liga 2026-27, palmarés y campos.",
      en: "American football in Asturias, Cantabria and the Basque Country: Gijón Mariners, Cantabria Bisons, Coyotes Santurtzi and Berserkers Torrelavega. 2026-27 league, honours and grounds.",
    },
  },
  heroImage: {
    url: "/images/spain/pioners-gijon-commons.jpg",
    alt: {
      es: "Jugadores de L'Hospitalet Pioners durante un partido en Gijón, según Wikimedia Commons.",
      en: "L'Hospitalet Pioners players during a game in Gijón, according to Wikimedia Commons.",
    },
    width: 1600,
    height: 1200,
    photographer: "Banderas",
    source: "https://commons.wikimedia.org/wiki/File:Lhospitalet_pioners_1.JPG",
    license: "Dominio público",
  },
  authorId: "jordi-sanchez",
  category: "equipos",
  tags: ["Asturias", "Cantabria", "País Vasco", "Gijón", "Santander", "Bilbao", "Gijón Mariners", "Coyotes Santurtzi", "Cantabria Bisons", "LNFA 2", "Guía", "2026-27"],
  relatedTeamIds: ["gijon-mariners", "santurtzi-coyotes", "cantabria-bisons", "torrelavega-berserkers", "valladolid-penguins", "zaragoza-hurricanes"],
  relatedCompetitionIds: ["lnfa-2", "lnfa", "spanish-flag-bowl"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-12",
  updatedAt: "2026-12-29",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-12",
  readingTimeMinutes: 5,
  sourceIds: [
    "fefa-lnfa2-page-2026-27",
    "fefa-lnfa2-2025-26",
    "fefa-lnfa-2025-26",
    "fefa-lnfa-mariners-descenso-2026",
    "fefa-palmares",
    "fefa-palmares-flag",
    "fefa-team-mariners",
    "mariners-historia",
    "wiki-mariners-es",
    "fefa-team-coyotes",
    "coyotes-historia-archivo",
    "wiki-coyotes-es",
    "fefa-team-bisons",
    "wiki-bisons-es",
    "fefa-team-berserkers",
    "red39300-berserkers",
    "fafa-copa-aragon-final-2026",
    "fafa-copa-aragon-semifinal-2026",
    "fafa-liga-aragonesa-2027",
  ],
  content: [
    {
      type: "callout",
      title: { es: "En resumen", en: "In short" },
      text: {
        es: `En el norte hay cuatro clubes documentados: Gijón Mariners en [[link:teams/asturias|Asturias]], Cantabria Bisons y Berserkers Torrelavega en [[link:teams/cantabria|Cantabria]] y Coyotes Santurtzi en el [[link:teams/pais-vasco|País Vasco]]. Mariners, Bisons y Coyotes juegan en 2026-27 el grupo Norte de la LNFA 2, la segunda categoría, que empieza el 9 de enero de 2027. ${L2} Antes, los Mariners llegaron a la final de la Copa de Aragón, convocada para el domingo 13 de diciembre de 2026 en Zaragoza. ${COPA_FINAL}`,
        en: `There are four documented clubs in the north: Gijón Mariners in [[link:teams/asturias|Asturias]], Cantabria Bisons and Berserkers Torrelavega in [[link:teams/cantabria|Cantabria]], and Coyotes Santurtzi in the [[link:teams/pais-vasco|Basque Country]]. In 2026-27 the Mariners, Bisons and Coyotes play in the North group of LNFA 2, the second tier, which starts on 9 January 2027. ${L2} Before that, the Mariners reached the Copa de Aragón final, scheduled for Sunday 13 December 2026 in Zaragoza. ${COPA_FINAL}`,
      },
    },

    { type: "heading", level: 2, id: "liga", text: { es: "La liga 2026-27: el grupo Norte de la LNFA 2", en: "The 2026-27 league: the LNFA 2 North group" } },
    {
      type: "paragraph",
      text: {
        es: `La [[link:competitions/lnfa-2|LNFA 2]] de 2026-27 tiene cuatro grupos: Cataluña, Madrid, Norte y Sur/Levante. El grupo Norte lo forman cuatro equipos: Cantabria Bisons, Coyotes Santurtzi, Gijón Mariners y [[link:teams/valladolid-penguins|Valladolid Penguins]]. Juegan todos contra todos a doble vuelta, en seis jornadas entre el 9 de enero y el 20 de marzo de 2027. ${L2} Los Berserkers Torrelavega, que jugaron ese grupo en 2025-26, no figuran en la clasificación ni en el calendario de este año. ${L2} ${L2_PREV}`,
        en: `The 2026-27 [[link:competitions/lnfa-2|LNFA 2]] has four groups: Catalonia, Madrid, North and South/Levante. The North group has four teams: Cantabria Bisons, Coyotes Santurtzi, Gijón Mariners and [[link:teams/valladolid-penguins|Valladolid Penguins]]. They play each other home and away, over six rounds between 9 January and 20 March 2027. ${L2} Berserkers Torrelavega, who played in that group in 2025-26, do not appear in this season's standings or schedule. ${L2} ${L2_PREV}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Este es el calendario de los tres clubes del Cantábrico entre sí y contra Valladolid, con el equipo local primero. La federación todavía no ha publicado los horarios. ${L2}`,
        en: `This is the schedule for the three north-coast clubs against each other and against Valladolid, home team first. The federation has not yet published kick-off times. ${L2}`,
      },
    },
    {
      type: "list",
      items: [
        { es: `9 de enero: Gijón Mariners-Cantabria Bisons y Coyotes Santurtzi-Valladolid Penguins. ${L2}`, en: `9 January: Gijón Mariners v Cantabria Bisons and Coyotes Santurtzi v Valladolid Penguins. ${L2}` },
        { es: `23 de enero: Cantabria Bisons-Gijón Mariners y Valladolid Penguins-Coyotes Santurtzi. ${L2}`, en: `23 January: Cantabria Bisons v Gijón Mariners and Valladolid Penguins v Coyotes Santurtzi. ${L2}` },
        { es: `6 de febrero: Gijón Mariners-Coyotes Santurtzi y Cantabria Bisons-Valladolid Penguins. ${L2}`, en: `6 February: Gijón Mariners v Coyotes Santurtzi and Cantabria Bisons v Valladolid Penguins. ${L2}` },
        { es: `20 de febrero: Coyotes Santurtzi-Gijón Mariners y Valladolid Penguins-Cantabria Bisons. ${L2}`, en: `20 February: Coyotes Santurtzi v Gijón Mariners and Valladolid Penguins v Cantabria Bisons. ${L2}` },
        { es: `6 de marzo: Cantabria Bisons-Coyotes Santurtzi y Gijón Mariners-Valladolid Penguins. ${L2}`, en: `6 March: Cantabria Bisons v Coyotes Santurtzi and Gijón Mariners v Valladolid Penguins. ${L2}` },
        { es: `20 de marzo: Coyotes Santurtzi-Cantabria Bisons y Valladolid Penguins-Gijón Mariners. ${L2}`, en: `20 March: Coyotes Santurtzi v Cantabria Bisons and Valladolid Penguins v Gijón Mariners. ${L2}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `La Federación Aragonesa publica además un calendario titulado Liga Aragonesa de Fútbol Americano 2027 con estos mismos cuatro clubes y la misma fecha de inicio, el 9 de enero de 2027. [[src:fafa-liga-aragonesa-2027]] No hemos confirmado si se trata de la misma competición con otro nombre. Cómo funcionan las categorías y los ascensos está en la guía de la [[link:articles/liga-espanola-futbol-americano|liga española de fútbol americano]].`,
        en: `The Aragonese federation also publishes a schedule titled Liga Aragonesa de Fútbol Americano 2027 with these same four clubs and the same start date, 9 January 2027. [[src:fafa-liga-aragonesa-2027]] We have not confirmed whether it is the same competition under another name. How the tiers and promotion work is in our guide to the [[link:articles/liga-espanola-futbol-americano|Spanish American football league]].`,
      },
    },

    { type: "heading", level: 2, id: "asturias", text: { es: "Asturias: Gijón Mariners", en: "Asturias: Gijón Mariners" } },
    {
      type: "paragraph",
      text: {
        es: `Los [[link:teams/gijon-mariners|Gijón Mariners]] nacieron de los partidos de flag que se jugaban los sábados en la Playa de Poniente de Gijón: el primero fue el 12 de abril de 2001. En 2007, tras ganar un torneo en Oporto, entraron en la LNFA y terminaron quintos en su primer año. ${MAR} Juegan en el Complejo Deportivo Las Mestas, según la ficha de la federación. [[src:fefa-team-mariners]]`,
        en: `The [[link:teams/gijon-mariners|Gijón Mariners]] grew out of the flag games played on Saturdays on Gijón's Playa de Poniente: the first was on 12 April 2001. In 2007, after winning a tournament in Porto, they joined the LNFA and finished fifth in their first year. ${MAR} They play at the Complejo Deportivo Las Mestas, according to the federation's team page. [[src:fefa-team-mariners]]`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En 2025-26 jugaron la LNFA, la máxima categoría, y terminaron últimos de la Conferencia Oeste con una victoria, un empate y seis derrotas. Empataron 20-20 con Osos Rivas y ganaron 21-11 a Zaragoza Hurricanes. ${LNFA} Descendieron en la última jornada, al perder 7-21 en casa ante Camioneros Coslada. [[src:fefa-lnfa-mariners-descenso-2026]] ${LNFA}`,
        en: `In 2025-26 they played in the LNFA, the top flight, and finished bottom of the West Conference with one win, one tie and six losses. They drew 20-20 with Osos Rivas and beat Zaragoza Hurricanes 21-11. ${LNFA} They were relegated on the final day, losing 7-21 at home to Camioneros Coslada. [[src:fefa-lnfa-mariners-descenso-2026]] ${LNFA}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Son finalistas de la Copa de Aragón de 2026. La final estaba convocada para el domingo 13 de diciembre, a las 12:00, contra los [[link:teams/zaragoza-hurricanes|Zaragoza Hurricanes]] en el CDM Movera, en Zaragoza. Llegaron a ella porque su rival no se presentó a la semifinal. ${COPA_FINAL} A 16 de diciembre no hemos encontrado el resultado publicado. Más sobre el rival, en la guía del [[link:articles/futbol-americano-zaragoza|fútbol americano en Zaragoza]].`,
        en: `They are 2026 Copa de Aragón finalists. The final was scheduled for Sunday 13 December, at 12:00, against the [[link:teams/zaragoza-hurricanes|Zaragoza Hurricanes]] at CDM Movera in Zaragoza. They reached it because their opponents did not turn up for the semi-final. ${COPA_FINAL} As of 16 December we have not found the result published. There is more on their opponents in our guide to [[link:articles/futbol-americano-zaragoza|American football in Zaragoza]].`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Gijón acogió además, en Las Mestas, la final de la LNFA de 2018, en la que Badalona Dracs ganó a Murcia Cobras. ${PALMARES}`,
        en: `Gijón also hosted the 2018 LNFA final, at Las Mestas, in which Badalona Dracs beat Murcia Cobras. ${PALMARES}`,
      },
    },

    { type: "heading", level: 3, id: "flag-gijon", text: { es: "Gijón y el flag: siete títulos nacionales", en: "Gijón and flag football: seven national titles" } },
    {
      type: "paragraph",
      text: {
        es: `Donde más ha ganado Gijón es en el flag. Los Mariners fueron campeones de la Spanish Flag Bowl en categoría open en 2011 y subcampeones en 2013. ${FLAG} En categoría femenina, el título fue seis años seguidos para un equipo de Gijón: las Gijón Mariners Girls en 2013 y 2014 y las Gijón Foxes 82 de 2015 a 2018. ${FLAG} Las Mariners Girls fueron además subcampeonas en 2012, 2017, 2021 y 2023, y las Foxes 82 en 2019. La final de 2013 fue asturiana: las Mariners Girls ganaron a las Oviedo Madbulls. ${FLAG}`,
        en: `Gijón's biggest successes have come in flag football. The Mariners won the Spanish Flag Bowl in the open category in 2011 and were runners-up in 2013. ${FLAG} In the women's category the title went to a Gijón team six years running: Gijón Mariners Girls in 2013 and 2014 and Gijón Foxes 82 from 2015 to 2018. ${FLAG} The Mariners Girls were also runners-up in 2012, 2017, 2021 and 2023, and Foxes 82 in 2019. The 2013 final was an all-Asturian one: the Mariners Girls beat Oviedo Madbulls. ${FLAG}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En tackle, el equipo femenino de los Mariners fue subcampeón de la LNFA Femenina 2 en 2019. ${PALMARES} Si no conoces la modalidad, aquí están las [[link:articles/reglas-flag-football|reglas del flag football]].`,
        en: `In tackle, the Mariners' women's team were LNFA Femenina 2 runners-up in 2019. ${PALMARES} If the format is new to you, here are the [[link:articles/reglas-flag-football|rules of flag football]].`,
      },
    },

    { type: "heading", level: 2, id: "pais-vasco", text: { es: "País Vasco: Coyotes Santurtzi", en: "Basque Country: Coyotes Santurtzi" } },
    {
      type: "paragraph",
      text: {
        es: `Los [[link:teams/santurtzi-coyotes|Coyotes Santurtzi]] nacieron en 1998 de un grupo de amigos, entre ellos varios antiguos jugadores de los desaparecidos Bilbao Cougars, y se constituyeron formalmente el 12 de julio de 2000. ${COY} ${COY_WIKI} Aquellos Cougars habían sido finalistas de la Copa de España de 1998, que perdieron 8-6 ante Badalona Dracs. ${PALMARES}`,
        en: `[[link:teams/santurtzi-coyotes|Coyotes Santurtzi]] were born in 1998 out of a group of friends, among them several former players of the defunct Bilbao Cougars, and were formally constituted on 12 July 2000. ${COY} ${COY_WIKI} Those Cougars had been finalists in the 1998 Copa de España, which they lost 8-6 to Badalona Dracs. ${PALMARES}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Sin rivales de tackle cerca, los Coyotes compitieron durante años en las ligas madrileñas. Según el club, en 2003 ganaron la final de Madrid a Las Rozas Black Demons y terminaron subcampeones de la fase final nacional jugada en Sevilla. ${COY} ${COY_WIKI} Jugaron en la máxima categoría entre 2010 y 2017, ${COY_WIKI} y el 27 de abril de 2019 ganaron en casa la final de la Liga Norte, 23-18 a Cantabria Bisons. ${COY} ${COY_WIKI}`,
        en: `With no tackle opponents nearby, the Coyotes spent years competing in the Madrid leagues. According to the club, in 2003 they beat Las Rozas Black Demons in the Madrid final and finished runners-up in the national final four played in Seville. ${COY} ${COY_WIKI} They played in the top flight between 2010 and 2017, ${COY_WIKI} and on 27 April 2019 they won the Liga Norte final at home, 23-18 over Cantabria Bisons. ${COY} ${COY_WIKI}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En 2025-26 terminaron segundos del grupo Norte de la LNFA 2. ${L2_PREV} El 22 de noviembre de 2026 perdieron en casa la semifinal de la Copa de Aragón ante Zaragoza Hurricanes. El marcador no está claro: la federación aragonesa da 2-28 y la web del club zaragozano, 8-28. [[src:fafa-copa-aragon-semifinal-2026]] Su campo es el Polideportivo Mikel Trueba, según la ficha de la federación. [[src:fefa-team-coyotes]]`,
        en: `In 2025-26 they finished second in the LNFA 2 North group. ${L2_PREV} On 22 November 2026 they lost the Copa de Aragón semi-final at home to Zaragoza Hurricanes. The score is unclear: the Aragonese federation gives 2-28 and the Zaragoza club's website 8-28. [[src:fafa-copa-aragon-semifinal-2026]] Their ground is the Polideportivo Mikel Trueba, according to the federation's team page. [[src:fefa-team-coyotes]]`,
      },
    },

    { type: "heading", level: 2, id: "cantabria", text: { es: "Cantabria: Bisons y Berserkers", en: "Cantabria: Bisons and Berserkers" } },
    {
      type: "paragraph",
      text: {
        es: `Los [[link:teams/cantabria-bisons|Cantabria Bisons]] son el club de Santander. Wikipedia sitúa su fundación oficial el 11 de marzo de 2011, y es la única fuente que la recoge. [[src:wiki-bisons-es]] Jugaron el grupo Norte de la LNFA 2 en 2025-26 ${L2_PREV} y repiten en 2026-27. ${L2} Su campo es el Complejo Municipal de Deportes Ruth Beitia, según la ficha de la federación. [[src:fefa-team-bisons]]`,
        en: `The [[link:teams/cantabria-bisons|Cantabria Bisons]] are the Santander club. Wikipedia dates their official founding to 11 March 2011, and it is the only source that records it. [[src:wiki-bisons-es]] They played in the LNFA 2 North group in 2025-26 ${L2_PREV} and do so again in 2026-27. ${L2} Their ground is the Complejo Municipal de Deportes Ruth Beitia, according to the federation's team page. [[src:fefa-team-bisons]]`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los [[link:teams/torrelavega-berserkers|Berserkers Torrelavega]] juegan en el Polideportivo Óscar Freire. En la federación constan su paso por la LNFA 3 en 2020-21 y un cuarto puesto en el grupo Norte de la LNFA 2 en 2022. [[src:fefa-team-berserkers]] En 2025-26 volvieron a ser cuartos de ese grupo, con tres victorias y tres derrotas. ${L2_PREV} Su nombre legal es Club Deportivo Elemental Fútbol Americano Berserker. [[src:red39300-berserkers]] No hemos encontrado una fuente que dé su año de fundación, y no sabemos en qué competición juegan en 2026-27.`,
        en: `[[link:teams/torrelavega-berserkers|Berserkers Torrelavega]] play at the Polideportivo Óscar Freire. The federation records a season in LNFA 3 in 2020-21 and a fourth place in the LNFA 2 North group in 2022. [[src:fefa-team-berserkers]] In 2025-26 they were again fourth in that group, with three wins and three losses. ${L2_PREV} Their legal name is Club Deportivo Elemental Fútbol Americano Berserker. [[src:red39300-berserkers]] We have found no source giving their founding year, and we do not know which competition they play in for 2026-27.`,
      },
    },

    {
      type: "placeholder",
      topic: { es: "Lo que aún falta", en: "Still to confirm" },
      pending: [
        { es: "El resultado de la final de la Copa de Aragón del 13 de diciembre de 2026: no lo hemos encontrado publicado a 16 de diciembre.", en: "The result of the Copa de Aragón final on 13 December 2026: as of 16 December we have not found it published." },
        { es: "Horarios y campos de los partidos del grupo Norte de la LNFA 2, que la federación aún no ha fijado.", en: "Kick-off times and venues for the LNFA 2 North group games, which the federation has not yet set." },
        { es: "En qué competición juegan los Berserkers Torrelavega en 2026-27 y su año de fundación.", en: "Which competition Berserkers Torrelavega play in for 2026-27, and their founding year." },
        { es: "Si las Gijón Mariners Girls, las Gijón Foxes 82 y las Oviedo Madbulls siguen activas: solo las tenemos en el palmarés de la federación.", en: "Whether Gijón Mariners Girls, Gijón Foxes 82 and Oviedo Madbulls are still active: we only have them in the federation's roll of honour." },
        { es: "Otros clubes en Asturias, Cantabria, País Vasco, Navarra y La Rioja: no tenemos ninguno más documentado con fuente.", en: "Other clubs in Asturias, Cantabria, the Basque Country, Navarre and La Rioja: we have no others documented with a source." },
        { es: "Horarios de entrenamiento, categorías abiertas y cuotas, confirmados por cada club.", en: "Training times, open age groups and fees, confirmed by each club." },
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
