import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/lib/site";

/** "Need Help? Chat with us" WhatsApp button (bottom-right), as on the live site. */
export default function FloatingWidgets() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener"
      className="group fixed bottom-[22px] right-[22px] z-[90] flex items-center gap-2"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="hidden rounded-[3px] bg-[#f5f5f5] px-[10px] py-[6px] text-[11px] text-[#333] shadow-[0_0_10px_rgba(0,0,0,0.15)] transition-transform duration-300 group-hover:-translate-x-1 sm:inline-block">
        Need Help? <strong>Chat with us</strong>
      </span>
      <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#2db742] text-white shadow-[0_4px_10px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-105">
        <FaWhatsapp className="h-[26px] w-[26px]" />
      </span>
    </a>
  );
}
