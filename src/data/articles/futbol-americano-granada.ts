import type { Article } from "@/types";

const HIST = "[[src:granadalions-historia]] [[src:wiki-granada-lions]]";
const PALMARES = "[[src:fefa-palmares]]";
const FICHA = "[[src:fefa-team-lions]]";
const COPA26 = "[[src:fafa-and-copa-final-2026]]";
const FLAG = "[[src:fafa-and-copa-flag-2026]]";
const L2 = "[[src:fefa-lnfa2-page-2026-27]]";
const DONDE = "[[src:fefa-donde-jugar-2026]]";

/**
 * Guide to American football in Granada, written on 13-12-2026 only from
 * data already verified in the repository: the Granada Lions and Valkirias
 * team entries and the Andalusian federation sources behind the Seville
 * guide. Nothing was researched anew.
 *
 * Two things are deliberately not stated: the Lions' current ground (the
 * team entry has it as unconfirmed) and how the "Copa Andaluza" the Lions
 * won in March 2026 relates to the Copa de Andalucía played in the autumn.
 * The result of the flag cup held in Alfacar on 12-12-2026 was added on
 * 16-12-2026 from the federation and Historia Deportiva. The Lions' 2026-27
 * LNFA 2 schedule was added on 29-12-2026 from the FEFA page.
 */
