/**
 * Stories are cut from `research/stories/` and from nowhere else.
 */
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

import type { RadarItem } from "../automation/src/types";
import { paths, repoRoot } from "../automation/src/config";
import { listResearchDocs, readResearchDocs } from "../automation/src/radar/research";
import {
  collectItems,
  formatReport,
  NO_NEW_STORIES,
  storyQueueNotices,
  type PipelineResult,
} from "../automation/src/pipeline";

function candidate(format: RadarItem["format"]) {
  return { item: { format } as RadarItem, score: 1 };
}

test("the story reader only walks research/stories", () => {
  assert.equal(path.relative(repoRoot, paths.storiesDir), path.join("research", "stories"));
  const docs = listResearchDocs();
  assert.ok(docs.length > 0, "there are stories to read");
  for (const doc of docs) {
    assert.ok(doc.startsWith(paths.storiesDir + path.sep), `${doc} is outside research/stories`);
  }
});

test("club, team and game sheets never become a story", () => {
  const items = [...readResearchDocs(), ...collectItems(["explainer"])];
  assert.ok(items.length > 0);
  for (const item of items) {
    const source = item.provenance.briefingPath.split(path.sep).join("/");
    assert.match(source, /(^|\/)research\/stories\//, `${item.slug} comes from ${source}`);
    assert.doesNotMatch(source, /research\/(spain|teams|games|players)\//);
  }
});

test("an empty story queue is reported instead of falling back", () => {
  assert.deepEqual(storyQueueNotices(["explainer"], { candidates: [], skipped: [] }), [NO_NEW_STORIES]);
  assert.deepEqual(
    storyQueueNotices(["news", "explainer"], { candidates: [candidate("news")], skipped: [] }),
    [NO_NEW_STORIES],
    "news candidates do not hide an empty story queue",
  );
  assert.deepEqual(
    storyQueueNotices(["explainer"], { candidates: [candidate("explainer")], skipped: [] }),
    [],
  );
  assert.deepEqual(storyQueueNotices(["news"], { candidates: [], skipped: [] }), [], "nobody asked for stories");
});

test("the run report prints the notice", () => {
  const result: PipelineResult = {
    scanned: { news: 0, explainer: 0 },
    generator: { id: "template", model: null },
    spend: { inputTokens: 0, outputTokens: 0, spentUsd: 0, limitUsd: 5 },
    generations: { used: 0, limit: 2, stoppedAtLimit: false, repairs: 0 },
    selection: { candidates: [], skipped: [] },
    produced: [],
    rejected: [],
    notices: [NO_NEW_STORIES],
    dryRun: true,
  };
  assert.ok(formatReport(result).includes(`AVISO: ${NO_NEW_STORIES}`));
});
