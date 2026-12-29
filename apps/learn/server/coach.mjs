import OpenAI from "openai";
import { evaluate } from "./coach-core.mjs";
export { bare, keepsFacts, kinds, verified } from "./coach-core.mjs";

export async function coach(env, scene, history, reserve, signal, deps = {}) {
  const client =
    deps.client ??
    new OpenAI({
      apiKey: env.OPENAI_API_KEY,
      baseURL: "https://api.openai.com/v1",
      timeout: 11000,
      maxRetries: 0,
    });
  return evaluate(scene, history, reserve, signal, { ...deps, client });
}
