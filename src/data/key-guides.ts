import type { LocalizedString } from "@/types/common";

/**
 * Evergreen guides promoted from the home page and the footer of every
 * page. They answer what people in Spain search for during the season, and a
 * steady set of internal links is what tells search engines they matter more
 * than a dated recap. Review the list when the season ends.
 */
export const keyGuides: Array<{ slug: string; label: LocalizedString; summary: LocalizedString }> = [
  {
    slug: "donde-ver-nfl-espana-2026",
    label: { es: "Dónde ver la NFL en España", en: "Where to watch the NFL in Spain" },
    summary: { es: "Partidos gratis, canales y horarios peninsulares.", en: "Free games, channels and mainland Spain times." },
  },
  {
    slug: "playoffs-nfl-2027-calendario-fechas-horarios-espana",
    label: { es: "Playoffs de la NFL 2027", en: "2027 NFL playoffs" },
    summary: { es: "Clasificados, calendario y cómo funcionan.", en: "Who is in, the schedule and how they work." },
  },
  {
    slug: "super-bowl-2027-fecha-horario-espana-donde-verla",
    label: { es: "Super Bowl 2027", en: "Super Bowl 2027" },
    summary: { es: "Fecha, hora en España y dónde verla.", en: "Date, kickoff time in Spain and where to watch." },
  },
  {
    slug: "equipos-nfl",
    label: { es: "Los 32 equipos de la NFL", en: "The 32 NFL teams" },
    summary: { es: "Conferencias, divisiones y ciudades.", en: "Conferences, divisions and cities." },
  },
  {
    slug: "que-es-el-college-football",
    label: { es: "Qué es la NCAAF", en: "What is the NCAAF" },
    summary: { es: "El fútbol americano universitario, explicado.", en: "College football explained." },
  },
];
