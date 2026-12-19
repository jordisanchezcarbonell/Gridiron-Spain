import type { Article } from "@/types";

const BASES = "[[src:fefa-bases-generales-2026-27]]";
const LIC = "[[src:fefa-reglamento-licencias-2022]]";
const FMFA2 = "[[src:fmfa-circular-2-2026-27]]";
const FMFA6 = "[[src:fmfa-circular-6-2026-27]]";
const MEFD = "[[src:mefd-deporte-federado-2025]]";
const GIANTS = "[[src:valencia-giants-jugar]]";
const CAPITALS = "[[src:madrid-capitals-web-2026]]";
const LIONS = "[[src:granada-lions-senior-2026]]";
const FLAG = "[[src:fefa-reglamento-flag-2023]]";

/**
 * Beginner's guide to joining a club in Spain. Built only on federation
 * documents and club pages. Zaragoza fees checked on 19-12-2026.
 *
 * Deliberately left out because no source was found: FEFA's own 2026-27
 * licence prices, anything from the Catalan federation (it publishes no
 * regulations or fees), and a nationwide total for starting out. Madrid's fees
 * come from a circular that was pending assembly approval; the minutes of the
 * assembly of 19-09-2026 (read on 9-12-2026) record the fees as approved but
 * list no amounts, so the article says exactly that. FEFA's 2026-27 insurance
 * rates were added on 9-12-2026; they are not the licence price.
 */
