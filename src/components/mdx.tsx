import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { slugify } from "@/lib/slugify";
import { CodeFile } from "./CodeFile";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node)
    return textOf((node.props as { children?: ReactNode }).children);
  return "";
}

/** Heading ids are assigned in document order so duplicates get -1, -2 … like extractHeadings. */
export function createComponents() {
  const seen = new Map<string, number>();
  const heading = (Tag: "h2" | "h3") => {
    function Heading(props: ComponentPropsWithoutRef<"h2">) {
      const base = slugify(textOf(props.children));
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;
      return (
        <Tag id={id} tabIndex={-1}>
          {props.children}
        </Tag>
      );
    }
    return Heading;
  };
  return {
    h2: heading("h2"),
    h3: heading("h3"),
    a: ({ href = "", children }: ComponentPropsWithoutRef<"a">) => {
      // repo:<path> names a pinned upstream file (sources/SOURCES.json). It is shown as a path, not a link.
      if (href.startsWith("repo:"))
        return <code className="repopath">{children ?? href.slice(5)}</code>;
      if (href.startsWith("/") || href.startsWith("#"))
        return <Link href={href}>{children}</Link>;
      return <a href={href}>{children}</a>;
    },
    pre: (props: ComponentPropsWithoutRef<"pre">) => (
      <pre tabIndex={0} {...props} />
    ),
    table: (props: ComponentPropsWithoutRef<"table">) => (
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
        <table {...props} />
      </div>
    ),
    CodeFile,
  };
}
