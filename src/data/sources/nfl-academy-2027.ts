import type { Source } from "@/types/common";

const A = "2026-12-29";

/** Sources for the NFL Academy guide. All pages were read on 29-12-2026. */
export const nflAcademy2027Sources: Source[] = [
  { id: "nfl-academy-faq-2026", title: "Frequently asked questions (Europe-Africa)", publisher: "NFL Academy", url: "https://www.nflacademy.com/nfl-academy-europe-africa/frequently-asked-questions/", accessedAt: A, sourceType: "league-official", notes: { es: "Solo en inglés. El 29-12-2026 sus edades seguían referidas al 31 de agosto de 2026.", en: "English only. On 29-12-2026 its age rule still referred to 31 August 2026." } },
  { id: "nfl-academy-camps-2027", title: "Camps & Recruitment (Europe-Africa)", publisher: "NFL Academy", url: "https://www.nflacademy.com/nfl-academy-europe-africa/camps-recruitment/", accessedAt: A, sourceType: "league-official", notes: { es: "Pruebas de Monterrey, Ciudad de México y Loughborough. Dice que la inscripción cierra diez días antes.", en: "Monterrey, Mexico City and Loughborough combines. Says applications close ten days before." } },
  { id: "nfl-academy-loughborough-combine-2027", title: "NFL Academy Loughborough Combine, 7th February 2027", publisher: "NFL Academy / Loughborough College", url: "https://nfl-academy.loucoll.ac.uk/event/loughborough-feb-27", accessedAt: A, sourceType: "league-official", notes: { es: "Página de inscripción. Cierre: 23 de enero a las 12:00.", en: "Sign-up page. Closing date: 23 January, 12 noon." } },
  { id: "nfl-academy-application-2026", title: "Application page", publisher: "NFL Academy", url: "https://www.nflacademy.com/application-page/", accessedAt: A, sourceType: "league-official", notes: { es: "Pide haber nacido después del 15 de junio de 2007; las pruebas de 2027 dicen 2008.", en: "Asks for a birth date after 15 June 2007; the 2027 combines say 2008." } },
  { id: "nfl-academy-about-2026", title: "About the NFL Academy", publisher: "NFL Academy", url: "https://www.nflacademy.com/about/", accessedAt: A, sourceType: "league-official" },
  { id: "nfl-academy-life-2026", title: "Life at the Academy", publisher: "NFL Academy", url: "https://www.nflacademy.com/nfl-academy-europe-africa/life-at-the-academy/", accessedAt: A, sourceType: "league-official" },
  { id: "nfl-academy-spain-2025", title: "NFL's U.K.-based Academy program announces first-ever games in Spain", publisher: "NFL Academy", url: "https://www.nflacademy.com/nfls-u-k-based-academy-program-announces-first-ever-games-in-spain/", publishedAt: "2025-11-03", accessedAt: A, sourceType: "league-official" },
  { id: "govuk-eta-2026", title: "Apply for an electronic travel authorisation (ETA)", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta", accessedAt: A, sourceType: "other" },
  { id: "govuk-student-visa-2026", title: "Student visa", publisher: "GOV.UK", url: "https://www.gov.uk/student-visa", accessedAt: A, sourceType: "other" },
  { id: "govuk-child-student-visa-2026", title: "Child Student visa", publisher: "GOV.UK", url: "https://www.gov.uk/child-study-visa", accessedAt: A, sourceType: "other" },
];
