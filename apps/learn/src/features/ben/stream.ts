export async function replyStream(
  payload: object,
  chunk: (x: string) => void,
  caption: (x: string) => void,
) {
  const res = await fetch("/api/ben", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, stream: true }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok || !res.body) throw res.status;
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let partial = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) throw Error("Incomplete stream");
    const lines = (partial + value).split("\n");
    partial = lines.pop()!;
    for (const line of lines) {
      const packet = JSON.parse(line);
      if (packet.failure) throw packet.failure;
      if (packet.caption) caption(packet.caption);
      if (packet.chunk) chunk(packet.chunk);
      if (packet.result) return packet.result;
    }
  }
}
