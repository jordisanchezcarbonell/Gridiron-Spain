import { Bracket, Countdown } from "@/components/nfl/Postseason";
import { bowl } from "@/data/nfl-hub";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { resolveLocale } from "@/lib/i18n/params";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { href } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo/metadata";
import { findMentions } from "@/lib/mentions";
import { QuizPromo } from "@/components/quiz/QuizPromo";
import { articleJsonLd, breadcrumbJsonLd, sportsEventJsonLd } from "@/lib/seo/json-ld";
import { getRepository } from "@/lib/repositories";
import { t } from "@/lib/i18n/text";
import { absoluteUrl } from "@/lib/site";
import { authors } from "@/data/authors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleHero } from "@/components/articles/ArticleHero";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { SupportCallout } from "@/components/ui/SupportCallout";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { SourceList } from "@/components/articles/SourceList";
import { ShareButtons } from "@/components/articles/ShareButtons";
import { TeamLogo } from "@/components/teams/TeamLogo";
import { Placeholder } from "@/components/ui/Placeholder";
import { ArticleToc } from "@/components/articles/ArticleToc";

export async function generateStaticParams() {
  const articles = await getRepository().getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/articulos/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const article = await getRepository().getArticleBySlug(slug);
  if (!article) return {};
  return buildMetadata({
    locale,
    title: t(article.seo?.title ?? article.title, locale),
    description: t(article.seo?.description ?? article.excerpt, locale),
    routeKey: "articles",
    segments: [slug],
    availableLocales: article.availableLocales,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    // Always the generated card: it carries the headline, and the result when there is one.
    image: `${href(locale, "articles", slug)}/opengraph-image`,
  });
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/articulos/[slug]">) {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const dict = getDictionary(locale);
  const repo = getRepository();
  const article = await repo.getArticleBySlug(slug);
  if (!article) notFound();

  const author = authors.find((a) => a.id === article.authorId) ?? authors[0];
  const [sources, explicitTeams, sameCategory, allTeams, spotlights, relatedCompetitions] = await Promise.all([
    repo.getSourcesByIds(article.sourceIds),
    repo.getTeamsByIds(article.relatedTeamIds),
    repo.getArticlesByCategory(article.category),
    repo.getTeams(),
    repo.getPlayerSpotlights(),
    repo.getCompetitionsByIds(article.relatedCompetitionIds),
  ]);
  const mentioned = findMentions(article, allTeams, spotlights);
  const relatedTeams = [...explicitTeams, ...mentioned.teams.filter((team) => !explicitTeams.some((x) => x.id === team.id))];
  const related = sameCategory.filter((a) => a.slug !== article.slug).slice(0, 3);
  const untranslated = !article.availableLocales.includes(locale);
  const url = absoluteUrl(href(locale, "articles", article.slug));
  const crumbs = [
    { name: dict.common.breadcrumbHome, href: href(locale, "home") },
    { name: dict.nav.stories, href: href(locale, "articles") },
    { name: t(article.title, locale) },
  ];
  const tocItems = article.content.flatMap((block, index) => block.type === "heading" && block.level === 2 ? [{ id: block.id ?? `section-${index}`, text: t(block.text, locale) }] : []);

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(article, locale, author.name),
          ...(article.event ? [sportsEventJsonLd({ ...article.event, url: href(locale, "articles", article.slug), description: t(article.excerpt, locale) })] : []),
          breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href ?? href(locale, "articles", article.slug) }))),
        ]}
      />
      <div className="container-content pt-8">
        <Breadcrumbs items={crumbs} />
      </div>
      <ArticleHero article={article} author={author} locale={locale} dict={dict} />

      <div className="container-prose py-12 md:py-16">
        {untranslated && (
          <Placeholder
            title={dict.articles.onlyIn + " " + article.availableLocales.map((l) => l.toUpperCase()).join(" / ")}
            text={locale === "en"
              ? "An English version of this story is planned. Below is the Spanish original."
              : "La versión en español de esta historia está prevista. A continuación, el original en inglés."}
          />
        )}
        {article.id === "playoffs-nfl-2027" && <Bracket locale={locale} />}
        {article.id === "super-bowl-lxi-guia" && <Countdown locale={locale} kickoff={bowl.kickoff} />}
        <ArticleToc items={tocItems} title={dict.articles.onThisPage} />
        <ArticleBody blocks={article.content} sources={sources} locale={locale} dict={dict} />
        <SupportCallout dict={dict} />

        {relatedTeams.length > 0 && (
          <section className="mt-14 pt-8" aria-labelledby="related-teams">
            <header className="mb-6">
              <div className="inline-flex items-center">
                <span className="flex h-7 items-center bg-surface-2 px-3 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.15em] text-paper">
                  {dict.articles.relatedTeams}
                </span>
              </div>
            </header>
            <ul className="flex flex-wrap gap-3">
              {relatedTeams.map((team) => (
                <li key={team.id}>
                  <Link href={href(locale, "teams", team.slug)} className="group flex items-center gap-3 border border-line bg-surface px-4 py-3 transition-colors hover:border-accent hover:bg-surface-2">
                    <TeamLogo team={team} size={28} />
                    <span className="font-display text-base font-bold uppercase text-paper transition-colors group-hover:text-accent">{team.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {mentioned.players.length > 0 && (
          <section className="mt-10" aria-labelledby="related-players">
            <header className="mb-4">
              <span id="related-players" className="inline-flex h-7 items-center bg-surface-2 px-3 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.15em] text-paper">
                {dict.nav.players}
              </span>
            </header>
            <ul className="flex flex-wrap gap-2">
              {mentioned.players.map((p) => (
                <li key={p.slug}>
                  <Link href={href(locale, "players", p.slug)} className="flex items-center gap-2 border border-line bg-surface px-3 py-2 text-sm text-paper transition-colors hover:border-accent">
                    <span className="font-mono text-xs text-accent">{p.spotlights[0].position}</span>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedCompetitions.length > 0 && (
          <section className="mt-10" aria-labelledby="related-competitions">
            <header className="mb-4">
              <span id="related-competitions" className="inline-flex h-7 items-center bg-surface-2 px-3 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.15em] text-paper">
                {dict.articles.relatedCompetitions}
              </span>
            </header>
            <ul className="flex flex-wrap gap-2">
              {relatedCompetitions.map((c) => (
                <li key={c.id}>
                  <Link href={href(locale, "competitions", c.slug)} className="flex items-center border border-line bg-surface px-3 py-2 text-sm text-paper transition-colors hover:border-accent">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {article.category === "nfl" && <QuizPromo locale={locale} className="mt-12" />}

        <SourceList
          sources={sources}
          locale={locale}
          title={dict.articles.sources}
          intro={dict.articles.sourcesIntro}
          accessedLabel={dict.articles.accessed}
          lastVerified={article.lastVerifiedAt}
          lastVerifiedLabel={dict.verification.lastVerified}
        />

        <div className="mt-10 border-t border-line pt-6">
          <ShareButtons
            url={url}
            title={t(article.title, locale)}
            label={dict.articles.share}
            copyLabel={dict.articles.copyLink}
            copiedLabel={dict.articles.copied}
          />
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-ink-2">
          <div className="container-content py-14">
            <header className="mb-8">
              <div className="inline-flex items-center">
                <span className="flex h-8 items-center bg-accent px-3 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.15em] text-white">
                  {dict.articles.related}
                </span>
                <div className="h-8 w-2 bg-accent/60" />
                <div className="h-8 w-1 bg-accent/30" />
              </div>
            </header>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} locale={locale} dict={dict} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
