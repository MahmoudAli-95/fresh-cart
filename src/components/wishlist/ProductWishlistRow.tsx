"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { WishlistDetails } from "@/interfaces/wishlist.interface";
import AddtoCartbutton from "../shared/AddtoCartbutton/AddtoCartbutton";
import { removeProductFromWishlist } from "@/actions/wishlist.actions";
import { toast } from "@/components/ui/toast";
import { useWishlist } from "@/context/WishlistContext";

interface ProductWishlistRowProps {
  item: WishlistDetails;
}

export default function ProductWishlistRow({
  item,
}: ProductWishlistRowProps) {
  const [isRemoving, setIsRemoving] = React.useState(false);
  const {
    updateNumOfWishlistItems,
    decrementNumOfWishlistItems,
  } = useWishlist();
  const isInStock = (item.quantity ?? 0) > 0;
  const productHref = `/products/${item._id}`;

  async function handleRemove() {
    setIsRemoving(true);

    try {
      const data = await removeProductFromWishlist(item._id);

      if (data.status === "success") {
        if (typeof data.count === "number") {
          updateNumOfWishlistItems(data.count);
        } else {
          decrementNumOfWishlistItems();
        }

        toast.add({
          type: "success",
          description: data.message,
        });
      } else {
        toast.add({
          type: "error",
          description: data.message,
        });
      }
    } finally {
      setIsRemoving(false);
    }
  }

  return (
    <div className="p-4 sm:px-6 sm:py-5 hover:bg-slate-50/40 transition-colors">
      {/* Mobile Layout */}
      <div className="flex flex-col gap-4 md:hidden">
        <div className="flex items-start gap-3.5">
          <Link
            href={productHref}
            className="relative size-20 rounded-xl bg-slate-50 border border-slate-200/70 p-2 flex items-center justify-center shrink-0 overflow-hidden"
          >
            <Image
              src={item.imageCover}
              alt={item.title}
              fill
              sizes="80px"
              className="object-contain p-1.5"
            />
          </Link>

          <div className="min-w-0 flex-1 space-y-1">
            <Link
              href={productHref}
              className="text-sm font-bold text-slate-900 hover:text-emerald-600 transition-colors line-clamp-2 leading-snug"
            >
              {item.title}
            </Link>
            <p className="text-xs text-slate-400 truncate">
              {item.category?.name}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-xs w-14">Price:</span>
            <span className="font-extrabold text-slate-900">
              {item.price.toLocaleString()} EGP
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-xs w-14">Status:</span>
            {isInStock ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                In Stock
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-600">
                <span className="size-1.5 rounded-full bg-rose-500" />
                Out of Stock
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5 pt-1">
          <AddtoCartbutton productId={item._id} />

          <button
            type="button"
            onClick={handleRemove}
            disabled={isRemoving}
            aria-label={`Remove ${item.title} from wishlist`}
            className="size-11 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-400 flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>

      {/* Tablet & Desktop Layout */}
      <div className="hidden md:grid md:grid-cols-12 items-center gap-4">
        {/* Product */}
        <div className="md:col-span-6 flex items-center gap-4 min-w-0">
          <Link
            href={productHref}
            className="relative size-16 rounded-xl bg-slate-50 border border-slate-200/70 p-2 flex items-center justify-center shrink-0 overflow-hidden"
          >
            <Image
              src={item.imageCover}
              alt={item.title}
              fill
              sizes="64px"
              className="object-contain p-1.5"
            />
          </Link>

          <div className="min-w-0">
            <Link
              href={productHref}
              className="block text-sm font-bold text-slate-900 hover:text-emerald-600 transition-colors line-clamp-2"
            >
              {item.title}
            </Link>
            <p className="text-xs text-slate-400 truncate mt-0.5">
              {item.category?.name}
            </p>
          </div>
        </div>

        {/* Price */}
        <div className="md:col-span-2 text-center">
          <span className="text-sm font-extrabold text-slate-900">
            {item.price.toLocaleString()} EGP
          </span>
        </div>

        {/* Status */}
        <div className="md:col-span-2 flex justify-center">
          {isInStock ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              In Stock
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-600">
              <span className="size-1.5 rounded-full bg-rose-500" />
              Out of Stock
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="md:col-span-2 flex items-center justify-end gap-2">
          <AddtoCartbutton productId={item._id} />
          <button
            type="button"
            onClick={handleRemove}
            disabled={isRemoving}
            aria-label={`Remove ${item.title} from wishlist`}
            className="size-11 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-400 flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
