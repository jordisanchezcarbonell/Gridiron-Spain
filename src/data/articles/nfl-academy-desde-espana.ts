import type { Article } from "@/types";

const FAQ = "[[src:nfl-academy-faq-2026]]";
const CAMPS = "[[src:nfl-academy-camps-2027]]";
const COMBINE = "[[src:nfl-academy-loughborough-combine-2027]]";
const APPLY = "[[src:nfl-academy-application-2026]]";
const ABOUT = "[[src:nfl-academy-about-2026]]";
const LIFE = "[[src:nfl-academy-life-2026]]";
const SPAIN = "[[src:nfl-academy-spain-2025]]";
const ROSTER = "[[src:nfl-academy-roster-2026-27]]";
const GABARRO = "[[src:infobae-gabarro-2026]]";
const U19 = "[[src:fefa-u19-nfl-academy-2026]]";
const ETA = "[[src:govuk-eta-2026]]";
const VISA = "[[src:govuk-student-visa-2026]]";
const CHILD = "[[src:govuk-child-student-visa-2026]]";

/**
 * How to get into the NFL Academy from Spain. Approved by the editor on
 * 29-12-2026.
 *
 * Deliberately left out: any price (the Academy publishes none; Loughborough
 * College's general international fee is not the Academy's), and which UK visa
 * its students use. The combine deadline is the sign-up page's (23 January at
 * noon), earlier than the "ten days before" on the general camps page.
 */
