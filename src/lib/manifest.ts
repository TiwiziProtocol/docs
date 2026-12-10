import raw from "../../content/manifest.json";

export interface NavItem {
  readonly slug: string;
  readonly title: string;
}
export interface NavSection {
  readonly title: string;
  readonly items: readonly NavItem[];
}

export const SECTIONS: readonly NavSection[] = raw.sections;

export const ALL_ITEMS: readonly (NavItem & { section: string })[] =
  SECTIONS.flatMap((section) =>
    section.items.map((item) => ({ ...item, section: section.title })),
  );

export function findItem(slug: string) {
  return ALL_ITEMS.find((item) => item.slug === slug);
}

export function neighbours(slug: string) {
  const index = ALL_ITEMS.findIndex((item) => item.slug === slug);
  return {
    previous: index > 0 ? ALL_ITEMS[index - 1] : undefined,
    next:
      index >= 0 && index < ALL_ITEMS.length - 1
        ? ALL_ITEMS[index + 1]
        : undefined,
  };
}
