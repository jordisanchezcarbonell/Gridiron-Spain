import type { Article } from "@/types";

export const ligaEspanolaFutbolAmericano: Article = {
  id: "liga-espanola-futbol-americano",
  slug: "liga-espanola-futbol-americano",
  title: {
    es: "Cómo funciona la liga española de fútbol americano: LNFA, LNFA 2, femenina y flag",
    en: "How Spain's American football league works: LNFA, LNFA 2, women's league and flag",
  },
  subtitle: {
    es: "Quién organiza, cuántos equipos juegan en cada categoría, cómo se sube y se baja, cuándo se juega y qué clubes han ganado más. Una guía para entender el fútbol americano en España antes de ir a ver un partido.",
    en: "Who runs it, how many teams play in each tier, how promotion and relegation work, when games are played and which clubs have won the most. A guide to American football in Spain before you go and watch a game.",
  },
  excerpt: {
    es: "La LNFA es la liga nacional de fútbol americano en España: diez equipos en dos conferencias y una final, la Spanish Bowl. Debajo, la LNFA 2 con cuatro grupos territoriales, además de la liga femenina, la Copa de España y el flag.",
    en: "The LNFA is Spain's national American football league: ten teams in two conferences and a final, the Spanish Bowl. Below it sits LNFA 2 with four territorial groups, plus the women's league, the Copa de España and flag football.",
  },
  seo: {
    title: {
      es: "Liga española de fútbol americano: LNFA, equipos y formato",
      en: "American football in Spain: the LNFA league, teams, format",
    },
    description: {
      es: "Liga de fútbol americano en España: la LNFA tiene 10 equipos y la Spanish Bowl; la LNFA 2, cuatro grupos. Femenina, flag, calendario y palmarés.",
      en: "American football in Spain: the LNFA has 10 teams and the Spanish Bowl; LNFA 2 has four groups. Women's league, flag, calendar and honours.",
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
  category: "competiciones",
  tags: ["LNFA", "LNFA 2", "LNFA Femenina", "FEFA", "Spanish Bowl", "Spanish Flag Bowl", "Copa de España", "guía"],
  relatedTeamIds: [
    "las-rozas-black-demons",
    "badalona-dracs",
    "lhospitalet-pioners",
    "valencia-firebats",
    "osos-rivas",
    "alcobendas-cavaliers",
    "barbera-rookies",
    "gijon-mariners",
  ],
  relatedCompetitionIds: ["lnfa", "lnfa-2", "lnfa-femenina", "copa-espana", "spanish-flag-bowl", "lliga-catalana"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-10-29",
  updatedAt: "2026-12-29",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-10-29",
  readingTimeMinutes: 7,
  sourceIds: [
    "mefd-deporte-federado-2025",
    "fefa-competiciones",
    "fefa-palmares",
    "fefa-palmares-flag",
    "boe-fefa-2012",
    "wiki-lnfa-1995",
    "fefa-calendario-2026-27",
    "fefa-spanish-bowl-2026",
    "fefa-lnfa-mariners-descenso-2026",
    "fefa-lnfa2-2025-26",
    "fefa-lnfa2-page-2026-27",
    "fefa-lnfa2-final-2026",
    "fcfa-historia",
    "fefa-femenina-2025-26",
    "fefa-femenina-final-2026",
    "fefa-femenina-page-2026-27",
    "fefa-copa-2025-final",
    "fefa-flag-bowl-2026",
    "fefa-junior-2026",
    "selec-ifaf-euro-men-2026-09-29",
    "selec-fefa-gb-debut-2026",
    "selec-pirineo-georgia-87-0-2026",
    "elf-dragons-are-back-2021",
    "elf-new-franchise-2024",
    "football-austria-elf-insolvency-2026",
    "madridactual-bravos-2026",
  ],
  content: [
    {
      type: "callout",
      title: { es: "En resumen", en: "In short" },
      text: {
        es: "La Federación Española de Fútbol Americano (FEFA) organiza las competiciones nacionales. [[src:fefa-competiciones]] La máxima categoría es la LNFA (o LNFA Serie A): diez equipos en dos conferencias, semifinales y una final llamada Spanish Bowl. [[src:fefa-calendario-2026-27]] Debajo está la LNFA 2, con 23 equipos en cuatro grupos territoriales. [[src:fefa-lnfa2-page-2026-27]] Además hay liga femenina, Copa de España, categorías júnior y un campeonato nacional de flag, la Spanish Flag Bowl. [[src:fefa-palmares]] [[src:fefa-palmares-flag]] La liga regular se juega de enero a abril y la Spanish Bowl, en mayo. [[src:fefa-calendario-2026-27]]",
        en: "The Spanish American Football Federation (FEFA) runs the national competitions. [[src:fefa-competiciones]] The top tier is the LNFA (or LNFA Serie A): ten teams in two conferences, semifinals and a final called the Spanish Bowl. [[src:fefa-calendario-2026-27]] Below it is LNFA 2, with 23 teams in four territorial groups. [[src:fefa-lnfa2-page-2026-27]] There is also a women's league, the Copa de España, junior categories and a national flag football championship, the Spanish Flag Bowl. [[src:fefa-palmares]] [[src:fefa-palmares-flag]] The regular season runs from January to April and the Spanish Bowl is played in May. [[src:fefa-calendario-2026-27]]",
      },
    },
    { type: "heading", level: 2, id: "que-es-la-lnfa", text: { es: "¿Qué es la LNFA?", en: "What is the LNFA?" } },
    {
      type: "paragraph",
      text: {
        es: "LNFA son las siglas de [[link:competitions/lnfa|Liga Nacional de Fútbol Americano]], la máxima categoría senior masculina en España. Se disputó por primera vez en 1995 [[src:wiki-lnfa-1995]] y aquella primera final la ganaron los Madrid Panteras a los Barcelona Boxers por 55-28 en el Estadio Olímpico de Madrid. [[src:fefa-palmares]] La FEFA usa indistintamente los nombres LNFA y LNFA Serie A. [[src:fefa-competiciones]] La final de la temporada 2025-26 fue la Spanish Bowl XXXII. [[src:fefa-spanish-bowl-2026]]",
        en: "LNFA stands for [[link:competitions/lnfa|Liga Nacional de Fútbol Americano]] (National American Football League), Spain's top senior men's tier. It was first played in 1995 [[src:wiki-lnfa-1995]], and that first final was won by the Madrid Panteras, 55-28 over the Barcelona Boxers at Madrid's Estadio Olímpico. [[src:fefa-palmares]] FEFA uses the names LNFA and LNFA Serie A interchangeably. [[src:fefa-competiciones]] The final of the 2025-26 season was Spanish Bowl XXXII. [[src:fefa-spanish-bowl-2026]]",
      },
    },
    { type: "heading", level: 2, id: "fefa", text: { es: "¿Quién organiza la liga? La FEFA", en: "Who runs the league? FEFA" } },
    {
      type: "paragraph",
      text: {
        es: "La Federación Española de Fútbol Americano es el organismo que convoca la LNFA, la LNFA 2, la LNFA Femenina, la Copa de España y los campeonatos de flag, y la que publica calendarios, clasificaciones y palmarés en fefa.es. [[src:fefa-competiciones]] [[src:fefa-palmares]] Sus estatutos los publicó el Consejo Superior de Deportes en el BOE en mayo de 2012. [[src:boe-fefa-2012]] La FEFA también gestiona las selecciones nacionales (más abajo). [[src:selec-fefa-gb-debut-2026]]",
        en: "The Spanish American Football Federation is the body that runs the LNFA, LNFA 2, LNFA Femenina, the Copa de España and the flag championships, and that publishes schedules, standings and honours on fefa.es. [[src:fefa-competiciones]] [[src:fefa-palmares]] Its statutes were published by Spain's Higher Sports Council (CSD) in the Official State Gazette in May 2012. [[src:boe-fefa-2012]] FEFA also runs the national teams (see below). [[src:selec-fefa-gb-debut-2026]]",
      },
    },
    { type: "heading", level: 2, id: "cuantos-equipos", text: { es: "Cuántos equipos hay en la LNFA y cómo se juega", en: "How many teams are in the LNFA and how it works" } },
    {
      type: "paragraph",
      text: {
        es: "La LNFA 2026-27 tiene diez equipos repartidos en dos conferencias de cinco: [[src:fefa-calendario-2026-27]]",
        en: "The 2026-27 LNFA has ten teams split into two five-team conferences: [[src:fefa-calendario-2026-27]]",
      },
    },
    {
      type: "list",
      items: [
        {
          es: "Conferencia Este: L'Hospitalet Pioners, Badalona Dracs, Zaragoza Hurricanes, Valencia Firebats y Terrassa Reds.",
          en: "East Conference: L'Hospitalet Pioners, Badalona Dracs, Zaragoza Hurricanes, Valencia Firebats and Terrassa Reds.",
        },
        {
          es: "Conferencia Oeste: Camioneros Coslada, Mallorca Voltors, Osos Rivas, Alcobendas Cavaliers (recién ascendidos) y Las Rozas Black Demons (vigentes campeones).",
          en: "West Conference: Camioneros Coslada, Mallorca Voltors, Osos Rivas, Alcobendas Cavaliers (newly promoted) and Las Rozas Black Demons (defending champions).",
        },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Cada conferencia juega su liga regular. Los dos primeros de cada una pasan a semifinales y los ganadores se enfrentan en la Spanish Bowl. Los dos últimos disputan una ronda por la permanencia. [[src:fefa-calendario-2026-27]]",
        en: "Each conference plays its own regular season. The top two in each go through to the semifinals and the winners meet in the Spanish Bowl. The bottom two play a relegation round. [[src:fefa-calendario-2026-27]]",
      },
    },
    { type: "heading", level: 2, id: "ascensos", text: { es: "Ascensos y descensos", en: "Promotion and relegation" } },
    {
      type: "paragraph",
      text: {
        es: "La liga es abierta: el campeón de la LNFA 2 sube a la máxima categoría. [[src:fefa-lnfa2-2025-26]] En 2025-26 bajaron los Gijón Mariners tras perder 7-21 con Camioneros en la última jornada [[src:fefa-lnfa-mariners-descenso-2026]] y su plaza la ocupan los Alcobendas Cavaliers, que ganaron la LNFA 2 al vencer 0-35 a los Alcorcón Smilodons en la final. [[src:fefa-lnfa2-final-2026]]",
        en: "The league is open: the LNFA 2 champion moves up to the top tier. [[src:fefa-lnfa2-2025-26]] In 2025-26 the Gijón Mariners went down after losing 7-21 to Camioneros on the final day [[src:fefa-lnfa-mariners-descenso-2026]], and their place goes to the Alcobendas Cavaliers, who won LNFA 2 by beating the Alcorcón Smilodons 35-0 in the final. [[src:fefa-lnfa2-final-2026]]",
      },
    },
    { type: "heading", level: 2, id: "lnfa-2", text: { es: "¿Qué es la LNFA 2? Grupos territoriales", en: "What is LNFA 2? Territorial groups" } },
    {
      type: "paragraph",
      text: {
        es: "La LNFA 2 es la segunda categoría nacional. En 2025-26 la FEFA anunció 29 equipos en cinco grupos basados en las ligas territoriales: aragonesa, valenciana, andaluza, catalana y madrileña. La fase regular empezó el 13-14 de diciembre de 2025 y la fase final la jugaron ocho equipos: el primero de cada grupo, el segundo de la Liga Catalana y los dos mejores segundos del resto. [[src:fefa-lnfa2-2025-26]] La final se jugó en junio de 2026. [[src:fefa-lnfa2-final-2026]] En 2026-27 son 23 equipos en cuatro grupos (Cataluña, Madrid, Norte y Sur/Levante) y la fase regular va del 9 de enero al 25 de abril de 2027. [[src:fefa-lnfa2-page-2026-27]] El calendario, jornada a jornada, está en [[link:articles/lnfa-2-2026-27-calendario-grupos-equipos|LNFA 2 2026-27: calendario completo, grupos y equipos]].",
        en: "LNFA 2 is the second national tier. In 2025-26 FEFA announced 29 teams in five groups based on the territorial leagues: Aragonese, Valencian, Andalusian, Catalan and Madrid. The regular season started on 13-14 December 2025 and eight teams reached the play-offs: each group winner, the Catalan League runner-up and the two best other runners-up. [[src:fefa-lnfa2-2025-26]] The final was played in June 2026. [[src:fefa-lnfa2-final-2026]] In 2026-27 there are 23 teams in four groups (Catalonia, Madrid, North and South/Levante) and the regular season runs from 9 January to 25 April 2027. [[src:fefa-lnfa2-page-2026-27]] The schedule, round by round, is in [[link:articles/lnfa-2-2026-27-calendario-grupos-equipos|LNFA 2 2026-27: full schedule, groups and teams]].",
      },
    },
    { type: "heading", level: 2, id: "ligas-regionales", text: { es: "Las ligas regionales", en: "The regional leagues" } },
    {
      type: "paragraph",
      text: {
        es: "Por debajo de las competiciones nacionales están las federaciones y ligas autonómicas, y en la práctica se solapan con la LNFA 2, cuyos grupos salen de ellas. [[src:fefa-lnfa2-2025-26]] La más antigua es la Lliga Catalana: según la Federació Catalana, el deporte echó a andar en Cataluña en 1987 y el primer partido se jugó en marzo de 1988, [[src:fcfa-historia]] y hoy su liga hace a la vez de grupo catalán de la LNFA 2. [[src:fefa-lnfa2-2025-26]]",
        en: "Below the national competitions are the regional federations and leagues, and in practice they overlap with LNFA 2, whose groups are drawn from them. [[src:fefa-lnfa2-2025-26]] The oldest is the Lliga Catalana: according to the Catalan federation, the sport got going in Catalonia in 1987 and the first game was played in March 1988, [[src:fcfa-historia]] and today its league doubles as the Catalan group of LNFA 2. [[src:fefa-lnfa2-2025-26]]",
      },
    },
    { type: "heading", level: 2, id: "lnfa-femenina", text: { es: "La liga femenina: LNFA Femenina", en: "The women's league: LNFA Femenina" } },
    {
      type: "paragraph",
      text: {
        es: "La LNFA Femenina es la liga nacional de tackle para mujeres y su palmarés en la FEFA arranca en 2011. [[src:fefa-palmares]] En 2025-26 la jugaron siete equipos desde el 10 de enero [[src:fefa-femenina-2025-26]] y la final la ganaron las Barberà Rookies a las Valencia Firebats por 25-19 en la prórroga. [[src:fefa-femenina-final-2026]] Las Rookies suman once títulos, más que nadie. [[src:fefa-palmares]] El calendario de 2026-27 publicado por la FEFA tiene cinco equipos y arranca el 23 de enero de 2027. [[src:fefa-femenina-page-2026-27]]",
        en: "LNFA Femenina is the national women's tackle league, and FEFA's honours list for it starts in 2011. [[src:fefa-palmares]] In 2025-26 seven teams took part from 10 January [[src:fefa-femenina-2025-26]], and the final was won by the Barberà Rookies, 25-19 in overtime against the Valencia Firebats. [[src:fefa-femenina-final-2026]] The Rookies have eleven titles, more than anyone. [[src:fefa-palmares]] The 2026-27 schedule published by FEFA has five teams and starts on 23 January 2027. [[src:fefa-femenina-page-2026-27]]",
      },
    },
    { type: "heading", level: 2, id: "copa-espana", text: { es: "La Copa de España", en: "The Copa de España" } },
    {
      type: "paragraph",
      text: {
        es: "La Copa de España es el otro gran título senior masculino y se juega en otoño, antes de la liga. Se disputa desde 1995 y la final de 2025, el 23 de noviembre, la ganaron los Badalona Dracs a L'Hospitalet Pioners. [[src:fefa-palmares]] [[src:fefa-copa-2025-final]]",
        en: "The Copa de España is the other major senior men's title and is played in the autumn, before the league. It dates from 1995, and the 2025 final, on 23 November, was won by the Badalona Dracs against L'Hospitalet Pioners. [[src:fefa-palmares]] [[src:fefa-copa-2025-final]]",
      },
    },
    { type: "heading", level: 2, id: "flag", text: { es: "Flag football: la Spanish Flag Bowl", en: "Flag football: the Spanish Flag Bowl" } },
    {
      type: "paragraph",
      text: {
        es: "El flag es la modalidad sin placajes. Su campeonato de España de clubes, la [[link:competitions/spanish-flag-bowl|Spanish Flag Bowl]], tiene palmarés desde 2001 en categoría Open y desde 2012 en femenina. [[src:fefa-palmares-flag]] Se juega en formato de fin de semana: la edición de 2026 reunió a 18 equipos en Calatayud y la ganaron Valencia Firebats (Open) e Ibi Butterflies (Femenina). [[src:fefa-flag-bowl-2026]] Los Firebats llevan diez títulos Open. [[src:fefa-palmares-flag]]",
        en: "Flag is the non-contact version of the game. Its Spanish club championship, the [[link:competitions/spanish-flag-bowl|Spanish Flag Bowl]], has an honours list going back to 2001 in the Open category and to 2012 in the women's. [[src:fefa-palmares-flag]] It is played over a weekend: the 2026 edition brought 18 teams to Calatayud and was won by Valencia Firebats (Open) and Ibi Butterflies (Women's). [[src:fefa-flag-bowl-2026]] The Firebats have ten Open titles. [[src:fefa-palmares-flag]]",
      },
    },
    { type: "heading", level: 2, id: "calendario", text: { es: "Calendario: cuándo se juega", en: "Calendar: when the season is played" } },
    {
      type: "paragraph",
      text: {
        es: "La temporada no sigue el calendario del fútbol: arranca en otoño y termina a principios del verano. Así quedó la 2025-26 y así está anunciada la 2026-27:",
        en: "The season does not follow the football (soccer) calendar: it starts in the autumn and ends in early summer. This is how 2025-26 went and how 2026-27 has been announced:",
      },
    },
    {
      type: "list",
      items: [
        {
          es: "Otoño: Copa de España (final del 23 de noviembre de 2025). [[src:fefa-copa-2025-final]]",
          en: "Autumn: Copa de España (final on 23 November 2025). [[src:fefa-copa-2025-final]]",
        },
        {
          es: "Diciembre: en 2025-26 arrancó la LNFA 2, el 13-14 de diciembre de 2025. [[src:fefa-lnfa2-2025-26]] En 2026-27 empieza el 9 de enero de 2027. [[src:fefa-lnfa2-page-2026-27]]",
          en: "December: in 2025-26 LNFA 2 kicked off on 13-14 December 2025. [[src:fefa-lnfa2-2025-26]] In 2026-27 it starts on 9 January 2027. [[src:fefa-lnfa2-page-2026-27]]",
        },
        {
          es: "Enero a abril: liga regular de la LNFA, del 16-17 de enero al 18 de abril de 2027. [[src:fefa-calendario-2026-27]] La femenina empieza el 23 de enero de 2027. [[src:fefa-femenina-page-2026-27]]",
          en: "January to April: LNFA regular season, from 16-17 January to 18 April 2027. [[src:fefa-calendario-2026-27]] The women's league starts on 23 January 2027. [[src:fefa-femenina-page-2026-27]]",
        },
        {
          es: "Mayo: semifinales el 1-2 de mayo y Spanish Bowl el 22 de mayo de 2027. [[src:fefa-calendario-2026-27]] En 2026, la final femenina también fue en mayo. [[src:fefa-femenina-final-2026]]",
          en: "May: semifinals on 1-2 May and the Spanish Bowl on 22 May 2027. [[src:fefa-calendario-2026-27]] In 2026, the women's final was also in May. [[src:fefa-femenina-final-2026]]",
        },
        {
          es: "Junio: final de la LNFA 2, LNFA Júnior y Spanish Flag Bowl (fechas de 2026). [[src:fefa-lnfa2-final-2026]] [[src:fefa-junior-2026]] [[src:fefa-flag-bowl-2026]]",
          en: "June: the LNFA 2 final, LNFA Júnior and Spanish Flag Bowl (2026 dates). [[src:fefa-lnfa2-final-2026]] [[src:fefa-junior-2026]] [[src:fefa-flag-bowl-2026]]",
        },
      ],
    },
    { type: "heading", level: 2, id: "palmares", text: { es: "Los equipos de fútbol americano más laureados de España", en: "Spain's most successful American football teams" } },
    {
      type: "paragraph",
      text: {
        es: "La final de 2026 fue la Spanish Bowl XXXII, pero se han jugado 31: la temporada 2020 se suspendió por la COVID-19 y la FEFA mantiene su número en el palmarés. [[src:fefa-palmares]] El reparto de títulos de liga, según el palmarés oficial de la FEFA: [[src:fefa-palmares]]",
        en: "The 2026 final was Spanish Bowl XXXII, but 31 have been played: the 2020 season was suspended because of COVID-19 and FEFA keeps its number in the record. [[src:fefa-palmares]] League titles by club, according to FEFA's official honours list: [[src:fefa-palmares]]",
      },
    },
    {
      type: "list",
      items: [
        { es: "Badalona Dracs: 11.", en: "Badalona Dracs: 11." },
        { es: "L'Hospitalet Pioners: 6.", en: "L'Hospitalet Pioners: 6." },
        { es: "Valencia Firebats: 4.", en: "Valencia Firebats: 4." },
        {
          es: "Las Rozas Black Demons: 4, los cuatro seguidos (2023 a 2026). La última, 27-13 ante los Dracs en Badalona. [[src:fefa-spanish-bowl-2026]]",
          en: "Las Rozas Black Demons: 4, all in a row (2023 to 2026). The latest was 27-13 over the Dracs in Badalona. [[src:fefa-spanish-bowl-2026]]",
        },
        { es: "Osos Rivas y Madrid Panteras: 2 cada uno.", en: "Osos Rivas and Madrid Panteras: 2 each." },
        { es: "Vilafranca Eagles y Granollers Fénix: 1 cada uno.", en: "Vilafranca Eagles and Granollers Fénix: 1 each." },
      ],
    },
    { type: "heading", level: 2, id: "seleccion-y-profesionales", text: { es: "Más allá de la liga: selección y fútbol americano profesional", en: "Beyond the league: the national team and professional football" } },
    {
      type: "paragraph",
      text: {
        es: "La selección masculina juega el Europeo IFAF 2026-27 [[src:selec-ifaf-euro-men-2026-09-29]] y lo ha empezado con un 59-0 al equipo de desarrollo de Gran Bretaña en Coventry [[src:selec-fefa-gb-debut-2026]] y un 87-0 a Georgia en Jaca. [[src:selec-pirineo-georgia-87-0-2026]] En el fútbol americano profesional europeo, España tuvo dos franquicias en la European League of Football: Barcelona Dragons, desde 2021, [[src:elf-dragons-are-back-2021]] y Madrid Bravos, desde 2024. [[src:elf-new-franchise-2024]] La ELF no jugó la temporada 2026 tras entrar en insolvencia [[src:football-austria-elf-insolvency-2026]] y la desaparición de los Bravos dejó a España sin equipo profesional en Europa. [[src:madridactual-bravos-2026]] Hoy, la máxima competición de clubes que se juega en España es la LNFA.",
        en: "The men's national team is playing the 2026-27 IFAF European Championship [[src:selec-ifaf-euro-men-2026-09-29]] and has opened with a 59-0 win over Great Britain's development team in Coventry [[src:selec-fefa-gb-debut-2026]] and an 87-0 win over Georgia in Jaca. [[src:selec-pirineo-georgia-87-0-2026]] In European professional football, Spain had two European League of Football franchises: the Barcelona Dragons, from 2021, [[src:elf-dragons-are-back-2021]] and the Madrid Bravos, from 2024. [[src:elf-new-franchise-2024]] The ELF did not play a 2026 season after going into insolvency [[src:football-austria-elf-insolvency-2026]], and the Bravos' demise left Spain without a professional team in Europe. [[src:madridactual-bravos-2026]] Today the top club competition played in Spain is the LNFA.",
      },
    },
    { type: "heading", level: 2, id: "como-seguir", text: { es: "Cómo seguir la liga", en: "How to follow the league" } },
    {
      type: "list",
      items: [
        {
          es: "La web de la FEFA publica calendarios, resultados, clasificaciones y fichas de equipo de todas las competiciones nacionales. [[src:fefa-competiciones]]",
          en: "FEFA's website publishes schedules, results, standings and team pages for every national competition. [[src:fefa-competiciones]]",
        },
        {
          es: "En Primer Down, las [[link:competitions/lnfa|páginas de competiciones]] recogen cada temporada con sus grupos y fases; el [[link:palmares|palmarés]] reúne todas las finales; y la agenda lista los partidos de cada fin de semana.",
          en: "On Primer Down, the [[link:competitions/lnfa|competition pages]] cover each season with its groups and stages; the honours page collects every final; and the schedule lists each weekend's games.",
        },
        {
          es: "Las fichas de equipo y el [[link:map|mapa]] sirven para encontrar el club más cercano, de tackle o de flag.",
          en: "The team pages and the [[link:map|map]] help you find your nearest club, tackle or flag.",
        },
      ],
    },
    {
      type: "placeholder",
      topic: { es: "Lo que aún estamos verificando", en: "What we are still verifying" },
      pending: [
        { es: "Si los partidos de la LNFA 2026-27 se emitirán en televisión o en streaming, y dónde.", en: "Whether 2026-27 LNFA games will be shown on TV or streamed, and where." },
        { es: "Sede de la Spanish Bowl XXXIII.", en: "Venue for Spanish Bowl XXXIII." },
      ],
    },
    {
      type: "callout",
      title: { es: "¿Quieres jugar?", en: "Want to play?" },
      text: {
        es: "La estadística oficial del Ministerio cuenta 127 clubes y 4.553 licencias de fútbol americano en 2025. [[src:mefd-deporte-federado-2025]] Cómo sumarte a uno está en [[link:articles/como-empezar-a-jugar-futbol-americano-espana|cómo empezar a jugar al fútbol americano en España]].",
        en: "The Ministry's official statistics count 127 clubs and 4,553 American football licences in 2025. [[src:mefd-deporte-federado-2025]] How to join one is covered in [[link:articles/como-empezar-a-jugar-futbol-americano-espana|how to start playing American football in Spain]].",
      },
    },
  ],
};