export const nflAcademyDesdeEspana: Article = {
  id: "nfl-academy-desde-espana",
  slug: "como-entrar-nfl-academy-desde-espana",
  title: {
    es: "Cómo entrar en la NFL Academy desde España: edad, prueba de febrero, becas y visado",
    en: "How to join the NFL Academy from Spain: age, February combine, scholarships and visa",
  },
  subtitle: {
    es: "La próxima prueba en Inglaterra es el 7 de febrero de 2027 y la inscripción cierra el 23 de enero a mediodía. No hace falta haber jugado antes.",
    en: "The next combine in England is on 7 February 2027 and applications close at noon on 23 January. You do not need to have played before.",
  },
  excerpt: {
    es: "Guía en español para solicitar plaza en la NFL Academy de Loughborough: quién puede ir, cómo es la prueba de febrero, qué se sabe del precio y las becas, y qué papeles pide el Reino Unido.",
    en: "A guide to applying to the NFL Academy in Loughborough from Spain: who can go, the February combine, what is known about cost and scholarships, and the UK entry rules.",
  },
  seo: {
    title: {
      es: "Cómo entrar en la NFL Academy desde España",
      en: "How to join the NFL Academy from Spain",
    },
    description: {
      es: "Prueba el 7 de febrero de 2027 en Loughborough; inscripción hasta el 23 de enero. Edad, vídeo, becas y visado para entrar en la NFL Academy desde España.",
      en: "Combine on 7 February 2027 in Loughborough; apply by 23 January. Age, video, scholarships and visa rules for joining the NFL Academy from Spain.",
    },
  },
  authorId: "jordi-sanchez",
  category: "equipos",
  tags: ["NFL Academy", "Españoles", "Empezar a jugar", "Loughborough", "Becas", "Guía", "2027"],
  relatedTeamIds: [],
  relatedCompetitionIds: [],
  availableLocales: ["es", "en"],
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-29",
  readingTimeMinutes: 5,
  sourceIds: [
    "nfl-academy-faq-2026", "nfl-academy-camps-2027", "nfl-academy-loughborough-combine-2027",
    "nfl-academy-application-2026", "nfl-academy-about-2026", "nfl-academy-life-2026",
    "nfl-academy-spain-2025", "nfl-academy-roster-2026-27", "infobae-gabarro-2026",
    "fefa-u19-nfl-academy-2026", "govuk-eta-2026", "govuk-student-visa-2026", "govuk-child-student-visa-2026",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `La próxima prueba es el domingo 7 de febrero de 2027 en Loughborough (Inglaterra), para jóvenes de 15 a 18 años nacidos después del 15 de junio de 2008. La inscripción cierra el 23 de enero a las 12:00 y el viaje lo paga cada aspirante. ${COMBINE} No se exige experiencia en fútbol americano. ${FAQ}`,
        en: `The next combine is on Sunday 7 February 2027 in Loughborough, England, for people aged 15 to 18 born after 15 June 2008. Applications close at 12 noon on 23 January and applicants pay for their own travel. ${COMBINE} No American football experience is required. ${FAQ}`,
      },
    },

    { type: "heading", level: 2, id: "que-es", text: { es: "Qué es la NFL Academy", en: "What the NFL Academy is" } },
    {
      type: "paragraph",
      text: {
        es: `Es un programa de la NFL que combina estudios de secundaria a tiempo completo con entrenamiento de fútbol americano. Nació en mayo de 2019 y desde el verano de 2022 está en Loughborough, en el centro de Inglaterra. ${ABOUT} Las clases son en Loughborough College, que también ofrece alojamiento. ${LIFE}`,
        en: `It is an NFL programme that combines full-time high-school education with American football training. It was launched in May 2019 and has been based in Loughborough, in the middle of England, since the summer of 2022. ${ABOUT} Classes are at Loughborough College, which also offers accommodation. ${LIFE}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `La plantilla de 2026-27 tiene 70 jugadores de 21 países. Según la Academy, más de 50 antiguos alumnos juegan en universidades de Estados Unidos, más de 30 de ellos en la División I. ${ROSTER}`,
        en: `The 2026-27 roster has 70 players from 21 countries. According to the Academy, more than 50 former students play for US colleges, over 30 of them in Division I. ${ROSTER}`,
      },
    },

    { type: "heading", level: 2, id: "requisitos", text: { es: "Quién puede solicitar plaza", en: "Who can apply" } },
    {
      type: "list",
      items: [
        { es: `Edad: de 16 a 18 años al empezar el curso. La web oficial aún da la regla del curso pasado, con fecha del 31 de agosto de 2026. ${FAQ} Para la prueba de febrero vale lo que pone en su inscripción: de 15 a 18 años y haber nacido después del 15 de junio de 2008. ${COMBINE}`, en: `Age: 16 to 18 at the start of the school year. The official site still shows last year's rule, dated 31 August 2026. ${FAQ} For the February combine, go by its sign-up page: aged 15 to 18 and born after 15 June 2008. ${COMBINE}` },
        { es: `Procedencia: aceptan a estudiantes de fuera del Reino Unido, siempre que puedan estudiar allí legalmente. ${FAQ}`, en: `Where you are from: students from outside the UK are accepted, as long as they are eligible to study there. ${FAQ}` },
        { es: `Experiencia: no hace falta. Hay alumnos que vienen del rugby, el atletismo o el baloncesto. ${FAQ}`, en: `Experience: none needed. Some students come from rugby, athletics or basketball. ${FAQ}` },
        { es: `Notas: las revisan todas para comprobar que el aspirante puede entrar. No publican una nota mínima. ${FAQ}`, en: `Grades: everyone's are reviewed to confirm they are eligible. No minimum is published. ${FAQ}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Ojo con una contradicción: la página general de solicitud pide haber nacido después del 15 de junio de 2007, un año antes que la prueba. ${APPLY} Si naciste entre esas dos fechas, pregunta a la Academy antes de comprar ningún billete.`,
        en: `Watch out for a contradiction: the general application page asks for a birth date after 15 June 2007, a year earlier than the combine. ${APPLY} If you were born between those two dates, ask the Academy before buying any tickets.`,
      },
    },

    { type: "heading", level: 2, id: "prueba", text: { es: "La prueba del 7 de febrero", en: "The 7 February combine" } },
    {
      type: "list",
      items: [
        { es: `Lugar: campo de fútbol americano PEC de la Universidad de Loughborough, Towers Way, LE11 3TU. ${COMBINE}`, en: `Venue: Loughborough University, PEC Football Field, Towers Way, LE11 3TU. ${COMBINE}` },
        { es: `Llegada: registro de 10:15 a 11:00, hora británica, según la página de pruebas. ${CAMPS} La de inscripción todavía lo da por confirmar. ${COMBINE}`, en: `Arrival: registration from 10:15 to 11:00, according to the combines page. ${CAMPS} The sign-up page still lists it as to be confirmed. ${COMBINE}` },
        { es: `Inscripción: hasta el 23 de enero a las 12:00. ${COMBINE} La página general dice «diez días antes», que sería más tarde. ${CAMPS} Quédate con la fecha más temprana.`, en: `Deadline: 23 January at 12 noon. ${COMBINE} The general page says "10 days before the event", which would be later. ${CAMPS} Go by the earlier date.` },
        { es: `Selección: apuntarse no garantiza ir. Avisan a todos, seleccionados o no, siete días antes. ${COMBINE}`, en: `Selection: applying does not guarantee a place. Everyone is told whether they have been selected seven days in advance. ${COMBINE}` },
        { es: `Menores de 16: deben ir con su padre, madre o tutor, que tiene que quedarse toda la sesión. ${COMBINE}`, en: `Under-16s: a parent or guardian must come and stay for the whole session. ${COMBINE}` },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: `Como la respuesta llega solo una semana antes, conviene buscar un billete que se pueda cambiar o cancelar. La inscripción se hace en la página oficial de la prueba. ${COMBINE}`,
        en: `Because the answer comes only a week before, look for a ticket you can change or cancel. You sign up on the official combine page. ${COMBINE}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `En España hubo una prueba el 16 de noviembre de 2025, en el polideportivo José Caballero, para jóvenes de 15 a 18 años. ${SPAIN} Ahora mismo no hay ninguna española anunciada: las otras dos de enero son en Monterrey y Ciudad de México. ${CAMPS}`,
        en: `Spain hosted a combine on 16 November 2025, at the José Caballero sports centre, for people aged 15 to 18. ${SPAIN} None is currently listed in Spain: the other two, in January, are in Monterrey and Mexico City. ${CAMPS}`,
      },
    },

    { type: "heading", level: 2, id: "solicitud", text: { es: "Qué preparar para la solicitud", en: "What to prepare for your application" } },
    {
      type: "paragraph",
      text: {
        es: `El formulario pide tus datos, tus estudios y enlaces a vídeos deportivos. Prefieren partidos de fútbol americano, pero no son obligatorios: sirve cualquier vídeo que muestre velocidad, potencia y agilidad. ${FAQ} Dan ejemplos sencillos, como saltos al cajón o un mate de baloncesto, y aceptan jugadas de cualquier deporte. ${CAMPS}`,
        en: `The form asks for your personal details, your education and links to athletic video. American football game film is preferred but not required: anything that shows speed, power and agility helps. ${FAQ} Their examples are simple, such as box jumps or dunking a basketball, and highlights from all sports are welcome. ${CAMPS}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Si aún no tienes la edad, también puedes enviar tu vídeo para que los entrenadores te conozcan. ${FAQ}`,
        en: `If you are still too young, you can send your video anyway so the coaches know about you. ${FAQ}`,
      },
    },

    { type: "heading", level: 2, id: "precio", text: { es: "Cuánto cuesta y qué becas hay", en: "Cost and scholarships" } },
    {
      type: "paragraph",
      text: {
        es: `La Academy no publica el precio. Dice que habrá algunas becas y que quien no consiga una tendrá que pagar el programa. También pide que nadie deje de presentarse por dinero: cada caso se habla en privado con la familia. ${FAQ} Antes de aceptar una plaza, pide por escrito cuánto cuestan los estudios, el alojamiento, las comidas y los viajes, y qué parte cubre la beca.`,
        en: `The Academy does not publish its price. It says some scholarships will be available and that those who do not get one will have to pay for the programme. It also asks people not to be put off by money: each case is discussed privately with the family. ${FAQ} Before accepting a place, ask in writing what tuition, accommodation, meals and travel cost, and how much a scholarship covers.`,
      },
    },

    { type: "heading", level: 2, id: "papeles", text: { es: "Papeles para viajar y para estudiar", en: "Paperwork for travelling and studying" } },
    {
      type: "paragraph",
      text: {
        es: `Para visitas de hasta seis meses, los europeos suelen necesitar una autorización electrónica de viaje (ETA), no un visado. Cuesta 20 libras y no garantiza la entrada. ${ETA} Comprueba en la web del Gobierno británico qué te corresponde por tu nacionalidad y por el motivo del viaje.`,
        en: `For visits of up to six months, Europeans usually need an electronic travel authorisation (ETA) rather than a visa. It costs £20 and does not guarantee entry. ${ETA} Check on the UK government website what applies to your nationality and reason for travel.`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Para quedarse a estudiar, el visado general de estudiante se puede pedir desde los 16 años. Exige una plaza en un centro autorizado, dinero suficiente, saber inglés y, con 16 o 17 años, el permiso de los padres. Pedirlo desde fuera del Reino Unido cuesta 558 libras, más un recargo sanitario. ${VISA} Existe otro para menores, de 4 a 17 años, pensado para colegios privados. ${CHILD} La Academy no indica en su web cuál usan sus alumnos: pregúntaselo.`,
        en: `To stay and study, you can apply for the general Student visa from the age of 16. It requires a place with a licensed sponsor, enough money, English and, at 16 or 17, parental consent. Applying from outside the UK costs £558, plus a healthcare surcharge. ${VISA} There is another visa for those aged 4 to 17, for study at independent schools. ${CHILD} The Academy's website does not say which one its students use: ask them.`,
      },
    },

    { type: "heading", level: 2, id: "ncaa", text: { es: "Si tu objetivo es la universidad en Estados Unidos", en: "If your goal is college football in the US" } },
    {
      type: "paragraph",
      text: {
        es: `Mira bien tu fecha de nacimiento. La Academy avisa de un cambio en las normas de la NCAA, el deporte universitario estadounidense: quien cumpla 19 años antes del 1 de septiembre de 2027 y entre en la Academy perderá una temporada y podrá jugar cuatro en la universidad. Quien los cumpla ese día o después conservará cinco. ${COMBINE}`,
        en: `Check your birth date. The Academy warns of a change in NCAA eligibility rules: anyone who turns 19 before 1 September 2027 and joins the Academy will lose one season, leaving four in college. Those who turn 19 on or after that day will keep five. ${COMBINE}`,
      },
    },

    { type: "heading", level: 2, id: "espanoles", text: { es: "Los españoles que ya han pasado por allí", en: "The Spaniards who have been there" } },
    {
      type: "paragraph",
      text: {
        es: `Tom Gabarró, barcelonés formado en Pagesos y Badalona Dracs, es el único español de la plantilla de 2026-27. ${ROSTER} ${GABARRO} El curso anterior coincidió con el receptor Adrián Bermúdez. El coordinador defensivo de aquel equipo, Daniel Docal, descubrió este deporte en Osos Rivas. ${SPAIN}`,
        en: `Tom Gabarró, from Barcelona, who came through Pagesos and Badalona Dracs, is the only Spaniard on the 2026-27 roster. ${ROSTER} ${GABARRO} The year before, wide receiver Adrián Bermúdez was there too. That team's defensive coordinator, Daniel Docal, discovered the sport with Osos Rivas. ${SPAIN}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Para hacerse una idea del nivel: el 7 de noviembre de 2026, la Academy ganó 56-9 a la selección española sub-19 en Las Rozas. ${U19} En nuestro [[link:articles/jugadores-espanoles-futbol-americano-extranjero-2026|censo de españoles fuera]] están los demás jugadores que compiten en otros países.`,
        en: `To get a sense of the level: on 7 November 2026 the Academy beat Spain's under-19 national team 56-9 in Las Rozas. ${U19} Our [[link:articles/jugadores-espanoles-futbol-americano-extranjero-2026|census of Spaniards abroad]] lists the others playing in other countries.`,
      },
    },

    { type: "heading", level: 2, id: "mientras", text: { es: "Si no te cogen o aún eres joven", en: "If you are not selected or still too young" } },
    {
      type: "paragraph",
      text: {
        es: `Empieza en un club. [[link:nearYou|Busca uno cerca de ti]] y lee nuestra [[link:articles/como-empezar-a-jugar-futbol-americano-espana|guía para empezar a jugar]], con las edades, la licencia y el material. Además, así tendrás vídeos de partidos para la próxima solicitud.`,
        en: `Start at a club. [[link:nearYou|Find one near you]] and read our [[link:articles/como-empezar-a-jugar-futbol-americano-espana|guide to start playing]], which covers ages, licences and equipment. It will also give you game film for your next application.`,
      },
    },

    { type: "heading", level: 2, id: "sin-confirmar", text: { es: "Lo que no hemos podido confirmar", en: "What we could not confirm" } },
    {
      type: "list",
      items: [
        { es: "El precio del programa y cuántas becas hay.", en: "The programme's price and how many scholarships there are." },
        { es: "Las condiciones definitivas de ingreso para el curso 2027-28.", en: "The final entry requirements for 2027-28." },
        { es: "Qué nivel de inglés piden y qué visado usan los alumnos españoles.", en: "The level of English required and which visa Spanish students use." },
        { es: "Si habrá otra prueba en España en 2027.", en: "Whether there will be another combine in Spain in 2027." },
      ],
    },
  ],
};
