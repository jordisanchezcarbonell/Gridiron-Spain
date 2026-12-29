import type { Article } from "@/types";

const L2 = "[[src:fefa-lnfa2-page-2026-27]]";
const PREV = "[[src:fefa-lnfa2-2025-26]]";
const DUCS = "[[src:fcfa-ducs-rookies-2026]]";
const FINAL = "[[src:fefa-lnfa2-final-2026]]";

/**
 * The 2026-27 LNFA 2 schedule, transcribed on 13-12-2026 from the federation's
 * season page and checked again game by game on 29-12-2026, when that page had
 * a new South/Levante group and a joint "Ducs/Rookies" entry in Catalonia. Home team first,
 * as on that page. Venues are not listed there and are left out; kick-off times
 * shown as TBD or 00:00 are stated as not set. Background on 2025-26 comes from sources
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
    es: "Veintitrés equipos en cuatro grupos y 69 partidos entre el 9 de enero y el 25 de abril de 2027: todas las jornadas de la segunda categoría.",
    en: "Twenty-three teams in four groups and 69 games between 9 January and 25 April 2027: every round of Spain's second tier.",
  },
  excerpt: {
    es: "La LNFA 2 2026-27 empieza el 9 de enero de 2027 con 23 equipos en cuatro grupos: Cataluña, Madrid, Norte y Sur/Levante. Calendario completo jornada a jornada, con fechas y horarios publicados por la federación.",
    en: "The 2026-27 LNFA 2 starts on 9 January 2027 with 23 teams in four groups: Catalonia, Madrid, North and South/Levante. The full round-by-round schedule, with the dates and times published by the federation.",
  },
  seo: {
    title: {
      es: "LNFA 2 2026-27: calendario, grupos y equipos",
      en: "LNFA 2 2026-27: schedule, groups and teams",
    },
    description: {
      es: "Calendario de la LNFA 2 2026-27: 23 equipos en los grupos Cataluña, Madrid, Norte y Sur/Levante, 69 partidos del 9 de enero al 25 de abril de 2027.",
      en: "LNFA 2 2026-27 schedule: 23 teams in the Catalonia, Madrid, North and South/Levante groups, 69 games from 9 January to 25 April 2027.",
    },
  },
  authorId: "jordi-sanchez",
  category: "competiciones",
  tags: ["LNFA 2", "Calendario", "2026-27", "FEFA", "Cataluña", "Madrid", "Norte", "Sur/Levante", "Barberà Rookies", "Alcorcón Smilodons", "Gijón Mariners"],
  relatedTeamIds: ["argentona-bocs", "barbera-rookies", "barcelona-bufals", "barcelona-pagesos", "barcelona-uroloki", "castell-platja-daro-ducs", "reus-imperials", "alcorcon-smilodons", "tres-cantos-jabatos", "madrid-capitals", "pinto-goldbats", "cantabria-bisons", "santurtzi-coyotes", "gijon-mariners", "valladolid-penguins", "alicante-sharks", "granada-lions", "jerez-jaguars", "mairena-blue-devils", "murcia-cobras", "sevilla-linces", "valencia-giants"],
  relatedCompetitionIds: ["lnfa-2", "lnfa"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-29",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-29",
  readingTimeMinutes: 6,
  sourceIds: ["fefa-lnfa2-page-2026-27", "fcfa-ducs-rookies-2026", "fafa-and-copa-campeon-2026", "fefa-lnfa2-2025-26", "fefa-lnfa2-final-2026", "fefa-lnfa-mariners-descenso-2026"],
  content: [
    {
      type: "callout",
      title: { es: "En resumen", en: "In short" },
      text: {
        es: `La LNFA 2 de 2026-27, la segunda categoría del fútbol americano español, empieza el sábado 9 de enero de 2027. El calendario que publica la federación tiene 23 equipos en cuatro grupos (Cataluña, Madrid, Norte y Sur/Levante) y 69 partidos de fase regular, el último el 25 de abril. ${L2} Aquí están todos, grupo por grupo, con el equipo local primero.`,
        en: `The 2026-27 LNFA 2, the second tier of Spanish American football, starts on Saturday 9 January 2027. The schedule published by the federation has 23 teams in four groups (Catalonia, Madrid, North and South/Levante) and 69 regular-season games, the last of them on 25 April. ${L2} Here they all are, group by group, home team first.`,
      },
    },

    { type: "heading", level: 2, id: "grupos", text: { es: "Los cuatro grupos y sus 23 equipos", en: "The four groups and their 23 teams" } },
    {
      type: "paragraph",
      text: {
        es: `La página de la [[link:competitions/lnfa-2|LNFA 2]] 2026-27 en la web de la federación muestra cuatro clasificaciones, todavía a cero, y un único calendario de fase regular. ${L2} No indica campos para ningún partido, y varios horarios siguen por fijar. ${L2}`,
        en: `The 2026-27 [[link:competitions/lnfa-2|LNFA 2]] page on the federation's website shows four tables, still blank, and a single regular-season schedule. ${L2} It gives no venue for any game, and several kick-off times are still to be set. ${L2}`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Cataluña (siete equipos): [[link:teams/argentona-bocs|Argentona Bocs]], [[link:teams/barcelona-bufals|Barcelona Búfals]], [[link:teams/barcelona-pagesos|Barcelona Pagesos]], [[link:teams/barcelona-uroloki|Barcelona Uroloki]], Ducs/Rookies, Lliçà de Vall Panthers y [[link:teams/reus-imperials|Reus Imperials]]. ${L2}`, en: `Catalonia (seven teams): [[link:teams/argentona-bocs|Argentona Bocs]], [[link:teams/barcelona-bufals|Barcelona Búfals]], [[link:teams/barcelona-pagesos|Barcelona Pagesos]], [[link:teams/barcelona-uroloki|Barcelona Uroloki]], Ducs/Rookies, Lliçà de Vall Panthers and [[link:teams/reus-imperials|Reus Imperials]]. ${L2}` },
        { es: `Madrid (cuatro equipos): [[link:teams/alcorcon-smilodons|Alcorcón Smilodons]], [[link:teams/tres-cantos-jabatos|Jabatos Tres Cantos]], [[link:teams/madrid-capitals|Madrid Capitals]] y [[link:teams/pinto-goldbats|Pinto Goldbats]]. ${L2}`, en: `Madrid (four teams): [[link:teams/alcorcon-smilodons|Alcorcón Smilodons]], [[link:teams/tres-cantos-jabatos|Jabatos Tres Cantos]], [[link:teams/madrid-capitals|Madrid Capitals]] and [[link:teams/pinto-goldbats|Pinto Goldbats]]. ${L2}` },
        { es: `Norte (cuatro equipos): [[link:teams/cantabria-bisons|Cantabria Bisons]], [[link:teams/santurtzi-coyotes|Coyotes Santurtzi]], [[link:teams/gijon-mariners|Gijón Mariners]] y [[link:teams/valladolid-penguins|Valladolid Penguins]]. ${L2}`, en: `North (four teams): [[link:teams/cantabria-bisons|Cantabria Bisons]], [[link:teams/santurtzi-coyotes|Coyotes Santurtzi]], [[link:teams/gijon-mariners|Gijón Mariners]] and [[link:teams/valladolid-penguins|Valladolid Penguins]]. ${L2}` },
        { es: `Sur/Levante (ocho equipos): [[link:teams/alicante-sharks|Alicante Sharks]], Almería Barbarians, [[link:teams/granada-lions|Granada Lions]], [[link:teams/jerez-jaguars|Jerez Jaguars]], [[link:teams/mairena-blue-devils|Mairena Blue Devils]], [[link:teams/murcia-cobras|Murcia Cobras]], [[link:teams/sevilla-linces|Sevilla Linces]] y [[link:teams/valencia-giants|Valencia Giants]]. ${L2}`, en: `South/Levante (eight teams): [[link:teams/alicante-sharks|Alicante Sharks]], Almería Barbarians, [[link:teams/granada-lions|Granada Lions]], [[link:teams/jerez-jaguars|Jerez Jaguars]], [[link:teams/mairena-blue-devils|Mairena Blue Devils]], [[link:teams/murcia-cobras|Murcia Cobras]], [[link:teams/sevilla-linces|Sevilla Linces]] and [[link:teams/valencia-giants|Valencia Giants]]. ${L2}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Es un formato distinto al del curso pasado. Para 2025-26 la federación anunció 29 equipos en cinco grupos basados en las ligas territoriales aragonesa, valenciana, andaluza, catalana y madrileña. ${PREV} El grupo Sur/Levante, con equipos de Andalucía, la Comunidad Valenciana y Murcia, no estaba en la página de 2026-27 cuando la consultamos el 13 de diciembre. Sigue sin figurar ningún club de Aragón. ${L2} No hemos encontrado un anuncio de la federación que explique los cambios.`,
        en: `The format differs from last season's. For 2025-26 the federation announced 29 teams in five groups based on the Aragonese, Valencian, Andalusian, Catalan and Madrid territorial leagues. ${PREV} The South/Levante group, with teams from Andalusia, the Valencian Community and Murcia, was not on the 2026-27 page when we checked it on 13 December. There is still no club from Aragon. ${L2} We have not found a federation announcement explaining the changes.`,
      },
    },

    { type: "heading", level: 2, id: "cataluna", text: { es: "Grupo Cataluña: siete jornadas del 10 de enero al 4 de abril", en: "Catalonia group: seven rounds from 10 January to 4 April" } },
    {
      type: "paragraph",
      text: {
        es: `Los siete equipos catalanes juegan una sola vuelta: siete jornadas y 21 partidos, todos con hora publicada. En cada jornada descansa un equipo. ${L2} Ducs/Rookies aparece con ese nombre también en la federación catalana. ${DUCS} En la versión anterior del calendario, [[link:teams/castell-platja-daro-ducs|Castell-Platja d'Aro Ducs]] y [[link:teams/barbera-rookies|Barberà Rookies]] figuraban por separado. Todo apunta a un equipo conjunto, pero ninguna de las dos federaciones lo explica en esas páginas.`,
        en: `The seven Catalan teams play each other once: seven rounds and 21 games, all with a published kick-off time. One team sits out each round. ${L2} Ducs/Rookies also appear under that name at the Catalan federation. ${DUCS} In the earlier version of the schedule, [[link:teams/castell-platja-daro-ducs|Castell-Platja d'Aro Ducs]] and [[link:teams/barbera-rookies|Barberà Rookies]] were listed separately. Everything points to a joint team, but neither federation explains it on those pages.`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Jornada 1, domingo 10 de enero: Barcelona Pagesos-Reus Imperials (12:00); Lliçà de Vall Panthers-Barcelona Búfals y Argentona Bocs-Barcelona Uroloki (17:00). ${L2}`, en: `Round 1, Sunday 10 January: Barcelona Pagesos v Reus Imperials (12:00); Lliçà de Vall Panthers v Barcelona Búfals and Argentona Bocs v Barcelona Uroloki (17:00). ${L2}` },
        { es: `Jornada 2, domingo 24 de enero: Reus Imperials-Lliçà de Vall Panthers (11:00); Barcelona Uroloki-Barcelona Búfals y Argentona Bocs-Ducs/Rookies (17:00). ${L2}`, en: `Round 2, Sunday 24 January: Reus Imperials v Lliçà de Vall Panthers (11:00); Barcelona Uroloki v Barcelona Búfals and Argentona Bocs v Ducs/Rookies (17:00). ${L2}` },
        { es: `Jornada 3: el 6 de febrero, Ducs/Rookies-Reus Imperials (16:00); el 7, Barcelona Pagesos-Lliçà de Vall Panthers (12:00) y Argentona Bocs-Barcelona Búfals (17:00). ${L2}`, en: `Round 3: on 6 February, Ducs/Rookies v Reus Imperials (16:00); on the 7th, Barcelona Pagesos v Lliçà de Vall Panthers (12:00) and Argentona Bocs v Barcelona Búfals (17:00). ${L2}` },
        { es: `Jornada 4, domingo 21 de febrero: Barcelona Búfals-Ducs/Rookies (11:00); Barcelona Uroloki-Barcelona Pagesos y Lliçà de Vall Panthers-Argentona Bocs (17:00). ${L2}`, en: `Round 4, Sunday 21 February: Barcelona Búfals v Ducs/Rookies (11:00); Barcelona Uroloki v Barcelona Pagesos and Lliçà de Vall Panthers v Argentona Bocs (17:00). ${L2}` },
        { es: `Jornada 5, domingo 7 de marzo: Reus Imperials-Argentona Bocs (11:00); Barcelona Pagesos-Ducs/Rookies (12:00); Lliçà de Vall Panthers-Barcelona Uroloki (17:00). ${L2}`, en: `Round 5, Sunday 7 March: Reus Imperials v Argentona Bocs (11:00); Barcelona Pagesos v Ducs/Rookies (12:00); Lliçà de Vall Panthers v Barcelona Uroloki (17:00). ${L2}` },
        { es: `Jornada 6, domingo 21 de marzo: Barcelona Búfals-Barcelona Pagesos (11:00); Ducs/Rookies-Lliçà de Vall Panthers (12:00); Barcelona Uroloki-Reus Imperials (17:00). ${L2}`, en: `Round 6, Sunday 21 March: Barcelona Búfals v Barcelona Pagesos (11:00); Ducs/Rookies v Lliçà de Vall Panthers (12:00); Barcelona Uroloki v Reus Imperials (17:00). ${L2}` },
        { es: `Jornada 7, domingo 4 de abril: Reus Imperials-Barcelona Búfals (11:00); Barcelona Uroloki-Ducs/Rookies y Argentona Bocs-Barcelona Pagesos (17:00). ${L2}`, en: `Round 7, Sunday 4 April: Reus Imperials v Barcelona Búfals (11:00); Barcelona Uroloki v Ducs/Rookies and Argentona Bocs v Barcelona Pagesos (17:00). ${L2}` },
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

    { type: "heading", level: 2, id: "sur-levante", text: { es: "Grupo Sur/Levante: nueve jornadas del 16 de enero al 25 de abril", en: "South/Levante group: nine rounds from 16 January to 25 April" } },
    {
      type: "paragraph",
      text: {
        es: `Es el grupo más grande, con ocho equipos y 24 partidos, y el último en terminar. Cada equipo juega seis partidos, así que no se cruzan todos. Solo cinco tienen hora; los otros 19 aparecen a las 00:00, que entendemos como hora por fijar. ${L2} Abre con Jerez Jaguars contra Mairena Blue Devils, la misma pareja de la final de la Copa de Andalucía de 2026. [[src:fafa-and-copa-campeon-2026]] Más sobre los clubes en las guías de [[link:articles/futbol-americano-sevilla|Sevilla y Andalucía]], [[link:articles/futbol-americano-granada|Granada]], [[link:articles/futbol-americano-murcia|Murcia]] y [[link:articles/futbol-americano-valencia|Valencia]].`,
        en: `This is the biggest group, with eight teams and 24 games, and the last to finish. Each team plays six games, so not everyone meets. Only five have a kick-off time; the other 19 are shown at 00:00, which we take to mean not set yet. ${L2} It opens with Jerez Jaguars v Mairena Blue Devils, the same pairing as the 2026 Copa de Andalucía final. [[src:fafa-and-copa-campeon-2026]] More on the clubs in our guides to [[link:articles/futbol-americano-sevilla|Seville and Andalusia]], [[link:articles/futbol-americano-granada|Granada]], [[link:articles/futbol-americano-murcia|Murcia]] and [[link:articles/futbol-americano-valencia|Valencia]].`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Jornada 1: el 16 de enero, Jerez Jaguars-Mairena Blue Devils (hora por fijar); el 17, Sevilla Linces-Granada Lions (11:00) y Alicante Sharks-Valencia Giants (hora por fijar). ${L2}`, en: `Round 1: on 16 January, Jerez Jaguars v Mairena Blue Devils (time to be set); on the 17th, Sevilla Linces v Granada Lions (11:00) and Alicante Sharks v Valencia Giants (time to be set). ${L2}` },
        { es: `Jornada 2: el 30 de enero, Jerez Jaguars-Granada Lions; el 31, Mairena Blue Devils-Almería Barbarians; el 7 de febrero, Valencia Giants-Murcia Cobras (horas por fijar). ${L2}`, en: `Round 2: on 30 January, Jerez Jaguars v Granada Lions; on the 31st, Mairena Blue Devils v Almería Barbarians; on 7 February, Valencia Giants v Murcia Cobras (times to be set). ${L2}` },
        { es: `Jornada 3, domingo 14 de febrero: Almería Barbarians-Jerez Jaguars (11:00); Mairena Blue Devils-Sevilla Linces y Alicante Sharks-Murcia Cobras (hora por fijar). ${L2}`, en: `Round 3, Sunday 14 February: Almería Barbarians v Jerez Jaguars (11:00); Mairena Blue Devils v Sevilla Linces and Alicante Sharks v Murcia Cobras (times to be set). ${L2}` },
        { es: `Jornada 4: el 27 de febrero, Murcia Cobras-Jerez Jaguars y Granada Lions-Mairena Blue Devils (hora por fijar); el 28, Almería Barbarians-Sevilla Linces (11:00). ${L2}`, en: `Round 4: on 27 February, Murcia Cobras v Jerez Jaguars and Granada Lions v Mairena Blue Devils (times to be set); on the 28th, Almería Barbarians v Sevilla Linces (11:00). ${L2}` },
        { es: `Jornada 5: el 7 de marzo, Valencia Giants-Alicante Sharks (hora por fijar); el 13, Sevilla Linces-Jerez Jaguars (11:00) y Granada Lions-Almería Barbarians (hora por fijar). ${L2}`, en: `Round 5: on 7 March, Valencia Giants v Alicante Sharks (time to be set); on the 13th, Sevilla Linces v Jerez Jaguars (11:00) and Granada Lions v Almería Barbarians (time to be set). ${L2}` },
        { es: `Jornada 6, sábado 20 de marzo: Murcia Cobras-Almería Barbarians y Valencia Giants-Sevilla Linces (hora por fijar). ${L2}`, en: `Round 6, Saturday 20 March: Murcia Cobras v Almería Barbarians and Valencia Giants v Sevilla Linces (times to be set). ${L2}` },
        { es: `Jornada 7, sábado 3 de abril: Jerez Jaguars-Sevilla Linces y Alicante Sharks-Granada Lions (hora por fijar). ${L2}`, en: `Round 7, Saturday 3 April: Jerez Jaguars v Sevilla Linces and Alicante Sharks v Granada Lions (times to be set). ${L2}` },
        { es: `Jornada 8: el 10 de abril, Murcia Cobras-Valencia Giants; el 11, Mairena Blue Devils-Granada Lions (horas por fijar). ${L2}`, en: `Round 8: on 10 April, Murcia Cobras v Valencia Giants; on the 11th, Mairena Blue Devils v Granada Lions (times to be set). ${L2}` },
        { es: `Jornada 9: el 17 de abril, Murcia Cobras-Alicante Sharks (18:00); el 18, Valencia Giants-Almería Barbarians; el 25, Alicante Sharks-Mairena Blue Devils (horas por fijar). ${L2}`, en: `Round 9: on 17 April, Murcia Cobras v Alicante Sharks (18:00); on the 18th, Valencia Giants v Almería Barbarians; on the 25th, Alicante Sharks v Mairena Blue Devils (times to be set). ${L2}` },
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
        { es: "Los campos de los 69 partidos: la federación no indica ninguno.", en: "Venues for all 69 games: the federation lists none." },
        { es: "Los horarios de todos los partidos del grupo Norte, de nueve de los doce del grupo Madrid y de 19 de los 24 del grupo Sur/Levante.", en: "Kick-off times for every North group game, for nine of the twelve Madrid group games and for 19 of the 24 South/Levante games." },
        { es: "El formato de la fase final y del ascenso en 2026-27.", en: "The play-off and promotion format for 2026-27." },
        { es: "Cómo se ha formado Ducs/Rookies y en qué campo jugará.", en: "How Ducs/Rookies came together and where they will play." },
        { es: "Los datos básicos de Lliçà de Vall Panthers y Almería Barbarians, que aún no tienen ficha.", en: "Basic details for Lliçà de Vall Panthers and Almería Barbarians, who do not have profiles yet." },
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
