import { expect, test, type Page } from "@playwright/test";
import { KEY_ROUTES, ROUTES } from "./routes";

/** Third-party scripts (analytics, chat) are blocked so results depend only on this site. */
const THIRD_PARTY = /googletagmanager|google-analytics|clarity\.ms|tawk\.to/;

async function open(page: Page, route: string) {
  const errors: string[] = [];
  const failed: string[] = [];
  await page.route(THIRD_PARTY, (r) => r.abort());
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const text = m.text();
    // Blocked third-party requests show up as generic load failures.
    if (/Failed to load resource: net::ERR_FAILED/.test(text)) return;
    errors.push(text);
  });
  page.on("response", (r) => {
    if (r.status() >= 400 && new URL(r.url()).origin === new URL(page.url() || r.url()).origin) failed.push(`${r.status()} ${r.url()}`);
  });
  const response = await page.goto(route, { waitUntil: "load" });
  return { response, errors, failed };
}

/**
 * Scrolls through the page so lazy images load, then returns images that failed: any image in the
 * page's horizontal bounds that did not finish loading, or finished without pixels.
 * (Scrolling is instant: the site uses `scroll-behavior: smooth`, which would swallow quick jumps.)
 */
async function brokenImages(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForLoadState("networkidle").catch(() => {});
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    return [...document.images]
      .filter((img) => { const r = img.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.right > 0 && r.left < vw && getComputedStyle(img).visibility !== "hidden"; })
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src);
  });
}

for (const route of ROUTES) {
  test(`renders ${route} without errors, broken images or failed requests`, async ({ page }) => {
    const { response, errors, failed } = await open(page, route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    // Poll: the header logo swaps to its animated version when the intro ends, so an image can be
    // legitimately mid-load at the instant of the first check. A broken image stays broken.
    await expect.poll(() => brokenImages(page), { timeout: 8_000 }).toEqual([]);
    expect(failed).toEqual([]);
    expect(errors).toEqual([]);
    // Metadata is preserved.
    expect(await page.title()).not.toBe("");
  });
}

/**
 * Pre-existing (present on the baseline build too, not caused by the performance work):
 * the legacy testimonial carousel places its "next" arrow at `xl:-right-10`, 20 px past the
 * viewport at widths around 1280–1600 px. Marked as expected failures so a fix is noticed.
 */
const KNOWN_OVERFLOW = new Set(["/virtual-staging/@1440", "/360-virtual-staging/@1440", "/3d-architectural-visualization/@1440"]);

test.describe("responsive layout", () => {
  for (const width of [375, 390, 768, 1024, 1440, 1920]) {
    for (const route of KEY_ROUTES) {
      test(`${route} has no horizontal overflow at ${width}px`, async ({ page }, info) => {
        test.skip(info.project.name !== "desktop", "widths are set explicitly; run once");
        test.fail(KNOWN_OVERFLOW.has(`${route}@${width}`), "pre-existing: legacy testimonial arrow overflows by 20 px");
        await page.setViewportSize({ width, height: 900 });
        await open(page, route);
        // Carousels lay their slides out in a row until they initialise, so allow a few seconds to settle.
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), { timeout: 5000 }).toBeLessThanOrEqual(1);
      });
    }
  }
});
