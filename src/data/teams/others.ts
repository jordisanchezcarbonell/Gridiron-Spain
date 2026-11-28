import type { Team } from "@/types";

const V = "2026-09-12";

/** Clubs outside Catalonia and Madrid (Valencia, Baleares, Aragón). */
export const otherTeams: Team[] = [
  {
    id: "valencia-firebats",
    slug: "valencia-firebats",
    name: "Valencia Firebats",
    shortName: "Firebats",
    city: "Valencia",
    province: "Valencia",
    autonomousCommunity: "Comunidad Valenciana",
    country: "ES",
    foundedYear: 1993,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Este", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
      { competitionId: "lnfa-femenina", season: "2025-26", verificationStatus: "verified", sourceIds: ["fefa-femenina-final-2026"] },
      { competitionId: "spanish-flag-bowl", season: "2026", verificationStatus: "verified", sourceIds: ["fefa-flag-bowl-2026"] },
    ],
    venue: {
      name: { es: "Estadi del Túria (Tramo III)", en: "Estadi del Túria (Tramo III)" },
      coordinates: { latitude: 39.4772, longitude: -0.3931, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/valencia-firebats.png",
      alt: { es: "Logo de Valencia Firebats", en: "Valencia Firebats logo" },
    },
    website: "https://firebats.org/",
    socialLinks: { instagram: "https://www.instagram.com/valenciafirebats/", twitter: "https://x.com/vlcFIREBATS" },
    summary: {
      es: "Club valenciano fundado en 1993. Cuatro títulos de LNFA, diez Spanish Flag Bowl Open (récord) y campeón de la LNFA 2 en 2025.",
      en: "Valencia club founded in 1993. Four LNFA titles, a record ten Spanish Flag Bowl Open wins and LNFA 2 champion in 2025.",
    },
    history: [
      {
        es: "Los Firebats nacieron en 1993 como Valencia Bats, según una entrevista con su presidente Fernando Altarriba y la historia del club recogida en fuentes no oficiales. [[src:elpolideportivo-altarriba-2021]] [[src:firebats-historia-mural]]",
        en: "The Firebats were born in 1993 as Valencia Bats, according to an interview with president Fernando Altarriba and the club history reproduced in unofficial sources. [[src:elpolideportivo-altarriba-2021]] [[src:firebats-historia-mural]]",
      },
      {
        es: "En tackle, la FEFA les atribuye cuatro títulos de LNFA: las ediciones 12, 13 y 15 —2006, 2007 y 2009— y la 21, en 2015. [[src:fefa-palmares]] Antes habían perdido dos finales de Copa de España contra el mismo rival, L'Hospitalet Pioners: 16-23 en 2004 y 23-46 en 2010. [[src:fefa-palmares]]",
        en: "In tackle, FEFA credits them with four LNFA titles: editions 12, 13 and 15 — 2006, 2007 and 2009 — and the 21st, in 2015. [[src:fefa-palmares]] Before that they had lost two Copa de España finals to the same opponent, L'Hospitalet Pioners: 16-23 in 2004 and 23-46 in 2010. [[src:fefa-palmares]]",
      },
      {
        es: "Su paso por la segunda categoría tiene simetría: perdieron la final de la LNFA 2 de 2022 ante Alcobendas Cavaliers y en 2025 ganaron el título al mismo rival. [[src:fefa-palmares]]",
        en: "Their spell in the second tier has a symmetry to it: they lost the 2022 LNFA 2 final to Alcobendas Cavaliers and in 2025 won the title against the same opponent. [[src:fefa-palmares]]",
      },
      {
        es: "El flag es donde más han ganado. Diez Spanish Flag Bowl Open —2010, 2013, 2014, 2015, 2017, 2019, 2021, 2022, 2024 y 2026—, que son el récord de la competición; solo perdieron la de 2012. [[src:fefa-palmares-flag]] El último lo ganaron en junio de 2026 ante Zaragoza Hurricanes. [[src:fefa-flag-bowl-2026]] Tres de esos títulos llegaron derrotando a Las Rozas Black Demons en la final. [[src:fefa-palmares-flag]]",
        en: "Flag is where they have won most. Ten Spanish Flag Bowl Open titles — 2010, 2013, 2014, 2015, 2017, 2019, 2021, 2022, 2024 and 2026 — the competition record; the only one they lost was 2012. [[src:fefa-palmares-flag]] They won the latest in June 2026 against Zaragoza Hurricanes. [[src:fefa-flag-bowl-2026]] Three of those titles came by beating Las Rozas Black Demons in the final. [[src:fefa-palmares-flag]]",
      },
      {
        es: "El equipo femenino tiene su propio palmarés: campeón de la LNFA femenina en 2019 y subcampeón en 2026, las dos veces frente a Barberà Rookies, [[src:fefa-palmares]] y tres Spanish Flag Bowl femeninas (2019, 2022 y 2024) con otras tres finales perdidas en 2016, 2025 y 2026. [[src:fefa-palmares-flag]]",
        en: "The women's team has a record of its own: women's LNFA champion in 2019 and runner-up in 2026, both times against Barberà Rookies, [[src:fefa-palmares]] plus three women's Spanish Flag Bowls (2019, 2022 and 2024) and three more finals lost in 2016, 2025 and 2026. [[src:fefa-palmares-flag]]",
      },
      {
        es: "Según el propio club, en tackle tiene equipos senior masculino y femenino y cadete/junior, y en flag football equipos open, femenino y categorías de formación. [[src:firebats-correo-2026-10-08]]",
        en: "According to the club, it fields senior men's, senior women's and cadet/junior tackle teams, plus open, women's and youth flag football teams. [[src:firebats-correo-2026-10-08]]",
      },
    ],
    honours: [
      ...[2006, 2007, 2009, 2015].map((year) => ({
        title: { es: "Campeón LNFA (Spanish Bowl)", en: "LNFA champion (Spanish Bowl)" },
        competitionId: "lnfa",
        year,
        sourceIds: ["fefa-palmares"],
        verificationStatus: "verified" as const,
      })),
      { title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year: 2025, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
      { title: { es: "Campeón LNFA Femenina", en: "LNFA Femenina champion" }, competitionId: "lnfa-femenina", year: 2019, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
      ...[2019, 2022, 2024].map((year) => ({
        title: { es: "Campeón Spanish Flag Bowl Femenina", en: "Spanish Flag Bowl Women's champion" },
        competitionId: "spanish-flag-bowl",
        year,
        sourceIds: ["fefa-palmares-flag"],
        verificationStatus: "verified" as const,
      })),
      ...[2010, 2013, 2014, 2015, 2017, 2019, 2021, 2022, 2024, 2026].map((year) => ({
        title: { es: "Campeón Spanish Flag Bowl Open", en: "Spanish Flag Bowl Open champion" },
        competitionId: "spanish-flag-bowl",
        year,
        sourceIds: ["fefa-palmares-flag"],
        verificationStatus: "verified" as const,
      })),
    ],
    sourceIds: ["fefa-team-firebats", "elpolideportivo-altarriba-2021", "firebats-historia-mural", "fefa-palmares", "fefa-palmares-flag", "fefa-flag-bowl-2026", "fefa-femenina-final-2026", "fefa-calendario-2026-27", "firebats-correo-2026-10-08"],
    verificationStatus: "partial",
    lastVerifiedAt: "2026-10-12",
    researchNotes: { es: "Historia fundacional (abril de 1993, escisión de Cullera Giants) pendiente de fuente oficial del club. El recorrido de finales procede del palmarés de la FEFA que ya estaba en el repositorio.", en: "Founding story (April 1993, split from Cullera Giants) pending an official club source. The run of finals comes from the FEFA honours data already held in this repository." },
  },
  {
    id: "mallorca-voltors",
    slug: "mallorca-voltors",
    name: "Mallorca Voltors",
    shortName: "Voltors",
    city: "Palma",
    province: "Islas Baleares",
    autonomousCommunity: "Islas Baleares",
    country: "ES",
    foundedYear: 1987,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Oeste", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
    ],
    venue: {
      name: { es: "Polideportivo Municipal de Son Moix", en: "Polideportivo Municipal de Son Moix" },
      coordinates: { latitude: 39.5893, longitude: 2.6277, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/mallorca-voltors.png",
      alt: { es: "Logo de Mallorca Voltors", en: "Mallorca Voltors logo" },
    },
    website: "https://www.voltors.net/",
    socialLinks: { instagram: "https://www.instagram.com/voltors/", twitter: "https://x.com/mallorcavoltors" },
    summary: {
      es: "Club pionero del football en Mallorca, fundado en 1987. Campeón de la LNFA 2 en 2014 y equipo de Serie A en 2025-26 y 2026-27.",
      en: "Pioneer football club in Mallorca, founded in 1987. LNFA 2 champion in 2014 and a Serie A side in 2025-26 and 2026-27.",
    },
    history: [
      {
        es: "Según su propia web, los Voltors se fundaron en 1987 y fueron el primer club de fútbol americano creado fuera de Cataluña; es un club íntegramente amateur con base en Son Moix. [[src:voltors-club]] [[src:fefa-team-voltors]]",
        en: "According to its own website, the Voltors were founded in 1987 and were the first American football club created outside Catalonia; it is a fully amateur club based at Son Moix. [[src:voltors-club]] [[src:fefa-team-voltors]]",
      },
      {
        es: "La misma página se presenta además como «los primeros en España». Esa versión más amplia no se sostiene: Badalona Dracs y Barcelona Búfals son anteriores. Lo que sí queda en pie es la fundación en 1987, que sitúa al club en la misma hornada que los pioneros catalanes y casi un año antes del partido de 1988 que durante décadas se dio como punto de partida del deporte en España. [[src:voltors-club]]",
        en: "The same page also presents the club as \u201cthe first in Spain\u201d. That broader version does not hold: Badalona Dracs and Barcelona Bufals are older. What does stand is the 1987 founding, which places the club in the same wave as the Catalan pioneers and almost a year before the 1988 game long given as the starting point of the sport in Spain. [[src:voltors-club]]",
      },
      {
        es: "El club se describe hoy reconstruido en torno a antiguos jugadores que ejercen funciones técnicas y directivas, y centrado en la cantera de 12 a 18 años. [[src:voltors-club]]",
        en: "The club today describes itself as rebuilt around former players now in coaching and board roles, and focused on its 12-to-18 youth setup. [[src:voltors-club]]",
      },
    ],
    honours: [
      { title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year: 2014, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["voltors-club", "fefa-team-voltors", "fefa-palmares", "fefa-calendario-2026-27", "voltors-correo-2026-10-05"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "La condición de primer club fuera de Cataluña es una afirmación del propio club. Ubicación del campo confirmada por el club por correo (5-10-2026). El club afirma estar en Serie A desde 2017-18 (novena temporada en 2026-27, reiterado por correo el 7-10-2026): pendiente de contrastar con FEFA.", en: "The claim of being the first club outside Catalonia is the club's own. Field location confirmed by the club by email (5 Oct 2026). The club says it has been in Serie A since 2017-18 (ninth season in 2026-27, restated by email on 7 Oct 2026): pending FEFA cross-check." },
  },
  {
    id: "zaragoza-hurricanes",
    slug: "zaragoza-hurricanes",
    name: "Zaragoza Hurricanes",
    shortName: "Hurricanes",
    city: "Zaragoza",
    province: "Zaragoza",
    autonomousCommunity: "Aragón",
    country: "ES",
    foundedYear: 2005,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Este", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
      { competitionId: "lnfa-femenina", season: "2026-27", verificationStatus: "verified", sourceIds: ["fefa-femenina-page-2026-27"] },
    ],
    venue: {
      name: { es: "Campo Municipal de Fútbol Santa Engracia (Movera)", en: "Campo Municipal de Fútbol Santa Engracia (Movera)" },
      address: "Avda. de Movera 600, Zaragoza",
      coordinates: { latitude: 41.6677, longitude: -0.8385, precision: "venue" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/zaragoza-hurricanes.png",
      alt: { es: "Logo de Zaragoza Hurricanes", en: "Zaragoza Hurricanes logo" },
    },
    socialLinks: { instagram: "https://www.instagram.com/zaragozahurricanes/", twitter: "https://x.com/zgzhurricanes" },
    summary: {
      es: "Herederos de los Zaragoza Lions (1989-2004), creados en 2005 por antiguos jugadores. Equipo de LNFA Serie A y finalistas de la Spanish Flag Bowl Open 2026.",
      en: "Heirs of the Zaragoza Lions (1989-2004), created in 2005 by former players. An LNFA Serie A side and Spanish Flag Bowl Open 2026 finalists.",
    },
    history: [
      {
        es: "Los Hurricanes se crearon en 2005 cuando antiguos jugadores de los Zaragoza Lions, club activo entre 1989 y 2004 y finalista de la LNFA en 2001, decidieron refundar el football en la ciudad. [[src:spanishbowl-hurricanes-2020]] [[src:cope-zaragoza-2024]] [[src:fefa-palmares]]",
        en: "The Hurricanes were created in 2005 when former players of the Zaragoza Lions, a club active between 1989 and 2004 and LNFA finalist in 2001, decided to refound football in the city. [[src:spanishbowl-hurricanes-2020]] [[src:cope-zaragoza-2024]] [[src:fefa-palmares]]",
      },
    ],
    honours: [
      { title: { es: "Subcampeón Spanish Flag Bowl Open", en: "Spanish Flag Bowl Open runner-up" }, competitionId: "spanish-flag-bowl", year: 2026, sourceIds: ["fefa-flag-bowl-2026"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-femenina-page-2026-27", "hurricanes-web-2026", "fefa-team-hurricanes", "spanishbowl-hurricanes-2020", "cope-zaragoza-2024", "zaragoza-ayto-santa-engracia", "aragonplay-hurricanes-2025", "fefa-palmares", "fefa-flag-bowl-2026", "fefa-calendario-2026-27"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "Año de creación (2005) según entrevistas y la web del club; sin documento oficial. La web del club lleva un aviso de «Borrador de diseño».", en: "Creation year (2005) per interviews and the club website; no official document. The club website carries a design-draft notice." },
  },
];
