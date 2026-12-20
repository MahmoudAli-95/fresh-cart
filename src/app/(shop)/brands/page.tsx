import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Tag } from "lucide-react";
import type { Brand } from "@/interfaces/brand.interface";
import { getBrands } from "@/services/brand.service";

export default async function BrandsPage() {
  const response = await getBrands();
  const brands: Brand[] = Array.isArray(response)
    ? response
    : Array.isArray(response?.data)
      ? response.data
      : [];

  return (
    <section className="min-h-screen bg-slate-50/50 pb-14">
      <div className="bg-linear-to-r from-violet-500 via-purple-500 to-fuchsia-500 text-white">
        <div className="container mx-auto px-4 max-w-6xl py-8 sm:py-10 space-y-5">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/80">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">Brands</span>
          </nav>

          {/* Title & Icon */}
          <div className="flex items-center gap-4">
            <div className="size-12 sm:size-14 rounded-2xl bg-white/20 backdrop-blur-xs border border-white/25 flex items-center justify-center shrink-0 shadow-xs">
              <Tag className="size-6 sm:size-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Top Brands
              </h1>
              <p className="text-xs sm:text-sm text-purple-100 mt-0.5">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Brands Grid */}
      <div className="container mx-auto px-4 max-w-6xl py-8 sm:py-10">
        {brands.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center text-slate-500 text-sm">
            No brands available right now.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 sm:gap-5">
            {brands.map((brand) => (
              <Link
                key={brand._id}
                href={`/brands/${brand._id}`}
                className="group bg-white border border-slate-200/80 rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-between text-center shadow-xs hover:shadow-md hover:border-purple-300 transition-all duration-200"
              >
                {/* Brand Logo Box */}
                <div className="relative w-full aspect-4/3 rounded-xl bg-slate-50/90 border border-slate-100 p-3 flex items-center justify-center overflow-hidden mb-3">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 16vw"
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Brand Name */}
                <h2 className="text-xs sm:text-[13px] font-semibold text-slate-700 group-hover:text-purple-700 transition-colors line-clamp-1">
                  {brand.name}
                </h2>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
