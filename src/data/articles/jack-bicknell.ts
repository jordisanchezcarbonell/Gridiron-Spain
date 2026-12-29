import type { Article } from "@/types";

const OBIT = "[[src:globe-bicknell-obituary-2026]]";
const BRANDT = "[[src:globe-bicknell-brandt-2026]]";
const AP = "[[src:ap-bicknell-2026]]";
const FINAL97 = "[[src:deseret-world-bowl-1997]]";
const P91 = "[[src:pfa-dragons-1991]]";
const P97 = "[[src:pfa-dragons-1997]]";
const P99 = "[[src:pfa-dragons-1999]]";
const P01 = "[[src:pfa-dragons-2001]]";
const LEAGUE = "[[src:nfle-dragons-suspended-2003]]";

/**
 * Obituary. Approved by the editor on 29-12-2026.
 *
 * Left out on purpose: his overall record in Barcelona. The Globe gives 61-55;
 * the game-by-game results add up to 59-51, or 60-55 with the playoffs.
 */
export const jackBicknell: Article = {
  id: "jack-bicknell",
  slug: "jack-bicknell-entrenador-barcelona-dragons",
  title: {
    es: "Muere Jack Bicknell, el entrenador de todas las temporadas de los Barcelona Dragons",
    en: "Jack Bicknell, who coached every Barcelona Dragons season, dies at 88",
  },
  subtitle: {
    es: "Tenía 88 años. Llegó a Montjuïc en 1991, ganó el World Bowl de 1997 en casa y siguió hasta que la liga cerró el equipo en 2003.",
    en: "He arrived at Montjuïc in 1991, won the 1997 World Bowl at home and stayed until the league shut the team down in 2003.",
  },
  excerpt: {
    es: "Jack Bicknell murió el 20 de diciembre a los 88 años. Dirigió a los Barcelona Dragons en sus once temporadas, con cuatro finales y el título de 1997.",
    en: "Jack Bicknell died on 20 December aged 88. He coached the Barcelona Dragons through all eleven of their seasons, with four finals and the 1997 title.",
  },
  seo: {
    title: {
      es: "Muere Jack Bicknell, entrenador de los Barcelona Dragons",
      en: "Jack Bicknell, Barcelona Dragons coach, dies at 88",
    },
    description: {
      es: "Jack Bicknell, entrenador de los Barcelona Dragons de 1991 a 2003 y campeón del World Bowl de 1997 en Montjuïc, ha muerto a los 88 años.",
      en: "Jack Bicknell, Barcelona Dragons coach from 1991 to 2003 and winner of the 1997 World Bowl at Montjuïc, has died at the age of 88.",
    },
  },
  authorId: "jordi-sanchez",
  category: "historia",
  tags: ["Jack Bicknell", "Barcelona Dragons", "NFL Europe", "World League", "Barcelona", "Obituario"],
  relatedTeamIds: ["barcelona-dragons-nfle"],
  relatedCompetitionIds: ["nfl-europe"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-29",
  readingTimeMinutes: 2,
  sourceIds: [
    "globe-bicknell-obituary-2026", "globe-bicknell-brandt-2026", "ap-bicknell-2026", "deseret-world-bowl-1997",
    "pfa-dragons-1991", "pfa-dragons-1997", "pfa-dragons-1999", "pfa-dragons-2001", "nfle-dragons-suspended-2003",
  ],
  content: [
    {
      type: "paragraph",
      text: {
        es: `Jack Bicknell, el entrenador de los Barcelona Dragons de la NFL Europe, murió el domingo 20 de diciembre a los 88 años en un hospital de Concord, en el estado de New Hampshire. Había sufrido un ictus esa misma semana, según su familia. ${OBIT}`,
        en: `Jack Bicknell, head coach of NFL Europe's Barcelona Dragons, died on Sunday 20 December at the age of 88 in a hospital in Concord, New Hampshire. He had suffered a stroke earlier that week, according to his family. ${OBIT}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Dirigió al equipo en sus once temporadas, de 1991 a 2003. ${OBIT} ${P91} Jugó cuatro finales y ganó una: la de 1997, en Barcelona. ${AP}`,
        en: `He coached the team through all eleven of its seasons, from 1991 to 2003. ${OBIT} ${P91} He reached four finals and won one, in Barcelona in 1997. ${AP}`,
      },
    },

    { type: "heading", level: 2, id: "montjuic", text: { es: "Un equipo nuevo en Montjuïc", en: "A new team at Montjuïc" } },
    {
      type: "paragraph",
      text: {
        es: `Bicknell llegó a Barcelona después de diez temporadas en la universidad de Boston College. Allí había entrenado al quarterback Doug Flutie, ganador del Trofeo Heisman de 1984, el premio al mejor jugador universitario. ${AP}`,
        en: `Bicknell came to Barcelona after ten seasons at Boston College, where he had coached quarterback Doug Flutie, the 1984 Heisman Trophy winner. ${AP}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los Dragons se estrenaron el 24 de marzo de 1991 con una victoria por 19-7 ante los New York/New Jersey Knights. Tres semanas después, 40.875 personas los vieron ganar a Orlando Thunder. Acabaron con ocho victorias y dos derrotas y llegaron a la primera final de la liga, que perdieron por 21-0 ante los London Monarchs en Wembley. ${P91}`,
        en: `The Dragons made their debut on 24 March 1991 with a 19-7 win over the New York/New Jersey Knights. Three weeks later, 40,875 people watched them beat the Orlando Thunder. They finished 8-2 and reached the league's first final, which they lost 21-0 to the London Monarchs at Wembley. ${P91}`,
      },
    },

    { type: "heading", level: 2, id: "1997", text: { es: "El título de 1997", en: "The 1997 title" } },
    {
      type: "paragraph",
      text: {
        es: `Su gran día fue el 22 de junio de 1997. Los Dragons, que habían ganado cinco partidos y perdido otros cinco en la temporada regular, vencieron por 38-24 a Rhein Fire en el Estadi Olímpic, ante 31.100 espectadores. ${P97} El quarterback Jon Kitna lanzó para 401 yardas, récord de la final hasta entonces. ${FINAL97}`,
        en: `His greatest day was 22 June 1997. The Dragons, 5-5 in the regular season, beat the Rhein Fire 38-24 at the Estadi Olímpic in front of 31,100 people. ${P97} Quarterback Jon Kitna threw for 401 yards, a World Bowl record at the time. ${FINAL97}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Volvió a dos finales más, en 1999 y 2001, y perdió las dos después de acabar primero la temporada regular. ${P99} ${P01} La liga cerró la franquicia tras la temporada de 2003 por la caída de público. ${LEAGUE} Bicknell dirigió después un año a los Scottish Claymores y dos a los Hamburg Sea Devils. ${BRANDT}`,
        en: `He reached two more finals, in 1999 and 2001, and lost both after finishing first in the regular season. ${P99} ${P01} The league closed the franchise after the 2003 season because of falling attendances. ${LEAGUE} Bicknell then coached the Scottish Claymores for a year and the Hamburg Sea Devils for two. ${BRANDT}`,
      },
    },

    { type: "heading", level: 2, id: "cowboy-jack", text: { es: "«Cowboy Jack»", en: "\"Cowboy Jack\"" } },
    {
      type: "paragraph",
      text: {
        es: `Andrew Brandt, que fue director general de los Dragons y más tarde directivo de los Green Bay Packers, lo despidió en redes sociales. Elegirlo como primer entrenador fue, escribió, una de las mejores decisiones de su carrera. Recordó que «Cowboy Jack» afrontó con calma y mucho sentido del humor el reto de dar a conocer este deporte en España. ${BRANDT}`,
        en: `Andrew Brandt, once the Dragons' general manager and later a Green Bay Packers executive, paid tribute to him on social media. Choosing him as the first coach, he wrote, was one of the best decisions of his career. He recalled the calm and good humour with which "Cowboy Jack" took on the task of introducing the sport to Spain. ${BRANDT}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Deja tres hijos, siete nietos y seis bisnietos. Sus dos hijos varones, Jack Jr. y Bob, también son entrenadores. ${OBIT} ${AP}`,
        en: `He leaves three children, seven grandchildren and six great-grandchildren. Both of his sons, Jack Jr. and Bob, are coaches too. ${OBIT} ${AP}`,
      },
    },
    {
      type: "callout",
      title: { es: "¿Lo conociste?", en: "Did you know him?" },
      text: {
        es: "Si jugaste, trabajaste o fuiste a ver a los Dragons de aquellos años, nos gustaría leer tu recuerdo de Bicknell. Escríbenos desde [[link:about|la página del proyecto]]. La historia completa del equipo está en [[link:articles/barcelona-dragons|nuestro artículo sobre los Barcelona Dragons]].",
        en: "If you played for, worked for or went to watch the Dragons in those years, we would like to read your memories of Bicknell. Write to us from [[link:about|the project page]]. The team's full story is in [[link:articles/barcelona-dragons|our article on the Barcelona Dragons]].",
      },
    },
  ],
};
