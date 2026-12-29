import type { Article } from "@/types";

const IMD = "[[src:imd-sevilla-san-antonio-drago]]";
const LINCES = "[[src:linces-nfl-culture-2026]]";
const CORREO = "[[src:linces-correo-2026-12-26]]";
const L2 = "[[src:fefa-lnfa2-page-2026-27]]";
const COPA = "[[src:fafa-and-copa-final-2026]]";
const AI = "[[src:andaluciainformacion-blue-devils-2026]]";
const EAGLES = "[[src:sevilla-eagles-web-2026]]";
const FLAG = "[[src:fafa-and-copa-flag-2026]]";
const FLAG_FINAL = "[[src:fafa-and-copa-flag-campeon-2026]] [[src:historiadeportiva-copa-flag-2026]]";
const DONDE = "[[src:fefa-donde-jugar-2026]]";
const FINAL = "[[src:fafa-and-copa-final-acta-2026]] [[src:fafa-and-copa-campeon-2026]]";

/**
 * Guide to American football in Seville and Andalusia, from city and
 * federation pages read on 28-11-2026.
 *
 * The Copa de Andalucía final was played on 29-11-2026: Jerez Jaguars beat
 * Mairena Blue Devils 33-6. The score and the quarter-by-quarter line come
 * from the Andalusian federation's match record, read on 01-12-2026. On
 * 09-12-2026 the federation's own news item of 1 December was added as a
 * second document for the 33-6 (same publisher: still no club or press
 * report), so nothing beyond those two is stated. On 29-12-2026
 * FEFA's LNFA 2 page listed a new South/Levante group with five Andalusian
 * clubs, and Sevilla Linces had confirmed by email that they play in it.
 */
