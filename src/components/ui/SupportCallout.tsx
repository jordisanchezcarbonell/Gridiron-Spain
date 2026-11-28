import type { Dictionary } from "@/dictionaries/es";
import { site } from "@/lib/site";

/**
 * Reader-support box. Renders nothing while `site.supportUrl` is empty, so
 * the link can be switched off from the site config alone.
 */
export function SupportCallout({ dict }: { dict: Dictionary }) {
  if (!site.supportUrl) return null;
  return (
    <aside className="mt-14 border border-line bg-surface p-6" aria-labelledby="support-title">
      <h2 id="support-title" className="font-display text-2xl font-bold normal-case leading-tight tracking-normal text-paper">
        {dict.support.title}
      </h2>
      <p className="mt-2 max-w-xl leading-relaxed text-paper-2">{dict.support.text}</p>
      <a
        href={site.supportUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex h-11 items-center bg-accent-strong px-5 font-display text-base font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-accent"
      >
        {dict.support.cta}
      </a>
      <p className="mt-3 text-xs text-muted">{dict.support.note}</p>
    </aside>
  );
}
