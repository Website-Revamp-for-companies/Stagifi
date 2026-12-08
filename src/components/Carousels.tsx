"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRef } from "react";
import type { Swiper as SwiperT } from "swiper";
import { testimonials } from "@/lib/site";

/** Elementor Image Carousel (logos: 5 per view, autoplay 5s, loop, no nav). */
export function ImageCarousel({
  images,
  perView = 5,
  dots = false,
  arrows = false,
  imgClass = "mx-auto max-h-[90px] w-auto object-contain",
  space = 10,
}: {
  images: { src: string; alt?: string }[];
  perView?: number;
  dots?: boolean;
  arrows?: boolean;
  imgClass?: string;
  space?: number;
}) {
  return (
    <Swiper
      className="stagifi-swiper"
      modules={[Autoplay, Pagination, Navigation]}
      loop
      speed={500}
      autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={dots ? { clickable: true } : false}
      navigation={arrows}
      spaceBetween={space}
      slidesPerView={1}
      breakpoints={{ 640: { slidesPerView: Math.min(2, perView) }, 1025: { slidesPerView: perView } }}
    >
      {images.map((im, i) => (
        <SwiperSlide key={i} className="!flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={im.src} alt={im.alt ?? ""} className={imgClass} loading="lazy" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

/** Elementor Testimonial Carousel: 3 per view, 47px gap, arrows + bullets, autoplay 5s, pause on hover. */
export function TestimonialCarousel() {
  const sw = useRef<SwiperT | null>(null);
  return (
    <div className="relative">
      <button
        aria-label="Previous"
        onClick={() => sw.current?.slidePrev()}
        className="absolute -left-2 top-[85px] z-10 hidden text-[20px] text-black/20 hover:text-black/50 md:block xl:-left-10"
      >
        <FaChevronLeft />
      </button>
      <button
        aria-label="Next"
        onClick={() => sw.current?.slideNext()}
        className="absolute -right-2 top-[85px] z-10 hidden text-[20px] text-black/20 hover:text-black/50 md:block xl:-right-10"
      >
        <FaChevronRight />
      </button>
      <Swiper
        className="stagifi-swiper"
        modules={[Autoplay, Pagination]}
        onSwiper={(s) => (sw.current = s)}
        loop
        speed={500}
        autoplay={{ delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: true }}
        pagination={{ clickable: true }}
        spaceBetween={10}
        slidesPerView={1}
        breakpoints={{ 768: { slidesPerView: 2, spaceBetween: 10 }, 1025: { slidesPerView: 3, spaceBetween: 47 } }}
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.name} className="!h-auto">
            <div className="flex h-full flex-col items-center justify-between overflow-hidden rounded-[20px] border-2 border-primary bg-white p-5 text-center">
              <p className="text-[16px] leading-[22px] text-[#333]">{t.quote}</p>
              <div className="mt-5 flex items-center gap-4 text-left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.img} alt={t.name} width={42} height={42} className="h-[42px] w-[42px] rounded-full object-cover" />
                <div className="text-[14px] leading-[18px]">
                  <div className="font-bold text-[#222]">{t.name}</div>
                  <div className="text-primary">{t.title}</div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
