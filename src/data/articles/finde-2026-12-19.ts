import type { Article } from "@/types";

const NFL = "[[src:espn-nfl-scoreboard-2026-week-15]] [[src:cbs-nfl-scoreboard-2026-week-15]]";
const BILLS = "[[src:espn-recap-bears-bills-2026]] [[src:cbs-recap-bears-bills-2026]]";
const CAR = "[[src:espn-recap-bengals-panthers-2026]] [[src:cbs-recap-bengals-panthers-2026]]";
const JAX = "[[src:espn-recap-jaguars-texans-2026]] [[src:cbs-recap-jaguars-texans-2026]]";
const DEN = "[[src:espn-recap-broncos-raiders-2026]] [[src:cbs-recap-broncos-raiders-2026]]";
const DET = "[[src:espn-recap-lions-vikings-2026]] [[src:cbs-recap-lions-vikings-2026]]";
const PICTURE = "[[src:nfl-playoff-picture-2026-week-15]] [[src:espn-playoff-standings-2026-week-15]]";

export const finde20261219: Article = {
  id: "finde-2026-12-19",
  slug: "resultados-nfl-jornada-15-bills-bears-dracs-copa-2026-12-19",
  title: {
    es: "Qué pasó este finde: los Bills frenan a los Bears, tres campeones de división en la NFL y la novena Copa de los Dracs",
    en: "What happened this weekend: the Bills stop the Bears, three NFL division titles and a ninth cup for the Dracs",
  },
  subtitle: {
    es: "Resultados de la jornada 15 de la NFL, la primera ronda del College Football Playoff y la final de la Copa de España.",
    en: "Results from NFL Week 15, the first round of the College Football Playoff and the Copa de España final.",
  },
  excerpt: {
    es: "Buffalo, Jacksonville y Carolina ya son campeones de división. Todos los marcadores de la jornada 15, a falta del Patriots–Chiefs del lunes, y lo que decidió los mejores partidos.",
    en: "Buffalo, Jacksonville and Carolina have won their divisions. Every Week 15 score, with Monday's Patriots–Chiefs still to come, and what decided the best games.",
  },
  seo: {
    title: {
      es: "Resultados NFL jornada 15 (2026): marcadores y campeones de división",
      en: "NFL Week 15 results (2026): scores and division winners",
    },
    description: {
      es: "Resultados de la jornada 15 de la NFL: Bills 34-28 Bears, Lions 27-24 Vikings, Panthers 45-20 Bengals, Broncos 31-30 Raiders y Jaguars 16-10 Texans. Todos los marcadores.",
      en: "NFL Week 15 results: Bills 34-28 Bears, Lions 27-24 Vikings, Panthers 45-20 Bengals, Broncos 31-30 Raiders and Jaguars 16-10 Texans. Every score.",
    },
  },
  heroImage: {
    url: "/images/nfl/ford-field-jets-lions-2026-commons.jpg",
    alt: {
      es: "El Ford Field de Detroit antes de un partido de la NFL, el 27 de septiembre de 2026. Imagen de archivo.",
      en: "Ford Field in Detroit before an NFL game on 27 September 2026. Archive image.",
    },
    width: 1600,
    height: 1200,
    photographer: "Michael Barera",
    source: "https://commons.wikimedia.org/wiki/File:New_York_Jets_vs._Detroit_Lions_2026_02_(Ford_Field).jpg",
    license: "CC BY-SA 4.0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "NCAA", "Resultados", "Jornada 15", "Bills", "Bears", "Panthers", "Jaguars", "Badalona Dracs", "2026"],
  relatedTeamIds: ["badalona-dracs", "mallorca-voltors"],
  relatedCompetitionIds: ["nfl", "ncaa-fbs", "copa-espana"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-21",
  readingTimeMinutes: 4,
  sourceIds: [
    "espn-nfl-scoreboard-2026-week-15", "cbs-nfl-scoreboard-2026-week-15",
    "espn-recap-bears-bills-2026", "cbs-recap-bears-bills-2026",
    "espn-recap-bengals-panthers-2026", "cbs-recap-bengals-panthers-2026", "cayotv-bengals-panthers-2026",
    "espn-recap-jaguars-texans-2026", "cbs-recap-jaguars-texans-2026",
    "espn-recap-broncos-raiders-2026", "cbs-recap-broncos-raiders-2026",
    "espn-recap-lions-vikings-2026", "cbs-recap-lions-vikings-2026",
    "nfl-playoff-picture-2026-week-15", "espn-playoff-standings-2026-week-15", "cbs-nfl-schedule-2026-week-15",
    "iowa-cfp-r1-2026", "tennessee-cfp-r1-2026", "boise-cfp-r1-2026", "texas-cfp-r1-2026",
    "texas-tech-cfp-r1-2026", "miami-cfp-r1-2026", "byu-cfp-indiana-2026", "indiana-cfp-byu-2026",
    "fefa-evento-final-copa-espana-2026", "bdn-final-copa-2026",
  ],
  content: [
    { type: "heading", level: 2, id: "bills-bears", text: { es: "Bills 34-28 Bears: Buffalo remonta y gana la AFC Este", en: "Bills 34-28 Bears: Buffalo come back and win the AFC East" } },
    { type: "score", teamA: "Buffalo Bills", scoreA: 34, teamB: "Chicago Bears", scoreB: 28, status: { es: "Final · 19-12-2026", en: "Final · 19 Dec 2026" } },
    {
      type: "paragraph",
      text: {
        es: `Se medían dos equipos con 11-2 y Chicago se puso 14-0. Josh Allen respondió con cuatro pases de touchdown y Buffalo cortó una racha de ocho victorias de los Bears. ${BILLS} Los Bills están 12-2, son campeones de la AFC Este y tienen el primer puesto de la conferencia. ${NFL} ${PICTURE}`,
        en: `Two 11-2 teams met and Chicago went 14-0 up. Josh Allen answered with four touchdown passes and Buffalo ended the Bears' eight-game winning streak. ${BILLS} The Bills are 12-2, AFC East champions and top of the conference. ${NFL} ${PICTURE}`,
      },
    },

    { type: "heading", level: 2, id: "divisiones", text: { es: "Panthers y Jaguars también ganan su división", en: "Panthers and Jaguars win their divisions too" } },
    {
      type: "paragraph",
      text: {
        es: `El partido gratis de la semana en CayoTV salió desigual: Carolina ganó 45-20 a los Bengals. [[src:cayotv-bengals-panthers-2026]] Bryce Young lanzó para 340 yardas y cuatro touchdowns, y Tetairoa McMillan sumó 171 yardas en cinco recepciones. Es la segunda NFC Sur seguida de los Panthers. ${CAR}`,
        en: `The week's free game in Spain, on CayoTV, was one-sided: Carolina beat the Bengals 45-20. [[src:cayotv-bengals-panthers-2026]] Bryce Young threw for 340 yards and four touchdowns, and Tetairoa McMillan had 171 yards on five catches. It is a second straight NFC South for the Panthers. ${CAR}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Jacksonville hizo lo mismo en la AFC Sur, con un 16-10 en Houston y sin su quarterback titular, Trevor Lawrence, de baja por una conmoción. Josh Hines-Allen le arrancó el balón a C.J. Stroud y lo devolvió 32 yardas; de ahí salió el único touchdown de los Jaguars. ${JAX}`,
        en: `Jacksonville did the same in the AFC South, winning 16-10 in Houston without starting quarterback Trevor Lawrence, out with a concussion. Josh Hines-Allen stripped C.J. Stroud and returned the ball 32 yards, which set up the Jaguars' only touchdown. ${JAX}`,
      },
    },

    { type: "heading", level: 2, id: "finales", text: { es: "Broncos y Lions ganan al final", en: "Late wins for the Broncos and Lions" } },
    {
      type: "list",
      items: [
        { es: `Broncos 31 — Raiders 30. Bo Nix recorrió 86 yardas en la última serie y encontró a Troy Franklin en la end zone a 40 segundos del final. ${DEN}`, en: `Broncos 31 — Raiders 30. Bo Nix drove 86 yards on the final series and found Troy Franklin in the end zone with 40 seconds left. ${DEN}` },
        { es: `Lions 27 — Vikings 24. D.J. Reed interceptó a Kirk Cousins en el último cuarto y devolvió el balón 32 yardas para el touchdown decisivo. Detroit iguala a Chicago con 11-3 en la NFC Norte. ${DET}`, en: `Lions 27 — Vikings 24. D.J. Reed intercepted Kirk Cousins in the fourth quarter and returned it 32 yards for the go-ahead touchdown. Detroit draw level with Chicago at 11-3 in the NFC North. ${DET}` },
      ],
    },

    { type: "heading", level: 2, id: "resultados", text: { es: "Todos los resultados de la jornada 15", en: "Every Week 15 result" } },
    {
      type: "paragraph",
      text: {
        es: `Entre paréntesis, el balance de cada equipo tras el partido. ${NFL}`,
        en: `Each team's record after the game is in brackets. ${NFL}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "49ers (13-1) 31 — Chargers (2-12) 21", en: "49ers (13-1) 31 — Chargers (2-12) 21" },
        { es: "Seahawks (9-5) 25 — Eagles (4-10) 17", en: "Seahawks (9-5) 25 — Eagles (4-10) 17" },
        { es: "Bills (12-2) 34 — Bears (11-3) 28", en: "Bills (12-2) 34 — Bears (11-3) 28" },
        { es: "Packers (8-6) 28 — Dolphins (1-13) 7", en: "Packers (8-6) 28 — Dolphins (1-13) 7" },
        { es: "Titans (3-11) 20 — Colts (4-10) 14", en: "Titans (3-11) 20 — Colts (4-10) 14" },
        { es: "Giants (8-5-1) 21 — Browns (8-6) 13", en: "Giants (8-5-1) 21 — Browns (8-6) 13" },
        { es: "Ravens (4-9-1) 13 — Steelers (8-5-1) 13, empate tras la prórroga", en: "Ravens (4-9-1) 13 — Steelers (8-5-1) 13, a tie after overtime" },
        { es: "Saints (4-10) 32 — Buccaneers (5-9) 20", en: "Saints (4-10) 32 — Buccaneers (5-9) 20" },
        { es: "Falcons (4-10) 22 — Commanders (6-7-1) 21", en: "Falcons (4-10) 22 — Commanders (6-7-1) 21" },
        { es: "Panthers (8-6) 45 — Bengals (9-5) 20", en: "Panthers (8-6) 45 — Bengals (9-5) 20" },
        { es: "Jaguars (10-4) 16 — Texans (5-9) 10", en: "Jaguars (10-4) 16 — Texans (5-9) 10" },
        { es: "Jets (5-9) 35 — Cardinals (4-10) 14", en: "Jets (5-9) 35 — Cardinals (4-10) 14" },
        { es: "Broncos (11-3) 31 — Raiders (5-9) 30", en: "Broncos (11-3) 31 — Raiders (5-9) 30" },
        { es: "Rams (8-6) 30 — Cowboys (5-9) 23", en: "Rams (8-6) 30 — Cowboys (5-9) 23" },
        { es: "Lions (11-3) 27 — Vikings (10-4) 24", en: "Lions (11-3) 27 — Vikings (10-4) 24" },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Falta el Patriots–Chiefs, que empieza el martes 22 a las 02:15, hora peninsular. [[src:cbs-nfl-schedule-2026-week-15]] Quién estaría hoy dentro está en [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|la guía de los playoffs]], y lo siguiente, en [[link:articles/nfl-navidad-2026-partidos-horarios-donde-ver-espana|los partidos de Navidad]].",
        en: "Patriots–Chiefs is still to come: it kicks off on Tuesday 22 at 02:15 mainland Spain time. [[src:cbs-nfl-schedule-2026-week-15]] Who would be in today is in [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|our playoff guide]], and what comes next is in [[link:articles/nfl-navidad-2026-partidos-horarios-donde-ver-espana|the Christmas games]].",
      },
    },

    { type: "heading", level: 2, id: "cfp", text: { es: "College Football Playoff: ya hay cuartos", en: "College Football Playoff: the quarterfinals are set" } },
    {
      type: "list",
      items: [
        { es: "BYU 31 — Indiana 21. Cae el vigente campeón nacional. [[src:byu-cfp-indiana-2026]] [[src:indiana-cfp-byu-2026]]", en: "BYU 31 — Indiana 21. The defending national champions are out. [[src:byu-cfp-indiana-2026]] [[src:indiana-cfp-byu-2026]]" },
        { es: "Iowa 25 — Tennessee 24. [[src:iowa-cfp-r1-2026]] [[src:tennessee-cfp-r1-2026]]", en: "Iowa 25 — Tennessee 24. [[src:iowa-cfp-r1-2026]] [[src:tennessee-cfp-r1-2026]]" },
        { es: "Texas 44 — Boise State 18. [[src:texas-cfp-r1-2026]] [[src:boise-cfp-r1-2026]]", en: "Texas 44 — Boise State 18. [[src:texas-cfp-r1-2026]] [[src:boise-cfp-r1-2026]]" },
        { es: "Miami 35 — Texas Tech 33, tras dos prórrogas. [[src:miami-cfp-r1-2026]] [[src:texas-tech-cfp-r1-2026]]", en: "Miami 35 — Texas Tech 33, after two overtimes. [[src:miami-cfp-r1-2026]] [[src:texas-tech-cfp-r1-2026]]" },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Los cruces de cuartos y sus horas en España están en [[link:articles/college-football-playoff-2026-cuadro-fechas-horarios-espana|el cuadro del Playoff]].",
        en: "The quarterfinal matchups and their times in Spain are in [[link:articles/college-football-playoff-2026-cuadro-fechas-horarios-espana|the Playoff bracket]].",
      },
    },

    { type: "heading", level: 2, id: "espana", text: { es: "España: los Dracs ganan la Copa", en: "Spain: the Dracs win the cup" } },
    {
      type: "paragraph",
      text: {
        es: "Badalona Dracs ganó 41-13 a Mallorca Voltors en la final de la Copa de España. [[src:fefa-evento-final-copa-espana-2026]] [[src:bdn-final-copa-2026]] Lo contamos en [[link:articles/badalona-dracs-mallorca-voltors-final-copa-espana-2026|la crónica de la final]].",
        en: "Badalona Dracs beat Mallorca Voltors 41-13 in the Copa de España final. [[src:fefa-evento-final-copa-espana-2026]] [[src:bdn-final-copa-2026]] The full story is in [[link:articles/badalona-dracs-mallorca-voltors-final-copa-espana-2026|our match report]].",
      },
    },
  ],
};
