import type { Team } from "@/types";

const V = "2026-09-12";

/** Madrid clubs. Facts verified against FEFA and club sites on 2026-09-12. */
export const madridTeams: Team[] = [
  {
    id: "las-rozas-black-demons",
    slug: "las-rozas-black-demons",
    name: "Las Rozas Black Demons",
    shortName: "Black Demons",
    city: "Las Rozas de Madrid",
    province: "Madrid",
    autonomousCommunity: "Madrid",
    country: "ES",
    foundedYear: 2000,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Oeste", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
    ],
    venue: {
      name: { es: "Campo de Rugby El Cantizal", en: "Campo de Rugby El Cantizal" },
      coordinates: { latitude: 40.53067, longitude: -3.92418, precision: "city" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/las-rozas-black-demons.png",
      alt: { es: "Logo de Las Rozas Black Demons", en: "Las Rozas Black Demons logo" },
    },
    website: "https://blackdemons.com/",
    socialLinks: { instagram: "https://www.instagram.com/blackdemons.fa/", twitter: "https://x.com/BlackDemonsFA" },
    summary: {
      es: "El equipo dominante de la LNFA actual: cuatro Spanish Bowl consecutivas (2023-2026), tres Copas de España y cuatro títulos de LNFA Femenina.",
      en: "The dominant team of today's LNFA: four straight Spanish Bowls (2023-2026), three Copas de España and four LNFA Femenina titles.",
    },
    history: [
      {
        es: "Según la historia publicada por el propio club, los Black Demons empezaron a entrenar en abril de 2000; la FEFA registra 2004 como año de fundación. [[src:black-demons-historia]] [[src:fefa-team-black-demons]]",
        en: "According to the club's own published history, the Black Demons started training in April 2000; FEFA lists 2004 as the founding year. [[src:black-demons-historia]] [[src:fefa-team-black-demons]]",
      },
      {
        es: "Tras ganar la LNFA 2 en 2006, 2012 y 2017, el club ha dominado la máxima categoría desde 2023: cuatro Spanish Bowl seguidas, la última el 2 de mayo de 2026 ante Badalona Dracs (27-13), además de las Copas de España de 2022, 2023 y 2024. [[src:fefa-palmares]] [[src:fefa-spanish-bowl-2026]]",
        en: "After winning LNFA 2 in 2006, 2012 and 2017, the club has dominated the top tier since 2023: four straight Spanish Bowls, the latest on 2 May 2026 against Badalona Dracs (27-13), plus the 2022, 2023 and 2024 Copas de España. [[src:fefa-palmares]] [[src:fefa-spanish-bowl-2026]]",
      },
    ],
    honours: [
      ...[2023, 2024, 2025, 2026].map((year) => ({ title: { es: "Campeón LNFA (Spanish Bowl)", en: "LNFA champion (Spanish Bowl)" }, competitionId: "lnfa", year, sourceIds: ["fefa-palmares"], verificationStatus: "verified" as const })),
      ...[2022, 2023, 2024].map((year) => ({ title: { es: "Campeón Copa de España", en: "Copa de España champion" }, competitionId: "copa-espana", year, sourceIds: ["fefa-palmares"], verificationStatus: "verified" as const })),
      ...[2015, 2023, 2024, 2025].map((year) => ({ title: { es: "Campeón LNFA Femenina", en: "LNFA Femenina champion" }, competitionId: "lnfa-femenina", year, sourceIds: ["fefa-palmares"], verificationStatus: "verified" as const })),
      ...[2006, 2012, 2017].map((year) => ({ title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year, sourceIds: ["fefa-palmares"], verificationStatus: "verified" as const })),
      { title: { es: "Campeón Spanish Flag Bowl Open", en: "Spanish Flag Bowl Open champion" }, competitionId: "spanish-flag-bowl", year: 2023, sourceIds: ["fefa-palmares-flag"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-team-black-demons", "black-demons-historia", "fefa-palmares", "fefa-palmares-flag", "fefa-spanish-bowl-2026", "fefa-lnfa-semis-2026", "fefa-calendario-2026-27"],
    verificationStatus: "verified",
    lastVerifiedAt: V,
    researchNotes: { es: "Año de fundación: 2000 (club) frente a 2004 (FEFA). Coordenadas del campo El Cantizal aproximadas.", en: "Founding year: 2000 (club) vs 2004 (FEFA). El Cantizal coordinates are approximate." },
  },
  {
    id: "osos-rivas",
    slug: "osos-rivas",
    name: "Osos Rivas",
    shortName: "Osos",
    city: "Rivas-Vaciamadrid",
    province: "Madrid",
    autonomousCommunity: "Madrid",
    country: "ES",
    foundedYear: 1989,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Oeste", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
      { competitionId: "lnfa-femenina", season: "2025-26", verificationStatus: "verified", sourceIds: ["fefa-femenina-2025-26"] },
    ],
    venue: {
      name: { es: "Polideportivo Municipal Cerro del Telégrafo", en: "Camioneros de Coslada dates the founding of Madrid Bears to 8 March 1988, a year earlier than the club itself says; unresolved. Polideportivo Municipal Cerro del Telégrafo" },
      coordinates: { latitude: 40.35806, longitude: -3.54389, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/osos-rivas.png",
      alt: { es: "Logo de Osos Rivas", en: "Osos Rivas logo" },
    },
    website: "https://ososrivas.com/",
    socialLinks: { instagram: "https://www.instagram.com/ososrivas/", twitter: "https://x.com/ososrivas" },
    summary: {
      es: "Herederos de los Osos de Madrid (fundados como Madrid Bears en 1989). Campeones de la LNFA en 2001 y 2022 y seis veces de la Copa de España.",
      en: "Heirs of the Osos de Madrid (founded as Madrid Bears in 1989). LNFA champions in 2001 and 2022 and six-time Copa de España winners.",
    },
    history: [
      {
        es: "El club confirma que se fundó como Madrid Bears en la primavera de 1989 y que cambió a Osos de Madrid al inscribirse en su primera competición oficial, la II Liga Catalana, también llamada I Supercopa de España. Surgió de atletas del equipo Larios y de deportistas que habían estudiado y vivido en Estados Unidos, con ayuda de militares de la base aérea de Torrejón de Ardoz. [[src:osos-historia]] Se instaló en Rivas-Vaciamadrid en 2000. [[src:wiki-osos-madrid]]",
        en: "The club confirms it was founded as Madrid Bears in spring 1989 and became Osos de Madrid on entering its first official competition, the II Liga Catalana, also called the I Supercopa de España. It grew out of athletes from the Larios team and sportspeople who had studied and lived in the United States, helped by military personnel from the Torrejón de Ardoz air base. [[src:osos-historia]] It moved to Rivas-Vaciamadrid in 2000. [[src:wiki-osos-madrid]]",
      },
      {
        es: "La FEFA les reconoce dos títulos de LNFA (2001 ante Zaragoza Lions y 2022 ante Black Demons, este último con temporada invicta) y seis Copas de España. En 2025-26 fueron el único equipo que derrotó a los Black Demons y cayeron en semifinales ante Badalona Dracs. [[src:fefa-palmares]] [[src:fefa-osos-campeones-2022]] [[src:fefa-lnfa-semis-2026]]",
        en: "FEFA credits them with two LNFA titles (2001 over Zaragoza Lions and 2022 over Black Demons, the latter an undefeated season) and six Copas de España. In 2025-26 they were the only team to beat the Black Demons and lost the semifinal to Badalona Dracs. [[src:fefa-palmares]] [[src:fefa-osos-campeones-2022]] [[src:fefa-lnfa-semis-2026]]",
      },
    ],
    honours: [
      ...[2001, 2022].map((year) => ({ title: { es: "Campeón LNFA (Spanish Bowl)", en: "LNFA champion (Spanish Bowl)" }, competitionId: "lnfa", year, sourceIds: ["fefa-palmares"], verificationStatus: "verified" as const })),
      ...[2000, 2001, 2002, 2006, 2008, 2021].map((year) => ({ title: { es: "Campeón Copa de España", en: "Copa de España champion" }, competitionId: "copa-espana", year, sourceIds: ["fefa-palmares"], verificationStatus: "verified" as const })),
      { title: { es: "Campeón Spanish Flag Bowl Open", en: "Spanish Flag Bowl Open champion" }, competitionId: "spanish-flag-bowl", year: 2001, sourceIds: ["fefa-palmares-flag"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-team-osos", "wiki-osos-madrid", "fefa-palmares", "fefa-palmares-flag", "fefa-osos-campeones-2022", "fefa-lnfa-semis-2026", "fefa-calendario-2026-27", "fefa-femenina-2025-26", "osos-historia"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "Camioneros de Coslada fecha la fundación de los Madrid Bears el 8 de marzo de 1988, un año antes de lo que dice el propio club; sin resolver. Fundación (1989) y traslado a Rivas (2000) solo en Wikipedia; la web del club no muestra texto legible.", en: "Founding (1989) and move to Rivas (2000) only in Wikipedia; the club site renders no readable text." },
  },
  {
    id: "camioneros-coslada",
    slug: "camioneros-de-coslada",
    name: "Camioneros de Coslada",
    shortName: "Camioneros",
    city: "Coslada",
    province: "Madrid",
    autonomousCommunity: "Madrid",
    country: "ES",
    foundedYear: 1989,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Oeste", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27"] },
    ],
    venue: {
      name: { es: "Polideportivo Valleaguado", en: "Polideportivo Valleaguado" },
      coordinates: { latitude: 40.43005, longitude: -3.54356, precision: "venue" },
      verificationStatus: "verified",
    },
    logo: {
      url: "/images/teams/logos/camioneros-de-coslada.png",
      alt: { es: "Logo de Camioneros de Coslada", en: "Camioneros de Coslada logo" },
    },
    website: "https://camionerosdecoslada.com/",
    socialLinks: { instagram: "https://www.instagram.com/camionerosdecoslada/", twitter: "https://x.com/camioneroscosla" },
    summary: {
      es: "Club madrileño con más de tres décadas de historia, habitual de la LNFA Serie A y dos veces campeón de la Spanish Flag Bowl Open.",
      en: "Madrid-area club with more than three decades of history, a regular in LNFA Serie A and two-time Spanish Flag Bowl Open champion.",
    },
    history: [
      {
        es: "El club nació en 1989 como Madrid Dolphins, fundado por Óscar Pérez Navarro, que junto a su hermano Christian había puesto en marcha poco antes los Madrid Bears —hoy Osos— y que dejó aquel equipo por discrepancias internas. El nombre venía de un proyecto de hermanamiento con los Miami Dolphins gestionado por el padre de ambos, el comandante de aviación Óscar Pérez Couce, de origen cubano; el hermanamiento no cuajó, pero dejó el azul que el club todavía llama Blue Pride. [[src:camioneros-historia-club]]",
        en: "The club was born in 1989 as Madrid Dolphins, founded by Óscar Pérez Navarro, who with his brother Christian had shortly before started Madrid Bears — today Osos — and who left that team after internal disagreements. The name came from a twinning project with the Miami Dolphins arranged by their father, air force commander Óscar Pérez Couce, of Cuban origin; the twinning never happened, but it left the blue the club still calls Blue Pride. [[src:camioneros-historia-club]]",
      },
      {
        es: "Debutó en competición en septiembre de 1990, en el Trofeo Palos, donde cayó ante Osos y Panteras y ganó su primer partido a Toros por 52-0. Al año siguiente el Ayuntamiento de Coslada le cedió el antiguo velódromo, y en la temporada 1991-92 pasó a llamarse Coslada Dolphins en reconocimiento a su nueva sede. [[src:camioneros-historia-club]]",
        en: "It debuted in September 1990 at the Trofeo Palos, losing to Osos and Panteras and winning its first game 52-0 against Toros. The following year Coslada town hall granted it the old velodrome, and in 1991-92 it became Coslada Dolphins in recognition of its new home. [[src:camioneros-historia-club]]",
      },
      {
        es: "En 1992 el fútbol americano español se escindió entre la SFL, organizada por Unipublic, y la Liga Nacional de la federación catalana. Panteras, Osos y Toros se fueron a la nueva competición y los Dolphins se quedaron en la Liga Nacional como único equipo no catalán, lo que les salió caro en desplazamientos: alcanzaron los playoffs y cayeron en semifinales ante Trons por 42-6. [[src:camioneros-historia-club]]",
        en: "In 1992 Spanish American football split between the SFL, run by Unipublic, and the Catalan federation's Liga Nacional. Panteras, Osos and Toros joined the new competition and the Dolphins stayed in the Liga Nacional as its only non-Catalan side, which cost them dearly in travel: they reached the playoffs and lost the semi-final 42-6 to Trons. [[src:camioneros-historia-club]]",
      },
      {
        es: "El nombre actual llegó en 1994. El presidente Luis Pliego pactó con Pablo Carabias, propietario de la tienda Quarterback Madrid, que se hiciera cargo del marketing a cambio de poder rebautizar al equipo con una denominación más ligada a la ciudad. Coslada era la ciudad del camión y del transporte, sede de la antigua Pegaso comprada por IVECO, y de ahí salió Camioneros. El patrocinio de IVECO se cerró durante un reportaje de la revista Transporte Mundial fotografiado en sus instalaciones. [[src:camioneros-historia-club]]",
        en: "The current name arrived in 1994. President Luis Pliego agreed with Pablo Carabias, owner of the Quarterback Madrid store, that he would take over marketing in exchange for renaming the team with something more tied to the town. Coslada was the city of trucks and haulage, home of the old Pegaso plant bought by IVECO, and Camioneros came from that. The IVECO sponsorship was sealed during a magazine feature shot at its facilities. [[src:camioneros-historia-club]]",
      },
      {
        es: "Los mejores años llegaron a mitad de los noventa. En 1994 terminó invicto su conferencia y perdió el partido por el título ante Barcelona Boxers. En 1996 fue sexto de la primera liga unificada, con Petar Yordanov y Javier Hernández «Camarón» en el equipo ideal, y con Ignacio Pliego consagrado como mejor quarterback nacional: al año siguiente debutó con España ante Gran Bretaña y firmó el primer pase de touchdown español en un partido internacional. En 1997, con sus primeros fichajes estadounidenses, llegó a semifinales nacionales. [[src:camioneros-historia-club]]",
        en: "Its best years came in the mid-nineties. In 1994 it went unbeaten in its conference and lost the title game to Barcelona Boxers. In 1996 it finished sixth in the first unified league, with Petar Yordanov and Javier Hernández \u201cCamarón\u201d in the all-star team, and with Ignacio Pliego established as the best national quarterback: the following year he debuted for Spain against Great Britain and threw Spain's first touchdown pass in an international. In 1997, with its first American signings, it reached the national semi-finals. [[src:camioneros-historia-club]]",
      },
      {
        es: "La crisis de 1998 estuvo a punto de acabar con el club. Beefeater retiró el patrocinio de la liga y con él las ayudas a los desplazamientos; el equipo se quedó sin efectivos suficientes. Llegó a plantearse una fusión con Osos de Rivas que no prosperó por el nombre, y Osos acabó fichando a bastantes jugadores camioneros. Camioneros estuvo tres años fuera de toda competición. [[src:camioneros-historia-club]]",
        en: "The 1998 crisis nearly ended the club. Beefeater withdrew its league sponsorship and with it the travel subsidies; the team was left without enough players. A merger with Osos de Rivas was discussed and failed over the name, and Osos ended up signing a good number of Camioneros players. Camioneros spent three years out of competition altogether. [[src:camioneros-historia-club]]",
      },
      {
        es: "Volvió en 2001, impulsado por Jesús Hernández, Jesús Martín Merino y Juan Carlos Mondéjar «Piquito», y ese mismo verano jugó el campeonato de España de flag en Santurtzi. El flag fue la vía de regreso: campeón de España en 2006 y 2008 y subcampeón en 2010. En 2005, junto a Coyotes de Santurtzi, Gijón Mariners y Las Rozas Black Demons, participó en la creación de la LNFA 2. [[src:camioneros-historia-club]]",
        en: "It returned in 2001, driven by Jesús Hernández, Jesús Martín Merino and Juan Carlos Mondéjar \u201cPiquito\u201d, and that same summer played the Spanish flag championship in Santurtzi. Flag was the way back: Spanish champion in 2006 and 2008 and runner-up in 2010. In 2005, alongside Coyotes de Santurtzi, Gijón Mariners and Las Rozas Black Demons, it took part in creating LNFA 2. [[src:camioneros-historia-club]]",
      },
    ],
    honours: [
      ...[2006, 2008].map((year) => ({ title: { es: "Campeón Spanish Flag Bowl Open", en: "Spanish Flag Bowl Open champion" }, competitionId: "spanish-flag-bowl", year, sourceIds: ["fefa-palmares-flag"], verificationStatus: "verified" as const })),
      { title: { es: "Campeón Spanish Flag Bowl Femenina", en: "Spanish Flag Bowl Women's champion" }, competitionId: "spanish-flag-bowl", year: 2012, sourceIds: ["fefa-palmares-flag"], verificationStatus: "verified" },
    ],
    sourceIds: ["camioneros-historia-club", "fefa-team-camioneros", "wiki-camioneros", "telemadrid-camioneros-2026", "fefa-palmares-flag", "fefa-calendario-2026-27"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "Fundación: la web del club sitúa el nacimiento como Madrid Dolphins en 1989 y el debut en competición en septiembre de 1990; Wikipedia da 1990. Nos quedamos con 1989 por ser el relato del propio club. Su historia también fecha la fundación de los Madrid Bears (hoy Osos) el 8 de marzo de 1988, mientras que Osos sitúa su propia fundación en la primavera de 1989: discrepancia sin resolver.", en: "Founding: the club's website dates its birth as Madrid Dolphins to 1989 and its competitive debut to September 1990; Wikipedia gives 1990. We keep 1989 as the club's own account. Its history also dates the founding of Madrid Bears (today Osos) to 8 March 1988, while Osos places its own founding in spring 1989: an unresolved discrepancy." },
  },
  {
    id: "madrid-capitals",
    slug: "madrid-capitals",
    name: "Madrid Capitals",
    shortName: "Capitals",
    city: "Madrid",
    province: "Madrid",
    autonomousCommunity: "Madrid",
    country: "ES",
    foundedYear: 2010,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "senior-women"],
    currentCompetitions: [
      { competitionId: "lnfa-2", season: "2026-27", tier: "Grupo Madrid", verificationStatus: "verified", sourceIds: ["fefa-lnfa2-page-2026-27"] },
    ],
    venue: {
      name: { es: "Campo de Rugby Los Arbolitos (Vallecas)", en: "Campo de Rugby Los Arbolitos (Vallecas)" },
      coordinates: { latitude: 40.41678, longitude: -3.70351, precision: "city" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/madrid-capitals.png",
      alt: { es: "Logo de Madrid Capitals", en: "Madrid Capitals logo" },
    },
    website: "https://www.madridcapitals.com/",
    socialLinks: { instagram: "https://www.instagram.com/madridcapitals/", twitter: "https://x.com/MadridCapitals", facebook: "https://www.facebook.com/madridcapitals" },
    summary: {
      es: "Club de Vallecas fundado en 2010, con equipo senior de tackle en LNFA 2, flag open y el primer equipo femenino de flag de Madrid. Campeonas de la Spanish Flag Bowl Femenina 2025.",
      en: "Vallecas club founded in 2010, with a senior tackle team in LNFA 2, open flag and Madrid's first women's flag team. Spanish Flag Bowl Women's champions 2025.",
    },
    seoDescription: {
      es: "Club de fútbol americano de Vallecas fundado en 2010: tackle senior en LNFA 2, flag open y flag femenino, campeonas de la Spanish Flag Bowl Femenina 2025.",
      en: "Vallecas American football club founded in 2010: senior tackle in LNFA 2, open flag and women's flag, Spanish Flag Bowl Women's champions 2025.",
    },
    history: [
      {
        es: "Según su web oficial, los Capitals se fundaron en 2010 y crearon en 2013 el primer equipo femenino de flag football de Madrid. [[src:capitals-web]]",
        en: "According to their official website, the Capitals were founded in 2010 and created Madrid's first women's flag football team in 2013. [[src:capitals-web]]",
      },
      {
        es: "El club se atribuye el campeonato de Madrid de flag en 2011-12 y la participación en la primera Spanish Flag Bowl, además de dos subcampeonatos de Madrid con el equipo sénior de tackle. Ninguno de los tres figura todavía en el palmarés de la FEFA que manejamos, así que los damos como dato del propio club. [[src:capitals-web]]",
        en: "The club claims the 2011-12 Madrid flag championship and a place at the first Spanish Flag Bowl, plus two Madrid runner-up finishes with its senior tackle side. None of the three appears yet in the FEFA honours list we hold, so we record them as the club's own claim. [[src:capitals-web]]",
      },
      {
        es: "Juega en el Campo de Rugby Los Arbolitos, en Vallecas. [[src:capitals-web]]",
        en: "It plays at Campo de Rugby Los Arbolitos, in Vallecas. [[src:capitals-web]]",
      },
      {
        es: "En la LNFA 2 2025-26 fue último de la Conferencia Madrileña sin ganar ninguno de sus cinco partidos: 3-28 ante Alcorcón Smilodons, 0-34 en Pinto, 6-14 ante Boadilla Vikings, 0-40 en Tres Cantos y 0-54 ante Alcobendas Cavaliers. Sumó nueve puntos en toda la liga y encajó 170; solo anotó en dos partidos. [[src:fefa-team-capitals]]",
        en: "In the 2025-26 LNFA 2 it finished bottom of the Madrid Conference without winning any of its five games: 3-28 to Alcorcón Smilodons, 0-34 at Pinto, 6-14 to Boadilla Vikings, 0-40 at Tres Cantos and 0-54 to Alcobendas Cavaliers. It scored nine points in the whole league and conceded 170; it got on the board in only two games. [[src:fefa-team-capitals]]",
      },
    ],
    honours: [
      { title: { es: "Campeón Spanish Flag Bowl Femenina", en: "Spanish Flag Bowl Women's champion" }, competitionId: "spanish-flag-bowl", year: 2025, sourceIds: ["fefa-palmares-flag"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-lnfa2-page-2026-27", "fefa-team-capitals", "capitals-web", "fefa-lnfa2-page-2025-26", "fefa-palmares-flag"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "La FEFA sí tiene ficha del club: a 21-10-2026 /equipos/madrid-capitals/ responde con calendario y clasificación, así que la nota anterior («no tiene ficha») queda corregida. Coordenadas del campo pendientes.", en: "FEFA does have a club page: as of 21 October 2026 /equipos/madrid-capitals/ returns a calendar and standings, so the earlier note (\"no page\") is corrected. Field coordinates pending." },
  },
  {
    id: "alcobendas-cavaliers",
    slug: "alcobendas-cavaliers",
    name: "Alcobendas Cavaliers",
    shortName: "Cavaliers",
    city: "Alcobendas",
    province: "Madrid",
    autonomousCommunity: "Madrid",
    country: "ES",
    foundedYear: 1972,
    status: "active",
    disciplines: ["tackle", "flag"],
    categories: ["senior-men", "junior", "youth"],
    currentCompetitions: [
      { competitionId: "lnfa", season: "2026-27", tier: "Serie A · Conferencia Oeste", verificationStatus: "verified", sourceIds: ["fefa-calendario-2026-27", "fefa-lnfa2-final-2026"] },
    ],
    venue: {
      name: { es: "Estadio José Caballero", en: "Estadio José Caballero" },
      coordinates: { latitude: 40.54001, longitude: -3.63585, precision: "city" },
      verificationStatus: "partial",
    },
    logo: {
      url: "/images/teams/logos/alcobendas-cavaliers.png",
      alt: { es: "Logo de Alcobendas Cavaliers", en: "Alcobendas Cavaliers logo" },
    },
    website: "https://royaloaksknights.com/",
    socialLinks: { instagram: "https://www.instagram.com/alcobendascavs/", twitter: "https://x.com/AlcobendasCavs" },
    summary: {
      es: "Equipo senior del club Royal Oaks Knights. Campeón de la LNFA 2 en 2022 y 2026, y ascendido a la Serie A para 2026-27.",
      en: "Senior team of the Royal Oaks Knights club. LNFA 2 champion in 2022 and 2026, promoted to Serie A for 2026-27.",
    },
    history: [
      {
        es: "Los Cavaliers ganaron la LNFA 2 el 13 de junio de 2026 al vencer 35-0 a Alcorcón Smilodons en Alcorcón, su segundo título tras el de 2022, y regresan a la máxima categoría en 2026-27. [[src:fefa-lnfa2-final-2026]] [[src:fefa-calendario-2026-27]] El club de origen, Royal Oaks Knights, vincula sus raíces a la comunidad estadounidense de Madrid en los años setenta, un dato pendiente de fuentes primarias. [[src:cronicanorte-knights-2025]] [[src:wiki-cavaliers]]",
        en: "The Cavaliers won LNFA 2 on 13 June 2026 with a 35-0 win over Alcorcón Smilodons in Alcorcón, their second title after 2022, and return to the top tier in 2026-27. [[src:fefa-lnfa2-final-2026]] [[src:fefa-calendario-2026-27]] The parent club, Royal Oaks Knights, traces its roots to Madrid's American community in the 1970s, a claim pending primary sources. [[src:cronicanorte-knights-2025]] [[src:wiki-cavaliers]]",
      },
      {
        es: "Aquella temporada la hicieron sin perder un partido. En la Conferencia Madrileña ganaron los cinco de la fase regular con 272 puntos a favor y solo 24 en contra: 12-0 en Tres Cantos, 57-0 a Boadilla Vikings, 13-10 en Alcorcón —el único partido que se les apretó—, 54-0 a Madrid Capitals y 60-0 a Pinto Goldbats. [[src:fefa-team-cavaliers]]",
        en: "They went through that season without losing a game. In the Madrid Conference they won all five regular-season games with 272 points for and only 24 against: 12-0 at Tres Cantos, 57-0 against Boadilla Vikings, 13-10 at Alcorcón — the only game that got tight — 54-0 against Madrid Capitals and 60-0 against Pinto Goldbats. [[src:fefa-team-cavaliers]]",
      },
      {
        es: "Después ganaron la semifinal a Boadilla (55-0), la final madrileña a Alcorcón (21-14) y, ya en la fase nacional, a Barcelona Pagesos (28-16) y Jerez Jaguars (23-6) antes del 35-0 de la final. Diez partidos, diez victorias. [[src:fefa-team-cavaliers]]",
        en: "They then won the semi-final against Boadilla (55-0), the Madrid final against Alcorcón (21-14) and, in the national phase, against Barcelona Pagesos (28-16) and Jerez Jaguars (23-6) before the 35-0 in the final. Ten games, ten wins. [[src:fefa-team-cavaliers]]",
      },
    ],
    honours: [
      ...[2022, 2026].map((year) => ({ title: { es: "Campeón LNFA 2", en: "LNFA 2 champion" }, competitionId: "lnfa-2", year, sourceIds: ["fefa-palmares", "fefa-lnfa2-final-2026"], verificationStatus: "verified" as const })),
      { title: { es: "Campeón LNFA Junior (Royal Oaks Knights)", en: "LNFA Junior champion (Royal Oaks Knights)" }, year: 2026, sourceIds: ["fefa-junior-2026"], verificationStatus: "verified" },
    ],
    sourceIds: ["fefa-team-cavaliers", "fefa-lnfa2-final-2026", "fefa-calendario-2026-27", "fefa-palmares", "fefa-junior-2026", "cronicanorte-knights-2025", "wiki-cavaliers", "rok-quienes-somos"],
    verificationStatus: "partial",
    lastVerifiedAt: V,
    researchNotes: { es: "El año de fundación, 1972, lo sostiene el propio club: su escudo reza «Youth American Football since 1972» y su web sitúa ahí la división del distrito escolar del Madrid High School que creó Royal Oaks Knights. Pendiente de contrastar fuera del club. Año de fundación del equipo senior (2017 según Wikipedia) y del club Royal Oaks Knights por confirmar.", en: "Founding year of the senior team (2017 per Wikipedia) and of the Royal Oaks Knights club to confirm." },
  },
  {
    id: "madrid-bravos",
    slug: "madrid-bravos",
    name: "Madrid Bravos",
    shortName: "Bravos",
    city: "Madrid",
    province: "Madrid",
    autonomousCommunity: "Madrid",
    country: "ES",
    foundedYear: 2023,
    foldedYear: 2026,
    status: "inactive",
    disciplines: ["tackle"],
    categories: ["senior-men"],
    currentCompetitions: [],
    venue: {
      name: { es: "Estadio Vallehermoso", en: "Estadio Vallehermoso" },
      coordinates: { latitude: 40.44249, longitude: -3.70997, precision: "venue" },
      verificationStatus: "verified",
    },
    website: "https://madridbravos.com/",
    summary: {
      es: "Franquicia profesional madrileña de la European League of Football (2024-2025). Anunció el 10 de marzo de 2026 que no competiría en 2026.",
      en: "Madrid's professional European League of Football franchise (2024-2025). Announced on 10 March 2026 that it would not compete in 2026.",
    },
    history: [
      {
        es: "La ELF anunció Madrid como su segunda franquicia española el 19 de mayo de 2023 y el nombre Madrid Bravos se presentó el 26 de septiembre de ese año. El equipo jugó en el Estadio Vallehermoso. [[src:elf-new-franchise-2024]] [[src:elf-bravos-history-2024]]",
        en: "The ELF announced Madrid as its second Spanish franchise on 19 May 2023 and the Madrid Bravos name was presented on 26 September that year. The team played at Estadio Vallehermoso. [[src:elf-new-franchise-2024]] [[src:elf-bravos-history-2024]]",
      },
      {
        es: "En 2024 y 2025 firmaron balances de 8-4 y alcanzaron los playoffs, cayendo en la ronda de comodines ante Rhein Fire y Stuttgart Surge. [[src:elf-bravos-history-2024]] [[src:ran-rhein-fire-bravos-2024]] [[src:madridactual-bravos-2026]] En noviembre de 2025 los Miami Dolphins se convirtieron en su socio de la NFL en España. [[src:dolphins-bravos-2025]]",
        en: "In 2024 and 2025 they went 8-4 and reached the playoffs, losing in the wild-card round to Rhein Fire and Stuttgart Surge. [[src:elf-bravos-history-2024]] [[src:ran-rhein-fire-bravos-2024]] [[src:madridactual-bravos-2026]] In November 2025 the Miami Dolphins became their NFL partner in Spain. [[src:dolphins-bravos-2025]]",
      },
      {
        es: "El 10 de marzo de 2026 el club anunció que no competiría en 2026 por la inviabilidad del proyecto en el contexto del football europeo, en plena crisis de la ELF. [[src:madridactual-bravos-2026]] [[src:eldiariodemadrid-bravos-2026]]",
        en: "On 10 March 2026 the club announced it would not compete in 2026 because the project had become unviable in the context of European football, amid the ELF crisis. [[src:madridactual-bravos-2026]] [[src:eldiariodemadrid-bravos-2026]]",
      },
    ],
    honours: [],
    sourceIds: ["elf-new-franchise-2024", "elf-bravos-history-2024", "ran-rhein-fire-bravos-2024", "dolphins-bravos-2025", "madridactual-bravos-2026", "eldiariodemadrid-bravos-2026", "eldiario-bravos-vallehermoso-2026"],
    relatedArticleSlugs: ["madrid-bravos"],
    verificationStatus: "verified",
    lastVerifiedAt: V,
    researchNotes: { es: "Futuro del proyecto (2027) sin anunciar. Redes sociales no verificadas.", en: "Future of the project (2027) unannounced. Social handles unverified." },
  },
];
