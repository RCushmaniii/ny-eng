import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname, resolve, sep } from "node:path";
import { promisify } from "node:util";
import { brotliCompress, constants, gzip } from "node:zlib";
import { createService, identity } from "./assessment.mjs";

const pilotMode = process.argv.includes("--ben-demo")
  ? "demo"
  : process.argv.includes("--ben-live")
    ? "live"
    : null;
const localLive = pilotMode === "live" ? (await import("./pilot-env.mjs")).settings() : null;
if (localLive && process.argv.includes("--personal")) {
  localLive.personalAllowance = Number(process.env.EE_PERSONAL_MICROS);
  if (!localLive.personalAllowance) throw Error("Personal limit required");
}
const drill =
  localLive &&
  !localLive.personalAllowance &&
  (await import("./drill.mjs")).speechService(localLive.speech);
const pilot =
  pilotMode && (await import("./ben.mjs")).createPilot(localLive ?? { EE_BEN_MODE: pilotMode });
const root = fileURLToPath(
  new URL(
    localLive?.personalAllowance ? "../dist-personal/" : pilot ? "../dist-ben/" : "../dist/",
    import.meta.url,
  ),
);
const service = createService(pilot ? {} : process.env);
const port = Number(process.env.EE_PORT || (localLive ? 5194 : 5182));
const origin = pilot
  ? "http://127.0.0.1:" + port
  : process.env.EE_ORIGIN || "http://localhost:" + port;
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".webp": "image/webp",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".svg": "image/svg+xml",
};
// Text files travel compressed. Built files never change under one name, so each is packed once.
const packers = {
  br: (data) =>
    promisify(brotliCompress)(data, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }),
  gzip: (data) => promisify(gzip)(data),
};
const packed = new Map();
function pack(path, data, accepted = "") {
  const encoding = ["br", "gzip"].find((name) => new RegExp("\\b" + name + "\\b").test(accepted));
  if (!encoding) return null;
  const key = encoding + path;
  let body = packed.get(key);
  if (!body) {
    body = packers[encoding](data);
    if (path.startsWith("/assets/")) packed.set(key, body);
  }
  return body.then((bytes) => ({ encoding, bytes }));
}
const limits = new Map();
createServer(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("Permissions-Policy", "microphone=(self), camera=(), geolocation=()");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; media-src 'self' blob:; frame-ancestors 'none'; base-uri 'none';" +
      (localLive
        ? " connect-src 'self' wss://api.simli.ai wss://*.simli.ai wss://*.livekit.cloud https://*.livekit.cloud https://*.simli.ai; worker-src 'self' blob:;"
        : ""),
  );
  const json = (obj, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(obj));
  };
  try {
    if (localLive && req.headers.host !== "127.0.0.1:" + port) return json({}, 403);
    const path = new URL(req.url, "http://localhost").pathname;
    if (
      localLive?.personalAllowance &&
      req.method === "GET" &&
      !extname(path) &&
      req.url !== "/sample?pressure"
    ) {
      res.writeHead(302, { Location: "/sample?pressure" });
      return res.end();
    }
    if (path.startsWith("/api/")) {
      if (req.headers.origin && req.headers.origin !== origin) return json({}, 403);
      const actor = identity(req, process.env);
      const now = Date.now();
      for (const [k, v] of limits) if (v.until <= now) limits.delete(k);
      const bucket = limits.get(actor.key) ?? { n: 0, until: now + 60000 };
      if (++bucket.n > (actor.signed ? 60 : 30) || limits.size > 5000) return json({}, 429);
      limits.set(actor.key, bucket);
      if (drill && path === "/api/ben/speech") {
        if (
          req.method !== "POST" ||
          req.headers.origin !== origin ||
          !req.headers.cookie?.split("; ").includes("ben_local=" + localLive.EE_BEN_ACCESS) ||
          req.headers["content-type"] !== "application/octet-stream" ||
          req.headers["x-assess-clip"] !== "yes"
        )
          return json({}, 403);
        const chunks = [];
        let bytes = 0;
        for await (const chunk of req) {
          if ((bytes += chunk.length) > 480000) return json({}, 413);
          chunks.push(chunk);
        }
        const cancel = new AbortController();
        res.once("close", () => cancel.abort());
        try {
          return json(await drill(Buffer.concat(chunks), cancel.signal));
        } catch (e) {
          return json({}, [400, 429].includes(e.status) ? e.status : 502);
        }
      }
      if (req.method === "GET" && path === "/api/mode")
        return json({
          mode: service.mode === "live" && !service.allowed(actor) ? "local" : service.mode,
        });
      if (
        req.method !== "POST" ||
        (path !== "/api/assess" && !(pilot && path === "/api/ben")) ||
        req.headers.origin !== origin ||
        req.headers["content-type"] !== "application/json"
      )
        return json({}, 403);
      let body = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4500) return json({}, 413);
      }
      if (pilot && path === "/api/ben") {
        try {
          const payload = JSON.parse(body);
          if (localLive) {
            if (!req.headers.cookie?.split("; ").includes("ben_local=" + localLive.EE_BEN_ACCESS))
              return json({}, 403);
            if (["start", "practice", "rewrite"].includes(payload.action))
              payload.access = localLive.EE_BEN_ACCESS;
          }
          if (localLive && payload.action === "turn" && payload.stream === true) {
            res.writeHead(200, { "Content-Type": "application/x-ndjson" });
            const emit = (data) => {
              if (!res.destroyed) res.write(JSON.stringify(data) + "\n");
            };
            try {
              emit({ result: await pilot(actor, payload, emit) });
            } catch (err) {
              emit({ failure: [400, 403, 409, 410, 429].includes(err.status) ? err.status : 502 });
            }
            return res.end();
          }
          return json(await pilot(actor, payload));
        } catch (error) {
          return json(
            { stage: error.stage === "validation" ? "validation" : "provider" },
            [400, 403, 409, 410, 422, 429].includes(error.status) ? error.status : 502,
          );
        }
      }
      const { exerciseId, answer, consent } = JSON.parse(body);
      if (consent !== true) return json({}, 403);
      // Only this scenario can opt into the conversation model. No client-controlled model or prompts.
      return json(
        await service.evaluate(
          actor,
          exerciseId,
          answer,
          exerciseId === "l1-can-we-launch" && process.env.EE_ADVANCED_SCENE === "yes",
        ),
      );
    }
    const file = resolve(root, extname(path) ? "." + path : "index.html");
    const mime = types[extname(file)];
    if (req.method !== "GET" || !file.startsWith(resolve(root) + sep) || !mime)
      return json({}, 404);
    const data = await readFile(file);
    if (localLive && mime === "text/html")
      res.setHeader(
        "Set-Cookie",
        "ben_local=" + localLive.EE_BEN_ACCESS + "; HttpOnly; SameSite=Strict; Path=/api/ben",
      );
    res.setHeader("Content-Type", mime);
    if (path.startsWith("/assets/"))
      res.setHeader("Cache-Control", "public,max-age=31536000,immutable");
    if (path.startsWith("/fonts/")) res.setHeader("Cache-Control", "public,max-age=2592000");
    if (/^(?:text\/|image\/svg)/.test(mime)) {
      res.setHeader("Vary", "Accept-Encoding");
      const small = await pack(path, data, req.headers["accept-encoding"]);
      if (small) {
        res.setHeader("Content-Encoding", small.encoding);
        return res.end(small.bytes);
      }
    }
    res.end(data);
  } catch {
    json({ mode: "local" }, 400);
  }
}).listen(port, "127.0.0.1", () => console.log("Simulator server", port, service.mode));
