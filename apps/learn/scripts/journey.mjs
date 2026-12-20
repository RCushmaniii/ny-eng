import { voiceFlow } from "./voice-flow.mjs";
import { LESSON_1 } from "../src/features/lesson/lesson1.ts";
export async function run(frame, reports, pauseAt, wait) {
  const d = frame.contentDocument,
    w = frame.contentWindow;
  const find = (selector) => d.querySelector(selector);
  const assert = (x, msg) => {
    if (!x) throw Error(w.innerWidth + " " + msg + " · " + find("h1")?.innerText);
    reports.push(msg);
  };
  const click = async (el) => {
    assert(el && !el.disabled, "missing or disabled control " + el?.textContent);
    el.click();
    await wait();
  };
  const by = (label) =>
    [...d.querySelectorAll("button,a")].find(
      (n) => !n.classList.contains("skip-link") && n.textContent.trim().startsWith(label),
    );
  const go = async (label) => {
    for (let i = 0; !by(label) && i < 25; i++) await wait();
    assert(by(label), label);
    await click(by(label));
  };
  const text = async (v) => {
    if (!find("textarea")) await go("Type instead");
    const area = find("textarea");
    assert(area, "textarea");
    Object.getOwnPropertyDescriptor(w.HTMLTextAreaElement.prototype, "value").set.call(area, v);
    area.dispatchEvent(new w.Event("input", { bubbles: true }));
    await wait();
  };
  const contrast = (el) => {
    if (!d.documentElement.scrollWidth) return; // DOM simulations have no layout.
    const style = w.getComputedStyle(el);
    const luminance = (rgb) => {
      assert(rgb.startsWith("rgb("), "opaque contrast surface");
      const [r, g, b] = rgb
        .match(/\d+/g)
        .map((n) => Number(n) / 255)
        .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
      return 0.05 + 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = luminance(style.color) / luminance(style.backgroundColor);
    assert(
      Math.max(ratio, 1 / ratio) >= 4.5,
      "contrast " + el.className + " " + Math.max(ratio, 1 / ratio).toFixed(2),
    );
  };
  const check = async (name) => {
    await d.fonts?.ready;
    if (d.documentElement.scrollWidth)
      assert(d.documentElement.scrollWidth <= w.innerWidth + 1, "overflow " + name);
    assert(d.querySelectorAll("h1").length === 1, "heading " + name);
    assert(
      [...d.querySelectorAll("button")].every((n) => n.textContent.trim() || n.ariaLabel),
      "button name",
    );
    for (const el of d.querySelectorAll(
      ".conversation-question,.submitted-reply,.answer-tile,.focus-actions .main-cta:disabled",
    ))
      contrast(el);
    await pauseAt(name);
  };
  await check("landing");
  assert(find("audio").src.includes("wav"), "cached WAV");
  await go("Try a free");
  await check("team");
  assert(d.querySelectorAll(".team-grid audio").length === 4, "four cached cast voices");
  await go("Start challenge");
  await check("brief");
  await go("Begin simulation");
  for (let i = 0; i < 16; i++) {
    const e = LESSON_1.exercises[i];
    await check({ 0: "voice", 1: "listen", 2: "fill", 15: "ben" }[i] ?? "activity-" + i);
    if (e.kind === "respond")
      assert(find("h1.conversation-question") && !find("h1.quote"), "isolated question");
    if (i === 0) {
      await go("Say the sentence");
      assert(find("[role=alert]"), "microphone denial");
    }
    if (e.kind === "say-words") {
      for (let n = 0; n < 5; n++) {
        await text("incorrect");
        await go("Check my reply");
        await go(n === 4 ? "See word results" : "Next word");
      }
    } else if (e.kind === "fill" || e.repair) {
      const steps = e.gaps ?? e.repair;
      assert(!find(".lesson-check"), "quick decisions have no extra submit");
      if (steps.length > 1) {
        await click(find(".pattern-choices button"));
        await go("Undo");
      }
      for (const step of steps) await click(find(".pattern-choices button"));
      assert(find(".coach") && find(".coach .main-cta"), "incorrect quick answer can continue");
    } else if (e.kind === "build") {
      await click(find(".tile-bank .tile"));
      await click(find(".lesson-check"));
    } else if (e.kind === "listen-choose") {
      await click(d.querySelectorAll("input[type=radio]")[e.options.findIndex((o) => !o.correct)]);
      if (e.kind === "listen-choose") contrast(find(".answer-tile[data-state=picked]"));
      await click(find(".lesson-check"));
    } else {
      await text(i === 15 ? "Absolutely. Monday is confirmed." : "unrelated");
      await click(find(".lesson-check") || find(".response .main-cta"));
    }
    if (e.kind === "listen-choose")
      assert(
        find(".answer-tile[data-state=miss]") &&
          find(".focus-verdict strong").textContent === "Not quite" &&
          find(".signature"),
        "in-place listening feedback",
      );
    if (i === 15) {
      assert(d.querySelectorAll(".self-goals input").length === 3, "Ben goals");
      await click(find(".self-goals input"));
    }
    assert(find(".track progress").value === i + 1, "progress " + i);
    await check(i === 15 ? "feedback" : "answer-" + i);
    await go(i === 15 ? "Finish challenge" : "Continue");
  }
  await check("report");
  const nums = [...d.querySelectorAll(".metrics strong")].map((n) => n.textContent);
  assert(nums[0] === "16 / 16" && nums[1] === "0 / 13", "all wrong " + nums.join());
  await go("Review mistakes");
  await go("Skip");
  await go("Continue");
  assert(!by("Show answer") && find(".script-line"), "visible read-aloud model has no reveal");
  await go("Skip");
  await go("Continue");
  for (let i = 2; i < 13; i++) {
    await go("Skip");
    await go(i === 12 ? "Finish challenge" : "Continue");
  }
  await go("Continue training");
  await check("dashboard");
  if (find('a[href="/practice"]')) {
    await click(find('a[href="/practice"]'));
    await check("practice");
    await go("Grammar & verb patterns");
    await go("Show answer");
    await go("Continue");
    await go("Skip");
    await go("Finish challenge");
    assert(
      d.querySelectorAll(".metrics strong")[0].textContent === "0 / 2" &&
        d.querySelectorAll(".metrics strong")[3].textContent === "1",
      "reveals and skips are not answers",
    );
    await go("See progress");
    await check("progress");
    await go("Learn");
    await check("learn");
    await go("Simulate");
    await check("simulate");
    await go("Begin conversations");
    await go("Skip");
    await go("Continue");
    await go("Skip");
    await go("Finish challenge");
    await click([...d.querySelectorAll("summary")].find((el) => el.textContent === "More options"));
    await go("Explore membership");
    await check("membership");
  }
  await click(find(".signature"));
  await go("Try this conversation");
  await text("No, but I should know Thursday afternoon.");
  await go("Check my reply");
  assert(find(".submitted-reply") && !find(".fix"), "no local verdict");
  await go("Try again");
  await text("Monday is possible. I'll confirm Thursday afternoon.");
  await go("Check my reply");
  assert(find(".model") && !find(".fix"), "self-review after retry");
  await go("Finish challenge");
  assert(
    find(".metrics strong:nth-child(1)") &&
      d.querySelectorAll(".metrics strong")[2].textContent === "0",
    "no fabricated recovery",
  );
  await click(find(".signature"));
  await go("Try a free");
  await go("Start challenge");
  await go("Begin simulation");
  await text(LESSON_1.exercises[0].text);
  await go("Check my reply");
  assert(find("h1").textContent === "Text matched", "correct");
  await go("Save & exit");
  await go("Resume challenge");
  if (by("Resume challenge")) await go("Resume challenge");
  assert(find("h1").textContent === LESSON_1.exercises[1].question, "resume");

  for (const e of LESSON_1.exercises.slice(1)) {
    if (e.kind === "say-words") {
      for (let i = 0; i < e.words.length; i++) {
        await text(e.words[i].word);
        await go("Check my reply");
        assert(!by("Next word"), "typed match moves forward");
      }
    } else if (e.kind === "fill" || e.repair) {
      const words = e.gaps?.map((g) => g.accept[0]) ?? ["Currently", "on"];
      for (const word of words)
        await click(
          [...d.querySelectorAll(".pattern-choices button")].find((b) => b.textContent === word),
        );
      assert(find(".coach .kicker svg"), "quick answer accepted " + e.id);
    } else if (e.kind === "build") {
      const words = e.answer;
      for (const word of words)
        await click(
          [...d.querySelectorAll(".tile-bank .tile")].find(
            (t) => t.textContent === word && !t.disabled,
          ),
        );
      await click(find(".lesson-check"));
    } else if (e.kind === "listen-choose") {
      await click(d.querySelectorAll("input[type=radio]")[e.options.findIndex((o) => o.correct)]);
      await click(find(".lesson-check"));
    } else {
      await text(e.excerpt ?? e.model ?? e.text ?? e.audio);
      await click(find(".lesson-check") || find(".response .main-cta"));
    }
    if (e.kind === "listen-choose") {
      if (e.context) assert(find(".cue").textContent === e.context, "context retained");
      assert(
        find(".focus-verdict strong")?.textContent === "Exactly right!" &&
          find(".answer-tile[data-state=right] input:checked") &&
          !find(".lesson-check"),
        "shipment success and one forward action",
      );
    } else assert(find(".coach") && !find(".fix"), "expected success " + e.id);
    if (e.kind === "respond" || (e.kind === "say-better" && !e.repair)) {
      assert(
        find(".submitted-reply")?.textContent.includes(e.model) &&
          find(".coach .model") &&
          !find(".dispute"),
        "visible unscored self-review",
      );
    }
    if (e.id === "l1-can-we-launch") await check("success");
    await go(e.id === "l1-can-we-launch" ? "Finish challenge" : "Continue");
  }
  await check("perfect");
  assert(
    d.querySelectorAll(".metrics strong")[1].textContent === "13 / 13",
    "only assessed activities count",
  );
  const data = w.localStorage.getItem("ee.progress.v1");
  assert(data && !data.includes("unrelated") && !data.includes("Absolutely."), "no reply stored");
  await voiceFlow({ w, find, assert, wait, go, click });
  // Isolated test frame only. No request leaves this window.
  const originalFetch = w.fetch;
  const reply = "I have a question Can you give me some details about the new process";
  let calls = 0;
  let completeAssessment;
  try {
    w.fetch = async (url, opts) => {
      if (url === "/api/mode") return Response.json({ mode: "live" });
      assert(
        url === "/api/assess" &&
          JSON.parse(opts.body).answer === reply &&
          JSON.parse(opts.body).consent === true,
        "consented original reply",
      );
      if (++calls === 1) return new Response(null, { status: 429 });
      await new Promise((resolve) => {
        completeAssessment = resolve;
      });
      return Response.json({
        mode: "live",
        assessment: {
          overall: "partial",
          objectives: ["achieved", "partial"].map((status, i) => ({
            id: String(i),
            status,
            evidence: reply,
            advice: "Synthetic test only",
          })),
          errors: [],
          improvements: [],
          modelResponse: "Could you walk me through the new process?",
          coaching: "Synthetic dispute test",
          review: [],
          practice: "",
        },
      });
    };
    await click(find('a[href="/practice"]'));
    await click(find('a[href="/drill?set=vocabulary"]'));
    await go("Skip");
    await go("Continue");
    await text(reply);
    await go("Check my reply");
    assert(!calls && !find(".dispute"), "no consent, no provider");
    await go("Try again");
    await click(find(".consent input"));
    await text(reply);
    await go("Check my reply");
    assert(calls === 1 && !find(".dispute") && find(".model"), "429 self-review");
    await go("Try again");
    await text(reply);
    await go("Check my reply");
    assert(
      completeAssessment && !find(".self-goals") && find(".coach .main-cta"),
      "pending assessment allows continuation without transient checklist",
    );
    completeAssessment();
    await wait();
    assert(
      calls === 2 && find(".submitted-reply").textContent.includes(reply),
      "mocked response visible",
    );
    await go("I disagree");
    await go("Finish challenge");
    const ledger = () => JSON.parse(w.localStorage.getItem("ee.progress.v1"));
    assert(
      ledger().disputes.includes("l1-doubt") &&
        ledger().sessions.at(-1).checked === 0 &&
        !JSON.stringify(ledger()).includes(reply),
      "disputed and private",
    );
    await go("Reassess with");
    await go("Show answer");
    await go("Finish challenge");
    assert(
      ledger().disputes.includes("l1-doubt") && ledger().sessions.at(-1).checked === 0,
      "reveal preserves pending dispute",
    );
  } finally {
    w.fetch = originalFetch;
  }
}
