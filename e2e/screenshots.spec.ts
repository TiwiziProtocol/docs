import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { test, type Page } from "@playwright/test";

const OUT = join(process.cwd(), "screenshots");
const PAGES = [
  ["introduction", "/introduction/"],
  ["architecture", "/architecture/"],
  ["trust-model", "/trust-model/"],
  ["http-api-reference", "/http-api-reference/"],
  ["error-reference", "/error-reference/"],
  ["limitations", "/limitations/"],
] as const;

async function shoot(page: Page, name: string) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: join(OUT, `${name}.png`) });
}

test.beforeAll(() => mkdirSync(OUT, { recursive: true }));

test("screenshots", async ({ page }, info) => {
  const device = info.project.name; // "desktop" or "mobile"
  for (const scheme of device === "desktop"
    ? (["light", "dark"] as const)
    : (["light"] as const)) {
    await page.emulateMedia({ colorScheme: scheme });
    for (const [name, path] of PAGES) {
      await page.goto(path);
      await shoot(page, `${device}-${scheme}-${name}`);
    }
  }
  if (device === "mobile") {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/introduction/");
    await shoot(page, "mobile-dark-introduction");
    await page.getByRole("button", { name: "Menu" }).click();
    await page
      .getByRole("searchbox", { name: "Search documentation" })
      .fill("backup");
    await shoot(page, "mobile-light-menu-search");
  }
  if (device === "desktop") {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/introduction/");
    await page
      .getByRole("searchbox", { name: "Search documentation" })
      .fill("revocation");
    await shoot(page, "desktop-light-search");
  }
});
