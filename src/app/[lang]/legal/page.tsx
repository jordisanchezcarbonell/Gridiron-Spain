import type { Metadata } from "next";
import { resolveLocale } from "@/lib/i18n/params";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { href } from "@/lib/i18n/routes";
import { buildMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

/**
 * Legal notice and privacy. Every statement here describes what the code
 * actually does (see src/proxy.ts, LanguageSwitcher, SocialEmbed, map/tiles and
 * the Analytics component in the layout): update it when any of those change.
 * The owner's tax number is added once the project has commercial activity.
 */
const copy = {
  es: {
    title: "Aviso legal y privacidad",
    lead: "Quién está detrás de Primer Down, qué datos trata esta web y con qué licencia se publica lo que ves.",
    updated: "Última actualización: 28 de noviembre de 2026.",
    sections: [
      {
        title: "Titular",
        items: [
          `Primer Down es un proyecto personal de ${site.author.name}, con sede en Barcelona (España).`,
          `Contacto: ${site.contactEmail}.`,
          "Es un proyecto editorial independiente, sin relación con la NFL, la NCAA, la FEFA, la European League of Football ni los clubes que aparecen, salvo que se indique expresamente.",
        ],
      },
      {
        title: "Datos personales y cookies",
        items: [
          "La web no tiene registro de usuarios ni comentarios, y no pide datos personales.",
          "La analítica de visitas (Vercel Web Analytics) funciona sin cookies y no identifica a personas.",
          "Solo se guarda una cookie propia, «gs-locale», cuando cambias de idioma: recuerda tu elección durante un año y no sirve para nada más.",
          "El mapa carga sus imágenes de OpenStreetMap; al abrirlo, tu navegador se conecta a sus servidores.",
          "En «Cerca de ti», tu ubicación se usa solo en tu navegador para ordenar los equipos por distancia; no se envía ni se guarda.",
          "Las publicaciones de Instagram se muestran primero como una tarjeta propia. El contenido de Instagram (Meta), que puede usar cookies, solo se carga si lo pides.",
          "Si nos escribes por correo, usamos tu dirección únicamente para responderte.",
          "Las aportaciones voluntarias se hacen en Buy Me a Coffee, que gestiona el pago con Stripe. Primer Down no ve ni guarda los datos de tu tarjeta.",
        ],
      },
      {
        title: "Contenido y fuentes",
        items: [
          "Cada dato lleva enlazada su fuente. Si encuentras un error, escríbenos y lo corregimos.",
          "Los textos son de Primer Down. Puedes citarlos enlazando la página original.",
          "Las fotografías proceden en su mayoría de Wikimedia Commons y se publican con la licencia y el crédito que figuran junto a cada una; pertenecen a sus autores.",
          "Los nombres, escudos y marcas de clubes, ligas y federaciones pertenecen a sus titulares y se usan con fines informativos.",
        ],
      },
      {
        title: "Publicidad y patrocinio",
        items: [
          "El contenido patrocinado y los enlaces de afiliado se identifican siempre como tales.",
          "Ninguna marca aparece como colaboradora sin un acuerdo real.",
          "Un patrocinador no decide qué se publica ni cómo se cuenta.",
        ],
      },
    ],
  },
  en: {
    title: "Legal notice and privacy",
    lead: "Who is behind Primer Down, what data this site handles and under what licence its content is published.",
    updated: "Last updated: 28 November 2026.",
    sections: [
      {
        title: "Owner",
        items: [
          `Primer Down is a personal project by ${site.author.name}, based in Barcelona (Spain).`,
          `Contact: ${site.contactEmail}.`,
          "It is an independent editorial project, not affiliated with the NFL, the NCAA, FEFA, the European League of Football or the clubs featured, unless expressly stated.",
        ],
      },
      {
        title: "Personal data and cookies",
        items: [
          "The site has no user accounts or comments, and asks for no personal data.",
          "Visit analytics (Vercel Web Analytics) work without cookies and do not identify individuals.",
          "Only one first-party cookie is stored, \"gs-locale\", when you switch language: it remembers your choice for a year and does nothing else.",
          "The map loads its images from OpenStreetMap; when you open it, your browser connects to their servers.",
          "On \"Near you\", your location is used only in your browser to sort teams by distance; it is not sent or stored.",
          "Instagram posts are shown first as our own card. Instagram (Meta) content, which may use cookies, only loads if you ask for it.",
          "If you email us, we use your address only to reply.",
          "Voluntary contributions are made on Buy Me a Coffee, which processes the payment through Stripe. Primer Down never sees or stores your card details.",
        ],
      },
      {
        title: "Content and sources",
        items: [
          "Every fact is linked to its source. If you find a mistake, write to us and we will correct it.",
          "The texts are Primer Down's. You may quote them with a link to the original page.",
          "Most photographs come from Wikimedia Commons and are published under the licence and credit shown next to each one; they belong to their authors.",
          "The names, crests and trademarks of clubs, leagues and federations belong to their owners and are used for information purposes.",
        ],
      },
      {
        title: "Advertising and sponsorship",
        items: [
          "Sponsored content and affiliate links are always labelled as such.",
          "No brand appears as a partner without a real agreement.",
          "A sponsor does not decide what is published or how it is told.",
        ],
      },
    ],
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const c = copy[locale];
  return buildMetadata({ locale, title: c.title, description: c.lead, routeKey: "legal" });
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal">) {
  const locale = resolveLocale((await params).lang);
  const dict = getDictionary(locale);
  const c = copy[locale];

  return (
    <div className="container-content py-12">
      <Breadcrumbs items={[{ name: dict.common.breadcrumbHome, href: href(locale, "home") }, { name: c.title }]} />
      <header className="border-b border-line pb-8">
        <h1 className="font-display text-[clamp(2.25rem,5.5vw,4rem)] font-bold normal-case leading-[1.04] tracking-[-0.01em] text-paper">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-paper-2">{c.lead}</p>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.08em] text-muted-2">{c.updated}</p>
      </header>
      <div className="max-w-3xl space-y-10 py-10">
        {c.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-2xl font-bold normal-case leading-tight tracking-normal text-paper">{section.title}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-paper-2">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
