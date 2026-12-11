import Img from "./Img";
import Link from "next/link";
import type { ReactNode } from "react";
import { workCategories } from "@/lib/experience";
export function CTA({ href = "/contact/", children }: { href?: string; children: ReactNode }) { return <Link className="x-button" href={href}>{children}<span aria-hidden>↗</span></Link>; }
export function Hero({ tag, title, description, children }: { tag: string; title: ReactNode; description: string; children?: ReactNode }) { return <section className="x-hero"><div className="v2-wrap x-hero-grid"><div className="x-enter"><p className="x-kicker">{tag}</p><h1>{title}</h1><p className="x-lead">{description}</p></div>{children && <div className="x-enter x-delay">{children}</div>}</div></section>; }
export function WorkNav(){return <nav className="x-worknav" aria-label="Portfolio categories"><div className="v2-wrap"><Link href="/work/">All work</Link>{workCategories.map(c=><Link key={c.href} href={c.href}>{c.label}</Link>)}</div></nav>}
export function Section({ title, tag, children, id }: { title: string; tag?: string; children: ReactNode; id?:string }) { return <section className="x-section" id={id}><div className="v2-wrap">{tag && <p className="x-kicker">{tag}</p>}<h2>{title}</h2>{children}</div></section>; }
export function Bottom({ title = "Let’s make your next project happen.", description = "Tell us what you have in mind and we’ll explore the right approach." }: { title?: string; description?: string }) { return <section className="x-bottom"><div className="v2-wrap"><p className="x-kicker">Start a conversation</p><h2>{title}</h2><p>{description}</p><CTA>Discuss a project</CTA></div></section>; }
/** Responsive photo; `sizes` defaults to a half-width column. */
export function Photo({ src, alt, className = "", sizes = "(max-width: 900px) 94vw, 50vw" }: { src:string; alt:string; className?:string; sizes?:string }) { return <Img className={`x-photo ${className}`} src={src} alt={alt} sizes={sizes} />; }
