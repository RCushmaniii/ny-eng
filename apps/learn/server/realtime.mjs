import { reserveMedia } from "./media.mjs";
export function streamVoice(env, lifetime) {
  let socket,
    ready,
    active = false;
  function connect() {
    if (lifetime.aborted) throw Error("closed");
    if (socket && socket.readyState <= 1) return ready;
    const ws = (socket = new WebSocket(
      "wss://api.openai.com/v1/realtime?model=gpt-realtime-2.1-mini",
      { headers: { Authorization: "Bearer " + env.OPENAI_API_KEY } },
    ));
    ready = new Promise((resolve, reject) => {
      const bad = () => reject(Error("connect"));
      ws.onerror = ws.onclose = bad;
      ws.onmessage = ({ data }) => {
        try {
          const event = JSON.parse(data);
          if (event.type === "session.created") resolve(ws);
          if (event.type === "error") bad();
        } catch {
          bad();
        }
      };
    });
    return ready;
  }
  const close = () => {
    socket?.close();
    socket = null;
  };
  lifetime.addEventListener("abort", close, { once: true });
  return {
    warm: () => connect().catch(close),
    close,
    async respond(brief, history, emit, signal, audio) {
      if (active) throw Error("busy");
      const settle = reserveMedia(audio ? "native" : "stream");
      const started = Date.now();
      let usage,
        first = 0,
        ok = false,
        reply = "",
        size = 0,
        model;
      active = true;
      const timeout = AbortSignal.any([signal, lifetime, AbortSignal.timeout(14000)]);
      const abort = () => close();
      timeout.addEventListener("abort", abort, { once: true });
      try {
        timeout.throwIfAborted();
        const ws = await connect();
        const message = { type: "input_text", text: JSON.stringify(history) };
        await new Promise((resolve, reject) => {
          const bad = () => reject(Error("generation"));
          ws.onclose = ws.onerror = bad;
          ws.onmessage = ({ data }) => {
            try {
              const e = JSON.parse(data);
              if (e.type === "error") return bad();
              if (e.type === "response.output_audio.delta") {
                const chunk = Buffer.from(e.delta, "base64");
                size += chunk.length;
                if (size > 1440000 || chunk.length % 2) return bad();
                first ||= Date.now() - started;
                emit({ chunk: e.delta });
              }
              if (e.type === "response.output_audio_transcript.delta") {
                reply += e.delta;
                emit({ caption: reply });
              }
              if (e.type === "response.done") {
                usage = e.response.usage;
                model = e.response.model;
                if (
                  e.response.status !== "completed" ||
                  !size ||
                  !reply.trim() ||
                  reply.length > 400
                )
                  return bad();
                resolve();
              }
            } catch {
              bad();
            }
          };
          ws.send(
            JSON.stringify({
              type: "response.create",
              response: {
                conversation: "none",
                output_modalities: ["audio"],
                max_output_tokens: 680,
                audio: { output: { voice: "cedar", format: { type: "audio/pcm", rate: 24000 } } },
                instructions:
                  brief +
                  " The input is chronological dialogue. The assistant is you. The user is your coworker. Answer only the latest coworker message in spoken English, no labels or metadata, never mention completion flags. Keep to one sentence. Never guess a time zone, change a channel, or assume results are available in the morning.",
                input: [
                  {
                    type: "message",
                    role: "user",
                    content: audio ? [message, { type: "input_audio", audio }] : [message],
                  },
                ],
              },
            }),
          );
        });
        ok = true;
        return { reply: reply.trim(), first, ms: Date.now() - started, model, usage };
      } finally {
        if (!ok) close();
        timeout.removeEventListener("abort", abort);
        active = false;
        settle(usage, first, ok);
      }
    },
  };
}