export const comoEmpezarAJugar: Article = {
  id: "como-empezar-a-jugar",
  slug: "como-empezar-a-jugar-futbol-americano-espana",
  title: {
    es: "Cómo empezar a jugar al fútbol americano en España: edades, licencia, material y cuándo apuntarse",
    en: "How to start playing American football in Spain: ages, licence, equipment and when to join",
  },
  subtitle: {
    es: "No hace falta haber jugado antes. Qué categorías hay, qué cuesta la licencia allí donde se publica, qué material presta el club y por qué el flag es la entrada más fácil.",
    en: "You do not need to have played before. Which categories exist, what the licence costs where the figure is published, what equipment the club lends and why flag is the easiest way in.",
  },
  excerpt: {
    es: "Guía para quien quiere empezar: categorías por año de nacimiento, licencia y seguro, el material obligatorio, el flag football y las fechas de la temporada 2026-27, con los documentos de las federaciones.",
    en: "A guide for beginners: categories by birth year, licence and insurance, mandatory equipment, flag football and the 2026-27 season dates, based on federation documents.",
  },
  seo: {
    title: {
      es: "Cómo empezar a jugar al fútbol americano en España",
      en: "How to start playing American football in Spain",
    },
    description: {
      es: "Encuentra un club cerca de ti y calcula cuánto cuesta jugar en 2026-27. Cuotas y licencias en Zaragoza, tarifas de Madrid y material para empezar.",
      en: "Find a club near you and work out the cost of playing in 2026-27. See Zaragoza club fees, Madrid licence rates and what equipment you need.",
    },
  },
  authorId: "jordi-sanchez",
  category: "equipos",
  tags: ["España", "Empezar a jugar", "Clubes", "Licencia", "Flag football", "LNFA", "Guía", "2026-27"],
  relatedTeamIds: ["valencia-giants", "madrid-capitals", "granada-lions"],
  relatedCompetitionIds: ["lnfa", "lnfa-femenina", "spanish-flag-bowl"],
  availableLocales: ["es", "en"],
  publishedAt: "2026-11-28",
  updatedAt: "2026-12-19",
  status: "published",
  verificationStatus: "verified",
  lastVerifiedAt: "2026-12-09",
  readingTimeMinutes: 6,
  sourceIds: [
    "fefa-bases-generales-2026-27", "fefa-reglamento-licencias-2022", "fefa-reglas-tackle-2025-26",
    "fefa-convocatoria-flag-bowl-2026", "fefa-bases-lnfa-femenina-2026-27", "fefa-calendario-2026-27",
    "fefa-reglamento-flag-2023", "fefa-nfl-acuerdo-2026", "fmfa-circular-2-2026-27", "fmfa-circular-6-2026-27",
    "mefd-deporte-federado-2025", "valencia-giants-jugar", "madrid-capitals-web-2026",
    "granada-lions-senior-2026", "marca-futbol-americano-espana-2026",
    "fmfa-acta-asamblea-2026-09-19", "fefa-seguro-2026-27",
    "hurricanes-tarifas-2026-27", "fafa-licencias-2026-27",
  ],
  content: [
    {
      type: "callout",
      title: { es: "Lo esencial", en: "The essentials" },
      text: {
        es: `[[link:nearYou|Busca un club cerca de ti]], escríbele y ve a un entrenamiento: los clubes consultados no piden experiencia previa. ${LIONS} ${CAPITALS} Para competir necesitas una licencia federativa, que incluye el seguro de accidentes. ${LIC} El casco y las hombreras suele prestarlos el club al principio. ${GIANTS} ${LIONS}`,
        en: `[[link:nearYou|Find a club near you]], write to it and go to a training session: the clubs we checked ask for no previous experience. ${LIONS} ${CAPITALS} To compete you need a federation licence, which includes accident insurance. ${LIC} The helmet and shoulder pads are usually lent by the club at first. ${GIANTS} ${LIONS}`,
      },
    },

    { type: "heading", level: 2, id: "donde", text: { es: "Dónde: 127 clubes en 2025", en: "Where: 127 clubs in 2025" } },
    {
      type: "paragraph",
      text: {
        es: `La estadística oficial del Ministerio de Educación, Formación Profesional y Deportes cuenta 127 clubes de fútbol americano y 4.553 licencias en 2025, de las que 793 son de mujeres. Cataluña (1.342 licencias) y Madrid (1.199) suman más de la mitad. ${MEFD}`,
        en: `The official statistics of Spain's Ministry of Education, Vocational Training and Sport count 127 American football clubs and 4,553 licences in 2025, 793 of them held by women. Catalonia (1,342 licences) and Madrid (1,199) account for more than half. ${MEFD}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Para encontrar el tuyo, mira el [[link:map|mapa de clubes]] o las guías por zona: [[link:articles/equipos-futbol-americano-madrid|Madrid]], [[link:articles/football-en-barcelona|Barcelona]], [[link:articles/futbol-americano-valencia|Valencia]], [[link:articles/futbol-americano-murcia|Murcia]], [[link:articles/futbol-americano-zaragoza|Zaragoza]], [[link:articles/futbol-americano-sevilla|Sevilla]], [[link:articles/futbol-americano-granada|Granada]], [[link:articles/futbol-americano-mallorca|Mallorca]] y [[link:articles/futbol-americano-asturias-cantabria-pais-vasco|Asturias, Cantabria y País Vasco]].",
        en: "To find yours, check the [[link:map|club map]] or the area guides: [[link:articles/equipos-futbol-americano-madrid|Madrid]], [[link:articles/football-en-barcelona|Barcelona]], [[link:articles/futbol-americano-valencia|Valencia]], [[link:articles/futbol-americano-murcia|Murcia]], [[link:articles/futbol-americano-zaragoza|Zaragoza]], [[link:articles/futbol-americano-sevilla|Seville]], [[link:articles/futbol-americano-granada|Granada]], [[link:articles/futbol-americano-mallorca|Mallorca]] and [[link:articles/futbol-americano-asturias-cantabria-pais-vasco|Asturias, Cantabria and the Basque Country]].",
      },
    },

    { type: "heading", level: 2, id: "edades", text: { es: "Categorías y edades en 2026-27", en: "Categories and ages in 2026-27" } },
    {
      type: "paragraph",
      text: {
        es: `Las categorías van por año de nacimiento. Estas son las de las competiciones nacionales de fútbol americano con contacto (tackle) esta temporada. ${BASES}`,
        en: `Categories go by birth year. These are the ones for this season's national tackle football competitions. ${BASES}`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Sénior (LNFA, 11 contra 11): nacidos en 2009 o antes.", en: "Senior (LNFA, 11-a-side): born in 2009 or earlier." },
        { es: "Femenina (LNFA Femenina, 7 contra 7): nacidas en 2009 o antes.", en: "Women (LNFA Femenina, 7-a-side): born in 2009 or earlier." },
        { es: "Júnior (sub-19, mixta, 11 contra 11): nacidos entre 2008 y 2011.", en: "Junior (under-19, mixed, 11-a-side): born between 2008 and 2011." },
        { es: "Cadete (sub-17, mixta, 7 contra 7): nacidos entre 2010 y 2013.", en: "Cadet (under-17, mixed, 7-a-side): born between 2010 and 2013." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "Por debajo de esas edades se juega a flag. Cada federación autonómica fija además sus propias categorías, así que el club te dirá en cuál entras. La federación catalana no publica en su web ni las edades ni las tarifas.",
        en: "Below those ages, children play flag. Each regional federation also sets its own categories, so the club will tell you which one you fall into. The Catalan federation publishes neither ages nor fees on its website.",
      },
    },

    { type: "heading", level: 2, id: "licencia", text: { es: "La licencia federativa", en: "The federation licence" } },
    {
      type: "paragraph",
      text: {
        es: `Para jugar partidos oficiales hace falta una licencia deportiva, que expide la federación de tu comunidad y tramita el club. Lleva aparejado un seguro de accidentes deportivos y debe presentarse al menos tres días antes de tu primer partido. El reglamento de la federación española prevé un certificado médico de aptitud o una declaración jurada, «según se determine». ${LIC} Los menores necesitan la autorización firmada de padre, madre o tutor. ${FMFA2}`,
        en: `To play official games you need a sports licence, issued by your region's federation and processed by the club. It carries sports accident insurance and must be filed at least three days before your first game. The Spanish federation's regulations provide for a medical certificate of fitness or a sworn declaration, "as determined". ${LIC} Minors need signed authorisation from a parent or guardian. ${FMFA2}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: `El precio cambia según la comunidad. En Madrid, la circular de 2026-27 dejaba estas tarifas sujetas a la aprobación de la asamblea de septiembre. ${FMFA2} El acta de esa asamblea, del 19 de septiembre, recoge que las tarifas federativas se aprobaron con cinco votos a favor, uno en contra y tres abstenciones, aunque no detalla los importes. [[src:fmfa-acta-asamblea-2026-09-19]]`,
        en: `The price varies by region. Madrid’s 2026-27 circular listed the following fees subject to approval at the September assembly. ${FMFA2} The minutes of that assembly, held on 19 September, record that the federation's fees were approved by five votes to one with three abstentions, although they do not list the amounts. [[src:fmfa-acta-asamblea-2026-09-19]]`,
      },
    },
    {
      type: "list",
      items: [
        { es: "Tackle sénior (nacidos en 2006 o antes): 225 euros.", en: "Senior tackle (born 2006 or earlier): 225 euros." },
        { es: "Tackle juvenil (nacidos en 2007): 125 euros.", en: "Youth tackle (born 2007): 125 euros." },
        { es: "Tackle de sub-19 a sub-13: 90 euros.", en: "Tackle, under-19 to under-13: 90 euros." },
        { es: "Flag sénior (nacidos en 2007 o antes): 105 euros.", en: "Senior flag (born 2007 or earlier): 105 euros." },
        { es: "Flag de sub-19 a sub-9: 70 euros.", en: "Flag, under-19 to under-9: 70 euros." },
      ],
    },
    {
      type: "paragraph",
      text: {
        es: "A la licencia se suma la cuota del club, que cada uno fija por su cuenta. La federación española no tiene publicados sus precios de licencia de 2026-27: el documento enlazado en su web es el de 2024-25. Sí ha comunicado a los clubes las tarifas del seguro de accidentes para esta temporada, un 12 % más altas que las anteriores: 47,04 euros en flag júnior, 80,64 en flag sénior, 115,36 en tackle júnior y 263,20 en tackle sénior. [[src:fefa-seguro-2026-27]] Pregunta siempre al club por el total antes de inscribirte.",
        en: "On top of the licence comes the club fee, which each club sets itself. The Spanish federation has not published its 2026-27 licence prices: the document linked on its website is the 2024-25 one. It has told clubs the accident-insurance rates for this season, 12% higher than before: 47.04 euros for junior flag, 80.64 for senior flag, 115.36 for junior tackle and 263.20 for senior tackle. [[src:fefa-seguro-2026-27]] Always ask the club for the total before signing up.",
      },
    },

    { type: "heading", level: 2, id: "cuanto-cuesta", text: { es: "¿Cuánto cuesta jugar al fútbol americano? El ejemplo de Zaragoza", en: "How much does it cost to play? An example from Zaragoza" } },
    {
      type: "paragraph",
      text: {
        es: "Para un jugador nuevo de los [[link:articles/futbol-americano-zaragoza|Zaragoza Hurricanes]], el flag sénior cuesta 433 euros en 2026-27. Son 264 de cuota y 169 de licencia. En tackle sénior, la licencia sube a 319 euros. Con la cuota del club, el total es de 679 euros en el equipo femenino y 799 en el masculino. Son precios de este club con pago único. [[src:hurricanes-tarifas-2026-27]] [[src:fafa-licencias-2026-27]]",
        en: "A new senior flag player with the [[link:articles/futbol-americano-zaragoza|Zaragoza Hurricanes]] pays €433 in 2026-27. That covers a €264 club fee and a €169 licence. The senior tackle licence costs €319. Including club fees, the total is €679 for the women’s team and €799 for the men’s. These are this club’s prices for payment in full. [[src:hurricanes-tarifas-2026-27]] [[src:fafa-licencias-2026-27]]",
      },
    },
    {
      type: "paragraph",
      text: {
        es: "¿Y si pagas a plazos? En el mismo club, el flag sénior pasa a 466 euros, el tackle femenino a 724 y el masculino a 859. Antes de apuntarte, pide el precio de la temporada completa y pregunta si incluye el material. [[src:hurricanes-tarifas-2026-27]]",
        en: "Paying in instalments? At the same club, senior flag then costs €466, women’s tackle €724 and men’s tackle €859. Ask for the full season price and check whether it includes equipment. [[src:hurricanes-tarifas-2026-27]]",
      },
    },

    { type: "heading", level: 2, id: "material", text: { es: "El material: qué es obligatorio y qué presta el club", en: "Equipment: what is mandatory and what the club lends" } },
    {
      type: "paragraph",
      text: {
        es: "En tackle, el reglamento obliga a llevar casco, hombreras, protecciones de cadera, protectores de muslos, rodilleras, protector bucal, camiseta, pantalones y calcetines. [[src:fefa-reglas-tackle-2025-26]]",
        en: "In tackle, the rules require a helmet, shoulder pads, hip pads, thigh guards, knee pads, a mouthguard, jersey, pants and socks. [[src:fefa-reglas-tackle-2025-26]]",
      },
    },
    {
      type: "paragraph",
      text: {
        es: `Lo caro, casco y hombreras, no suele comprarse el primer año. Valencia Giants presta coraza, casco y equipaciones durante la primera temporada, y el jugador solo compra «un bucal y unas botas aptas para césped artificial, con taco no metálico». ${GIANTS} Granada Lions también cede material a los nuevos durante su primera temporada. ${LIONS} No todos los clubes lo hacen igual, así que es otra pregunta para el primer día.`,
        en: `The expensive items, helmet and shoulder pads, are not usually bought in the first year. Valencia Giants lend shoulder pads, helmet and kit for the first season, and the player only buys "a mouthguard and boots suitable for artificial turf, with non-metal studs". ${GIANTS} Granada Lions also lend equipment to newcomers during their first season. ${LIONS} Not every club does it the same way, so it is another question for day one.`,
      },
    },
    {
      type: "quote",
      text: {
        es: "Es difícil conseguir el material, es difícil conseguir campos y horarios en los campos.",
        en: "It is hard to get equipment, hard to get pitches and time slots on them.",
      },
      attribution: {
        es: "José Enrique Hernández, uno de los capitanes de Madrid Capitals, en MARCA",
        en: "José Enrique Hernández, one of the Madrid Capitals captains, in MARCA",
      },
    },

    { type: "heading", level: 2, id: "flag", text: { es: "El flag, la entrada más fácil", en: "Flag, the easiest way in" } },
    {
      type: "paragraph",
      text: {
        es: `El flag football se juega cinco contra cinco y sin contacto: no se permite bloquear ni placar, y la jugada acaba cuando el defensor arranca una de las cintas que lleva el atacante. ${FLAG} No hay casco ni hombreras. En las competiciones de Madrid se exige pantalón sin bolsillos, cinturón con dos cintas y protector bucal. ${FMFA6}`,
        en: `Flag football is played five-a-side with no contact: blocking and tackling are not allowed, and the play ends when a defender pulls one of the flags the attacker wears. ${FLAG} There is no helmet and no shoulder pads. Madrid's competitions require pants without pockets, a belt with two flags and a mouthguard. ${FMFA6}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "Es además la vía para los más pequeños y admite equipos mixtos: en el campeonato nacional de 2026 hubo categorías sub-11, sub-13, sub-15 y sub-17, y tanto en ellas como en la sénior open podían jugar deportistas de ambos sexos. [[src:fefa-convocatoria-flag-bowl-2026]] El flag será olímpico en Los Ángeles 2028, y la federación lo señala como su vía principal para captar nuevos practicantes. [[src:fefa-nfl-acuerdo-2026]] Las reglas, explicadas, están en [[link:articles/reglas-flag-football|nuestra guía de flag football]].",
        en: "It is also the route for the youngest players and allows mixed teams: the 2026 national championship had under-11, under-13, under-15 and under-17 categories, and athletes of both sexes could play in them and in the senior open. [[src:fefa-convocatoria-flag-bowl-2026]] Flag will be an Olympic sport at Los Angeles 2028, and the federation names it as its main route for attracting new players. [[src:fefa-nfl-acuerdo-2026]] The rules are explained in [[link:articles/reglas-flag-football|our flag football guide]].",
      },
    },

    { type: "heading", level: 2, id: "femenino", text: { es: "Fútbol americano femenino", en: "Women's football" } },
    {
      type: "paragraph",
      text: {
        es: "La liga nacional femenina de tackle se juega siete contra siete. En 2026-27 la disputan cinco clubes: Barberà Rookies, L'Hospitalet Pioners, Zaragoza Hurricanes, Osos Rivas y Valencia Firebats. Las fechas reservadas van del 23 de enero al fin de semana del 15 y 16 de mayo de 2027. [[src:fefa-bases-lnfa-femenina-2026-27]]",
        en: "The national women's tackle league is played seven-a-side. In 2026-27 five clubs take part: Barberà Rookies, L'Hospitalet Pioners, Zaragoza Hurricanes, Osos Rivas and Valencia Firebats. The reserved dates run from 23 January to the weekend of 15-16 May 2027. [[src:fefa-bases-lnfa-femenina-2026-27]]",
      },
    },

    { type: "heading", level: 2, id: "cuando", text: { es: "Cuándo apuntarse", en: "When to join" } },
    {
      type: "paragraph",
      text: {
        es: `La temporada federativa va del 1 de septiembre al 31 de agosto, y la pretemporada arranca en septiembre: es el mejor momento para entrar. ${BASES} ${LIONS} Pero no el único. Granada Lions habla de «incorporación continua», Valencia Giants invita a ir «a cualquier entrenamiento a probar» y Madrid Capitals ofrece una prueba gratuita, sin material ni experiencia. ${LIONS} ${GIANTS} ${CAPITALS}`,
        en: `The federation season runs from 1 September to 31 August, and pre-season starts in September: that is the best time to join. ${BASES} ${LIONS} But not the only one. Granada Lions speak of players joining all year round, Valencia Giants invite you to "come to any training session to try" and Madrid Capitals offer a free trial with no equipment or experience needed. ${LIONS} ${GIANTS} ${CAPITALS}`,
      },
    },
    {
      type: "paragraph",
      text: {
        es: "La liga nacional masculina empieza el fin de semana del 16 y 17 de enero de 2027 y termina con la final del 22 de mayo. [[src:fefa-calendario-2026-27]] Si te apuntas ahora, llegas a tiempo de entrenar antes de que empiece. Cómo se organiza la competición está en [[link:articles/liga-espanola-futbol-americano|la guía de la liga española]].",
        en: "The national men's league starts on the weekend of 16-17 January 2027 and ends with the final on 22 May. [[src:fefa-calendario-2026-27]] If you sign up now, you will have time to train before it begins. How the competition is organised is covered in [[link:articles/liga-espanola-futbol-americano|the Spanish league guide]].",
      },
    },

    { type: "heading", level: 2, id: "preguntas", text: { es: "Qué preguntar al club", en: "What to ask the club" } },
    {
      type: "list",
      items: [
        { es: "Cuánto cuesta en total: licencia más cuota del club.", en: "The total cost: licence plus club fee." },
        { es: "Qué material presta, durante cuánto tiempo y qué tienes que comprar tú.", en: "What equipment it lends, for how long, and what you have to buy yourself." },
        { es: "Si puedes probar uno o varios entrenamientos antes de pagar.", en: "Whether you can try one or more training sessions before paying." },
        { es: "Días, horario y campo de entrenamiento.", en: "Training days, times and ground." },
        { es: "Qué documentación piden: en Madrid, foto reciente, DNI, NIE o pasaporte y, si eres menor, la autorización firmada.", en: "Which documents it needs: in Madrid, a recent photo, national ID, NIE or passport and, for minors, the signed authorisation." },
      ],
    },

    { type: "heading", level: 2, id: "pendiente", text: { es: "Lo que no hemos podido confirmar", en: "What we could not confirm" } },
    {
      type: "list",
      items: [
        { es: "Los precios de licencia de la federación española para 2026-27 (solo ha publicado las tarifas del seguro) y los de las federaciones que no los publican, entre ellas la catalana.", en: "The Spanish federation's licence prices for 2026-27 (it has only published the insurance rates) and those of federations that do not publish them, the Catalan one among them." },
        { es: "Si las tarifas que aprobó la asamblea de la federación madrileña son, sin cambios, las de su circular de julio: el acta no da los importes y la circular no se ha actualizado.", en: "Whether the fees the Madrid federation's assembly approved are, unchanged, those in its July circular: the minutes give no amounts and the circular has not been updated." },
        { es: "Si el reconocimiento médico es obligatorio en todas las comunidades.", en: "Whether a medical examination is mandatory in every region." },
      ],
    },
  ],
};
