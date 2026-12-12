/**
 * The optional background photo: off by default, and always judged by the
 * rights validator when it is on.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { generatedAssets } from "../automation/src/render/ffmpeg";
import { backgroundPhoto } from "../automation/src/render/svg";
import { validateMediaRights } from "../automation/src/validate";

function withEnv(vars: Record<string, string>, run: () => void): void {
  const keys = ["TIKTOK_BG_IMAGE", "TIKTOK_BG_LICENSE", "TIKTOK_BG_HOLDER", "TIKTOK_BG_SOURCE"];
  const saved = keys.map((k) => [k, process.env[k]] as const);
  for (const k of keys) delete process.env[k];
  Object.assign(process.env, vars);
  try {
    run();
  } finally {
    for (const [k, v] of saved) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test("no photo is used unless one is configured", () => {
  withEnv({}, () => {
    assert.equal(backgroundPhoto(), undefined);
    assert.ok(generatedAssets().every((a) => a.license === "generated"));
  });
});

test("a CC0 photo is declared as an asset, credited and passes the rights check", () => {
  withEnv(
    { TIKTOK_BG_IMAGE: "/tmp/foto.jpg", TIKTOK_BG_LICENSE: "CC0", TIKTOK_BG_HOLDER: "Badefa" },
    () => {
      assert.equal(backgroundPhoto()?.credit, "Foto: Badefa (CC0)");
      const assets = generatedAssets();
      assert.ok(assets.some((a) => a.path === "/tmp/foto.jpg" && a.license === "CC0"));
      assert.deepEqual(validateMediaRights(assets), []);
    },
  );
});

test("a photo whose licence needs permission, or has none stated, is refused", () => {
  withEnv(
    { TIKTOK_BG_IMAGE: "/tmp/foto.jpg", TIKTOK_BG_LICENSE: "CC BY-SA 2.0", TIKTOK_BG_HOLDER: "Alguien" },
    () => assert.equal(validateMediaRights(generatedAssets()).length, 1),
  );
  withEnv({ TIKTOK_BG_IMAGE: "/tmp/foto.jpg" }, () =>
    assert.equal(validateMediaRights(generatedAssets()).length, 1),
  );
});

test("with a photo the clip opens on it clean, then darkens to the normal level", async () => {
  const { PHOTO_DIM, photoDimAt } = await import("../automation/src/render/svg");
  const { photoOpenFrameCount } = await import("../automation/src/render/ffmpeg");
  const { motion, video } = await import("../automation/src/config");
  const openSec = motion.photoOpenHoldSec + motion.photoOpenFadeSec;

  assert.equal(photoDimAt(0), 0, "frame 0 shows the photo undarkened");
  assert.equal(photoDimAt(motion.photoOpenHoldSec), 0);
  const mid = photoDimAt(motion.photoOpenHoldSec + motion.photoOpenFadeSec / 2);
  assert.ok(mid > 0 && mid < PHOTO_DIM, "it ramps rather than cuts");
  assert.equal(photoDimAt(openSec), PHOTO_DIM);
  assert.equal(photoDimAt(30), PHOTO_DIM, "the rest of the clip is as dark as before");

  assert.equal(photoOpenFrameCount(0, 4), Math.ceil(openSec * video.fps));
  assert.equal(photoOpenFrameCount(0, 0.5), 14, "a short first cue keeps its last frame as the hold");
  assert.equal(photoOpenFrameCount(openSec, 4), 0, "nothing is drawn frame by frame after the opening");
});
