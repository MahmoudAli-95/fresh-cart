export const instant = false;

import React from "react";
import Link from "next/link";
import { getCartUser } from "@/actions/cart.action";
import { CartDetails } from "@/interfaces/cart.interface";
import {
  ShoppingCart,
  Truck,
  Tag,
  Lock,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import ProductCartRow from "@/components/cart/ProductCartRow/ProductCartRow";
import ClearAllProducts from "@/components/cart/ClearAllProducts/ClearAllProducts";

export default async function Cartpage() {
  const response = await getCartUser();
  const data: CartDetails = response.data;
  const products = data?.products ?? [];
  const itemsCount = response?.numOfCartItems ?? 0;
  const subtotal = data?.totalCartPrice ?? 0;
  const shippingFee = subtotal >= 500 || subtotal === 0 ? 0 : 50;
  const totalPrice = subtotal + shippingFee;

  return (
    <section className="min-h-screen bg-slate-50/70 py-6 md:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="transition-colors hover:text-emerald-600">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-slate-700">Shopping Cart</span>
        </nav>

        {/* Page Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Shopping Cart
            </h1>
            <p className="text-sm text-slate-500">
              You have
              <span className="font-semibold text-emerald-600">
                {itemsCount} {itemsCount === 1 ? "item" : "items"}
              </span>
              in your cart
            </p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Products List */}
          <div className="space-y-4 lg:col-span-8">
            {products.map((product) => {
              return <ProductCartRow key={product._id} product={product} />;
            })}

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-2 text-sm">
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 font-medium text-emerald-600 transition-colors hover:text-emerald-700"
              >
                <ArrowLeft className="h-4 w-4" />
                Continue Shopping
              </Link>

              <ClearAllProducts />
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:sticky lg:top-24 lg:col-span-4">
            <div className="bg-emerald-600 px-5 py-4 text-white">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                <h2 className="text-lg font-bold">Order Summary</h2>
              </div>
              <p className="mt-0.5 text-xs text-emerald-100">
                {itemsCount} {itemsCount === 1 ? "item" : "items"} in your cart
              </p>
            </div>

            <div className="space-y-4 p-5">
              {shippingFee === 0 && (
                <div className="flex items-start gap-3 rounded-xl bg-emerald-50/90 p-3.5 text-emerald-800">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Free Shipping!</p>
                    <p className="text-xs text-emerald-700">
                      You qualify for free delivery
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-2.5 border-b border-slate-100 pb-4 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800">
                    {subtotal.toLocaleString()} EGP
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald-600">
                    {shippingFee === 0 ? "FREE" : `${shippingFee} EGP`}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-base font-bold text-slate-900">
                  Total
                </span>
                <div className="text-right">
                  <span className="text-xl font-extrabold text-slate-900">
                    {totalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    EGP
                  </span>
                </div>
              </div>

              {/* Static Buttons */}
              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700"
              >
                <Tag className="h-3.5 w-3.5" />
                Apply Promo Code
              </button>

              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                <Link href={"/checkout"} className="flex gap-2">
                  <Lock className="h-4 w-4" />
                  Secure Checkout
                </Link>
              </button>

              <div className="flex items-center justify-center gap-5 pt-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Secure Payment
                </span>
                <span className="inline-flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5 text-sky-600" />
                  Fast Delivery
                </span>
              </div>

              <div className="pt-1 text-center">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