export const futbolAmericanoSevilla: Article = {
  id: "futbol-americano-sevilla",
  slug: "futbol-americano-sevilla",
  title: {
    es: "Fútbol americano en Sevilla: Linces, Blue Devils, flag y dónde jugar",
    en: "American football in Seville: Linces, Blue Devils, flag and where to play",
  },
  subtitle: {
    es: "Sevilla tiene el club más antiguo de Andalucía, un campo municipal de fútbol americano en Torreblanca y un finalista de la Copa de Andalucía en el Aljarafe. Dónde entrenan, cómo apuntarse y qué se juega.",
    en: "Seville has Andalusia's oldest club, a municipal American football field in Torreblanca and a Copa de Andalucía finalist in the Aljarafe. Where they train, how to join and what is being played.",
  },
  excerpt: {
    es: "Guía del fútbol americano en Sevilla y Andalucía: Sevilla Linces y su campo de Torreblanca, Mairena Blue Devils, los clubes de flag, la Copa de Andalucía y las competiciones de 2026-27.",
    en: "A guide to American football in Seville and Andalusia: Sevilla Linces and their Torreblanca field, Mairena Blue Devils, the flag clubs, the Copa de Andalucía and the 2026-27 competitions.",
  },
  seo: {
    title: {
      es: "Fútbol americano en Sevilla: equipos, campos y cómo jugar",
      en: "American football in Seville: teams, grounds and how to play",
    },
    description: {
      es: "Equipos de fútbol americano y flag football en Sevilla: Sevilla Linces, Mairena Blue Devils, Sevilla Eagles e Híspalis. Campos, entrenamientos, Copa de Andalucía y clubes del resto de Andalucía.",
      en: "American football and flag football teams in Seville: Sevilla Linces, Mairena Blue Devils, Sevilla Eagles and Híspalis. Grounds, training, the Copa de Andalucía and clubs across Andalusia.",
    },
  },
  authorId: "jordi-sanchez",
  category: "equipos",
  tags: ["Sevilla", "Andalucía", "Sevilla Linces", "Mairena Blue Devils", "Jerez Jaguars", "Flag football", "Guía", "2026-27"],
  relatedTeamIds: ["sevilla-linces", "mairena-blue-devils", "jerez-jaguars", "granada-lions"],
  relatedCompetitionIds: ["lnfa-2"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-12-29",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-29",
  readingTimeMinutes: 5,
  sourceIds: [
    "imd-sevilla-san-antonio-drago", "sevilla-ayto-cesped-linces-2025", "linces-nfl-culture-2026", "linces-correo-2026-12-26",
    "fafa-and-copa-final-2026", "fafa-and-copa-2025-sede", "fafa-and-copa-flag-2026",
    "sevilla-eagles-web-2026", "andaluciainformacion-blue-devils-2026", "fefa-lnfa2-page-2026-27",
    "fefa-donde-jugar-2026", "mefd-deporte-federado-2025", "fafa-and-copa-final-acta-2026", "fafa-and-copa-campeon-2026",
    "fafa-and-copa-flag-campeon-2026", "historiadeportiva-copa-flag-2026",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `En la provincia hay dos clubes de tackle, Sevilla Linces en Torreblanca y Mairena Blue Devils en el Aljarafe, y clubes de flag como Sevilla Eagles. ${IMD} ${COPA} ${FLAG} Los Blue Devils fueron subcampeones de la Copa de Andalucía de 2026: perdieron la final por 33-6 ante Jerez Jaguars el 29 de noviembre en Jerez. ${FINAL}`,
        en: `The province has two tackle clubs, Sevilla Linces in Torreblanca and Mairena Blue Devils in the Aljarafe, and flag clubs such as Sevilla Eagles. ${IMD} ${COPA} ${FLAG} The Blue Devils were runners-up in the 2026 Copa de Andalucía: they lost the final 33-6 to Jerez Jaguars on 29 November in Jerez. ${FINAL}`,
      },
    },

    { type: "heading", level: 2, id: "linces", text: { es: "Sevilla Linces: el decano, en Torreblanca", en: "Sevilla Linces: the oldest club, in Torreblanca" } },
    {
      type: "paragraph",
      text: {
        es: `Fundado en 1992, Sevilla Linces se presenta como el club decano del fútbol americano andaluz. ${LINCES} Tiene algo poco común en España: un campo municipal de fútbol americano. Es el Centro Deportivo San Antonio Drago, en la calle Drago, 2, en el barrio de Torreblanca, que el propio club gestiona por concesión del Ayuntamiento. ${IMD} Su nombre en la concesión, según el club, es Instalaciones Deportivas Sevilla Linces (IDBM San Antonio Drago). ${CORREO}`,
        en: `Founded in 1992, Sevilla Linces describe themselves as the oldest American football club in Andalusia. ${LINCES} They have something rare in Spain: a municipal American football field. It is the Centro Deportivo San Antonio Drago, at Calle Drago 2 in the Torreblanca neighbourhood, which the club itself runs under a concession from the city council. ${IMD} Its name in the concession documents, the club says, is Instalaciones Deportivas Sevilla Linces (IDBM San Antonio Drago). ${CORREO}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En 2025 el Ayuntamiento invirtió cerca de 300.000 euros en la instalación, de los que 242.610 fueron para un césped artificial nuevo. [[src:sevilla-ayto-cesped-linces-2025]] Faltan por construir el gimnasio y un segundo campo, pendiente de financiación. ${CORREO} El club mantiene además un programa de 30 becas deportivas gratuitas para jóvenes del barrio. ${LINCES} El club suma, según sus datos, diez campeonatos de Andalucía sénior y uno júnior. ${CORREO} Su historia está en la ficha de [[link:teams/sevilla-linces|Sevilla Linces]].`,
        en: `In 2025 the council invested close to 300,000 euros in the facility, 242,610 of it on new artificial turf. [[src:sevilla-ayto-cesped-linces-2025]] The gym and a second field, which is awaiting funding, are still to be built. ${CORREO} The club also runs a programme of 30 free sports scholarships for young people from the neighbourhood. ${LINCES} By its own count, the club has won ten senior Andalusian championships and one junior. ${CORREO} Their history is on the [[link:teams/sevilla-linces|Sevilla Linces]] page.`,
      },
    },

    {
      type: "paragraph",
      text: {
        es: `En 2026-27 los Linces juegan la [[link:competitions/lnfa-2|LNFA 2]], la segunda categoría nacional, en el grupo Sur/Levante. ${CORREO} ${L2} Estos son sus seis partidos de la fase regular:`,
        en: `In 2026-27 the Linces play in [[link:competitions/lnfa-2|LNFA 2]], the second national tier, in the South/Levante group. ${CORREO} ${L2} These are their six regular-season games:`,
      },
    },
    {
      type: "list",
      items: [
        { es: `Domingo 17 de enero, 11:00: Sevilla Linces-Granada Lions. ${L2}`, en: `Sunday 17 January, 11:00: Sevilla Linces v Granada Lions. ${L2}` },
        { es: `Domingo 14 de febrero, hora por fijar: Mairena Blue Devils-Sevilla Linces, el derbi sevillano. ${L2}`, en: `Sunday 14 February, time to be set: Mairena Blue Devils v Sevilla Linces, the Seville derby. ${L2}` },
        { es: `Domingo 28 de febrero, 11:00: Almería Barbarians-Sevilla Linces. ${L2}`, en: `Sunday 28 February, 11:00: Almería Barbarians v Sevilla Linces. ${L2}` },
        { es: `Sábado 13 de marzo, 11:00: Sevilla Linces-Jerez Jaguars. ${L2}`, en: `Saturday 13 March, 11:00: Sevilla Linces v Jerez Jaguars. ${L2}` },
        { es: `Sábado 20 de marzo, hora por fijar: Valencia Giants-Sevilla Linces. ${L2}`, en: `Saturday 20 March, time to be set: Valencia Giants v Sevilla Linces. ${L2}` },
        { es: `Sábado 3 de abril, hora por fijar: Jerez Jaguars-Sevilla Linces. ${L2}`, en: `Saturday 3 April, time to be set: Jerez Jaguars v Sevilla Linces. ${L2}` },
      ],
    },

    { type: "heading", level: 2, id: "blue-devils", text: { es: "Mairena Blue Devils, en el Aljarafe", en: "Mairena Blue Devils, in the Aljarafe" } },
    {
      type: "paragraph",
      text: {
        es: `Nacieron en 2014 y estrenan presidente, Alfonso Chico, uno de sus fundadores. Entrenan los martes y los jueves y admiten gente nueva todo el año: «No hace falta tener experiencia ni venir con una preparación previa». ${AI} Juegan en el Polideportivo Francisco León, en la avenida Mariana de Pineda, 1, de Mairena del Aljarafe. [[src:fafa-and-copa-2025-sede]] Más datos en la ficha de [[link:teams/mairena-blue-devils|Mairena Blue Devils]].`,
        en: `They were born in 2014 and have a new president, Alfonso Chico, one of the founders. They train on Tuesdays and Thursdays and take newcomers all year round: "You need no experience and no previous preparation". ${AI} They play at the Polideportivo Francisco León, Avenida Mariana de Pineda 1, in Mairena del Aljarafe. [[src:fafa-and-copa-2025-sede]] More on the [[link:teams/mairena-blue-devils|Mairena Blue Devils]] page.`,
      },
    },

    { type: "heading", level: 2, id: "copa", text: { es: "Copa de Andalucía: Jerez Jaguars, campeón", en: "Copa de Andalucía: Jerez Jaguars are champions" } },
    {
      type: "paragraph",
      text: {
        es: `Cuatro equipos han jugado la Copa de Andalucía de 2026. Los Blue Devils ganaron su semifinal por 33-0 a Granada Lions en Mairena, y Jerez Jaguars venció 39-9 a Almería Barbarians en Viator (Almería). ${COPA} La final se jugó el domingo 29 de noviembre en el Complejo Deportivo Chapín, en Jerez de la Frontera, y la ganaron los Jaguars por 33-6. Los Blue Devils anotaron sus seis puntos en el primer cuarto; los Jaguars puntuaron en los cuatro (13, 6, 7 y 7). ${FINAL}`,
        en: `Four teams have played the 2026 Copa de Andalucía. The Blue Devils won their semi-final 33-0 against Granada Lions in Mairena, and Jerez Jaguars beat Almería Barbarians 39-9 in Viator (Almería). ${COPA} The final was played on Sunday 29 November at the Complejo Deportivo Chapín, in Jerez de la Frontera, and the Jaguars won it 33-6. The Blue Devils scored their six points in the first quarter; the Jaguars scored in all four (13, 6, 7 and 7). ${FINAL}`,
      },
    },

    { type: "heading", level: 2, id: "flag", text: { es: "Flag football en Sevilla", en: "Flag football in Seville" } },
    {
      type: "paragraph",
      text: {
        es: `Para empezar sin contacto está el C.D. Sevilla Eagles, un club solo de flag. Entrena en el complejo deportivo Vega de Triana los lunes y los miércoles de 18:30 a 20:30, tiene equipos sub-13 (desde los 9 años), sub-15, sub-17 y open, e invita a probar: «puedes asistir a cualquier entrenamiento». ${EAGLES}`,
        en: `To start without contact there is C.D. Sevilla Eagles, a flag-only club. It trains at the Vega de Triana sports complex on Mondays and Wednesdays from 18:30 to 20:30, has U13 (from age 9), U15, U17 and open teams, and invites you to try: "you can come to any training session". ${EAGLES}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Sevilla Eagles es el campeón de la VII Copa Andaluza de Flag: el sábado 12 de diciembre de 2026 ganó 13-12 la final a Alfacar Angels en Alfacar (Granada), en un torneo de 14 equipos. C.D. Híspalis, el otro club sevillano, fue tercero. ${FLAG_FINAL} La federación española lista además a Aljarafe Harriers como club de flag. ${DONDE} Cómo se juega está en [[link:articles/reglas-flag-football|nuestra guía de flag football]].`,
        en: `Sevilla Eagles are the champions of the 7th Andalusian Flag Cup: on Saturday 12 December 2026 they beat Alfacar Angels 13-12 in the final in Alfacar (Granada), in a 14-team tournament. C.D. Híspalis, the other Seville club, finished third. ${FLAG_FINAL} The Spanish federation also lists Aljarafe Harriers as a flag club. ${DONDE} How the game works is in [[link:articles/reglas-flag-football|our flag football guide]].`,
      },
    },

    { type: "heading", level: 2, id: "andalucia", text: { es: "El resto de Andalucía", en: "The rest of Andalusia" } },
    {
      type: "paragraph",
      text: {
        es: `La federación española lista 20 clubes andaluces. Con fútbol americano de contacto figuran, además de los dos sevillanos, Jerez Jaguars, Granada Lions, Almería Barbarians, Málaga Corsairs, Fuengirola Potros y Valkirias; el resto son de flag, en Córdoba, Montilla, Granada, Huelva, Estepona, Torremolinos, San Fernando y El Puerto de Santa María. ${DONDE} Andalucía sumó 572 licencias en 2025, la cuarta comunidad de España. [[src:mefd-deporte-federado-2025]]`,
        en: `The Spanish federation lists 20 Andalusian clubs. Those with tackle football are, besides the two from Seville, Jerez Jaguars, Granada Lions, Almería Barbarians, Málaga Corsairs, Fuengirola Potros and Valkirias; the rest play flag, in Córdoba, Montilla, Granada, Huelva, Estepona, Torremolinos, San Fernando and El Puerto de Santa María. ${DONDE} Andalusia had 572 licences in 2025, the fourth-highest region in Spain. [[src:mefd-deporte-federado-2025]]`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Cinco clubes andaluces juegan la LNFA 2 de 2026-27: Sevilla Linces, Mairena Blue Devils, Jerez Jaguars, Granada Lions y Almería Barbarians. Comparten el grupo Sur/Levante con Murcia Cobras, Alicante Sharks y Valencia Giants. Empieza el 16 de enero de 2027 con un Jerez Jaguars-Mairena Blue Devils, la repetición de la final de la Copa. ${L2}`,
        en: `Five Andalusian clubs play in the 2026-27 LNFA 2: Sevilla Linces, Mairena Blue Devils, Jerez Jaguars, Granada Lions and Almería Barbarians. They share the South/Levante group with Murcia Cobras, Alicante Sharks and Valencia Giants. It starts on 16 January 2027 with Jerez Jaguars v Mairena Blue Devils, a rematch of the Copa final. ${L2}`,
      },
    },

    { type: "heading", level: 2, id: "jugar", text: { es: "Cómo apuntarse", en: "How to join" } },
    {
      type: "paragraph",
      text: {
        es: "Escribe al club que te quede más cerca y pide ir a un entrenamiento: Blue Devils y Eagles lo ofrecen expresamente. Ningún club sevillano publica sus cuotas, así que pregunta por el total, licencia incluida. Los pasos, el material y las edades están en [[link:articles/como-empezar-a-jugar-futbol-americano-espana|cómo empezar a jugar al fútbol americano en España]], y todos los clubes, en el [[link:map|mapa]].",
        en: "Write to your nearest club and ask to come to a training session: the Blue Devils and the Eagles offer it explicitly. No Seville club publishes its fees, so ask for the total, licence included. The steps, equipment and ages are in [[link:articles/como-empezar-a-jugar-futbol-americano-espana|how to start playing American football in Spain]], and every club is on the [[link:map|map]].",
      },
    },

    {
      type: "placeholder",
      topic: { es: "Lo que no hemos podido confirmar", en: "What we could not confirm" },
      pending: [
        { es: "En qué años ganó Sevilla Linces sus diez campeonatos de Andalucía sénior y el júnior.", en: "The years in which Sevilla Linces won their ten senior Andalusian championships and the junior one." },
        { es: "Si habrá Liga Andaluza de tackle en 2027 y con qué equipos.", en: "Whether there will be an Andalusian tackle league in 2027, and with which teams." },
        { es: "Tarifas de licencia de la federación andaluza para 2026-27 y cuotas de los clubes.", en: "The Andalusian federation's licence fees for 2026-27 and the clubs' fees." },
        { es: "Horarios de entrenamiento de Linces; campo y horarios de C.D. Híspalis.", en: "The Linces' training times; C.D. Híspalis's ground and schedule." },
      ],
    },
  ],
};
