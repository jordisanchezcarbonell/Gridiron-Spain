import type { Article } from "@/types";

const L2 = "[[src:fefa-lnfa2-page-2026-27]]";
const PREV = "[[src:fefa-lnfa2-2025-26]]";
const FINAL = "[[src:fefa-lnfa2-final-2026]]";

/**
 * The 2026-27 LNFA 2 schedule, transcribed on 13-12-2026 from the federation's
 * season page (three tables and one regular-season schedule). Home team first,
 * as on that page. Venues are not listed there and are left out; kick-off times
 * shown as TBD are stated as not set. Background on 2025-26 comes from sources
 * already in the repository.
 */
export const lnfa2Calendario202627: Article = {
  id: "lnfa-2-2026-27-calendario",
  slug: "lnfa-2-2026-27-calendario-grupos-equipos",
  title: {
    es: "LNFA 2 2026-27: calendario completo, grupos y equipos",
    en: "LNFA 2 2026-27: full schedule, groups and teams",
  },
  subtitle: {
    es: "Dieciséis equipos en tres grupos y 52 partidos entre el 9 de enero y el 17 de abril de 2027: todas las jornadas de la segunda categoría.",
    en: "Sixteen teams in three groups and 52 games between 9 January and 17 April 2027: every round of Spain's second tier.",
  },
  excerpt: {
    es: "La LNFA 2 2026-27 empieza el 9 de enero de 2027 con 16 equipos en tres grupos: Cataluña, Madrid y Norte. Calendario completo jornada a jornada, con fechas y horarios publicados por la federación.",
    en: "The 2026-27 LNFA 2 starts on 9 January 2027 with 16 teams in three groups: Catalonia, Madrid and North. The full round-by-round schedule, with the dates and times published by the federation.",
  },
  seo: {
    title: {
      es: "LNFA 2 2026-27: calendario, grupos y equipos",
      en: "LNFA 2 2026-27: schedule, groups and teams",
    },
    description: {
      es: "Calendario de la LNFA 2 2026-27: 16 equipos en los grupos Cataluña, Madrid y Norte, 52 partidos del 9 de enero al 17 de abril de 2027. Fechas y horarios.",
      en: "LNFA 2 2026-27 schedule: 16 teams in the Catalonia, Madrid and North groups, 52 games from 9 January to 17 April 2027. Dates and kick-off times.",
    },
  },
  authorId: "jordi-sanchez",
  category: "competiciones",
  tags: ["LNFA 2", "Calendario", "2026-27", "FEFA", "Cataluña", "Madrid", "Norte", "Barberà Rookies", "Alcorcón Smilodons", "Gijón Mariners"],
  relatedTeamIds: ["argentona-bocs", "barbera-rookies", "barcelona-bufals", "barcelona-pagesos", "barcelona-uroloki", "castell-platja-daro-ducs", "reus-imperials", "alcorcon-smilodons", "tres-cantos-jabatos", "madrid-capitals", "pinto-goldbats", "cantabria-bisons", "santurtzi-coyotes", "gijon-mariners", "valladolid-penguins"],
  relatedCompetitionIds: ["lnfa-2", "lnfa"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-13",
  readingTimeMinutes: 5,
  sourceIds: ["fefa-lnfa2-page-2026-27", "fefa-lnfa2-2025-26", "fefa-lnfa2-final-2026", "fefa-lnfa-mariners-descenso-2026"],
  content: [
    {
      type: "callout",
      title: { es: "En resumen", en: "In short" },
      text: {
        es: `La LNFA 2 de 2026-27, la segunda categoría del fútbol americano español, empieza el sábado 9 de enero de 2027. El calendario que publica la federación tiene 16 equipos en tres grupos (Cataluña, Madrid y Norte) y 52 partidos de fase regular, el último el 17 de abril. ${L2} Aquí están todos, grupo por grupo, con el equipo local primero.`,
        en: `The 2026-27 LNFA 2, the second tier of Spanish American football, starts on Saturday 9 January 2027. The schedule published by the federation has 16 teams in three groups (Catalonia, Madrid and North) and 52 regular-season games, the last of them on 17 April. ${L2} Here they all are, group by group, home team first.`,
      },
    },

    { type: "heading", level: 2, id: "grupos", text: { es: "Los tres grupos y sus 16 equipos", en: "The three groups and their 16 teams" } },
    {
      type: "paragraph",
      text: {
        es: `La página de la [[link:competitions/lnfa-2|LNFA 2]] 2026-27 en la web de la federación muestra tres clasificaciones, todavía a cero, y un único calendario de fase regular. ${L2} No indica campos para ningún partido, y varios horarios siguen por fijar. ${L2}`,
        en: `The 2026-27 [[link:competitions/lnfa-2|LNFA 2]] page on the federation's website shows three tables, still blank, and a single regular-season schedule. ${L2} It gives no venue for any game, and several kick-off times are still to be set. ${L2}`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Cataluña (ocho equipos): [[link:teams/argentona-bocs|Argentona Bocs]], [[link:teams/barbera-rookies|Barberà Rookies]], [[link:teams/barcelona-bufals|Barcelona Búfals]], [[link:teams/barcelona-pagesos|Barcelona Pagesos]], [[link:teams/barcelona-uroloki|Barcelona Uroloki]], [[link:teams/castell-platja-daro-ducs|Castell-Platja d'Aro Ducs]], Lliçà de Vall Panthers y [[link:teams/reus-imperials|Reus Imperials]]. ${L2}`, en: `Catalonia (eight teams): [[link:teams/argentona-bocs|Argentona Bocs]], [[link:teams/barbera-rookies|Barberà Rookies]], [[link:teams/barcelona-bufals|Barcelona Búfals]], [[link:teams/barcelona-pagesos|Barcelona Pagesos]], [[link:teams/barcelona-uroloki|Barcelona Uroloki]], [[link:teams/castell-platja-daro-ducs|Castell-Platja d'Aro Ducs]], Lliçà de Vall Panthers and [[link:teams/reus-imperials|Reus Imperials]]. ${L2}` },
        { es: `Madrid (cuatro equipos): [[link:teams/alcorcon-smilodons|Alcorcón Smilodons]], [[link:teams/tres-cantos-jabatos|Jabatos Tres Cantos]], [[link:teams/madrid-capitals|Madrid Capitals]] y [[link:teams/pinto-goldbats|Pinto Goldbats]]. ${L2}`, en: `Madrid (four teams): [[link:teams/alcorcon-smilodons|Alcorcón Smilodons]], [[link:teams/tres-cantos-jabatos|Jabatos Tres Cantos]], [[link:teams/madrid-capitals|Madrid Capitals]] and [[link:teams/pinto-goldbats|Pinto Goldbats]]. ${L2}` },
        { es: `Norte (cuatro equipos): [[link:teams/cantabria-bisons|Cantabria Bisons]], [[link:teams/santurtzi-coyotes|Coyotes Santurtzi]], [[link:teams/gijon-mariners|Gijón Mariners]] y [[link:teams/valladolid-penguins|Valladolid Penguins]]. ${L2}`, en: `North (four teams): [[link:teams/cantabria-bisons|Cantabria Bisons]], [[link:teams/santurtzi-coyotes|Coyotes Santurtzi]], [[link:teams/gijon-mariners|Gijón Mariners]] and [[link:teams/valladolid-penguins|Valladolid Penguins]]. ${L2}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Es un formato distinto al del curso pasado. Para 2025-26 la federación anunció 29 equipos en cinco grupos basados en las ligas territoriales aragonesa, valenciana, andaluza, catalana y madrileña. ${PREV} En la página de 2026-27 no figura ningún club de Aragón, la Comunidad Valenciana ni Andalucía. ${L2} No hemos encontrado un anuncio de la federación que explique el cambio ni que diga si se añadirán más grupos.`,
        en: `The format differs from last season's. For 2025-26 the federation announced 29 teams in five groups based on the Aragonese, Valencian, Andalusian, Catalan and Madrid territorial leagues. ${PREV} No club from Aragon, the Valencian Community or Andalusia appears on the 2026-27 page. ${L2} We have not found a federation announcement explaining the change or saying whether more groups will be added.`,
      },
    },

    { type: "heading", level: 2, id: "cataluna", text: { es: "Grupo Cataluña: siete jornadas del 10 de enero al 4 de abril", en: "Catalonia group: seven rounds from 10 January to 4 April" } },
    {
      type: "paragraph",
      text: {
        es: `Los ocho equipos catalanes juegan una sola vuelta: siete jornadas y 28 partidos, todos con hora publicada. ${L2} Lliçà de Vall Panthers es el único de los 16 clubes que todavía no tiene ficha en Primer Down.`,
        en: `The eight Catalan teams play each other once: seven rounds and 28 games, all with a published kick-off time. ${L2} Lliçà de Vall Panthers are the only one of the 16 clubs without a Primer Down profile yet.`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Jornada 1, domingo 10 de enero: Castell-Platja d'Aro Ducs-Barberà Rookies y Barcelona Pagesos-Reus Imperials (12:00); Lliçà de Vall Panthers-Barcelona Búfals y Argentona Bocs-Barcelona Uroloki (17:00). ${L2}`, en: `Round 1, Sunday 10 January: Castell-Platja d'Aro Ducs v Barberà Rookies and Barcelona Pagesos v Reus Imperials (12:00); Lliçà de Vall Panthers v Barcelona Búfals and Argentona Bocs v Barcelona Uroloki (17:00). ${L2}` },
        { es: `Jornada 2: el 23 de enero, Barberà Rookies-Barcelona Pagesos (16:00); el 24, Reus Imperials-Lliçà de Vall Panthers (11:00), Barcelona Uroloki-Barcelona Búfals y Argentona Bocs-Castell-Platja d'Aro Ducs (17:00). ${L2}`, en: `Round 2: on 23 January, Barberà Rookies v Barcelona Pagesos (16:00); on the 24th, Reus Imperials v Lliçà de Vall Panthers (11:00), Barcelona Uroloki v Barcelona Búfals and Argentona Bocs v Castell-Platja d'Aro Ducs (17:00). ${L2}` },
        { es: `Jornada 3: el 6 de febrero, Barberà Rookies-Barcelona Uroloki y Castell-Platja d'Aro Ducs-Reus Imperials (16:00); el 7, Barcelona Pagesos-Lliçà de Vall Panthers (12:00) y Argentona Bocs-Barcelona Búfals (17:00). ${L2}`, en: `Round 3: on 6 February, Barberà Rookies v Barcelona Uroloki and Castell-Platja d'Aro Ducs v Reus Imperials (16:00); on the 7th, Barcelona Pagesos v Lliçà de Vall Panthers (12:00) and Argentona Bocs v Barcelona Búfals (17:00). ${L2}` },
        { es: `Jornada 4, domingo 21 de febrero: Reus Imperials-Barberà Rookies y Barcelona Búfals-Castell-Platja d'Aro Ducs (11:00); Barcelona Uroloki-Barcelona Pagesos y Lliçà de Vall Panthers-Argentona Bocs (17:00). ${L2}`, en: `Round 4, Sunday 21 February: Reus Imperials v Barberà Rookies and Barcelona Búfals v Castell-Platja d'Aro Ducs (11:00); Barcelona Uroloki v Barcelona Pagesos and Lliçà de Vall Panthers v Argentona Bocs (17:00). ${L2}` },
        { es: `Jornada 5, domingo 7 de marzo: Reus Imperials-Argentona Bocs y Barcelona Búfals-Barberà Rookies (11:00); Barcelona Pagesos-Castell-Platja d'Aro Ducs (12:00); Lliçà de Vall Panthers-Barcelona Uroloki (17:00). ${L2}`, en: `Round 5, Sunday 7 March: Reus Imperials v Argentona Bocs and Barcelona Búfals v Barberà Rookies (11:00); Barcelona Pagesos v Castell-Platja d'Aro Ducs (12:00); Lliçà de Vall Panthers v Barcelona Uroloki (17:00). ${L2}` },
        { es: `Jornada 6: el 20 de marzo, Barberà Rookies-Argentona Bocs (16:00); el 21, Barcelona Búfals-Barcelona Pagesos (11:00), Castell-Platja d'Aro Ducs-Lliçà de Vall Panthers (12:00) y Barcelona Uroloki-Reus Imperials (17:00). ${L2}`, en: `Round 6: on 20 March, Barberà Rookies v Argentona Bocs (16:00); on the 21st, Barcelona Búfals v Barcelona Pagesos (11:00), Castell-Platja d'Aro Ducs v Lliçà de Vall Panthers (12:00) and Barcelona Uroloki v Reus Imperials (17:00). ${L2}` },
        { es: `Jornada 7, domingo 4 de abril: Reus Imperials-Barcelona Búfals (11:00); Lliçà de Vall Panthers-Barberà Rookies, Barcelona Uroloki-Castell-Platja d'Aro Ducs y Argentona Bocs-Barcelona Pagesos (17:00). ${L2}`, en: `Round 7, Sunday 4 April: Reus Imperials v Barcelona Búfals (11:00); Lliçà de Vall Panthers v Barberà Rookies, Barcelona Uroloki v Castell-Platja d'Aro Ducs and Argentona Bocs v Barcelona Pagesos (17:00). ${L2}` },
      ],
    },

    { type: "heading", level: 2, id: "madrid", text: { es: "Grupo Madrid: seis jornadas del 16 de enero al 17 de abril", en: "Madrid group: six rounds from 16 January to 17 April" } },
    {
      type: "paragraph",
      text: {
        es: `Los cuatro equipos madrileños juegan a doble vuelta, doce partidos en total. Solo tienen hora los tres partidos en casa de los Smilodons, a las 18:00. ${L2} Los Alcorcón Smilodons llegan como subcampeones: perdieron 0-35 la final de 2025-26 ante los Alcobendas Cavaliers, que subieron a la LNFA. ${FINAL} Más sobre los clubes de la comunidad en la guía de [[link:articles/equipos-futbol-americano-madrid|equipos de fútbol americano en Madrid]].`,
        en: `The four Madrid teams play home and away, twelve games in all. Only the Smilodons' three home games have a time, 18:00. ${L2} Alcorcón Smilodons arrive as runners-up: they lost the 2025-26 final 35-0 to Alcobendas Cavaliers, who went up to the LNFA. ${FINAL} More on the region's clubs in our guide to [[link:articles/equipos-futbol-americano-madrid|American football teams in Madrid]].`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Jornada 1, sábado 16 de enero: Alcorcón Smilodons-Jabatos Tres Cantos (18:00) y Madrid Capitals-Pinto Goldbats (hora por fijar). ${L2}`, en: `Round 1, Saturday 16 January: Alcorcón Smilodons v Jabatos Tres Cantos (18:00) and Madrid Capitals v Pinto Goldbats (time to be set). ${L2}` },
        { es: `Jornada 2: el 30 de enero, Alcorcón Smilodons-Pinto Goldbats (18:00); el 6 de febrero, Jabatos Tres Cantos-Madrid Capitals (hora por fijar). ${L2}`, en: `Round 2: on 30 January, Alcorcón Smilodons v Pinto Goldbats (18:00); on 6 February, Jabatos Tres Cantos v Madrid Capitals (time to be set). ${L2}` },
        { es: `Jornada 3, 20 de febrero: Jabatos Tres Cantos-Alcorcón Smilodons y Pinto Goldbats-Madrid Capitals (hora por fijar). ${L2}`, en: `Round 3, 20 February: Jabatos Tres Cantos v Alcorcón Smilodons and Pinto Goldbats v Madrid Capitals (times to be set). ${L2}` },
        { es: `Jornada 4: el 6 de marzo, Pinto Goldbats-Jabatos Tres Cantos (hora por fijar); el 13 de marzo, Alcorcón Smilodons-Madrid Capitals (18:00). ${L2}`, en: `Round 4: on 6 March, Pinto Goldbats v Jabatos Tres Cantos (time to be set); on 13 March, Alcorcón Smilodons v Madrid Capitals (18:00). ${L2}` },
        { es: `Jornada 5, 3 de abril: Jabatos Tres Cantos-Pinto Goldbats y Madrid Capitals-Alcorcón Smilodons (hora por fijar). ${L2}`, en: `Round 5, 3 April: Jabatos Tres Cantos v Pinto Goldbats and Madrid Capitals v Alcorcón Smilodons (times to be set). ${L2}` },
        { es: `Jornada 6, 17 de abril: Madrid Capitals-Jabatos Tres Cantos y Pinto Goldbats-Alcorcón Smilodons (hora por fijar). ${L2}`, en: `Round 6, 17 April: Madrid Capitals v Jabatos Tres Cantos and Pinto Goldbats v Alcorcón Smilodons (times to be set). ${L2}` },
      ],
    },

    { type: "heading", level: 2, id: "norte", text: { es: "Grupo Norte: seis jornadas del 9 de enero al 20 de marzo", en: "North group: six rounds from 9 January to 20 March" } },
    {
      type: "paragraph",
      text: {
        es: `El grupo Norte abre la temporada el 9 de enero y también se juega a doble vuelta: doce partidos, todos en sábado y ninguno con hora todavía. ${L2} Los Gijón Mariners bajan de la LNFA, donde descendieron al perder 7-21 con Camioneros en la última jornada de 2025-26. [[src:fefa-lnfa-mariners-descenso-2026]] Los tres clubes del Cantábrico están en la guía del [[link:articles/futbol-americano-asturias-cantabria-pais-vasco|fútbol americano en Asturias, Cantabria y País Vasco]].`,
        en: `The North group opens the season on 9 January and is also played home and away: twelve games, all on Saturdays and none with a time yet. ${L2} Gijón Mariners come down from the LNFA, relegated after losing 7-21 to Camioneros on the final day of 2025-26. [[src:fefa-lnfa-mariners-descenso-2026]] The three north-coast clubs are covered in our guide to [[link:articles/futbol-americano-asturias-cantabria-pais-vasco|American football in Asturias, Cantabria and the Basque Country]].`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Jornada 1, 9 de enero: Gijón Mariners-Cantabria Bisons y Coyotes Santurtzi-Valladolid Penguins. ${L2}`, en: `Round 1, 9 January: Gijón Mariners v Cantabria Bisons and Coyotes Santurtzi v Valladolid Penguins. ${L2}` },
        { es: `Jornada 2, 23 de enero: Cantabria Bisons-Gijón Mariners y Valladolid Penguins-Coyotes Santurtzi. ${L2}`, en: `Round 2, 23 January: Cantabria Bisons v Gijón Mariners and Valladolid Penguins v Coyotes Santurtzi. ${L2}` },
        { es: `Jornada 3, 6 de febrero: Gijón Mariners-Coyotes Santurtzi y Cantabria Bisons-Valladolid Penguins. ${L2}`, en: `Round 3, 6 February: Gijón Mariners v Coyotes Santurtzi and Cantabria Bisons v Valladolid Penguins. ${L2}` },
        { es: `Jornada 4, 20 de febrero: Coyotes Santurtzi-Gijón Mariners y Valladolid Penguins-Cantabria Bisons. ${L2}`, en: `Round 4, 20 February: Coyotes Santurtzi v Gijón Mariners and Valladolid Penguins v Cantabria Bisons. ${L2}` },
        { es: `Jornada 5, 6 de marzo: Gijón Mariners-Valladolid Penguins y Cantabria Bisons-Coyotes Santurtzi. ${L2}`, en: `Round 5, 6 March: Gijón Mariners v Valladolid Penguins and Cantabria Bisons v Coyotes Santurtzi. ${L2}` },
        { es: `Jornada 6, 20 de marzo: Coyotes Santurtzi-Cantabria Bisons y Valladolid Penguins-Gijón Mariners. ${L2}`, en: `Round 6, 20 March: Coyotes Santurtzi v Cantabria Bisons and Valladolid Penguins v Gijón Mariners. ${L2}` },
      ],
    },

    { type: "heading", level: 2, id: "despues", text: { es: "Qué pasa después de la fase regular", en: "What happens after the regular season" } },
    {
      type: "paragraph",
      text: {
        es: `La federación no ha publicado todavía el formato de la fase final de 2026-27. Como referencia, en 2025-26 la jugaron ocho equipos: el primero de cada grupo, el segundo de la Liga Catalana y los dos mejores segundos del resto. ${PREV} La final fue en junio de 2026 y el campeón ascendió. ${FINAL} Cómo encajan la LNFA, la LNFA 2 y las ligas autonómicas está en la guía de la [[link:articles/liga-espanola-futbol-americano|liga española de fútbol americano]].`,
        en: `The federation has not yet published the 2026-27 play-off format. For reference, in 2025-26 eight teams took part: each group winner, the Catalan League runner-up and the two best runners-up from the rest. ${PREV} The final was played in June 2026 and the champion was promoted. ${FINAL} How the LNFA, LNFA 2 and the regional leagues fit together is in our guide to the [[link:articles/liga-espanola-futbol-americano|Spanish American football league]].`,
      },
    },

    {
      type: "placeholder",
      topic: { es: "Lo que aún falta", en: "Still to confirm" },
      pending: [
        { es: "Los campos de los 52 partidos: la federación no indica ninguno.", en: "Venues for all 52 games: the federation lists none." },
        { es: "Los horarios de todos los partidos del grupo Norte y de nueve de los doce del grupo Madrid.", en: "Kick-off times for every North group game and for nine of the twelve Madrid group games." },
        { es: "El formato de la fase final y del ascenso en 2026-27.", en: "The play-off and promotion format for 2026-27." },
        { es: "Si habrá grupos de Aragón, Comunidad Valenciana y Andalucía, que existieron en 2025-26 y no figuran en la página de este año.", en: "Whether there will be Aragon, Valencian Community and Andalusia groups, which existed in 2025-26 and are not on this season's page." },
        { es: "Los datos básicos de Lliçà de Vall Panthers, que aún no tiene ficha.", en: "Basic details for Lliçà de Vall Panthers, who do not have a profile yet." },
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
