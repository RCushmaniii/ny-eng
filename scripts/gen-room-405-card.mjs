/**
 * Illustrated hero for the "Room 405" post, EN + ES: a door sign between two
 * speech bubbles. Drawn from SVG via sharp, no image API.
 *
 * Crop rules are the ones documented in gen-blog-cards.mjs: 1200x675 canvas, and
 * everything readable stays inside the 640px column centred on x=600.
 *
 *   node scripts/gen-room-405-card.mjs
 */
import sharp from "sharp";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const NAVY = "#161B3D";
const GOLD = "#C9A24B";
const FONT = "Arial, Helvetica, sans-serif";

const text = (x, y, size, fill, s, weight = 700) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;

const svg = ({
  lines,
  footer,
}) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <rect width="1200" height="675" fill="${NAVY}"/>
  <rect x="290" y="62" width="290" height="92" rx="24" fill="#FFFFFF"/>
  <path d="M470 150 L520 196 L524 150 Z" fill="#FFFFFF"/>
  ${text(435, 121, 38, NAVY, "four-oh-five")}
  <rect x="600" y="62" width="310" height="92" rx="24" fill="${GOLD}"/>
  <path d="M676 150 L680 196 L730 150 Z" fill="${GOLD}"/>
  ${text(755, 118, 28, NAVY, "cuatrocientos cinco")}
  <rect x="440" y="212" width="320" height="190" rx="14" fill="#F4F1E8" stroke="${GOLD}" stroke-width="6"/>
  <circle cx="462" cy="234" r="5" fill="${GOLD}"/><circle cx="738" cy="234" r="5" fill="${GOLD}"/>
  <circle cx="462" cy="380" r="5" fill="${GOLD}"/><circle cx="738" cy="380" r="5" fill="${GOLD}"/>
  ${text(600, 354, 130, NAVY, "405")}
  ${lines.map((l, i) => text(600, 478 + i * 54, 44, "#FFFFFF", l)).join("\n  ")}
  ${text(600, 600, 21, GOLD, footer, 400)}
</svg>`;

const CARDS = [
  {
    out: "src/content/blog/en/images/room-405-english-spanish-quirks.webp",
    lines: ["Room 405 and 79 Other", "English–Spanish Quirks"],
    footer: "nyenglishteacher.com  ·  Click any phrase to hear it",
  },
  {
    out: "src/content/blog/es/images/room-405-diferencias-ingles-espanol.webp",
    lines: ["Room 405 y otras 79 rarezas", "entre el inglés y el español"],
    footer: "nyenglishteacher.com  ·  Escucha cada frase",
  },
];

for (const card of CARDS) {
  const info = await sharp(Buffer.from(svg(card)))
    .webp({ quality: 90 })
    .toFile(resolve(REPO, card.out));
  console.log(`✓ ${card.out}  ${info.width}×${info.height}  ${info.size} bytes`);
}
