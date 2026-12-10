// Validates every internal link and anchor in the MDX source AND in the built static output,
// plus every repository file reference (repo:<path> links and <CodeFile path="…">).
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { extractHeadings } from "../src/lib/slugify.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = join(root, "sources"); // pinned upstream files (sources/SOURCES.json)
const out = join(root, "out");
const manifest = JSON.parse(
  readFileSync(join(root, "content", "manifest.json"), "utf8"),
);
const slugs = manifest.sections.flatMap((s) => s.items.map((i) => i.slug));
const problems = [];
let checked = 0;

const headingIds = new Map();
const sources = new Map();
for (const slug of slugs) {
  const file = join(root, "content", `${slug}.mdx`);
  if (!existsSync(file)) {
    problems.push(`manifest page has no content file: ${slug}`);
    continue;
  }
  const source = readFileSync(file, "utf8");
  sources.set(slug, source);
  headingIds.set(slug, new Set(extractHeadings(source).map((h) => h.id)));
}

function checkRepoFile(where, target) {
  checked++;
  const path = target.split("#")[0];
  if (
    path.includes("..") ||
    path.startsWith("/") ||
    !existsSync(join(repo, path))
  )
    problems.push(`${where}: repository file does not exist: ${path}`);
}

// ---- MDX source ----
for (const [slug, source] of sources) {
  let fenced = false;
  const lines = source.split("\n");
  lines.forEach((line, i) => {
    if (/^```/.test(line)) fenced = !fenced;
    const where = `content/${slug}.mdx:${i + 1}`;
    for (const m of line.matchAll(/<CodeFile[^>]*\spath="([^"]+)"/g))
      checkRepoFile(where, m[1]);
    if (fenced) return;
    for (const m of line.matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = m[1];
      if (target.startsWith("repo:")) checkRepoFile(where, target.slice(5));
      else if (/^https?:|^mailto:/.test(target))
        problems.push(
          `${where}: external link not allowed in source: ${target}`,
        );
      else {
        checked++;
        const [path, frag] = target.split("#");
        const page = path === "" ? slug : /^\/([a-z0-9-]+)\/$/.exec(path)?.[1];
        if (!page || !headingIds.has(page))
          problems.push(`${where}: unknown page ${target}`);
        else if (frag && !headingIds.get(page).has(frag))
          problems.push(`${where}: unknown anchor ${target}`);
      }
    }
  });
}

// ---- Built output ----
function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}
if (!existsSync(out)) {
  problems.push("out/ not found: run `npm run build` first");
} else {
  const htmlIds = new Map();
  const files = [...walk(out)].filter((f) => f.endsWith(".html"));
  const resolve = (urlPath) => {
    const clean = decodeURIComponent(urlPath);
    const candidates = [join(out, clean), join(out, clean, "index.html")];
    return candidates.find((c) => existsSync(c) && statSync(c).isFile());
  };
  const idsOf = (file) => {
    if (!htmlIds.has(file))
      htmlIds.set(
        file,
        new Set(
          [...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map(
            (m) => m[1],
          ),
        ),
      );
    return htmlIds.get(file);
  };
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    const rel = file.slice(out.length);
    for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const target = m[1].replace(/&amp;/g, "&");
      if (/^(https?:|mailto:|data:)/.test(target)) continue;
      checked++;
      let urlPath = target;
      let frag = "";
      if (target.includes("#"))
        [urlPath, frag] = [target.split("#")[0], target.split("#")[1]];
      if (urlPath === "") urlPath = rel.replace(/index\.html$/, "");
      if (!urlPath.startsWith("/")) {
        problems.push(`${rel}: relative URL ${target}`);
        continue;
      }
      const dest = resolve(urlPath.split("?")[0]);
      if (!dest) problems.push(`${rel}: broken link ${target}`);
      else if (frag && dest.endsWith(".html") && !idsOf(dest).has(frag))
        problems.push(`${rel}: missing anchor ${target}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(
    `check-links: ${problems.length} problem(s), ${checked} links checked`,
  );
  process.exit(1);
}
console.log(
  `check-links: ${checked} links and references validated, 0 problems`,
);
