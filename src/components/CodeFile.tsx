import { readFileSync } from "node:fs";
import { isAbsolute, join, normalize, sep } from "node:path";
import { REPO_ROOT, sourceOf } from "@/lib/content";

interface Props {
  /** Repository-relative path of a file that is exercised by the project's own tests or CI. */
  readonly path: string;
  readonly lang?: string;
  /** Optional 1-based inclusive line range, e.g. "1-40". */
  readonly lines?: string;
}

/**
 * Build-time include of a real repository file. A missing file fails the build: documentation
 * must never show example code that does not exist.
 */
export function CodeFile({ path, lang = "text", lines }: Props) {
  const clean = normalize(path);
  if (isAbsolute(clean) || clean.split(sep).includes(".."))
    throw new Error(`CodeFile path escapes the repository: ${path}`);
  let text = readFileSync(join(REPO_ROOT, clean), "utf8").replace(/\n$/, "");
  const source = sourceOf(clean);
  if (!source)
    throw new Error(
      `CodeFile path is not pinned in sources/SOURCES.json: ${path}`,
    );
  let shown = "";
  if (lines) {
    const match = /^(\d+)-(\d+)$/.exec(lines);
    if (!match) throw new Error(`CodeFile lines must look like 1-40: ${lines}`);
    const from = Number(match[1]);
    const to = Number(match[2]);
    text = text
      .split("\n")
      .slice(from - 1, to)
      .join("\n");
    shown = ` (lines ${from}–${to})`;
  }
  return (
    <figure className="codefile">
      <figcaption>
        <code>{source.path}</code> in {source.repository}
        {shown}
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={`Contents of ${source.path} in ${source.repository}`}
      >
        <code className={`language-${lang}`}>{text}</code>
      </pre>
    </figure>
  );
}
