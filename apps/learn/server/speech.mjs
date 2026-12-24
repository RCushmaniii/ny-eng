import { LESSON_1 } from "../src/features/lesson/lesson1.ts";
export const target = LESSON_1.exercises.find((item) => item.id === "l1-checked-updated").text;

export async function assessSpeech(config, pcm, reference = target, signal) {
  if (
    !config?.key ||
    config.region !== "eastus" ||
    !Buffer.isBuffer(pcm) ||
    pcm.length < 16000 ||
    pcm.length > 480000 ||
    pcm.length % 2
  )
    throw Error("Invalid speech request");
  const wav = Buffer.alloc(44);
  wav.write("RIFF");
  wav.writeUInt32LE(pcm.length + 36, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(16000, 24);
  wav.writeUInt32LE(32000, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(pcm.length, 40);
  const params = {
    ReferenceText: reference,
    GradingSystem: "HundredMark",
    Granularity: "Phoneme",
    Dimension: "Comprehensive",
    EnableMiscue: true,
    PhonemeAlphabet: "IPA",
  };
  const response = await fetch(
    "https://" +
      config.region +
      ".stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=en-US&format=detailed",
    {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.any([AbortSignal.timeout(9500), ...(signal ? [signal] : [])]),
      headers: {
        "Ocp-Apim-Subscription-Key": config.key,
        "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
        "Pronunciation-Assessment": Buffer.from(JSON.stringify(params)).toString("base64"),
      },
      body: Buffer.concat([wav, pcm]),
    },
  );
  if (!response.ok) throw Error("Speech service " + response.status);
  const result = await response.json();
  if (result.RecognitionStatus !== "Success" || !result.NBest?.[0]?.Words?.length)
    throw Error("No assessment");
  return result.NBest[0];
}
