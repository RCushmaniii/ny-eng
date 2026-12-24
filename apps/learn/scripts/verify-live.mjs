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
    const startNode=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      if(this.context instanceof AudioContext){
        const meter=this.context.createAnalyser();
        this.connect(meter);
        const values=new Float32Array(meter.fftSize);
        const probe=setInterval(()=>{
          meter.getFloatTimeDomainData(values);
          if(values.some(x=>Math.abs(x)>.03))window.peaks.push(Date.now())
        },20);
        this.addEventListener("ended",()=>clearInterval(probe),{once:true});
      }
      return startNode.apply(this,args);
    };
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
  // Only recognition events and mic input are synthetic. All model, video and audio paths are live.
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = async () =>
      new AudioContext().createMediaStreamDestination().stream;
    window.SpeechRecognition = window.webkitSpeechRecognition = class {
      start() {
        window.rec = this;
        this.onaudiostart?.();
      }
      abort() {
        if (window.rec === this) window.rec = null;
        this.onend?.();
      }
      stop() {
        this.abort();
      }
    };
    window.say = (text) => {
      const r = Object.assign([{ transcript: text }], { isFinal: true });
      window.rec.onresult({ results: [r] });
    };
  });
  let start = Date.now();
  await page.goto("http://127.0.0.1:5194/sample?ben" + (process.argv.includes("--video") ? "#speak" : ""));
  const click = (name) => page.getByRole("button", { name, exact: true }).click();
  await click("Natural conversation");
  const option = page.getByLabel(/Live video with Ben/);
  if (await option.count()) await option.setChecked(process.argv.includes("--video"));
  else if (process.argv.includes("--video")) throw Error("No video allowance available");
  await click("Start conversation");
  await page.waitForFunction(() => window.rec && window.peaks.length > 0);
  if (process.argv.includes("--video") && !await page.locator("video").isVisible())
    throw Error("Voice fallback is not a video pass");
  await page.waitForTimeout(450);
  const ask = async (line) => {
    start = Date.now();
    await page.evaluate((text) => {
      window.peaks = [];
      window.say(text);
    }, line);
    await page.waitForFunction(
      (t) => window.peaks.some((x) => x > t + 1500) || document.querySelector("[role=alert]"),
      start,
    );
    console.log(
      await page.evaluate(
        (t) => ({
          afterMs: window.peaks.find((x) => x > t + 1500) - t,
          frames: document.querySelector("video").getVideoPlaybackQuality().totalVideoFrames,
          warning: document.querySelector("[role=alert]")?.textContent,
        }),
        start,
      ),
    );
    await page.waitForTimeout(1700);
    console.log("reply", await page.locator("h2").innerText());
  };
  await page.evaluate(() => {window.interrupt=Date.now();window.say("Wait, I think we could but")});
  await page.waitForTimeout(1800);
  console.log("last signal after interrupt",await page.evaluate(()=>Math.max(0,window.peaks.at(-1)-window.interrupt)));
  await ask(
    "Wait, what about a private walkthrough at the trade fair? Our distributors need something tangible.",
  );
  await page.waitForFunction(
    () => window.rec && !document.body.innerText.includes("Ben is speaking"),
  );
  await page.waitForTimeout(320);
  await ask(
    "We cannot promise Monday yet. I'll send the results on Thursday afternoon and then we can decide.",
  );
  await page.waitForTimeout(2200);
  if (await page.getByText("End conversation", {exact:true}).count()) await click("End conversation");
  await page.waitForFunction(
    () =>
      !document.body.innerText.includes("Reviewing your English") &&
      document.body.innerText.includes("Try again"),
  );
  console.log("review", (await page.locator(".ben-dialog").innerText()).slice(-660));
} finally {
  await browser.close();
}
