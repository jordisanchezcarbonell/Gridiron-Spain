import { isLocale, locales } from "@/lib/i18n/config";
import { freeMilestones } from "@/data/nfl-hub";
import { getRepository } from "@/lib/repositories";
import { href } from "@/lib/i18n/routes";
import { absoluteUrl } from "@/lib/site";
import { buildCalendar } from "@/lib/ics";
import { isFreeInSpain, pendingMilestones } from "@/lib/nfl";

export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** NFL games free to watch in Spain, plus the playoff rounds still without confirmed games. */
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  const repo = getRepository();
  const [allWeeks, competitions] = await Promise.all([repo.getAgendaWeeks(), repo.getCompetitions()]);
  const weeks = allWeeks.map((week) => ({
    ...week,
    games: week.games.filter(
      (g) => g.competitionId === "nfl" && g.verificationStatus === "verified" && isFreeInSpain(g),
    ),
  }));
  const body = buildCalendar({
    weeks,
    nationalTeams: [],
    competitions,
    milestones: pendingMilestones(freeMilestones, weeks.flatMap((w) => w.games)),
    locale: lang,
    calendarName: lang === "es" ? "Primer Down · NFL gratis en España" : "Primer Down · Free NFL in Spain",
    url: absoluteUrl(href(lang, "nflToday")),
    generatedAt: new Date().toISOString(),
  });
  return new Response(body, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'inline; filename="primer-down-nfl-gratis.ics"', "Cache-Control": "public, max-age=3600" },
  });
}
