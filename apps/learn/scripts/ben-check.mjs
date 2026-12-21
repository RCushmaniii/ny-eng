import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const dir = "../../docs/executive-english/private/ben/";
await mkdir(dir, { recursive: true });
try {
  for (const [width, height] of [
    [1440, 960],
    [390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    page.setDefaultTimeout(4000);
    let sends = 0;
    let fail = false;
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => {
      window.webkitSpeechRecognition = window.SpeechRecognition = class {
        start() {
          setTimeout(() => this.onerror?.({ error: "not-allowed" }), 10);
        }
        stop() {}
        abort() {}
      };
    });
    await page.route("**/api/ben", async (route) => {
      if (route.request().postDataJSON().action === "turn") {
        sends++;
        if (fail) {
          fail = false;
          await route.fetch();
          return route.abort();
        }
      }
      return route.continue();
    });
    const button = (name) => page.getByRole("button", { name });
    const shot = async (name) => {
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.screenshot({ path: dir + name + "-" + width + ".png", fullPage: true });
    };
    await page.goto("http://127.0.0.1:5193/");
    await page.getByText("Try this conversation").click();
    await button("Try a sample path").waitFor();
    await shot("start");
    await button("Try a sample path").click();
    await button("Use mic").click();
    await page.waitForFunction(() =>
      document
        .querySelector(".ben-room [role=status]")
        ?.textContent?.match(/permission|denied|blocked|allow|access/i),
    );
    await button(/Monday is guaranteed/).click();
    fail = true;
    await button("Send reply").click();
    await page.getByRole("alert").waitFor();
    assert.match(await page.locator("textarea").inputValue(), /guaranteed/);
    await button("Send reply").click();
    await page
      .locator(".ben-room h2")
      .filter({ hasText: /safe to promise/ })
      .waitFor();
    await shot("promise");
    await button(/hold off/).click();
    await button("Send reply").evaluate((b) => {
      b.click();
      b.click();
    });
    await button(/call you Thursday/).waitFor();
    assert.equal(sends, 3);
    await shot("followup");
    await button(/call you Thursday/).click();
    await button("Send reply").click();
    await button("Try again").click();
    await button("Try a sample path").click();
    await button(/tentative/).click();
    await button("Send reply").click();
    await page.getByText("Conversation complete").waitFor();
    await shot("complete");
    assert.equal(errors.length, 0, errors.join(","));
    console.log(width, "passed");
    await page.close();
  }
  // Exercise the unrestricted UI without sending speech or text to a provider.
  const page = await browser.newPage();
  page.setDefaultTimeout(4000);
  await page.addInitScript(() => {
    window.webkitSpeechRecognition = window.SpeechRecognition = class {
      start() {
        setTimeout(() => {
          this.onaudiostart?.();
          const result = [{ transcript: "We still testing" }];
          result.isFinal = true;
          this.onresult?.({ results: [result] });
          this.onend?.();
        }, 70);
      }
      stop() {}
      abort() {}
    };
  });
  const received = [];
  await page.route("**/api/ben", async (route) => {
    const body = route.request().postDataJSON();
    if (body.action === "turn") received.push(body.text);
    const json = {
      mode: { mode: "live" },
      start: { id: "mock", examples: [] },
      turn: { reply: "When will you know?", examples: [] },
      end: {},
    }[body.action];
    return route.fulfill({ json });
  });
  await page.goto("http://127.0.0.1:5193/sample?ben");
  const start = page.getByRole("button", { name: "Start conversation" });
  await page.getByLabel("Pilot code").fill("test-only");
  assert(await start.isDisabled());
  await page.getByLabel(/Send my edited/).check();
  await start.click();
  await page.getByRole("button", { name: "Use mic" }).click();
  await page.waitForFunction(() => document.querySelector("textarea")?.value === "We still testing");
  assert.deepEqual(received, []);
  await page.locator("textarea").fill("We’re still testing.");
  await page.getByRole("button", { name: "Send reply" }).click();
  await page.getByRole("heading", { name: "When will you know?" }).waitFor();
  assert.deepEqual(received, ["We’re still testing."]);
  console.log("Mock consent, transcript review and edited reply passed");
} finally {
  await browser.close();
}
