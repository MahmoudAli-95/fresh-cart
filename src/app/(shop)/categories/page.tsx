import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Layers } from "lucide-react";
import { getCategories } from "@/services/categories.service";
import type { Category } from "@/interfaces/category.interface";

export default async function CategoriesPage() {
  const response = await getCategories();
  const categories: Category[] = response?.data ?? [];

  return (
    <section className="min-h-screen bg-slate-50/40 pb-14">
      <div className="bg-emerald-500 bg-linear-to-r from-emerald-500 to-green-500 text-white">
        <div className="container mx-auto px-4 max-w-6xl py-8 sm:py-10 space-y-5">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/80">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">Categories</span>
          </nav>

          {/* Title & Icon */}
          <div className="flex items-center gap-4">
            <div className="size-12 sm:size-14 rounded-2xl bg-white/20 backdrop-blur-xs border border-white/25 flex items-center justify-center shrink-0 shadow-xs">
              <Layers className="size-6 sm:size-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                All Categories
              </h1>
              <p className="text-xs sm:text-sm text-emerald-50 mt-0.5">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="container mx-auto px-4 max-w-6xl py-8 sm:py-10">
        {categories.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center text-slate-500 text-sm">
            No categories available right now.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-5">
            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/categories/${category._id}`}
                className="group bg-white border border-slate-200/80 rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-200"
              >
                {/* Category Image */}
                <div className="relative w-full aspect-square rounded-xl bg-slate-50 overflow-hidden mb-3">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Category Name */}
                <h2 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors leading-snug">
                  {category.name}
                </h2>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
