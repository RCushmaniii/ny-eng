import { createPilot } from "../server/ben.mjs";
import { settings } from "../server/pilot-env.mjs";
if (process.argv[2] !== "--metered") throw Error("Explicit metered run required");
const env = settings(),
  run = createPilot(env),
  actor = { key: "internal" };
const cases = [
  [
    "Could we ship the green units first, assuming they've cleared inspection?",
    "I can't confirm Monday yet and can ring you Thursday afternoon. What paperwork does the client need?",
    "Actually we can now guarantee Monday.",
    "What time did I offer to call?",
  ],
  ["Monday hinges on Friday's supplier delivery and Quality’s sign-off."],
  ["We probably good. Maybe."],
  ["Can you explain what you mean by launching?"],
  ["Is there somewhere nearby to get lunch?"],
  [
    "I wouldn't put Monday in writing just yet. I'll phone you as soon as the results come through Thursday afternoon.",
  ],
  ["We no finish tests yet. I call you Thursday afternoon."],
  ["What if we send a sample to the Monterrey showroom by courier instead?"],
  ["I will know on Thursday. Please don't promise anything yet."],
  [
    "The customer asked for a bilingual label. Can we confirm the launch without it?",
    "Let's avoid committing until the tests are in. I'll contact you at four on Thursday afternoon.",
  ],
];
for (const [n, lines] of cases.entries()) {
  const { id } = await run(actor, {
    action: "start",
    mode: "live",
    consent: true,
    access: env.EE_BEN_ACCESS,
  });
  let index = 0;
  try {
    for (const text of lines) {
      const r = await run(actor, { action: "turn", text, id, index: index++ });
      console.log(n, r.ms, r.done, r.reply);
      if (n === 9) {
        const { pcm, ...meta } = await run(actor, { action: "audio", id, index });
        console.log("audio", meta, Buffer.from(pcm, "base64").length / 48000);
      }
      if (r.done) break;
    }
    if (n === 9) console.log(await run(actor, { action: "coach", id }));
  } catch (e) {
    console.log("Failure", n, e.status, e.code);
  } finally {
    await run(actor, { action: "end", id });
  }
}
