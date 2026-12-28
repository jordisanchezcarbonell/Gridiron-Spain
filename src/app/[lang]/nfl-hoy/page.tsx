import { connection } from "next/server";
import { resolveLocale } from "@/lib/i18n/params";
import { href } from "@/lib/i18n/routes";
import { t } from "@/lib/i18n/text";
import { getRepository } from "@/lib/repositories";
import { buildMetadata } from "@/lib/seo/metadata";
import { madridDay, bowlSlug, nextFreeGames, playoffSlug } from "@/lib/nfl";
import { results } from "@/data/nfl-hub";
import { CalendarSubscribe } from "@/components/ui/CalendarSubscribe";

export async function generateMetadata({ params }: PageProps<"/[lang]/nfl-hoy">) {
  const locale = resolveLocale((await params).lang);
  return buildMetadata({
    locale,
    routeKey: "nflToday",
    title:
      locale === "es"
        ? "NFL hoy en España: horarios y partidos gratis"
        : "NFL today in Spain: times and free games",
    description:
      locale === "es"
        ? "Qué partidos de la NFL dan hoy gratis en España, en qué canal y a qué hora peninsular. Todos los horarios de la jornada y los últimos resultados."
        : "Which NFL games are free to watch in Spain today, on which channel and at what time. Full schedule in mainland Spain time and latest results.",
  });
}

