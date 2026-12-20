"use client";

import React, { useId } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export interface Slide {
  id?: string | number;
  src: string;
  label: string;
}

type SliderVariant = "main" | "categories";

interface CommonSliderProps {
  slides: Slide[];
  variant: SliderVariant;
  swiperOptions?: SwiperOptions;
  className?: string;
}

const VARIANT_CONFIG: Record<
  SliderVariant,
  {
    wrapperClass: string;
    slideClass: string;
    cardClass: string;
    imageClass: string;
    showOverlay: boolean;
    showArrows: boolean;
    showPagination: boolean;
    showLabel: boolean;
    labelClass?: string;
  }
> = {
  main: {
    wrapperClass: "relative rounded-2xl overflow-hidden bg-emerald-700",
    slideClass: "relative",
    cardClass: "relative w-full h-72 sm:h-88 md:h-[420px]",
    imageClass: "object-cover w-full h-full",
    showOverlay: true,
    showArrows: true,
    showPagination: true,
    showLabel: false,
  },
  categories: {
    wrapperClass: "relative",
    slideClass: "h-auto",
    cardClass:
      "bg-white border border-gray-100 rounded-xl m-2 p-4 sm:p-5 flex flex-col items-center justify-center gap-3 hover:border-emerald-500/40 hover:shadow-sm transition-all cursor-pointer",
    imageClass: "size-16 sm:size-20 rounded-full object-cover bg-gray-100",
    showOverlay: false,
    showArrows: false,
    showPagination: false,
    showLabel: true,
    labelClass:
      "text-xs sm:text-sm font-medium text-slate-700 text-center line-clamp-2",
  },
};

export default function CommonSlider({
  slides,
  variant,
  swiperOptions,
  className = "",
}: CommonSliderProps) {
  const uid = useId().replace(/:/g, "");
  const prevClass = `swiper-prev-${uid}`;
  const nextClass = `swiper-next-${uid}`;
  const paginationClass = `swiper-pagination-${uid}`;

  const config = VARIANT_CONFIG[variant];

  return (
    <div className={`${config.wrapperClass} ${className}`}>
      <Swiper
        modules={[Navigation, Pagination]}
        navigation={
          config.showArrows
            ? {
                prevEl: `.${prevClass}`,
                nextEl: `.${nextClass}`,
              }
            : false
        }
        pagination={
          config.showPagination
            ? {
                el: `.${paginationClass}`,
                clickable: true,
                renderBullet: (_index, bulletClassName) =>
                  `<span class="${bulletClassName} w-2.5! h-2! rounded-full! bg-white/60! opacity-100! transition-all [&.swiper-pagination-bullet-active]:w-6! [&.swiper-pagination-bullet-active]:bg-white!"></span>`,
              }
            : false
        }
        {...swiperOptions}
      >
        {slides.map((slide) => (
          <SwiperSlide
            key={slide.id ?? `${slide.label}`}
            className={config.slideClass}
          >
            <div className={config.cardClass}>
              <Image
                src={slide.src}
                alt={slide.label}
                width={variant === "main" ? 1920 : 200}
                height={variant === "main" ? 500 : 200}
                unoptimized
                className={config.imageClass}
              />

              {config.showOverlay && (
                <>
                  <div className="absolute inset-0 bg-linear-to-r from-emerald-900/80 via-emerald-700/65 to-emerald-600/35" />
                  <div className="relative z-10 h-full flex flex-col justify-center px-10 sm:px-16 md:px-20 max-w-2xl text-white">
                    <h2 className="text-2xl sm:text-4xl md:text-[42px] font-bold leading-tight">
                      Fresh Products Delivered to your Door
                    </h2>
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-emerald-50/95">
                      Get 20% off your first order
                    </p>
                    <div className="mt-5 sm:mt-6 flex items-center gap-3">
                      <button
                        type="button"
                        className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-md bg-white text-emerald-700 text-xs sm:text-sm font-semibold hover:bg-emerald-50 transition-colors cursor-pointer"
                      >
                        Shop Now
                      </button>
                      <button
                        type="button"
                        className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-md border border-white/80 text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        View Deals
                      </button>
                    </div>
                  </div>
                </>
              )}

              {config.showLabel && (
                <h3 className={config.labelClass}>{slide.label}</h3>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {config.showArrows && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            className={`${prevClass} hidden sm:flex size-9 md:size-10 rounded-full bg-white text-slate-700 shadow items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 hover:scale-105 transition-transform cursor-pointer`}
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            className={`${nextClass} hidden sm:flex size-9 md:size-10 rounded-full bg-white text-slate-700 shadow items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 hover:scale-105 transition-transform cursor-pointer`}
          >
            <ChevronRight className="size-5" />
          </button>
        </>
      )}

      {config.showPagination && (
        <div
          className={`${paginationClass} bottom-3.5! w-auto! left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5`}
        />
      )}
    </div>
  );
}
