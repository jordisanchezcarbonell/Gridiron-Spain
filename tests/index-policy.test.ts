import test from "node:test";
import assert from "node:assert/strict";
import { articles } from "../src/data/articles";
import { competitions } from "../src/data/competitions";
import { teams } from "../src/data/teams";
import { isOfferedToGoogle, policyPaths } from "../src/lib/seo/index-policy";
import { buildMetadata } from "../src/lib/seo/metadata";
import { keyGuides } from "../src/data/key-guides";
import sitemap from "../src/app/sitemap";

const base = { title: "x", description: "x" };

test("every slug named in the index policy exists", () => {
  const known = new Set([...articles, ...teams, ...competitions].map((x) => x.slug));
  for (const path of policyPaths()) {
    const [, , section, slug] = path.split("/");
    if (slug && section !== "jugadores") assert.ok(known.has(slug), path);
  }
});

test("a held-back page tells Google only, and drops its hreflang", () => {
  const meta = buildMetadata({ ...base, locale: "es", routeKey: "teams", segments: ["canarias-canes"] });
  const robots = meta.robots as { index: boolean; googleBot?: { index: boolean; follow: boolean } };
  assert.equal(robots.index, true);
  assert.deepEqual(robots.googleBot, { index: false, follow: true });
  assert.deepEqual(meta.alternates?.languages, {});
});

test("an offered Spanish page does not advertise a held-back English twin", () => {
  const meta = buildMetadata({ ...base, locale: "es", routeKey: "teams", segments: ["badalona-dracs"] });
  assert.ok(!("googleBot" in (meta.robots as object)));
  assert.deepEqual(Object.keys(meta.alternates?.languages ?? {}).sort(), ["es-ES", "x-default"]);
});

test("the sitemap lists no held-back page and the promoted guides stay in", async () => {
  const listed = new Set((await sitemap()).map((e) => new URL(e.url).pathname));
  const held = policyPaths().filter((p) => p.startsWith("/es/"));
  for (const path of held) assert.ok(!listed.has(path), path);
  for (const g of keyGuides) assert.ok(isOfferedToGoogle("es", "articles", [g.slug]), g.slug);
  assert.ok(listed.has("/es"));
});
