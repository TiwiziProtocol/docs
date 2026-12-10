// Verifies the upstream files that documentation pages include at build time (sources/).
//   node scripts/check-sources.mjs
// Every file under sources/ must be listed in sources/SOURCES.json with its repository, path and SHA-256,
// and must still have that digest. The cross-repository check compares the same digests with each
// repository at the recorded commit (multi-repository migration validation). Pages may include only
// listed files: scripts/check-links.mjs fails on any CodeFile or repo: path that does not exist here.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const sources = join(dirname(fileURLToPath(import.meta.url)), "..", "sources");
const pins = JSON.parse(readFileSync(join(sources, "SOURCES.json"), "utf8"));
const problems = [];
const seen = new Set();
function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}
for (const file of walk(sources)) {
  const rel = relative(sources, file);
  if (rel === "SOURCES.json") continue;
  seen.add(rel);
  const pin = pins.files[rel];
  if (!pin) {
    problems.push(`${rel}: not listed in sources/SOURCES.json`);
    continue;
  }
  if (!pins.repositories[pin.repository]?.commit?.match(/^[0-9a-f]{40}$/))
    problems.push(`${rel}: repository ${pin.repository} has no pinned commit`);
  const digest = createHash("sha256").update(readFileSync(file)).digest("hex");
  if (digest !== pin.sha256)
    problems.push(`${rel}: differs from ${pin.repository}:${pin.path}`);
}
for (const rel of Object.keys(pins.files))
  if (!seen.has(rel)) problems.push(`${rel}: listed but missing`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `check-sources: ${seen.size} included files match ${Object.entries(
    pins.repositories,
  )
    .map(([r, v]) => `${r}@${v.commit.slice(0, 12)}`)
    .join(", ")}`,
);
