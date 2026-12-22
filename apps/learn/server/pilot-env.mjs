import { parseEnv } from "node:util";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

export function settings() {
  const keys = parseEnv(readFileSync(new URL("../../../.env.local", import.meta.url), "utf8"));
  const simli =
    keys["NYENGLISH-LEARNING-PRODUCT-SIMILI-KEY"] || keys["NYENGLISH-LEARNING-PRODUCT-SIMILI-KEYy"];
  return {
    EE_BEN_MODE: "live",
    EE_ALLOW_PAID: "yes",
    EE_BEN_ACCESS: randomUUID(),
    EE_BEN_USD: 0.25,
    OPENAI_API_KEY: keys.OPENAI_API_KEY,
    SIMLI_API_KEY: simli,
  };
}
