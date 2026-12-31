import type { Locale } from "@/types/common";
import { href, type RouteKey } from "@/lib/i18n/routes";

/**
 * Which live pages Google is asked to leave out of its index.
 *
 * On 31-12-2026 Search Console showed 28 of 266 known pages indexed and 184
 * "Crawled - currently not indexed". These lists come from reviewing those 184
 * one by one: expired news, very short profiles and most English versions are
 * held back so that Google judges the site by its best Spanish pages.
 *
 * Pages stay published, linked and open to other search engines. Any page with
 * 10 or more Google impressions on the old address (30-9 to 29-12-2026) is
 * deliberately kept indexable. To bring a page back, delete its line.
 */
const heldBackSpanish: Partial<Record<RouteKey, readonly string[]>> = {
  // Weekly recaps, previews and standings whose moment has passed.
  articles: [
    "que-paso-este-finde-2026-10-03",
    "que-paso-este-finde-2026-10-10",
    "que-paso-este-finde-2026-10-17",
    "que-paso-este-finde-2026-10-24",
    "lo-mas-importante-semana-nfl-college-2026-11-11",
    "estado-ncaaf-nfl-octubre-2026",
    "nfl-estado-liga-semana-3-2026",
    "ncaaf-week-4-2026",
    "ncaa-jornada-historica-2026-10-17",
    "texas-remontada-ohio-state",
    "navy-notre-dame-2026-previa-foxborough",
    "thanksgiving-2026-nfl-bears-eagles-bills-utah-texas",
    "final-copa-espana-2026-badalona-dracs-mallorca-voltors-previa",
  ],
  // Fewer than 250 words of their own. Remove from here once expanded.
  teams: [
    "alicante-thunder",
    "canarias-canes",
    "cantabria-bisons",
    "guadalajara-stings",
    "riudoms-rebels",
    "torrelavega-berserkers",
    "valladolid-penguins",
  ],
  players: ["andy-vera", "ivan-escudero", "juan-baro", "natalia-alvarez"],
};

/** The only English pages offered to Google. "" is the section's own page. */
const offeredEnglish: Partial<Record<RouteKey, readonly string[]>> = {
  home: [""],
  about: [""],
  history: [""],
  nationalTeam: [""],
  competitions: ["lnfa", "european-football-alliance"],
  teams: ["argentona-bocs", "barcelona-boxers", "madrid-bravos", "valencia-firebats"],
  articles: [
    "badalona-dracs",
    "barcelona-dragons",
    "como-empezar-a-jugar-futbol-americano-espana",
    "como-entrar-nfl-academy-desde-espana",
    "diego-paz-prueba-new-england-patriots",
    "el-futbol-americano-no-llego-a-espana-en-1988",
    "football-en-barcelona",
    "historia-futbol-americano-espana",
    "jack-bicknell-entrenador-barcelona-dragons",
    "jugadores-espanoles-futbol-americano-extranjero-2026",
    "lhospitalet-pioners",
    "madrid-bravos",
    "navy-uniforme-1926-campeonato-nacional-notre-dame",
    "nfl-estado-liga-semana-3-2026",
    "nfl-madrid-2026-falcons-bengals-cronica",
    "por-que-viajamos-de-barcelona-a-annapolis",
    "royal-oaks-knights",
  ],
};

export function isOfferedToGoogle(locale: Locale, routeKey: RouteKey, segments: readonly string[] = []): boolean {
  const path = segments.join("/");
  if (locale === "en") return offeredEnglish[routeKey]?.includes(path) ?? false;
  return !(heldBackSpanish[routeKey]?.includes(path) ?? false);
}

/** Every path named above, so tests can catch a misspelt or renamed slug. */
export function policyPaths(): string[] {
  const list = (locale: Locale, lists: Partial<Record<RouteKey, readonly string[]>>) =>
    Object.entries(lists).flatMap(([key, slugs]) =>
      slugs.map((slug) => href(locale, key as RouteKey, ...(slug ? [slug] : []))),
    );
  return [...list("es", heldBackSpanish), ...list("en", offeredEnglish)];
}
