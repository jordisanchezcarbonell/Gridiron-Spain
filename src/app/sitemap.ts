import type { MetadataRoute } from "next";
import { locales, localeTags } from "@/lib/i18n/config";
import { href, type RouteKey } from "@/lib/i18n/routes";
import { absoluteUrl, site } from "@/lib/site";
import { getRepository } from "@/lib/repositories";
import type { Locale } from "@/types/common";
import { audience } from "@/data/media-kit";
import { regionSlug } from "@/lib/regions";
import { isOfferedToGoogle } from "@/lib/seo/index-policy";

/**
 * Locales actually submitted for indexing. The other locales stay live and keep
 * their hreflang annotations below, they are just not requested for crawling:
 * with a small crawl budget, submitting an English duplicate of every Spanish
 * page is what leaves the Spanish tree "discovered, currently not indexed".
 * Restore to `[...locales]` once the Spanish tree is indexed.
 */
const submittedLocales: Locale[] = ["es"];

/** Most recent ISO date in `dates`, or `fallback` when none is newer. */
function latest(dates: Array<string | undefined>, fallback: string): string {
  return dates.reduce<string>((max, date) => (date && date > max ? date : max), fallback);
}

/** Community pages with fewer clubs are little more than a list: live, linked, not submitted. */
const MIN_CLUBS_PER_REGION = 3;

function entry(
  routeKey: RouteKey,
  segments: string[],
  available: Locale[],
  lastModified: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
): MetadataRoute.Sitemap {
  // Content that exists in no submitted locale is still submitted, so that a
  // page only published in English never disappears from the sitemap.
  const submitted = available.filter((locale) => submittedLocales.includes(locale));
  const offered = available.filter((locale) => isOfferedToGoogle(locale, routeKey, segments));
  return (submitted.length > 0 ? submitted : available).filter((locale) => offered.includes(locale)).map((locale) => ({
    url: absoluteUrl(href(locale, routeKey, ...segments)),
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: Object.fromEntries(
        offered.map((l) => [localeTags[l], absoluteUrl(href(l, routeKey, ...segments))]),
      ),
    },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repo = getRepository();
  const [teams, articles, competitions, seasons, nationalTeams, agendaWeeks, rankings] = await Promise.all([
    repo.getTeams(),
    repo.getArticles(),
    repo.getCompetitions(),
    repo.getSeasons(),
    repo.getNationalTeams(),
    repo.getAgendaWeeks(),
    repo.getRankings(),
  ]);
  const all = [...locales];
  const reviewed = site.contentReviewedAt;
  // Listing pages change when what they list changes. A fixed date here told
  // search engines that the home page and the agenda had not moved in months.
  const articlesUpdated = latest(articles.map((a) => a.updatedAt), reviewed);
  const agendaUpdated = latest(agendaWeeks.map((w) => w.lastVerifiedAt), reviewed);
  const teamsUpdated = latest(teams.map((team) => team.lastVerifiedAt), reviewed);
  const kitUpdated = articles
    .filter((a) => a.status === "published" && a.verificationStatus === "verified")
    .reduce((latest, a) => a.updatedAt > latest ? a.updatedAt : latest, audience.asOf);

  return [
    ...entry("home", [], all, latest([articlesUpdated, agendaUpdated], reviewed), 1, "weekly"),
    ...entry("history", [], all, reviewed, 0.9, "monthly"),
    ...entry("teams", [], all, teamsUpdated, 0.9, "weekly"),
    ...entry("map", [], all, teamsUpdated, 0.8, "monthly"),
    ...entry("articles", [], all, articlesUpdated, 0.8, "weekly"),
    ...entry("competitions", [], all, latest([...competitions, ...seasons].map((c) => c.lastVerifiedAt), reviewed), 0.7, "monthly"),
    ...entry("roadToAnnapolis", [], all, reviewed, 0.9, "weekly"),
    ...entry("nearYou", [], all, teamsUpdated, 0.8, "monthly"),
    ...entry("guide", [], all, reviewed, 0.8, "monthly"),
    ...entry("rankings", [], all, latest(rankings.map((r) => r.lastVerifiedAt), reviewed), 0.8, "weekly"),
    ...entry("nflToday", [], all, agendaUpdated, 0.9, "daily"),
    // The daily quiz and the legal notice are left out: they have next to no
    // text to index. Both stay live and linked.
    ...entry("agenda", [], all, agendaUpdated, 0.8, "weekly"),
    // Individual player profiles are intentionally left out: they are short
    // enough that submitting them competes for crawl budget with the team and
    // competition pages. They stay linked from the players index.
    ...entry("players", [], all, reviewed, 0.7, "weekly"),
    ...entry("nationalTeam", [], all, latest(nationalTeams.map((n) => n.lastVerifiedAt), reviewed), 0.8, "weekly"),
    ...entry("quiz", [], all, reviewed, 0.7, "monthly"),
    ...entry("palmares", [], all, reviewed, 0.8, "monthly"),
    ...nationalTeams.flatMap((n) => entry("nationalTeam", [n.id], all, n.lastVerifiedAt, 0.7, "weekly")),
    ...seasons.flatMap((season) => {
      const competition = competitions.find((c) => c.id === season.competitionId);
      return competition ? entry("competitions", [competition.slug, season.slug], all, season.lastVerifiedAt ?? reviewed, 0.7, "weekly") : [];
    }),
    ...entry("about", [], all, reviewed, 0.5, "yearly"),
    ...Array.from(new Set(teams.map((team) => team.autonomousCommunity))).flatMap((c) => {
      const clubs = teams.filter((team) => team.autonomousCommunity === c);
      if (clubs.length < MIN_CLUBS_PER_REGION) return [];
      return entry("teams", [regionSlug(c)], all, latest(clubs.map((team) => team.lastVerifiedAt), reviewed), 0.8, "monthly");
    }),
    ...entry("mediaKit", [], all, kitUpdated, 0.6, "weekly"),
    ...teams.flatMap((team) =>
      entry("teams", [team.slug], all, team.lastVerifiedAt ?? reviewed, 0.8, "monthly"),
    ),
    ...competitions.flatMap((c) =>
      entry("competitions", [c.slug], all, c.lastVerifiedAt ?? reviewed, 0.6, "monthly"),
    ),
    ...articles.flatMap((article) =>
      entry("articles", [article.slug], article.availableLocales, article.updatedAt, 0.8, "monthly"),
    ),
  ];
}
