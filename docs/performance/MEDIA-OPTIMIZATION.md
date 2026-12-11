# Media optimization report

Part of the V4.1 performance work; see [PERFORMANCE-REPORT.md](../../PERFORMANCE-REPORT.md).

## Summary

| Area | Before | After | Change |
|---|---:|---:|---:|
| 34 oversized PNG/JPEG sources (replaced by WebP siblings) | 42,421 KB | 4,534 KB | −89% |
| Hero loop, phones (now a dedicated 768 px rendition, VP9) | 3,915 KB, during initial load | 1,217 KB, after load + idle | −69%, deferred |
| Hero loop, desktop (VP9) | 3,915 KB file, streaming during initial load (3,268 KB in the audit window) | 2,746 KB file, after load + idle (2,522 KB in the window) | −30% file, deferred |
| Hero loop H.264 fallback, desktop / phone | 4,191 KB | 3,219 KB / 1,525 KB | −23% / −64% |
| Hero poster | 146 KB JPEG | 116 KB WebP, preloaded high priority | −20% |
| Product demo video (46.8 MB) on page load | metadata fetched on 2 pages; black box with no poster on a third | 0 bytes until play; 12 KB poster everywhere | — |
| Virtual tour on pages with a preview | ~1 MB player + tiles fetched when scrolled near | 152 KB still image; player loads on click | — |
| Header mega-menu thumbnails (desktop, every page) | ~12.8 MB of full-size images | 0 until a menu is opened; then 48/96 px optimized files | −100% on load |

All originals are kept in the repository as masters. Nothing in `public/virtual-tour/` was modified.

## Images

### Method

- `scripts/optimize-images.mjs` (sharp, from Next.js) writes a `.webp` next to each PNG/JPEG over 200 KB outside the virtual tour. Images wider than 2,400 px are scaled to 2,400 px (next/image derives smaller widths on request).
- Product screenshots and UI graphics (`listingiq-screens/`, `product-graphics/`, `solution-graphics/`, ListingIQ banners) use quality 90; photos and renders use 84. Alpha channels are kept at full quality.
- A WebP is discarded unless it is at least 30% smaller, and PNG/JPEG pairs that share a name are skipped (they would map to the same file). Skipped: `LivingRoomCam21.jpg` (13% saving), `gallery/download-4` and `download-6` (name collisions).
- References were switched only where every file with that name has a WebP sibling, or by exact path; every literal path was checked to exist and the regression suite checks every page for failed requests and broken images.
- Quality was checked visually at 1:1 on the most aggressive conversion (ListingIQ overview screenshot, 1,482 KB → 46 KB): text and UI edges are indistinguishable from the PNG.
- Animated images (`stagifi-logo-animated.webp`) and logos were not converted.
- Before/after staging sliders were deliberately **not** passed through the optimizer: those sources are small, already-compressed WebPs (avg. 41 KB) that a quality-90 re-encode made ~15% larger. They are served as originals, lazily.

### Responsive delivery

- `next/image` optimization is enabled (`next.config.ts`): WebP output, widths 640/828/1080/1280/1920 plus 48/96/256/384 for small images, qualities 75/85/90, 31-day cache. The set is intentionally small to bound the number of distinct transformations Vercel performs.
- `src/components/Img.tsx` gives plain `<img>` elements whose box is sized by CSS a responsive `srcSet` through the same optimizer, without changing markup or layout. Example: `images/site/about3.webp` (295 KB, 2,410 px) is delivered to a phone as a 36 KB 828 px file.

### Converted files

