/**
 * In-article drawings for the "Room 405" post, EN + ES. Drawn from SVG via
 * sharp, no image API. Text stays at 44px or larger on the 1200px canvas so it
 * is still readable when a phone scales the image to about 350px wide.
 *
 *   node scripts/gen-room-405-visuals.mjs
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 700;
const NAVY = "#161B3D";
const GOLD = "#C9A24B";
const DEEP_GOLD = "#8A6A1F";
const SLATE = "#4A5072";
const CREAM = "#F4F1E8";
const GLASS = "#CFE0EE";
const FONT = "Arial, Helvetica, sans-serif";

const text = (x, y, size, fill, s, weight = 700) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;
const hl = (s) => `<tspan fill="${DEEP_GOLD}">${s}</tspan>`;

const frame = (title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${CREAM}"/>
  ${text(600, 82, 54, NAVY, title)}
  ${body}
</svg>`;

/** Two white panels, each with a drawing, the English phrase and the Spanish one. */
const panels = (title, left, right) =>
  frame(
    title,
    [left, right]
      .map(({ art, en, es }, i) => {
        const x = i === 0 ? 40 : 615;
        return `<rect x="${x}" y="125" width="545" height="535" rx="24" fill="#FFFFFF"/>
  <g transform="translate(${x} 125)">${art}
  ${text(272, 415, 56, NAVY, en)}
  ${text(272, 487, 46, SLATE, es, 400)}</g>`;
      })
      .join("\n  ")
  );

const wheel = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${NAVY}"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="${CREAM}"/>`;

const car = `
  <path d="M85 270 V222 Q85 198 112 194 L168 184 L214 118 Q222 106 238 106 H330 Q346 106 356 118 L402 182 L440 190 Q464 196 464 222 V270 Z" fill="${GOLD}"/>
  <path d="M192 184 L230 130 H268 V184 Z" fill="${GLASS}"/><path d="M286 184 V130 H332 L370 184 Z" fill="${GLASS}"/>
  <rect x="290" y="204" width="32" height="8" rx="4" fill="${NAVY}"/>
  ${wheel(168, 270, 40)}${wheel(384, 270, 40)}
  <rect x="50" y="310" width="445" height="6" rx="3" fill="${SLATE}"/>`;

const bus = `
  <rect x="50" y="62" width="445" height="212" rx="24" fill="${NAVY}"/>
  ${[74, 158, 242, 326].map((x) => `<rect x="${x}" y="92" width="70" height="72" rx="8" fill="${GLASS}"/>`).join("")}
  <rect x="412" y="92" width="62" height="168" rx="8" fill="${GLASS}"/><rect x="441" y="92" width="5" height="168" fill="${NAVY}"/>
  <rect x="50" y="190" width="346" height="14" fill="${GOLD}"/>
  ${wheel(140, 272, 38)}${wheel(340, 272, 38)}
  <rect x="50" y="310" width="445" height="6" rx="3" fill="${SLATE}"/>`;

const guitar = `
  <g transform="translate(240 222) rotate(50) scale(0.9)">
    <rect x="-12" y="-220" width="24" height="190" fill="${NAVY}"/>
    <rect x="-20" y="-264" width="40" height="52" rx="8" fill="${NAVY}"/>
    ${[-254, -238, -222].map((y) => `<circle cx="-27" cy="${y}" r="6" fill="${DEEP_GOLD}"/><circle cx="27" cy="${y}" r="6" fill="${DEEP_GOLD}"/>`).join("")}
    <path d="M0 -62 C62 -62 70 -18 52 8 C44 22 50 32 64 46 C98 84 74 142 0 142 C-74 142 -98 84 -64 46 C-50 32 -44 22 -52 8 C-70 -18 -62 -62 0 -62 Z" fill="${GOLD}"/>
    <circle cx="0" cy="20" r="25" fill="${NAVY}"/>
    <rect x="-32" y="88" width="64" height="12" rx="4" fill="${NAVY}"/>
    ${[-6, 0, 6].map((x) => `<line x1="${x}" y1="-212" x2="${x}" y2="92" stroke="${CREAM}" stroke-width="2"/>`).join("")}
  </g>`;

const point = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [r * Math.cos(a), r * Math.sin(a)].map((n) => n.toFixed(1)).join(" ");
};
const spokes = [0, 1, 2, 3, 4].map((i) => -90 + i * 72);
const ball = `
  <clipPath id="ball"><circle r="120"/></clipPath>
  <g transform="translate(272 190)">
    <g clip-path="url(#ball)">
      <circle r="120" fill="#FFFFFF"/>
      <path d="M${spokes.map((d) => point(46, d)).join(" L")} Z" fill="${NAVY}"/>
      ${spokes
        .map(
          (d) => `<path d="M${point(46, d)} L${point(84, d)}" stroke="${NAVY}" stroke-width="7"/>
      <path d="M${point(84, d)} L${point(102, d - 23)} L${point(140, d - 18)} L${point(140, d + 18)} L${point(102, d + 23)} Z" fill="${NAVY}"/>
      <path d="M${point(102, d + 23)} L${point(102, d + 49)}" stroke="${NAVY}" stroke-width="7"/>`
        )
        .join("")}
    </g>
    <circle r="120" fill="none" stroke="${NAVY}" stroke-width="8"/>
  </g>`;

