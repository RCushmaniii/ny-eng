// Drives the real lesson with controlled browser transcripts, never a real microphone.
export async function voiceFlow({ w, find, assert, wait, go, click }) {
  let active;
  let starts = 0;
  class Recognition {
    start() {
      active = this;
      starts++;
    }
    stop() {
      this.stops = (this.stops ?? 0) + 1;
      this.onend();
    }
    abort() {
      this.aborted = true;
    }
    say(...parts) {
      this.onresult({
        resultIndex: 0,
        results: parts.map(([transcript, isFinal]) => ({ 0: { transcript }, length: 1, isFinal })),
      });
    }
  }
  const previous = w.SpeechRecognition;
  w.SpeechRecognition = Recognition;
  const until = async (done, label) => {
    for (let i = 0; i < 100 && !done(); i++) await wait();
    assert(done(), label);
  };
  const matched = () => w.document.querySelectorAll(".read-token.matched").length;
  const controls = () => find(".response")?.textContent || "";
  const by = (label) =>
    [...w.document.querySelectorAll("button")].find((n) => n.textContent.trim().startsWith(label));
  // The development build mounts each screen twice (React StrictMode), and the
  // second pass cancels a session started in between. A person cannot click
  // that fast, so let the screen settle before clicking, then wait for the new
  // session before speaking into it.
  const listen = async (label) => {
    await until(() => !!by(label), label + " is offered");
    await wait();
    const before = starts;
    await go(label);
    await until(() => starts > before, "microphone starts after " + label);
  };
  const practice = async (id) => {
    await click(find('a[href="/practice"]'));
    await click(find('a[href="/drill?set=' + id + '"]'));
  };
  try {
    await go("Continue training");
    await practice("speaking");
    await listen("Say the sentence");
    assert(!controls().includes("Speak now"), "wait for actual capture");
    active.onaudiostart();
    await wait();
    assert(controls().includes("Speak now"), "ready on audio");
    active.say(["We checked", false]);
    await wait();
    assert(matched() === 2, "live words");
    active.say(["We check", false]);
    await wait();
    assert(matched() === 1, "revise interim results");
    active.say(["We checked everything", true], ["and updated the client", false]);
    await wait();
    assert(matched() === 7 && !active.stops, "partial cannot submit");
    const first = active;
    active.say(["We checked everything", true], ["and updated the client", true]);
    await wait();
    assert(
      first.stops === 1 && find(".read-success") && !controls().includes("Check my reply"),
      "confirmed without extra action",
    );
    first.onend();
    first.say(["noise", true]);
    await until(() => find(".track progress")?.value === 1, "auto advance in speaking practice");
    assert(starts === 1 && !find(".coach"), "sentence advances once and stops the mic");
    await listen("Say the sentence");
    active.say(["The delivery is running behind schedule", true]);
    await until(() => matched() === 6, "first clause shown");
    assert(!active.stops, "pause between clauses");
    active.say(
      ["The delivery is running behind schedule", true],
      ["and I will confirm the new date tomorrow", true],
    );
    await until(() => find(".track progress")?.value === 2, "expanded contraction");
    await listen("Answer Dana");
    active.say(["The samples arrived late. You will have it tomorrow morning.", true]);
    await go("Finish speaking");
    assert(
      controls().includes("Check my reply") && !find(".read-success"),
      "unscripted answer keeps confirmation",
    );
    await go("Exit");
    await practice("pronunciation");
    await listen("Say this word");
    active.say(["scheduled", true]);
    await go("Finish speaking");
    assert(find("[role=status]")?.textContent.includes("scheduled"), "word miss shows transcript");
    await go("Try again");
    await listen("Say this word");
    const before = starts;
    for (const [i, word] of [
      "schedule",
      "postponed",
      "Wednesday",
      "comfortable",
      "thoroughly",
    ].entries()) {
      await until(() => starts === before + i, "automatic mic start " + word);
      assert(find(".word-target").textContent === word, "word order");
      active.say([word, false]);
      await wait();
      assert(matched() === 1 && !active.stops, "word highlight " + word);
      active.say([word, true]);
      await wait();
      assert(!!find(".read-success"), "word recognized " + word);
    }
    await until(() => !!find(".metrics"), "direct to report");
    const stats = [...w.document.querySelectorAll(".metrics strong")].map((n) => n.textContent);
    assert(
      stats[0] === "1 / 1" && stats[1] === "—" && stats[2] === "0",
      "recognition uncertainty stays unscored",
    );
    await go("Continue training");
    await practice("pronunciation");
    await listen("Say this word");
    const take = active;
    await go("Cancel");
    take.say(["schedule", true]);
    await wait();
    assert(
      take.aborted && matched() === 0 && !find(".read-success"),
      "cancel ignores late results",
    );
    await listen("Say this word");
    active.say(["schedule", true]);
    await wait();
    const end = starts;
    await go("Exit");
    await new Promise((r) => setTimeout(r, 650));
    assert(starts === end && !find(".word-target"), "exit cancels automatic restart");
  } finally {
    w.SpeechRecognition = previous;
  }
}
