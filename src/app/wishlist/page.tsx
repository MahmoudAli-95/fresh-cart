export const instant = false;

import React from "react";
import Link from "next/link";
import { ArrowLeft, Heart, LogIn } from "lucide-react";
import type {
  WishlistDetails,
  WishlistResponse,
} from "@/interfaces/wishlist.interface"; // عدّل المسار حسب مشروعك
import ProductWishlistRow from "@/components/wishlist/ProductWishlistRow";
import { getUserWishlist } from "@/actions/wishlist.actions";

export default async function Wishlistpage() {
  const response = (await getUserWishlist()) as
    | WishlistResponse
    | { status: string; message: string };

  const isUnauthorized =
    response?.status === "failed" || response?.status === "faild";

  const items: WishlistDetails[] =
    !isUnauthorized && Array.isArray((response as WishlistResponse)?.data)
      ? (response as WishlistResponse).data
      : [];

  const savedCount =
    !isUnauthorized && typeof (response as WishlistResponse)?.count === "number"
      ? (response as WishlistResponse).count
      : items.length;

  return (
    <section className="min-h-screen bg-slate-50/50 py-6 sm:py-10 px-4">
      <div className="w-full max-w-6xl mx-auto space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
          <Link href="/" className="hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-700">Wishlist</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3.5">
          <div className="size-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 flex items-center justify-center shrink-0">
            <Heart className="size-5 fill-rose-500" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              My Wishlist
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              {savedCount} {savedCount === 1 ? "item" : "items"} saved
            </p>
          </div>
        </div>

        {/* Content */}
        {isUnauthorized ? (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-3 shadow-xs">
            <div className="size-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
              <Heart className="size-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Please Login First
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Sign in to view and manage your saved wishlist items.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <LogIn className="size-4" />
              <span>Sign In</span>
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-3 shadow-xs">
            <div className="size-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Heart className="size-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Your wishlist is empty
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Save your favorite products to easily find them later.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs divide-y divide-slate-100">
              {/* Column Headers */}
              <div className="hidden md:grid md:grid-cols-12 items-center gap-4 px-6 py-3.5 bg-slate-50/70 text-xs font-medium text-slate-400">
                <div className="md:col-span-6">Product</div>
                <div className="md:col-span-2 text-center">Price</div>
                <div className="md:col-span-2 text-center">Status</div>
                <div className="md:col-span-2 text-right">Actions</div>
              </div>

              {items.map((item) => (
                <ProductWishlistRow key={item._id} item={item} />
              ))}
            </div>

            {/* Footer Link */}
            <div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 hover:text-emerald-600 transition-colors"
              >
                <ArrowLeft className="size-3.5" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
