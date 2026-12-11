# Stagifi V4.1: Performance Optimization Report

Branch: `perf/stagifi-v4.1-optimization` (created from `feature/stagifi-v2-redesign`). Not merged, not deployed.
Baseline: commit `5066f794` (the redesign as deployed). The audit is in [PERFORMANCE-AUDIT.md](PERFORMANCE-AUDIT.md); media details are in [docs/performance/MEDIA-OPTIMIZATION.md](docs/performance/MEDIA-OPTIMIZATION.md).

Every route, piece of content, animation, light and dark theme, breakpoint and virtual-tour feature is preserved. Next.js stays at **15.5.29** and PostCSS at **8.5.34** (override). `vercel.json` is unchanged.

## 1. Results

### Lighthouse (performance category)

How it was measured: local `next start` production build on the same machine for both columns. Lighthouse 13 default settings (mobile = simulated Moto G Power and slow 4G; desktop = `--preset=desktop`). Google Tag Manager, Clarity and Tawk were blocked in both runs so that third-party variance doesn't mask first-party changes. One run per cell. The baseline was measured at the start of the work and the "after" column on the final build, with the image optimizer cache warm. **Vercel numbers will differ**: real CDN latency, a cold image cache on first request, and third-party scripts enabled.

| Page | Form | Score before → after | LCP s | TBT ms | CLS | Lighthouse transfer KB |
|---|---|---|---|---|---|---|
| Home | mobile | 81 → **84** | 4.4 → 3.8 | 179 → 201 | 0.001 → 0.001 | 5200 → 2635 * |
| Home | desktop | 95 → **99** | 0.9 → 0.8 | 4 → 2 | 0 → 0 | 16558 → 3373 * |
| ListingIQ | mobile | 90 → **88** | 3.6 → 3.8 | 56 → 44 | 0.001 → 0.001 | 679 → 681 |
| ListingIQ | desktop | 87 → **100** | 2.4 → 0.8 | 4 → 0 | 0 → 0 | 16940 → 742 |
| Agent Hub | mobile | 74 → **98** | 11.6 → 2.1 | 91 → 45 | 0.001 → 0.001 | 2222 → 546 |
| Agent Hub | desktop | 76 → **100** | 6.4 → 0.5 | 3 → 0 | 0 → 0 | 15188 → 583 |
| Lead generation | mobile | 73 → **87** | 30.0 → 3.9 | 141 → 65 | 0.001 → 0.001 | 8471 → 760 |
| Lead generation | desktop | 75 → **99** | 10.4 → 0.9 | 3 → 0 | 0 → 0 | 27597 → 862 |
| Brokerage operations | mobile | 73 → **99** | 12.3 → 2.0 | 163 → 41 | 0.001 → 0.001 | 2402 → 547 |
| Brokerage operations | desktop | 78 → **100** | 4.4 → 0.4 | 5 → 0 | 0 → 0 | 13472 → 584 |
| Virtual staging | mobile | 97 † → **97** | 2.3 → 2.3 | 80 → 82 | 0 → 0.001 | 1300 → 896 |
| Virtual staging | desktop | 95 → **100** | 1.3 → 0.5 | 13 → 0 | 0 → 0 | 14228 → 1061 |
| 360 virtual staging | mobile | 90 → **82** ‡ | 3.4 → 3.4 | 83 → 66 | 0.009 → 0.190 ‡ | 1181 → 1191 |
| 360 virtual staging | desktop | 72 → **100** | 6.7 → 0.8 | 7 → 0 | 0.027 → 0.027 | 14211 → 1292 |
| Interactive VR simulations | mobile | 96 → **95** | 2.7 → 2.8 | 45 → 40 | 0.001 → 0.001 | 523 → 543 |
| Interactive VR simulations | desktop | 75 → **100** | 6.2 → 0.6 | 5 → 0 | 0.004 → 0.003 | 13494 → 580 |
| Product demonstrations | mobile | 73 → **99** | 13.7 → 1.6 | 133 → 65 | 0.001 → 0.001 | 3738 → 592 |
| Product demonstrations | desktop | 76 → **100** | 6.3 → 0.4 | 0 → 2 | 0 → 0 | 16670 → 639 |
| 3D immersive portfolio | mobile | 73 → **91** | 19.4 → 3.4 | 163 → 41 | 0.001 → 0.001 | 8976 → 736 |
| 3D immersive portfolio | desktop | 99 → **100** | 0.4 → 0.4 | 0 → 0 | 0 → 0 | 13480 → 764 |
| Contact | mobile | 86 → **96** | 4.1 → 2.7 | 55 → 51 | 0.001 → 0.001 | 1055 → 562 |
| Contact | desktop | 100 → **100** | 0.4 → 0.4 | 0 → 0 | 0 → 0 | 13753 → 605 |

