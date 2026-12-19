import type { Article } from "@/types";

const BDN = "[[src:bdn-final-copa-2026]]";
const FEFA = "[[src:fefa-evento-final-copa-espana-2026]]";
const CONTEXTO = "[[src:fefa-final-copa-2026-previa]]";

export const copaEspana2026Final: Article = {
  id: "copa-espana-2026-final",
  slug: "badalona-dracs-mallorca-voltors-final-copa-espana-2026",
  title: {
    es: "Los Dracs ganan su novena Copa de España con un 41-13 ante los Voltors",
    en: "Dracs beat Voltors 41-13 to win their ninth Copa de España",
  },
  subtitle: {
    es: "Oriol Adrià abrió el marcador y volvió a anotar cuando Mallorca apretaba antes del descanso. Joaquim Vilahur fue el MVP en Montigalà.",
    en: "Oriol Adrià opened the scoring and struck again as Mallorca rallied before half-time. Joaquim Vilahur was named MVP at Montigalà.",
  },
  excerpt: {
    es: "Badalona iguala a L’Hospitalet Pioners al frente del palmarés. Mallorca anotó dos touchdowns en el segundo cuarto de su primera final y se quedó sin puntos tras el descanso.",
    en: "Badalona draw level with L’Hospitalet Pioners at the top of the honours list. Mallorca scored two touchdowns in the second quarter of their first final but were held scoreless after the break.",
  },
  heroImage: {
    url: "/images/spain/voltors-pioners-2015-commons.jpg",
    alt: {
      es: "Lanzamiento de un quarterback en el Mallorca Voltors-L'Hospitalet Pioners del 31 de enero de 2015. Imagen de archivo.",
      en: "A quarterback throws in Mallorca Voltors vs L'Hospitalet Pioners on 31 January 2015. Archive image.",
    },
    width: 1600,
    height: 1066,
    photographer: "Javier Rodríguez",
    source: "https://commons.wikimedia.org/wiki/File:Mallorca_VOLTORS_vs_L'Hospitalet_PIONERS_(16012949404).jpg",
    license: "CC BY-SA 2.0",
  },
  authorId: "jordi-sanchez",
  category: "competiciones",
  tags: ["Copa de España", "Badalona Dracs", "Mallorca Voltors", "2026"],
  relatedTeamIds: ["badalona-dracs", "mallorca-voltors"],
  relatedCompetitionIds: ["copa-espana"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-19",
  updatedAt: "2026-12-19",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-19",
  readingTimeMinutes: 2,
  sourceIds: ["fefa-evento-final-copa-espana-2026", "bdn-final-copa-2026", "fefa-final-copa-2026-previa", "fefa-copa-espana-2026-semifinal"],
  content: [
    {
      type: "paragraph",
      text: {
        es: `Los [[link:teams/badalona-dracs|Badalona Dracs]] ganaron 41-13 a [[link:teams/mallorca-voltors|Mallorca Voltors]] este sábado 19 de diciembre en el Municipal de Montigalà. ${FEFA} ${BDN} Con su segunda Copa de España consecutiva, los Dracs igualan las nueve de L’Hospitalet Pioners, hasta ahora líder en solitario del palmarés. ${CONTEXTO} ${BDN}`,
        en: `The [[link:teams/badalona-dracs|Badalona Dracs]] beat the [[link:teams/mallorca-voltors|Mallorca Voltors]] 41-13 at the Municipal de Montigalà on Saturday 19 December. ${FEFA} ${BDN} A second straight Copa de España brings the Dracs level on nine titles with L’Hospitalet Pioners, who previously held the record outright. ${CONTEXTO} ${BDN}`,
      },
    },
    { type: "heading", level: 2, id: "segundo-cuarto", text: { es: "Dos respuestas de Mallorca antes del descanso", en: "Mallorca hit back twice before half-time" } },
    {
      type: "paragraph",
      text: {
        es: `Oriol Adrià abrió el marcador con un touchdown y David Martínez sumó el segundo. Al final del primer cuarto los Dracs ya mandaban 14-0. Mallorca estrenó su cuenta al principio del segundo con un touchdown y el punto extra. ${BDN}`,
        en: `Oriol Adrià scored the opening touchdown and David Martínez added a second. The Dracs led 14-0 after the first quarter. Mallorca got on the board early in the second with a touchdown and the extra point. ${BDN}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Ton Blanco anotó para Badalona y los Voltors volvieron a encontrar la zona de anotación. Con Mallorca de nuevo en el partido, Adrià firmó su segundo touchdown para dejar el marcador en 28-13. Antes del descanso empezó a llover con fuerza en Montigalà. ${BDN}`,
        en: `Ton Blanco scored for Badalona and the Voltors found the end zone again. With Mallorca back in contention, Adrià scored his second touchdown to make it 28-13. Heavy rain set in at Montigalà just before half-time. ${BDN}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Los trece puntos de la segunda mitad fueron para los Dracs. Badalona Comunicació señala a Joaquim Vilahur como MVP de la final. ${BDN} Los dos equipos llegaban con experiencias muy distintas. Era la vigésima final de Copa de Badalona y, según la FEFA, la primera vez que los [[link:articles/futbol-americano-mallorca|Voltors]] disputaban un título nacional en sus casi cuatro décadas de historia. ${CONTEXTO} [[src:fefa-copa-espana-2026-semifinal]]`,
        en: `The Dracs scored all 13 second-half points. Badalona Comunicació reports that Joaquim Vilahur was named MVP. ${BDN} The teams came in with very different experience. This was Badalona’s 20th cup final and, according to FEFA, the first time the [[link:articles/futbol-americano-mallorca|Voltors]] had played for a national title in nearly four decades. ${CONTEXTO} [[src:fefa-copa-espana-2026-semifinal]]`,
      },
    },
  ],
};
