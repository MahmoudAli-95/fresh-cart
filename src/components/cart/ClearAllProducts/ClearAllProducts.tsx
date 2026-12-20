"use client";
import { clearProductFromCart } from "@/actions/cart.action";
import { toast } from "@/components/ui/toast";
import { Trash2 } from "lucide-react";
import React from "react";

export default function ClearAllProducts() {
  async function clearCart() {
    const res = await clearProductFromCart();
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
      <button
        onClick={() => clearCart()}
        type="button"
        className="inline-flex cursor-pointer items-center gap-1.5 text-slate-500 transition-colors hover:text-rose-600"
      >
        <Trash2 className="h-4 w-4" />
        Clear all items
      </button>
    </>
  );
}
