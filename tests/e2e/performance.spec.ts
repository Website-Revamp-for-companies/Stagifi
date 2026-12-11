import { expect, test, type Page } from "@playwright/test";

/**
 * Guards for the performance work in PERFORMANCE-REPORT.md: media that must not load up front,
 * deferred features that must still work once asked for, and the theme / intro behaviour.
 */
const THIRD_PARTY = /googletagmanager|google-analytics|clarity\.ms|tawk\.to/;
test.beforeEach(async ({ page }) => { await page.route(THIRD_PARTY, (r) => r.abort()); });

function track(page: Page) {
  const urls: string[] = [];
  page.on("request", (r) => urls.push(r.url()));
  return urls;
}

test("home: hero poster first, aerial loop attached after load and playing", async ({ page }, info) => {
  const urls = track(page);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const video = page.locator(".lux-video video");
  await expect(video).toHaveAttribute("poster", /\/media\/chicago-aerial-poster\.[0-9a-f]{8}\.webp$/);
  await page.waitForLoadState("load");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentSrc), { timeout: 15_000 }).toMatch(info.project.name === "mobile" ? /chicago-aerial-768/ : /chicago-aerial-1280/);
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.readyState >= 2), { timeout: 15_000 }).toBe(true);
  // The original unversioned 4 MB loop is no longer requested.
  expect(urls.some((u) => u.includes("/hero/chicago-aerial."))).toBe(false);
});

test("home: hero stays on the poster with reduced motion", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.route(THIRD_PARTY, (r) => r.abort());
  const urls = track(page);
  await page.goto("/", { waitUntil: "load" });
  await page.waitForTimeout(3000);
  expect(urls.filter((u) => /\.(webm|mp4)/.test(u))).toEqual([]);
  await ctx.close();
});

test("desktop header: mega-menu images and prefetches wait until a menu is opened", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "the mega menu is desktop-only");
  const urls = track(page);
  await page.goto("/privacy-policy/", { waitUntil: "load" });
  await page.waitForTimeout(2500);
  expect(await page.locator(".v2-mega-thumb img").count()).toBe(0);
  expect(urls.filter((u) => /\.(png|jpe?g)$|_next\/image/.test(u) && /er[12]|brokerage-operations/.test(u))).toEqual([]);
  const trigger = page.locator(".v2-mega-trigger").first();
  await trigger.hover();
  const panel = page.locator(".v2-mega.is-open");
  await expect(panel).toBeVisible();
  const thumbs = panel.locator(".v2-mega-thumb img");
  await expect(thumbs.first()).toBeVisible();
  await expect.poll(() => thumbs.evaluateAll((imgs) => imgs.every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))).toBe(true);
  // Thumbnails are small optimized files, not full-size sources.
  expect(await thumbs.first().getAttribute("src")).toContain("/_next/image");
});

test("virtual tour: player loads only after 'Click to view'", async ({ page }) => {
  const urls = track(page);
  await page.goto("/3d-architectural-visualization/", { waitUntil: "load" });
  const preview = page.getByRole("button", { name: /open the interactive tour/i });
  await preview.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(1500);
  expect(urls.some((u) => u.includes("/virtual-tour/"))).toBe(false);
  await preview.click();
  const frame = page.frameLocator('iframe[src*="/virtual-tour/"]');
  await expect(frame.locator("#viewer")).toBeAttached({ timeout: 20_000 });
  await expect.poll(() => urls.some((u) => u.includes("/virtual-tour/3882-s-martin-luther-king-drive/media/")), { timeout: 30_000 }).toBe(true);
});

for (const route of ["/interactive-vr-simulations/", "/work/3d-immersive-portfolio/"]) {
  test(`${route}: demo video waits for play, then streams`, async ({ page }) => {
    const urls = track(page);
    await page.goto(route, { waitUntil: "load" });
    const video = page.locator("video[aria-label]").first();
    await video.scrollIntoViewIfNeeded();
    await expect(video).toHaveAttribute("preload", "none");
    await expect(video).toHaveAttribute("poster", /pharma-demo-poster/);
    await page.waitForTimeout(1500);
    expect(urls.some((u) => u.includes("Pharma_Demo"))).toBe(false);
    await video.evaluate((v: HTMLVideoElement) => { v.muted = true; return v.play(); });
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState >= 2 && v.currentTime > 0), { timeout: 20_000 }).toBe(true);
  });
}

test("theme: dark mode applies before paint and persists", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  const toggle = page.locator("header").getByRole("button", { name: /theme|dark|light/i }).first();
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await toggle.click();
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  expect(after).not.toBe(before);
  await page.reload({ waitUntil: "domcontentloaded" });
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(after);
});

test("intro plays on the first load of a visit and is skipped on the next", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".lux-intro")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.classList.contains("intro-skip"))).toBe(false);
  await page.goto("/about/", { waitUntil: "domcontentloaded" });
  expect(await page.evaluate(() => document.documentElement.classList.contains("intro-skip"))).toBe(true);
  await expect(page.locator(".lux-intro")).toBeHidden();
});

test.describe("form APIs validate input", () => {
  test("contact: missing fields are rejected", async ({ request }) => {
    const r = await request.post("/api/contact/", { data: { name: "" } });
    expect(r.status()).toBe(400);
  });
  test("contact: honeypot submissions are swallowed", async ({ request }) => {
    const r = await request.post("/api/contact/", { data: { website: "spam", name: "x", email: "x@example.com" } });
    expect(r.status()).toBe(200);
  });
  test("virtual staging: unsupported file types are rejected", async ({ request }) => {
    const r = await request.post("/api/virtual-staging/", { multipart: { image: { name: "a.txt", mimeType: "text/plain", buffer: Buffer.from("x") } } });
    expect(r.status()).toBe(415);
  });
});