\* Includes the hero aerial loop (about 1.2 MB on mobile, 2.7 MB on desktop), which starts only after the page `load` event and during browser idle time. Without the video, the homepage's initial transfer is about 1.2 MB on mobile and 0.6 MB on desktop.
† The first baseline run on this page scored 29 (TBT 32 s, a measurement artifact). Two re-runs gave 97, which is the figure shown.
‡ Pre-existing. The shift is inside the intro overlay (`.lux-intro-inner`, "media element lacking an explicit size"). Re-running both builds back to back gives **CLS 0.190 on the baseline too** (scores 79–82 for both). The single 0.009 baseline value came from a favourable run.

**Targets:** desktop is 99–100 on every key page (target 95+). Mobile is 90+ on 7 of 11 pages. Home (84), ListingIQ (88), lead generation (87) and 360 (82, see ‡) are below 90. Their LCP is 3.4–3.9 s under simulated slow 4G, and the remaining cost is render-blocking CSS and the LCP image (see section 5). CLS is ≤ 0.1 everywhere except the pre-existing intro shift. TBT stays at or below about 200 ms on every page (lab proxy for INP).

### Network (Playwright, every route, all scrolled to the bottom)

| | Before | After |
|---|---|---|
| Desktop page weight, average over 49 routes | 14,758 KB, about 130 requests | about 1,160 KB |
| Mobile page weight, average | 2,033 KB | about 1,005 KB |
| Mega-menu thumbnails downloaded on every desktop page | about 12.8 MB, about 40 images | 0 until a menu is opened, then about 46 px thumbnails through the optimizer |
| Route prefetches on load (desktop) | about 40 | only links that are visible (mega-menu links prefetch once opened) |
| Video bytes on demo pages before play | up to 46.8 MB requested | 0 (poster only) |
| Hero video | 1080p original, downloaded immediately | 768 px (1.2 MB) / 1280 px (2.8 MB WebM) loop, after `load` and idle |
| 3DVista tour on page load | full player plus tiles | static poster (155 KB); the player loads on click |
| Failed requests / console errors | 0 / 0 | 0 / 0 |

## 2. What changed, by phase

**Phase 1: audit** (commit already on the branch). `PERFORMANCE-AUDIT.md` and `scripts/perf/*` measurement tools.

**Phase 2: images**
- `next.config.ts`: enabled the Next.js image optimizer (it was `unoptimized: true`). WebP output only, to limit Vercel transformation count and keep cache keys low. Device sizes are 640/828/1080/1280/1920 and qualities 75/85/90.
- `src/components/Img.tsx` (new): a drop-in `<img>` that adds an optimizer `srcSet` and `sizes` and keeps the existing element, classes and CSS. Lazy and async decoding by default. Very wide ListingIQ banners (cropped with `object-fit: cover`) are served as originals, because a box-based `sizes` would blur their headline.
- Applied on home, work, solutions, services, resources, products, InsightLibrary, Experience, ServiceEnhancements, interactive galleries and the 3D architecture page. Above-the-fold images are `eager`.
- `scripts/optimize-images.mjs`: converted 34 heavy PNG/JPG originals to WebP siblings (42.4 MB → 4.5 MB; report in `scripts/reports/image-optimization.json`) and updated every reference. Tour tiles, logos and animated assets were left alone. Files that saved less than 30% were skipped.
- Before/after staging comparisons (`BeforeAfter.tsx`) keep their original files, because a q90 re-encode was larger than the sources. They are now lazy.
- The header mega-menu renders thumbnails only after a menu is first opened. Its links stay in the HTML for SEO.
- Fixes found during validation: a CSS rule `img[src*="/listingiq-banners/"]` now also matches the optimizer's encoded URL. `sizes` was corrected for the lead-generation hero and CTA, where enabling the optimizer exposed values that were too small.

