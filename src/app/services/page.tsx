import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Real Estate Technology & Digital Services | Stagifi",
  description: "Explore Stagifi's virtual staging, architectural visualization, VR, software, IDX, marketing and creative services.",
  alternates: { canonical: "/services/" },
};

export default function Page() {
  return (
    <div className="v2-page">
      <section className="v2-page-hero">
        <div className="v2-wrap">
          <p className="v2-eyebrow">Our services</p>
          <h1>Specialized services. Technology-driven results.</h1>
          <div className="v2-hero-copy"><p>From property visuals to custom real estate software, we combine digital expertise and creative precision to deliver solutions shaped around your objectives.</p></div>
          <div className="v2-button-row"><Link className="v2-button" href="#service-catalog">Find Your Service</Link></div>
        </div>
      </section>
      <section className="v2-content-section" id="service-catalog">
        <div className="v2-wrap">
          <p className="v2-eyebrow">What we offer</p>
          <h2>Explore our services.</h2>
          <div className="v2-capability-grid mt-8">
            {services.map((service, index) => (
              <Link key={service.href} href={service.href} className="v2-capability-card">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.label}</h3>
                <p>{service.description}</p>
                <b aria-hidden>↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="v2-content-section v2-tint">
        <div className="v2-wrap">
          <h2>Not sure where to begin?</h2>
          <p>Tell us what you&apos;re working on and we&apos;ll explore the right approach.</p>
          <div className="v2-button-row"><Link href="/contact/" className="v2-button">Get in Touch ↗</Link></div>
        </div>
      </section>
    </div>
  );
}
