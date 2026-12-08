"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaAngleDown, FaBars, FaTimes } from "react-icons/fa";
import { mainNav, SITE } from "@/lib/site";

const norm = (path: string) => path === "/" ? "/" : `${path.replace(/\/$/, "")}/`;

export default function Header() {
  const pathname = norm(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const active = (href: string, children?: { href: string }[]) => norm(href) === pathname || (href === "/work/" && pathname.startsWith("/work/")) || !!children?.some((item) => pathname.startsWith(norm(item.href)));

  return (
    <header className="v2-header" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);setExpanded(null);(document.activeElement as HTMLElement | null)?.blur();}}}>
      <nav className="v2-nav" aria-label="Main navigation">
        <Link href="/" className="v2-logo" aria-label="Stagifi home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE.logo} alt="Stagifi" width={160} height={41} />
        </Link>
        <ul className="v2-desktop-nav">
          {mainNav.map((item) => (
            <li key={item.label} className="v2-nav-item">
              <Link href={item.href} className={active(item.href, item.children) ? "active" : ""}>{item.label}{item.children && <FaAngleDown aria-hidden />}</Link>
              {item.children && <ul className={`v2-dropdown ${item.label === "Services" ? "v2-dropdown-wide" : ""}`}>{item.children.map((child) => <li key={child.href}><Link href={child.href}>{child.label}</Link></li>)}</ul>}
            </li>
          ))}
        </ul>
        <div className="v2-nav-actions">
          <Link href="/virtual-staging/" className="v2-start-link">Start Staging</Link>
          <Link href="/book-a-demo/" className="v2-button">Book a Demo <span aria-hidden>↗</span></Link>
          <button className="v2-menu-button" onClick={() => {setOpen(value => !value);setExpanded(null);}} aria-label="Toggle menu" aria-expanded={open}>{open ? <FaTimes /> : <FaBars />}</button>
        </div>
      </nav>
      {open && <nav className="v2-mobile-nav" aria-label="Mobile navigation"><ul>{mainNav.map((item) => <li key={item.label}><div><Link href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>{item.children && <button onClick={() => setExpanded(expanded === item.label ? null : item.label)} aria-label={`Toggle ${item.label} menu`} aria-expanded={expanded === item.label}><FaAngleDown /></button>}</div>{item.children && expanded === item.label && <ul>{item.children.map((child) => <li key={child.href}><Link href={child.href} onClick={() => setOpen(false)}>{child.label}</Link></li>)}</ul>}</li>)}</ul><div className="v2-mobile-actions"><Link href="/virtual-staging/" onClick={() => setOpen(false)}>Start Staging</Link><Link href="/book-a-demo/" onClick={() => setOpen(false)}>Book a Demo</Link></div></nav>}
    </header>
  );
}
