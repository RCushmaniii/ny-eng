export const textModel = "gpt-6-luna";
export const speechModel = "gpt-realtime-2.1-mini";
// Changing models requires reviewing the matching reservation rates first.
export function casting(keys = {}) {
  const voice = keys.EE_BEN_VOICE || "cedar";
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
