// Generates public/search-index.json from content/*.mdx and content/manifest.json (build time).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { extractHeadings } from "../src/lib/slugify.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(
  readFileSync(join(root, "content", "manifest.json"), "utf8"),
);

export function plainText(source) {
  return source
    .replace(/<CodeFile[^>]*path="([^"]+)"[^>]*\/>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^```.*$/gm, " ")
    .replace(/[`*>|#]/g, " ")
    .replace(/^\s*[-:]{3,}\s*$/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildIndex() {
  const index = [];
  for (const section of manifest.sections)
    for (const item of section.items) {
      const source = readFileSync(
        join(root, "content", `${item.slug}.mdx`),
        "utf8",
      );
      index.push({
        slug: item.slug,
        title: item.title,
        section: section.title,
        headings: extractHeadings(source).map((heading) => heading.text),
        text: plainText(source),
      });
    }
  return index;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const index = buildIndex();
  mkdirSync(join(root, "public"), { recursive: true });
  writeFileSync(
    join(root, "public", "search-index.json"),
    JSON.stringify(index),
  );
  console.log(`search index: ${index.length} pages`);
}
