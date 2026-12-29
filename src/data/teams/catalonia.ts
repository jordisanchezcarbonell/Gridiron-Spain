import type { Team } from "@/types";

const V = "2026-09-12";

/**
 * Catalan clubs. Facts verified against FEFA/FCFA pages and club sites on
 * 2026-09-12. Anything not sourced is left undefined and noted in
 * researchNotes.
 */
export const cataloniaTeams: Team[] = [
  {
    id: "badalona-dracs",
    slug: "badalona-dracs",
    name: "Badalona Dracs",
    shortName: "Dracs",
    city: "Badalona",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 1987,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Este", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
    ],
    venue: {
      name: { es: "Camp Municipal de Montigalà", en: "Camp Municipal de Montigalà" },
      coordinates: { latitude: 41.4573, longitude: 2.235, precision: "venue" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/badalona-dracs.png",
      alt: { es: "Logo de Badalona Dracs", en: "Badalona Dracs logo" },
    },
    website: "https://badalonadracs.es/",
    socialLinks: { instagram: "https://www.instagram.com/bdn_dracs/", twitter: "https://x.com/BDN_Dracs" },
    summary: {
      es: "El primer club de fútbol americano de España, fundado en Badalona en 1987, y el más laureado de la LNFA con once títulos nacionales.",
      en: "Spain's first American football club, founded in Badalona in 1987, and the most successful in LNFA history with eleven national titles.",
    },
    history: [
      {
        es: "El fútbol americano llegó a Cataluña en 1987 de la mano del entrenador italiano Alfonso Genchi, que convenció a Pere Moliner para crear el primer equipo español: los Badalona Drags, con esa grafía original. [[src:fcfa-historia]]",
        en: "American football arrived in Catalonia in 1987 through Italian coach Alfonso Genchi, who persuaded Pere Moliner to create the first Spanish team: the Badalona Drags, in that original spelling. [[src:fcfa-historia]]",
      },
      {
        es: "El partido se acordó en diciembre de 1987, en una reunión en Badalona entre Moliner, Alfonso Genchi —por entonces entrenador del Red Eagles de Catanzaro— y Ramón Ventura, primer presidente de la Federació Catalana. [[src:dracs-historia-club]] Se jugó el 19 de marzo de 1988 en el Campo de Rugby Universitario de Barcelona, contra los Palermo Cardinals, y lo ganaron los sicilianos. El marcador no está cerrado: el propio club publica 12-8 y Camioneros de Coslada, 12-18. [[src:dracs-historia-club]] [[src:camioneros-historia-club]] [[src:fcfa-historia]] En otoño de ese año el club ganó la primera liga del país, con una final de 15-12 ante los Búfals del Poblenou. [[src:dracs-historia-club]] [[src:bufals-historia]]",
        en: "The game was agreed in December 1987 at a meeting in Badalona between Moliner, Alfonso Genchi — then coach of Red Eagles of Catanzaro — and Ramón Ventura, first president of the Catalan federation. [[src:dracs-historia-club]] It was played on 19 March 1988 at the Campo de Rugby Universitario in Barcelona against Palermo Cardinals, and the Sicilians won. The score is not settled: the club itself publishes 12-8 and Camioneros de Coslada 12-18. [[src:dracs-historia-club]] [[src:camioneros-historia-club]] [[src:fcfa-historia]] That autumn the club won the country's first league, beating Búfals del Poblenou 15-12 in the final. [[src:dracs-historia-club]] [[src:bufals-historia]]",
      },
      {
        es: "Según el palmarés oficial de la FEFA, los Dracs han ganado la LNFA en once ocasiones (1998, 1999, 2002, 2003, 2004, 2014, 2016, 2017, 2018, 2019 y 2021) y ocho Copas de España hasta 2025. [[src:fefa-palmares]] [[src:fefa-team-dracs]] En 2026 ganaron la [[link:articles/badalona-dracs-mallorca-voltors-final-copa-espana-2026|novena Copa ante Mallorca Voltors]]. [[src:fefa-evento-final-copa-espana-2026]] [[src:bdn-final-copa-2026]]",
        en: "According to FEFA's official records, the Dracs have won the LNFA eleven times (1998, 1999, 2002, 2003, 2004, 2014, 2016, 2017, 2018, 2019 and 2021) and eight Copas de España through 2025. [[src:fefa-palmares]] [[src:fefa-team-dracs]] In 2026 they won their [[link:articles/badalona-dracs-mallorca-voltors-final-copa-espana-2026|ninth cup against the Mallorca Voltors]]. [[src:fefa-evento-final-copa-espana-2026]] [[src:bdn-final-copa-2026]]",
      },
      {
        es: "En la temporada 2025-26 terminaron primeros de la Conferencia Este y perdieron la Spanish Bowl (13-27) ante Las Rozas Black Demons en el Estadi Municipal de Badalona. [[src:fefa-spanish-bowl-2026]]",
        en: "In 2025-26 they finished first in the East Conference and lost the Spanish Bowl (13-27) to Las Rozas Black Demons at the Estadi Municipal de Badalona. [[src:fefa-spanish-bowl-2026]]",
      },
    ],
    honours: [
      ...[1998, 1999, 2002, 2003, 2004, 2014, 2016, 2017, 2018, 2019, 2021].map((year) => ({
        title: { es: "Campeón LNFA (Spanish Bowl)", en: "LNFA champion (Spanish Bowl)" },
        competitionId: "lnfa",
        year,
        sourceIds: ["fefa-palmares"],
        verificationStatus: "verified" as const,
      })),
      ...[1998, 2003, 2016, 2017, 2018, 2019, 2020, 2025].map((year) => ({
        title: { es: "Campeón Copa de España", en: "Copa de España champion" },
        competitionId: "copa-espana",
        year,
        sourceIds: ["fefa-palmares"],
        verificationStatus: "verified" as const,
      })),
      { title: { es: "Campeón Copa de España", en: "Copa de España champion" }, competitionId: "copa-espana", year: 2026, sourceIds: ["fefa-evento-final-copa-espana-2026", "bdn-final-copa-2026"], verificationStatus: "verified" },
      { title: { es: "Campeón I Lliga Catalana", en: "First Lliga Catalana champion" }, year: 1988, sourceIds: ["fcfa-historia", "bufals-historia"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-evento-final-copa-espana-2026", "bdn-final-copa-2026", "fcfa-historia", "fefa-team-dracs", "fcfa-dracs", "fefa-palmares", "fefa-spanish-bowl-2026", "fefa-calendario-2026-27", "bufals-historia", "dracs-historia-club", "camioneros-historia-club"],
    relatedArticleSlugs: ["badalona-dracs", "historia-futbol-americano-espana"],
    verificationStatus: "verified",
    lastVerifiedAt: "2026-12-19",
    researchNotes: {
      es: "Mes exacto de fundación (diciembre de 1987 según Wikipedia, sin confirmar), escudos históricos y testimonios de los fundadores.",
      en: "Exact founding month (December 1987 per Wikipedia, unconfirmed), historical crests and founders' testimonies.",
    },
  },
  {
    id: "lhospitalet-pioners",
    slug: "lhospitalet-pioners",
    name: "L'Hospitalet Pioners",
    shortName: "Pioners",
    city: "L'Hospitalet de Llobregat",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 1988,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Este", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
      { competitionId: "lnfa-femenina", season: "2025-26", verificationStatus: "verified", sourceIds: ["fefa-femenina-2025-26"] },
    ],
    venue: {
      name: { es: "Complex Esportiu L'Hospitalet Nord", en: "Complex Esportiu L'Hospitalet Nord" },
      address: "Av. Manuel Azaña 21, L'Hospitalet de Llobregat",
      coordinates: { latitude: 41.3791, longitude: 2.1032, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/lhospitalet-pioners.png",
      alt: { es: "Logo de L'Hospitalet Pioners", en: "L'Hospitalet Pioners logo" },
    },
    website: "https://www.pionerslh.com/",
    socialLinks: { instagram: "https://www.instagram.com/pionerslh/", tiktok: "https://www.tiktok.com/@pionerslh1988", youtube: "https://www.youtube.com/pionershospitalet" },
    summary: {
      es: "Uno de los cuatro clubes pioneros del football en España (1988). Seis veces campeón de la LNFA y nueve de la Copa de España.",
      en: "One of the four pioneer clubs of football in Spain (1988). Six-time LNFA champion and nine-time Copa de España winner.",
    },
    history: [
      {
        es: "Los Pioners nacieron en 1988 en L'Hospitalet de Llobregat, con Juan Jiménez como primer presidente y quarterback, y fueron uno de los cuatro clubes que constituyeron la Federació Catalana ese mismo año. [[src:pioners-historia]] [[src:fcfa-historia]]",
        en: "The Pioners were born in 1988 in L'Hospitalet de Llobregat, with Juan Jiménez as first president and quarterback, and were one of the four clubs that constituted the Catalan federation that same year. [[src:pioners-historia]] [[src:fcfa-historia]]",
      },
      {
        es: "El palmarés oficial de la FEFA les atribuye seis títulos de LNFA (2005, 2008, 2010, 2011, 2012 y 2013) y nueve Copas de España. [[src:fefa-palmares]] El club afirma haber sido el primer equipo español en ganar un trofeo internacional, el Etnabowl de 1996 en Italia; ese dato solo consta en su web y está pendiente de contrastar. [[src:pioners-historia]]",
        en: "FEFA's official records credit them with six LNFA titles (2005, 2008, 2010, 2011, 2012 and 2013) and nine Copas de España. [[src:fefa-palmares]] The club states it was the first Spanish team to win an international trophy, the 1996 Etnabowl in Italy; that claim only appears on its website and is pending confirmation. [[src:pioners-historia]]",
      },
      {
        es: "En 2025-26 el equipo masculino compitió en la LNFA Serie A y fue finalista de la Copa de España 2025; el femenino alcanzó las semifinales de la LNFA Femenina. [[src:fefa-team-pioners]] [[src:fefa-femenina-final-2026]]",
        en: "In 2025-26 the men's team played in LNFA Serie A and reached the Copa de España 2025 final; the women's team reached the LNFA Femenina semifinals. [[src:fefa-team-pioners]] [[src:fefa-femenina-final-2026]]",
      },
    ],
    honours: [
      ...[2005, 2008, 2010, 2011, 2012, 2013].map((year) => ({
        title: { es: "Campeón LNFA (Spanish Bowl)", en: "LNFA champion (Spanish Bowl)" },
        competitionId: "lnfa",
        year,
        sourceIds: ["fefa-palmares"],
        verificationStatus: "verified" as const,
      })),
      ...[1999, 2004, 2005, 2007, 2009, 2010, 2011, 2012, 2013].map((year) => ({
        title: { es: "Campeón Copa de España", en: "Copa de España champion" },
        competitionId: "copa-espana",
        year,
        sourceIds: ["fefa-palmares"],
        verificationStatus: "verified" as const,
      })),
      { title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year: 2021, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["pioners-historia", "pioners-informacion", "fefa-team-pioners", "fcfa-historia", "fefa-palmares", "fefa-femenina-final-2026", "fefa-calendario-2026-27"],
    relatedArticleSlugs: ["lhospitalet-pioners", "historia-futbol-americano-espana"],
    verificationStatus: "verified",
    lastVerifiedAt: V,
    researchNotes: {
      es: "Confirmar con fuente independiente el Etnabowl 1996 y la victoria europea de 2006-07 ante Thonon Black Panthers.",
      en: "Confirm the 1996 Etnabowl and the 2006-07 European win over Thonon Black Panthers with an independent source.",
    },
  },
  {
    id: "barcelona-pagesos",
    slug: "barcelona-pagesos",
    name: "Barcelona Pagesos",
    shortName: "Pagesos",
    city: "Barcelona",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 2014,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa-2", season: "2026-27", tier: "Grupo Cataluña", verificationStatus: "verified", sourceIds: ["fefa-lnfa2-page-2026-27"] },
    ],
    venue: {
      name: { es: "CEM Bon Pastor", en: "CEM Bon Pastor" },
      address: "Carrer de la Ciutat d'Asunción 16B, Barcelona",
      coordinates: { latitude: 41.4378, longitude: 2.2008, precision: "venue" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/barcelona-pagesos.png",
      alt: { es: "Logo de Barcelona Pagesos", en: "Barcelona Pagesos logo" },
    },
    website: "http://www.barcelonapagesos.com/",
    socialLinks: { instagram: "https://www.instagram.com/barcelonapagesos/", twitter: "https://x.com/bcnpagesos" },
    summary: {
      es: "Club barcelonés fundado en 2014, campeón de la LNFA 2 en 2023 y dos veces campeón de la Spanish Flag Bowl Open (2018 y 2025).",
      en: "Barcelona club founded in 2014, LNFA 2 champion in 2023 and two-time Spanish Flag Bowl Open winner (2018 and 2025).",
    },
    history: [
      {
        es: "Los Pagesos se fundaron en enero de 2014, en buena parte por personas procedentes de Barcelona Búfals, y juegan en el CEM Bon Pastor, en el distrito de Sant Andreu. [[src:spanishbowl-pagesos-2025]] [[src:fefa-team-pagesos]]",
        en: "The Pagesos were founded in January 2014, largely by people coming from Barcelona Búfals, and play at CEM Bon Pastor in the Sant Andreu district. [[src:spanishbowl-pagesos-2025]] [[src:fefa-team-pagesos]]",
      },
      {
        es: "Ganaron la LNFA 2 en 2023, lo que les dio el ascenso a la Serie A, y en 2025-26 fueron el mejor equipo de la Conferencia Catalana de la LNFA 2 con un balance de 7-0. [[src:fefa-palmares]] [[src:fefa-team-pagesos]] En flag football son campeones de la Spanish Flag Bowl Open de 2018 y 2025. [[src:fefa-palmares-flag]]",
        en: "They won LNFA 2 in 2023, earning promotion to Serie A, and in 2025-26 topped the Catalan Conference of LNFA 2 with a 7-0 record. [[src:fefa-palmares]] [[src:fefa-team-pagesos]] In flag football they are Spanish Flag Bowl Open champions of 2018 and 2025. [[src:fefa-palmares-flag]]",
      },
    ],
    honours: [
      { title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year: 2023, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
      { title: { es: "Campeón Spanish Flag Bowl Open", en: "Spanish Flag Bowl Open champion" }, competitionId: "spanish-flag-bowl", year: 2018, sourceIds: ["fefa-palmares-flag"], verificationStatus: "verified" },
      { title: { es: "Campeón Spanish Flag Bowl Open", en: "Spanish Flag Bowl Open champion" }, competitionId: "spanish-flag-bowl", year: 2025, sourceIds: ["fefa-palmares-flag"], verificationStatus: "verified" },
      { title: { es: "Campeón LNFA Cadete (como Bocs/Pagesos)", en: "LNFA Cadete champion (as Bocs/Pagesos)" }, year: 2025, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-lnfa2-page-2026-27", "fefa-team-pagesos", "pagesos-web", "spanishbowl-pagesos-2025", "fcfa-pagesos", "fefa-palmares", "fefa-palmares-flag", "fefa-lnfa2-2025-26"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: {
      es: "La fecha de fundación (23 de enero de 2014) procede de fuentes secundarias; falta confirmación del club.",
      en: "The founding date (23 January 2014) comes from secondary sources; club confirmation pending.",
    },
  },
  {
    id: "terrassa-reds",
    slug: "terrassa-reds",
    name: "Terrassa Reds",
    shortName: "Reds",
    city: "Terrassa",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 1993,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Este", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
    ],
    venue: {
      name: { es: "Camp de Futbol Municipal de Can Boada", en: "Camp de Futbol Municipal de Can Boada" },
      coordinates: { latitude: 41.5696, longitude: 1.9938, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/terrassa-reds.png",
      alt: { es: "Logo de Terrassa Reds", en: "Terrassa Reds logo" },
    },
    socialLinks: { instagram: "https://www.instagram.com/terrassareds/", twitter: "https://x.com/terrassareds" },
    summary: {
      es: "Club de Terrassa con raíces en la sección del Club Deportiu de 1989 e independiente desde 1993. Tres veces finalista de la LNFA 2 antes de ganarla en 2024, ascenso que le dio su debut en la máxima categoría; segundo de la Conferencia Este de la Serie A en 2025-26. Juega en Can Boada desde 2016.",
      en: "Terrassa club with roots in the 1989 Club Deportiu section and independent since 1993. A three-time LNFA 2 finalist before winning it in 2024, a promotion that brought its top-flight debut; runner-up in the Serie A East Conference in 2025-26. It has played at Can Boada since 2016.",
    },
    seoDescription: {
      es: "Club de fútbol americano de Terrassa desde 1993. Campeón de la LNFA 2 en 2024 y segundo de la Conferencia Este de la Serie A en 2025-26.",
      en: "Terrassa American football club, independent since 1993. LNFA 2 champion in 2024 and Serie A East Conference runner-up in 2025-26.",
    },
    history: [
      {
        es: "El origen de los Reds está en la sección de fútbol americano del Club Deportiu Terrassa, que existía desde 1989; el club se constituyó de forma independiente en 1993 como escisión de aquella sección. [[src:diari-terrassa-reds-2024]] [[src:wiki-terrassa-reds-ca]] Las dos fechas que circulan no se contradicen: 1989 es la sección y 1993 el club.",
        en: "The Reds trace their origin to the American football section of Club Deportiu Terrassa, which existed from 1989; the club was constituted independently in 1993 as a split from that section. [[src:diari-terrassa-reds-2024]] [[src:wiki-terrassa-reds-ca]] The two dates in circulation do not contradict each other: 1989 is the section, 1993 the club.",
      },
      {
        es: "Ha cambiado de nombre varias veces por patrocinio —Vallès Reds en sus primeros años, JGE Egara Reds en 2005 y Puntxarxa Reds en la 2012-13— y ha ido rodando de campo en campo: las Pedritxes de Matadepera con el Club Deportiu, después el campo de hockey junto al Club Natació Terrassa y la zona esportiva de Can Jofresa, en Can Palet. Juega en el camp municipal de Can Boada desde 2016. [[src:wiki-terrassa-reds-ca]]",
        en: "It has changed name several times for sponsorship — Vallès Reds in its early years, JGE Egara Reds in 2005 and Puntxarxa Reds in 2012-13 — and has moved from ground to ground: Les Pedritxes in Matadepera with Club Deportiu, then the hockey field next to Club Natació Terrassa and the Can Jofresa sports area in Can Palet. It has played at the Can Boada municipal ground since 2016. [[src:wiki-terrassa-reds-ca]]",
      },
      {
        es: "En la LNFA 2 fue finalista en 2006 ante Las Rozas Black Demons y en 2023 ante Barcelona Pagesos, antes de ganar el título en 2024 a Valencia Giants. [[src:fefa-palmares]] Ese ascenso le dio su debut en la máxima categoría, donde en 2025-26 acabó segundo de la Conferencia Este de la Serie A, [[src:fefa-palmares]] y donde sigue en la 2026-27. [[src:fefa-calendario-2026-27]]",
        en: "In LNFA 2 it was runner-up in 2006 to Las Rozas Black Demons and in 2023 to Barcelona Pagesos, before winning the title in 2024 against Valencia Giants. [[src:fefa-palmares]] That promotion brought its debut in the top flight, where in 2025-26 it finished second in the East Conference of Serie A, [[src:fefa-palmares]] and where it remains in 2026-27. [[src:fefa-calendario-2026-27]]",
      },
      {
        es: "También ha tenido equipo femenino: fue finalista de la LNFA femenina en 2017 ante Barberà Rookies. [[src:fefa-palmares]] La Viquipèdia le atribuye además tres ligas catalanas masculinas (1996, 2016 y 2018) y una femenina (2009), que el palmarés de la FEFA no recoge. [[src:wiki-terrassa-reds-ca]]",
        en: "It has also fielded a women's team: it was runner-up in the women's LNFA in 2017 to Barberà Rookies. [[src:fefa-palmares]] The Catalan Wikipedia also credits it with three men's Catalan leagues (1996, 2016 and 2018) and one women's (2009), which the FEFA honours list does not carry. [[src:wiki-terrassa-reds-ca]]",
      },
      {
        es: "En 2025 la prensa local informó del proyecto de un campo propio de fútbol americano en Terrassa, aún por confirmar como ejecutado. [[src:monterrassa-reds-2025]]",
        en: "In 2025 local press reported plans for a dedicated American football field in Terrassa, not yet confirmed as built. [[src:monterrassa-reds-2025]]",
      },
    ],
    honours: [
      { title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year: 2024, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
      { title: { es: "Campeón LNFA Cadete", en: "LNFA Cadete champion" }, year: 2015, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-team-reds", "fcfa-reds", "wiki-terrassa-reds-ca", "diari-terrassa-reds-2024", "monterrassa-reds-2025", "fefa-palmares", "fefa-team-firebats", "fefa-calendario-2026-27"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: {
      es: "Resuelta la discrepancia de fundación: 1989 es la sección de fútbol americano del Club Deportiu Terrassa y 1993 la constitución del club independiente, según coinciden el Diari de Terrassa y la Viquipèdia. La web del club sigue sin estar operativa. Las tres ligas catalanas masculinas y la femenina solo constan en la Viquipèdia, así que quedan en la historia y no en el palmarés de la ficha.",
      en: "Founding discrepancy resolved: 1989 is the American football section of Club Deportiu Terrassa and 1993 the constitution of the independent club, as the Diari de Terrassa and the Catalan Wikipedia agree. The club website is still not operational. The three men's Catalan leagues and the women's one appear only in the Catalan Wikipedia, so they stay in the history rather than in this entry's honours.",
    },
  },
  {
    id: "barcelona-bufals",
    slug: "barcelona-bufals",
    name: "Barcelona Búfals",
    shortName: "Búfals",
    city: "Barcelona",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 1987,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa-2", season: "2026-27", tier: "Grupo Cataluña", verificationStatus: "verified", sourceIds: ["fefa-lnfa2-page-2026-27"] },
      { competitionId: "lnfa-femenina", season: "2025-26", verificationStatus: "verified", sourceIds: ["fefa-femenina-2025-26"] },
    ],
    venue: {
      name: { es: "Campo pendiente de confirmar (FEFA: Camp Barceloneta; FCFA: Camp del Agapito, Poblenou)", en: "Home field to be confirmed (FEFA: Camp Barceloneta; FCFA: Camp del Agapito, Poblenou)" },
      coordinates: { latitude: 41.4013, longitude: 2.2135, precision: "city" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/barcelona-bufals.png",
      alt: { es: "Logo de Barcelona Búfals", en: "Barcelona Búfals logo" },
    },
    website: "https://www.bufals.com/",
    socialLinks: { instagram: "https://www.instagram.com/barcelona_bufals/", twitter: "https://x.com/bufals" },
    summary: {
      es: "Fundados en 1987 como Búfals del Poblenou, uno de los cuatro clubes pioneros del football en España y subcampeones de la primera Lliga Catalana.",
      en: "Founded in 1987 as Búfals del Poblenou, one of the four pioneer clubs of football in Spain and runners-up of the first Lliga Catalana.",
    },
    history: [
      {
        es: "Los Búfals nacieron en 1987 en el barrio del Poblenou, fundados por Jaume Tamareu, Antoni López, Pere Calvo y Ramón Calvo, y perdieron en noviembre de 1988 la final de la primera competición oficial de España ante Badalona Dracs. [[src:bufals-historia]] [[src:fcfa-historia]]. A finales de mayo de ese año habían jugado contra los Dracs el primer partido de la historia entre dos equipos españoles, según el propio club. [[src:bufals-historia]]",
        en: "The Búfals were born in 1987 in the Poblenou neighbourhood, founded by Jaume Tamareu, Antoni López, Pere Calvo and Ramón Calvo, and lost the November 1988 final of Spain's first official competition to Badalona Dracs. [[src:bufals-historia]] [[src:fcfa-historia]]",
      },
    ],
    honours: [
      { title: { es: "Campeón LNFA Cadete", en: "LNFA Cadete champion" }, year: 2016, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-lnfa2-page-2026-27", "bufals-historia", "fcfa-historia", "fefa-team-bufals", "fcfa-bufals", "fefa-palmares", "fefa-lnfa2-2025-26", "fefa-femenina-2025-26"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: {
      es: "FEFA y FCFA listan campos distintos; confirmar el campo actual con el club.",
      en: "FEFA and FCFA list different grounds; confirm the current field with the club.",
    },
  },
  {
    id: "barcelona-uroloki",
    slug: "barcelona-uroloki",
    name: "Barcelona Uroloki",
    shortName: "Uroloki",
    city: "Barcelona",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 1991,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa-2", season: "2026-27", tier: "Grupo Cataluña", verificationStatus: "verified", sourceIds: ["fefa-lnfa2-page-2026-27"] },
    ],
    venue: {
      name: { es: "CEM Bon Pastor (según FEFA)", en: "CEM Bon Pastor (per FEFA)" },
      coordinates: { latitude: 41.4378, longitude: 2.2008, precision: "venue" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/barcelona-uroloki.png",
      alt: { es: "Logo de Barcelona Uroloki", en: "Barcelona Uroloki logo" },
    },
    website: "https://uroloki.es/",
    socialLinks: { instagram: "https://www.instagram.com/urolokifootball/", twitter: "https://x.com/Uroloki" },
    summary: {
      es: "Club barcelonés fundado en 1991 a partir de escuelas juveniles de Nou Barris. Campeón de la LNFA 2 en 2004 y 2005.",
      en: "Barcelona club founded in 1991 out of youth schools in Nou Barris. LNFA 2 champion in 2004 and 2005.",
    },
    history: [
      {
        es: "Según la web del club, los Uroloki se fundaron en 1991 por Toni Ceballos y Marcos Guirles, tras la fusión en 1990 de las escuelas AE Nou Barris y Llops del Parc, que habían jugado como Taurons en la primera liga junior catalana. [[src:uroloki-web]]",
        en: "According to the club's website, the Uroloki were founded in 1991 by Toni Ceballos and Marcos Guirles, after the 1990 merger of the AE Nou Barris and Llops del Parc youth schools, which had played as Taurons in the first Catalan junior league. [[src:uroloki-web]]",
      },
    ],
    honours: [
      { title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year: 2004, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
      { title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year: 2005, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-lnfa2-page-2026-27", "uroloki-web", "fefa-team-uroloki", "fcfa-uroloki", "fefa-palmares", "fefa-lnfa2-2025-26"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "Campo: FEFA indica Bon Pastor y FCFA el Camp Municipal Menorca. Título de 2003 por confirmar.", en: "Ground: FEFA lists Bon Pastor, FCFA lists Camp Municipal Menorca. 2003 title to confirm." },
  },
  {
    id: "barbera-rookies",
    slug: "barbera-rookies",
    name: "Barberà Rookies",
    shortName: "Rookies",
    city: "Barberà del Vallès",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 2002,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa-femenina", season: "2025-26", verificationStatus: "verified", sourceIds: ["fefa-femenina-final-2026"] },
      { competitionId: "lnfa-2", season: "2026-27", tier: "Grupo Cataluña (Ducs/Rookies)", verificationStatus: "verified", sourceIds: ["fefa-lnfa2-page-2026-27", "fcfa-ducs-rookies-2026"] },
    ],
    venue: {
      name: { es: "Complex Poliesportiu Can Llobet", en: "Complex Poliesportiu Can Llobet" },
      coordinates: { latitude: 41.5198, longitude: 2.1234, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/barbera-rookies.png",
      alt: { es: "Logo de Barberà Rookies", en: "Barberà Rookies logo" },
    },
    socialLinks: { instagram: "https://www.instagram.com/barbera_rookies/", twitter: "https://x.com/barberarookies", facebook: "https://www.facebook.com/barberarookiescfa" },
    summary: {
      es: "El club de referencia del football femenino en España: once títulos de LNFA Femenina, el último en 2026 tras una final con prórroga ante Valencia Firebats.",
      en: "Spain's reference club in women's football: eleven LNFA Femenina titles, the latest in 2026 after an overtime final against Valencia Firebats.",
    },
    history: [
      {
        es: "Los Rookies surgieron en la temporada 2001-02 de un grupo de estudiantes y se fundaron formalmente en 2002 en Barberà del Vallès. [[src:enciclopedia-rookies]]",
        en: "The Rookies emerged in the 2001-02 season from a group of students and were formally founded in 2002 in Barberà del Vallès. [[src:enciclopedia-rookies]]",
      },
      {
        es: "Su equipo femenino ha ganado la LNFA Femenina en once ocasiones según la FEFA, la última el 3 de mayo de 2026 al vencer 25-19 en la prórroga a Valencia Firebats en Picanya. [[src:fefa-palmares]] [[src:fefa-femenina-final-2026]]",
        en: "Its women's team has won the LNFA Femenina eleven times according to FEFA, most recently on 3 May 2026 with a 25-19 overtime win over Valencia Firebats in Picanya. [[src:fefa-palmares]] [[src:fefa-femenina-final-2026]]",
      },
      {
        es: "En la LNFA 2 de 2026-27 su nombre aparece junto al de Castell-Platja d'Aro Ducs: el equipo figura como Ducs/Rookies en el grupo catalán, tanto en la federación española como en la catalana. Todo apunta a un equipo conjunto, aunque ninguna de las dos lo explica en esas páginas. [[src:fefa-lnfa2-page-2026-27]] [[src:fcfa-ducs-rookies-2026]]",
        en: "In the 2026-27 LNFA 2 its name appears alongside that of Castell-Platja d'Aro Ducs: the team is listed as Ducs/Rookies in the Catalan group by both the Spanish and the Catalan federations. Everything points to a joint team, although neither explains it on those pages. [[src:fefa-lnfa2-page-2026-27]] [[src:fcfa-ducs-rookies-2026]]",
      },
    ],
    honours: [
      ...[2011, 2012, 2013, 2014, 2016, 2017, 2018, 2020, 2021, 2022, 2026].map((year) => ({
        title: { es: "Campeón LNFA Femenina", en: "LNFA Femenina champion" },
        competitionId: "lnfa-femenina",
        year,
        sourceIds: ["fefa-palmares"],
        verificationStatus: "verified" as const,
      })),
      { title: { es: "Campeón LNFA Junior", en: "LNFA Junior champion" }, year: 2006, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["fcfa-ducs-rookies-2026", "fefa-lnfa2-page-2026-27", "enciclopedia-rookies", "fefa-team-rookies", "fcfa-rookies", "fefa-palmares", "fefa-femenina-final-2026", "fefa-lnfa2-2025-26"],
    verificationStatus: "verified",
    lastVerifiedAt: "2026-12-29",
  },
  {
    id: "argentona-bocs",
    slug: "argentona-bocs",
    name: "Argentona Bocs",
    shortName: "Bocs",
    city: "Argentona",
    province: "Barcelona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 1992,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa-2", season: "2026-27", tier: "Grupo Cataluña", verificationStatus: "verified", sourceIds: ["fefa-lnfa2-page-2026-27"] },
    ],
    venue: {
      name: { es: "Camp Municipal d'Esports d'Argentona", en: "Camp Municipal d'Esports d'Argentona" },
      coordinates: { latitude: 41.5504, longitude: 2.4045, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/argentona-bocs.png",
      alt: { es: "Logo de Argentona Bocs", en: "Argentona Bocs logo" },
    },
    website: "https://argentonabocs.cat/",
    socialLinks: { instagram: "https://www.instagram.com/argentonabocs/", twitter: "https://x.com/ArgentonaBocs" },
    summary: {
      es: "Club del Maresme nacido como equipo escolar en 1990 y club senior desde 1992. Su campo acogió la Spanish Bowl en 2010 y 2012.",
      en: "Maresme club born as a school team in 1990 and a senior club since 1992. Its field hosted the Spanish Bowl in 2010 and 2012.",
    },
    history: [
      {
        es: "Los Bocs tienen su origen en un equipo juvenil formado por el profesor de educación física Raül Paloma hacia 1990; el club senior se constituyó en 1992. [[src:esportiu-maresme-bocs-2021]] [[src:enciclopedia-bocs]]",
        en: "The Bocs originate in a youth team formed by PE teacher Raül Paloma around 1990; the senior club was constituted in 1992. [[src:esportiu-maresme-bocs-2021]] [[src:enciclopedia-bocs]]",
      },
    ],
    honours: [
      { title: { es: "Campeón LNFA Junior", en: "LNFA Junior champion" }, year: 2010, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
      { title: { es: "Campeón LNFA Cadete (como Bocs/Pagesos)", en: "LNFA Cadete champion (as Bocs/Pagesos)" }, year: 2025, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-lnfa2-page-2026-27", "esportiu-maresme-bocs-2021", "enciclopedia-bocs", "fefa-team-bocs", "fcfa-bocs", "fefa-palmares", "fefa-lnfa2-2025-26"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "Año de fundación: 1990 (enciclopedia.cat) frente a 1992 (prensa local y FEFA).", en: "Founding year: 1990 (enciclopedia.cat) vs 1992 (local press and FEFA)." },
  },
  {
    id: "reus-imperials",
    slug: "reus-imperials",
    name: "Reus Imperials",
    shortName: "Imperials",
    city: "Reus",
    province: "Tarragona",
    autonomousCommunity: "Cataluña",
    country: "ES",
    foundedYear: 1989,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men"],
    currentCompetitions: [
      { competitionId: "lnfa-2", season: "2026-27", tier: "Grupo Cataluña", verificationStatus: "verified", sourceIds: ["fefa-lnfa2-page-2026-27"] },
    ],
    venue: {
      name: { es: "Camp de Futbol Municipal Reddis", en: "Camp de Futbol Municipal Reddis" },
      address: "Camí del Mas de la Sena 4, Reus",
      coordinates: { latitude: 41.1556, longitude: 1.1076, precision: "city" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/reus-imperials.png",
      alt: { es: "Logo de Reus Imperials", en: "Reus Imperials logo" },
    },
    socialLinks: { instagram: "https://www.instagram.com/imperialsreus/", twitter: "https://x.com/ReusImperials" },
    summary: {
      es: "Fundados en 1989 como Tarraco Imperials en Tarragona, trasladados a Reus en 1993-94. Cinco veces campeones de la LNFA 2 y finalistas de la Spanish Bowl 2017.",
      en: "Founded in 1989 as Tarraco Imperials in Tarragona, relocated to Reus in 1993-94. Five-time LNFA 2 champions and Spanish Bowl 2017 finalists.",
    },
    history: [
      {
        es: "El club se fundó a finales de 1989 en Tarragona como Tarraco Imperials, impulsado por Josep Lluís Castán i Solanellas, que venía de jugar en los Barcelona Howlers y los Barcelona Broncos. [[src:enciclopedia-imperials]] [[src:wiki-reus-imperials-en]] En la temporada 1992-93 un patrocinador le hizo cambiar los colores: del rojo, amarillo y blanco al verde, amarillo y blanco que sigue vistiendo. [[src:wiki-reus-imperials-en]]",
        en: "The club was founded in late 1989 in Tarragona as Tarraco Imperials, driven by Josep Lluís Castán i Solanellas, who had played for the Barcelona Howlers and the Barcelona Broncos. [[src:enciclopedia-imperials]] [[src:wiki-reus-imperials-en]] In the 1992-93 season a sponsor made it change colours: from red, yellow and white to the green, yellow and white it still wears. [[src:wiki-reus-imperials-en]]",
      },
      {
        es: "Se trasladó a Reus con su denominación actual en la temporada 1993-94, [[src:enciclopedia-imperials]] y la 1994-95 fue la primera que disputó entera con sede en la ciudad, con el apoyo de su instituto municipal de deportes. [[src:wiki-reus-imperials-en]]",
        en: "It moved to Reus under its current name in the 1993-94 season, [[src:enciclopedia-imperials]] and 1994-95 was the first it played in full based in the city, backed by its municipal sports institute. [[src:wiki-reus-imperials-en]]",
      },
      {
        es: "Su dominio de la segunda categoría llegó a finales de los dos mil: ganó la LNFA 2 en 2007 ante Argentona Bocs y encadenó 2008, 2009 y 2010 derrotando las tres veces a Valencia Giants. Perdió la final de 2014 ante Mallorca Voltors y recuperó el título en 2015 contra Barberà Rookies. [[src:fefa-palmares]]",
        en: "Its grip on the second tier came in the late 2000s: it won LNFA 2 in 2007 against Argentona Bocs and ran off 2008, 2009 and 2010, beating Valencia Giants all three times. It lost the 2014 final to Mallorca Voltors and took the title back in 2015 against Barberà Rookies. [[src:fefa-palmares]]",
      },
      {
        es: "En 2017 llegó a la final de la LNFA, la primera nacional de su historia, en su segundo año en la máxima categoría. [[src:diaritarragona-imperials-final-2017]] Se jugó en su propio campo, el Camp Municipal Reddis, y la perdió 56-14 ante Badalona Dracs. [[src:fefa-palmares]] Era la edición 23 de la competición. [[src:fefa-palmares]]",
        en: "In 2017 it reached the LNFA final, the first national final in its history, in its second year in the top flight. [[src:diaritarragona-imperials-final-2017]] It was played on its own ground, the Camp Municipal Reddis, and lost 56-14 to Badalona Dracs. [[src:fefa-palmares]] It was the competition's 23rd edition. [[src:fefa-palmares]]",
      },
      {
        es: "Wikipedia le atribuye además ocho ligas catalanas (1998, 1999, 2006, 2008, 2009, 2011, 2012 y 2013) y dos copas catalanas (1998 y 1999), que el palmarés de la FEFA no recoge. [[src:wiki-reus-imperials-en]]",
        en: "Wikipedia also credits it with eight Catalan leagues (1998, 1999, 2006, 2008, 2009, 2011, 2012 and 2013) and two Catalan cups (1998 and 1999), which the FEFA honours list does not carry. [[src:wiki-reus-imperials-en]]",
      },
    ],
    honours: [
      ...[2007, 2008, 2009, 2010, 2015].map((year) => ({
        title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" },
        competitionId: "lnfa-2",
        year,
        sourceIds: ["fefa-palmares"],
        verificationStatus: "verified" as const,
      })),
      { title: { es: "Subcampeón LNFA (Spanish Bowl)", en: "LNFA runner-up (Spanish Bowl)" }, competitionId: "lnfa", year: 2017, sourceIds: ["fefa-palmares"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-lnfa2-page-2026-27", "enciclopedia-imperials", "wiki-reus-imperials-en", "diaritarragona-imperials-final-2017", "fefa-team-imperials", "fcfa-imperials", "reus-esport-reddis", "fefa-palmares", "fefa-lnfa2-2025-26"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "Coordenadas del campo Reddis pendientes; categorías inferiores y flag por confirmar. Las ocho ligas y dos copas catalanas solo constan en Wikipedia: no están en el palmarés de la FEFA y por eso quedan en la historia y no en el palmarés de la ficha. Wikipedia tampoco recoge el título de LNFA 2 de 2007 que sí da la FEFA.", en: "Reddis field coordinates pending; youth and flag sections to confirm. The eight Catalan leagues and two cups appear only in Wikipedia: they are absent from the FEFA honours list, so they stay in the history rather than in this entry's honours. Wikipedia also omits the 2007 LNFA 2 title that FEFA does record." },
  },
];
