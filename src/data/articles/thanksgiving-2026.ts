import type { Article } from "@/types";

const NFL = "[[src:espn-nfl-scoreboard-2026-week-12]] [[src:cbs-nfl-scoreboard-2026-week-12]]";
const NCAA = "[[src:espn-cfb-scoreboard-2026-week-13]] [[src:cbs-cfb-scoreboard-2026-week-13]]";
const BEARS = "[[src:espn-recap-bears-lions-2026]] [[src:cbs-recap-bears-lions-2026]]";
const EAGLES = "[[src:espn-recap-eagles-cowboys-2026]] [[src:cbs-recap-eagles-cowboys-2026]]";
const BILLS = "[[src:espn-recap-chiefs-bills-2026]] [[src:cbs-recap-chiefs-bills-2026]]";
const STEELERS = "[[src:espn-recap-broncos-steelers-2026]] [[src:cbs-recap-broncos-steelers-2026]]";
const UTAH = "[[src:utah-west-virginia-2026-recap]] [[src:espn-recap-west-virginia-utah-2026]]";
const AP = "[[src:espn-cfb-rankings-week13-2026]]";
const TEXAS = "[[src:texas-texas-am-2026-recap]] [[src:espn-recap-texas-texas-am-2026]]";

export const thanksgiving2026: Article = {
  id: "thanksgiving-2026",
  slug: "thanksgiving-2026-nfl-bears-eagles-bills-utah-texas",
  title: {
    es: "Acción de Gracias 2026: tres partidos de la NFL decididos en los últimos tres segundos, Utah acaba 12-0 y Texas jugará la final de la SEC",
    en: "Thanksgiving 2026: three NFL games decided in the last three seconds, Utah finish 12-0 and Texas reach the SEC title game",
  },
  subtitle: {
    es: "Bears 39-35 Lions, Eagles 39-38 Cowboys y Bills 13-10 Chiefs, los tres con la anotación ganadora a tres segundos o menos del final. El viernes, Utah completa la temporada regular invicta y Texas gana 16-6 en Texas A&M.",
    en: "Bears 39-35 Lions, Eagles 39-38 Cowboys and Bills 13-10 Chiefs, all three with the winning score coming with three seconds or fewer left. On Friday, Utah complete an unbeaten regular season and Texas win 16-6 at Texas A&M.",
  },
  excerpt: {
    es: "El jueves 26 y el viernes 27 de noviembre, partido a partido: los cuatro de la NFL y los universitarios con equipos del Top 25. Marcadores contrastados en ESPN y CBS.",
    en: "Thursday 26 and Friday 27 November, game by game: the four NFL games and the college games involving Top 25 teams. Scores confirmed on ESPN and CBS.",
  },
  seo: {
    title: {
      es: "Thanksgiving 2026: resultados de la NFL y del college football",
      en: "Thanksgiving 2026: NFL and college football results",
    },
    description: {
      es: "Bears 39-35 Lions, Eagles 39-38 Cowboys, Bills 13-10 Chiefs, Steelers 27-5 Broncos, Utah 52-28 West Virginia y Texas 16-6 Texas A&M. Todo Acción de Gracias, con fuentes.",
      en: "Bears 39-35 Lions, Eagles 39-38 Cowboys, Bills 13-10 Chiefs, Steelers 27-5 Broncos, Utah 52-28 West Virginia and Texas 16-6 Texas A&M. All of Thanksgiving, with sources.",
    },
  },
  heroImage: {
    url: "/images/nfl/ford-field-jets-lions-2026-commons.jpg",
    alt: {
      es: "El Ford Field de Detroit antes del partido entre los Jets y los Lions del 27 de septiembre de 2026. Imagen de archivo.",
      en: "Ford Field in Detroit before the Jets–Lions game on 27 September 2026. Archive image.",
    },
    width: 1600,
    height: 1200,
    photographer: "Michael Barera",
    source: "https://commons.wikimedia.org/wiki/File:New_York_Jets_vs._Detroit_Lions_2026_02_(Ford_Field).jpg",
    license: "CC BY-SA 4.0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "NCAA", "Resultados", "Thanksgiving", "Bears", "Eagles", "Bills", "Utah", "Texas", "2026"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["nfl", "ncaa-fbs"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-11-28",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-11-28",
  readingTimeMinutes: 4,
  sourceIds: [
    "espn-nfl-scoreboard-2026-week-12", "cbs-nfl-scoreboard-2026-week-12",
    "espn-recap-bears-lions-2026", "cbs-recap-bears-lions-2026",
    "espn-recap-eagles-cowboys-2026", "cbs-recap-eagles-cowboys-2026",
    "espn-recap-chiefs-bills-2026", "cbs-recap-chiefs-bills-2026",
    "espn-recap-broncos-steelers-2026", "cbs-recap-broncos-steelers-2026",
    "espn-cfb-scoreboard-2026-week-13", "cbs-cfb-scoreboard-2026-week-13",
    "utah-west-virginia-2026-recap", "espn-recap-west-virginia-utah-2026",
    "texas-texas-am-2026-recap", "espn-recap-texas-texas-am-2026",
    "espn-recap-tcu-texas-tech-2026", "espn-cfb-rankings-week13-2026",
  ],
  content: [
    {
      type: "paragraph",
      text: {
        es: "Los tres partidos de la NFL del jueves de Acción de Gracias se decidieron con la última anotación, a tres segundos o menos del final: un pase de touchdown en Detroit y dos field goals de más de 55 yardas en Dallas y Buffalo. En el fútbol universitario, Utah cerró la temporada regular sin perder y Texas se clasificó para la final de su conferencia.",
        en: "All three NFL games on Thanksgiving Thursday were decided by the final score, with three seconds or fewer left: a touchdown pass in Detroit and two field goals of more than 55 yards in Dallas and Buffalo. In college football, Utah finished the regular season unbeaten and Texas reached their conference title game.",
      },
    },

    {
      type: "heading",
      level: 2,
      id: "bears-lions",
      text: { es: "Bears 39-35 Lions: la primera ventaja, a tres segundos del final", en: "Bears 39-35 Lions: a first lead with three seconds left" },
    },
    { type: "score", teamA: "Chicago Bears", scoreA: 39, teamB: "Detroit Lions", scoreB: 35, status: { es: "Final", en: "Final" } },
    {
      type: "paragraph",
      text: {
        es: `Chicago no fue por delante en todo el partido hasta la última jugada ofensiva. Jahmyr Gibbs había puesto el 35-24 para Detroit con una carrera de 70 yardas a 8:20 del final, y los Bears remontaron los 11 puntos: Caleb Williams encontró a Rome Odunze en un pase de 6 yardas a tres segundos del final, y la jugada se mantuvo tras la revisión. Williams completó 30 de 44 pases para 345 yardas y dos touchdowns. Gibbs acabó con 205 yardas y tres touchdowns en 21 carreras. ${BEARS}`,
        en: `Chicago did not lead at any point until their final offensive play. Jahmyr Gibbs had made it 35-24 to Detroit with a 70-yard run with 8:20 left, and the Bears wiped out the 11-point deficit: Caleb Williams found Rome Odunze on a 6-yard pass with three seconds to go, and the play stood after review. Williams completed 30 of 44 passes for 345 yards and two touchdowns. Gibbs finished with 205 yards and three touchdowns on 21 carries. ${BEARS}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los dos equipos llegaban empatados al frente de la NFC Norte. Los Bears se ponen 9-2 y los Lions se quedan 8-3. ${NFL}`,
        en: `The two teams came in tied at the top of the NFC North. The Bears move to 9-2 and the Lions drop to 8-3. ${NFL}`,
      },
    },

    {
      type: "heading",
      level: 2,
      id: "eagles-cowboys",
      text: { es: "Eagles 39-38 Cowboys: de 31-10 abajo a un field goal de 59 yardas", en: "Eagles 39-38 Cowboys: from 31-10 down to a 59-yard field goal" },
    },
    { type: "score", teamA: "Philadelphia Eagles", scoreA: 39, teamB: "Dallas Cowboys", scoreB: 38, status: { es: "Final", en: "Final" } },
    {
      type: "paragraph",
      text: {
        es: `Dallas ganaba 31-10 en el tercer cuarto y no fue por detrás hasta la última patada. Los Eagles anotaron 22 puntos en el último cuarto, incluido un despeje bloqueado que Kenny Moore II devolvió para touchdown, y Jake Elliott convirtió un field goal de 59 yardas a dos segundos del final. Joe Milton lanzó para 331 yardas y tres touchdowns, con una intercepción, y DeVonta Smith atrapó 11 pases para 200 yardas y dos touchdowns. ${EAGLES}`,
        en: `Dallas led 31-10 in the third quarter and did not trail until the final kick. The Eagles scored 22 points in the fourth quarter, including a blocked punt that Kenny Moore II returned for a touchdown, and Jake Elliott made a 59-yard field goal with two seconds left. Joe Milton threw for 331 yards and three touchdowns, with one interception, and DeVonta Smith caught 11 passes for 200 yards and two touchdowns. ${EAGLES}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los Eagles van 4-7 y los Cowboys, 5-7. ${NFL}`,
        en: `The Eagles are 4-7 and the Cowboys 5-7. ${NFL}`,
      },
    },

    {
      type: "heading",
      level: 2,
      id: "bills-chiefs",
      text: { es: "Bills 13-10 Chiefs: Bass, de 54 y de 57 yardas", en: "Bills 13-10 Chiefs: Bass from 54 and from 57 yards" },
    },
    { type: "score", teamA: "Buffalo Bills", scoreA: 13, teamB: "Kansas City Chiefs", scoreB: 10, status: { es: "Final", en: "Final" } },
    {
      type: "paragraph",
      text: {
        es: `El tercer partido, ya de madrugada en España, fue el contrario de los dos anteriores: 23 puntos en total. Tyler Bass empató con un field goal de 54 yardas a 11:58 del final y ganó el partido con otro de 57 al acabarse el tiempo. James Cook corrió 32 veces para 117 yardas y el único touchdown de Buffalo; Josh Allen completó 10 de 21 pases para 81 yardas, con dos intercepciones. ${BILLS}`,
        en: `The third game, in the early hours in Spain, was the opposite of the first two: 23 points in total. Tyler Bass tied it with a 54-yard field goal with 11:58 left and won it with a 57-yarder as time expired. James Cook ran 32 times for 117 yards and Buffalo's only touchdown; Josh Allen completed 10 of 21 passes for 81 yards, with two interceptions. ${BILLS}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los Bills se ponen 10-1. Los Chiefs se quedan 8-3. ${NFL}`,
        en: `The Bills move to 10-1. The Chiefs drop to 8-3. ${NFL}`,
      },
    },

    {
      type: "heading",
      level: 2,
      id: "steelers-broncos",
      text: { es: "Viernes: Steelers 27-5 Broncos", en: "Friday: Steelers 27-5 Broncos" },
    },
    {
      type: "paragraph",
      text: {
        es: `El partido del viernes no tuvo final apretado. La defensa de Pittsburgh anotó dos touchdowns en la primera parte: T. J. Watt recuperó en la zona de anotación un balón suelto de Bo Nix y Jalen Ramsey devolvió una intercepción 36 yardas. Los Steelers van 7-4; los Broncos, 8-3, siguen empatados con los Chiefs en la AFC Oeste. ${STEELERS} ${NFL}`,
        en: `Friday's game had no tight finish. Pittsburgh's defence scored two touchdowns in the first half: T. J. Watt recovered a Bo Nix fumble in the end zone and Jalen Ramsey returned an interception 36 yards. The Steelers are 7-4; the Broncos, 8-3, remain tied with the Chiefs in the AFC West. ${STEELERS} ${NFL}`,
      },
    },

    {
      type: "heading",
      level: 2,
      id: "college",
      text: { es: "College: Utah, 12-0, y las dos primeras finales de conferencia", en: "College: Utah 12-0, and the first two conference title games" },
    },
    {
      type: "paragraph",
      text: {
        es: `Utah ganó 52-28 a West Virginia y completa la temporada regular con 12-0. Es el único equipo invicto de la FBS y encadena 18 victorias, la racha más larga del país. Devon Dampier completó 17 de 21 pases para 393 yardas y cinco touchdowns. ${UTAH} ${NCAA}`,
        en: `Utah beat West Virginia 52-28 and complete the regular season at 12-0. They are the only unbeaten team in FBS and have won 18 in a row, the longest streak in the country. Devon Dampier completed 17 of 21 passes for 393 yards and five touchdowns. ${UTAH} ${NCAA}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Su rival en la final de la Big 12, el 4 de diciembre en Arlington, será Texas Tech, que el jueves ganó 48-27 a TCU después de ir 10-0 abajo: anotó 41 puntos seguidos, con tres touchdowns en 1:15 antes del descanso. Los Red Raiders, n.º 9 de AP, van 11-1. [[src:espn-recap-tcu-texas-tech-2026]] [[src:utah-west-virginia-2026-recap]] ${NCAA} ${AP}`,
        en: `Their opponent in the Big 12 Championship, on 4 December in Arlington, will be Texas Tech, who on Thursday beat TCU 48-27 after trailing 10-0: they scored 41 straight points, with three touchdowns in 1:15 before half-time. The Red Raiders, No. 9 in the AP poll, are 11-1. [[src:espn-recap-tcu-texas-tech-2026]] [[src:utah-west-virginia-2026-recap]] ${NCAA} ${AP}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Texas, n.º 5 de AP, ganó 16-6 en Texas A&M sin ir nunca por detrás: tres field goals de Gianni Spetic, de 54, 33 y 42 yardas, y un pase de touchdown de Arch Manning a Cam Coleman. Con 10-2, los Longhorns jugarán la final de la SEC contra Georgia el 5 de diciembre en Atlanta. ${TEXAS} ${NCAA} ${AP}`,
        en: `Texas, No. 5 in the AP poll, won 16-6 at Texas A&M without ever trailing: three Gianni Spetic field goals, from 54, 33 and 42 yards, and an Arch Manning touchdown pass to Cam Coleman. At 10-2, the Longhorns will play the SEC Championship Game against Georgia on 5 December in Atlanta. ${TEXAS} ${NCAA} ${AP}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los otros tres equipos del Top 25 de AP que jugaron el viernes también ganaron. ${NCAA} ${AP}`,
        en: `The other three AP Top 25 teams in action on Friday also won. ${NCAA} ${AP}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Iowa 31 — Nebraska 7. Iowa, 10-2.", en: "Iowa 31 — Nebraska 7. Iowa, 10-2." },
        { es: "Florida 26 — Florida State 10. Florida, 8-4.", en: "Florida 26 — Florida State 10. Florida, 8-4." },
        { es: "Ole Miss 41 — Mississippi State 17. Ole Miss, 8-4.", en: "Ole Miss 41 — Mississippi State 17. Ole Miss, 8-4." },
      ],
    },

    {
      type: "heading",
      level: 2,
      id: "que-viene",
      text: { es: "Lo que viene", en: "What's next" },
    },
    {
      type: "paragraph",
      text: {
        es: "El sábado 28 se juega el resto de la semana de rivalidades, con Michigan en Ohio State y Georgia Tech en Georgia, y el domingo 29 sigue la jornada 12 de la NFL. Los horarios en hora de España están en la [[link:agenda|agenda]].",
        en: "Saturday 28 brings the rest of rivalry week, with Michigan at Ohio State and Georgia Tech at Georgia, and NFL Week 12 continues on Sunday 29. Kick-off times in Spanish time are in the [[link:agenda|agenda]].",
      },
    },
  ],
};
