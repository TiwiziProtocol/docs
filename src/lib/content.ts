import { readFileSync } from "node:fs";
import { join } from "node:path";

export const CONTENT_DIR = join(process.cwd(), "content");
// Upstream files shown on pages (specification, examples, deployment scripts) are pinned copies in
// sources/, one per file, with the repository, path and digest in sources/SOURCES.json.
export const REPO_ROOT = join(process.cwd(), "sources");

interface SourcePin {
  readonly repository: string;
  readonly path: string;
}
const pins = JSON.parse(
  readFileSync(join(REPO_ROOT, "SOURCES.json"), "utf8"),
) as { files: Record<string, SourcePin> };

/** The upstream repository and path of an included file, for captions. */
export function sourceOf(path: string): SourcePin | undefined {
  return pins.files[path];
}

export function readContent(slug: string): string {
  return readFileSync(join(CONTENT_DIR, `${slug}.mdx`), "utf8");
}
