import type { Article } from "@/types";

const NCAA = "[[src:ncaa-cfp-2026-27-schedule]]";
const NBC = "[[src:nbc-cfp-2026-27-bracket]]";
const YAHOO = "[[src:yahoo-cfp-2026-27-bracket]]";
const BRACKET = `${NCAA} ${NBC} ${YAHOO}`;
const SLOTS = "[[src:ncaa-cfp-2026-27-schedule]] [[src:espn-cfp-bowl-schedule-2026-27]]";

export const cfp2026Cuadro: Article = {
  id: "cfp-2026-cuadro",
  slug: "college-football-playoff-2026-cuadro-fechas-horarios-espana",
  title: {
    es: "College Football Playoff 2026: el cuadro, los cruces y los horarios en España",
    en: "College Football Playoff 2026: the bracket, the matchups and kick-off times in Spain",
  },
  subtitle: {
    es: "Utah gana 35-18 a Miami y es el primer semifinalista. Los otros tres cuartos se juegan el 1 de enero desde las 18:00, hora peninsular.",
    en: "Utah beat Miami 35-18 to become the first semifinalist. The other three quarterfinals are on 1 January from 18:00 in mainland Spain.",
  },
  excerpt: {
    es: "Los doce equipos del Playoff universitario, los resultados hasta ahora, los cruces que quedan y todas las fechas hasta la final, con las horas en horario peninsular español.",
    en: "The twelve teams in the college playoff, the results so far, the remaining matchups and every date through to the final, with times in mainland Spain.",
  },
  seo: {
    title: {
      es: "College Football Playoff 2026: cuadro, cruces y horarios en España",
      en: "College Football Playoff 2026: bracket, matchups and times in Spain",
    },
    description: {
      es: "Utah ya está en semifinales. Resultados, cruces de cuartos del 1 de enero y fechas hasta la final de Las Vegas del Playoff universitario, en hora española.",
      en: "Utah are in the semifinals. Results, the 1 January quarterfinals and every college playoff date through to the final in Las Vegas, in Spanish time.",
    },
  },
  heroImage: {
    url: "/images/ncaaf/2026-10-17/sanford-stadium-commons.jpg",
    alt: {
      es: "Saque inicial de un Georgia-South Carolina en el Sanford Stadium de Athens, en septiembre de 2007. Imagen de archivo.",
      en: "Kickoff of Georgia vs South Carolina at Sanford Stadium in Athens, September 2007. Archive image.",
    },
    width: 2161,
    height: 1439,
    photographer: "User:Cocksfan",
    source: "https://commons.wikimedia.org/wiki/File:Football_game_kickoff_(Georgia_vs_South_Carolina),_Sanford_Stadium,_September_2007.jpg",
    license: "Dominio público",
  },
  authorId: "jordi-sanchez",
  category: "ncaa",
  tags: ["NCAA", "College Football Playoff", "Georgia", "Utah", "Notre Dame", "Wake Forest", "Horarios", "2026"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["ncaa-fbs"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-06",
  updatedAt: "2026-12-31",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-31",
  readingTimeMinutes: 4,
  sourceIds: [
    "cfp-fiesta-bowl-2026",
    "yahoo-rose-parade-2027",
    "ncaa-cfp-24-equipos-2027",
    "iowa-cfp-r1-2026",
    "tennessee-cfp-r1-2026",
    "boise-cfp-r1-2026",
    "texas-cfp-r1-2026",
    "texas-tech-cfp-r1-2026",
    "miami-cfp-r1-2026",
    "byu-cfp-indiana-2026",
    "indiana-cfp-byu-2026",
    "ncaa-cfp-2026-27-schedule",
    "nbc-cfp-2026-27-bracket",
    "yahoo-cfp-2026-27-bracket",
    "espn-cfp-bowl-schedule-2026-27",
    "acc-wake-forest-miami-2026",
    "cbs-georgia-texas-sec-2026",
    "espn-indiana-ucla-big-ten-2026",
    "ksl-utah-texas-tech-big-12-2026",
  ],
  content: [
    {
      type: "paragraph",
      text: {
        es: `El cuadro del College Football Playoff se anunció el domingo 6 de diciembre. Georgia es el cabeza de serie número 1 y descansó en la primera ronda junto a Utah, Notre Dame y Wake Forest. Los otros ocho equipos jugaron el 18 y el 19 de diciembre, en el estadio del mejor clasificado de cada cruce. ${BRACKET}`,
        en: `The College Football Playoff bracket was announced on Sunday 6 December. Georgia are the No. 1 seed and sat out the first round along with Utah, Notre Dame and Wake Forest. The other eight teams played on 18 and 19 December, at the stadium of the higher seed in each matchup. ${BRACKET}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Es la última edición prevista con 12 equipos: el Playoff pasa a 24 en la temporada 2027-28. [[src:ncaa-cfp-24-equipos-2027]]`,
        en: `It is the last scheduled edition with 12 teams: the Playoff grows to 24 in the 2027-28 season. [[src:ncaa-cfp-24-equipos-2027]]`,
      },
    },

    {
      type: "heading",
      level: 2,
      id: "equipos",
      text: { es: "Los doce equipos", en: "The twelve teams" },
    },
    {
      type: "paragraph",
      text: {
        es: `Por orden de cabeza de serie, con el balance previo al Playoff. ${NBC} [[src:acc-wake-forest-miami-2026]]`,
        en: `In seeding order, with each team's pre-Playoff record. ${NBC} [[src:acc-wake-forest-miami-2026]]`,
      },
    },
    {
      type: "list",
      ordered: true,
      items: [
        { es: "Georgia (12-1), campeón de la SEC. Descansa.", en: "Georgia (12-1), SEC champions. Bye." },
        { es: "Utah (13-0), campeón de la Big 12. Descansa.", en: "Utah (13-0), Big 12 champions. Bye." },
        { es: "Notre Dame (11-1), independiente. Descansa.", en: "Notre Dame (11-1), independent. Bye." },
        { es: "Wake Forest (12-1), campeón de la ACC. Descansa.", en: "Wake Forest (12-1), ACC champions. Bye." },
        { es: "Texas (10-3).", en: "Texas (10-3)." },
        { es: "Tennessee (10-2).", en: "Tennessee (10-2)." },
        { es: "Miami (11-2).", en: "Miami (11-2)." },
        { es: "BYU (10-2).", en: "BYU (10-2)." },
        { es: "Indiana (11-2), campeón de la Big Ten y vigente campeón nacional.", en: "Indiana (11-2), Big Ten champions and defending national champions." },
        { es: "Texas Tech (11-2).", en: "Texas Tech (11-2)." },
        { es: "Iowa (10-2).", en: "Iowa (10-2)." },
        { es: "Boise State (11-2), campeón de la Pac-12.", en: "Boise State (11-2), Pac-12 champions." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `USC y Alabama, los dos con 9-3, fueron los dos primeros equipos que se quedaron fuera. ${NBC}`,
        en: `USC and Alabama, both 9-3, were the first two teams left out. ${NBC}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Los cuatro primeros llegan de ganar o de no jugar el último fin de semana. Utah remontó para ganar 34-33 a Texas Tech en la final de la Big 12 [[src:ksl-utah-texas-tech-big-12-2026]], Georgia venció 34-17 a Texas en la última final de la SEC [[src:cbs-georgia-texas-sec-2026]] y Wake Forest ganó 34-31 a Miami con un field goal de 45 yardas a 1:49 del final [[src:acc-wake-forest-miami-2026]]. Indiana ganó la Big Ten, 31-21 a UCLA, y jugó el Playoff por tercer año seguido. [[src:espn-indiana-ucla-big-ten-2026]]",
        en: "The top four either won or did not play on the final weekend. Utah came back to beat Texas Tech 34-33 in the Big 12 Championship [[src:ksl-utah-texas-tech-big-12-2026]], Georgia beat Texas 34-17 in the last SEC Championship Game [[src:cbs-georgia-texas-sec-2026]] and Wake Forest beat Miami 34-31 with a 45-yard field goal with 1:49 left [[src:acc-wake-forest-miami-2026]]. Indiana won the Big Ten, 31-21 over UCLA, and reached the Playoff for a third straight year. [[src:espn-indiana-ucla-big-ten-2026]]",
      },
    },

    {
      type: "heading",
      level: 2,
      id: "primera-ronda",
      text: { es: "Primera ronda: 18 y 19 de diciembre", en: "First round: 18 and 19 December" },
    },
    {
      type: "paragraph",
      text: {
        es: `Resultados por orden de inicio, con el equipo local en segundo lugar y el cabeza de serie entre paréntesis. ${BRACKET} ${SLOTS}`,
        en: `Results in kick-off order, with the home team second and seeds in brackets. ${BRACKET} ${SLOTS}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Indiana (9) 21, BYU (8) 31. En Provo, BYU eliminó al vigente campeón y consiguió su primera victoria en el Playoff. [[src:byu-cfp-indiana-2026]] [[src:indiana-cfp-byu-2026]]", en: "Indiana (9) 21, BYU (8) 31. In Provo, BYU knocked out the defending champions to earn their first Playoff win. [[src:byu-cfp-indiana-2026]] [[src:indiana-cfp-byu-2026]]" },
        { es: "Iowa (11) 25, Tennessee (6) 24. Iowa se adelantó a 2:35 del final y su defensa recuperó el balón en cuarta oportunidad a falta de 1:04. [[src:iowa-cfp-r1-2026]] [[src:tennessee-cfp-r1-2026]]", en: "Iowa (11) 25, Tennessee (6) 24. Iowa took the lead with 2:35 left and forced a turnover on downs with 1:04 remaining. [[src:iowa-cfp-r1-2026]] [[src:tennessee-cfp-r1-2026]]" },
        { es: "Boise State (12) 18, Texas (5) 44. Ryan Wingo sumó 105 yardas en siete recepciones para Texas. [[src:boise-cfp-r1-2026]] [[src:texas-cfp-r1-2026]]", en: "Boise State (12) 18, Texas (5) 44. Ryan Wingo caught seven passes for 105 yards for Texas. [[src:boise-cfp-r1-2026]] [[src:texas-cfp-r1-2026]]" },
        { es: "Texas Tech (10) 33, Miami (7) 35 tras dos prórrogas. [[src:texas-tech-cfp-r1-2026]] [[src:miami-cfp-r1-2026]]", en: "Texas Tech (10) 33, Miami (7) 35 after double overtime. [[src:texas-tech-cfp-r1-2026]] [[src:miami-cfp-r1-2026]]" },
      ],
    },
    {
      type: "heading",
      level: 2,
      id: "cuartos-semifinales-final",
      text: { es: "Cuartos, semifinales y final", en: "Quarterfinals, semifinals and final" },
    },
    {
      type: "paragraph",
      text: {
        es: `Los cuartos se juegan en cuatro bowls, y los equipos que descansan eligen en cuál juegan. ${NBC} Ya está decidido: Utah va al Fiesta Bowl, Notre Dame al Cotton Bowl, Georgia al Peach Bowl y Wake Forest al Rose Bowl. ${SLOTS}`,
        en: `The quarterfinals are played at four bowls, and the teams with a bye choose which one they play in. ${NBC} That is now settled: Utah go to the Fiesta Bowl, Notre Dame to the Cotton Bowl, Georgia to the Peach Bowl and Wake Forest to the Rose Bowl. ${SLOTS}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Cuartos, Fiesta Bowl: Utah (2) 35, Miami (7) 18. Miami mandaba 10-7 al descanso; Utah sigue invicto (14-0). [[src:cfp-fiesta-bowl-2026]]", en: "Quarterfinal, Fiesta Bowl: Utah (2) 35, Miami (7) 18. Miami led 10-7 at half-time; Utah remain unbeaten (14-0). [[src:cfp-fiesta-bowl-2026]]" },
        { es: "Cuartos, Cotton Bowl: Notre Dame (3) contra Iowa (11), viernes 1 de enero, 18:00 en España.", en: "Quarterfinal, Cotton Bowl: Notre Dame (3) v Iowa (11), Friday 1 January, 18:00 in Spain." },
        { es: "Cuartos, Peach Bowl: Georgia (1) contra BYU (8) en Atlanta, viernes 1 de enero, 22:00 en España. [[src:byu-cfp-indiana-2026]]", en: "Quarterfinal, Peach Bowl: Georgia (1) v BYU (8) in Atlanta, Friday 1 January, 22:00 in Spain. [[src:byu-cfp-indiana-2026]]" },
        { es: "Cuartos, Rose Bowl: Wake Forest (4) contra Texas (5), madrugada del viernes 1 al sábado 2 de enero, 02:00 en España. El desfile de Pasadena se aplazó por la lluvia, pero el partido no cambia de hora. [[src:yahoo-rose-parade-2027]]", en: "Quarterfinal, Rose Bowl: Wake Forest (4) v Texas (5), early hours of Saturday 2 January, 02:00 in Spain. The Pasadena parade was postponed because of rain, but the kick-off time is unchanged. [[src:yahoo-rose-parade-2027]]" },
        { es: "Semifinal, Orange Bowl: ganador del Rose Bowl contra ganador del Peach Bowl, madrugada del jueves 14 al viernes 15 de enero, 01:30 en España. [[src:cfp-fiesta-bowl-2026]]", en: "Semifinal, Orange Bowl: Rose Bowl winner v Peach Bowl winner, early hours of Friday 15 January, 01:30 in Spain. [[src:cfp-fiesta-bowl-2026]]" },
        { es: "Semifinal, Sugar Bowl: Utah (2) contra el ganador del Cotton Bowl, madrugada del viernes 15 al sábado 16 de enero, 01:30 en España. [[src:cfp-fiesta-bowl-2026]]", en: "Semifinal, Sugar Bowl: Utah (2) v Cotton Bowl winner, early hours of Saturday 16 January, 01:30 in Spain. [[src:cfp-fiesta-bowl-2026]]" },
        { es: "Final: Allegiant Stadium de Las Vegas, madrugada del lunes 25 al martes 26 de enero, 01:30 en España.", en: "Final: Allegiant Stadium in Las Vegas, early hours of Tuesday 26 January, 01:30 in Spain." },
      ],
    },

    {
      type: "heading",
      level: 2,
      id: "donde-verlo",
      text: { es: "Dónde verlo desde España", en: "Where to watch from Spain" },
    },
    {
      type: "paragraph",
      text: {
        es: "Las opciones para seguir el fútbol americano universitario desde España están en la guía [[link:articles/como-ver-college-football-en-espana|Cómo ver el college football en España]]. Si llegas de nuevas, [[link:articles/que-es-el-college-football|qué es el college football]] explica cómo funcionan las conferencias y por qué hay un Playoff. El resto de partidos de la semana, en hora española, está en la [[link:agenda|agenda]].",
        en: "The options for following college football from Spain are in the guide [[link:articles/como-ver-college-football-en-espana|How to watch college football in Spain]]. If you are new to it, [[link:articles/que-es-el-college-football|what college football is]] explains how the conferences work and why there is a Playoff. The rest of the week's games, in Spanish time, are in the [[link:agenda|schedule]].",
      },
    },
  ],
};
