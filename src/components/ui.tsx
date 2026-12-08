import Link from "next/link";
import type { ReactNode } from "react";
import { FaArrowRight, FaChevronRight, FaCircle } from "react-icons/fa";
import Reveal, { type Anim } from "./Reveal";
import { Icon, type IconName } from "./icons";

/** Page container: Elementor boxed width 1400px (some sections use 1140px). */
export function Container({ children, className = "", narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={`mx-auto w-full px-5 ${narrow ? "max-w-[1180px]" : "max-w-[1440px]"} ${className}`}>{children}</div>;
}

type Bg = "white" | "soft" | "soft2" | "soft3" | "gradient" | "gradient2" | "none";
const bgClass: Record<Bg, string> = {
  white: "bg-white",
  soft: "bg-soft",
  soft2: "bg-soft-2",
  soft3: "bg-soft-3",
  gradient: "bg-[linear-gradient(180deg,#F2F7FF_0%,#FFFFFF_100%)]",
  gradient2: "bg-[linear-gradient(180deg,#F3F8FF_0%,#FFFFFF_100%)]",
  none: "",
};

/** Full-width band. Default Elementor padding on this site is 48px top/bottom (3em). */
export function Section({
  children,
  bg = "white",
  className = "",
  pad = "py-12",
  id,
}: {
  children: ReactNode;
  bg?: Bg;
  className?: string;
  pad?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${bgClass[bg]} ${pad} ${className}`}>
      {children}
    </section>
  );
}

/** Pill label above section titles ("Simple Process", "What We Offer"…). */
export function Badge({ children, center = true, anim = "fadeInDown", icon = false }: { children: ReactNode; center?: boolean; anim?: Anim; icon?: boolean | "circle" }) {
  return (
    <Reveal anim={anim} className={`flex ${center ? "justify-center" : ""}`}>
      <span className="inline-flex items-center gap-1.5 rounded-[25px] bg-chip px-5 py-[9px] text-[14px] font-medium leading-[21px] text-primary-2">
        {icon === "circle" ? <FaCircle className="h-[8px] w-[8px]" /> : icon && <FaChevronRight className="h-[10px] w-[10px]" />}
        {children}
      </span>
    </Reveal>
  );
}

/** Centered 40px/800 section heading + optional muted subtitle. */
export function SectionTitle({
  children,
  sub,
  className = "",
  maxW = "max-w-[800px]",
  lh = "leading-[50px]",
  as: Tag = "h2",
}: {
  children: ReactNode;
  sub?: ReactNode;
  className?: string;
  maxW?: string;
  lh?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`mx-auto text-center ${maxW} ${className}`}>
      <Reveal anim="fadeInDown">
        <Tag className={`hl text-[32px] md:text-[40px] font-extrabold ${lh} text-ink`}>{children}</Tag>
      </Reveal>
      {sub && (
        <Reveal anim="fadeInUp">
          <p className="mt-2 text-muted">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Elementor button: solid blue or white/outline, arrow icon, colours invert on hover (0.3s). */
export function Button({
  href,
  children,
  variant = "solid",
  icon = true,
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  icon?: boolean;
  className?: string;
  external?: boolean;
}) {
  const base =
    "group inline-flex items-center gap-2.5 rounded-[10px] border border-primary py-[14px] pl-[30px] pr-[28px] text-[16px] font-medium leading-4 transition-all duration-300";
  const v =
    variant === "solid"
      ? "bg-primary text-white shadow-[0_0_10px_0_rgba(13,110,253,0.63)] hover:bg-white hover:text-primary"
      : "bg-white text-primary shadow-[0_0_10px_0_rgba(13,110,253,0.35)] hover:bg-primary hover:text-white";
  const inner = (
    <>
      {children}
      {icon && <FaArrowRight className="h-[14px] w-[14px]" />}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener" className={`${base} ${v} ${className}`}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={`${base} ${v} ${className}`}>
      {inner}
    </Link>
  );
}

/** Icon tile used inside icon boxes. */
export function IconTile({ name, variant = "light", size = "md" }: { name: IconName; variant?: "light" | "solid"; size?: "sm" | "md" | "stat" }) {
  const s =
    size === "sm"
      ? "p-[14px] rounded-[7px] text-[24px]"
      : size === "stat"
      ? "p-[19px] rounded-[20px] text-[28px]"
      : "p-4 rounded-[20px] text-[34px]";
  const c = variant === "solid" ? "bg-primary-2 text-white" : "bg-icon-bg text-primary-2";
  return (
    <span className={`inline-flex items-center justify-center ${s} ${c}`}>
      <Icon name={name} className="h-[1em] w-[1em]" />
    </span>
  );
}

/** Icon box: icon tile on top, title, description. Title turns blue on hover (as on live site). */
export function IconBox({
  icon,
  title,
  desc,
  align = "center",
  variant = "light",
  size = "md",
  titleClass,
  gap = "gap-[7px]",
}: {
  icon: IconName;
  title: ReactNode;
  desc?: ReactNode;
  align?: "center" | "left";
  variant?: "light" | "solid";
  size?: "sm" | "md" | "stat";
  titleClass?: string;
  gap?: string;
}) {
  const t =
    titleClass ??
    (size === "sm" ? "text-[18px] font-semibold leading-[21.6px]" : size === "stat" ? "text-[34px] font-extrabold leading-[40.8px]" : "text-[26px] font-extrabold leading-[31.2px]");
  return (
    <div className={`group flex flex-col ${gap} ${align === "center" ? "items-center text-center" : "items-start text-left"}`}>
      <div className="mb-[8px]">
        <IconTile name={icon} variant={variant} size={size} />
      </div>
      <h3 className={`${t} text-ink transition-colors duration-300 group-hover:text-primary`}>{title}</h3>
      {desc && <p className="text-[16px] leading-6 text-gray">{desc}</p>}
    </div>
  );
}

/** HTML from the original text-editor widgets. */
export function Rich({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`prose-stagifi ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** White feature card (Elementor column: bg #fff, radius 10, glow #DDEDFE, padding 25). */
export const cardClass = "h-full rounded-[10px] bg-white p-[25px] shadow-[0_0_10px_0_#DDEDFE]";

export function FeatureCard({ icon, title, desc, delay = 500 }: { icon: IconName; title: ReactNode; desc: ReactNode; delay?: number }) {
  return (
    <Reveal anim="fadeInUp" delay={delay} className="h-full">
      <div className={cardClass}>
        <IconBox icon={icon} title={title} desc={desc} align="left" size="sm" gap="gap-[5px]" />
      </div>
    </Reveal>
  );
}
