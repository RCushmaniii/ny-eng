export const textModel = "gpt-6-luna";
// Coaching needs judgment and a writer's ear. scripts/coach-lab.mjs compares the models:
// Luna found the errors but could not write a persuasive version that passed review.
export const coachModel = "gpt-6.2-sol";
// Dollars per million tokens, https://developers.openai.com/api/docs/pricing, read 2026-12-24.
export const textRates = {
  "gpt-6-luna": { input: 0.1, output: 0.5 },
  "gpt-6.1-terra": { input: 1, output: 5 },
  "gpt-6.2-sol": { input: 2, output: 10 },
};
export const speechModel = "gpt-realtime-2.1-mini";
// Robert, 2026-12-24: Ben sounded too young for his face. Measured pitch: cedar 152 to 159 Hz,
// ash with this direction 118 Hz, the lowest and steadiest of five voices.
export const voiceStyle =
  "Voice: a man in his early fifties, an experienced American sales executive. Deep, low-pitched chest voice with a little gravel, relaxed and unhurried, warm and sure of himself. Never bright, bouncy, high or youthful.";
// Changing models requires reviewing the matching reservation rates first.
export function casting(keys = {}) {
  const voice = keys.EE_BEN_VOICE || "ash";
  if (
    ![
      "cedar",
      "marin",
      "ash",
      "ballad",
      "coral",
      "echo",
      "sage",
      "shimmer",
      "verse",
      "alloy",
    ].includes(voice)
  )
    throw Error("Unsupported pilot voice");
  return { ben: { provider: "openai", voice, recording: "Achird" } };
}
