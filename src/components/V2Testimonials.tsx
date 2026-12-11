"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { useInView } from "@/lib/useInView";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";
import type { Swiper as SwiperT } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { testimonials } from "@/lib/site";

/** v2 client-perspective band: auto-scrolling testimonial cards. */
export default function V2Testimonials({
  eyebrow = "Client perspectives",
  heading = "What clients say about working with Stagifi.",
}: { eyebrow?: string; heading?: string }) {
  const swiper = useRef<SwiperT | null>(null);
  const band = useRef<HTMLElement>(null);
  const visible = useInView(band, { margin: "0px" });
  // Autoplay only while the band is on screen.
  useEffect(() => {
    const auto = swiper.current?.autoplay;
    if (!auto) return;
    if (visible) { if (!auto.running) auto.start(); } else if (auto.running) auto.stop();
  }, [visible]);
  const slides = testimonials.length < 6 ? [...testimonials, ...testimonials] : testimonials;
  return (
    <section ref={band} className="v2-testimonials">
      <div className="v2-wrap">
        <div className="v2-testimonial-head">
          <div data-reveal="up">
            <p className="v2-eyebrow">{eyebrow}</p>
            <h2 className="v2-heading">{heading}</h2>
          </div>
          <div className="v2-slider-nav" data-reveal="fade">
            <button type="button" aria-label="Previous testimonial" onClick={() => swiper.current?.slidePrev()}>←</button>
            <button type="button" aria-label="Next testimonial" onClick={() => swiper.current?.slideNext()}>→</button>
          </div>
        </div>
        <div data-reveal="up" style={{ "--d": "120ms" } as React.CSSProperties}>
          <Swiper
            className="v2-testimonial-swiper"
            modules={[Autoplay, Pagination, A11y]}
            onSwiper={(s) => { swiper.current = s; }}
            loop
            speed={650}
            autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1.08}
            breakpoints={{ 700: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
          >
            {slides.map((t, i) => (
              <SwiperSlide key={`${t.name}-${i}`} className="!h-auto">
                <figure className="v2-testimonial-card">
                  <span className="v2-quote-mark" aria-hidden>“</span>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <img src={t.img} alt="" loading="lazy" />
                    <span><strong>{t.name}</strong><small>{t.title}</small></span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
