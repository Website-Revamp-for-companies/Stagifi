/** Large right-to-left phrase marquee (pure CSS, pauses on hover). */
export function PhraseMarquee({ items, label }: { items: string[]; label: string }) {
  const set = items.length < 6 ? [...items, ...items] : items;
  return (
    <section className="v2-pillar-strip" aria-label={label}>
      <p className="sr-only">{items.join(", ")}</p>
      <div className="v2-pillar-marquee" aria-hidden><div className="v2-pillar-track">
        {[0, 1].map((half) => <div key={half} className="v2-pillar-set">{set.map((item, i) => <span key={i} className={i % 2 ? "is-grad" : ""}>{item}<i>✦</i></span>)}</div>)}
      </div></div>
    </section>
  );
}