| Source | Before KB | WebP KB | Saved | Dimensions out | Quality |
|---|---:|---:|---:|---|---:|
| images/site/er2.png | 5,049 | 601 | 88% | 2400×1369 (from 2496×1424) | 84 |
| images/services/gallery/er1.png | 3,046 | 277 | 91% | 2400×1375 (from 2486×1424) | 84 |
| images/site/er1.png | 3,046 | 277 | 91% | 2400×1375 (from 2486×1424) | 84 |
| listingiq-cta-home.png | 2,738 | 434 | 84% | 2172×724 | 90 |
| listingiq-hero-home.png | 2,693 | 411 | 85% | 1821×864 | 90 |
| solution-graphics/immersive-experiences.png | 2,558 | 351 | 86% | 1536×1024 | 90 |
| solution-graphics/property-marketing.png | 2,161 | 206 | 90% | 1536×1024 | 90 |
| solution-graphics/brokerage-operations.png | 1,896 | 188 | 90% | 1536×1024 | 90 |
| solution-graphics/ai-automation.png | 1,804 | 141 | 92% | 1536×1024 | 90 |
| product-graphics/agent-hub.png | 1,715 | 153 | 91% | 1536×1024 | 90 |
| listingiq-screens/lead-map-private.png | 1,557 | 83 | 95% | 1760×894 | 90 |
| listingiq-screens/overview-private.png | 1,482 | 46 | 97% | 1759×894 | 90 |
| images/services/gallery/ir1_21501adbe.png | 1,433 | 280 | 80% | 1808×1980 | 84 |
| images/services/3d-architectural-visualization/er2.png | 1,390 | 155 | 89% | 1024×584 | 84 |
| listingiq-screens/followups-private.png | 1,216 | 71 | 94% | 1743×902 | 90 |
| listingiq-screens/persona-private.png | 1,157 | 46 | 96% | 1743×902 | 90 |
| listingiq-screens/lead-pool-private.png | 1,139 | 72 | 94% | 1759×894 | 90 |
| listingiq-screens/campaigns-private.png | 1,111 | 66 | 94% | 1760×894 | 90 |
| listingiq-screens/team-private.png | 1,076 | 29 | 97% | 1743×902 | 90 |
| images/services/3d-architectural-visualization/ir1_21501adbe.png | 398 | 78 | 80% | 935×1024 | 84 |
| images/services/virtual-renovation/download-4.png | 374 | 19 | 95% | 630×310 | 84 |
| images/services/3d-architectural-visualization/er3.png | 373 | 112 | 70% | 894×1024 | 84 |
| images/services/virtual-renovation/download-6.png | 353 | 18 | 95% | 630×310 | 84 |
| images/services/3d-architectural-visualization/er1.png | 274 | 78 | 72% | 1024×587 | 84 |
| images/services/graphic-design/download-4.png | 250 | 31 | 88% | 1251×450 | 84 |
| images/services/idx/download-4.png | 250 | 31 | 88% | 1251×450 | 84 |
| images/services/service-template/download-4.png | 250 | 31 | 88% | 1251×450 | 84 |
| images/services/gallery/download-3.png | 249 | 36 | 85% | 1251×600 | 84 |
| images/services/graphic-design/download-3.png | 249 | 36 | 85% | 1251×600 | 84 |
| images/services/idx/download-3.png | 249 | 36 | 85% | 1251×600 | 84 |
| images/services/service-template/download-3.png | 249 | 36 | 85% | 1251×600 | 84 |
| images/services/graphic-design/download-2.png | 212 | 35 | 84% | 1250×516 | 84 |
| images/services/idx/download-2.png | 212 | 35 | 84% | 1250×516 | 84 |
| images/services/service-template/download-2.png | 212 | 35 | 84% | 1250×516 | 84 |
| **Total (34 files)** | **42,421** | **4,534** | **89%** | | |

## Video

| File | Codec / size | Bitrate | Size | SSIM vs master |
|---|---|---:|---:|---:|
| `hero/chicago-aerial.mp4` (master, unchanged) | H.264 High 1280×720 | 1,450 kbps | 4,191 KB | 1 |
| `hero/chicago-aerial.webm` (previous, unchanged, no longer used) | VP9 1280×720 | 1,357 kbps | 3,915 KB | 0.926 |
| `media/chicago-aerial-1280.*.webm` | VP9 1280×720, 2-pass | 950 kbps | 2,746 KB | 0.925 |
| `media/chicago-aerial-1280.*.mp4` | H.264 High 1280×720, 2-pass | 1,100 kbps | 3,219 KB | 0.972 |
| `media/chicago-aerial-768.*.webm` | VP9 768×432, 2-pass | 420 kbps | 1,216 KB | 0.929 (at 768 px) |
| `media/chicago-aerial-768.*.mp4` | H.264 Main 768×432, 2-pass | 520 kbps | 1,525 KB | 0.958 (at 768 px) |

- The new desktop VP9 file matches the quality of the WebM it replaces (SSIM 0.925 vs 0.926) at 30% less size. CRF encodes were tried first and came out larger than the source (aerial footage is very detailed), hence two-pass target bitrates.
- Phones (≤767 px wide) get the 768 px rendition: the footage sits behind a dark shade as a background, so 768 px is enough on a phone.
- Generated with `scripts/optimize-media.sh`; names carry a content hash so `/media/*` can be cached for a year.

### Product demo (`videos/Pharma_Demo_Stagifi_2_c3enmu.mp4`, 46.8 MB, 4:13, 1080p)

- Kept full-length and unchanged. A CRF 24 H.264 re-encode was still 44 MB before finishing (synthetic 3D/UI content compresses poorly further without visible loss), so it was abandoned.
- Now rendered by `DemoVideo`: `preload="none"`, a 12 KB poster taken at 1:30 (the corridor scene), reserved 16:9 frame, and a visible fallback with a direct link if the browser cannot play it.
- Adaptive streaming: not implemented. It would need HLS segments plus `hls.js` (~60 KB gzipped) for Chrome/Firefox, or a video host. See recommendations in the report.

### Hero video loading behaviour

`HeroVideo` server-renders only the poster (preloaded with `fetchpriority=high`). After `window.load` and an idle callback, it attaches the right rendition, plays only while on screen in a visible tab, and stays on the poster for reduced-motion users, Data Saver / 2G connections, or when autoplay is refused (e.g. iOS Low Power Mode).

## Virtual tour

- `public/virtual-tour/3882-s-martin-luther-king-drive/` (16,664 tiles, 192 MB) is untouched; the 3DVista player already loads multires tiles progressively.
- `LivePreview` shows a 1600×900 still of the tour's opening view (`media/tour-3882-preview.*.webp`, 152 KB) under the original "Click to view" overlay; the player iframe is created on click (or Enter/Space).
