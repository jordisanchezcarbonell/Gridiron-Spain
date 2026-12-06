/**
 * What the profile grid shows: the brand lockup must sit inside the safe box,
 * the hook must be legible as a cover, and the closing line asks for the follow.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { branding, ctaLine, KNOWN_CTA_LINES, safeArea, typography, video } from "../automation/src/config";
import { brandLockupBaseY, frameSvg } from "../automation/src/render/svg";
import { fitHook, hookFitsCover } from "../automation/src/script/layout";

test("the brand lockup stays inside the safe box", () => {
  // Wordmark, byline and handle: the handle is the lowest line, 86px down.
  const lowestBaseline = brandLockupBaseY + 86;
  assert.ok(lowestBaseline <= video.height - safeArea.bottom, "above TikTok's bottom chrome");
  // The profile grid crops the frame to 3:4 around its centre.
  const gridBottom = video.height / 2 + (video.width * 4) / 3 / 2;
  assert.ok(lowestBaseline < gridBottom - 150, "clear of the view counter on the profile grid");
});

test("a short hook is a legible cover and a long one is flagged", () => {
  const short = "78.660 personas vieron a la NFL en el Bernabéu";
  assert.ok(hookFitsCover(short));
  assert.ok(fitHook(short).fontSize >= typography.hookCoverMinSize);

  const long =
    "Treinta y dos españoles juegan al fútbol americano fuera de España y ninguno en la NFL";
  assert.equal(hookFitsCover(long), false);
});

test("the closing line asks for the follow and replaces the earlier ones", () => {
  assert.equal(ctaLine, "Síguenos para más historias en Primer Down.");
  assert.equal(KNOWN_CTA_LINES.at(-1), ctaLine, "newest last, so approved scripts are refreshed");
});

test("the closing card shows the site address large, and only the closing card", () => {
  const spec = { template: "explainer", kicker: "HISTORIA", accent: "#1D7A8C", meta: "2026-12-06", numberBeats: false } as const;
  const cue = { index: 0, startSec: 0, endSec: 3, text: ctaLine, sceneId: "s", progress: 1, fontSize: 62 };
  const large = `font-size="${typography.linkSize}" fill="${spec.accent}" text-anchor="middle">${branding.handle}<`;

  const outro = frameSvg({ ...cue, kind: "outro" }, spec);
  assert.ok(outro.includes(large), "the address is set at link size on the outro");
  // Card centre + 270px must clear the brand lockup, which starts 58px above its baseline.
  const addressY = safeArea.top + (video.height - safeArea.top - safeArea.bottom) * 0.42 + 270;
  assert.ok(addressY < brandLockupBaseY - 58 - typography.linkSize, "above the lockup");

  const hook = frameSvg({ ...cue, kind: "hook" }, spec);
  assert.equal(hook.includes(large), false, "the cover stays clean");
});
