// Local pilot only. All assessment, microphone input and failed requests here are simulated.
import { createRequire } from "node:module";
import { strict as assert } from "node:assert";
const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
for (const channel of ["chrome", "msedge", "firefox"]) {
  let browser;
  try {
    browser =
      channel === "firefox"
        ? await pw.firefox.launch({ executablePath: process.env.FIREFOX_PATH })
        : await pw.chromium.launch({ channel });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(7500);
    let uploads = 0;
    await page.route("**/api/**", async (route) => {
      const r = route.request();
      if (r.url().endsWith("/speech")) {
        uploads++;
        assert.ok(r.postDataBuffer().length >= 32000);
        return route.fulfill({ status: 502, json: {} });
      }
      if (r.url().endsWith("/ben") && r.postDataJSON().action === "mode") return route.continue();
      return route.abort();
    });
    await page.addInitScript(() => {
      navigator.mediaDevices.getUserMedia = async () => {
        if (!window.allowed) throw new DOMException("Denied", "NotAllowedError");
        const ctx = new AudioContext(),
          dest = ctx.createMediaStreamDestination(),
          node = ctx.createBufferSource();
        const example = document.querySelector(".ben-prepare audio");
        node.buffer = await ctx.decodeAudioData(await (await fetch(example.src)).arrayBuffer());
        node.connect(dest);
        node.start(ctx.currentTime + 0.35);
        window.track = dest.stream.getAudioTracks()[0];
        return dest.stream;
      };
    });
    await page.goto("http://127.0.0.1:5194/sample?ben#cycle");
    const click = (name) => page.getByRole("button", { name, exact: true }).click();
    await click("Record my voice");
    await page.waitForFunction(
      () => document.querySelector(".ben-prepare [role=status]")?.textContent.length > 0,
    );
    await page.evaluate(() => {
      window.allowed = true;
    });
    await click("Record my voice");
    await page.getByText("Stop recording", { exact: true }).waitFor();
    await page.waitForTimeout(4050);
    await click("Stop recording");
    await page.getByText("Check my recording", { exact: true }).waitFor();
    assert.equal(uploads, 0);
    assert.equal(await page.evaluate(() => window.track.readyState), "ended");
    assert.ok(
      await page.evaluate(async () => {
        const a = document.querySelector('[aria-label="Your recording"]');
        await a.play();
        a.pause();
        return a.duration > 1;
      }),
    );
    await click("Check my recording");
    await page.getByText(/couldn’t check/).waitFor();
    assert.equal(uploads, 1);
    await click("Continue to your reply");
    await page.locator("textarea").fill("I need more time.");
    await click("Check my reply");
    await page.getByText(/No verified suggestion/).waitFor();
    assert.equal(await page.locator("textarea").inputValue(), "I need more time.");
    await click("Continue to Ben");
    await page.getByText("Start conversation", { exact: true }).waitFor();
    console.log(channel, browser.version(), "PASS");
  } catch (e) {
    console.error(channel, e.message.slice(0, 250));
    process.exitCode = 1;
  } finally {
    await browser?.close();
  }
}
