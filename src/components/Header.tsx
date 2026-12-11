"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaAngleDown, FaArrowRight, FaBars, FaTimes } from "react-icons/fa";
import { mainNav, SITE, type MegaGroup } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

const norm = (path: string) => path === "/" ? "/" : `${path.replace(/\/$/, "")}/`;

export default function Header() {
  const pathname = norm(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  /** Label of the open mega menu, or null. */
  const [mega, setMega] = useState<string | null>(null);
  const [logo, setLogo] = useState(SITE.logo);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  // Play the animated logo once, starting when the intro curtain lifts (html.intro-done),
  // so it isn't hidden underneath the intro. The query string gives the header its own
  // animation timeline, separate from the intro's copy of the same image.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const play = () => setLogo(`${SITE.logoAnimated}?header`);
    if (root.classList.contains("intro-done")) { play(); return; }
    const mo = new MutationObserver(() => { if (root.classList.contains("intro-done")) { mo.disconnect(); play(); } });
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  // Close menus on navigation.
  useEffect(() => { setMega(null); setOpen(false); }, [pathname]);

  // Close the mega menu when clicking anywhere outside the header.
  useEffect(() => {
    if (!mega) return;
    const onDown = (e: PointerEvent) => { if (!headerRef.current?.contains(e.target as Node)) setMega(null); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [mega]);

  // Hovering opens the panel; a click right after that hover must not toggle it shut again.
  const hoverOpened = useRef(0);
  const openMega = (label: string) => { window.clearTimeout(closeTimer.current); if (mega !== label) hoverOpened.current = Date.now(); setMega(label); };
  const toggleMega = (label: string) => setMega((v) => (v === label && Date.now() - hoverOpened.current < 500 ? label : v === label ? null : label));
  const closeMegaSoon = () => { window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(() => setMega(null), 160); };

  const active = (href: string, groups?: MegaGroup[], children?: { href: string }[]) =>
    norm(href) === pathname ||
    (href !== "/" && pathname.startsWith(norm(href))) ||
    (href === "/products/" && pathname.startsWith("/solutions/")) ||
    (href === "/products/" && !!groups?.some((g) => g.items.some((i) => pathname === norm(i.href)))) ||
    !!children?.some((item) => pathname.startsWith(norm(item.href)));

  const closeAll = () => { setOpen(false); setExpanded(null); setMega(null); };

  return (
    <>
      <header ref={headerRef} className="v2-header" onKeyDown={e => { if (e.key === "Escape") { closeAll(); (document.activeElement as HTMLElement | null)?.blur(); } }}>
        <nav className="v2-nav" aria-label="Main navigation">
          <Link href="/" className="v2-logo" aria-label="Stagifi home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="Stagifi" width={160} height={41} />
          </Link>
          <ul className="v2-desktop-nav">
            {mainNav.map((item) => item.mega ? (
              <li key={item.label} className="v2-nav-item v2-mega-item" onMouseEnter={() => openMega(item.label)} onMouseLeave={closeMegaSoon}>
                <button type="button" className={`v2-mega-trigger ${active(item.href, item.mega) ? "active" : ""} ${mega === item.label ? "open" : ""}`} aria-expanded={mega === item.label} aria-controls={`v2-mega-${item.label.replace(/\W+/g, "-").toLowerCase()}`} onClick={() => toggleMega(item.label)}>
                  {item.label}<span className="v2-mega-chevron" aria-hidden><FaAngleDown /></span>
                </button>
              </li>
            ) : (
              <li key={item.label} className="v2-nav-item">
                <Link href={item.href} className={active(item.href, undefined, item.children) ? "active" : ""}>{item.label}{item.children && <FaAngleDown aria-hidden />}</Link>
                {item.children && <ul className="v2-dropdown">{item.children.map((child) => <li key={child.href}><Link href={child.href}>{child.label}</Link></li>)}</ul>}
              </li>
            ))}
          </ul>
          <div className="v2-nav-actions">
            <ThemeToggle />
            <Link href="/place-an-order/" className="v2-button v2-button-secondary v2-nav-order">Place an Order</Link>
            <Link href="/book-a-demo/" className="v2-button">Book a Demo <span aria-hidden>↗</span></Link>
            <button className="v2-menu-button" onClick={() => { setOpen(value => !value); setExpanded(null); }} aria-label="Toggle menu" aria-expanded={open}>{open ? <FaTimes /> : <FaBars />}</button>
          </div>
        </nav>

        {mainNav.filter((item) => item.mega).map((item) => {
          const isOpen = mega === item.label;
          const groups = item.mega!;
          return (
            <div key={item.label} id={`v2-mega-${item.label.replace(/\W+/g, "-").toLowerCase()}`} className={`v2-mega ${isOpen ? "is-open" : ""}`} style={{ "--cols": groups.length } as React.CSSProperties} onMouseEnter={() => openMega(item.label)} onMouseLeave={closeMegaSoon} aria-hidden={!isOpen}>
              <div className="v2-mega-grid">
                {groups.map((group) => (
                  <section key={group.title} className="v2-mega-col" style={{ "--accent": group.accent } as React.CSSProperties}>
                    <span className="v2-mega-rule" aria-hidden />
                    <h3>{group.title}</h3>
                    <p className="v2-mega-sub">{group.subtitle}</p>
                    <ul>
                      {group.items.map((it) => (
                        <li key={it.label}>
                          <Link href={it.href} tabIndex={isOpen ? 0 : -1} className={pathname === norm(it.href) ? "current" : ""}>
                            <span className="v2-mega-thumb">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              {it.image && <img src={it.image} alt="" loading="lazy" />}
                            </span>
                            <span className="v2-mega-text"><strong>{it.label}</strong><small>{it.description}</small>{it.price && <span className="v2-mega-price">{it.price}</span>}</span>
                            <FaArrowRight className="v2-mega-arrow" aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={group.cta.href} className="v2-mega-cta" tabIndex={isOpen ? 0 : -1}>{group.cta.label} <FaArrowRight aria-hidden /></Link>
                  </section>
                ))}
              </div>
            </div>
          );
        })}

        {open && (
          <nav className="v2-mobile-nav" aria-label="Mobile navigation">
            <ul>
              {mainNav.map((item) => {
                const hasSub = !!item.mega || !!item.children;
                return (
                  <li key={item.label}>
                    <div>
                      <Link href={item.href} onClick={closeAll}>{item.label}</Link>
                      {hasSub && <button onClick={() => setExpanded(expanded === item.label ? null : item.label)} aria-label={`Toggle ${item.label} menu`} aria-expanded={expanded === item.label}><FaAngleDown /></button>}
                    </div>
                    {item.mega && expanded === item.label && (
                      <div className="v2-mobile-mega">
                        {item.mega.map((group) => (
                          <div key={group.title} style={{ "--accent": group.accent } as React.CSSProperties}>
                            <p>{group.title}</p>
                            <ul>{group.items.map((it) => <li key={it.label}><Link href={it.href} onClick={closeAll}>{it.label}{it.price && <span className="v2-mobile-price">{it.price}</span>}</Link></li>)}</ul>
                          </div>
                        ))}
                      </div>
                    )}
                    {item.children && expanded === item.label && <ul>{item.children.map((child) => <li key={child.href}><Link href={child.href} onClick={closeAll}>{child.label}</Link></li>)}</ul>}
                  </li>
                );
              })}
            </ul>
            <div className="v2-mobile-actions"><Link href="/place-an-order/" onClick={closeAll}>Place an Order</Link><Link href="/book-a-demo/" onClick={closeAll}>Book a Demo</Link></div>
          </nav>
        )}
      </header>
      <div className={`v2-mega-backdrop ${mega ? "is-open" : ""}`} aria-hidden onClick={() => setMega(null)} />
    </>
  );
}
