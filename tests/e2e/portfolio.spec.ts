import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("FARREL.DEV end-to-end verification", () => {
  test("redirects root / based on Accept-Language and serves EN/ID without horizontal overflow", async ({
    page,
    request,
  }) => {
    const enRedirect = await request.get("/", { maxRedirects: 0 });
    expect(enRedirect.status()).toBe(307);
    expect(enRedirect.headers()["location"]).toBe("/en");

    const idRedirect = await request.get("/", {
      maxRedirects: 0,
      headers: { "accept-language": "id-ID,id;q=0.9" },
    });
    expect(idRedirect.status()).toBe(307);
    expect(idRedirect.headers()["location"]).toBe("/id");

    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "SOFTWARE DEVELOPER",
    );

    const overflowEn = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowEn).toBe(false);

    await page.goto("/id");
    await expect(
      page.locator("#projects").getByText("Karya Pilihan"),
    ).toBeVisible();

    const overflowId = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflowId).toBe(false);
  });

  test("switches language while preserving path and hash", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/en#projects");

    if (isMobile) {
      await page.getByRole("button", { name: "Open navigation menu" }).click();
    }

    await page
      .getByRole("link", { name: "Switch language to Indonesian" })
      .click();

    await expect(page).toHaveURL(/\/id#projects$/);
    await expect(
      page.locator("#projects").getByText("Karya Pilihan"),
    ).toBeVisible();
  });

  test("persists theme toggle selection across reloads", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/en");

    if (isMobile) {
      await page.getByRole("button", { name: "Open navigation menu" }).click();
    }

    const themeButton = page.getByRole("button", {
      name: /Change color theme/i,
    });
    await themeButton.click();
    await themeButton.click();

    const hadDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    );

    await page.reload();
    const stillDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    );
    expect(stillDark).toBe(hadDark);
  });

  test("navigates project case studies with wrap-around links and returns HTTP 404 for unknown slugs", async ({
    page,
    request,
  }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: /FlowERP-AI/i }).first().click();

    await expect(page).toHaveURL(/\/en\/projects\/flowerp-ai$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "FlowERP-AI" }),
    ).toBeVisible();

    await page
      .getByRole("link", { name: /Previous Project.*Booking Lapangan Olahraga/i })
      .click();
    await expect(page).toHaveURL(/\/en\/projects\/booking-lapangan-olahraga$/);

    const unknownEn = await request.get("/en/projects/unknown-slug");
    expect(unknownEn.status()).toBe(404);

    const unknownId = await request.get("/id/projects/tidak-ada");
    expect(unknownId.status()).toBe(404);

    await page.goto("/id/projects/tidak-ada");
    await expect(
      page.getByRole("heading", { level: 1, name: "Halaman tidak ditemukan." }),
    ).toBeVisible();
  });

  test("validates and submits the contact form cleanly", async ({ page }) => {
    await page.goto("/en#contact");

    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();

    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.getByLabel("Name").fill("Sari Founder");
    await page.getByLabel("Email").fill("sari@startup.id");
    await page.getByLabel("Subject").fill("Product collaboration");
    await page
      .getByLabel("Message")
      .fill("Interested in discussing a Next.js and AI integration project.");

    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByText("Message sent")).toBeVisible();
  });

  test("keeps content visible under reduced motion preference", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");

    const hero = page.getByRole("heading", { level: 1 });
    await expect(hero).toBeVisible();
    const opacity = await hero.evaluate((el) =>
      Number.parseFloat(window.getComputedStyle(el).opacity),
    );
    expect(opacity).toBe(1);
  });

  test("exposes valid sitemap.xml, robots.txt, and security headers", async ({
    request,
  }) => {
    const home = await request.get("/en");
    expect(home.status()).toBe(200);
    expect(home.headers()["x-content-type-options"]).toBe("nosniff");
    expect(home.headers()["x-frame-options"]).toBe("DENY");
    expect(home.headers()["referrer-policy"]).toBe(
      "strict-origin-when-cross-origin",
    );
    expect(home.headers()["content-security-policy"]).toContain(
      "default-src 'self'",
    );

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapXml = await sitemap.text();
    expect(sitemapXml).toContain("/en/projects/flowerp-ai");
    expect(sitemapXml).toContain("/id/projects/booking-lapangan-olahraga");

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    const robotsTxt = await robots.text();
    expect(robotsTxt).toContain("Disallow: /api/");
    expect(robotsTxt).toContain("sitemap.xml");
  });

  test("passes automated WCAG accessibility audit with zero critical or serious violations", async ({
    page,
  }) => {
    for (const route of ["/en", "/id", "/en/projects/flowerp-ai"]) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();

      const severe = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );
      expect(
        severe,
        `Accessibility violations on ${route}: ${JSON.stringify(severe, null, 2)}`,
      ).toEqual([]);
    }
  });
});
