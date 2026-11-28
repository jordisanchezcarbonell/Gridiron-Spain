import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/types/common";
import type { Article } from "@/types";
import type { Dictionary } from "@/dictionaries/es";
import { href } from "@/lib/i18n/routes";
import { t, formatDate } from "@/lib/i18n/text";
import { Badge } from "@/components/ui/Badge";
import { cx } from "@/lib/utils";

export function ArticleCard({
  article,
  locale,
  dict,
  variant = "default",
  headingLevel = "h3",
}: {
  article: Article;
  locale: Locale;
  dict: Dictionary;
  variant?: "default" | "featured" | "compact";
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const url = href(locale, "articles", article.slug);
  // A card leads with the article's first verified result, then with its own
  // photo. With neither it is a text card: no stock image stands in.
  const score = article.content.find((block) => block.type === "score");
  const heroImage = score ? undefined : article.heroImage;
  const title = t(article.title, locale).replace(/(\d)-(\d)/g, "$1\u2060-\u2060$2");
  const untranslated = !article.availableLocales.includes(locale);

  if (variant === "featured") {
    const hasVisual = Boolean(score || heroImage);
    return (
      <Link href={url} className={cx("card card-hover group grid overflow-hidden", hasVisual && "md:grid-cols-[1fr_1.2fr]")}>
        {score && (
          <div className="flex flex-col justify-center border-b border-line bg-ink-2 p-6 md:border-b-0 md:border-r md:p-8">
            <ScoreLines score={score} size="lg" />
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-2">{t(score.status, locale)}</p>
          </div>
        )}
        {heroImage && (
          <div className="photo-overlay relative min-h-56 bg-ink-2 md:min-h-72">
            <Image
              src={heroImage.url}
              alt={t(heroImage.alt, locale)}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              priority
            />
          </div>
        )}
        <div className="flex flex-col gap-4 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{dict.categories[article.category]}</Badge>
            <Meta article={article} locale={locale} dict={dict} untranslated={untranslated} />
          </div>
          <Heading className="font-display text-3xl font-bold normal-case leading-[1.06] tracking-[-0.01em] text-paper transition-colors group-hover:text-accent md:text-4xl">
            {title}
          </Heading>
          {article.subtitle && <p className="text-lg leading-relaxed text-paper-2">{t(article.subtitle, locale)}</p>}
          <div className="mt-auto flex items-center gap-2 pt-2 font-display text-sm font-bold uppercase tracking-[0.06em] text-accent">
            {dict.articles.readArticle}
            <svg aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="square" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={url} className="group flex gap-4 py-4">
        <div className="min-w-0 flex-1">
          <p className="mb-1 font-mono text-xs uppercase tracking-[0.08em] text-muted-2">
            {dict.categories[article.category]} · {formatDate(article.publishedAt, locale)}
          </p>
          <Heading className="font-display text-xl font-bold normal-case leading-[1.12] tracking-normal text-paper transition-colors group-hover:text-accent">
            {title}
          </Heading>
        </div>
      </Link>
    );
  }

  return (
    <Link href={url} className={cx("card card-hover group flex h-full flex-col overflow-hidden")}>
      {heroImage && (
        <div className="photo-overlay relative aspect-[16/9] bg-ink-2">
          <Image
            src={heroImage.url}
            alt={t(heroImage.alt, locale)}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <Badge tone="accent">{dict.categories[article.category]}</Badge>
        </div>
        {score && <ScoreLines score={score} size="sm" />}
        <Heading className="font-display text-2xl font-bold normal-case leading-[1.08] tracking-normal text-paper transition-colors group-hover:text-accent">
          {title}
        </Heading>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{t(article.excerpt, locale)}</p>
        <div className="mt-auto pt-3">
          <Meta article={article} locale={locale} dict={dict} untranslated={untranslated} />
        </div>
      </div>
    </Link>
  );
}

type ScoreBlock = Extract<Article["content"][number], { type: "score" }>;

/** The two teams of a result, one per line, with the loser dimmed. */
function ScoreLines({ score, size }: { score: ScoreBlock; size: "sm" | "lg" }) {
  const a = Number(score.scoreA);
  const b = Number(score.scoreB);
  const rows = [
    { name: score.teamA, value: score.scoreA, lost: a < b },
    { name: score.teamB, value: score.scoreB, lost: b < a },
  ];
  return (
    <dl className="font-display">
      {rows.map((row) => (
        <div key={row.name} className={cx("flex items-baseline justify-between gap-3 border-b border-line py-1.5 last:border-0", row.lost ? "text-muted" : "text-paper")}>
          <dt className={cx("font-bold uppercase leading-tight", size === "lg" ? "text-xl md:text-2xl" : "text-base")}>{row.name}</dt>
          <dd className={cx("font-extrabold leading-none tabular-nums", size === "lg" ? "text-5xl md:text-6xl" : "text-3xl")}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Meta({
  article,
  locale,
  dict,
  untranslated,
}: {
  article: Article;
  locale: Locale;
  dict: Dictionary;
  untranslated: boolean;
}) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-2">
      {formatDate(article.publishedAt, locale)}
      {article.readingTimeMinutes ? ` · ${article.readingTimeMinutes} ${dict.articles.readingTime}` : ""}
      {untranslated && ` · ${dict.articles.onlyIn} ${article.availableLocales.map((l) => l.toUpperCase()).join("/")}`}
    </p>
  );
}
