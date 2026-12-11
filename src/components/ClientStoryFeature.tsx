import Link from "next/link";
import { spaceMatch as s } from "@/lib/client-stories";
import { leadLinks } from "@/lib/site";

/** Featured SpaceMatch story card for the homepage and the case studies list. */
export default function ClientStoryFeature() {
  return (
    <article className="cs-feature">
      <figure className="cs-feature-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.photo} alt={`${s.person}, ${s.role}`} loading="lazy" width={365} height={547} />
        <figcaption><strong>{s.person}</strong><span>{s.role}</span></figcaption>
      </figure>
      <div className="cs-feature-body">
        <p className="v2-eyebrow">Client story · {s.company}, {s.city}</p>
        <blockquote>“{s.headline}”</blockquote>
        <p className="cs-feature-quote">{s.shortQuote}</p>
        <ul>{s.stats.map((x) => <li key={x.label}><strong>{x.value}</strong><span>{x.label}</span></li>)}</ul>
        <p className="cs-feature-who">{s.disclosure.split(".")[0]}.</p>
        <div className="cs-feature-actions">
          <Link className="v2-button" href={s.href}>Read the Story <span aria-hidden>↗</span></Link>
          <Link className="v2-button v2-button-secondary" href={leadLinks.order}>Stage Your Listing</Link>
        </div>
      </div>
    </article>
  );
}
