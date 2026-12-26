import { teams } from "../../src/data/teams";
import { timeline } from "../../src/data/timeline";
import { questions, results } from "../../src/data/nfl-hub";
import { agendaWeeks } from "../../src/data/agenda";
import { articles } from "../../src/data/articles";
import { spainPlayers } from "../../src/data/players/spain";
import { sources } from "../../src/data/sources";
import { href } from "../../src/lib/i18n/routes";

export const madrid = (date: Date) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" }).format(date);
export function shift(day: string, offset: number) {
  const d = new Date(day + "T12:00Z");
  if (d.toISOString().slice(0, 10) !== day) throw Error("Fecha inválida");
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}
export const registry = teams.map((t) => ({
  id: t.id,
  name: t.name,
  links: t.socialLinks,
  website: t.website,
  sourceIds: t.sourceIds,
  status: t.verificationStatus,
  checked: t.lastVerifiedAt,
}));
export type Piece = {
  key: string;
  kind: string;
  cards: string[];
  path: string;
  sourceIds: readonly string[];
  clubs: string[];
};
export function references(p: Piece) {
  return [...new Set(p.sourceIds)]
    .map((id) => sources.find((s) => s.id === id))
    .filter((s) => s?.url?.startsWith("https://"));
}
export function eligible(p: Piece) {
  const refs = references(p);
  return (
    refs.length > 0 &&
    refs.length === new Set(p.sourceIds).size &&
    p.cards.every((c) => c.trim() && c.length <= 245 && !c.includes("[[")) &&
    (!/\b\d{1,3}\s*[-–]\s*\d{1,3}\b/.test(p.cards.join(" ")) ||
      new Set(refs.map((s) => s?.publisher)).size >= 2)
  );
}
export function tracked(p: Piece, network: string) {
  const u = new URL(p.path, "https://primerdown.jordisanchezweb.es");
  u.search = new URLSearchParams({
    utm_source: network,
    utm_medium: "social",
    utm_campaign: p.key,
  }).toString();
  return u.href;
}
export function candidates(day: string, now: Date, slug?: string): Piece[] {
  const weekday = new Date(day + "T12:00Z").getUTCDay();
  if (slug)
    return articles
      .filter(
        (a) =>
          a.slug === slug &&
          a.status === "published" &&
          a.verificationStatus === "verified" &&
          a.publishedAt <= madrid(now),
      )
      .map((a) => ({
        key: "articulo-" + a.slug,
        kind: "Reportaje",
        path: href("es", "articles", a.slug),
        cards: [
          a.title.es,
          a.subtitle?.es || a.excerpt.es,
          "Lee la historia completa en Primer Down.",
        ],
        clubs: a.relatedTeamIds,
        sourceIds: a.sourceIds,
      }));
  switch (weekday) {
    case 0:
      return spainPlayers
        .filter(
          (p) =>
            p.verificationStatus === "verified" && p.group === "spain-lnfa",
        )
        .map((p) => ({
          key: "jugador-" + p.id,
          kind: "Protagonistas",
          cards:
            p.id === "diego-lliteras"
              ? [
                  "Dos quarterbacks, dos touchdowns de carrera",
                  "Spanish Bowl 2026 · Pol Singleton anotó por tierra para Badalona Dracs antes del descanso.",
                  "En el tercer cuarto, Diego Lliteras hizo lo mismo para Las Rozas Black Demons.",
                  "¿Qué quarterback de la LNFA te gusta ver correr?",
                ]
              : [
                  p.name + " · " + p.team,
                  p.note.es,
                  "¿A quién te gustaría ver aquí la próxima semana?",
                ],
          path: href("es", "players"),
          clubs:
            p.id === "diego-lliteras"
              ? ["badalona-dracs", "las-rozas-black-demons"]
              : p.teamId
                ? [p.teamId]
                : [],
          sourceIds: p.sourceIds,
        }));
    case 1: {
      const recap = articles.find(
        (a) =>
          a.slug === results.recap &&
          a.status === "published" &&
          a.verificationStatus === "verified",
      );
      if (
        !recap ||
        recap.publishedAt < shift(day, -3) ||
        recap.publishedAt > day
      )
        return [];
      return [
        {
          key: "nfl-" + results.season + "-" + results.week,
          kind: "Resultados",
          cards: [
            "NFL · Jornada " + results.week,
            ...results.games.map(
              ([a, x, y, b]) => a + " " + x + " – " + y + " " + b,
            ),
          ],
          path: href("es", "articles", recap.slug),
          clubs: [],
          sourceIds: results.sourceIds,
        },
      ];
    }
    case 2:
      return teams
        .filter(
          (t) => t.status === "active" && t.verificationStatus === "verified",
        )
        .map((t) => ({
          key: "club-" + t.id,
          kind: "Conoce al club",
          cards: [
            t.name,
            t.summary.es,
            "¿Cuál es tu primer recuerdo de este equipo?",
          ],
          path: href("es", "teams", t.slug),
          clubs: [t.id],
          sourceIds: t.sourceIds,
        }));
    case 3:
      return timeline
        .filter((t) => t.verificationStatus === "verified")
        .map((t) => ({
          key: "historia-" + t.id,
          kind: "Archivo · " + t.year,
          cards: [
            t.title.es,
            t.description.es,
            "Descubre la cronología en Primer Down.",
          ],
          path: href("es", "history"),
          clubs: t.relatedTeamIds ?? [],
          sourceIds: t.sourceIds,
        }));
    case 4:
    case 5: {
      const week = agendaWeeks.find((w) => w.id === shift(day, 6 - weekday));
      if (!week) return [];
      const games = week.games.filter(
        (g) =>
          g.verificationStatus === "verified" &&
          Date.parse(g.kickoffUtc) > now.getTime() &&
          (madrid(new Date(g.kickoffUtc)) > day ||
            (madrid(new Date(g.kickoffUtc)) === day &&
              new Intl.DateTimeFormat("es-ES", {
                timeZone: "Europe/Madrid",
                hour: "2-digit",
                minute: "2-digit",
              }).format(new Date(g.kickoffUtc)) > "20:30")) &&
          (weekday === 4
            ? g.featured
            : /gratis|en abierto/i.test(g.watchInSpain?.es ?? "")),
      );
      if (!games.length) return [];
      const time = new Intl.DateTimeFormat("es-ES", {
        timeZone: "Europe/Madrid",
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
      return [
        {
          key: (weekday === 4 ? "agenda-" : "gratis-") + week.id,
          kind: "Hora peninsular",
          cards: [
            weekday === 4
              ? "Partidos destacados del fin de semana"
              : "Qué ver gratis en España",
            ...games.map(
              (g) =>
                time.format(new Date(g.kickoffUtc)) +
                " · " +
                g.away +
                " – " +
                g.home +
                ". " +
                (g.watchInSpain?.es ?? ""),
            ),
          ],
          path: href("es", "agenda"),
          clubs: [],
          sourceIds: games.flatMap((g) => g.sourceIds),
        },
      ];
    }
    default:
      return questions.map((q) => ({
        key:
          "reto-" +
          q.es
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
        kind: "El reto",
        cards: [
          q.es,
          q.choices.join("   /   "),
          q.sourceIds[0] === "equipos-nfl-nfl-teams" && q.answer === 32
            ? "32 equipos · 16 en la AFC y 16 en la NFC"
            : "Respuesta correcta · " + q.answer,
        ],
        path: href("es", "daily"),
        clubs: [],
        sourceIds: q.sourceIds,
      }));
  }
}
