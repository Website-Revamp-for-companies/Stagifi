// Requires playwright (devDependency). Set PW_CHROME to use an installed Chrome instead of Playwright's Chromium.
// Network/console audit of every route at mobile and desktop widths.
// usage: node audit.mjs <baseUrl> <routes.txt> <out.json> [settleMs]
import { chromium } from "@playwright/test";
import fs from "node:fs";

const [base, routesFile, out, settleArg] = process.argv.slice(2);
const settle = Number(settleArg || 6000);
const routes = fs.readFileSync(routesFile, "utf8").split("\n").map((s) => s.trim()).filter(Boolean);
const viewports = { mobile: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 3 }, desktop: { width: 1440, height: 900, deviceScaleFactor: 1 } };

const browser = await chromium.launch({ executablePath: process.env.PW_CHROME || undefined, args: ["--autoplay-policy=no-user-gesture-required"] });
const results = [];
for (const [vpName, vp] of Object.entries(viewports)) {
  for (const route of routes) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, deviceScaleFactor: vp.deviceScaleFactor });
    // Block third-party analytics/chat so numbers reflect our own payload; they're reported separately.
    await ctx.route(/googletagmanager|clarity\.ms|tawk\.to|google-analytics/, (r) => r.abort());
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    const reqs = new Map();
    cdp.on("Network.responseReceived", (e) => { const r = reqs.get(e.requestId) || {}; Object.assign(r, { url: e.response.url, type: e.type, status: e.response.status, mime: e.response.mimeType }); reqs.set(e.requestId, r); });
    cdp.on("Network.loadingFinished", (e) => { const r = reqs.get(e.requestId) || {}; r.bytes = e.encodedDataLength; reqs.set(e.requestId, r); });
    cdp.on("Network.dataReceived", (e) => { const r = reqs.get(e.requestId) || {}; r.partial = (r.partial || 0) + e.encodedDataLength; reqs.set(e.requestId, r); });
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
    page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 200)));
    await page.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; window.__lcpEl = l.getEntries().at(-1)?.element?.outerHTML?.slice(0, 160); }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    const t0 = Date.now();
    let status = 0;
    try { const resp = await page.goto(base + route, { waitUntil: "load", timeout: 60000 }); status = resp?.status() ?? 0; } catch (e) { errors.push("goto: " + e.message.slice(0, 120)); }
    const loadMs = Date.now() - t0;
    await page.waitForTimeout(settle);
    const perf = await page.evaluate(() => ({ lcp: Math.round(window.__lcp), lcpEl: window.__lcpEl, cls: +window.__cls.toFixed(4), videos: [...document.querySelectorAll("video")].map((v) => ({ src: v.currentSrc || v.querySelector("source")?.src || v.src, paused: v.paused, readyState: v.readyState, networkState: v.networkState, error: v.error?.code ?? null, preload: v.preload, autoplay: v.autoplay, muted: v.muted, mutedAttr: v.hasAttribute("muted") })), imgs: document.images.length, dom: document.getElementsByTagName("*").length })).catch(() => ({}));
    const list = [...reqs.values()].filter((r) => r.url && !r.url.startsWith("data:"));
    const bytesOf = (r) => r.bytes ?? r.partial ?? 0;
    const byType = {};
    for (const r of list) { const t = r.type || "Other"; byType[t] = byType[t] || { n: 0, bytes: 0 }; byType[t].n++; byType[t].bytes += bytesOf(r); }
    const total = list.reduce((s, r) => s + bytesOf(r), 0);
    const big = list.filter((r) => bytesOf(r) > 150_000).map((r) => ({ url: r.url.replace(base, ""), type: r.type, kb: Math.round(bytesOf(r) / 1024) })).sort((a, b) => b.kb - a.kb);
    const media = list.filter((r) => r.type === "Media").map((r) => ({ url: r.url.replace(base, ""), status: r.status, mime: r.mime, kb: Math.round(bytesOf(r) / 1024) }));
    const failed = list.filter((r) => r.status >= 400).map((r) => `${r.status} ${r.url.replace(base, "")}`);
    const rec = { vp: vpName, route, status, loadMs, requests: list.length, kb: Math.round(total / 1024), byType: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, { n: v.n, kb: Math.round(v.bytes / 1024) }])), big: big.slice(0, 12), media, failed, errors, ...perf };
    results.push(rec);
    console.log(`${vpName.padEnd(7)} ${route.padEnd(48)} ${String(status).padEnd(4)} req=${String(list.length).padEnd(4)} ${String(rec.kb).padStart(6)}KB lcp=${perf.lcp} cls=${perf.cls} err=${errors.length} fail=${failed.length}`);
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(out, JSON.stringify(results, null, 1));
