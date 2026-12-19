import { formatDate, t } from "@/lib/i18n/text";
import type { Metadata } from "next";
import { resolveLocale } from "@/lib/i18n/params";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { href } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PrintButton } from "@/components/ui/PrintButton";
import { getRepository } from "@/lib/repositories";
import { sources } from "@/data/sources";

const copy = {
  es: {
    title: "Servicios para medios y patrocinio",
    lead: "Archivo y actualidad del fútbol americano en España, hecho desde Barcelona y con cada dato enlazado a su fuente.",
    about: "Qué es Primer Down",
    aboutText:
      "Un proyecto editorial independiente que documenta el fútbol americano en España (equipos, historia, competiciones y palmarés) y sigue cada semana la NFL y el college football. Está en español e inglés.",
    numbers: "El proyecto en cifras",
    numbersNote: "Cifras del propio archivo, calculadas al publicar esta página.",
    numberLabels: { articles: "artículos", teams: "equipos con ficha", sources: "fuentes citadas", languages: "idiomas" },
    cover: "Qué cubrimos",
    coverItems: ["Football español", "Copa de España y LNFA", "Selección", "NFL", "College football", "Historia y palmarés"],
    recent: "Trabajos recientes",
    services: "Para retransmisiones, pódcast y redes",
    deliverables: [
      "Previa del partido con datos contrastados, antecedentes y enlaces a las fuentes.",
      "Pregunta para el chat con tres opciones, respuesta explicada y texto para el rótulo.",
      "Guion de vídeo vertical que conecta la jornada con una historia del fútbol americano en España.",
    ],
    request: "Pedir una muestra",
    brief: "¿Qué partido vas a cubrir, en qué formato y para qué fecha?",
    schedule: "Ver la agenda",
    formats: "Formas de colaborar",
    formatItems: [
      "Patrocinio de una cobertura concreta (por ejemplo, la final de la Copa de España): mención «patrocinado por» en la previa, la crónica y sus tarjetas para redes.",
      "Patrocinio de una sección fija: agenda semanal, rankings o el archivo de un club.",
      "Guías con enlaces de afiliado, siempre identificados como tales.",
      "Para clubes: web, ficha histórica y archivo del club, hechos por el desarrollador que hace Primer Down.",
    ],
    metrics: "Audiencia",
    metricsNote: "Primer Down es un proyecto joven. No publicamos cifras de audiencia infladas: compartimos las reales, de la analítica del sitio, a quien las pida para valorar una colaboración.",
    principles: "Principios",
    principleItems: [
      "Contenido patrocinado siempre identificado.",
      "Ninguna marca aparece como partner sin acuerdo real.",
      "No inventamos métricas ni audiencia.",
      "El patrocinador no decide qué se publica ni cómo se cuenta.",
    ],
    contact: "Contacto",
    mailSubject: "Primer Down — propuesta para una cobertura",
    print: "Imprimir / guardar PDF",
  },
  en: {
    title: "Media services and sponsorship",
    lead: "An archive and news site about American football in Spain, made in Barcelona, with every fact linked to its source.",
    about: "What Primer Down is",
    aboutText:
      "An independent editorial project that documents American football in Spain (teams, history, competitions and honours) and follows the NFL and college football every week. It is published in Spanish and English.",
    numbers: "The project in numbers",
    numbersNote: "Figures from the archive itself, calculated when this page is published.",
    numberLabels: { articles: "articles", teams: "team profiles", sources: "sources cited", languages: "languages" },
    cover: "What we cover",
    coverItems: ["Spanish football", "Copa de España and LNFA", "National team", "NFL", "College football", "History and honours"],
    recent: "Recent work",
    services: "For broadcasts, podcasts and social media",
    deliverables: [
      "A game brief with verified facts, background and links to sources.",
      "A three-option audience poll with an explained answer and on-screen copy.",
      "A vertical video script connecting the game to an American football story in Spain.",
    ],
    request: "Request a sample",
    brief: "Which game are you covering, in what format and by what date?",
    schedule: "View the schedule",
    formats: "Ways to work together",
    formatItems: [
      "Sponsorship of a specific piece of coverage (for example, the Copa de España final): a \"sponsored by\" credit on the preview, the report and their social cards.",
      "Sponsorship of a regular section: the weekly schedule, the rankings or a club's archive.",
      "Guides with affiliate links, always labelled as such.",
      "For clubs: website, historical profile and club archive, built by the developer who makes Primer Down.",
    ],
    metrics: "Audience",
    metricsNote: "Primer Down is a young project. We do not publish inflated audience figures: we share the real ones, from the site's analytics, with anyone who asks in order to assess a collaboration.",
    principles: "Principles",
    principleItems: [
      "Sponsored content is always labelled.",
      "No brand appears as a partner without a real agreement.",
      "We never invent metrics or audience.",
      "A sponsor does not decide what is published or how it is told.",
    ],
    contact: "Contact",
    mailSubject: "Primer Down — coverage enquiry",
    print: "Print / save as PDF",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/media-kit">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const c = copy[locale];
  return buildMetadata({ locale, title: c.title, description: c.lead, routeKey: "mediaKit", noIndex: true });
}

export default async function MediaKitPage({ params }: PageProps<"/[lang]/media-kit">) {
  const locale = resolveLocale((await params).lang);
  const dict = getDictionary(locale);
  const c = copy[locale];
  const repo = getRepository();
  const [articles, teams] = await Promise.all([repo.getArticles(), repo.getTeams()]);
  const published = articles.filter((article) => article.status === "published" && article.availableLocales.includes(locale));
  const recent = published
    .filter((article) => article.verificationStatus === "verified" && article.sourceIds.length > 0)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 3);
  const contact = `mailto:${site.contactEmail}?subject=${encodeURIComponent(c.mailSubject)}`;
  const numbers = [
    { value: published.length, label: c.numberLabels.articles },
    { value: teams.length, label: c.numberLabels.teams },
    { value: sources.length, label: c.numberLabels.sources },
    { value: 2, label: c.numberLabels.languages },
  ];

  return (
    <div className="container-content py-12 print:py-0">
      <div className="print:hidden">
        <Breadcrumbs items={[{ name: dict.common.breadcrumbHome, href: href(locale, "home") }, { name: dict.nav.mediaKit }]} />
      </div>
      <header className="relative flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <div>
          <div className="mb-4 inline-flex items-center">
            <span className="flex h-7 items-center bg-accent-strong px-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white">
              {site.name}
            </span>
            <div className="h-7 w-10 bg-gradient-to-r from-accent/60 to-transparent" />
          </div>
          <h1 className="display display-md">{c.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-paper-2">{c.lead}</p>
        </div>
        <PrintButton label={c.print} />
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2 print:mt-4">
        <Block title={c.services}>
          <List items={c.deliverables} />
          <p className="mt-5 text-sm text-muted">{c.brief}</p>
          <a href={contact} className="mt-3 inline-flex bg-accent-strong px-4 py-3 font-bold text-white hover:underline print:hidden">
            {c.request}
          </a>
        </Block>
        <Block title={c.recent}>
          <ul className="divide-y divide-line">
            {recent.map((article) => (
              <li key={article.id} className="py-3 first:pt-0">
                <time dateTime={article.updatedAt} className="block text-xs text-muted">
                  {formatDate(article.updatedAt, locale, { timeZone: "UTC" })}
                </time>
                <a className="font-semibold text-paper hover:underline" href={href(locale, "articles", article.slug)}>
                  {t(article.title, locale)}
                </a>
              </li>
            ))}
          </ul>
          <a className="inline-block text-gold underline underline-offset-4" href={href(locale, "agenda")}>
            {c.schedule}
          </a>
        </Block>
      </div>
      <div className="grid gap-6 py-6 md:grid-cols-2">
        <Block title={c.about}>
          <p className="text-paper-2">{c.aboutText}</p>
        </Block>
        <Block title={c.numbers}>
          <dl className="grid grid-cols-2 gap-4">
            {numbers.map((n) => (
              <div key={n.label}>
                <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-paper">{n.value}</dd>
                <dt className="mt-1 text-sm text-muted">{n.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted">{c.numbersNote}</p>
        </Block>
        <Block title={c.cover}>
          <Tags items={c.coverItems} />
        </Block>
        <Block title={c.formats}>
          <List items={c.formatItems} />
        </Block>
        <Block title={c.principles}>
          <List items={c.principleItems} />
        </Block>
        <Block title={c.metrics}>
          <p className="text-sm leading-relaxed text-muted">{c.metricsNote}</p>
        </Block>
        <Block title={c.contact}>
          <p className="font-display text-2xl font-extrabold uppercase text-paper">{site.author.name}</p>
          <p className="text-muted">{site.author.city}</p>
          <a href={contact} className="mt-2 block text-gold underline underline-offset-4">{site.contactEmail}</a>
          <a href={site.author.url} className="text-gold" rel="noopener noreferrer">
            jordisanchezweb.es
          </a>
        </Block>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border border-line bg-surface p-6 print:border-0 print:p-0 print:shadow-none">
      <h2 className="mb-3 inline-flex min-h-6 items-center bg-surface-2 px-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-paper">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-line bg-ink-2 px-3 py-1 font-display text-base font-bold uppercase text-paper">
          {item}
        </li>
      ))}
    </ul>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 text-paper-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
