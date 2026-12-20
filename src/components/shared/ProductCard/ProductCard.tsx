import React from "react";
import Image from "next/image";
import Link from "next/link";
import { RefreshCw, Eye, Star } from "lucide-react";
import { Product } from "@/interfaces/product.interface";
import AddtoCartbutton from "../AddtoCartbutton/AddtoCartbutton";
import AddToWishlistbutton from "../AddToWishlistbutton/AddToWishlistbutton";
interface ProductCardProps {
  product: Product;
}
export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    typeof product.priceAfterDiscount === "number" &&
    product.priceAfterDiscount > 0 &&
    product.priceAfterDiscount < product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.price - (product.priceAfterDiscount as number)) /
          product.price) *
          100,
      )
    : 0;

  const finalPrice = hasDiscount
    ? (product.priceAfterDiscount as number)
    : product.price;

  const rating = product.ratingsAverage || 0;
  const roundedHalf = Math.round(rating * 2) / 2;

  return (
    <article className="group bg-white border border-slate-100 rounded-xl p-3.5 sm:p-4 flex flex-col justify-between hover:border-emerald-500/30 hover:shadow-md transition-all">
      <div className="relative bg-slate-50/70 rounded-lg p-3 h-48 sm:h-52 flex items-center justify-center overflow-hidden">
        {hasDiscount && (
          <span className="absolute top-2.5 left-2.5 z-10 bg-rose-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded">
            -{discountPercentage}%
          </span>
        )}

        <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
          <AddToWishlistbutton
            productId={product._id}
            className="size-7 rounded-full bg-white border border-slate-200/80 text-slate-500 hover:text-rose-500 hover:border-rose-200 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
          />
          <button
            type="button"
            aria-label="Compare product"
            className="size-7 rounded-full bg-white border border-slate-200/80 text-slate-500 hover:text-emerald-600 hover:border-emerald-200 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
          >
            <RefreshCw className="size-3.5" />
          </button>
          <Link
            href={`/products/${product._id}`}
            aria-label="Quick view"
            className="size-7 rounded-full bg-white border border-slate-200/80 text-slate-500 hover:text-emerald-600 hover:border-emerald-200 flex items-center justify-center shadow-2xs transition-colors"
          >
            <Eye className="size-3.5" />
          </Link>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="w-full h-full flex items-center justify-center"
        >
          <Image
            src={product.imageCover}
            alt={product.title}
            width={220}
            height={220}
            className="max-h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </div>

      <div className="mt-3.5 flex-1 flex flex-col justify-between">
        <div>
          {product.category?.name && (
            <p className="text-[11px] text-slate-400 font-medium truncate">
              {product.category.name}
            </p>
          )}

          <Link href={`/products/${product._id}`}>
            <h3
              title={product.title}
              className="mt-1 text-xs sm:text-sm font-semibold text-slate-800 hover:text-emerald-600 transition-colors line-clamp-2 min-h-9 sm:min-h-10"
            >
              {product.title}
            </h3>
          </Link>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-800 line-clamp-2 min-h-9 sm:min-h-10">
            Sold: {product.sold}
          </p>

          <div className="mt-1.5 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, idx) => {
                const starNumber = idx + 1;
                const isFull = roundedHalf >= starNumber;
                const isHalf = !isFull && roundedHalf >= starNumber - 0.5;

                return (
                  <div
                    key={idx}
                    className="relative size-3 sm:size-3.5 flex items-center justify-center"
                  >
                    <Star className="size-full fill-slate-200 text-slate-200" />

                    {isFull && (
                      <Star className="size-full fill-amber-400 text-amber-400 absolute inset-0" />
                    )}

                    {isHalf && (
                      <div className="absolute inset-0 w-1/2 overflow-hidden">
                        <Star className="size-3 sm:size-3.5 fill-amber-400 text-amber-400" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              {product.ratingsAverage} ({product.ratingsQuantity})
            </span>
          </div>
        </div>

        <div className="mt-3.5 pt-2 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span
              className={`text-sm sm:text-[15px] font-bold ${
                hasDiscount ? "text-emerald-600" : "text-slate-900"
              }`}
            >
              {finalPrice} EGP
            </span>
            {hasDiscount && (
              <span className="text-[11px] sm:text-xs text-slate-400 line-through">
                {product.price} EGP
              </span>
            )}
          </div>

          <AddtoCartbutton
            className="size-8 sm:size-9 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            productId={product._id}
          />
        </div>
      </div>
    </article>
  );
}
