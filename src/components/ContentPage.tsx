import Link from "next/link";
import type { ReactNode } from "react";
import { getContentPage, type ContentPage as ContentPageData } from "@/lib/content-pages";
import SolutionLandingPage, { hasSolutionLandingPage } from "./SolutionLandingPage";
import ProductLandingPage, { hasProductLandingPage } from "./ProductLandingPage";

type Section = {
  label?: string;
  title: string;
  lines: string[];
};

function stripMarkdown(value: string) {
  return value.replace(/\*\*/g, "").replace(/`/g, "").trim();
}

function inline(value: string): ReactNode[] {
  const clean = value.replace(/  $/, "");
  return clean.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, index) =>
    part.startsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part,
  );
}

function sectionsFromBody(body: string) {
  const lines = body.split("\n");
  const sections: Section[] = [];
  let current: Section | undefined;

  const push = () => {
    if (current && (current.title || current.lines.some((line) => line.trim()))) sections.push(current);
  };

  for (const line of lines) {
    if (line.startsWith("## ")) {
      const heading = stripMarkdown(line.slice(3));
      const structural = heading === "Hero" || /^Section \d+\s+—/.test(heading);
      if (structural) {
        push();
        const label = heading.replace(/^Section \d+\s+—\s*/, "");
        current = { label: label.toLowerCase() === "hero" ? undefined : label, title: "", lines: [] };
      } else if (current && !current.title && !current.lines.some((item) => item.trim())) {
        current.title = heading;
      } else {
        push();
        current = { title: heading, lines: [] };
      }
      continue;
    }
    if (!current) current = { title: "", lines: [] };
    current.lines.push(line);
  }
  push();
  return sections.filter((section) => section.title || section.lines.some((line) => line.trim()));
}

function field(line: string, name: string) {
  const match = line.match(new RegExp(`^\\*\\*${name}:\\*\\*\\s*(.+)$`, "i"));
  return match?.[1]?.trim();
}

function ctaHref(label: string) {
  const value = label.toLowerCase();
  if (value.includes("listingiq")) return "/products/listingiq/";
  if (value.includes("agent hub")) return "/products/agent-hub/";
  if (value.includes("product") || value.includes("demo")) return "/book-a-demo/";
  if (value.includes("work") || value.includes("portfolio") || value.includes("case")) return "/work/";
  if (value.includes("about")) return "/about/";
  if (value.includes("order")) return "/place-an-order/";
  if (value.includes("staging")) return "/virtual-staging/";
  if (value.includes("service")) return "/services/";
  if (value.includes("solution")) return "/solutions/";
  return "/contact/";
}

function CTA({ label, secondary = false }: { label: string; secondary?: boolean }) {
  return (
    <Link href={ctaHref(label)} className={secondary ? "v2-button v2-button-secondary" : "v2-button"}>
      {stripMarkdown(label)} <span aria-hidden>↗</span>
    </Link>
  );
}

function renderLines(lines: string[]) {
  const nodes: ReactNode[] = [];
  let bullets: string[] = [];
  let cards: { title: string; body: string[] }[] = [];
  let activeCard: { title: string; body: string[] } | undefined;

  const flushBullets = () => {
    if (!bullets.length) return;
    nodes.push(
      <ul key={`list-${nodes.length}`} className="v2-feature-list">
        {bullets.map((bullet) => <li key={bullet}>{inline(bullet)}</li>)}
      </ul>,
    );
    bullets = [];
  };
  const flushCards = () => {
    if (activeCard) cards.push(activeCard);
    activeCard = undefined;
    if (!cards.length) return;
    nodes.push(
      <div key={`cards-${nodes.length}`} className="v2-content-grid">
        {cards.map((card) => (
          <article key={card.title} className="v2-content-card">
            <h3>{inline(card.title)}</h3>
            {renderLines(card.body)}
          </article>
        ))}
      </div>,
    );
    cards = [];
  };

  lines.forEach((raw, index) => {
    const line = raw.trim();
    if (!line) {
      flushBullets();
      return;
    }
    if (line.startsWith("### ")) {
      flushBullets();
      if (activeCard) cards.push(activeCard);
      activeCard = { title: stripMarkdown(line.slice(4)), body: [] };
      return;
    }
    if (activeCard) {
      activeCard.body.push(line);
      return;
    }
    if (line.startsWith("- ")) {
      bullets.push(line.slice(2));
      return;
    }
    flushBullets();

    const cta = field(line, "CTA") ?? field(line, "Primary CTA");
    const secondary = field(line, "Secondary CTA");
    const ctas = field(line, "CTAs");
    const eyebrow = field(line, "Eyebrow");
    const detail = line.match(/^\*\*(Category|Headline|Feature highlights|Highlights|Features|Disclosure|Supporting line):\*\*\s*(.+)$/i);

    if (cta) nodes.push(<div key={index} className="mt-7"><CTA label={cta} /></div>);
    else if (secondary) nodes.push(<div key={index} className="mt-3"><CTA label={secondary} secondary /></div>);
    else if (ctas) nodes.push(<div key={index} className="mt-7 flex flex-wrap gap-3">{ctas.split(" · ").map((item, i) => <CTA key={item} label={item} secondary={i > 0} />)}</div>);
    else if (eyebrow) nodes.push(<p key={index} className="v2-eyebrow">{stripMarkdown(eyebrow)}</p>);
    else if (detail) nodes.push(<p key={index} className="v2-detail"><strong>{detail[1]}:</strong> {inline(detail[2])}</p>);
    else if (line.startsWith("# ")) nodes.push(<h1 key={index}>{inline(stripMarkdown(line.slice(2)))}</h1>);
    else if (!line.startsWith(">")) nodes.push(<p key={index}>{inline(line)}</p>);
  });
  flushBullets();
  flushCards();
  return nodes;
}

export function ContentPage({ page }: { page: ContentPageData }) {
  if (hasProductLandingPage(page.route)) return <ProductLandingPage route={page.route} />;
  if (hasSolutionLandingPage(page.route)) return <SolutionLandingPage route={page.route} />;

  const sections = sectionsFromBody(page.body);
  const hero = sections[0];
  const h1Line = hero?.lines.find((line) => line.startsWith("# "));
  const heroLines = hero?.lines.filter((line) => line !== h1Line) ?? [];

  return (
    <div className="v2-page">
      <section className="v2-page-hero">
        <div className="v2-wrap">
          {hero?.label && <p className="v2-eyebrow">{hero.label}</p>}
          {field(heroLines.find((line) => field(line, "Eyebrow")) ?? "", "Eyebrow") && (
            <p className="v2-eyebrow">{field(heroLines.find((line) => field(line, "Eyebrow")) ?? "", "Eyebrow")}</p>
          )}
          <h1>{stripMarkdown(h1Line?.slice(2) || hero?.title || page.name)}</h1>
          <div className="v2-hero-copy">{renderLines(heroLines.filter((line) => !field(line, "Eyebrow")))}</div>
        </div>
      </section>

      {sections.slice(1).map((section, index) => (
        <section key={`${section.title}-${index}`} className={`v2-content-section ${index % 2 ? "v2-tint" : ""}`}>
          <div className="v2-wrap">
            {section.label && <p className="v2-eyebrow">{section.label}</p>}
            {section.title && <h2>{section.title}</h2>}
            <div className="v2-section-body">{renderLines(section.lines)}</div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function ContentPageByRoute({ route }: { route: string }) {
  const page = getContentPage(route);
  return page ? <ContentPage page={page} /> : null;
}
