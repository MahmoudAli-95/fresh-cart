import React from "react";
import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";

interface FeatureItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  iconWrapperClass: string;
  iconClass: string;
}

const features: FeatureItem[] = [
  {
    id: "shipping",
    title: "Free Shipping",
    subtitle: "On orders over 500 EGP",
    icon: Truck,
    iconWrapperClass: "bg-rose-50/80",
    iconClass: "text-blue-600",
  },
  {
    id: "payment",
    title: "Secure Payment",
    subtitle: "100% secure transactions",
    icon: ShieldCheck,
    iconWrapperClass: "bg-emerald-50/80",
    iconClass: "text-emerald-600",
  },
  {
    id: "returns",
    title: "Easy Returns",
    subtitle: "14-day return policy",
    icon: RotateCcw,
    iconWrapperClass: "bg-slate-100",
    iconClass: "text-amber-500",
  },
  {
    id: "support",
    title: "24/7 Support",
    subtitle: "Dedicated support team",
    icon: Headphones,
    iconWrapperClass: "bg-purple-50/70",
    iconClass: "text-purple-500",
  },
];

export default function FeaturesStrip() {
  return (
    <section className="bg-slate-50/70 py-5 sm:py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="bg-white border border-gray-100 rounded-xl px-4 py-2.5 sm:px-5 sm:py-3 flex items-center gap-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <div
                  className={`size-11 sm:size-12 rounded-full flex items-center justify-center shrink-0 ${feature.iconWrapperClass}`}
                >
                  <Icon className={`size-5 ${feature.iconClass}`} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm sm:text-[15px] font-bold text-slate-800 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-snug mt-0.5">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
