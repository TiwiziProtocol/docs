export interface IndexEntry {
  readonly slug: string;
  readonly title: string;
  readonly section: string;
  readonly headings: readonly string[];
  readonly text: string;
}
export interface SearchHit {
  readonly slug: string;
  readonly title: string;
  readonly section: string;
  readonly snippet: string;
  readonly score: number;
}

export function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9_:.-]+/)
    .filter((token) => token.length > 0);
}

function snippetFor(text: string, tokens: readonly string[]): string {
  const lower = text.toLowerCase();
  const at = tokens
    .map((token) => lower.indexOf(token))
    .filter((index) => index >= 0)
    .sort((a, b) => a - b)[0];
  if (at === undefined) return text.slice(0, 120);
  const start = Math.max(0, at - 50);
  return `${start > 0 ? "…" : ""}${text.slice(start, start + 140)}…`;
}

/** Every token must occur (as a substring) in the title, headings or text. */
export function search(
  index: readonly IndexEntry[],
  query: string,
  limit = 8,
): SearchHit[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const entry of index) {
    const title = entry.title.toLowerCase();
    const headings = entry.headings.join(" \n").toLowerCase();
    const text = entry.text.toLowerCase();
    let score = 0;
    let matchedAll = true;
    for (const token of tokens) {
      const inTitle = title.includes(token);
      const inHeadings = headings.includes(token);
      const inText = text.includes(token);
      if (!inTitle && !inHeadings && !inText) {
        matchedAll = false;
        break;
      }
      score +=
        (inTitle ? 10 : 0) +
        (inHeadings ? 4 : 0) +
        Math.min(10, text.split(token).length - 1);
    }
    if (matchedAll)
      hits.push({
        slug: entry.slug,
        title: entry.title,
        section: entry.section,
        snippet: snippetFor(entry.text, tokens),
        score,
      });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
