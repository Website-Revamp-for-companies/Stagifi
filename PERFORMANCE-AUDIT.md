# Stagifi V4.1 — Performance Audit (baseline)

Baseline measured on commit `5066f794` (branch `feature/stagifi-v2-redesign`) before any optimization.
Results after the work are in [PERFORMANCE-REPORT.md](PERFORMANCE-REPORT.md).

## Method

| Item | Detail |
|---|---|
| Build | `npm run build` (Next.js 15.5.29, PostCSS 8.5.34), served with `next start` on localhost |
| Network audit | [scripts/perf/network-audit.mjs](scripts/perf/network-audit.mjs): Playwright + Chrome DevTools Protocol, cache disabled, every route at **390×844 (mobile, DPR 3)** and **1440×900 (desktop)**; load + 6 s settle; bytes are encoded (on-the-wire) sizes |
| Lighthouse | Lighthouse 13, performance category, default mobile (Moto G Power emulation, 4× CPU, slow 4G) and `--preset=desktop`, 11 key routes ([scripts/perf/lighthouse.sh](scripts/perf/lighthouse.sh)) |
| Visual baseline | 190 full-page screenshots ([scripts/perf/screenshots.mjs](scripts/perf/screenshots.mjs)): all routes at 390/1440 px, 15 key routes at 375/768/1024/1920 px, and key routes in dark mode |
| Third parties | Google Analytics, Microsoft Clarity and Tawk.to are blocked in every measurement so numbers reflect the site itself; they load after interactive / on idle and were not changed |
| Raw data | [docs/performance/baseline-network.json](docs/performance/baseline-network.json) |

Caveat: localhost has no network latency or CDN, so absolute load times are optimistic; Lighthouse's simulated throttling is the better guide to real mobile behaviour. Transfer sizes and request counts are exact.

## Headline findings

