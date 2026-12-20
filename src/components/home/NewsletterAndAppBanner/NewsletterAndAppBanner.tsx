"use client";

import React, { useState } from "react";
import {
  Mail,
  Leaf,
  Truck,
  Tag,
  ArrowRight,
  Sparkles,
  Smartphone,
  Star,
} from "lucide-react";

const PERKS = [
  {
    id: "picks",
    label: "Fresh Picks Weekly",
    icon: Leaf,
  },
  {
    id: "delivery",
    label: "Free Delivery Codes",
    icon: Truck,
  },
  {
    id: "deals",
    label: "Members-Only Deals",
    icon: Tag,
  },
];

export default function NewsletterAndAppBanner() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-8 sm:py-10">
      <div className="container mx-auto px-4">
        <div className="rounded-3xl bg-linear-to-br from-emerald-50/80 via-white to-rose-50/40 border border-slate-100 shadow-[0_8px_30px_rgba(15,23,42,0.04)] p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left / Main: Newsletter Card */}
            <div className="lg:col-span-7 space-y-5">
              {/* Header Badge */}
              <div className="flex items-center gap-3">
                <div className="size-11 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-sm shrink-0">
                  <Mail className="size-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold tracking-wider uppercase text-emerald-600">
                    NEWSLETTER
                  </span>
                  <span className="block text-xs text-slate-500">
                    50,000+ subscribers
                  </span>
                </div>
              </div>

              {/* Heading & Subtitle */}
              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-slate-900 leading-tight">
                  Get the Freshest Updates{" "}
                  <span className="text-emerald-600">Delivered Free</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
                  Weekly recipes, seasonal offers &amp; exclusive member perks.
                </p>
              </div>

              {/* Perks Pills */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
                {PERKS.map((perk) => {
                  const Icon = perk.icon;
                  return (
                    <span
                      key={perk.id}
                      className="inline-flex items-center gap-2 w-fit bg-white border border-emerald-100 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
                    >
                      <span className="size-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <Icon className="size-3" />
                      </span>
                      <span>{perk.label}</span>
                    </span>
                  );
                })}
              </div>

              {/* Subscribe Form */}
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-lg pt-1"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 h-11 px-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer shrink-0"
                >
                  <span>{submitted ? "Subscribed!" : "Subscribe"}</span>
                  <ArrowRight className="size-4" />
                </button>
              </form>

              {/* Footer Note */}
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                <Sparkles className="size-3 text-amber-400 shrink-0" />
                <span>
                  {submitted
                    ? "Thanks for joining FreshCart updates!"
                    : "Unsubscribe anytime. No spam, ever."}
                </span>
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-slate-200/70 lg:pl-10">
              <div className="relative rounded-2xl bg-linear-to-br from-[#0c1d26] via-[#09151d] to-[#060d14] text-white p-6 sm:p-7 overflow-hidden shadow-md">
                <div className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-emerald-500/20 blur-2xl" />

                <div className="relative z-10 space-y-4">
                  {/* App Badge */}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-emerald-400">
                    <Smartphone className="size-3" />
                    <span>MOBILE APP</span>
                  </span>

                  {/* Title & Copy */}
                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                      Shop Faster on Our App
                    </h3>
                    <p className="text-xs text-slate-300/85 leading-relaxed">
                      Get app-exclusive deals &amp; 15% off your first order.
                    </p>
                  </div>

                  {/* Store Buttons */}
                  <div className="flex flex-col gap-2.5 pt-1">
                    <a
                      href="#app-store"
                      className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2.5 transition-colors"
                    >
                      {/* Apple Icon */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="size-5 text-white shrink-0"
                      >
                        <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                      </svg>
                      <div className="leading-tight">
                        <span className="block text-[9px] uppercase tracking-wider text-slate-300">
                          DOWNLOAD ON
                        </span>
                        <span className="block text-xs sm:text-sm font-semibold text-white">
                          App Store
                        </span>
                      </div>
                    </a>

                    <a
                      href="#google-play"
                      className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2.5 transition-colors"
                    >
                      {/* Google Play Icon */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="size-5 text-white shrink-0"
                      >
                        <path d="M3.609 1.814L13.792 12 3.61 22.186a1.98 1.98 0 0 1-.609-1.45V3.264c0-.567.236-1.08.608-1.45zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626c.882.51.882 1.347 0 1.857l-2.807 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                      </svg>
                      <div className="leading-tight">
                        <span className="block text-[9px] uppercase tracking-wider text-slate-300">
                          GET IT ON
                        </span>
                        <span className="block text-xs sm:text-sm font-semibold text-white">
                          Google Play
                        </span>
                      </div>
                    </a>
                  </div>

                  {/* Rating & Downloads */}
                  <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-300">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="size-3 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="font-semibold text-white">4.9</span>
                    <span>·</span>
                    <span>100K+ downloads</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
