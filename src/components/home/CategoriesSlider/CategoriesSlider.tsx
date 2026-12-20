import CommonSlider from "@/components/shared/CommonSlider/CommonSlider";
import { getCategories } from "@/services/categories.service";
import { CategoryResponse } from "@/types/response.type";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const categoriesOptions = {
  breakpointsBase: "container",
  slidesPerView: 1,
  breakpoints: {
    640: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 4 },
    1280: { slidesPerView: 5 },
  },
};

export default async function CategoriesSlider() {
  const categories: CategoryResponse = await getCategories();
  const slides = categories.data.map((slide) => {
    return {
      id: slide._id,
      src: slide.image,
      label: slide.name,
    };
  });

  return (
    <section className="py-6 sm:py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-1 h-6 sm:h-7 rounded-full bg-emerald-600 shrink-0"
            />
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              Shop By <span className="text-emerald-600">Category</span>
            </h2>
          </div>

          <Link
            href="/categories"
            className="group inline-flex items-center gap-1.5 self-end sm:self-auto text-xs sm:text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <CommonSlider
          slides={slides}
          variant="categories"
          swiperOptions={categoriesOptions}
        />
      </div>
    </section>
  );
}
