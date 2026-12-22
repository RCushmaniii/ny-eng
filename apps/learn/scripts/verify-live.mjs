import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
if (process.argv[2] !== "--metered") throw Error("Live test needs explicit metering");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  page.setDefaultTimeout(37000);
  page.on("pageerror", (e) => console.log("browser error", e.name));
  page.on("console", (m) => {
    if (m.type() === "error")
      console.log(
        "console",
        m
          .text()
          .match(
            /Content Security Policy|WebSocket|ICE failed|permission|blocked|network error/i,
          )?.[0] || "media",
      );
  });
  page.on("websocket", (w) => {
    console.log("ws", new URL(w.url()).hostname);
    w.on("socketerror", () => console.log("socket error"));
  });
  page.on("response", (r) => {
    if (r.url().endsWith("/api/ben"))
      console.log(r.request().postDataJSON().action, r.status(), Date.now() - start);
  });
  await page.addInitScript(() => {
    window.peaks = [];
    window.addEventListener("click", () => {
      if (window.probe) return;
      const ctx = (window.probe = new AudioContext());
      const poll = setInterval(() => {
        const audio = document.querySelector("audio");
        if (!audio?.srcObject?.getAudioTracks().length) return;
        clearInterval(poll);
        const stream = ctx.createMediaStreamSource(audio.srcObject),
          meter = ctx.createAnalyser();
        stream.connect(meter);
        const data = new Float32Array(meter.fftSize);
        setInterval(() => {
          meter.getFloatTimeDomainData(data);
          if (data.some((x) => Math.abs(x) > 0.03)) window.peaks.push(Date.now());
        }, 20);
      }, 50);
    });
  });
  let start = Date.now();
  await page.goto("http://127.0.0.1:5194/sample?ben");
  const click = (name) => page.getByRole("button", { name, exact: true }).click();
  await page.getByLabel(/Try live video/).check();
  start = Date.now();
  await click("Start conversation");
  await page.waitForSelector("textarea:not([readonly])");
  const report = async () =>
    console.log(
      await page.evaluate((start) => {
        const v = document.querySelector("video"),
          a = document.querySelector("audio");
        return {
          video: v.videoWidth,
          frames: v.getVideoPlaybackQuality().totalVideoFrames,
          audio: a.currentTime,
          playing: !a.paused,
          firstSignalMs: window.peaks.find((x) => x > start + 1000) - start,
          avatarMs: performance.getEntriesByName("ben-avatar-delay").at(-1)?.duration,
          heading: document.querySelector("h2").textContent,
          status: document.querySelector("[role=status]").innerText,
          notice: document.querySelector("[role=alert]")?.textContent,
        };
      }, start),
    );
  await page.waitForTimeout(2200);
  await report();
  await page.screenshot({ path: "../../docs/executive-english/private/ben/live-video.png" });
  for (const line of [
    "What about a private walkthrough at the trade fair? Our distributors are asking for something tangible.",
    "We can't promise Monday yet. I'll send you the results on Thursday afternoon and then we can decide.",
  ]) {
    if (!(await page.locator("textarea").count())) break;
    await page.waitForFunction(()=>!document.querySelector("[role=status]").textContent.trim());
    await page.locator("textarea").fill(line);
    start = Date.now();
    await click("Send reply");
    await page.waitForFunction(
      () =>
        document.querySelector("textarea:not([readonly])")?.value === "" ||
        !document.querySelector("textarea") ||
        document.querySelector("[role=alert]"),
    );
    await page.waitForTimeout(1900);
    await report();
  }
  if (await page.locator("textarea").count()) await click("End conversation");
  await page.getByRole("button", { name: "Try again" }).waitFor();
  console.log("review", (await page.locator(".ben-dialog").innerText()).slice(-670));
  await page.waitForTimeout(1200);
} finally {
  await browser.close();
}
