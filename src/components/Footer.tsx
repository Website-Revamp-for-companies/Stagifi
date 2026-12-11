"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE, footerExplore, footerServicesA, footerServicesB } from "@/lib/site";

function LinkList({ items }: { items: { label: string; href: string }[] }) {
  return <ul>{items.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>;
}

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/solutions/lead-generation/") return null;

  return (
    <footer className="v2-footer">
      <div className="v2-wrap v2-footer-grid">
        <div className="v2-footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE.logo} alt="Stagifi" width={170} height={44} />
          <h2>Intelligence Behind Real Estate.</h2>
          <p>Stagifi develops intelligent products and digital solutions for the business of real estate. From discovering seller opportunities to managing brokerage operations and transforming property presentation, we bring technology and expertise together.</p>
        </div>
        <div className="v2-footer-products"><h3>Products</h3><LinkList items={footerExplore} /></div>
        <div className="v2-footer-services"><h3>Services</h3><LinkList items={footerServicesA} /></div>
        <div className="v2-footer-company"><h3>Company & Support</h3><LinkList items={footerServicesB} /></div>
        <div className="v2-footer-contact"><h3>Contact</h3><ul><li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li><li><a href={SITE.phoneHref}>{SITE.phone}</a></li><li>{SITE.address}</li></ul></div>
      </div>
      <div className="v2-footer-bottom"><div className="v2-wrap"><span>Copyright © 2026 Stagifi. All rights reserved.</span><span>Intelligence Behind Real Estate.</span></div></div>
    </footer>
  );
}
