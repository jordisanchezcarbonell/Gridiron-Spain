import test from "node:test";
import assert from "node:assert/strict";
import { keyGuides } from "../src/data/key-guides";
import { articles } from "../src/data/articles";
import sitemap from "../src/app/sitemap";

test("every promoted guide is a published article in both languages", () => {
  for (const guide of keyGuides) {
    const article = articles.find((a) => a.slug === guide.slug);
    assert.ok(article, guide.slug);
    assert.equal(article.status, "published", guide.slug);
    assert.deepEqual([...article.availableLocales].sort(), ["en", "es"], guide.slug);
  }
});

test("the sitemap dates listing pages by their newest content and skips drafts", async () => {
  const entries = await sitemap();
  const byPath = new Map(entries.map((e) => [new URL(e.url).pathname, e]));
  const newest = articles.filter((a) => a.status !== "draft").map((a) => a.updatedAt).sort().at(-1)!;
  assert.equal(byPath.get("/es/articulos")?.lastModified, newest);
  assert.ok(String(byPath.get("/es")?.lastModified) >= newest);
  for (const guide of keyGuides) assert.ok(byPath.has(`/es/articulos/${guide.slug}`), guide.slug);
  for (const draft of articles.filter((a) => a.status === "draft")) assert.ok(!byPath.has(`/es/articulos/${draft.slug}`), draft.slug);
  assert.equal(new Set(entries.map((e) => e.url)).size, entries.length);
});