export default async function Today({ params }: PageProps<"/[lang]/nfl-hoy">) {
  await connection();
  const locale = resolveLocale((await params).lang);
  const es = locale === "es";
  const repo = getRepository();
  const now = new Date();
  const today = madridDay(now);
  const games = (await repo.getAgendaWeeks())
    .flatMap((w) => w.games)
    .filter(
      (g) =>
        g.competitionId === "nfl" &&
        g.verificationStatus === "verified" &&
        madridDay(new Date(g.kickoffUtc)) >= today,
    )
    .sort((a, b) => a.kickoffUtc.localeCompare(b.kickoffUtc));
  const free = nextFreeGames(games, now);
  const days = [...new Set([today, ...games.map((g) => madridDay(new Date(g.kickoffUtc)))])];
  const sources = await repo.getSourcesByIds([
    ...new Set([...games.flatMap((g) => g.sourceIds), ...results.sourceIds]),
  ]);
  const fmt = new Intl.DateTimeFormat(es ? "es-ES" : "en-GB", {
    timeZone: "Europe/Madrid",
    hour: "2-digit",
    minute: "2-digit",
  });
  const label = new Intl.DateTimeFormat(es ? "es-ES" : "en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const freeDay = (kickoff: Date) => {
    const late = Number(fmt.format(kickoff).slice(0, 2)) < 8;
    if (!free.tonight) return label.format(new Date(madridDay(kickoff)));
    if (late) return es ? "Esta madrugada" : "Overnight";
    return es ? "Hoy" : "Today";
  };
  return (
    <div className="container-content py-10">
      <p className="font-mono text-sm uppercase tracking-widest text-gold">
        {es ? "Hora peninsular española" : "Mainland Spain time"}
      </p>
      <h1 className="display display-md my-4">{es ? "NFL hoy" : "NFL today"}</h1>
      <nav className="mb-8 flex flex-wrap gap-4 text-gold underline">
        <a href={href(locale, "articles", "donde-ver-nfl-espana-2026")}>
          {es ? "Dónde verla gratis" : "Watch for free"}
        </a>
        <a href="#scores">{es ? "Resultados" : "Results"}</a>
        <a href={href(locale, "articles", playoffSlug)}>Playoffs</a>
        <a href={href(locale, "articles", bowlSlug)}>Super Bowl LXI</a>
        <a href={href(locale, "daily")}>{es ? "Reto diario" : "Daily quiz"}</a>
      </nav>
      <section id="gratis" className="mb-10 grid scroll-mt-24 gap-6 border-t-4 border-accent bg-surface p-5 lg:grid-cols-[1fr_21rem]">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase">
            {free.tonight || !free.games.length
              ? es ? "Gratis hoy" : "Free today"
              : es ? "Próximos partidos gratis" : "Next free games"}
          </h2>
          {!free.games.length && (
            <p className="mt-3 text-paper-2">
              {es
                ? "Ahora mismo no hay ningún partido gratis confirmado en España. Lo añadiremos aquí en cuanto el canal lo anuncie."
                : "No free game is confirmed in Spain right now. We will add it here as soon as the broadcaster announces it."}
            </p>
          )}
          <ul>
            {free.games.map((g) => (
              <li key={g.id} className="grid gap-1 border-b border-line py-4 last:border-0 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <time className="font-mono text-gold" dateTime={g.kickoffUtc}>
                  <span className="block text-sm">{freeDay(new Date(g.kickoffUtc))}</span>
                  <b className="text-2xl">{fmt.format(new Date(g.kickoffUtc))}</b>
                </time>
                <div>
                  <p className="font-display text-xl font-bold">
                    {g.away} · {g.home}
                  </p>
                  {g.watchInSpain && <p className="mt-1 text-paper-2">{t(g.watchInSpain, locale)}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <CalendarSubscribe locale={locale} free />
      </section>
      <div className="grid gap-8 lg:grid-cols-[1fr_21rem]">
        <div>
          {days.map((day) => {
            const rows = games.filter((g) => madridDay(new Date(g.kickoffUtc)) === day);
            return (
              <section key={day} className="mb-8">
                <h2 className="border-l-4 border-accent pl-3 font-display text-2xl font-bold uppercase">
                  {day === today ? (es ? "Hoy · " : "Today · ") : ""}
                  {label.format(new Date(day))}
                </h2>
                {!rows.length && (
                  <p className="py-5">
                    {es
                      ? "Sin partidos confirmados para hoy en nuestra agenda."
                      : "No confirmed games for today in our schedule."}
                  </p>
                )}
                {rows.map((g) => (
                  <div
                    key={g.id}
                    className="mt-3 grid grid-cols-[auto_1fr] items-center gap-4 border border-line bg-surface p-4"
                  >
                    <time className="font-mono text-xl font-bold text-gold" dateTime={g.kickoffUtc}>
                      {fmt.format(new Date(g.kickoffUtc))}
                    </time>
                    <div>
                      <p className="font-display text-xl font-bold">
                        {g.away} · {g.home}
                      </p>
                      {g.watchInSpain && (
                        <p className="mt-1 text-sm text-paper-2">{t(g.watchInSpain, locale)}</p>
                      )}
                      {sources
                        .filter((s) => g.sourceIds.includes(s.id) && s.url)
                        .map((s) => (
                          <a key={s.id} className="mr-3 text-xs text-gold underline" href={s.url}>
                            {s.publisher}
                          </a>
                        ))}
                    </div>
                  </div>
                ))}
              </section>
            );
          })}
        </div>
        <aside className="space-y-6">
          <section id="scores" className="scroll-mt-24 border-t-4 border-accent bg-surface p-5">
            <h2 className="font-display text-2xl font-bold">
              {es ? "Resultados destacados" : "Selected results"}
            </h2>
            <p className="mb-4 text-sm text-paper-2">
              {es ? "Jornada" : "Week"} {results.week} · {results.season}
            </p>
            {results.games.map(([a, x, y, b]) => (
              <div className="grid grid-cols-[1fr_auto_1fr] gap-2 border-t border-line py-3 text-sm" key={a}>
                <span>{a}</span>
                <b className="font-mono text-gold">
                  {x}–{y}
                </b>
                <span className="text-right">{b}</span>
              </div>
            ))}
            <a className="text-gold underline" href={href(locale, "articles", results.recap)}>
              {es ? "Crónica y fuentes" : "Recap and sources"}
            </a>
          </section>
          <CalendarSubscribe locale={locale} />
          <a className="block text-gold underline" href={href(locale, "agenda")}>
            {es ? "Toda la agenda" : "Full schedule"}
          </a>
        </aside>
      </div>
    </div>
  );
}
