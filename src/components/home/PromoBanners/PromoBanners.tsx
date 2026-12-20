import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Sparkles } from "lucide-react";

interface PromoBannerItem {
  id: string;
  badge: string;
  badgeIcon: "flame" | "sparkles";
  title: string;
  subtitle: string;
  discountText: string;
  promoCode: string;
  ctaLabel: string;
  href: string;
  gradientClass: string;
  badgeBgClass: string;
  accentCircleClass: string;
  ctaTextClass: string;
}

const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: "fresh-organic-fruits",
    badge: "Deal of the Day",
    badgeIcon: "flame",
    title: "Fresh Organic Fruits",
    subtitle: "Get up to 40% off on selected organic fruits",
    discountText: "40% OFF",
    promoCode: "ORGANIC40",
    ctaLabel: "Shop Now",
    href: "/products?deal=organic40",
    gradientClass: "from-emerald-500 via-emerald-600 to-teal-700",
    badgeBgClass: "bg-white/20 text-white",
    accentCircleClass: "bg-white/10",
    ctaTextClass: "text-emerald-700 hover:bg-emerald-50",
  },
  {
    id: "exotic-vegetables",
    badge: "New Arrivals",
    badgeIcon: "sparkles",
    title: "Exotic Vegetables",
    subtitle: "Discover our latest collection of premium vegetables",
    discountText: "25% OFF",
    promoCode: "FRESH25",
    ctaLabel: "Explore Now",
    href: "/products?deal=fresh25",
    gradientClass: "from-amber-500 via-orange-500 to-rose-500",
    badgeBgClass: "bg-white/20 text-white",
    accentCircleClass: "bg-white/15",
    ctaTextClass: "text-orange-600 hover:bg-orange-50",
  },
];

export default function PromoBanners() {
  return (
    <section className="py-6 sm:py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PROMO_BANNERS.map((banner) => {
            const BadgeIcon = banner.badgeIcon === "flame" ? Flame : Sparkles;

            return (
              <div
                key={banner.id}
                className={`relative overflow-hidden rounded-2xl bg-linear-to-r ${banner.gradientClass} p-6 sm:p-8 text-white shadow-sm`}
              >
                {/* Decorative Circles */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-10 -right-10 size-36 sm:size-44 rounded-full ${banner.accentCircleClass}`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-12 -left-10 size-32 sm:size-40 rounded-full ${banner.accentCircleClass}`}
                />

                <div className="relative z-10 flex flex-col items-start justify-between h-full space-y-4">
                  {/* Badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-xs ${banner.badgeBgClass}`}
                  >
                    <BadgeIcon className="size-3.5 shrink-0" />
                    <span>{banner.badge}</span>
                  </span>

                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight leading-snug">
                      {banner.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-white/90">
                      {banner.subtitle}
                    </p>
                  </div>

                  {/* Discount & Code */}
                  <div className="flex flex-wrap items-baseline gap-2.5 pt-0.5">
                    <span className="text-xl sm:text-2xl font-extrabold tracking-tight">
                      {banner.discountText}
                    </span>
                    <span className="text-xs text-white/85">
                      Use code:{" "}
                      <strong className="font-bold tracking-wide text-white">
                        {banner.promoCode}
                      </strong>
                    </span>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-1">
                    <Link
                      href={banner.href}
                      className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-2xs transition-colors ${banner.ctaTextClass}`}
                    >
                      <span>{banner.ctaLabel}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
