/* eslint-disable @next/next/no-img-element */
import { testimonials } from "@/lib/site";

/** v2 client-perspective band: three testimonial cards. */
export default function V2Testimonials({
  eyebrow = "Client perspectives",
  heading = "What clients say about working with Stagifi.",
}: { eyebrow?: string; heading?: string }) {
  return (
    <section className="v2-testimonials">
      <div className="v2-wrap">
        <p className="v2-eyebrow">{eyebrow}</p>
        <h2>{heading}</h2>
        <div className="v2-testimonial-grid">{testimonials.slice(0, 3).map((testimonial) => <figure key={testimonial.name}><blockquote>“{testimonial.quote}”</blockquote><figcaption><img src={testimonial.img} alt="" loading="lazy" /><span><strong>{testimonial.name}</strong><small>{testimonial.title}</small></span></figcaption></figure>)}</div></div></section>
  );
}