**Phase 3: video**
- `HeroVideo.tsx` rewritten: a high-priority poster preload, then after `load` and idle it picks a 768 px or 1280 px WebM/MP4 rendition by viewport. It plays and pauses with visibility and tab state, and skips the video entirely when reduced motion, Save-Data or 2G is detected. Renditions are under `public/media/` with content-hashed names (`scripts/optimize-media.sh` reproduces them; SSIM figures are in MEDIA-OPTIMIZATION.md).
- `DemoVideo.tsx` (new): `preload="none"`, a poster frame, intrinsic 1912×1080 dimensions (no layout shift), and a visible fallback link if playback fails. It replaces the raw `<video>` elements on VR simulations, ServiceEnhancements and the 3D portfolio. The full-length demo is unchanged.
- Video playback failures were investigated but **not reproducible locally**: files are faststart MP4s, MIME types are correct and range requests return 206. Likely causes and checks are documented in PERFORMANCE-AUDIT.md, so they need to be re-checked on the Vercel preview.

**Phase 4: components**
- `LivePreview.tsx`: the 3DVista iframe mounts only after "Click to view". Until then a static poster shows, with an accessible `role="button"` overlay that supports keyboard activation.
- `StagingShowcase` preloads room images only when within 600 px of the viewport. `HeroShowcase` defers scene preloads until after `load`.
- Link prefetching is limited to visible links (mega-menu links prefetch once opened).

**Phase 5: animations**
- `useInView` hook (new). FadeSlider, StagingShowcase autoplay and the testimonial Swiper autoplay run only while on screen.
- `SReveal` attaches scroll and resize listeners only while its section is near the viewport.
- `Motion.tsx` marks offscreen sections with `data-offscreen`, which pauses their CSS animations (`animation-play-state`). The animations themselves are unchanged.
- The intro curtain plays on the first page view of a visit and is skipped for 30 minutes afterwards (a head script sets the class before paint, so there is no flash). Previously it replayed on every navigation, which blocked content each time.

**Phase 6: caching**
- `/media/*` (content-hashed files): `public, max-age=31536000, immutable`.
- Other public asset folders (`/images`, `/home-cards`, `/videos`, `/virtual-tour` …): `public, max-age=86400, stale-while-revalidate=604800`. Their file names aren't versioned, so they are not marked immutable.

**Phase 7: validation**: see section 3.

## 3. Validation evidence

| Check | Result |
|---|---|
| `npm ci --include=dev` | OK |
| `npm audit` | **0 vulnerabilities** |
| `npm run build` (Next 15.5.29) | OK, all 49 page routes static |
| `npx tsc --noEmit` and ESLint on `src`, `tests`, `scripts` | clean |
| Playwright e2e (`npm run test:e2e`, desktop 1440 and Pixel 7 projects) | **209 passed, 0 failed** (91 skipped = the viewport matrix, which runs in the desktop project only) |
| Covered by e2e | all 49 routes return 200 with an h1, no broken images, no failed requests, no console errors and a title. No horizontal overflow on 15 key routes at 375/390/768/1024/1440/1920. Hero poster → video, reduced motion, mega-menu lazy thumbnails, tour on click, demo video on play, dark mode before paint, intro once per visit, form API validation (contact 400 / honeypot / upload 415) |
| Visual comparison (190 screenshots, 2 themes × widths, baseline vs after) | Page heights identical except: ServiceTemplate "More Services" carousel (height follows whichever slide image has loaded: lazy-load timing, the same layout once loaded), demo pages ±1 px. The pixel differences that were inspected come from optimizer resampling, FadeSlider frame timing and the tour poster replacing a live iframe. One real regression (a ListingIQ banner crop) was found and fixed. |
| Image sharpness scan (every optimized image, 1440@1x and 390@3x) | No upscaling at 1x after fixes. On 3x phones a few images get 1280 px where 1600 px+ would be ideal (still above 2x density). |

