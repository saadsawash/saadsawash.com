import { expect, type Page, test } from "@playwright/test";

/** Collects console warnings and errors (including React hydration warnings) for a page. */
function trackConsole(page: Page) {
  const problems: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "warning" || msg.type() === "error") problems.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  return problems;
}

test.describe("Homepage", () => {
  test("loads with no console warnings or errors", async ({ page }) => {
    const problems = trackConsole(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Web apps, platforms and dashboards for growing businesses.",
    );
    // Wait for hydration: the live clock replaces the server placeholder.
    await expect(page.getByRole("time").first()).toHaveText(/^\d{2}:\d{2}$/);
    expect(problems).toEqual([]);
  });

  test("has the right title, description and canonical URL", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Saad Sawash · Web apps, platforms and dashboards for growing businesses");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /web apps, platforms/i);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://saadsawash.com");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /^https:\/\/saadsawash\.com\/opengraph-image\.png/,
    );
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /Saad Sawash/);
  });

  test("shows every section in order", async ({ page }) => {
    await page.goto("/");
    const headings = page.getByRole("heading", { level: 2 });
    await expect(headings).toHaveText([
      "Selected client projects",
      "How a project runs with me",
      "What people I've worked with say",
      "Have something to build? Tell me about it.",
    ]);
  });

  test("the contact call to action opens an email with a subject", async ({ page }) => {
    await page.goto("/");
    const cta = page.locator("#contact").getByRole("link", { name: "Start a project" });
    await expect(cta).toHaveAttribute("href", "mailto:saad@saadsawash.com?subject=New%20project");
  });

  test("the skip link moves focus to the main content", async ({ page, isMobile }) => {
    test.skip(isMobile, "Keyboard navigation is a desktop concern.");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("section navigation scrolls to the section", async ({ page, isMobile }) => {
    test.skip(isMobile, "Section links are hidden on small screens.");
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "How I work" }).click();
    await expect(page).toHaveURL(/#how-i-work$/);
    await expect(page.locator("#how-i-work")).toBeInViewport();
  });

  test("on phones the nav collapses but the call to action stays", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile layout only.");
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
    await expect(page.getByRole("banner").getByRole("link", { name: "Start a project" })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, "page must not scroll sideways").toBe(false);
  });
});

test.describe("Search engines", () => {
  test("the homepage describes Saad as a schema.org Person", async ({ page }) => {
    await page.goto("/");
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(raw ?? "{}");
    expect(data).toMatchObject({
      "@type": "Person",
      name: "Saad Sawash",
      url: "https://saadsawash.com",
      sameAs: ["https://www.linkedin.com/in/saadsawash/"],
    });
  });
});

test.describe("Security headers", () => {
  test("every page sends the security headers", async ({ request }) => {
    for (const path of ["/", "/robots.txt", "/no-such-page"]) {
      const headers = (await request.get(path)).headers();
      expect(headers["content-security-policy"], path).toContain("frame-ancestors 'none'");
      expect(headers["x-content-type-options"], path).toBe("nosniff");
      expect(headers["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
      expect(headers["permissions-policy"], path).toContain("camera=()");
    }
  });
});

test.describe("Not found page", () => {
  test("unknown URLs get a branded 404 with a way home", async ({ page }) => {
    const problems = trackConsole(page);
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Page not found · Saad Sawash");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist.");
    await page.getByRole("link", { name: "Go to the homepage" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Web apps, platforms and dashboards for growing businesses.",
    );
    // The 404 is not the expected-resource kind of error; only count other problems.
    expect(problems.filter((p) => !p.includes("404"))).toEqual([]);
  });
});

test.describe("Site files", () => {
  for (const path of ["/robots.txt", "/sitemap.xml", "/icon.svg", "/apple-icon.png", "/favicon.ico", "/opengraph-image.png"]) {
    test(`${path} is served`, async ({ request }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
    });
  }
});
