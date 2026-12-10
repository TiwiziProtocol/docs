// Fails when the built site could cause the browser to contact any origin other than its own.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "out");
if (!existsSync(out)) {
  console.error("out/ not found: run `npm run build` first");
  process.exit(1);
}
function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}
const foreign = String.raw`(?:https?:)?//`;
const rules = [
  ["script src", new RegExp(String.raw`<script[^>]*\ssrc=["']${foreign}`, "i")],
  ["link href", new RegExp(String.raw`<link[^>]*\shref=["']${foreign}`, "i")],
  [
    "img/iframe/source/form target",
    new RegExp(
      String.raw`<(?:img|iframe|source|video|audio|embed|object|form)[^>]*\s(?:src|action|data)=["']${foreign}`,
      "i",
    ),
  ],
  ["@import", /@import/i, /\.(?:css|html)$/],
  [
    "css url()",
    new RegExp(String.raw`(?<![A-Za-z])url\(\s*["']?${foreign}`),
    /\.(?:css|html)$/,
  ],
  ["fetch/XHR to an absolute URL", /(?:fetch|\.open)\(\s*["'`]https?:/],
  [
    "WebSocket/EventSource",
    /new\s+(?:WebSocket|EventSource)\(\s*["'`](?:wss?|https?):/,
  ],
  ["navigator.sendBeacon", /sendBeacon\(/],
];
const problems = [];
let scanned = 0;
for (const file of walk(out)) {
  if (!/\.(html|css|js|json|txt|xml|svg)$/.test(file)) continue;
  scanned++;
  const text = readFileSync(file, "utf8");
  for (const [name, rule, only] of rules)
    if ((!only || only.test(file)) && rule.test(text))
      problems.push(`${file.slice(out.length)}: ${name}`);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `check-external: ${scanned} built files scanned, no cross-origin loads or beacons`,
);
