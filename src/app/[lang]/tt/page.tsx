import { resolveLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/seo/metadata";
import { href } from "@/lib/i18n/routes";
import { getRepository } from "@/lib/repositories";
import { t } from "@/lib/i18n/text";
import { playoffSlug, bowlSlug } from "@/lib/nfl";

export async function generateMetadata({ params }: PageProps<"/[lang]/tt">) {
  const locale = resolveLocale((await params).lang);
  return buildMetadata({
    locale,
    routeKey: "tiktok",
    title: locale === "es" ? "Desde TikTok" : "From TikTok",
    description: "Primer Down · TikTok",
    noIndex: true,
  });
}
export default async function Landing({ params }: PageProps<"/[lang]/tt">) {
  const locale = resolveLocale((await params).lang);
  const es = locale === "es";
  const links = [
    [href(locale, "daily"), es ? "Juega el reto de hoy" : "Play today’s quiz"],
    [href(locale, "quiz"), es ? "¿Qué equipo NFL va contigo?" : "Find your NFL team"],
    [href(locale, "nflToday"), es ? "NFL hoy y dónde verla" : "NFL today and where to watch"],
    [href(locale, "nearYou"), es ? "Encuentra un club cerca de ti" : "Find a club near you"],
    [
      href(locale, "articles", "como-empezar-a-jugar-futbol-americano-espana") + "#cuanto-cuesta",
      es ? "¿Cuánto cuesta jugar?" : "How much does it cost to play?",
    ],
    [href(locale, "articles", playoffSlug), es ? "Simula los playoffs" : "Simulate the playoffs"],
    [href(locale, "articles", bowlSlug), "Super Bowl LXI"],
  ];
  const latest = (await getRepository().getArticles())
    .filter(
      (a) =>
        a.status === "published" &&
        a.availableLocales.includes(locale) &&
        a.verificationStatus === "verified",
    )
    .slice(0, 3);
  return (
    <section className="mx-auto max-w-xl px-5 py-9">
      <p className="font-mono text-xs tracking-widest text-gold">PRIMER DOWN / TIKTOK</p>
      <h1 className="display display-sm my-5">{es ? "Del vídeo al campo" : "From video to field"}</h1>
      {links.map(([url, label], i) => (
        <a
          key={url}
          className={`mb-2 flex items-center justify-between gap-4 border border-line p-4 font-bold hover:border-gold ${i === 0 ? "bg-accent-strong text-white" : "bg-surface"}`}
          href={url}
        >
          {label}
          <span aria-hidden>→</span>
        </a>
      ))}
      <h2 className="mt-8 font-display text-xl font-bold">{es ? "Últimas historias" : "Latest stories"}</h2>
      {latest.map((a) => (
        <a
          key={a.id}
          href={href(locale, "articles", a.slug)}
          className="block border-b border-line py-3 text-gold"
        >
          {t(a.title, locale)}
        </a>
      ))}
    </section>
  );
}
