// Offline walkthrough. No API request can reach the server.
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";
import { followUp } from "../server/scenarios.mjs";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const origin =
  process.env.EE_REVIEW_ONLY === "yes" ? "http://127.0.0.1:5296" : "http://127.0.0.1:5295";
const dir = fileURLToPath(
  new URL("../../../docs/executive-english/private/ux-alpha/", import.meta.url),
);
mkdirSync(dir, { recursive: true });
const quote = "Tell them all 100 will be there Friday.";
const better =
  "We can deliver 60 by Friday and the remaining 40 on Monday. Can you check if that works for the customer?";
const marks = {
  fidelity: "met",
  certainty: "met",
  option: "met",
  action: "met",
  grammar: "met",
  objective: "met",
};
try {
  for (const [name, width, height] of [
    ["desktop", 1440, 900],
    ["laptop", 1366, 768],
    ["mobile", 390, 844],
    ["small", 320, 640],
  ]) {
    const p = await browser.newPage({ viewport: { width, height }, serviceWorkers: "block" });
    p.setDefaultTimeout(4500);
    p.on("pageerror", (e) => console.error(e));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text());
    });
    await p.addInitScript(() => {
      window.SpeechRecognition = window.webkitSpeechRecognition = class {
        start() {
          window.rec = this;
          setTimeout(() => this.onaudiostart?.(), 30);
        }
        stop() {}
        abort() {}
      };
      navigator.mediaDevices.getUserMedia = async () =>
        new AudioContext().createMediaStreamDestination().stream;
    });
    let withheld = false;
    await p.route("**/*", (r) => {
      const url = new URL(r.request().url());
      if (url.origin !== origin) return r.abort();
      if (!url.pathname.startsWith("/api/") && r.request().method() === "GET") return r.continue();
      if (url.pathname !== "/api/ben") return r.abort();
      const b = r.request().postDataJSON();
      const json = {
        mode: { video: true },
        start: { id: "localtest" },
        audio: { pcm: Buffer.alloc(48000).toString("base64"), first: 3, ms: 3 },
        end: {},
        follow: { question: followUp({}) },
        review: withheld
          ? { withheld: true }
          : b.turns?.at(-1).text === quote
            ? {
                priority: "risk",
                kind: "communication",
                quote,
                why: "Only 60 units are confirmed for Friday. Ben could promise more than your team can deliver.",
                better,
                assessment: {
                  ...marks,
                  fidelity: "missed",
                  certainty: "missed",
                  action: "missed",
                  objective: "missed",
                  option: "missed",
                },
              }
            : {
                clean: true,
                success: "You distinguished what is confirmed and proposed a next step.",
                assessment: marks,
              },
      }[b.action];
      return json ? r.fulfill({ json }) : r.abort();
    });
    const click = (s) => p.getByRole("button", { name: s, exact: true }).first().click();
    const fill = async (s) => {
      await p.locator("textarea").fill(s);
      await click("Send reply");
    };
    const shot = async (i) => {
      await p.evaluate(async () => {
        scrollTo(0, 0);
        await document.fonts.ready;
        await Promise.all([...document.images].map((img) => img.decode()));
      });
      await p.mouse.move(0, 0);
      const m = await p.evaluate(() => [
        document.documentElement.scrollWidth,
        document.documentElement.scrollHeight,
        document.querySelector(".pressure .primary")?.getBoundingClientRect().bottom,
      ]);
      console.log(name, i, m);
      await p.screenshot({ path: dir + name + "-0" + i + ".png", fullPage: width < 900 });
      assert(m[0] <= width);
    };
    try {
      await p.goto(origin + "/sample?pressure");
      await p.locator(".feature").waitFor();
      await shot(1);
      await click("View challenge");
      await p.getByText(/Today is Wednesday/).waitFor();
      await shot(2);
      await click("Start conversation");
      await p.getByText("Ben is speaking").waitFor();
      await p.getByText(/Today is Wednesday/).waitFor();
      await shot(3);
      const say = async (text) =>
        p.evaluate((text) => window.rec.onresult({ results: [[{ transcript: text }]] }), text);
      await p.getByText("Ben is listening").waitFor();
      await say("We can ship some on Friday.");
      await p.getByText(followUp({})).waitFor();
      await p.getByText("Ben is listening").waitFor();
      await say(quote);
      await click("Confirm and get coaching");
      await p.locator(".example").waitFor();
      await shot(4);
      await click("Try again");
      await p.getByText("Ben is listening").waitFor();
      await shot(5);
      await click("Type");
      await fill(better);
      await click("Confirm and get coaching");
      await p.locator(".gained").waitFor();
      await shot(6);
      await click("Start next challenge");
      await p.getByText(/Today is Tuesday/).waitFor();
      await shot(7);
      await click("Respond by voice");
      await p.getByText("Dana is speaking").waitFor();
      await p.getByText("Dana is listening").waitFor();
      await click("Type");
      await fill("Use a preliminary range. I will confirm the total Thursday.");
      await click("Confirm and get coaching");
      await click("See today’s progress");
      await shot(8);
      await click("Finish for today");
      await shot(9);
      await p.reload();
      await click("Clear saved progress");
      await click("Preview");
      await click("Type instead");
      await fill("The rough range is ready.");
      withheld = true;
      await click("Confirm and get coaching");
      await p.locator(".recovery").waitFor();
      const [a, b] = await p
        .locator(".recovery button")
        .evaluateAll((buttons) => buttons.map((btn) => btn.getBoundingClientRect().toJSON()));
      assert(a.right + 8 <= b.left || a.bottom + 8 <= b.top);
      await p.screenshot({ path: dir + name + "-recovery.png", fullPage: true });
      await click("Try again");
      await p.locator("textarea").waitFor();
      await fill("I can share an estimate.");
      await click("Confirm and get coaching");
      await p.getByText("Review transcript").click();
      await click("Check what I said");
      await p
        .locator("textarea")
        .fill("I can share a range today and send the confirmed number Thursday.");
      withheld = false;
      await click("Confirm and get coaching");
      await click("See today’s progress");
      await p.getByText("Shown with guidance in the new situation").first().waitFor();
      await click("Drills");
      await p.getByRole("heading", { name: "Drills" }).waitFor();
      const capture = async (id) => {
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await p.screenshot({ path: dir + name + "-" + id + ".png", fullPage: true });
      };
      await capture("drills");
      assert.equal(new URL(p.url()).hash, "#drills");
      await p.reload();
      await p.getByRole("heading", { name: "Drills" }).waitFor();
      await p.getByRole("button", { name: /Grammar & verb patterns/ }).click();
      await click("with");
      await click("Undo");
      await click("with");
      await click("on");
      await capture("grammar");
      await click("Continue");
      await click("of");
      await click("Try again");
      await click("on");
      await click("Continue");
      await click("Choose another drill");
      await p.getByRole("button", { name: /Listening Catch/ }).click();
      await click("Play audio");
      await p.waitForFunction(() => document.querySelector(".work audio")?.currentTime > 0);
      await capture("listening");
      await click("Their delivery was postponed.");
      await click("Continue");
      const nav = async (name) =>
        p
          .getByRole("navigation", { name: "Main" })
          .getByRole("button", { name, exact: true })
          .click();
      await nav("Drills");
      await p.getByRole("button", { name: /Dictation Hear/ }).click();
      await p.locator("textarea").fill("We should have flagged it sooner.");
      await click("Check answer");
      await p.getByText("That matches.").waitFor();
      for (const group of [/Read aloud Practice/, /Word practice Listen/]) {
        await nav("Speaking drills");
        await p.getByRole("button", { name: group }).click();
        await p.locator(".work audio").waitFor({ state: "attached" });
        await click("Continue");
      }
      await nav("Speaking drills");
      await capture("speaking-drills");
      await p.reload();
      await p.getByRole("button", { name: /Substitution Hear/ }).click();
      await click("Play original sentence");
      await p.waitForFunction(() => document.querySelector(".work audio")?.currentTime > 0);
      await click("Speak");
      await p.getByText("Listening · Finish").waitFor();
      await say("We checked everything and updated the manager.");
      await p.evaluate(() => window.rec.onend());
      await p.getByText("The words were recognized.").waitFor();
      await capture("substitution");
      await nav("Speaking drills");
      await p.getByRole("button", { name: /Transformations Change/ }).click();
      await click("Speak");
      await p.getByText("Listening · Finish").waitFor();
      await say("We checked everything.");
      await p.evaluate(() => window.rec.onend());
      await p.getByText(/The transcript differs/).waitFor();
      await capture("transformation");
      await nav("Drills");
      await p.getByRole("button", { name: /Natural English Rewrite/ }).click();
      await p.locator("textarea").fill("Right now we’re working on the new version.");
      await click("Check my answer");
      await p.getByText("Correct and natural").waitFor();
      await click("Continue");
      await p
        .locator("textarea")
        .fill("I have a question. Would you please explain the new process to me?");
      await click("Check my answer");
      await p.getByText("Correct and professional").waitFor();
      if (await p.locator("progress").evaluate((e) => e.value !== e.max))
        throw Error("Last activity bar");
      await capture("natural");
      await nav("Impromptu Speaking");
      await capture("speaking");
      await nav("Progress");
      await p.getByText("1 set completed").waitFor();
      await capture("progress");
    } catch (e) {
      console.log(await p.locator("body").innerText());
      throw e;
    }
    await p.close();
  }
} finally {
  await browser.close();
}