Known and pre-existing (also present on the baseline, recorded as expected failures in `tests/e2e/pages.spec.ts`): horizontal overflow at exactly 1440 px on `/virtual-staging/`, `/360-virtual-staging/` and `/3d-architectural-visualization/`, caused by the legacy testimonial carousel arrow `xl:-right-10`. It was left unchanged so as not to alter the design.

## 4. Files

New: `src/components/Img.tsx`, `src/components/DemoVideo.tsx`, `src/lib/media.ts`, `src/lib/useInView.ts`, `public/media/*` (hero renditions and posters), 34 `.webp` siblings under `public/`, `scripts/optimize-images.mjs`, `scripts/optimize-media.sh`, `scripts/reports/image-optimization.json`, `scripts/perf/compare-screenshots.sh`, `playwright.config.ts`, `tests/e2e/*`, `docs/performance/MEDIA-OPTIMIZATION.md`, this report.

Modified: `next.config.ts` (images and headers), `package.json` and lockfile (`@playwright/test` dev dependency, `test:e2e` and `optimize:images` scripts), `.gitignore`, `src/app/layout.tsx`, `src/app/globals.css` (appended rules only, plus one selector extended), the Header, HeroVideo, LivePreview, Intro, Motion, SReveal, interactive, StagingShowcase, HeroShowcase, V2Testimonials, Experience, BeforeAfter, InsightLibrary, ServiceEnhancements, ServiceTemplate, SolutionLandingPage and ProductLandingPage components, `src/lib/site.ts`, `src/lib/experience.ts`, and the page files that reference images or videos. Original PNG/JPG/MP4 files were **not deleted**, so old URLs keep working.

## 5. Remaining bottlenecks and recommendations

1. **Mobile LCP of 3.4–3.9 s on home, ListingIQ and lead generation.** The remaining cost is the single render-blocking global CSS file (about 1,800 lines) plus the LCP image. Next step: try `experimental.inlineCss` on a preview deployment and measure. If it helps, split page-specific CSS out of `globals.css`.
2. **The 46.8 MB product demo** is now loaded only on demand, but it is still one progressive MP4. For reliable playback on slow connections, host it on a streaming service (HLS/DASH with adaptive bitrate, for example Mux, Cloudflare Stream or a YouTube/Vimeo embed) or add a 720p rendition. This was not done because it needs a hosting decision and possibly a paid service.
3. **Video playback failures reported in production** could not be reproduced locally. On the Vercel preview, check the response headers for `/videos/*.mp4` and `/media/*` (Content-Type, 206 on range requests, Content-Length) and test iOS Safari and Android Chrome.
4. **Vercel image optimization cost.** Every unique `(image, width, quality)` triple is one transformation, and the first request for each is slow (cold). Watch the usage page after the preview. If it is too costly, set `images.unoptimized: true` again; the WebP siblings and lazy loading still give most of the gain.
5. **Intro overlay CLS (0.19 on some mobile runs)**, pre-existing: give the intro logo a fixed-size box in CSS.
6. **Legacy testimonial arrow overflow at 1440 px** (pre-existing, 3 pages).
7. Swiper is still hydrated on every page that uses a carousel. A lazy client boundary would save a few KB of JS.
8. `npm run lint` lints `.next/` and the vendor 3DVista JS (about 14k findings). Add them to the ESLint ignores.

## 6. Re-running the measurements

```bash
npm ci --include=dev && npm run build
PORT=3300 npm run start &                          # or set BASE_URL to a preview deployment
BASE_URL=http://localhost:3300 npm run test:e2e    # PW_CHROME=/path/to/chrome if Playwright's browser is not installed
bash scripts/perf/lighthouse.sh http://localhost:3300 lh-out / /products/listingiq/ /contact/   # Lighthouse 13 via npx
node scripts/perf/network-audit.mjs http://localhost:3300 routes.txt network.json   # routes.txt: one path per line
node scripts/perf/screenshots.mjs http://localhost:3300 routes.txt key-routes.txt shots-after
bash scripts/perf/compare-screenshots.sh shots-before shots-after shots-diff
```
