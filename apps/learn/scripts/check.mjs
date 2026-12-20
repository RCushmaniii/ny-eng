import { run } from "./journey.mjs";
const header = document.querySelector("header"),
  bar = header.firstElementChild,
  main = document.querySelector("main");
const widths = [
  [1440, 900],
  [412, 915],
  [768, 1024],
  [320, 730],
];
function fit() {
  main.style.zoom = Math.min(
    1,
    (innerWidth - 14) / main.offsetWidth,
    (innerHeight - header.offsetHeight - 12) / main.offsetHeight,
  );
}
window.onresize = fit;
const frames = widths.map(([width, height]) => {
  const frame = document.createElement("iframe");
  frame.width = width;
  frame.height = height;
  frame.src = "./frame.html";
  main.append(frame);
  return frame;
});
fit();
const wait = () => new Promise((resolve) => setTimeout(resolve, 24));
const reports = [];
const steps = {};
function pauseAt(name) {
  if (!name || name !== location.hash.slice(1)) return;
  bar.textContent = name + " · " + reports.length + " checks";
  return new Promise((resolve) => (steps[name] = resolve));
}
function button(name, fn) {
  let btn = document.createElement("button");
  btn.textContent = name;
  btn.onclick = fn;
  header.append(btn);
}
for (const name of [
  "landing",
  "team",
  "brief",
  "voice",
  "listen",
  "fill",
  "ben",
  "feedback",
  "report",
  "dashboard",
  "practice",
  "progress",
  "learn",
  "simulate",
  "membership",
  "success",
  "perfect",
]) {
  button(name, () => {
    location.hash = name;
    location.reload();
  });
}
button("Run all", () => {
  location.hash = "";
  location.reload();
});
button("Focus", () => {
  frames[2].hidden = frames[3].hidden = !frames[2].hidden;
  fit();
});
try {
  for (
    let n = 0;
    n < 240 && !frames.every((f) => f.contentDocument.querySelector(".landing h1"));
    n++
  )
    await wait();
  bar.textContent = "Checking journey…";
  fit();
  await Promise.all(frames.map((frame) => run(frame, reports, pauseAt, wait)));
  bar.textContent = "PASS · " + reports.length + " checks at " + widths.map((w) => w[0]).join(", ");
} catch (e) {
  bar.textContent = "FAIL " + e.message;
  console.error(e);
}
