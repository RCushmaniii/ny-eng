import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { split, promise } from "./rehearsal.mjs";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const folder = resolve("../../docs/executive-english/private/pressure-review");
mkdirSync(folder, { recursive: true });
try {
  for (const [width, height] of [
    [360, 800],
    [1366, 900],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      permissions: [],
      serviceWorkers: "block",
    });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    p.setDefaultTimeout(6000);
    p.setDefaultNavigationTimeout(30000);
    const origin = "http://127.0.0.1:5271";
    await p.route("**/*", (r) =>
      new URL(r.request().url()).origin === origin ? r.continue() : r.abort(),
    );
    await p.addInitScript(() => {
      Object.defineProperty(window, "speechSynthesis", {
        value: {
          getVoices: () => [{ localService: false, lang: "en-US" }],
          cancel() {},
          speak() {
            throw Error("Remote voice attempted");
          },
        },
      });
      Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
        value: () => {
          throw Error("Mic blocked");
        },
      });
    });
    await p.goto(origin + "/scripts/pressure.html");
    const click = (name) => p.getByRole("button", { name, exact: true }).click();
    const see = (t) => p.getByText(t, { exact: false }).first().waitFor();
    const shot = async (label) => {
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.screenshot({ path: resolve(folder, width + "-" + label + ".png"), fullPage: true });
    };
    const type = async (t) => {
      await p.locator("textarea").fill(t);
      await click("Send reply");
    };
    const replay = async (i) => {
      const details = p.locator("details");
      if (!(await details.evaluate((el) => el.open))) await p.locator("summary").click();
      await p.locator("select").selectOption(String(i));
      await click("Use simulated turn");
      await see("Listening ·");
    };
    await see("Your reply in English");
    await p.keyboard.press("Tab");
    assert(
      await p
        .locator("textarea")
        .evaluate(
          (el) => document.activeElement === el && getComputedStyle(el).outlineStyle !== "none",
        ),
    );
    await shot("start");
    await replay(0);
    await click("Stop");
    await see("Interrupted.");
    await p.locator("summary").click();
    await click("Simulate denied access");
    await see("Microphone access denied");
    await type(promise);
    await see("how many are actually confirmed");
    await replay(1);
    await see("Confirm and review");
    await p.getByText("Confirm and review").evaluate((el) => {
      el.click();
      el.click();
    });
    await see("Checking your answer");
    await see("What to make clear");
    await shot("risk");
    await click("Hear the takeaway");
    await see("No offline voice available");
    await click("Try that answer again");
    await type(split);
    await click("Confirm and review");
    await see("guided retry");
    await shot("retry");
    await click("Try the presentation challenge");
    await replay(0);
    await click("Confirm and review");
    await see("preliminary and set Thursday");
    await shot("estimate");
    await click("Start a new rehearsal");
    await replay(2);
    await see("lose the account");
    await type(promise);
    await click("Confirm and review");
    await click("Check what I said");
    await p.waitForTimeout(650);
    assert.equal(await p.locator(".ben-coaching").count(), 0);
    await p.locator("textarea").fill(split);
    await click("Use this wording");
    await click("Confirm and review");
    await see("separated the two dates");
    assert.equal(await p.locator(".ben-upgrade").count(), 0);
    await shot("corrected");
    await click("Check what I said");
    await click("I’m not sure");
    await see("Check the wording before");
    await click("Restart practice");
    await replay(3);
    await see("in the meantime?");
    await replay(3);
    await click("Confirm and review");
    await see("One thing to fix");
    await shot("grammar");
    await click("Try that answer again");
    await replay(4);
    await click("Confirm and review");
    await see("you changed “I am agree”");
    await shot("grammar-retry");
    await click("Restart practice");
    await replay(2);
    await see("lose the account");
    await replay(2);
    await click("Confirm and review");
    await see("one shipment and asked");
    await shot("strong");
    await click("Restart practice");
    await type("Could you check the quantity?");
    await type("I would call the customer.");
    await click("Confirm and review");
    await see("Feedback could not be verified.");
    await shot("unverified");
    assert.deepEqual(errors, []);
    assert.equal(await p.evaluate(() => localStorage.length), 0);
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser.close();
}
