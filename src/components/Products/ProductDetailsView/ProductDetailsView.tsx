"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Star, Minus, Plus, Zap } from "lucide-react";
import Image from "next/image";
import AddtoCartbutton from "@/components/shared/AddtoCartbutton/AddtoCartbutton";
import AddToWishlistbutton from "@/components/shared/AddToWishlistbutton/AddToWishlistbutton";

interface ProductDetailsDesignProps {
  product?: {
    _id?: string;
    title?: string;
    description?: string;
    price?: number;
    priceAfterDiscount?: number;
    quantity?: number;
    sold?: number;
    imageCover?: string;
    images?: string[];
    ratingsAverage?: number;
    ratingsQuantity?: number;
    category?: { _id?: string; name?: string };
    subcategory?: { _id?: string; name?: string }[];
    brand?: { _id?: string; name?: string };
  };
}

export default function ProductDetailsDesign({
  product,
}: ProductDetailsDesignProps) {
  const title = product?.title || "Woman Shawl";
  const description =
    product?.description ||
    "Material Polyester Blend Colour Name Multicolour Department Women";
  const price = product?.price ?? 149;
  const quantity = product?.quantity ?? 220;
  const sold = product?.sold ?? 4.565875507206704e307;
  const rating = product?.ratingsAverage ?? 4.8;
  const reviewsCount = product?.ratingsQuantity ?? 18;
  const categoryName = product?.category?.name || "Women's Fashion";
  const subcategoryName = product?.subcategory?.[0]?.name || "Women's Clothing";
  const brandName = product?.brand?.name || "DeFacto";
  const mainImage =
    product?.imageCover ||
    product?.images?.[0] ||
    "https://ecommerce.routemisr.com/Route-Academy-products/1680399913757-cover.jpeg";

  const thumbnails = product?.images?.length ? product.images : [mainImage];
  const [selectedImage, setSelectedImage] = useState<string>(mainImage);
  const [productQuantity, setProductQuantity] = useState<number>(1);
  const [totalPrice, setTotalPrice] = useState<number>(price);
  function onPlus() {
    setProductQuantity(productQuantity + 1);
    setTotalPrice(totalPrice + price);
  }
  function onMinus() {
    setProductQuantity(productQuantity - 1);
    setTotalPrice(totalPrice - price);
  }
  return (
    <>
      <section className="py-6 sm:py-10 bg-slate-50/40">
        <div className="container mx-auto px-4 space-y-8">
          {/* Mini nav */}
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <Link href={"/"} className="hover:text-emerald-600 transition-all">
              Home
            </Link>
            <ChevronRight className="size-3.5 text-slate-400 shrink-0" />
            <Link
              href={`/${categoryName}`}
              className="hover:text-emerald-600 transition-all"
            >
              {categoryName}
            </Link>
            <ChevronRight className="size-3.5 text-slate-400 shrink-0" />
            <Link
              href={`/${subcategoryName}`}
              className="hover:text-emerald-600 transition-all"
            >
              {subcategoryName}
            </Link>
            <ChevronRight className="size-3.5 text-slate-400 shrink-0" />
            <span className="font-medium text-slate-800">{title}</span>
          </nav>
          {/* Top Section: Gallery + Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Product Gallery */}
            <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-4 sm:p-5 space-y-4">
              {/* Main img */}
              <div className="bg-slate-50/70 rounded-xl h-72 sm:h-96 flex items-center justify-center overflow-hidden p-4">
                <Image
                  src={selectedImage}
                  alt={title}
                  className="max-h-full w-auto object-contain"
                  width={300}
                  height={400}
                />
              </div>
              {/* Thumbnails img */}
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {thumbnails.slice(0, 5).map((img) => {
                  const isSelected = selectedImage === img;
                  return (
                    <button
                      type="button"
                      key={`img`}
                      onClick={() => setSelectedImage(img)}
                      className={`h-16 sm:h-20 rounded-xl bg-slate-50/70 p-1.5 flex items-center justify-center border overflow-hidden ${
                        isSelected
                          ? "border-slate-800 ring-1 ring-slate-800"
                          : "border-slate-200/70"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${title}`}
                        className="max-h-full w-auto object-contain"
                        width={100}
                        height={200}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
            {/* Right: Product Info & Actions */}
            <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 space-y-5">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold">
                  {categoryName}
                </span>
                <span className="rounded-full bg-slate-100 text-slate-600 px-3 py-1 text-xs font-semibold">
                  {brandName}
                </span>
              </div>
              {/* Title & Rating */}
              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  {title}
                </h1>
                <div className="flex items-center gap-2">
                  <Star size={15} className="fill-amber-400 text-amber-400" />
                  <span className="text-xs sm:text-sm font-medium text-slate-500">
                    {rating} ({reviewsCount} Reviews)
                  </span>
                </div>
                {/* Price & Stock */}
                <div className="space-y-2.5 pb-4 border-b border-slate-100"></div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {price} EGP
                </div>
                <div>
                  {quantity > 0 ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold">
                      <span className="size-1.5 rounded-full bg-emerald-600" />
                      In Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-red-700 px-3 py-1 text-xs font-semibold">
                      <span className="size-1.5 rounded-full bg-red-600" />
                      Out of Stock
                    </span>
                  )}
                </div>
              </div>
              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {description}
              </p>

              {/* Quantity */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  Quantity
                </span>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white">
                    <button
                      disabled={productQuantity == 1}
                      onClick={() => onMinus()}
                      type="button"
                      className="size-10 flex items-center justify-center text-slate-600"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-slate-900">
                      {productQuantity}
                    </span>
                    <button
                      onClick={() => onPlus()}
                      type="button"
                      className="size-10 flex items-center justify-center text-slate-600"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                  <div className=" flex flex-col gap-3">
                    <span className="text-xs text-slate-400">
                      {quantity} available
                    </span>
                    <span className="text-xs text-slate-400">{sold} Sold</span>
                  </div>
                </div>
              </div>
              {/* Total Price */}
              <div className="rounded-xl bg-slate-50/90 border border-slate-100 px-4 py-3 flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-slate-500">
                  Total Price:
                </span>
                <span className="text-base sm:text-lg font-extrabold text-emerald-600">
                  {totalPrice.toFixed(2)} EGP
                </span>
              </div>
              {/* Main Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <AddtoCartbutton
                  className="h-11 px-5 rounded-xl bg-emerald-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
                  productId={product?._id ?? ""}
                />

                <button
                  type="button"
                  className="h-11 px-5 rounded-xl bg-slate-900 text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <Zap className="size-4" />
                  <span>Buy Now</span>
                </button>
              </div>
              {/* Wishlist & Share */}
              <div className="flex items-center gap-2.5">
                <AddToWishlistbutton
                  productId={product?._id ?? ""}
                  label="Add to Wishlist"
                  className="flex-1 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
