import type { Article } from "@/types";

const AFLE = "[[src:afle-paz-patriots-2026]] [[src:afle-paz-breakout-2026]]";
const PROFILE = "[[src:afle-paz-profile-2026]]";
const WORKOUT = "[[src:yahoo-paz-patriots-2026]] [[src:football-austria-paz-2026]]";
const AS = "[[src:as-paz-patriots-2026]]";
const NFL5 = "[[src:espn-nfl-scoreboard-2026-week-5]] [[src:cbs-nfl-standings-2026-10-14]]";

export const diegoPazPatriots2026: Article = {
  id: "diego-paz-patriots-2026",
  slug: "diego-paz-prueba-new-england-patriots",
  title: {
    es: "Un español se prueba con los Patriots: Diego Paz, de los Barcelona Dragons a Foxborough",
    en: "A Spaniard works out for the Patriots: Diego Paz, from the Barcelona Dragons to Foxborough",
  },
  subtitle: {
    es: "El defensive end gallego, de 23 años y mejor jugador defensivo revelación de la AFLE con Rhein Fire, pasó dos días a prueba en Foxborough. Los Patriots no lo ficharon, pero sigue buscando un equipo en Norteamérica.",
    en: "The 23-year-old Galician defensive end, the AFLE's Most Improved Defensive Player with Rhein Fire, spent two days on trial at Foxborough. The Patriots did not sign him, but he is still looking for a team in North America.",
  },
  excerpt: {
    es: "Diego Paz González empezó a los 19 años en los Barcelona Dragons, pasó por Finlandia y Austria y ha acabado la temporada de la AFLE con 8,5 sacks. En octubre se probó con los New England Patriots a través del International Player Pathway.",
    en: "Diego Paz González started at 19 with the Barcelona Dragons, moved through Finland and Austria and finished the AFLE season with 8.5 sacks. In October he worked out for the New England Patriots through the International Player Pathway.",
  },
  seo: {
    title: {
      es: "Diego Paz: el español que probó con los Patriots",
      en: "Diego Paz, the Spaniard who tried out in the NFL",
    },
    description: {
      es: "Diego Paz González: edad, altura (1,91 m), peso, posición y equipo del defensive end gallego que se probó con los New England Patriots, y qué pasó después.",
      en: "Diego Paz González: age, height (1.91 m), weight, position and team of the Galician defensive end who worked out for the New England Patriots, and what came next.",
    },
  },
  heroImage: {
    url: "/images/nfl/gillette-stadium-2007-commons.jpg",
    alt: {
      es: "Pancartas de los títulos de los New England Patriots en el Gillette Stadium de Foxborough, en 2007. Imagen de archivo.",
      en: "New England Patriots championship banners at Gillette Stadium in Foxborough, 2007. Archive image.",
    },
    width: 1600,
    height: 1066,
    photographer: "Bernard Gagnon",
    source: "https://commons.wikimedia.org/wiki/File:Gillette_Stadium04.jpg",
    license: "CC BY-SA 3.0",
  },
  authorId: "jordi-sanchez",
  category: "nfl",
  tags: ["NFL", "New England Patriots", "Españoles", "AFLE", "Rhein Fire", "International Player Pathway"],
  relatedTeamIds: ["barcelona-dragons-elf"],
  relatedCompetitionIds: ["nfl", "afle"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-10-14",
  updatedAt: "2026-12-31",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-31",
  readingTimeMinutes: 4,
  sourceIds: [
    "rhein-fire-paz-2026-11-10",
    "afle-paz-rhein-fire-signing-2026",
    "afle-paz-patriots-2026",
    "afle-paz-breakout-2026",
    "afle-paz-profile-2026",
    "yahoo-paz-patriots-2026",
    "football-austria-paz-2026",
    "as-paz-patriots-2026",
    "blackdemons-bicampeones-2024",
    "espn-nfl-scoreboard-2026-week-5",
    "cbs-nfl-standings-2026-10-14",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Qué pasó con la prueba", en: "What came of the workout" },
      text: {
        es: `Los New England Patriots probaron a Diego Paz González el lunes 12 de octubre, según Mike Reiss (ESPN); AS, que actualizó su información el día 13, habla de dos días a prueba en Foxborough. ${WORKOUT} ${AS} No acabó en fichaje: su club, Rhein Fire, informó el 10 de noviembre de que New England le había dicho que no, aunque con una valoración muy positiva. Su objetivo sigue siendo un equipo en Norteamérica. [[src:rhein-fire-paz-2026-11-10]]`,
        en: `The New England Patriots worked out Diego Paz González on Monday 12 October, according to Mike Reiss (ESPN); AS, which updated its report on the 13th, describes two days on trial at Foxborough. ${WORKOUT} ${AS} It did not lead to a signing: his club, Rhein Fire, reported on 10 November that New England had turned him down, though with very positive feedback. His goal is still a team in North America. [[src:rhein-fire-paz-2026-11-10]]`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Un defensive end español de 23 años entrenó el 12 de octubre delante de los ojeadores y el cuerpo técnico de los New England Patriots. La prueba la adelantó Mike Reiss, de ESPN, y se produjo dentro del International Player Pathway, el programa con el que la NFL busca jugadores fuera de Estados Unidos y Canadá. Según la propia AFLE, Paz es el primer español nativo que se presenta en persona ante un equipo de la NFL por esa vía. ${WORKOUT}`,
        en: `A 23-year-old Spanish defensive end worked out on 12 October in front of the New England Patriots' scouts and coaching staff. ESPN's Mike Reiss broke the news, and the workout came through the International Player Pathway, the NFL's programme for finding players outside the United States and Canada. According to the AFLE itself, Paz is the first native Spaniard to present himself in person to an NFL team by that route. ${WORKOUT}`,
      },
    },
    { type: "heading", level: 2, id: "quien-es", text: { es: "Quién es Diego Paz", en: "Who Diego Paz is" } },
    {
      type: "paragraph",
      text: {
        es: `Diego Paz González nació el 4 de enero de 2003 en Galicia y es, en palabras de AS, «gallego de nacimiento y madrileño de adopción». ${PROFILE} ${AS} Mide 1,91 y pesa 101 kilos, y juega con el dorsal 92 en el Rhein Fire alemán. ${PROFILE} Llegó tarde al deporte: se puso un casco por primera vez en una cancha europea a los 19 años, con los Barcelona Dragons, y de ahí pasó por Finlandia y Austria antes de fichar por el Fire. Entre medias también jugó en los Madrid Bravos, según el anuncio de su fichaje por la AFLE. [[src:afle-paz-rhein-fire-signing-2026]] ${AFLE}`,
        en: `Diego Paz González was born on 4 January 2003 in Galicia and is, in AS's words, "Galician by birth and Madrilenian by adoption". ${PROFILE} ${AS} He is 1.91 m and 101 kg, and wears number 92 for Germany's Rhein Fire. ${PROFILE} He came to the sport late: he first stepped onto a European field at 19, with the Barcelona Dragons, and from there went through Finland and Austria before joining the Fire. Along the way he also played for the Madrid Bravos, according to the AFLE announcement of his signing. [[src:afle-paz-rhein-fire-signing-2026]] ${AFLE}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `La temporada 2026 de la AFLE fue la de su explosión. En doce partidos sumó 40 tackles —14 en solitario—, 8,5 sacks, cinco tackles para pérdida, cuatro pases desviados y una intercepción que devolvió para touchdown ante los Vienna Vikings. ${PROFILE} [[src:football-austria-paz-2026]] La liga le dio el premio de mejor jugador defensivo revelación en sus AFLE Honors de 2026. ${AFLE}`,
        en: `The 2026 AFLE season was his breakout. In twelve games he put up 40 tackles —14 solo—, 8.5 sacks, five tackles for loss, four passes defensed and an interception he returned for a touchdown against the Vienna Vikings. ${PROFILE} [[src:football-austria-paz-2026]] The league named him Most Improved Defensive Player of the Year at its 2026 AFLE Honors. ${AFLE}`,
      },
    },
    {
      type: "social-embed",
      platform: "instagram",
      url: "https://www.instagram.com/reel/Da8KcM9ibkn/",
      account: "theleagueeurope",
      postedAt: "18-07-2026",
      description: {
        es: "Vídeo de la AFLE con la intercepción de Diego Paz ante los Vienna Vikings: atrapa el pase de Ben Holmes y lo devuelve 55 yardas hasta la end zone.",
        en: "AFLE video of Diego Paz's interception against the Vienna Vikings: he picks off Ben Holmes and returns it 55 yards to the end zone.",
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Por el camino pasó también por la LNFA: la crónica con la que Las Rozas Black Demons celebraron su segundo título consecutivo, en mayo de 2024, describe una defensa «comandada por Diego Paz y Julio Aguado». [[src:blackdemons-bicampeones-2024]] La peña Patriots Madrid ha ido más allá y dice que se formó en la cantera roceña; eso no lo hemos podido confirmar en ninguna fuente oficial, así que lo dejamos como lo que es, un dato por verificar.`,
        en: `He also passed through the LNFA along the way: the report with which Las Rozas Black Demons celebrated their second straight title, in May 2024, describes a defence "led by Diego Paz and Julio Aguado". [[src:blackdemons-bicampeones-2024]] The Patriots Madrid supporters' club goes further and says he came up through the Las Rozas academy; we have not been able to confirm that in any official source, so we leave it as what it is: unverified.`,
      },
    },
    {
      type: "quote",
      text: {
        es: "Estoy eternamente agradecido por la oportunidad de haber trabajado para los New England Patriots (...) Cuando empecé a jugar hace cuatro años, nunca imaginé que lograría algo así a los 23 (...) Esto es solo el comienzo, es hora de seguir trabajando.",
        en: "I am eternally grateful for the opportunity to have worked for the New England Patriots (...) When I started playing four years ago, I never imagined I would achieve something like this at 23 (...) This is only the beginning, it is time to keep working.",
      },
      attribution: {
        es: "Diego Paz, en sus redes sociales, recogido por AS",
        en: "Diego Paz on social media, quoted by AS",
      },
    },
    { type: "heading", level: 2, id: "por-que-ahora", text: { es: "Por qué los Patriots y por qué ahora", en: "Why the Patriots and why now" } },
    {
      type: "paragraph",
      text: {
        es: `New England no mira a Europa por casualidad. Su grupo de pass rushers está tocado por las lesiones —con la ausencia de Harold Landry III y el golpe que se llevó el veterano Dre'Mont Jones en el 45-17 a los Raiders— y los Patriots evaluaron a Paz como posible fondo de armario para esa posición. ${WORKOUT} ${AS} El equipo de Foxborough, subcampeón la temporada pasada, iba 3-2 en ese momento. ${NFL5} La respuesta fue negativa. [[src:rhein-fire-paz-2026-11-10]]`,
        en: `New England is not looking to Europe by accident. Its pass-rush group has been hit by injuries —Harold Landry III is out and veteran Dre'Mont Jones took a knock in the 45-17 win over the Raiders— and the Patriots assessed Paz as possible depth there. ${WORKOUT} ${AS} The Foxborough team, last season's runners-up, were 3-2 at the time. ${NFL5} The answer was no. [[src:rhein-fire-paz-2026-11-10]]`,
      },
    },
    { type: "heading", level: 2, id: "los-que-estuvieron", text: { es: "Los españoles que ya pasaron por la NFL", en: "The Spaniards who have been in the NFL" } },
    {
      type: "paragraph",
      text: {
        es: `AS cuenta a Paz como el posible tercer español en jugar en la NFL. Antes llegaron Alejandro Villanueva, entre 2014 y 2021, que entró sin pasar por el draft después de jugar en Army, y JJ Arcega-Whiteside, elegido en segunda ronda desde Stanford y profesional entre 2019 y 2021. La diferencia, y es la que hace esto distinto, es que Paz sería el primero nacido y formado en España. ${AS}`,
        en: `AS counts Paz as the potential third Spaniard to play in the NFL. Before him came Alejandro Villanueva, from 2014 to 2021, who arrived undrafted after playing at Army, and JJ Arcega-Whiteside, a second-round pick out of Stanford who played from 2019 to 2021. The difference, and it is what makes this one different, is that Paz would be the first born and developed in Spain. ${AS}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Dos días de prueba no son un fichaje, y este no lo fue. Aun así, es el paso más cerca de la NFL que ha dado un futbolista formado en España en los últimos años, y lo ha dado desde un club de Barcelona, una liga europea y un premio ganado en el campo. Actualizaremos esta página si firma con algún equipo. Los demás jugadores españoles que compiten fuera están en [[link:articles/jugadores-espanoles-futbol-americano-extranjero-2026|nuestro censo]].`,
        en: `Two days on trial are not a signing, and this one did not become one. Even so, it is the closest a player developed in Spain has come to the NFL in recent years, and he got there from a Barcelona club, a European league and an award won on the field. We will update this page if he signs with a team. The other Spaniards playing abroad are in [[link:articles/jugadores-espanoles-futbol-americano-extranjero-2026|our census]].`,
      },
    },
  ],
};
