import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import {
  candidates,
  eligible,
  madrid,
  references,
  registry,
  shift,
  tracked,
  type Piece,
} from "./plan";

const root = "out/social";
const now = new Date();
const day = process.argv[2] ?? madrid(now);
const slug = process.argv[3];
shift(day, 0);
if (slug && !/^[a-z0-9-]+$/.test(slug)) throw Error("Slug inválido");
const json = (file: string, data: unknown) =>
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

async function render(p: Piece, i: number, h: number, file: string) {
  const text = p.cards[i];
  const size =
    text.length > 140 ? 48 : text.length > 65 ? 59 : text.length > 32 ? 74 : 88;
  const lines: string[] = [];
  for (const word of text.split(/\s+/)) {
    if (
      !lines.length ||
      (lines.at(-1)!.length + word.length + 1) * size * 0.57 > 866
    )
      lines.push(word);
    else lines[lines.length - 1] += " " + word;
  }
  const count = file.match(/count-(\d+)/)?.[1];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="${h}">
    <rect width="1080" height="${h}" fill="#08252b"/>
    <g transform="translate(0 ${(h - 1350) / 2})">
    <path d="M0 0H1080L0 380Z M1080 970V1350H0Z" fill="#10353a"/>
    <g fill="#f3bd55" font-family="Arial,sans-serif" font-weight="bold">
    <path d="M80 119h18v53H80zm28 0h18v53h-18zm28 0h18v53h-18z"/>
    <text x="179" y="160" font-size="44">PRIMER DOWN</text>
    <text x="974" y="160" text-anchor="end" font-size="35">${i + 1} / ${p.cards.length}</text>
    <text x="82" y="256" font-size="34" letter-spacing="3">${escape(p.kind.toUpperCase())}</text>
    <g transform="translate(810,385) rotate(-32)">
    <path d="M-112 0Q0 -115 112 0Q0 115 -112 0Z" fill="#14454a" stroke="#61aaa2" stroke-width="4"/>
    <path d="M-47 0H47 M-30 -14V14 M-10 -14V14 M10 -14V14 M30 -14V14" stroke="#fff8e9" stroke-width="6"/>
    </g>
    ${count ? `<circle cx="512" cy="952" r="85" fill="#f3bd55"/><text x="512" y="983" font-size="90" fill="#08252b" text-anchor="middle">${count}</text>` : ""}
    <path d="M82 1120H980" stroke="#607e7d" stroke-width="3"/>
    <g transform="translate(810,385) rotate(-32)">
    <path d="M-112 0Q0 -115 112 0Q0 115 -112 0Z" fill="#14454a" stroke="#61aaa2" stroke-width="4"/>
    <path d="M-47 0H47 M-30 -14V14 M-10 -14V14 M10 -14V14 M30 -14V14" stroke="#fff8e9" stroke-width="6"/>
    </g>
    ${count ? `<circle cx="512" cy="952" r="85" fill="#f3bd55"/><text x="512" y="983" font-size="90" fill="#08252b" text-anchor="middle">${count}</text>` : ""}
    <path d="M82 1120H${82 + (898 * (i + 1)) / p.cards.length}" stroke="#f3bd55" stroke-width="9"/>
    <text x="82" y="1200" font-size="32" fill="#fcf6e8">FÚTBOL AMERICANO EN ESPAÑA</text>
    </g></g></svg>`;
  const words = await sharp({
    text: {
      text: "<b>" + lines.map(escape).join("\n") + "</b>",
      font: "Arial " + size,
      rgba: true,
    },
  })
    .resize(850, 405, { fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();
  const { data, info } = await sharp(words)
    .tint("#fff8e9")
    .linear([0, 0, 0, 1], [255, 248, 233, 0])
    .png()
    .toBuffer({ resolveWithObject: true });
  await sharp(Buffer.from(svg))
    .composite([
      { input: data, left: 82, top: Math.round(h / 2 - info.height / 2) },
    ])
    .png()
    .toFile(file);
}
async function prepare() {
  mkdirSync(root, { recursive: true });
  json(root + "/clubs.json", registry);
  const target = root + "/" + day + (slug ? "-" + slug : "");
  if (existsSync(target)) {
    console.log("Ya preparado", target);
    return;
  }
  const used = new Set(
    readdirSync(root)
      .filter((d) => existsSync(root + "/" + d + "/draft.json"))
      .map(
        (d) =>
          JSON.parse(readFileSync(root + "/" + d + "/draft.json", "utf8")).key,
      ),
  );
  const remote: string[] = existsSync(root + "/history.json")
    ? JSON.parse(readFileSync(root + "/history.json", "utf8"))
    : [];
  const p = candidates(day, now, slug).find(
    (p) =>
      eligible(p) &&
      !used.has(p.key) &&
      !remote.some(
        (text) =>
          text.includes("utm_campaign=" + p.key) ||
          text.includes(p.cards[p.kind === "Hora peninsular" ? 1 : 0]),
      ),
  );
  if (!p) {
    console.log(day, "Sin novedad verificada disponible");
    return;
  }
  const tmp = mkdtempSync(root + "/.work-");
  try {
    const links = references(p).map((s) => s!.url);
    const clubs = registry.filter((t) => p.clubs.includes(t.id));
    const captions: Record<string, string> = {};
    for (const net of ["instagram", "facebook", "x", "tiktok", "youtube"]) {
      const body =
        net === "x"
          ? p.cards[0]
          : p.kind === "El reto"
            ? p.cards[0] + "\n" + p.cards[1] + "\n¿Con cuál te quedas?"
            : p.cards.join("\n\n");
      captions[net] = body + "\n" + tracked(p, net);
    }
    for (let i = 0; i < p.cards.length; i++) {
      await render(p, i, 1350, tmp + "/card-" + i + ".png");
      await render(p, i, 1920, tmp + "/story-" + i + ".png");
    }
    const sequence: string[] = [];
    for (const [i, card] of p.cards.entries()) {
      if (p.kind === "El reto" && i === 1) {
        for (const count of [3, 2, 1]) {
          await render(p, i, 1920, tmp + "/count-" + count + ".png");
          sequence.push("file count-" + count + ".png", "duration 1");
        }
      } else {
        sequence.push(
          "file story-" + i + ".png",
          "duration " + Math.max(3, Math.ceil(card.length / 16)),
        );
      }
    }
    sequence.push("file story-" + (p.cards.length - 1) + ".png");
    writeFileSync(tmp + "/frames.txt", sequence.join("\n") + "\n");
    execFileSync("ffmpeg", [
      "-nostdin",
      "-loglevel",
      "error",
      "-f",
      "concat",
      "-i",
      tmp + "/frames.txt",
      "-vf",
      "fps=24",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-tune",
      "stillimage",
      "-movflags",
      "+faststart",
      tmp + "/vertical.mp4",
    ]);
    json(tmp + "/draft.json", {
      ...p,
      day,
      status: "draft",
      links,
      clubs,
      captions,
    });
    writeFileSync(
      tmp + "/textos.md",
      "# Borrador · " +
        day +
        "\n\n" +
        Object.entries(captions)
          .map(([k, v]) => "## " + k + "\n\n" + v)
          .join("\n\n") +
        "\n\n## Clubes para comprobar antes de mencionar\n\n" +
        clubs
          .map((c) => c.name + " " + Object.values(c.links ?? {}).join(" "))
          .join("\n") +
        "\n\n## Fuentes\n\n" +
        links.join("\n"),
    );
    renameSync(tmp, target);
    console.log("Borrador", target, p.key);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}
prepare().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
