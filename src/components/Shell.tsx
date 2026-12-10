"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { SECTIONS } from "@/lib/manifest";
import { search, type IndexEntry, type SearchHit } from "@/lib/search";

type Theme = "system" | "light" | "dark";

function Search() {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<readonly IndexEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  const load = () => {
    if (index || failed) return;
    fetch("/search-index.json")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: IndexEntry[]) => setIndex(data))
      .catch(() => setFailed(true));
  };
  const hits: SearchHit[] = index ? search(index, query) : [];
  const focusItem = (position: number) =>
    list.current?.querySelectorAll<HTMLAnchorElement>("a")[position]?.focus();

  return (
    <div className="search" role="search">
      <label htmlFor={`${id}-q`}>Search documentation</label>
      <input
        id={`${id}-q`}
        type="search"
        autoComplete="off"
        value={query}
        placeholder="Search…"
        aria-describedby={`${id}-status`}
        onFocus={load}
        onChange={(event) => {
          load();
          setQuery(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            focusItem(0);
          } else if (event.key === "Escape") setQuery("");
        }}
      />
      <p id={`${id}-status`} className="sr-only" role="status">
        {query.trim() === ""
          ? ""
          : failed
            ? "Search is unavailable."
            : `${hits.length} result${hits.length === 1 ? "" : "s"}`}
      </p>
      {query.trim() !== "" && hits.length > 0 && (
        <ul
          ref={list}
          className="results"
          aria-label="Search results"
          onKeyDown={(event) => {
            const links = Array.from(list.current?.querySelectorAll("a") ?? []);
            const at = links.indexOf(
              document.activeElement as HTMLAnchorElement,
            );
            if (event.key === "ArrowDown") {
              event.preventDefault();
              focusItem(Math.min(at + 1, links.length - 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              if (at <= 0) document.getElementById(`${id}-q`)?.focus();
              else focusItem(at - 1);
            } else if (event.key === "Escape") {
              setQuery("");
              document.getElementById(`${id}-q`)?.focus();
            }
          }}
        >
          {hits.map((hit) => (
            <li key={hit.slug}>
              <Link href={`/${hit.slug}/`} onClick={() => setQuery("")}>
                <strong>{hit.title}</strong>
                <span className="muted"> — {hit.section}</span>
                <span className="snippet">{hit.snippet}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {query.trim() !== "" && index && hits.length === 0 && (
        <p className="muted">No pages match.</p>
      )}
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("system");

  // The theme is held in memory only; a reload returns to the system setting.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
  }, [theme]);

  const nextTheme: Record<Theme, Theme> = {
    system: "dark",
    dark: "light",
    light: "system",
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <Link href="/" className="brand">
          Tiwizi Protocol <span lang="zgh">ⵜⵉⵡⵉⵣⵉ</span>
          <span className="muted"> docs</span>
        </Link>
        <span className="badge">Private · synthetic data only</span>
        <button
          type="button"
          className="theme"
          onClick={() => setTheme(nextTheme[theme])}
        >
          Theme: {theme}
        </button>
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close menu" : "Menu"}
        </button>
      </header>
      <div className="layout">
        <nav
          id="site-nav"
          aria-label="Documentation"
          data-open={open}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <Search />
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <ul>
                {section.items.map((item) => {
                  const href = `/${item.slug}/`;
                  const current = pathname === href;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={href}
                        aria-current={current ? "page" : undefined}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </div>
      <footer>
        Tiwizi Protocol developer documentation — experimental Developer
        Preview. No public release, npm publication or production deployment
        exists. This site loads nothing from third parties and stores nothing in
        your browser.
      </footer>
    </>
  );
}
