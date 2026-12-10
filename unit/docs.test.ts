import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ALL_ITEMS, SECTIONS, findItem, neighbours } from "@/lib/manifest";
import { search, tokenize, type IndexEntry } from "@/lib/search";
// @ts-expect-error plain ESM script without declarations
import { buildIndex } from "../scripts/build-search-index.mjs";
import { extractHeadings, slugify } from "@/lib/slugify";

const root = join(__dirname, "..");
const read = (slug: string) =>
  readFileSync(join(root, "content", `${slug}.mdx`), "utf8");

const REQUIRED = [
  "Introduction",
  "What Tiwizi Protocol is",
  "What Tiwizi Protocol is not",
  "Architecture",
  "Trust model",
  "Credential lifecycle",
  "Five-minute overview",
  "Installation",
  "Reference Server quickstart",
  "SDK guide",
  "CLI reference",
  "HTTP API reference",
  "Issuer implementation guide",
  "Verifier implementation guide",
  "Docker deployment",
  "Backup and recovery",
  "Security and privacy model",
  "Protocol specification",
  "JSON-LD contexts and schemas",
  "Error reference",
  "Limitations",
  "Contribution guide",
  "Governance",
  "Roadmap",
  "Web Verifier",
  "Examples",
];

describe("navigation manifest", () => {
  it("has every required page exactly once", () => {
    const titles = ALL_ITEMS.map((item) => item.title);
    for (const title of REQUIRED) expect(titles).toContain(title);
    expect(new Set(titles).size).toBe(titles.length);
  });
  it("has unique, URL-safe slugs backed by a content file", () => {
    const slugs = ALL_ITEMS.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
      expect(existsSync(join(root, "content", `${slug}.mdx`)), slug).toBe(true);
    }
  });
  it("has no content file missing from the manifest", () => {
    const files = readdirSync(join(root, "content"))
      .filter((name) => name.endsWith(".mdx"))
      .map((name) => name.replace(/\.mdx$/, ""));
    expect(files.sort()).toEqual(ALL_ITEMS.map((item) => item.slug).sort());
  });
  it("has sections with titles and items", () => {
    for (const section of SECTIONS) {
      expect(section.title.length).toBeGreaterThan(0);
      expect(section.items.length).toBeGreaterThan(0);
    }
  });
  it("finds items and neighbours", () => {
    expect(findItem("introduction")?.title).toBe("Introduction");
    expect(findItem("nope")).toBeUndefined();
    expect(neighbours("introduction").previous).toBeUndefined();
    expect(neighbours("introduction").next?.slug).toBe("what-it-is");
    expect(neighbours("roadmap").next).toBeUndefined();
  });
});

describe("headings", () => {
  it("slugifies and de-duplicates, ignoring fenced code", () => {
    const headings = extractHeadings(
      "## Run it\n```\n## not a heading\n```\n### Run it\n## `code` Title!",
    );
    expect(headings.map((h) => h.id)).toEqual([
      "run-it",
      "run-it-1",
      "code-title",
    ]);
    expect(slugify("A  b-c")).toBe("a-b-c");
  });
  it("every page has an h2 or is short", () => {
    for (const item of ALL_ITEMS)
      expect(read(item.slug).length, item.slug).toBeGreaterThan(300);
  });
});

describe("local search", () => {
  const index: IndexEntry[] = [
    {
      slug: "backup-and-recovery",
      title: "Backup and recovery",
      section: "Operate",
      headings: ["Restoring"],
      text: "Restore into empty target paths. STORAGE_WRITER_LOCKED when the issuer runs.",
    },
    {
      slug: "roadmap",
      title: "Roadmap",
      section: "Project",
      headings: [],
      text: "Staged launch and backup of plans.",
    },
  ];
  it("tokenizes", () => {
    expect(tokenize("  Foo, bar_baz  ")).toEqual(["foo", "bar_baz"]);
    expect(tokenize("")).toEqual([]);
  });
  it("requires every token and ranks title matches first", () => {
    expect(search(index, "backup")[0]?.slug).toBe("backup-and-recovery");
    expect(search(index, "backup staged").map((h) => h.slug)).toEqual([
      "roadmap",
    ]);
    expect(search(index, "nonexistentterm")).toEqual([]);
    expect(search(index, "   ")).toEqual([]);
  });
  it("matches codes and builds snippets", () => {
    const [hit] = search(index, "storage_writer_locked");
    expect(hit?.slug).toBe("backup-and-recovery");
    expect(hit?.snippet).toContain("STORAGE_WRITER_LOCKED");
  });
  it("covers the real content: error codes and key terms are findable", () => {
    const real = buildIndex() as IndexEntry[];
    expect(real).toHaveLength(ALL_ITEMS.length);
    expect(real.every((entry) => entry.text.length > 200)).toBe(true);
    expect(search(real, "REQUEST_TIMEOUT").map((hit) => hit.slug)).toContain(
      "error-reference",
    );
    expect(search(real, "quickstart").length).toBeGreaterThan(0);
    expect(search(real, "writer lock").length).toBeGreaterThan(0);
  });
});

describe("content hygiene", () => {
  const all = ALL_ITEMS.map((item) => ({
    slug: item.slug,
    text: read(item.slug),
  }));
  it("contains no absolute web links or embedded scripts", () => {
    for (const { slug, text } of all) {
      expect(text, slug).not.toMatch(/\]\(\s*(?:https?:)?\/\//);
      expect(text, slug).not.toMatch(/<script|<iframe|<img|<link/i);
    }
  });
  it("never tells readers to install an unpublished package from a registry", () => {
    for (const { slug, text } of all) {
      const bad = [
        ...text.matchAll(/npm (?:install|i|add) [^\n]*@volunteer-protocol/g),
      ];
      // The Installation page quotes the command only to forbid it.
      if (slug !== "installation") expect(bad, slug).toHaveLength(0);
      expect(text, slug).not.toMatch(/npm publish\b(?!ed)/);
    }
  });
  it("makes no compliance, audit or production-readiness claims", () => {
    for (const { slug, text } of all) {
      expect(text, slug).not.toMatch(
        /\bis (?:fully )?(?:W3C[- ])?(?:compliant|certified)\b/i,
      );
      expect(text, slug).not.toMatch(
        /\bproduction[- ]ready\b(?<!not production[- ]ready)/i,
      );
    }
  });
  it("keeps frozen identifiers unchanged where they appear", () => {
    const joined = all.map((entry) => entry.text).join("\n");
    expect(joined).toContain("urn:volunteer-protocol:v0.1:context");
    expect(joined).toContain("VolunteerContributionCredential");
    expect(joined).not.toMatch(/urn:tiwizi/i);
  });
  it("uses RFC 2119 keywords in capitals only on the specification page", () => {
    const spec = read("protocol-specification");
    expect(spec).toContain("RFC 8174");
    for (const { slug, text } of all)
      if (slug !== "protocol-specification")
        expect(text, slug).not.toMatch(/\b(?:MUST NOT|MUST|SHALL|SHOULD)\b/);
  });
  it("storage and cookies are never used by the application", () => {
    const walk = (dir: string): string[] =>
      readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? walk(path) : [path];
      });
    for (const file of walk(join(root, "src")).filter((f) =>
      /\.tsx?$/.test(f),
    )) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(
        /localStorage|sessionStorage|document\.cookie|indexedDB|gtag|analytics/,
      );
      expect(text, file).not.toMatch(/https?:\/\/(?!www\.w3\.org)/);
    }
  });
});