const floors = ({ title, en, es }) => {
  const rows = [
    [290, "third floor", "segundo piso"],
    [425, "second floor", "primer piso"],
    [560, "first floor", "planta baja"],
  ];
  return frame(
    title,
    `${text(215, 170, 44, DEEP_GOLD, en)}${text(985, 170, 44, DEEP_GOLD, es)}
  <rect x="30" y="507" width="1140" height="135" fill="${GOLD}" opacity="0.28"/>
  <rect x="425" y="218" width="350" height="20" rx="4" fill="${DEEP_GOLD}"/>
  <rect x="440" y="237" width="320" height="405" fill="${NAVY}"/>
  ${[372, 507].map((y) => `<rect x="440" y="${y - 3}" width="320" height="6" fill="${GOLD}"/>`).join("")}
  ${[262, 397].flatMap((y) => [470, 566, 662].map((x) => `<rect x="${x}" y="${y}" width="68" height="84" rx="4" fill="${GLASS}"/>`)).join("")}
  <rect x="470" y="534" width="68" height="70" rx="4" fill="${GLASS}"/><rect x="662" y="534" width="68" height="70" rx="4" fill="${GLASS}"/>
  <rect x="564" y="532" width="72" height="110" rx="4" fill="${GOLD}"/><circle cx="622" cy="590" r="5" fill="${NAVY}"/>
  <rect x="30" y="640" width="1140" height="8" rx="4" fill="${SLATE}"/>
  ${rows.map(([y, a, b]) => text(215, y + 30, 52, NAVY, a) + text(985, y + 30, 52, NAVY, b)).join("\n  ")}`
  );
};

const clock = (x, y, hour, minute) => {
  const hand = (deg, len, w) =>
    `<line x1="${x}" y1="${y}" x2="${x + len * Math.sin((deg * Math.PI) / 180)}" y2="${y - len * Math.cos((deg * Math.PI) / 180)}" stroke="${NAVY}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<circle cx="${x}" cy="${y}" r="66" fill="#FFFFFF" stroke="${NAVY}" stroke-width="9"/>
  ${[0, 90, 180, 270].map((d) => `<circle cx="${x + 49 * Math.sin((d * Math.PI) / 180)}" cy="${y - 49 * Math.cos((d * Math.PI) / 180)}" r="4" fill="${NAVY}"/>`).join("")}
  ${hand(hour * 30 + minute / 2, 28, 9)}${hand(minute * 6, 43, 6)}`;
};

const ahorita = ({ title, en, es }) =>
  frame(
    title,
    `${clock(255, 205, 12, 0)}${clock(890, 205, 3, 0)}
  ${text(600, 220, 44, DEEP_GOLD, en)}
  <rect x="60" y="300" width="390" height="104" rx="52" fill="${NAVY}"/>${text(255, 370, 52, "#FFFFFF", "right now")}
  <rect x="640" y="300" width="500" height="104" rx="52" fill="${NAVY}"/>${text(890, 370, 52, "#FFFFFF", "in a little while")}
  <rect x="60" y="440" width="1080" height="8" rx="4" fill="${SLATE}"/><path d="M1130 422 L1166 444 L1130 466 Z" fill="${SLATE}"/>
  <rect x="60" y="486" width="1080" height="104" rx="52" fill="${GOLD}"/>${text(600, 558, 60, NAVY, "ahorita")}
  ${text(600, 650, 44, DEEP_GOLD, es)}`
  );

const carPanel = { art: car, en: `get ${hl("in")} the car`, es: "súbete al carro" };
const busPanel = { art: bus, en: `get ${hl("on")} the bus`, es: "súbete al camión" };
const guitarPanel = {
  art: guitar,
  en: `${hl("play")} guitar`,
  es: `<tspan font-weight="700" fill="${DEEP_GOLD}">tocar</tspan> la guitarra`,
};
const soccerPanel = {
  art: ball,
  en: `${hl("play")} soccer`,
  es: `<tspan font-weight="700" fill="${DEEP_GOLD}">jugar</tspan> futbol`,
};

const IMAGES = {
  en: {
    "floors-en": floors({ title: "Same floor, different name", en: "United States", es: "Mexico" }),
    "car-bus-en": panels("In a car, on a bus", carPanel, busPanel),
    "play-en": panels("One verb in English, two in Spanish", guitarPanel, soccerPanel),
    "ahorita-en": ahorita({ title: "How long is ahorita?", en: "English", es: "Mexican Spanish" }),
  },
  es: {
    "floors-es": floors({ title: "El mismo piso, otro nombre", en: "Estados Unidos", es: "México" }),
    "car-bus-es": panels("In para el carro, on para el camión", carPanel, busPanel),
    "play-es": panels("Un verbo en inglés, dos en español", guitarPanel, soccerPanel),
    "ahorita-es": ahorita({ title: "¿Cuánto dura un ahorita?", en: "Inglés", es: "Español de México" }),
  },
};

for (const [lang, images] of Object.entries(IMAGES)) {
  const dir = `src/content/blog/${lang}/images/room-405`;
  mkdirSync(resolve(REPO, dir), { recursive: true });
  for (const [name, svg] of Object.entries(images)) {
    const out = `${dir}/${name}.webp`;
    const info = await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(resolve(REPO, out));
    console.log(`✓ ${out}  ${info.width}×${info.height}  ${info.size} bytes`);
  }
}
