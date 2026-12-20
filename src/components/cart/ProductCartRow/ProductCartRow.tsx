"use client";
import { removeProductFromCart, updateProductQty } from "@/actions/cart.action";
import { toast } from "@/components/ui/toast";
import { ProductCart } from "@/interfaces/cart.interface";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import React from "react";

interface ProductCartRowProps {
  product: ProductCart;
}

export default function ProductCartRow({ product }: ProductCartRowProps) {
  const lineTotal = product.price * product.count;
  const skuCode = product.product._id.slice(-6).toUpperCase();

  async function updateproductQuantity(productId: string, count: number) {
    const res = await updateProductQty(productId, count);
    if (res.status === "success") {
      toast.add({
        type: "success",
        description: res.message,
      });
    } else {
      toast.add({
        type: "success",
        description: res.message,
      });
    }
  }

  async function deleteProduct(productId: string) {
    const res = await removeProductFromCart(productId);
    if (res.status === "success") {
      toast.add({
        type: "success",
        description: res.message,
      });
    } else {
      toast.add({
        type: "success",
        description: res.message,
      });
    }
  }
  return (
    <>
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-shadow hover:shadow-sm sm:flex-row sm:items-center sm:p-5">
        {/* Thumbnail + Info */}
        <div className="flex items-start gap-4 sm:items-center">
          <div className="flex shrink-0 flex-col items-center gap-2">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-1.5 sm:h-24 sm:w-24">
              <Image
                width={50}
                height={50}
                src={product.product.imageCover}
                alt={product.product.title}
                className="h-full w-full object-contain"
              />
            </div>
            {product.product.quantity > 0 && (
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                ✓ In Stock
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <h2 className="line-clamp-2 text-base font-semibold text-slate-900">
              {product.product.title}
            </h2>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              {product.product.category?.name && (
                <span className="rounded-md bg-emerald-50/80 px-2 py-0.5 font-medium text-emerald-700">
                  {product.product.category.name}
                </span>
              )}
              <span>·</span>
              <span>SKU: {skuCode}</span>
            </div>

            <div className="pt-0.5 text-sm">
              <span className="font-bold text-emerald-600">
                {product.price} EGP
              </span>
              <span className="text-xs text-slate-400">per unit</span>
            </div>

            <div className="pt-1">
              <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50/60 p-0.5">
                <button
                  onClick={() =>
                    updateproductQuantity(
                      product.product._id,
                      product.count - 1,
                    )
                  }
                  type="button"
                  aria-label="Decrease quantity"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-white hover:text-slate-900"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>

                <span className="min-w-8 px-2 text-center text-sm font-semibold text-slate-800">
                  {product.count}
                </span>

                <button
                  onClick={() =>
                    updateproductQuantity(
                      product.product._id,
                      product.count + 1,
                    )
                  }
                  type="button"
                  aria-label="Increase quantity"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-emerald-600 text-white transition-colors hover:bg-emerald-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:justify-center sm:gap-3 sm:border-t-0 sm:pt-0">
          <div className="sm:text-right">
            <p className="text-xs text-slate-400">Total</p>
            <p className="text-base font-bold text-slate-900">
              {lineTotal.toLocaleString()}
              <span className="text-xs font-medium text-slate-500">EGP</span>
            </p>
          </div>

          <button
            onClick={() => deleteProduct(product.product._id)}
            type="button"
            aria-label="Remove item"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-rose-100 bg-rose-50/70 text-rose-500 transition-colors hover:bg-rose-100 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