export const futbolAmericanoGranada: Article = {
  id: "futbol-americano-granada",
  slug: "futbol-americano-granada",
  title: {
    es: "Fútbol americano en Granada: Granada Lions, Valkirias y flag",
    en: "American football in Granada: Granada Lions, Valkirias and flag",
  },
  subtitle: {
    es: "Un club fundado en 2001 que ganó la LNFA 2 en 2013 y vuelve a jugarla en 2026-27, y un equipo femenino que jugó la liga nacional en 2025-26. Qué han ganado y en qué competiciones juegan.",
    en: "A club founded in 2001 that won LNFA 2 in 2013 and is back in it for 2026-27, and a women's team that played the national league in 2025-26. What they have won and which competitions they play in.",
  },
  excerpt: {
    es: "Granada Lions, campeón de la LNFA 2 en 2013, vuelve a la categoría en 2026-27, en el grupo Sur/Levante; las Valkirias de Cenes de la Vega disputaron la LNFA Femenina 2025-26. Guía del fútbol americano y el flag en Granada.",
    en: "Granada Lions, the 2013 LNFA 2 champions, return to the division in 2026-27, in the South/Levante group; the Valkirias of Cenes de la Vega played the 2025-26 LNFA Femenina. A guide to American football and flag in Granada.",
  },
  seo: {
    title: {
      es: "Fútbol americano en Granada: Granada Lions, Valkirias y flag",
      en: "American football in Granada: Granada Lions and Valkirias",
    },
    description: {
      es: "Fútbol americano en Granada: Granada Lions, fundado en 2001 y campeón de la LNFA 2 en 2013, y las Valkirias de Cenes de la Vega. Calendario 2026-27, palmarés y flag.",
      en: "American football in Granada: Granada Lions, founded in 2001 and LNFA 2 champions in 2013, and the Valkirias of Cenes de la Vega. 2026-27 schedule, honours and flag.",
    },
  },
  authorId: "jordi-sanchez",
  category: "equipos",
  tags: ["Granada", "Andalucía", "Granada Lions", "Valkirias", "Maracena", "Flag football", "Guía", "2026-27"],
  relatedTeamIds: ["granada-lions", "cenes-de-la-vega-valkirias", "mairena-blue-devils", "jerez-jaguars"],
  relatedCompetitionIds: ["lnfa-2", "lnfa-femenina"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-29",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-29",
  readingTimeMinutes: 4,
  sourceIds: [
    "granadalions-historia",
    "wiki-granada-lions",
    "fefa-palmares",
    "fefa-team-lions",
    "granadaenjuego-lions-liga-2022",
    "granadaenjuego-lions-copa-final-2025",
    "granadaenjuego-lions-liga-debut-2026",
    "granadaenjuego-lions-copa-2026",
    "fafa-and-copa-final-2026",
    "fafa-and-copa-final-acta-2026",
    "fafa-and-copa-campeon-2026",
    "fafa-and-copa-flag-2026",
    "fafa-and-copa-flag-campeon-2026",
    "historiadeportiva-copa-flag-2026",
    "fefa-donde-jugar-2026",
    "fefa-lnfa2-page-2026-27",
    "fefa-team-valkirias",
    "fefa-femenina-2025-26",
    "fefa-femenina-j6-2026",
    "fefa-femenina-page-2026-27",
    "elespanol-femenino-2020",
  ],
  content: [
    {
      type: "callout",
      title: { es: "En resumen", en: "In short" },
      text: {
        es: `Granada tiene dos equipos de fútbol americano de contacto: los Granada Lions, fundados en 2001 ${HIST} y campeones de la LNFA 2 en 2013, ${PALMARES} y las Valkirias de Cenes de la Vega, que jugaron la LNFA Femenina en 2025-26. [[src:fefa-femenina-2025-26]] En 2026-27 los Lions juegan la LNFA 2, en el grupo Sur/Levante. ${L2} Las Valkirias no figuran en la liga femenina. [[src:fefa-femenina-page-2026-27]]`,
        en: `Granada has two tackle football teams: the Granada Lions, founded in 2001 ${HIST} and LNFA 2 champions in 2013, ${PALMARES} and the Valkirias of Cenes de la Vega, who played in the LNFA Femenina in 2025-26. [[src:fefa-femenina-2025-26]] In 2026-27 the Lions play in LNFA 2, in the South/Levante group. ${L2} The Valkirias are not in the women's league. [[src:fefa-femenina-page-2026-27]]`,
      },
    },

    { type: "heading", level: 2, id: "granada-lions", text: { es: "Granada Lions: de Universitarios a campeones de la LNFA 2", en: "Granada Lions: from Universitarios to LNFA 2 champions" } },
    {
      type: "paragraph",
      text: {
        es: `Los [[link:teams/granada-lions|Granada Lions]] nacieron el 2 de febrero de 2001 con el nombre de Granada Universitarios y adoptaron después el actual. ${HIST} Su mayor título nacional es la [[link:competitions/lnfa-2|LNFA 2]] de 2013, la segunda categoría, que ganaron con Barberà Rookies como finalista. ${PALMARES}`,
        en: `The [[link:teams/granada-lions|Granada Lions]] were born on 2 February 2001 as Granada Universitarios and later took their current name. ${HIST} Their biggest national title is the 2013 [[link:competitions/lnfa-2|LNFA 2]], the second tier, which they won with Barberà Rookies as runners-up. ${PALMARES}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `La ficha de la federación española recoge sus temporadas entre 2011-12 y 2022-23. ${FICHA} En 2022 ganaron la vigésima edición de la Liga Andaluza. [[src:granadaenjuego-lions-liga-2022]]`,
        en: `The Spanish federation's team page records their seasons between 2011-12 and 2022-23. ${FICHA} In 2022 they won the twentieth edition of the Liga Andaluza. [[src:granadaenjuego-lions-liga-2022]]`,
      },
    },

    { type: "heading", level: 2, id: "competiciones", text: { es: "Dónde compiten en 2026-27: vuelta a la LNFA 2", en: "Where they compete in 2026-27: back in LNFA 2" } },
    {
      type: "paragraph",
      text: {
        es: `Los Lions figuran en el grupo Sur/Levante de la [[link:competitions/lnfa-2|LNFA 2]] de 2026-27, con otros cuatro clubes andaluces, Murcia Cobras, Alicante Sharks y Valencia Giants. ${L2} Su ficha federativa no recogía ninguna temporada nacional posterior a 2022-23. ${FICHA} Estos son sus seis partidos de la fase regular:`,
        en: `The Lions are in the South/Levante group of the 2026-27 [[link:competitions/lnfa-2|LNFA 2]], with four other Andalusian clubs, Murcia Cobras, Alicante Sharks and Valencia Giants. ${L2} Their federation page recorded no national season after 2022-23. ${FICHA} These are their six regular-season games:`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Domingo 17 de enero, 11:00: Sevilla Linces-Granada Lions. ${L2}`, en: `Sunday 17 January, 11:00: Sevilla Linces v Granada Lions. ${L2}` },
        { es: `Sábado 30 de enero, hora por fijar: Jerez Jaguars-Granada Lions. ${L2}`, en: `Saturday 30 January, time to be set: Jerez Jaguars v Granada Lions. ${L2}` },
        { es: `Sábado 27 de febrero, hora por fijar: Granada Lions-Mairena Blue Devils. ${L2}`, en: `Saturday 27 February, time to be set: Granada Lions v Mairena Blue Devils. ${L2}` },
        { es: `Sábado 13 de marzo, hora por fijar: Granada Lions-Almería Barbarians. ${L2}`, en: `Saturday 13 March, time to be set: Granada Lions v Almería Barbarians. ${L2}` },
        { es: `Sábado 3 de abril, hora por fijar: Alicante Sharks-Granada Lions. ${L2}`, en: `Saturday 3 April, time to be set: Alicante Sharks v Granada Lions. ${L2}` },
        { es: `Domingo 11 de abril, hora por fijar: Mairena Blue Devils-Granada Lions. ${L2}`, en: `Sunday 11 April, time to be set: Mairena Blue Devils v Granada Lions. ${L2}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `El calendario completo está en [[link:articles/lnfa-2-2026-27-calendario-grupos-equipos|LNFA 2 2026-27: grupos y jornadas]]. Hasta ahora, sus resultados más recientes que tenemos documentados son de competiciones andaluzas:`,
        en: `The full schedule is in [[link:articles/lnfa-2-2026-27-calendario-grupos-equipos|LNFA 2 2026-27: groups and rounds]]. Their most recent results that we have documented come from Andalusian competitions:`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Diciembre de 2025: derrota 8-14 ante Mairena Blue Devils en la final de la Copa Andaluza. [[src:granadaenjuego-lions-copa-final-2025]]", en: "December 2025: an 8-14 loss to Mairena Blue Devils in the Copa Andaluza final. [[src:granadaenjuego-lions-copa-final-2025]]" },
        { es: "Febrero de 2026: empate en su debut en la Liga Andaluza de siete contra siete. [[src:granadaenjuego-lions-liga-debut-2026]]", en: "February 2026: a draw on their debut in the seven-a-side Liga Andaluza. [[src:granadaenjuego-lions-liga-debut-2026]]" },
        { es: "Marzo de 2026: campeones de la Copa Andaluza tras ganar 12-7 a Almería Barbarians, según la prensa granadina. [[src:granadaenjuego-lions-copa-2026]]", en: "March 2026: Copa Andaluza champions after a 12-7 win over Almería Barbarians, according to the Granada press. [[src:granadaenjuego-lions-copa-2026]]" },
        { es: `Copa Andaluza de 2026: derrota 33-0 en el campo de Mairena Blue Devils en la semifinal. ${COPA26}`, en: `2026 Copa Andaluza: a 33-0 loss away to Mairena Blue Devils in the semi-final. ${COPA26}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Esa Copa de 2026 la jugaron cuatro equipos y la ganó Jerez Jaguars, que venció 33-6 a los Blue Devils en la final del 29 de noviembre. ${COPA26} [[src:fafa-and-copa-final-acta-2026]] [[src:fafa-and-copa-campeon-2026]] No hemos aclarado qué relación hay entre la Copa que los Lions ganaron en marzo y la que terminó en noviembre: pueden ser ediciones o formatos distintos. El resto de clubes andaluces están en la guía del [[link:articles/futbol-americano-sevilla|fútbol americano en Sevilla y Andalucía]].`,
        en: `That 2026 cup was played by four teams and won by Jerez Jaguars, who beat the Blue Devils 33-6 in the final on 29 November. ${COPA26} [[src:fafa-and-copa-final-acta-2026]] [[src:fafa-and-copa-campeon-2026]] We have not established how the cup the Lions won in March relates to the one that ended in November: they may be different editions or formats. The other Andalusian clubs are in our guide to [[link:articles/futbol-americano-sevilla|American football in Seville and Andalusia]].`,
      },
    },

    { type: "heading", level: 2, id: "valkirias", text: { es: "Valkirias: el equipo femenino de Cenes de la Vega", en: "Valkirias: the women's team from Cenes de la Vega" } },
    {
      type: "paragraph",
      text: {
        es: `Las [[link:teams/cenes-de-la-vega-valkirias|Valkirias]] son un equipo femenino con sede en Cenes de la Vega. [[src:fefa-team-valkirias]] La federación las anunció como Granada Valkirias para la LNFA Femenina de 2025-26, [[src:fefa-femenina-2025-26]] que terminaron en el séptimo y último puesto. [[src:fefa-femenina-j6-2026]] No figuran en el calendario de 2026-27, que juegan cinco equipos. [[src:fefa-femenina-page-2026-27]]`,
        en: `The [[link:teams/cenes-de-la-vega-valkirias|Valkirias]] are a women's team based in Cenes de la Vega. [[src:fefa-team-valkirias]] The federation announced them as Granada Valkirias for the 2025-26 LNFA Femenina, [[src:fefa-femenina-2025-26]] which they finished in seventh and last place. [[src:fefa-femenina-j6-2026]] They are not on the 2026-27 schedule, which has five teams. [[src:fefa-femenina-page-2026-27]]`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En octubre de 2020 El Español ya hablaba de un club Valkirias con jugadoras de Málaga y Granada. [[src:elespanol-femenino-2020]] No hemos confirmado que sea el mismo club que la federación inscribe hoy, así que no damos un año de fundación.`,
        en: `In October 2020 El Español was already writing about a Valkirias club with players from Málaga and Granada. [[src:elespanol-femenino-2020]] We have not confirmed that it is the same club the federation registers today, so we give no founding year.`,
      },
    },

    { type: "heading", level: 2, id: "flag", text: { es: "Flag football en Granada", en: "Flag football in Granada" } },
    {
      type: "paragraph",
      text: {
        es: `La provincia acogió el sábado 12 de diciembre de 2026 la VII Copa Andaluza de Flag, con 14 equipos en Alfacar. ${FLAG} El anfitrión, Alfacar Angels, llegó a la final y la perdió por un punto, 13-12, ante Sevilla Eagles. [[src:fafa-and-copa-flag-campeon-2026]] [[src:historiadeportiva-copa-flag-2026]] La federación española lista además clubes de flag en Granada. ${DONDE} Cómo se juega está en nuestra guía de las [[link:articles/reglas-flag-football|reglas del flag football]].`,
        en: `The province hosted the seventh Copa Andaluza de Flag on Saturday 12 December 2026, with 14 teams in Alfacar. ${FLAG} The hosts, Alfacar Angels, reached the final and lost it by a point, 13-12, to Sevilla Eagles. [[src:fafa-and-copa-flag-campeon-2026]] [[src:historiadeportiva-copa-flag-2026]] The Spanish federation also lists flag clubs in Granada. ${DONDE} How the game is played is in our guide to the [[link:articles/reglas-flag-football|rules of flag football]].`,
      },
    },

    {
      type: "placeholder",
      topic: { es: "Lo que aún falta", en: "Still to confirm" },
      pending: [
        { es: "El campo actual de los Granada Lions: en nuestra ficha figuran con sede en Maracena, pero no hemos confirmado el estadio con una fuente.", en: "The Granada Lions' current ground: our team entry has them based in Maracena, but we have not confirmed the stadium with a source." },
        { es: "Los horarios de cinco de los seis partidos de los Lions en la LNFA 2 y el formato de la Liga Andaluza.", en: "Kick-off times for five of the Lions' six LNFA 2 games, and the format of the Liga Andaluza." },
        { es: "La relación entre la Copa Andaluza de marzo de 2026 y la que terminó en noviembre de 2026.", en: "How the March 2026 Copa Andaluza relates to the one that ended in November 2026." },
        { es: "La lista completa de los clubes de flag granadinos.", en: "The full list of Granada's flag clubs." },
        { es: "En qué competición juegan las Valkirias en 2026-27 y su año de fundación.", en: "Which competition the Valkirias play in for 2026-27, and their founding year." },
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
