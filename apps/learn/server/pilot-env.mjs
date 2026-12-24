import { casting } from "./casting.mjs";
import { framing, readProfile } from "./avatar.mjs";
import { parseEnv } from "node:util";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

export function settings() {
  const keys = parseEnv(readFileSync(new URL("../../../.env.local", import.meta.url), "utf8"));
  const simli =
    keys["NYENGLISH-LEARNING-PRODUCT-SIMILI-KEY"] || keys["NYENGLISH-LEARNING-PRODUCT-SIMILI-KEYy"];
  const profile = readProfile();
  const configured = process.env.SIMLI_BEN_FACE_ID || keys.SIMLI_BEN_FACE_ID || profile?.faceId;
  return {
    casting: casting(keys),
    speech: { key: keys.AZURE_TTS_KEY, region: keys.AZURE_TTS_REGION },
    avatars: {
      ben: profile?.ready === true && configured === profile.faceId ? framing(profile) : null,
    },
    EE_BEN_MODE: "live",
    EE_ALLOW_PAID: "yes",
    EE_BEN_ACCESS: randomUUID(),
    EE_BEN_USD: 1.25,
    OPENAI_API_KEY: keys.OPENAI_API_KEY,
    SIMLI_API_KEY: simli,
  };
}
