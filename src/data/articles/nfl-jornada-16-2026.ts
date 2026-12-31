import type { Article } from "@/types";

const NFL = "[[src:espn-nfl-scoreboard-2026-week-16]] [[src:fox-nfl-scores-2026-week-16]]";
const XMAS = "[[src:nfl-navidad-claves-2026]]";
const SUN = "[[src:nfl-domingo-claves-2026-week-16]]";
const NEXT = "[[src:nfl-escenarios-2026-week-17]]";
const PICTURE = "[[src:nfl-playoff-picture-2026-12-31]]";
const BUF = `[[src:espn-recap-bills-broncos-2026]] ${XMAS}`;
const CHI = `[[src:espn-recap-packers-bears-2026]]`;
const DET = "[[src:espn-recap-giants-lions-2026]] [[src:nfl-st-brown-giants-2026]]";
const KC = "[[src:espn-recap-49ers-chiefs-2026]]";
const NYJ = `[[src:espn-recap-patriots-jets-2026]] ${SUN}`;
const BAL = `[[src:espn-recap-browns-ravens-2026]] ${SUN}`;
const JAX = "[[src:espn-recap-jaguars-cowboys-2026]]";
const WAS = "[[src:espn-recap-commanders-vikings-2026]]";

export const nflJornada162026: Article = {
  id: "nfl-jornada-16-2026",
  slug: "resultados-nfl-jornada-16-2026",
  title: {
    es: "Resultados de la jornada 16 de la NFL: Allen gana en Denver al final y los Jets humillan a los Patriots",
    en: "NFL Week 16 results: Allen wins it late in Denver and the Jets rout the Patriots",
  },
  subtitle: {
    es: "Los 16 marcadores, lo que decidió los mejores partidos y lo que se juega cada equipo en la jornada 17.",
    en: "All 16 scores, what decided the best games and what each team is playing for in Week 17.",
  },
  excerpt: {
    es: "Buffalo se queda a un paso del número 1 de la AFC, los Chiefs frenan a los 49ers y Bears y Lions se jugarán la división el domingo.",
    en: "Buffalo are one step from the AFC's No. 1 seed, the Chiefs stop the 49ers, and the Bears and Lions will play for their division on Sunday.",
  },
  seo: {
    title: { es: "Resultados NFL jornada 16 (2026)", en: "NFL Week 16 results (2026)" },
    description: {
      es: "Todos los resultados de la jornada 16 de la NFL: Bills 24-20 Broncos, Jets 34-0 Patriots, Chiefs 20-9 49ers, Lions 17-10 Giants. Balances y claves de la 17.",
      en: "Every NFL Week 16 result: Bills 24-20 Broncos, Jets 34-0 Patriots, Chiefs 20-9 49ers, Lions 17-10 Giants. Records and what is at stake in Week 17.",
    },
  },
  heroImage: {
    url: "/images/nfl/empower-field-seahawks-broncos-2026-commons.jpg",
    alt: {
      es: "El Empower Field at Mile High de Denver, lleno durante el Seahawks–Broncos del 15 de octubre de 2026. Imagen de archivo.",
      en: "A full Empower Field at Mile High in Denver during Seahawks–Broncos on 15 October 2026. Archive image.",
    },
    width: 1600,
    height: 1200,
    photographer: "MhcL947",
    source: "https://commons.wikimedia.org/wiki/File:EmpowerFieldAtMileHigh_2026_SEA@DEN.jpg",
    license: "CC BY-SA 4.0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "Resultados", "Jornada 16", "Bills", "Broncos", "Bears", "Lions", "Chiefs", "Jets", "2026"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["nfl"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-31",
  readingTimeMinutes: 4,
  sourceIds: [
    "espn-nfl-scoreboard-2026-week-16", "fox-nfl-scores-2026-week-16",
    "espn-recap-bills-broncos-2026", "nfl-navidad-claves-2026", "espn-recap-packers-bears-2026",
    "espn-recap-giants-lions-2026", "nfl-st-brown-giants-2026", "espn-recap-49ers-chiefs-2026",
    "espn-recap-patriots-jets-2026", "nfl-domingo-claves-2026-week-16", "espn-recap-browns-ravens-2026",
    "espn-recap-jaguars-cowboys-2026", "espn-recap-commanders-vikings-2026",
    "nfl-playoff-picture-2026-12-31", "nfl-escenarios-2026-week-17",
    "espn-nfl-schedule-2026-week-17", "cbs-nfl-schedule-2026-week-17",
  ],
  content: [
    { type: "heading", level: 2, id: "bills-broncos", text: { es: "Bills 24-20 Broncos: 46 yardas para acariciar el número 1", en: "Bills 24-20 Broncos: 46 yards to close in on the No. 1 seed" } },
    { type: "score", teamA: "Buffalo Bills", scoreA: 24, teamB: "Denver Broncos", scoreB: 20, status: { es: "Final · 25-12-2026", en: "Final · 25 Dec 2026" } },
    {
      type: "paragraph",
      text: {
        es: `Denver se puso 20-17 a 90 segundos del final. Josh Allen tardó 20 en contestar: pase de 46 yardas a DJ Moore y touchdown, con 1:10 por jugar. Los Broncos aún llegaron a campo rival, pero Pat Bryant, que sumaba 131 yardas, perdió el balón. Se acaba así su racha de 18 victorias seguidas en partidos resueltos por una sola anotación, récord de la NFL. ${BUF}`,
        en: `Denver went 20-17 up with 90 seconds left. Josh Allen needed 20 of them to answer: a 46-yard touchdown pass to DJ Moore, with 1:10 to play. The Broncos still reached Buffalo territory, but Pat Bryant, who had 131 yards, fumbled. It ends their run of 18 straight wins in one-score games, an NFL record. ${BUF}`,
      },
    },

    { type: "heading", level: 2, id: "bears-lions", text: { es: "Bears y Lions ganan y se jugarán la división", en: "Bears and Lions win and will play for the division" } },
    {
      type: "list",
      items: [
        { es: `Bears 21 — Packers 19. D'Andre Swift anotó dos touchdowns de carrera en la segunda parte. La victoria mete en los playoffs a Chicago y, de rebote, a Detroit. ${CHI}`, en: `Bears 21 — Packers 19. D'Andre Swift ran in two second-half touchdowns. The win put Chicago in the playoffs and, as a result, Detroit too. ${CHI}` },
        { es: `Lions 17 — Giants 10. Jahmyr Gibbs anotó los dos touchdowns de Detroit y Amon-Ra St. Brown sumó 104 yardas con una costilla rota. ${DET}`, en: `Lions 17 — Giants 10. Jahmyr Gibbs scored both Detroit touchdowns and Amon-Ra St. Brown had 104 yards with a broken rib. ${DET}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Los dos están 12-3 y se enfrentan el domingo 3 de enero en Chicago: quien gane es campeón de la NFC Norte. ${NEXT}`,
        en: `Both are 12-3 and meet in Chicago on Sunday 3 January: the winner takes the NFC North. ${NEXT}`,
      },
    },

    { type: "heading", level: 2, id: "sorpresas", text: { es: "Los Jets dejan a cero a los Patriots y los Chiefs frenan a los 49ers", en: "The Jets blank the Patriots and the Chiefs stop the 49ers" } },
    {
      type: "paragraph",
      text: {
        es: `Jets 34 — Patriots 0. Geno Smith se lesionó la rodilla al principio y el rookie Cade Klubnik lanzó dos pases de touchdown. Nueva York ganó 450 yardas y Nueva Inglaterra, 97. Los Jets no dejaban a cero a su rival de división desde 1993. ${NYJ}`,
        en: `Jets 34 — Patriots 0. Geno Smith hurt his knee early on and rookie Cade Klubnik threw two touchdown passes. New York gained 450 yards and New England 97. The Jets had not shut out their division rivals since 1993. ${NYJ}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Chiefs 20 — 49ers 9. Patrick Mahomes lanzó dos pases de touchdown y Kansas City dejó en 221 yardas al ataque que más puntos anotaba de la liga. Brock Purdy perdió tres balones el día de su cumpleaños. ${KC}`,
        en: `Chiefs 20 — 49ers 9. Patrick Mahomes threw two touchdown passes and Kansas City held the league's highest-scoring offense to 221 yards. Brock Purdy turned the ball over three times on his birthday. ${KC}`,
      },
    },

    { type: "heading", level: 2, id: "otros", text: { es: "Otros tres partidos con historia", en: "Three more worth knowing about" } },
    {
      type: "list",
      items: [
        { es: `Ravens 23 — Browns 20, en la prórroga. Baltimore dejó escapar 14 puntos de ventaja en los últimos 2:12, pero Tyler Loop acertó desde 44 yardas a seis segundos del final del tiempo extra. Los Ravens llevaban nueve partidos sin ganar. ${BAL}`, en: `Ravens 23 — Browns 20, in overtime. Baltimore let a 14-point lead slip in the last 2:12, but Tyler Loop hit from 44 yards with six seconds of the extra period left. The Ravens had gone nine games without a win. ${BAL}` },
        { es: `Jaguars 30 — Cowboys 24. Trevor Lawrence volvió tras una conmoción con dos pases de touchdown y Cam Little metió tres field goals de 50 yardas o más. ${JAX}`, en: `Jaguars 30 — Cowboys 24. Trevor Lawrence returned from a concussion with two touchdown passes and Cam Little kicked three field goals of 50 yards or more. ${JAX}` },
        { es: `Commanders 17 — Vikings 10. Washington remontó un 0-10 e interceptó a Kirk Cousins en la línea de gol. Minnesota tendrá que esperar para clasificarse. ${WAS}`, en: `Commanders 17 — Vikings 10. Washington came back from 0-10 and intercepted Kirk Cousins at the goal line. Minnesota will have to wait to qualify. ${WAS}` },
      ],
    },

    { type: "heading", level: 2, id: "resultados", text: { es: "Todos los resultados de la jornada 16", en: "Every Week 16 result" } },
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
        { es: "Texans (6-9) 17 — Eagles (4-11) 13", en: "Texans (6-9) 17 — Eagles (4-11) 13" },
        { es: "Bears (12-3) 21 — Packers (8-7) 19", en: "Bears (12-3) 21 — Packers (8-7) 19" },
        { es: "Bills (13-2) 24 — Broncos (11-4) 20", en: "Bills (13-2) 24 — Broncos (11-4) 20" },
        { es: "Seahawks (10-5) 20 — Rams (8-7) 13", en: "Seahawks (10-5) 20 — Rams (8-7) 13" },
        { es: "Bengals (10-5) 41 — Colts (4-11) 23", en: "Bengals (10-5) 41 — Colts (4-11) 23" },
        { es: "Commanders (7-7-1) 17 — Vikings (10-5) 10", en: "Commanders (7-7-1) 17 — Vikings (10-5) 10" },
        { es: "Buccaneers (6-9) 26 — Falcons (4-11) 9", en: "Buccaneers (6-9) 26 — Falcons (4-11) 9" },
        { es: "Chargers (3-12) 22 — Dolphins (1-14) 20", en: "Chargers (3-12) 22 — Dolphins (1-14) 20" },
        { es: "Saints (5-10) 41 — Cardinals (4-11) 16", en: "Saints (5-10) 41 — Cardinals (4-11) 16" },
        { es: "Jets (6-9) 34 — Patriots (8-7) 0", en: "Jets (6-9) 34 — Patriots (8-7) 0" },
        { es: "Panthers (9-6) 16 — Steelers (8-6-1) 6", en: "Panthers (9-6) 16 — Steelers (8-6-1) 6" },
        { es: "Ravens (5-9-1) 23 — Browns (8-7) 20, en la prórroga", en: "Ravens (5-9-1) 23 — Browns (8-7) 20, in overtime" },
        { es: "Raiders (6-9) 16 — Titans (3-12) 10", en: "Raiders (6-9) 16 — Titans (3-12) 10" },
        { es: "Chiefs (10-5) 20 — 49ers (13-2) 9", en: "Chiefs (10-5) 20 — 49ers (13-2) 9" },
        { es: "Jaguars (11-4) 30 — Cowboys (5-10) 24", en: "Jaguars (11-4) 30 — Cowboys (5-10) 24" },
        { es: "Lions (12-3) 17 — Giants (8-6-1) 10", en: "Lions (12-3) 17 — Giants (8-6-1) 10" },
      ],
    },

    { type: "heading", level: 2, id: "jornada-17", text: { es: "Qué se decide en la jornada 17", en: "What Week 17 can settle" } },
    {
      type: "paragraph",
      text: {
        es: `Ya hay siete clasificados: Bills, Broncos, Jaguars, 49ers, Bears, Panthers y Lions. ${PICTURE} Estos son los casos más claros, según la NFL. ${NEXT} Las horas son peninsulares. [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]`,
        en: `Seven teams are already in: the Bills, Broncos, Jaguars, 49ers, Bears, Panthers and Lions. ${PICTURE} These are the clearest cases, according to the NFL. ${NEXT} Times are mainland Spain. [[src:espn-nfl-schedule-2026-week-17]] [[src:cbs-nfl-schedule-2026-week-17]]`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Ravens–Bengals, viernes 1 de enero a las 02:15 (Nochevieja): si gana Cincinnati, es campeón de la AFC Norte.", en: "Ravens at Bengals, Friday 1 January at 02:15 (New Year's Eve night): a Cincinnati win makes them AFC North champions." },
        { es: "Bills–Dolphins, domingo 3 a las 19:00: a Buffalo le vale ganar o empatar para asegurarse el número 1 de la AFC y el descanso.", en: "Bills at Dolphins, Sunday 3 at 19:00: a win or a tie gives Buffalo the AFC's No. 1 seed and the bye." },
        { es: "Lions–Bears, domingo 3 a las 22:25: el ganador se lleva la NFC Norte.", en: "Lions at Bears, Sunday 3 at 22:25: the winner takes the NFC North." },
        { es: "Vikings–Jets y Seahawks–Panthers, domingo 3 a las 19:00: Minnesota y Seattle se clasifican si ganan o empatan.", en: "Vikings at Jets and Seahawks at Panthers, Sunday 3 at 19:00: Minnesota and Seattle qualify with a win or a tie." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "La clasificación completa y las fechas de cada ronda están en [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|la guía de los playoffs]]. Qué partidos se pueden ver gratis, en [[link:nflToday|NFL hoy]], y las plataformas, en [[link:articles/donde-ver-nfl-espana-2026|dónde ver la NFL en España]].",
        en: "The full picture and the dates of each round are in [[link:articles/playoffs-nfl-2027-calendario-fechas-horarios-espana|our playoff guide]]. Which games are free to watch is in [[link:nflToday|NFL today]], and the platforms are in [[link:articles/donde-ver-nfl-espana-2026|where to watch the NFL in Spain]].",
      },
    },
  ],
};
