import { getRepository } from "@/lib/repositories";
import { isLocale } from "@/lib/i18n/config";
import { t } from "@/lib/i18n/text";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fetchImageAsBase64, loadDisplayFont, ogImage, truncate, OG_SIZE } from "@/lib/seo/og";

export const alt = "Primer Down";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const articles = await getRepository().getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : "es";
  const dict = getDictionary(locale);
  const font = await loadDisplayFont();
  const article = await getRepository().getArticleBySlug(slug);
  if (!article) return ogImage({ kicker: dict.nav.stories, title: "Primer Down", font });

  const score = article.content.find((block) => block.type === "score");
  // A result is the visual when the article has one; otherwise its own photo.
  const backgroundImageData = !score && article.heroImage?.url ? await fetchImageAsBase64(article.heroImage.url) : null;

  return ogImage({
    kicker: dict.categories[article.category],
    title: t(article.title, locale),
    subtitle: article.subtitle ? truncate(t(article.subtitle, locale), 130) : undefined,
    badges: [],
    font,
    score,
    sentenceCase: true,
    backgroundImageData: backgroundImageData ?? undefined,
  });
}
