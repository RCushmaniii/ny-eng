/**
 * Share cards (1200x630) for the Executive English pages, EN + ES.
 * Drawn from SVG via sharp, no image API.
 *
 * Colours mirror src/styles/executive-english-theme.css. The headline face is
 * Georgia, not Fraunces: sharp renders with the fonts installed on the machine,
 * and Georgia is present on Windows, macOS and the CI image's fallbacks.
 *
 *   node scripts/gen-executive-english-cards.mjs
 *
 * Changing an existing card: bump the `?v=` on the page's ogImage, or scrapers
 * keep the old file. Do not request a new /images/ path while a deploy is in
 * flight (a 404 there is cached for a year at the edge).
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const NAVY_900 = "#0b1e2c";
const NAVY_800 = "#122f42";
const PAPER = "#f6f3ec";
const INK = "#14293a";
const MUTED = "#44596a";
const AMBER_300 = "#edc078";
const AMBER_500 = "#c08125";
const LINE = "#d5dcdf";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const t = (
  x,
  y,
  size,
  fill,
  s,
  { family = SANS, weight = 400, anchor = "start", spacing = 0 } = {},
) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}"${spacing ? ` letter-spacing="${spacing}"` : ""}>${esc(s)}</text>`;

const svg = ({ kicker, headline, headlineSize, foot, memoHead, figures, quote }) => {
  const lineHeight = Math.round(headlineSize * 1.12);
  const blockHeight = headline.length * lineHeight;
  const firstBaseline = Math.round(315 - blockHeight / 2 + headlineSize * 0.82);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY_900}"/>
      <stop offset="1" stop-color="${NAVY_800}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.88" cy="0" r="0.7">
      <stop offset="0" stop-color="#0b7468" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#0b7468" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="72" y="0" width="4" height="630" fill="${AMBER_500}" opacity="0.9"/>

  ${t(110, 118, 21, AMBER_300, kicker, { weight: 700, spacing: 3.2 })}
  ${headline
    .map((line, i) =>
      t(110, firstBaseline + i * lineHeight, headlineSize, "#ffffff", line, {
        family: SERIF,
        weight: 700,
      }),
    )
    .join("\n  ")}
  ${t(110, 548, 23, "#c9d6dd", foot)}

  <g transform="translate(742 132) rotate(2.2 190 183)">
    <rect x="8" y="12" width="380" height="366" rx="16" fill="#000000" opacity="0.28"/>
    <rect width="380" height="366" rx="16" fill="${PAPER}"/>
    ${t(28, 44, 14, MUTED, memoHead, { weight: 700, spacing: 2 })}
    <rect x="0" y="62" width="380" height="1.5" fill="${LINE}"/>
    ${figures
      .map(
        ([value, label], i) =>
          `${t(28, 128 + i * 68, 46, NAVY_800, value, { family: SERIF, weight: 700 })}
    ${t(170, 122 + i * 68, 18, MUTED, label)}`,
      )
      .join("\n    ")}
    <rect x="28" y="292" width="4" height="48" fill="${AMBER_500}"/>
    ${t(46, 323, 21, INK, quote, { family: SERIF, weight: 700 })}
  </g>
</svg>`;
};

const FIGURES = {
  en: [
    ["+12%", "Sales"],
    ["+19%", "Operating costs"],
    ["2×", "Customer complaints"],
  ],
  es: [
    ["+12%", "Ventas"],
    ["+19%", "Costos de operación"],
    ["2×", "Quejas de clientes"],
  ],
};

// Shortened from the CEO line in src/data/executive-english/challenge.ts.
const QUOTE = "“What would you do first?”";

const CARDS = [
  {
    out: "public/images/og/executive-english-en.jpg",
    kicker: "EXECUTIVE ENGLISH",
    headline: ["Your English should", "be as impressive", "as your expertise."],
    headlineSize: 58,
    foot: "nyenglishteacher.com  ·  Try the 60-second CEO challenge",
    memoHead: "QUARTERLY REVIEW",
    figures: FIGURES.en,
    quote: QUOTE,
  },
  {
    out: "public/images/og/executive-english-es.jpg",
    kicker: "EXECUTIVE ENGLISH",
    headline: ["Tu inglés debería", "estar a la altura", "de tu experiencia."],
    headlineSize: 58,
    foot: "nyenglishteacher.com  ·  Haz el reto de 60 segundos",
    memoHead: "REVISIÓN TRIMESTRAL",
    figures: FIGURES.es,
    quote: QUOTE,
  },
  {
    out: "public/images/og/executive-english-challenge-en.jpg",
    kicker: "EXECUTIVE ENGLISH  ·  FREE SAMPLE",
    headline: ["The 60-second", "CEO challenge"],
    headlineSize: 72,
    foot: "No account. No microphone. About five minutes.",
    memoHead: "QUARTERLY REVIEW",
    figures: FIGURES.en,
    quote: QUOTE,
  },
  {
    out: "public/images/og/executive-english-challenge-es.jpg",
    kicker: "EXECUTIVE ENGLISH  ·  MUESTRA GRATUITA",
    headline: ["El reto de", "60 segundos", "con el CEO"],
    headlineSize: 68,
    foot: "Sin registro. Sin micrófono. Unos cinco minutos.",
    memoHead: "REVISIÓN TRIMESTRAL",
    figures: FIGURES.es,
    quote: QUOTE,
  },
];

for (const card of CARDS) {
  const out = resolve(REPO, card.out);
  await mkdir(dirname(out), { recursive: true });
  const info = await sharp(Buffer.from(svg(card)))
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(out);
  if (info.width !== 1200 || info.height !== 630) {
    throw new Error(`${card.out}: expected 1200x630, got ${info.width}x${info.height}`);
  }
  console.log(`✓ ${card.out}  ${info.width}×${info.height}  ${info.size} bytes`);
}
