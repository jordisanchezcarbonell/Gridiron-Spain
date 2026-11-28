import { getRepository } from "@/lib/repositories";
import { isLocale } from "@/lib/i18n/config";
import { t } from "@/lib/i18n/text";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fetchImageAsBase64, loadDisplayFont, ogImage, truncate, INSTAGRAM_SIZE } from "@/lib/seo/og";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const articles = await getRepository().getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

/**
 * Portrait (1080×1350) version of the article card, ready to post on
 * Instagram. Same data and layout rules as the link-preview card.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : "es";
  const dict = getDictionary(locale);
  const font = await loadDisplayFont();
  const article = await getRepository().getArticleBySlug(slug);
  if (!article) return new Response("Not found", { status: 404 });

  const score = article.content.find((block) => block.type === "score");
  const backgroundImageData = !score && article.heroImage?.url ? await fetchImageAsBase64(article.heroImage.url) : null;

  return ogImage({
    kicker: dict.categories[article.category],
    title: t(article.title, locale),
    subtitle: article.subtitle ? truncate(t(article.subtitle, locale), 160) : undefined,
    font,
    score,
    sentenceCase: true,
    size: INSTAGRAM_SIZE,
    backgroundImageData: backgroundImageData ?? undefined,
  });
}
