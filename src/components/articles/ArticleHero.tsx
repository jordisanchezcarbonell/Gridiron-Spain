import Image from "next/image";
import type { Locale } from "@/types/common";
import type { Article, Author } from "@/types";
import type { Dictionary } from "@/dictionaries/es";
import { t, formatDate } from "@/lib/i18n/text";

export function ArticleHero({
  article,
  author,
  locale,
  dict,
}: {
  article: Article;
  author: Author;
  locale: Locale;
  dict: Dictionary;
}) {
  // Lead with the first verified result when the article has one; otherwise
  // with its own photo. An article with neither opens on type alone, with no
  // generic stock image standing in.
  const score = article.content.find((block) => block.type === "score");
  const heroImage = score ? undefined : article.heroImage;
  const numA = score ? Number(score.scoreA) : NaN;
  const numB = score ? Number(score.scoreB) : NaN;
  const aLost = numA < numB;
  const bLost = numB < numA;

  return (
    <header className="relative overflow-hidden">
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-ink to-ink-2" />
      <div aria-hidden className="pointer-events-none absolute inset-0 grain" />

      <div className="container-content relative py-10 md:py-14">
        <div className="mx-auto max-w-3xl">
          {/* Category kicker - broadcast style */}
          <div className="mb-6 inline-flex items-center">
            <span className="flex h-7 items-center bg-accent-strong px-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
              {dict.categories[article.category]}
            </span>
            <div className="h-7 w-8 bg-gradient-to-r from-accent-strong/60 to-transparent" />
          </div>

          {/* Title */}
          <h1 className="font-display text-[clamp(2.25rem,5.5vw,4rem)] font-bold normal-case leading-[1.04] tracking-[-0.01em] text-paper">
            {/* Word joiners keep a scoreline such as 12-0 on one line. */}
            {t(article.title, locale).replace(/(\d)-(\d)/g, "$1\u2060-\u2060$2")}
          </h1>

          {/* Subtitle */}
          {article.subtitle && (
            <p className="mt-5 text-xl leading-relaxed text-paper-2 md:text-2xl">{t(article.subtitle, locale)}</p>
          )}

          {/* Meta info - broadcast style */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                {dict.articles.by}
              </span>
              {author.url ? (
                <a href={author.url} className="font-display text-sm font-bold uppercase text-paper transition-colors hover:text-accent" rel="noopener noreferrer">
                  {author.name}
                </a>
              ) : (
                <span className="font-display text-sm font-bold uppercase text-paper">{author.name}</span>
              )}
            </div>
            <span className="text-line-strong">|</span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {formatDate(article.publishedAt, locale)}
            </span>
            {article.updatedAt !== article.publishedAt && (
              <>
                <span className="text-line-strong">|</span>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted-2">
                  {dict.articles.updated} {formatDate(article.updatedAt, locale)}
                </span>
              </>
            )}
            {article.readingTimeMinutes && (
              <>
                <span className="text-line-strong">|</span>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  {article.readingTimeMinutes} {dict.articles.readingTime}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Scoreline header: the first verified result of the article */}
        {score && (
          <div
            className="mx-auto mt-10 max-w-3xl border-t-2 border-accent-strong border-b border-b-line py-6"
            role="group"
            aria-label={`${score.teamA} ${score.scoreA}, ${score.teamB} ${score.scoreB}. ${t(score.status, locale)}`}
          >
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
              <span className={`font-display text-lg font-bold uppercase leading-tight sm:text-2xl ${aLost ? "text-muted" : "text-paper"}`}>
                {score.teamA}
              </span>
              <span className="font-display text-6xl font-extrabold leading-none tabular-nums sm:text-8xl">
                <span className={aLost ? "text-muted" : "text-paper"}>{score.scoreA}</span>
                <span aria-hidden className="px-2 text-muted-2">–</span>
                <span className={bLost ? "text-muted" : "text-paper"}>{score.scoreB}</span>
              </span>
              <span className={`text-right font-display text-lg font-bold uppercase leading-tight sm:text-2xl ${bLost ? "text-muted" : "text-paper"}`}>
                {score.teamB}
              </span>
            </div>
            <p className="mt-3 text-center font-mono text-xs uppercase tracking-[0.08em] text-muted-2">{t(score.status, locale)}</p>
          </div>
        )}

        {/* Hero image */}
        {heroImage && (
          <figure className="mx-auto mt-10 max-w-5xl">
            <div className="relative overflow-hidden border border-line bg-ink-2">
              <div className="absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r from-accent via-accent/60 to-transparent" />
              <div className="relative aspect-[16/9]">
                <Image
                  src={heroImage.url}
                  alt={t(heroImage.alt, locale)}
                  fill
                  sizes="(min-width: 1024px) 64rem, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            {(heroImage.photographer || heroImage.license) && (
              <figcaption className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-2">
                {heroImage.source ? (
                  <a href={heroImage.source} className="underline underline-offset-2 hover:text-paper" rel="noopener noreferrer">
                    {heroImage.photographer ?? heroImage.source}
                  </a>
                ) : (
                  heroImage.photographer
                )}
                {heroImage.license ? ` · ${heroImage.license}` : ""}
              </figcaption>
            )}
          </figure>
        )}
      </div>

      {/* Bottom accent bar */}
      <div className="h-0.5 bg-gradient-to-r from-accent via-accent/60 to-transparent" />
    </header>
  );
}