1. **Every desktop page downloaded ~13.4 MB.** The header mega menu rendered ~40 thumbnails (displayed at 46×46 px) from full-size sources while the menu was closed — including `images/site/er2.png` (5.0 MB), `er1.png` (3.0 MB) and `solution-graphics/brokerage-operations.png` (1.9 MB). `loading="lazy"` did not help: the hidden panel sits at the top of the page. Even `/privacy-policy/` moved 13,475 KB in 130 requests on desktop vs 497 KB on mobile.
2. **~40 route prefetches on every desktop page.** All mega-menu `<Link>`s were in a `visibility:hidden` panel that IntersectionObserver still reports as visible, so Next.js prefetched every menu route (~200 KB of RSC payloads) on each page.
3. **Next.js image optimization was disabled globally** (`images: { unoptimized: true }`). Product and solution pages already used `<Image sizes=…>`, but shipped the raw 1.1–2.7 MB PNG originals to phones. Mobile LCP: lead generation **30.0 s**, 3D & immersive portfolio 19.4 s, product demonstrations 13.7 s, brokerage operations 12.3 s, Agent Hub 11.6 s.
4. **The home hero video downloaded in full during the initial load**: `chicago-aerial.webm` (3.9 MB) started with the page on phones and desktops alike, competing with the poster/LCP. There was no lighter phone rendition. The same video sat behind the Place an Order and Book a Demo heroes (5.3 MB and 7.8 MB mobile page weight).
5. **Oversized images**: 34 PNG/JPEG sources totalling 42.4 MB (screenshots and renders saved as PNG, up to 2,496 px wide). Mid-size WebP photos (about*.webp, case-study images; 1,800–2,400 px, 280–500 KB) were served at full size into card slots on phones.
6. **The virtual tour booted before interaction.** `LivePreview` rendered the 3DVista iframe (`loading="lazy"`), so scrolling near it started the ~1 MB player and panorama tiles even though it was covered by a "Click to view" overlay.
7. **Intro overlay on every full page load.** The branded intro covers the page for ~2.1 s and the S-reveal completes at ~4 s, on every direct visit, refresh or new tab — not just the first.
8. **Off-screen work**: `StagingShowcase` preloaded every room image at hydration (it is far below the fold on the home page); its autoplay timer, the staging-page hero `FadeSlider`, and the testimonial Swiper kept running off-screen; 20 infinite CSS animations (marquees, orbs, shimmer, showcase loops) ran regardless of visibility; each `SReveal` section (≈8 per page) measured itself with `getBoundingClientRect` on every scroll frame for the whole page.
9. **Caching**: every public asset was served `Cache-Control: public, max-age=0` (Vercel's default for `/public`), so repeat visits revalidate every image, video and tour tile. File names are not versioned, so immutable caching was not safe to add for existing files.

## Network (all routes)

Averages: mobile **2,033 KB**, desktop **14,758 KB** per page load. Median mobile 1,390 KB.

| Route | Mobile KB | Mobile req | Desktop KB | Desktop req | Desktop prefetch fetches |
|---|---:|---:|---:|---:|---:|
| / | 5,556 | 60 | 17,774 | 149 | 40 |
| /360-virtual-staging/ | 821 | 48 | 14,208 | 146 | 40 |
| /3d-architectural-visualization/ | 3,090 | 88 | 19,171 | 210 | 40 |
| /about/ | 1,390 | 37 | 14,082 | 130 | 40 |
| /about-us/ | 1,390 | 37 | 14,082 | 130 | 40 |
| /contact-us/ | 1,053 | 34 | 13,750 | 129 | 40 |
| /custom-software-development/ | 644 | 42 | 14,397 | 135 | 40 |
| /decluttering/ | 1,702 | 70 | 14,629 | 156 | 40 |
| /digital-marketing/ | 609 | 41 | 14,369 | 135 | 40 |
| /graphic-design/ | 631 | 44 | 14,368 | 135 | 40 |
| /help_support/ | 499 | 34 | 13,470 | 128 | 40 |
| /idx/ | 596 | 42 | 14,338 | 134 | 40 |
| /interactive-vr-simulations/ | 520 | 36 | 13,491 | 130 | 40 |
| /place-an-order/ | 5,345 | 52 | 18,292 | 146 | 40 |
| /privacy-policy/ | 497 | 34 | 13,475 | 130 | 41 |
| /products/ | 778 | 38 | 13,555 | 131 | 40 |
| /products/agent-hub/ | 2,220 | 36 | 15,185 | 129 | 40 |
| /products/listingiq/ | 677 | 36 | 16,937 | 131 | 40 |
| /resources/ | 1,203 | 43 | 13,470 | 128 | 40 |
| /resources/ai-or-custom-staging/ | 1,399 | 49 | 13,471 | 128 | 40 |
| /resources/connected-daily-workflow/ | 1,421 | 56 | 13,471 | 128 | 40 |
| /resources/dormant-leads/ | 1,414 | 55 | 13,470 | 128 | 40 |
| /resources/people-in-control-of-ai/ | 1,427 | 57 | 13,471 | 128 | 40 |
| /resources/prepare-photos-for-staging/ | 1,409 | 53 | 13,475 | 129 | 41 |
| /resources/product-demonstrations/ | 1,435 | 59 | 13,475 | 129 | 41 |
| /services/ | 4,460 | 48 | 13,584 | 133 | 40 |
| /solutions/ | 1,041 | 40 | 13,734 | 128 | 40 |
| /solutions/ai-automation/ | 2,307 | 36 | 15,274 | 129 | 40 |
| /solutions/brokerage-operations/ | 2,400 | 36 | 13,469 | 128 | 40 |
| /solutions/immersive-experiences/ | 3,062 | 36 | 16,028 | 129 | 40 |
| /solutions/lead-generation/ | 7,357 | 39 | 24,856 | 133 | 40 |
| /solutions/property-marketing/ | 2,672 | 37 | 15,630 | 129 | 40 |
| /terms-conditions/ | 497 | 34 | 13,474 | 130 | 41 |
| /video-editing/ | 634 | 44 | 14,373 | 135 | 40 |
| /virtual-renovation/ | 2,066 | 62 | 14,993 | 148 | 40 |
| /virtual-staging/ | 1,298 | 70 | 14,225 | 156 | 40 |
| /virtual-staging-case-study-fairfield-chicago/ | 825 | 47 | 13,467 | 126 | 40 |
| /virtual-staging-decluttering/ | 719 | 48 | 13,646 | 134 | 40 |
| /work/ | 4,737 | 49 | 13,583 | 133 | 40 |
| /work/3d-immersive-portfolio/ | 8,974 | 52 | 13,477 | 129 | 40 |
| /work/case-studies/ | 1,637 | 48 | 13,490 | 129 | 40 |
| /work/fairfield-avenue-chicago/ | 825 | 48 | 13,466 | 126 | 40 |
| /work/product-demonstrations/ | 3,736 | 47 | 16,667 | 130 | 40 |
| /work/spacematch/ | 543 | 39 | 13,509 | 132 | 41 |
| /work/sunnyside-avenue-chicago/ | 842 | 48 | 13,467 | 126 | 40 |
| /work/trumbull-avenue-chicago/ | 1,041 | 48 | 13,467 | 126 | 40 |
| /work/virtual-staging-portfolio/ | 1,408 | 69 | 14,237 | 149 | 40 |
| /book-a-demo/ | 7,777 | 49 | 23,378 | 144 | 40 |
| /contact/ | 1,053 | 34 | 13,750 | 129 | 40 |

Largest single downloads (mobile): `hero/chicago-aerial.webm` 3,915 KB (home, place-an-order, book-a-demo); `images/site/er1.png` 3,047 KB (services, work); `er2.png` 5,049 KB (3D portfolio); `listingiq-hero-home.png` 2,612 KB; `listingiq-screens/*-private.png` 1.1–1.5 MB each.

## Lighthouse (baseline)

| Route | Form factor | Score | FCP | LCP | TBT | CLS | Total bytes (KB) |
|---|---|---:|---:|---:|---:|---:|---:|
| home | mobile | 81 | 1.8 s | 4.4 s | 180 ms | 0.001 | 5,200 |
| home | desktop | 95 | 0.4 s | 0.9 s | 0 ms | 0 | 16,558 |
| products/listingiq | mobile | 90 | 1.5 s | 3.6 s | 60 ms | 0.001 | 679 |
| products/listingiq | desktop | 87 | 0.4 s | 2.4 s | 0 ms | 0 | 16,940 |
| products/agent-hub | mobile | 74 | 1.7 s | 11.6 s | 90 ms | 0.001 | 2,222 |
| products/agent-hub | desktop | 76 | 0.4 s | 6.4 s | 0 ms | 0 | 15,188 |
| solutions/lead-generation | mobile | 73 | 1.5 s | 30.0 s | 140 ms | 0.001 | 8,471 |
| solutions/lead-generation | desktop | 75 | 0.4 s | 10.4 s | 0 ms | 0 | 27,597 |
| solutions/brokerage-operations | mobile | 73 | 1.5 s | 12.3 s | 160 ms | 0.001 | 2,402 |
| solutions/brokerage-operations | desktop | 78 | 0.4 s | 4.4 s | 10 ms | 0 | 13,472 |
| virtual-staging | mobile | 97 * | 1.8 s | 2.3 s | 80 ms | 0.001 | 1,301 |
| virtual-staging | desktop | 95 | 0.4 s | 1.3 s | 10 ms | 0 | 14,228 |
| 360-virtual-staging | mobile | 90 | 1.8 s | 3.4 s | 80 ms | 0.009 | 1,181 |
| 360-virtual-staging | desktop | 72 | 0.4 s | 6.7 s | 10 ms | 0.027 | 14,211 |
| interactive-vr-simulations | mobile | 96 | 1.5 s | 2.7 s | 40 ms | 0.001 | 523 |
| interactive-vr-simulations | desktop | 75 | 0.4 s | 6.2 s | 10 ms | 0.004 | 13,494 |
| work/product-demonstrations | mobile | 73 | 1.5 s | 13.7 s | 130 ms | 0.001 | 3,738 |
| work/product-demonstrations | desktop | 76 | 0.4 s | 6.3 s | 0 ms | 0 | 16,670 |
| work/3d-immersive-portfolio | mobile | 73 | 1.5 s | 19.4 s | 160 ms | 0.001 | 8,976 |
| work/3d-immersive-portfolio | desktop | 99 | 0.4 s | 0.4 s | 0 ms | 0 | 13,480 |
| contact | mobile | 86 | 1.5 s | 4.1 s | 50 ms | 0.001 | 1,055 |
| contact | desktop | 100 | 0.4 s | 0.4 s | 0 ms | 0 | 13,753 |

\* The first mobile run of `/virtual-staging/` scored 29 with 32 s TBT. It could not be reproduced: a long-animation-frame profile at 4× CPU showed 1.3 s of long frames in total, and two re-runs scored 97 (TBT 80–90 ms). It is recorded as a measurement artifact (host contention); the re-run is used as the baseline. Final comparisons use repeated runs for this reason.

Desktop LCP is low on many pages only because the LCP element is text, while the mega-menu images keep downloading behind it; desktop "total bytes" shows the real cost.

## Render-blocking resources, CSS, fonts, JavaScript

- **CSS**: 8 stylesheets, ~43 KB gzipped in the largest (`globals.css` + Tailwind, 228 KB raw); Lighthouse estimates 0.5–0.9 s of render-blocking on mobile and ~40 KB unused CSS per page. All are same-origin, cacheable, hashed.
- **Fonts**: Inter via `next/font` (self-hosted, `display: swap`, preloaded). Roboto via `@fontsource` (400–800) uses `unicode-range`, so only the Latin subset of weights actually used is fetched (~145–167 KB of fonts per page in total). Outfit (`next/font`) is scoped to the staging studio.
- **JavaScript**: shared first-load JS 103 KB; home 156 KB; 28 client components. Script evaluation ~0.8 s on mobile Lighthouse home (mostly framework + hydration). Bundle size was not the bottleneck; bytes were images and video.
- **Third-party**: GA and Clarity load `afterInteractive`, Tawk `lazyOnload` (not changed).
- **Prefetching**: see finding 2. Body links prefetch normally (Next.js schedules these at idle priority).

## Video

| Asset | Size | Codec | Layout | Used on |
|---|---:|---|---|---|
| `videos/Pharma_Demo_Stagifi_2_c3enmu.mp4` | 46.8 MB, 4:13 | H.264 High 1912×1080 30 fps, 1.34 Mbps + AAC 128 kbps | `ftyp moov free mdat` (faststart) | interactive VR simulations (`preload="metadata"`), VR service enhancements (`preload="metadata"`), 3D portfolio (`preload="none"`, no poster: a black box) |
| `hero/chicago-aerial.webm` | 4.0 MB, 23.6 s | VP9 1280×720 | — | hero loop (home, place an order, book a demo) |
| `hero/chicago-aerial.mp4` | 4.3 MB | H.264 High 1280×720, 1.45 Mbps | faststart | fallback source |

- HTTP: `206 Partial Content` with `Accept-Ranges: bytes` and correct `video/mp4` / `video/webm` MIME types for range requests; `Cache-Control: public, max-age=0`.
- Autoplay: the hero video had `autoPlay muted playsInline` and React rendered the `muted` attribute; it played in Chromium at both widths.
- **Playback failures could not be reproduced locally** in Chrome against the production build: both files are faststart, codecs are universally supported (H.264 High/AAC; VP9 with an H.264 fallback), range requests work. No deployed URL was available to test Vercel's responses directly. Likely real-world causes, all addressed in the report: (a) the 46.8 MB demo had no poster on the 3D portfolio page, so it looked like a dead black box until played; (b) with `preload="metadata"` on slow mobile connections playback begins only after enough of a 1.48 Mbps stream buffers; (c) the hero loop stays on its poster by design for visitors with reduced motion (including Windows with "animation effects" off) and when iOS Low Power Mode refuses autoplay — previously with no defined fallback; (d) the hero video competed with page resources on load.
- No carousels contain video, so there were no inactive carousel videos to defer.

## Client components and hydration

28 `"use client"` components. Most are genuinely interactive (forms, header, theme, carousels, sliders, showcase). Static pages are already server components; content is server-rendered (SEO preserved). Notable costs: `HeroShowcase` (above the fold, preloads 13 scene images at hydration), `StagingShowcase` (preloads all room images at hydration), Swiper (testimonials, below the fold), `SReveal` (scroll handlers per section).

## Animations

- 20 infinite CSS animations. Most animate `transform`/`opacity` (compositor-friendly); a few animate paint properties (`box-shadow` ping, `background-position` shimmer, `object-position` screenshot focus) and ran even when off-screen.
- Reduced motion is respected (intro hidden, reveal overlays skipped, video paused, carousels static).
- CLS was ≤ 0.027 everywhere, so layout stability was already good.

## Virtual tour and caching

- One 3DVista tour (16,664 JPEG tiles, 192 MB on disk) loaded as multires cube tiles; the player already fetches tiles progressively by zoom level, so tiles were left untouched.
- Tour entry files carry `?v=` query versions; tiles do not.
- No `headers()` were configured; everything in `/public` was `max-age=0`.
