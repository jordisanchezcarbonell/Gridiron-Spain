import type { Article } from "@/types";

const COPA = "[[src:fefa-copa-espana-resultados]]";
const EVENTO = "[[src:fefa-evento-final-copa-espana-2026]]";
const PREVIA = "[[src:fefa-copa-espana-2026-previa]]";
const SEMI = "[[src:fefa-copa-espana-2026-semifinal]]";
const FINAL25 = "[[src:fefa-copa-espana-2025-final]]";
const LNFA = "[[src:fefa-lnfa-2025-26]]";
const DRACS = "[[src:dracs-cronica-copa-catalana-2026]]";
const ENTRADAS = "[[src:dracs-entradas-final-copa-espana-2026]] [[src:beatick-final-copa-espana-2026]]";

/**
 * Preview of the 2026 Copa de España final. Written three weeks ahead. Updated
 * on 9 December 2026: the Dracs' ticket post settles the kick-off at 17:00 (the
 * time FEFA always gave) and tickets are on sale. Broadcast and squads are still
 * not published: update the "what we don't know" section as each is announced.
 */
export const copaEspana2026Previa: Article = {
  id: "copa-espana-2026-previa",
  slug: "final-copa-espana-2026-badalona-dracs-mallorca-voltors-previa",
  title: {
    es: "Final de la Copa de España 2026: los Dracs defienden el título ante unos Voltors que nunca habían llegado tan lejos",
    en: "2026 Copa de España final: the Dracs defend their title against a Voltors side that had never come this far",
  },
  subtitle: {
    es: "Badalona Dracs y Mallorca Voltors juegan el 19 de diciembre a las 17:00 en Montigalà. Los Dracs buscan su noveno título; los Voltors, el primero de su historia en una final nacional.",
    en: "Badalona Dracs and Mallorca Voltors meet on 19 December at 17:00 at Montigalà. The Dracs are chasing a ninth title; the Voltors, their first in a first national final.",
  },
  excerpt: {
    es: "Fecha, hora, entradas, cómo llega cada equipo, sus últimos enfrentamientos y lo que todavía no se sabe de la final, con cada dato enlazado a su fuente.",
    en: "Date, kick-off, tickets, how each team arrives, their recent meetings and what is still unknown about the final, with every fact linked to its source.",
  },
  seo: {
    title: {
      es: "Final Copa de España 2026: Badalona Dracs - Mallorca Voltors",
      en: "2026 Copa de España final: Badalona Dracs v Mallorca Voltors",
    },
    description: {
      es: "Previa de la final de la Copa de España de fútbol americano: Badalona Dracs - Mallorca Voltors, 19 de diciembre de 2026 a las 17:00 en Montigalà. Entradas a 10 euros, cómo llegan y antecedentes.",
      en: "Preview of the Copa de España American football final: Badalona Dracs v Mallorca Voltors, 19 December 2026 at 17:00 at Montigalà. Tickets at 10 euros, form and recent meetings.",
    },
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
  tags: ["Copa de España", "Badalona Dracs", "Mallorca Voltors", "FEFA", "Previa", "2026"],
  relatedTeamIds: ["badalona-dracs", "mallorca-voltors"],
  relatedCompetitionIds: ["copa-espana"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-12-19",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-19",
  readingTimeMinutes: 4,
  sourceIds: [
    "bdn-final-copa-2026",
    "fefa-copa-espana-resultados", "fefa-evento-final-copa-espana-2026", "fefa-copa-espana-2026-previa",
    "fefa-copa-espana-2026-semifinal", "fefa-copa-espana-2025-final", "fefa-copa-espana-2025-semifinal",
    "fefa-lnfa-2025-26", "fefa-spanish-bowl-2026", "dracs-cronica-copa-catalana-2026",
    "fcfa-cronica-copa-catalana-2026", "dracs-montigala-2026",
    "dracs-entradas-final-copa-espana-2026", "beatick-final-copa-espana-2026",
    "fefa-final-copa-2026-previa", "dracs-previa-final-copa-espana-2026",
  ],
  content: [
    { type: "paragraph", text: {
      es: "Finalizada el 19 de diciembre. [[link:articles/badalona-dracs-mallorca-voltors-final-copa-espana-2026|Los Dracs ganaron 41-13 a los Voltors. Lee la crónica de la final]]. [[src:fefa-evento-final-copa-espana-2026]] [[src:bdn-final-copa-2026]]",
      en: "Played on 19 December. [[link:articles/badalona-dracs-mallorca-voltors-final-copa-espana-2026|The Dracs beat the Voltors 41-13. Read the match report]]. [[src:fefa-evento-final-copa-espana-2026]] [[src:bdn-final-copa-2026]]",
    } },
    {
      type: "paragraph",
      text: {
        es: `Los [[link:teams/badalona-dracs|Badalona Dracs]] y los Mallorca Voltors juegan el 19 de diciembre la final de la XXXI [[link:competitions/copa-de-espana|Copa de España]], en el Camp Municipal de Montigalà, en Badalona. ${EVENTO} ${SEMI} Es una final desigual sobre el papel: los Dracs son los campeones vigentes y tienen ocho Copas; los Voltors, según la federación, lucharán por un título nacional por primera vez en sus casi 40 años. ${FINAL25} ${SEMI}`,
        en: `The [[link:teams/badalona-dracs|Badalona Dracs]] and the Mallorca Voltors play the final of the 31st [[link:competitions/copa-de-espana|Copa de España]] on 19 December at the Camp Municipal de Montigalà in Badalona. ${EVENTO} ${SEMI} On paper it is an uneven final: the Dracs are the holders and have eight Copas; the Voltors, according to the federation, will play for a national title for the first time in their almost 40 years. ${FINAL25} ${SEMI}`,
      },
    },

    { type: "heading", level: 2, id: "datos", text: { es: "Fecha, campo y formato", en: "Date, venue and format" } },
    {
      type: "list",
      items: [
        { es: `Sábado 19 de diciembre de 2026, Camp Municipal de Montigalà (Badalona). ${EVENTO}`, en: `Saturday 19 December 2026, Camp Municipal de Montigalà (Badalona). ${EVENTO}` },
        { es: `Hora: 17:00. Es la que da el calendario de la FEFA y la que anuncian los Dracs al poner las entradas a la venta, el 9 de diciembre; su crónica del 22 de noviembre hablaba de las 19:00. ${EVENTO} ${ENTRADAS} ${DRACS}`, en: `Kick-off: 17:00. That is the time on FEFA's calendar and the one the Dracs give in putting tickets on sale on 9 December; their report of 22 November had said 19:00. ${EVENTO} ${ENTRADAS} ${DRACS}` },
        { es: `Entradas: 10 euros la general en grada cubierta, a la venta por internet en la plataforma de los Dracs, con aforo limitado a 650 personas. Cada compra permite añadir una invitación gratis (2x1). ${ENTRADAS}`, en: `Tickets: 10 euros for general admission in the covered stand, on sale online on the Dracs' ticketing platform, with capacity limited to 650. Each purchase can add one free invitation (2-for-1). ${ENTRADAS}` },
        { es: `En directo y gratis: la federación emite la final en su canal de YouTube. [[src:fefa-final-copa-2026-previa]]`, en: `Live and free: the federation is streaming the final on its YouTube channel. [[src:fefa-final-copa-2026-previa]]` },
        { es: `Los socios de los Dracs y los menores de 16 años entran gratis, según el club. [[src:dracs-previa-final-copa-espana-2026]]`, en: `Dracs members and under-16s get in free, according to the club. [[src:dracs-previa-final-copa-espana-2026]]` },
        { es: `Solo tres equipos se han inscrito. Los Dracs, campeones vigentes, esperaban directamente en la final. ${PREVIA}`, en: `Only three teams entered. The Dracs, as holders, went straight into the final. ${PREVIA}` },
        { es: `La Copa se juega sin jugadores «imports», es decir, sin los fichajes extranjeros que sí compiten en la liga. ${PREVIA}`, en: `The Copa is played without "imports", the foreign signings who do play in the league. ${PREVIA}` },
      ],
    },

    { type: "heading", level: 2, id: "dracs", text: { es: "Dracs: nueve títulos a tiro", en: "Dracs: a ninth title within reach" } },
    {
      type: "paragraph",
      text: {
        es: `Los Dracs recuperaron la Copa hace un año con un 40-0 a los L'Hospitalet Pioners, después de cuatro subcampeonatos seguidos. Fue su octavo título; Pioners, el club con más Copas, tiene nueve. ${FINAL25} ${PREVIA} En aquella final Iu Alsina fue el MVP, con tres touchdowns, y el quarterback Pol Singleton dio cuatro pases de anotación. ${FINAL25}`,
        en: `The Dracs won the Copa back a year ago with a 40-0 win over L'Hospitalet Pioners, after four straight runner-up finishes. It was their eighth title; Pioners, the most successful club in the Copa, have nine. ${FINAL25} ${PREVIA} In that final Iu Alsina was the MVP, with three touchdowns, and quarterback Pol Singleton threw four touchdown passes. ${FINAL25}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Esta temporada solo han jugado un partido: la final de la Copa Catalana del 21 de noviembre, que ganaron 22-17 a los Terrassa Reds con dos touchdowns de carrera de Singleton, elegido MVP. ${DRACS} [[src:fcfa-cronica-copa-catalana-2026]] El curso pasado fueron primeros de la conferencia Este de la LNFA, con seis victorias, un empate y una derrota, ganaron 20-14 a los Osos Rivas en semifinales y perdieron la Spanish Bowl 27-13 ante Las Rozas Black Demons. ${LNFA} [[src:fefa-spanish-bowl-2026]] El equipo lo dirige Genaro Alfonsín. ${DRACS}`,
        en: `This season they have played only one game: the Copa Catalana final on 21 November, a 22-17 win over the Terrassa Reds with two rushing touchdowns from Singleton, who was named MVP. ${DRACS} [[src:fcfa-cronica-copa-catalana-2026]] Last season they finished first in the LNFA's East conference, with six wins, a tie and a loss, beat Osos Rivas 20-14 in the semi-finals and lost the Spanish Bowl 27-13 to Las Rozas Black Demons. ${LNFA} [[src:fefa-spanish-bowl-2026]] The head coach is Genaro Alfonsín. ${DRACS}`,
      },
    },

    { type: "heading", level: 2, id: "voltors", text: { es: "Voltors: la primera final", en: "Voltors: a first final" } },
    {
      type: "paragraph",
      text: {
        es: `Los Voltors se clasificaron el 22 de noviembre al ganar 42-6 a los Santiago Black Ravens en Santiago de Compostela. Empezaron perdiendo 6-0 y al descanso ganaban 35-6, con touchdowns de Anderson Osorio, Matías Barrientos, Santi González y Zachary Daviu; José Manuel Pascual anotó el último en la segunda parte. El equipo lo dirige Isaac Delgado. ${SEMI}`,
        en: `The Voltors qualified on 22 November with a 42-6 win over the Santiago Black Ravens in Santiago de Compostela. They fell 6-0 behind and led 35-6 at half-time, with touchdowns from Anderson Osorio, Matías Barrientos, Santi González and Zachary Daviu; José Manuel Pascual scored the last one in the second half. The head coach is Isaac Delgado. ${SEMI}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Llevaban dos años quedándose a un paso: en 2024 perdieron la semifinal 46-0 ante los Black Demons y en 2025, 34-0 ante Pioners. ${COPA} [[src:fefa-copa-espana-2025-semifinal]] En la última liga fueron cuartos de la conferencia Este, con dos victorias, un empate y cinco derrotas. ${LNFA}`,
        en: `They had fallen one step short two years running: in 2024 they lost the semi-final 46-0 to the Black Demons and in 2025, 34-0 to Pioners. ${COPA} [[src:fefa-copa-espana-2025-semifinal]] In the last league season they finished fourth in the East conference, with two wins, a tie and five losses. ${LNFA}`,
      },
    },

    { type: "heading", level: 2, id: "antecedentes", text: { es: "Los últimos enfrentamientos", en: "Recent meetings" } },
    {
      type: "paragraph",
      text: {
        es: `Los cuatro partidos más recientes entre ambos son de liga, donde sí juegan los extranjeros, así que sirven de referencia y no de pronóstico. Los Voltors ganaron uno y empataron otro. ${EVENTO}`,
        en: `The four most recent games between them were league games, where imports do play, so they are a reference and not a forecast. The Voltors won one and drew another. ${EVENTO}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "19 de enero de 2025: Voltors 24-22 Dracs.", en: "19 January 2025: Voltors 24-22 Dracs." },
        { es: "2 de marzo de 2025: Dracs 41-27 Voltors.", en: "2 March 2025: Dracs 41-27 Voltors." },
        { es: "17 de enero de 2026: Dracs 42-7 Voltors.", en: "17 January 2026: Dracs 42-7 Voltors." },
        { es: "1 de marzo de 2026: Voltors 20-20 Dracs.", en: "1 March 2026: Voltors 20-20 Dracs." },
      ],
    },

    { type: "heading", level: 2, id: "pendiente", text: { es: "Lo que todavía no se sabe", en: "What is still unknown" } },
    {
      type: "list",
      items: [
        { es: `Si habrá taquilla el día del partido y a qué precio: la página de venta solo da el precio por internet. ${ENTRADAS} Para la final de la Copa Catalana, en el mismo campo, las entradas costaban 7 euros por internet y 10 en taquilla. [[src:dracs-montigala-2026]]`, en: `Whether tickets will be sold at the gate and at what price: the sales page only gives the online price. ${ENTRADAS} For the Copa Catalana final at the same ground, tickets cost 7 euros online and 10 at the gate. [[src:dracs-montigala-2026]]` },
        { es: "Las plantillas de los dos equipos para la final, que no se han publicado.", en: "Both teams' squads for the final, which have not been published." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Actualizaremos esta página a medida que se confirme cada dato.",
        en: "We will update this page as each detail is confirmed.",
      },
    },
  ],
};
