import { GoogleGenAI } from "@google/genai";
export function geminiRequest(model, voice, text, style) {
  if (/^gemini-(?:3\.1|2\.5)-/.test(model))
    return {
      model,
      contents: [
        {
          role: "user",
          parts: [
            {
              text:
                "Perform the single transcript below in English. " +
                style +
                " Speak only the transcript, exactly as written.\nTranscript:\n" +
                text,
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
      },
    };
  return {
    model,
    contents: [{ role: "user", parts: [{ text, speechMetadata: { style } }] }],
    config: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { voice } } },
  };
}
export async function generateGemini(apiKey, params) {
  const client = new GoogleGenAI({
    apiKey,
    vertexai: false,
    httpOptions: { apiVersion: "v1beta", timeout: 30000, retryOptions: { attempts: 1 } },
  });
  return client.models.generateContent(params);
}
