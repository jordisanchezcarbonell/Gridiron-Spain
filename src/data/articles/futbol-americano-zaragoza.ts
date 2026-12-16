import type { Article } from "@/types";

const WEB = "[[src:hurricanes-web-2026]]";
const TARIFAS = "[[src:hurricanes-tarifas-2026-27]]";
const LNFA = "[[src:fefa-lnfa-page-2026-27]]";
const FEM = "[[src:fefa-femenina-page-2026-27]]";
const FAFA_LIC = "[[src:fafa-licencias-2026-27]]";
const DONDE = "[[src:fefa-donde-jugar-2026]]";

/**
 * Guide to American football in Zaragoza and Aragon. Built on FEFA, the
 * Aragonese federation (FAFA) and the Hurricanes' own website, all read on
 * 28-11-2026.
 *
 * Open points: the 22-11-2026 cup semi-final score (FAFA 2-28, club 8-28) is
 * deliberately not stated; FEFA lists no stadium for the Hurricanes' home
 * games; training days are not published; nothing is known about Zaragoza
 * Lions, Sparrows or Cuarte Stars beyond FEFA's club list. On 16-12-2026 the
 * Copa de Aragón final result (13-12-2026) was still not published anywhere
 * we could read: update the "copa" section when it is.
 */
export const futbolAmericanoZaragoza: Article = {
  id: "futbol-americano-zaragoza",
  slug: "futbol-americano-zaragoza",
  title: {
    es: "Fútbol americano en Zaragoza: Hurricanes, dónde verlos y cómo apuntarse",
    en: "American football in Zaragoza: the Hurricanes, where to watch them and how to join",
  },
  subtitle: {
    es: "Los Zaragoza Hurricanes juegan en la máxima categoría masculina y femenina. Sus partidos en casa de 2027, la Copa de Aragón, cuánto cuesta jugar y dónde hay flag para niños.",
    en: "Zaragoza Hurricanes play in the men's and women's top flights. Their 2027 home games, the Copa de Aragón, what it costs to play and where children can play flag.",
  },
  excerpt: {
    es: "Guía del fútbol americano en Zaragoza y Aragón: los Hurricanes, su calendario en casa en la LNFA 2026-27, la Copa de Aragón, cuotas y licencias publicadas, el flag escolar y los demás clubes.",
    en: "A guide to American football in Zaragoza and Aragon: the Hurricanes, their 2026-27 LNFA home schedule, the Copa de Aragón, published fees and licences, school flag and the other clubs.",
  },
  seo: {
    title: {
      es: "Fútbol americano en Zaragoza: equipos, partidos y cómo jugar",
      en: "American football in Zaragoza: teams, games and how to play",
    },
    description: {
      es: "Zaragoza Hurricanes y el fútbol americano en Aragón: partidos en casa de la LNFA 2027 en Movera, final de la Copa de Aragón, cuotas, licencias, flag football para niños y otros clubes.",
      en: "Zaragoza Hurricanes and American football in Aragon: 2027 LNFA home games in Movera, the Copa de Aragón final, fees, licences, flag football for children and other clubs.",
    },
  },
  authorId: "jordi-sanchez",
  category: "equipos",
  tags: ["Zaragoza", "Aragón", "Zaragoza Hurricanes", "LNFA", "LNFA Femenina", "Flag football", "Guía", "2026-27"],
  relatedTeamIds: ["zaragoza-hurricanes", "villamayor-mercenarios"],
  relatedCompetitionIds: ["lnfa", "lnfa-femenina"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-12-16",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-16",
  readingTimeMinutes: 5,
  sourceIds: [
    "hurricanes-web-2026", "hurricanes-tarifas-2026-27", "fafa-licencias-2026-27",
    "fafa-copa-aragon-final-2026", "fafa-copa-aragon-semifinal-2026", "fafa-liga-aragonesa-2027",
    "fafa-juegos-escolares-2026-27", "fefa-lnfa-page-2026-27", "fefa-donde-jugar-2026",
    "hurricanes-calendario-2026-27", "fefa-team-hurricanes", "fefa-femenina-page-2026-27", "fefa-flag-bowl-2026",
    "fefa-calendario-2026-27", "mefd-deporte-federado-2025",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `El club de referencia es Zaragoza Hurricanes, que juega en Movera y compite en la LNFA masculina y en la femenina. ${LNFA} ${FEM} Próxima cita en casa: el estreno en la liga contra Valencia Firebats, el sábado 16 de enero a las 18:30. ${LNFA}`,
        en: `The leading club is Zaragoza Hurricanes, who play in Movera and compete in both the men's and the women's LNFA. ${LNFA} ${FEM} Next home date: the league opener against Valencia Firebats, on Saturday 16 January at 18:30. ${LNFA}`,
      },
    },

    { type: "heading", level: 2, id: "hurricanes", text: { es: "Zaragoza Hurricanes", en: "Zaragoza Hurricanes" } },
    {
      type: "paragraph",
      text: {
        es: `Según cuenta el propio club, el fútbol americano llegó a Aragón en 1989 con los estadounidenses destinados en la Base Aérea de Zaragoza. De ahí salieron los Zaragoza Lions, que estuvieron en categorías nacionales hasta 2004. Un año después, antiguos jugadores fundaron los Hurricanes. ${WEB}`,
        en: `By the club's own account, American football reached Aragon in 1989 with the Americans stationed at the Zaragoza Air Base. Out of that came the Zaragoza Lions, who stayed in national competition until 2004. A year later, former players founded the Hurricanes. ${WEB}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Hoy el club anuncia nueve categorías entre tackle y flag: sénior masculino, sénior femenino, júnior y cadete en tackle, y flag open, femenino y de base. ${WEB} Su equipo de flag fue subcampeón de la Spanish Flag Bowl Open en 2026. [[src:fefa-flag-bowl-2026]] La ficha completa está en [[link:teams/zaragoza-hurricanes|Zaragoza Hurricanes]].`,
        en: `Today the club lists nine categories across tackle and flag: senior men, senior women, junior and cadet in tackle, plus open, women's and youth flag. ${WEB} Its flag team were Spanish Flag Bowl Open runners-up in 2026. [[src:fefa-flag-bowl-2026]] The full profile is at [[link:teams/zaragoza-hurricanes|Zaragoza Hurricanes]].`,
      },
    },

    { type: "heading", level: 2, id: "donde", text: { es: "Dónde juegan", en: "Where they play" } },
    {
      type: "paragraph",
      text: {
        es: `En el barrio de Movera, al este de Zaragoza. El club llama a su campo CDM Santa Engracia y da como dirección la avenida de Movera 600; la federación española lo registra como Campo Municipal de Fútbol Movera. ${WEB} [[src:fefa-team-hurricanes]] El calendario de la federación no indica estadio en cada partido, así que confirma el campo con el club antes de ir.`,
        en: `In the Movera district, east of Zaragoza. The club calls its ground CDM Santa Engracia and gives Avenida de Movera 600 as its address; the Spanish federation lists it as Campo Municipal de Fútbol Movera. ${WEB} [[src:fefa-team-hurricanes]] The federation's schedule gives no stadium for individual games, so confirm the ground with the club before you go.`,
      },
    },

    { type: "heading", level: 2, id: "copa", text: { es: "Copa de Aragón: finalistas en 2026", en: "Copa de Aragón: 2026 finalists" } },
    {
      type: "paragraph",
      text: {
        es: "Los Hurricanes ganaron su semifinal en el campo de los Santurtzi Coyotes el 22 de noviembre. [[src:fafa-copa-aragon-semifinal-2026]] Su rival en la final era Gijón Mariners, que pasó por la incomparecencia de su oponente. La federación aragonesa la convocó para el domingo 13 de diciembre a las 12:00 en Movera. [[src:fafa-copa-aragon-final-2026]] A 16 de diciembre no hemos encontrado el resultado publicado; lo añadiremos cuando lo esté.",
        en: "The Hurricanes won their semi-final away to the Santurtzi Coyotes on 22 November. [[src:fafa-copa-aragon-semifinal-2026]] Their opponents in the final were Gijón Mariners, who went through when their rivals failed to appear. The Aragonese federation scheduled it for Sunday 13 December at 12:00 in Movera. [[src:fafa-copa-aragon-final-2026]] As of 16 December we have not found the result published; we will add it once it is.",
      },
    },

    { type: "heading", level: 2, id: "calendario", text: { es: "Partidos en casa en 2027", en: "Home games in 2027" } },
    {
      type: "paragraph",
      text: {
        es: `Los Hurricanes juegan la LNFA en la Conferencia Este. Estos son sus cuatro partidos en casa, todos en sábado, según el calendario de la federación. ${LNFA}`,
        en: `The Hurricanes play the LNFA in the East Conference. These are their four home games, all on Saturdays, according to the federation's schedule. ${LNFA}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "16 de enero, 18:30: Valencia Firebats.", en: "16 January, 18:30: Valencia Firebats." },
        { es: "13 de febrero, 17:00: Terrassa Reds.", en: "13 February, 17:00: Terrassa Reds." },
        { es: "13 de marzo, 17:00: Badalona Dracs.", en: "13 March, 17:00: Badalona Dracs." },
        { es: "17 de abril, 17:00: L'Hospitalet Pioners.", en: "17 April, 17:00: L'Hospitalet Pioners." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `El equipo femenino juega en casa dos veces: el sábado 16 de enero a las 15:00 contra Valencia Firebats, antes del partido masculino, y el sábado 20 de marzo a las 17:00 contra Barberà Rookies. ${FEM} Ojo con el primero: el calendario del propio club lo sitúa el 23 de enero, una semana después de lo que dice la federación. [[src:hurricanes-calendario-2026-27]] Las fechas pueden cambiar; cada semana las repasamos en la [[link:agenda|agenda]].`,
        en: `The women's team play at home twice: on Saturday 16 January at 15:00 against Valencia Firebats, before the men's game, and on Saturday 20 March at 17:00 against Barberà Rookies. ${FEM} One caveat on the first: the club's own calendar puts it on 23 January, a week later than the federation says. [[src:hurricanes-calendario-2026-27]] Dates can change; we review them every week in the [[link:agenda|schedule]].`,
      },
    },

    { type: "heading", level: 2, id: "jugar", text: { es: "Cómo apuntarse y cuánto cuesta", en: "How to join and what it costs" } },
    {
      type: "paragraph",
      text: {
        es: `El club dice que no hace falta experiencia previa: «si nunca has jugado, ven a probar». ${WEB} Es además de los pocos que publican sus precios. Para un jugador nuevo en 2026-27, sumando cuota del club y licencia: ${TARIFAS}`,
        en: `The club says no previous experience is needed: "if you have never played, come and try". ${WEB} It is also one of the few that publish their prices. For a new player in 2026-27, adding club fee and licence: ${TARIFAS}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Tackle sénior masculino: 799 euros (480 de club y 319 de licencia).", en: "Senior men's tackle: 799 euros (480 club fee and 319 licence)." },
        { es: "Tackle sénior femenino: 679 euros (360 y 319).", en: "Senior women's tackle: 679 euros (360 and 319)." },
        { es: "Flag sénior: 433 euros (264 y 169).", en: "Senior flag: 433 euros (264 and 169)." },
        { es: "Tackle júnior: 435 euros (264 y 171).", en: "Junior tackle: 435 euros (264 and 171)." },
        { es: "Flag júnior: 392 euros (264 y 128).", en: "Junior flag: 392 euros (264 and 128)." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Las licencias coinciden con las que publica la federación aragonesa, que también ofrece licencias de un día: 33 euros en flag y 56 en tackle. ${FAFA_LIC} El casco y la coraza se pueden pedir en cesión al club por 30 y 20 euros la temporada, o 50 por los dos. ${TARIFAS} Los pasos generales, para cualquier comunidad, están en [[link:articles/como-empezar-a-jugar-futbol-americano-espana|cómo empezar a jugar al fútbol americano en España]].`,
        en: `The licence amounts match those published by the Aragonese federation, which also offers one-day licences: 33 euros for flag and 56 for tackle. ${FAFA_LIC} Helmet and shoulder pads can be borrowed from the club for 30 and 20 euros a season, or 50 for both. ${TARIFAS} The general steps, for any region, are in [[link:articles/como-empezar-a-jugar-futbol-americano-espana|how to start playing American football in Spain]].`,
      },
    },

    { type: "heading", level: 2, id: "flag", text: { es: "Flag para niños: los Juegos Escolares", en: "Flag for children: the School Games" } },
    {
      type: "paragraph",
      text: {
        es: "El flag football forma parte de los Juegos Deportivos en Edad Escolar de Aragón 2026-27, con equipos mixtos en cuatro categorías: benjamín (nacidos en 2017 y 2018), alevín (2015 y 2016), infantil (2013 y 2014) y cadete (2011 y 2012). La inscripción cuesta 50 euros por colegio o equipo. [[src:fafa-juegos-escolares-2026-27]]",
        en: "Flag football is part of Aragon's 2026-27 School Games, with mixed teams in four categories: benjamín (born 2017 and 2018), alevín (2015 and 2016), infantil (2013 and 2014) and cadet (2011 and 2012). Registration costs 50 euros per school or team. [[src:fafa-juegos-escolares-2026-27]]",
      },
    },

    { type: "heading", level: 2, id: "otros", text: { es: "Otros clubes de Aragón", en: "Other clubs in Aragon" } },
    {
      type: "paragraph",
      text: {
        es: `Además de los Hurricanes, la federación española lista en Aragón a Villamayor Mercenarios, Zaragoza Lions y Zaragoza Sparrows, de fútbol americano y flag, y a Cuarte de Huerva Stars, de flag. ${DONDE} De los [[link:teams/villamayor-mercenarios|Mercenarios]] tenemos ficha; de los otros tres no hemos encontrado web ni más datos que ese listado. Aragón sumó 177 licencias en 2025, según la estadística del Ministerio. [[src:mefd-deporte-federado-2025]]`,
        en: `Besides the Hurricanes, the Spanish federation lists Villamayor Mercenarios, Zaragoza Lions and Zaragoza Sparrows in Aragon for American football and flag, and Cuarte de Huerva Stars for flag. ${DONDE} We have a page for the [[link:teams/villamayor-mercenarios|Mercenarios]]; for the other three we found no website and no data beyond that list. Aragon had 177 licences in 2025, according to the Ministry's statistics. [[src:mefd-deporte-federado-2025]]`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Un detalle curioso: la Liga Aragonesa de tackle de 2027 la juegan cuatro clubes de fuera de Aragón, Gijón Mariners, Cantabria Bisons, Santurtzi Coyotes y Valladolid Penguins. [[src:fafa-liga-aragonesa-2027]] La federación no explica el motivo en los documentos que hemos leído.",
        en: "A curious detail: the 2027 Aragonese tackle league is played by four clubs from outside Aragon, Gijón Mariners, Cantabria Bisons, Santurtzi Coyotes and Valladolid Penguins. [[src:fafa-liga-aragonesa-2027]] The federation does not explain why in the documents we have read.",
      },
    },

    {
      type: "placeholder",
      topic: { es: "Lo que no hemos podido confirmar", en: "What we could not confirm" },
      pending: [
        { es: "Días, horas y lugar de entrenamiento de los Hurricanes: el club no los publica.", en: "The Hurricanes' training days, times and venue: the club does not publish them." },
        { es: "El resultado de la final de la Copa de Aragón del 13 de diciembre: no aparece en la federación aragonesa ni en las webs de los dos clubes.", en: "The result of the Copa de Aragón final on 13 December: it is not on the Aragonese federation's site or either club's." },
        { es: "El marcador de la semifinal de Copa: la federación aragonesa da 2-28 y el club, 8-28. A 16 de diciembre ninguno de los dos lo ha corregido.", en: "The cup semi-final score: the Aragonese federation gives 2-28 and the club 8-28. As of 16 December neither has corrected it." },
        { es: "La fecha del primer partido en casa del equipo femenino: 16 de enero según la FEFA, 23 de enero según el calendario del club.", en: "The date of the women's first home game: 16 January according to FEFA, 23 January according to the club's calendar." },
        { es: "Campo, competición y contacto de Zaragoza Lions, Zaragoza Sparrows y Cuarte de Huerva Stars.", en: "Ground, competition and contact for Zaragoza Lions, Zaragoza Sparrows and Cuarte de Huerva Stars." },
        { es: "Si hay clubes en Huesca o Teruel: no hemos encontrado ninguno.", en: "Whether there are clubs in Huesca or Teruel: we found none." },
      ],
    },
  ],
};
