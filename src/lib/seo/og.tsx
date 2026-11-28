import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
/** Portrait 4:5, the size Instagram shows largest in the feed. */
export const INSTAGRAM_SIZE = { width: 1080, height: 1350 };

// Site tokens (src/app/globals.css). Satori cannot read CSS variables.
const INK = "#0a0e14";
const INK_2 = "#0f1419";
const PAPER = "#f5f3ef";
const MUTED = "#8c94a1";
const LINE = "#252d38";
const DEFAULT_ACCENT = "#e63946";

let fontCache: Promise<ArrayBuffer | null> | null = null;

/**
 * Fetch an image and convert to base64 data URI.
 * Satori cannot load external URLs directly, so we must fetch and embed.
 */
export async function fetchImageAsBase64(url: string, timeoutMs = 5000): Promise<string | null> {
  try {
    const ext = url.split(".").pop()?.toLowerCase();
    const mimeType = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
    let buffer: Buffer;
    if (url.startsWith("/")) {
      // Site images live in public/: read them from disk, so the card does
      // not depend on a server answering during the build.
      buffer = await readFile(path.join(process.cwd(), "public", url));
    } else {
      const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), cache: "force-cache" });
      if (!response.ok) return null;
      buffer = Buffer.from(await response.arrayBuffer());
    }
    return `data:${mimeType};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

/**
 * Load Barlow Condensed 800 for OG images at build time. Falls back to the
 * default font silently when the network is unavailable.
 */
export function loadDisplayFont(): Promise<ArrayBuffer | null> {
  if (!fontCache) {
    fontCache = (async () => {
      try {
        // Without a browser User-Agent, Google Fonts serves TTF, which the OG
        // renderer (Satori) can consume; woff2 cannot be used.
        const css = await fetch("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800", {
          headers: { "User-Agent": "curl/8" },
        }).then((r) => r.text());
        const match = css.match(/url\((https:[^)]+)\)/);
        if (!match) return null;
        return await fetch(match[1]).then((r) => r.arrayBuffer());
      } catch {
        return null;
      }
    })();
  }
  return fontCache;
}

type Props = {
  kicker: string;
  title: string;
  subtitle?: string;
  monogram?: string;
  badges?: string[];
  font: ArrayBuffer | null;
  /** Primary accent color (e.g., team color). Defaults to gold. */
  accentColor?: string;
  /** Background image (base64 data URI). Used for articles with heroImage. */
  backgroundImageData?: string;
  /** Logo image (base64 data URI). Replaces monogram when provided. */
  logoData?: string;
  /** A verified result. When present it is the visual, in place of a photo. */
  score?: { teamA: string; scoreA: string | number; teamB: string; scoreB: string | number };
  /** Keep the title as written instead of upper-casing it. */
  sentenceCase?: boolean;
  /** Output size. Defaults to the 1200×630 link-preview size. */
  size?: { width: number; height: number };
};

/** Cut at a word boundary and add an ellipsis. */
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const at = cut.lastIndexOf(" ");
  return `${cut.slice(0, at > max * 0.6 ? at : max).trimEnd()}…`;
}

/** Convert hex color to rgba with alpha. */
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Shared editorial layout for team, region and article OG images. */
export function ogImage({ kicker, title, subtitle, monogram, badges = [], font, accentColor, backgroundImageData, logoData, score, sentenceCase, size = OG_SIZE }: Props) {
  const family = font ? "Barlow Condensed" : "sans-serif";
  if (score) return scoreImage({ kicker, title, font, family, score, size });
  const portrait = size.height > size.width;
  const titleSize = (title.length > 60 ? 56 : title.length > 36 ? 72 : 92) * (portrait ? 1.5 : 1);
  const accent = accentColor || DEFAULT_ACCENT;

  // Build background styles
  const hasBackgroundImage = !!backgroundImageData;
  const backgroundStyle = hasBackgroundImage
    ? {
        backgroundImage: `linear-gradient(180deg, rgba(10,14,20,0.55) 0%, rgba(10,14,20,0.94) 70%), url(${backgroundImageData})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : {
        background: accentColor
          ? `linear-gradient(135deg, ${hexToRgba(accent, 0.15)} 0%, ${INK} 50%, ${INK_2} 100%)`
          : `linear-gradient(135deg, ${INK} 0%, ${INK_2} 100%)`,
      };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          color: PAPER,
          fontFamily: family,
          position: "relative",
          ...backgroundStyle,
        }}
      >
        {!hasBackgroundImage && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "repeating-linear-gradient(to right, rgba(244,241,234,0.05) 0, rgba(244,241,234,0.05) 2px, transparent 2px, transparent 120px)",
            }}
          />
        )}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                background: accent,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
                borderRadius: 6,
              }}
            >
              {site.brand.monogram}
            </div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>
              <span>{site.brand.primary}</span>
              <span style={{ color: accent, marginLeft: 10 }}>{site.brand.accent}</span>
            </div>
          </div>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: accent, fontFamily: "monospace" }}>{kicker}</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
          {(logoData || monogram) && (
            <div
              style={{
                width: 180,
                height: 180,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px solid ${accentColor ? hexToRgba(accent, 0.5) : "#343a44"}`,
                background: accentColor ? hexToRgba(accent, 0.1) : "#1b1f26",
                borderRadius: 10,
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              {logoData ? (
                <img
                  src={logoData}
                  alt=""
                  style={{
                    width: 140,
                    height: 140,
                    objectFit: "contain",
                  }}
                />
              ) : (
                <span style={{ fontSize: 88, fontWeight: 800, color: "#e6e1d6" }}>{monogram}</span>
              )}
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
            <div style={{ fontSize: titleSize, fontWeight: 800, lineHeight: sentenceCase ? 1.02 : 0.95, textTransform: sentenceCase ? "none" : "uppercase", letterSpacing: -1 }}>{title}</div>
            {subtitle && <div style={{ fontSize: portrait ? 42 : 30, color: hasBackgroundImage ? "#d8d4cc" : MUTED, fontFamily: "sans-serif" }}>{subtitle}</div>}
            {badges.length > 0 && (
              <div style={{ display: "flex", gap: 10 }}>
                {badges.map((b) => (
                  <div
                    key={b}
                    style={{
                      padding: "6px 14px",
                      border: `1px solid ${hexToRgba(accent, 0.4)}`,
                      background: hexToRgba(accent, 0.15),
                      color: accent,
                      fontSize: 20,
                      letterSpacing: 3,
                      textTransform: "uppercase",
                      fontFamily: "monospace",
                      borderRadius: 4,
                    }}
                  >
                    {b}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Barlow Condensed", data: font, weight: 800, style: "normal" }] : undefined,
    },
  );
}

/** Result card: brand, the two teams with their scores, and the headline. */
function scoreImage({
  kicker,
  title,
  font,
  family,
  score,
  size,
}: {
  kicker: string;
  title: string;
  font: ArrayBuffer | null;
  family: string;
  score: NonNullable<Props["score"]>;
  size: { width: number; height: number };
}) {
  const portrait = size.height > size.width;
  const a = Number(score.scoreA);
  const b = Number(score.scoreB);
  const rows = [
    { name: score.teamA, value: score.scoreA, lost: a < b },
    { name: score.teamB, value: score.scoreB, lost: b < a },
  ];
  const longest = Math.max(score.teamA.length, score.teamB.length);
  const nameSize = (portrait ? 70 : 64) * (longest > 22 ? 0.62 : longest > 16 ? 0.8 : 1);
  const numberSize = portrait ? 190 : 132;
  const headline = truncate(title, portrait ? 150 : 110);
  const headlineSize = portrait ? 56 : headline.length > 80 ? 36 : 42;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: portrait ? 72 : 56,
          color: PAPER,
          fontFamily: family,
          background: `linear-gradient(160deg, ${INK} 0%, ${INK_2} 100%)`,
          borderTop: `10px solid ${DEFAULT_ACCENT}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: portrait ? 40 : 30, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>
            <span>{site.brand.primary}</span>
            <span style={{ color: DEFAULT_ACCENT, marginLeft: 10 }}>{site.brand.accent}</span>
          </div>
          <div style={{ display: "flex", fontSize: portrait ? 26 : 22, letterSpacing: 4, textTransform: "uppercase", color: MUTED, fontFamily: "monospace" }}>{kicker}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {rows.map((row, i) => (
            <div
              key={row.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: row.lost ? MUTED : PAPER,
                borderTop: i === 0 ? "none" : `2px solid ${LINE}`,
                padding: portrait ? "18px 0" : "4px 0",
              }}
            >
              <div style={{ display: "flex", fontSize: nameSize, fontWeight: 800, textTransform: "uppercase", lineHeight: 1 }}>{row.name}</div>
              <div style={{ display: "flex", fontSize: numberSize, fontWeight: 800, lineHeight: 1 }}>{String(row.value)}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: portrait ? 28 : 14 }}>
          <div style={{ display: "flex", fontSize: headlineSize, fontWeight: 800, lineHeight: 1.05 }}>{headline}</div>
          <div style={{ display: "flex", fontSize: portrait ? 26 : 20, letterSpacing: 3, textTransform: "uppercase", color: MUTED, fontFamily: "monospace" }}>
            {site.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Barlow Condensed", data: font, weight: 800, style: "normal" }] : undefined,
    },
  );
}
