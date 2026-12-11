import fs from "node:fs";
import path from "node:path";

export type ContentPage = {
  index: number;
  name: string;
  route: string;
  seoTitle: string;
  metaDescription: string;
  body: string;
};

const contentPath = path.join(process.cwd(), "src/content/Stagifi_Website_Content_V2.md");

function cleanBody(body: string) {
  const lines = body.split("\n");
  const kept: string[] = [];
  let skippingInternal = false;

  for (const line of lines) {
    if (/^\*\*(?:Route|SEO title|Meta description):\*\*/.test(line)) continue;
    if (/^\*\*(?:INTERNAL|Internal)(?:\s+—\s+DO NOT PUBLISH)?:\*\*/.test(line)) {
      skippingInternal = true;
      continue;
    }
    if (skippingInternal) {
      if (line.trim() === "" || /^---$/.test(line.trim())) skippingInternal = false;
      continue;
    }
    if (/^\*\*(?:Visual direction|Internal):\*\*/.test(line)) continue;
    kept.push(line);
  }

  return kept.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function parsePages(): ContentPage[] {
  const markdown = fs.readFileSync(contentPath, "utf8");
  return markdown
    .split(/(?=^# \d{2} — )/m)
    .slice(1)
    .map((segment) => {
      const heading = segment.match(/^# (\d{2}) — (.+)$/m);
      const route = segment.match(/^\*\*Route:\*\* `([^`]+)`/m);
      const seoTitle = segment.match(/^\*\*SEO title:\*\* (.+)$/m);
      const metaDescription = segment.match(/^\*\*Meta description:\*\* (.+)$/m);
      const bodyStart = metaDescription
        ? (metaDescription.index ?? 0) + metaDescription[0].length
        : route
          ? (route.index ?? 0) + route[0].length
          : 0;

      return {
        index: Number(heading?.[1] ?? 0),
        name: heading?.[2]?.trim() ?? "Stagifi",
        route: route?.[1] ?? "/",
        seoTitle: seoTitle?.[1]?.trim() ?? `${heading?.[2] ?? "Stagifi"} | Stagifi`,
        metaDescription: metaDescription?.[1]?.trim() ?? "Intelligent products and digital solutions for real estate.",
        body: cleanBody(segment.slice(bodyStart)),
      };
    });
}

let cachedPages: ContentPage[] | undefined;

export function getContentPages() {
  // Service pages now use their original, dedicated Next.js implementations.
  // Keep the V2 draft service copy in the Markdown for reference only.
  cachedPages ??= parsePages().filter((page) => !page.route.startsWith("/services/"));
  return cachedPages;
}

export function getContentPage(route: string) {
  const normalized = route === "/" ? "/" : `/${route.replace(/^\/+|\/+$/g, "")}/`;
  return getContentPages().find((page) => page.route === normalized);
}

export function getContentRouteParams() {
  return getContentPages()
    .filter((page) => !["/", "/work/", "/work/sunnyside-avenue-chicago/", "/work/fairfield-avenue-chicago/", "/work/trumbull-avenue-chicago/", "/about/", "/resources/", "/contact/", "/help_support/", "/book-a-demo/", "/place-an-order/", "/privacy-policy/", "/terms-conditions/", "/solutions/lead-generation/", "/products/", "/solutions/"].includes(page.route))
    .map((page) => ({ slug: page.route.split("/").filter(Boolean) }));
}
