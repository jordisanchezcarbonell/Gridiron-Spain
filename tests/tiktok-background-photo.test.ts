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
