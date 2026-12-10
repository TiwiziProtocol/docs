import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = [
  "/",
  "/introduction/",
  "/architecture/",
  "/trust-model/",
  "/installation/",
  "/http-api-reference/",
  "/error-reference/",
  "/contexts-and-schemas/",
  "/web-verifier/",
  "/limitations/",
];

/** Records console errors and any request that leaves the origin. */
function watch(page: Page) {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.origin !== "http://127.0.0.1:4173" && url.protocol !== "data:")
      problems.push(`off-origin request: ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      problems.push(`HTTP ${response.status()}: ${response.url()}`);
  });
  return problems;
}

async function openMenuIfMobile(page: Page) {
  const menu = page.getByRole("button", { name: /^(Menu|Close menu)$/ });
  if (await menu.isVisible()) {
    if ((await menu.getAttribute("aria-expanded")) !== "true")
      await menu.click();
  }
}

test("home page loads with landmarks and no problems", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: /developer documentation/i }),
  ).toBeVisible();
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  expect(problems).toEqual([]);
});

test("skip link is the first tab stop and moves focus to main", async ({
  page,
}) => {
  await page.goto("/introduction/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("navigation works at this viewport (disclosure menu on mobile)", async ({
  page,
}) => {
  const problems = watch(page);
  await page.goto("/introduction/");
  const menu = page.getByRole("button", { name: /^(Menu|Close menu)$/ });
  if (await menu.isVisible()) {
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#site-nav")).toBeHidden();
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#site-nav")).toBeVisible();
  }
  await page
    .getByRole("navigation", { name: "Documentation" })
    .getByRole("link", { name: "Architecture", exact: true })
    .click();
  await expect(page).toHaveURL(/\/architecture\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Architecture",
  );
  await openMenuIfMobile(page);
  await expect(
    page
      .getByRole("navigation", { name: "Documentation" })
      .getByRole("link", { name: "Architecture", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  // Previous/next pager.
  await page.getByRole("link", { name: /Trust model →/ }).click();
  await expect(page).toHaveURL(/\/trust-model\/$/);
  expect(problems).toEqual([]);
});

test("local search finds a page by keyboard alone", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/introduction/");
  await openMenuIfMobile(page);
  const input = page.getByRole("searchbox", { name: "Search documentation" });
  await input.focus();
  await page.keyboard.type("backup");
  const results = page.getByRole("list", { name: "Search results" });
  await expect(results).toBeVisible();
  await expect(page.getByRole("status")).toContainText(/\d+ results?/);
  await page.keyboard.press("ArrowDown");
  await expect(results.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/backup-and-recovery\/$/);
  expect(problems).toEqual([]);
});

test("search finds error codes and reports no match", async ({ page }) => {
  await page.goto("/introduction/");
  await openMenuIfMobile(page);
  const input = page.getByRole("searchbox", { name: "Search documentation" });
  await input.fill("TRUSTED_PROXY_REQUIRES_ALLOWED_ORIGINS");
  await expect(
    page.getByRole("list", { name: "Search results" }).getByRole("link", {
      name: /Error reference/,
    }),
  ).toBeVisible();
  await input.fill("zzzqqqxxx");
  await expect(page.getByText("No pages match.")).toBeVisible();
});

test("theme toggle switches light and dark without storage", async ({
  page,
}) => {
  await page.goto("/introduction/");
  const background = () =>
    page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.emulateMedia({ colorScheme: "light" });
  const light = await background();
  const toggle = page.getByRole("button", { name: /^Theme:/ });
  await expect(toggle).toHaveText("Theme: system");
  await toggle.click(); // dark
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const dark = await background();
  expect(dark).not.toBe(light);
  await toggle.click(); // light
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await background()).toBe(light);
  await toggle.click(); // system
  await expect(page.locator("html")).not.toHaveAttribute("data-theme");
  const stored = await page.evaluate(() => ({
    local: localStorage.length,
    session: sessionStorage.length,
    cookie: document.cookie,
  }));
  expect(stored).toEqual({ local: 0, session: 0, cookie: "" });
});

test("system dark preference is honored", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/introduction/");
  const color = await page.evaluate(
    () => getComputedStyle(document.body).backgroundColor,
  );
  expect(color).toBe("rgb(18, 20, 23)");
});

test("no horizontal overflow on content-heavy pages", async ({ page }) => {
  for (const path of [
    "/error-reference/",
    "/http-api-reference/",
    "/contexts-and-schemas/",
  ]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
});

for (const scheme of ["light", "dark"] as const) {
  test(`axe WCAG 2.x A/AA: no violations on ${PAGES.length} pages (${scheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    for (const path of PAGES) {
      await page.goto(path);
      await openMenuIfMobile(page);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map(
          (violation) => `${path}: ${violation.id} ${violation.help}`,
        ),
      ).toEqual([]);
    }
  });
}

test("the page can be used with the keyboard: focus is always visible", async ({
  page,
}) => {
  await page.goto("/introduction/");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => {
    const style = getComputedStyle(document.activeElement as Element);
    return `${style.outlineStyle} ${style.outlineWidth}`;
  });
  expect(outline).toMatch(/solid 3px/);
});
