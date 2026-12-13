import type { Article } from "@/types";

const PARTIDO = "[[src:espn-army-navy-2026-partido]]";
const STATS = "[[src:espn-army-navy-2026-estadisticas]]";
const AP = "[[src:ap-army-navy-2026-cronica]]";
const SERIE = "[[src:navysports-army-navy-serie-2026]]";

export const armyGanaANavy2026: Article = {
  id: "army-gana-a-navy-27-24-2026",
  slug: "army-gana-a-navy-27-24-2026",
  title: {
    es: "Army gana 27-24 a Navy con diez puntos en el último cuarto",
    en: "Army beat Navy 27-24 with ten points in the fourth quarter",
  },
  subtitle: {
    es: "Navy mandaba 24-17 al empezar el último cuarto del 127.º Army–Navy Game. Un pase de touchdown de Cale Hellums y un field goal de Dawson Jones le dieron la vuelta.",
    en: "Navy led 24-17 going into the fourth quarter of the 127th Army–Navy Game. A Cale Hellums touchdown pass and a Dawson Jones field goal turned it around.",
  },
  excerpt: {
    es: "Army derrotó a Navy por primera vez desde 2023 en un partido con cinco pases de touchdown. Bryson Luter corrió para 188 yardas y Navy termina su temporada con 5-7.",
    en: "Army beat Navy for the first time since 2023 in a game with five touchdown passes. Bryson Luter ran for 188 yards and Navy end their season at 5-7.",
  },
  seo: {
    title: {
      es: "Army 27-24 Navy: crónica del Army–Navy Game 2026",
      en: "Army 27-24 Navy: 2026 Army–Navy Game report",
    },
    description: {
      es: "Army remonta en el último cuarto y gana 27-24 a Navy en el MetLife Stadium. Resultado, anotaciones, cifras y qué viene ahora para los dos equipos.",
      en: "Army come back in the fourth quarter to beat Navy 27-24 at MetLife Stadium. Score, scoring plays, numbers and what comes next for both teams.",
    },
  },
  heroImage: {
    url: "/images/ncaaf/army-navy/army-navy-2018-line-of-scrimmage.jpg",
    alt: {
      es: "Imagen de archivo: las líneas de Army, de negro, y de Navy, de blanco, frente a frente durante el Army–Navy Game de 2018 en Filadelfia.",
      en: "Archive image: Army's line in black and Navy's in white face each other during the 2018 Army–Navy Game in Philadelphia.",
    },
    width: 1800,
    height: 1200,
    photographer: "Spc. Dana Clarke · U.S. Army",
    source: "https://commons.wikimedia.org/wiki/File:2018_Army-Navy_football_game_line_of_scrimmage_(46211618112).jpg",
    license: "Dominio público (obra del Departamento de Defensa de EE. UU.)",
  },
  authorId: "jordi-sanchez",
  category: "ncaa",
  tags: ["Army Black Knights", "Navy Midshipmen", "Army-Navy Game", "NCAA", "college football", "2026"],
  relatedTeamIds: [],
  relatedCompetitionIds: ["ncaa-fbs"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-13",
  readingTimeMinutes: 4,
  sourceIds: ["espn-army-navy-2026-partido", "espn-army-navy-2026-estadisticas", "ap-army-navy-2026-cronica", "navysports-army-navy-serie-2026"],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `Army ganó 27-24 a Navy el sábado 12 de diciembre en el MetLife Stadium de Nueva Jersey, ante 82.312 espectadores. ${PARTIDO} Navy ganaba 24-17 al empezar el último cuarto y no volvió a anotar. Es la primera victoria de Army en el clásico desde 2023. ${AP}`,
        en: `Army beat Navy 27-24 on Saturday 12 December at MetLife Stadium in New Jersey, in front of 82,312 spectators. ${PARTIDO} Navy led 24-17 going into the fourth quarter and did not score again. It is Army's first win in the rivalry since 2023. ${AP}`,
      },
    },
    { type: "score", teamA: "Army", scoreA: 27, teamB: "Navy", scoreB: 24, status: { es: "Final · 12-12-2026", en: "Final · 12 Dec 2026" } },
    {
      type: "paragraph",
      text: {
        es: `El 127.º Army–Navy Game fue un partido de ataques: cinco pases de touchdown entre los dos equipos y prácticamente las mismas yardas, 353 de Army por 352 de Navy. ${AP} ${STATS} Se llegó al descanso con empate a 17 y lo decidió el pie de Dawson Jones a siete minutos y medio del final. ${PARTIDO}`,
        en: `The 127th Army–Navy Game belonged to the offences: five touchdown passes between the two teams and almost identical yardage, 353 for Army and 352 for Navy. ${AP} ${STATS} It was 17-17 at half-time and Dawson Jones's boot settled it seven and a half minutes from the end. ${PARTIDO}`,
      },
    },

    { type: "heading", level: 2, id: "primera-parte", text: { es: "Una primera parte de ida y vuelta", en: "A back-and-forth first half" } },
    {
      type: "paragraph",
      text: {
        es: `Army golpeó primero con una carrera de 57 yardas de Bryson Luter. Navy empató con un pase de 2 yardas de Jackson Gutierrez a Charles Robinson. En el segundo cuarto se repitió el guion: Cale Hellums conectó con Brady Anderson para 34 yardas y Gutierrez respondió con un pase de 6 yardas a Merrick Barlow. ${PARTIDO}`,
        en: `Army struck first with a 57-yard run by Bryson Luter. Navy levelled with a 2-yard pass from Jackson Gutierrez to Charles Robinson. The second quarter followed the same script: Cale Hellums found Brady Anderson for 34 yards and Gutierrez answered with a 6-yard pass to Merrick Barlow. ${PARTIDO}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los pateadores cerraron la primera parte. Jones adelantó a Army con un field goal de 44 yardas y Nolan Bartley empató en la última jugada antes del descanso con uno de 53. ${PARTIDO}`,
        en: `The kickers closed out the half. Jones put Army ahead with a 44-yard field goal and Nolan Bartley tied it on the last play before the break with a 53-yarder. ${PARTIDO}`,
      },
    },

    { type: "heading", level: 2, id: "remontada", text: { es: "Navy se adelanta y Army responde", en: "Navy go ahead and Army answer" } },
    {
      type: "paragraph",
      text: {
        es: `Navy salió del vestuario con la jugada más larga del partido: un pase de 66 yardas de Gutierrez a Casey Smith en el primer minuto del tercer cuarto, su tercer pase de touchdown, para el 24-17. ${PARTIDO} Fueron sus últimos puntos.`,
        en: `Navy came out of the locker room with the longest play of the game: a 66-yard pass from Gutierrez to Casey Smith in the first minute of the third quarter, his third touchdown pass, for 24-17. ${PARTIDO} Those were their last points.`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Army empató nada más empezar el último cuarto con un pase de 16 yardas de Hellums a Noah Dolbin, y Jones puso el 27-24 definitivo con un field goal de 38 yardas. ${PARTIDO}`,
        en: `Army tied it right at the start of the fourth quarter with a 16-yard pass from Hellums to Noah Dolbin, and Jones made it 27-24 for good with a 38-yard field goal. ${PARTIDO}`,
      },
    },
    {
      type: "timeline",
      items: [
        { score: "Army 7–0 Navy", time: { es: "1.er cuarto", en: "1st quarter" }, description: { es: "Carrera de 57 yardas de Bryson Luter.", en: "Bryson Luter 57-yard run." } },
        { score: "Army 7–7 Navy", time: { es: "1.er cuarto", en: "1st quarter" }, description: { es: "Pase de 2 yardas de Gutierrez a Charles Robinson.", en: "Gutierrez 2-yard pass to Charles Robinson." } },
        { score: "Army 14–7 Navy", time: { es: "2.º cuarto", en: "2nd quarter" }, description: { es: "Pase de 34 yardas de Hellums a Brady Anderson.", en: "Hellums 34-yard pass to Brady Anderson." } },
        { score: "Army 14–14 Navy", time: { es: "2.º cuarto", en: "2nd quarter" }, description: { es: "Pase de 6 yardas de Gutierrez a Merrick Barlow.", en: "Gutierrez 6-yard pass to Merrick Barlow." } },
        { score: "Army 17–14 Navy", time: { es: "2.º cuarto", en: "2nd quarter" }, description: { es: "Field goal de 44 yardas de Dawson Jones.", en: "Dawson Jones 44-yard field goal." } },
        { score: "Army 17–17 Navy", time: { es: "Descanso", en: "Half-time" }, description: { es: "Field goal de 53 yardas de Nolan Bartley en la última jugada.", en: "Nolan Bartley 53-yard field goal on the last play." } },
        { score: "Navy 24–17 Army", time: { es: "3.er cuarto", en: "3rd quarter" }, description: { es: "Pase de 66 yardas de Gutierrez a Casey Smith.", en: "Gutierrez 66-yard pass to Casey Smith." } },
        { score: "Army 24–24 Navy", time: { es: "4.º cuarto", en: "4th quarter" }, description: { es: "Pase de 16 yardas de Hellums a Noah Dolbin.", en: "Hellums 16-yard pass to Noah Dolbin." } },
        { score: "Army 27–24 Navy", time: { es: "4.º cuarto", en: "4th quarter" }, description: { es: "Field goal de 38 yardas de Dawson Jones.", en: "Dawson Jones 38-yard field goal." } },
      ],
    },

    { type: "heading", level: 2, id: "cifras", text: { es: "Las cifras del partido", en: "The numbers" } },
    {
      type: "paragraph",
      text: {
        es: `Army ganó por tierra: 48 carreras para 285 yardas, 188 de ellas de Luter en 19 intentos. Hellums solo lanzó cuatro pases y los completó todos, para 68 yardas y dos touchdowns. Army no perdió ningún balón y convirtió sus tres cuartos downs. ${STATS}`,
        en: `Army won it on the ground: 48 carries for 285 yards, 188 of them from Luter on 19 attempts. Hellums threw only four passes and completed them all, for 68 yards and two touchdowns. Army did not turn the ball over and converted all three of their fourth downs. ${STATS}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En Navy casi todo pasó por Gutierrez: 12 de 19 en pases para 173 yardas y tres touchdowns, y además 27 carreras para 118 yardas. Navy perdió un balón, un fumble del propio Gutierrez. ${STATS} Jones terminó con nueve puntos, dos field goals y tres puntos extra sin fallo. ${STATS}`,
        en: `For Navy almost everything went through Gutierrez: 12 of 19 passing for 173 yards and three touchdowns, plus 27 carries for 118 yards. Navy turned it over once, a fumble by Gutierrez himself. ${STATS} Jones finished with nine points, two field goals and three extra points without a miss. ${STATS}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `«En este partido, el equipo que gana tiene que conseguir jugadas grandes. Nosotros las conseguimos, y eso marcó una diferencia enorme», dijo el entrenador de Army, Jeff Monken. El de Navy, Brian Newberry, asumió la derrota: «No fuimos lo bastante buenos en muchos aspectos. Empieza por mí». ${AP}`,
        en: `"This game, the team that wins has to hit some big plays. We hit some big plays, and that was a huge difference for us," Army coach Jeff Monken said. Navy's Brian Newberry took the blame: "We weren't good enough in a lot of different areas. Starts with me." ${AP}`,
      },
    },

    { type: "heading", level: 2, id: "que-significa", text: { es: "Qué significa", en: "What it means" } },
    {
      type: "paragraph",
      text: {
        es: `Army termina la liga regular con 7-5 y jugará el Military Bowl contra Virginia Tech, precisamente en el estadio de Navy, en Annapolis. ${PARTIDO} ${AP} Navy había ganado sus tres últimos partidos y no perdía desde el 31 de octubre; se queda en 5-7 y su temporada ha terminado. ${AP}`,
        en: `Army finish the regular season 7-5 and will play the Military Bowl against Virginia Tech, at Navy's own stadium in Annapolis. ${PARTIDO} ${AP} Navy had won their last three games and had not lost since 31 October; they end at 5-7 and their season is over. ${AP}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En el histórico, Navy sigue por delante: 64 victorias, 56 de Army y siete empates, según la academia naval. ${SERIE}`,
        en: `Navy still lead the all-time series: 64 wins to Army's 56, with seven ties, according to the Naval Academy. ${SERIE}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "El partido de 2027 es otra historia: su fecha depende de si el Playoff se amplía a 24 equipos. Lo explicamos en [[link:articles/army-navy-game-playoff-24-equipos-2027|qué puede pasar con la fecha del Army–Navy]].",
        en: "The 2027 game is another story: its date depends on whether the Playoff expands to 24 teams. We explain it in [[link:articles/army-navy-game-playoff-24-equipos-2027|what could happen to the Army–Navy date]].",
      },
    },
  ],
};
