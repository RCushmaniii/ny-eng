/**
 * The only way to deploy the booking Worker.
 *
 *   npm run deploy:worker                             check only; changes nothing
 *   npm run deploy:worker -- --apply                  check, then deploy
 *   npm run deploy:worker -- --change NAME --apply    allow one setting to be added or changed
 *
 * `wrangler deploy` replaces the live settings with whatever wrangler.toml says, and that file is
 * git-ignored, so a stale copy silently removes settings. On 2026-12-21 the copy in the main
 * checkout lacked 8 of 16 settings, the WhatsApp binding and the schedule. This compares the file
 * with the live Worker first and refuses on any difference. It prints names, never values.
 */
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parse } from "smol-toml";

const WORKER = "plain-mode-42c4";
const args = process.argv.slice(2);
const allowed = new Set(args.flatMap((a, i) => (a === "--change" ? [args[i + 1]] : [])));
const run = (cmd) =>
  execSync(`npx --yes wrangler@4 ${cmd}`, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const json = (text) => JSON.parse(text.slice(text.search(/[[{]/)));

const local = parse(readFileSync("wrangler.toml", "utf8"));
const example = parse(readFileSync("wrangler.toml.example", "utf8"));
const deployment = json(run(`deployments status --name ${WORKER} --json`));
const liveId = deployment.versions.find((v) => v.percentage === 100)?.version_id;
if (!liveId)
  throw new Error("No single live version. Finish or undo the gradual deployment first.");
const live = json(run(`versions view ${liveId} --name ${WORKER} --json`)).resources;

const problems = [];
if (local.name !== WORKER) problems.push("the Worker name");
if (local.compatibility_date !== live.script_runtime?.compatibility_date)
  problems.push("compatibility_date");

const liveVars = Object.fromEntries(
  live.bindings.filter((b) => b.type === "plain_text").map((b) => [b.name, b.text]),
);
const localVars = Object.fromEntries(
  Object.entries(local.vars ?? {}).map(([k, v]) => [k, String(v)]),
);
for (const name of new Set([...Object.keys(liveVars), ...Object.keys(localVars)]))
  if (liveVars[name] !== localVars[name] && !allowed.has(name)) problems.push(`setting ${name}`);

const wanted = [
  ...(local.d1_databases ?? []).map((d) => `d1 ${d.binding} ${d.database_id}`),
  ...(local.services ?? []).map((s) => `service ${s.binding} ${s.service}`),
];
const bound = live.bindings
  .filter((b) => b.type === "d1" || b.type === "service")
  .map((b) => `${b.type} ${b.name} ${b.type === "d1" ? (b.id ?? b.database_id) : b.service}`);
for (const x of new Set([...wanted, ...bound])) {
  const name = x.split(" ")[1];
  if (!(wanted.includes(x) && bound.includes(x)) && !allowed.has(name))
    problems.push(`binding ${name}`);
}
// A kind of binding this script does not know how to compare must not be lost quietly.
for (const b of live.bindings)
  if (!["plain_text", "secret_text", "d1", "service"].includes(b.type))
    problems.push(`binding ${b.name} (type ${b.type}: teach this script to compare it)`);

// wrangler cannot read the live schedule back, so it is held to the tracked template.
if (JSON.stringify(local.triggers?.crons) !== JSON.stringify(example.triggers.crons))
  problems.push("the cron schedule");

const kept = live.bindings.filter((b) => b.type === "secret_text").map((b) => b.name);
console.log(`Live version: ${liveId}`);
console.log(`Compared ${Object.keys(liveVars).length} settings and ${bound.length} bindings.`);
console.log(`Set on the live Worker and kept by a deploy: ${kept.sort().join(", ")}`);

if (problems.length) {
  console.error(
    `\nREFUSED. wrangler.toml differs from the live Worker in:\n- ${problems.join("\n- ")}`,
  );
  console.error("\nFix the file, or pass --change NAME for a setting you mean to change.");
  process.exit(1);
}
console.log("wrangler.toml matches the live Worker.");
console.log(`To undo a deploy: npx wrangler@4 rollback ${liveId} --name ${WORKER}`);
if (!args.includes("--apply")) {
  run("deploy --dry-run");
  console.log("The code builds. Nothing was deployed. Add --apply to deploy.");
  process.exit(0);
}
console.log(run("deploy"));

const health = await (await fetch(`https://${WORKER}.rcushmaniii.workers.dev/`)).json();
if (!health.ok || !health.rateLimit?.ok) {
  console.error("Deployed, but the health check failed. Undo it with the command above.");
  process.exit(1);
}
console.log("Deployed, and the health check passed.");
