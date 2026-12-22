/**
 * Brand Kit 2.1 (Direction A) applied to Tailwind's own colour names, so every page that says
 * `slate`, `indigo` or `amber` is on brand without editing it. The anchors are the values in
 * src/styles/brand-v2/foundations.css: change both together.
 * sky and indigo share one blue on purpose; violet stays apart because lessons use it for contrast.
 */
const neutral = {
  50: "#f6f8fd",
  100: "#eef2fb",
  200: "#dbe3f4",
  300: "#b9c6e3",
  400: "#8794b0",
  500: "#5b6781",
  600: "#46536d",
  700: "#33405a",
  800: "#1a2a52",
  900: "#101c38",
  950: "#0b1328",
};
const blue = {
  50: "#eff4ff",
  100: "#dfe8ff",
  200: "#c9d8ff",
  300: "#8fb0ff",
  400: "#7ea2ff",
  500: "#3064f5",
  600: "#1749d3",
  700: "#1239ad",
  800: "#0f2f8c",
  900: "#0f2666",
  950: "#0b1a47",
};
const violet = {
  50: "#f2f0ff",
  100: "#e6e2ff",
  200: "#d2cbff",
  300: "#b3a7fb",
  400: "#9180f2",
  500: "#6f5ae0",
  600: "#5843c8",
  700: "#4633a3",
  800: "#382984",
  900: "#2a1f63",
  950: "#1b1442",
};
const gold = {
  50: "#fff9ec",
  100: "#fff4dc",
  200: "#ffe3ae",
  300: "#ffcf75",
  400: "#ffb93d",
  500: "#f5a623",
  600: "#996000",
  700: "#8a5a00",
  800: "#6b4600",
  900: "#4d3300",
  950: "#2e1f00",
};
const green = {
  50: "#eefaf6",
  100: "#e4f6f0",
  200: "#bfe8db",
  300: "#8dd6bf",
  400: "#45bb97",
  500: "#119b76",
  600: "#0d8464",
  700: "#0b7559",
  800: "#085a45",
  900: "#064535",
  950: "#032b21",
};
const red = {
  50: "#fdf3f1",
  100: "#fdecea",
  200: "#f8cfc9",
  300: "#f0a89e",
  400: "#e4766a",
  500: "#d8432f",
  600: "#c0321f",
  700: "#9c2716",
  800: "#7c2013",
  900: "#5c170d",
  950: "#360c06",
};

export const brandPalette = {
  slate: neutral,
  gray: neutral,
  neutral,
  zinc: neutral,
  blue,
  indigo: blue,
  sky: blue,
  violet,
  purple: violet,
  amber: gold,
  yellow: gold,
  emerald: green,
  green,
  red,
  rose: red,
};
