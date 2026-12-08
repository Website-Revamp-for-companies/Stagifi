# Stagifi website experience update

Apply the cumulative patch ZIP to the root of the existing Next.js project. It includes the earlier service-route synchronization so it works with either the original uploaded source or the preceding updated source. It does not contain public assets, environment files, Git metadata or dependencies. Preserve those locally.

## Implementation
- Our Work dropdown and landing page: Product Demonstrations, Case Studies, Virtual Staging Portfolio, 3D & Immersive Portfolio. Three Chicago case-study cards moved from the live homepage reference into the dedicated page, with individual story pages and legacy redirects preserved. The descriptions are conservative summaries; historical conversion/timing claims and unverified project-specific galleries are not published.
- Homepage: AI/custom staging modes, original/staged/compare views, four sample rooms, keyboard-accessible range control and targeted conversion paths. Existing Stagifi portfolio images are used for both modes, clearly labeled as examples; no real AI generation, upload, or third-party staging integration is implemented. AI enquiries are preselected; custom staging opens the existing order form.
- About: visual mosaic, story timeline, mission, animated orbit motif, principles and calls to action.
- Contact: enquiry paths, preselected service, direct contact details sourced from existing configuration and support links. Contact form now sends the full name expected by the API; actual delivery depends on CONTACT_WEBHOOK_URL.
- Resources: six newly authored short, searchable guides and category filters; no fabricated publication dates or authors.
- Support: searchable topics, FAQ, preselected support request category. Existing form does not implement attachment upload.
- Responsive: scoped CSS, small-phone layouts, mobile navigation scrolling, focus indicators, reduced-motion support. The 12 service route source files are byte-identical to the previous update.

## Verification performed in the sandbox
- 68 TypeScript/TSX files transpiled without syntax errors. This is not full TypeScript type checking.
- New internal routes checked against explicit Next.js routes and Markdown-defined routes.
- 12/12 original service page files byte-identical.
- 13 pages rendered with a static TSX renderer and globally installed Tailwind CSS 4.1.10 (React hooks and Next.js mocked), then tested in Chromium at 320, 375, 390, 430, 600, 768, 820, 1024, 1280, 1440, 1920, 2560 px: 156 layout checks, no measured horizontal overflow in the checked elements. Remote image requests were blocked; screenshots are not final visual validation. Full Next.js build, hydration, runtime navigation, actual image loading and integrations were not tested because dependencies cannot be installed in this sandbox.

## Run locally
```
npm run lint
npx tsc --noEmit
npm run build
npm run dev
```
In a separate terminal, run the optional browser QA (does not send actual contact submissions):
```
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node scripts/verify-responsive.mjs
```
Screenshots and the JSON report will be written to `qa-screenshots/`. Keep `public/stagifi-logo.png` from the local project. Preserve remote WordPress-hosted assets before replacing WordPress. No branch merge, commit, push or deployment has been performed.
