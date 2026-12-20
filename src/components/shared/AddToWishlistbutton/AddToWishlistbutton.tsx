"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { addToWishlist } from "@/actions/wishlist.actions";
import { toast } from "@/components/ui/toast";
import { useWishlist } from "@/context/WishlistContext";

interface AddToWishlistbuttonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  productId: string;
  label?: string;
}

export default function AddToWishlistbutton({
  productId,
  label,
  className,
  disabled,
  ...props
}: AddToWishlistbuttonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const {
    updateNumOfWishlistItems,
    incrementNumOfWishlistItems,
  } = useWishlist();

  async function handleAdd() {
    setIsAdding(true);

    try {
      const data = await addToWishlist(productId);

      if (data.status === "success") {
        if (typeof data.count === "number") {
          updateNumOfWishlistItems(data.count);
        } else {
          incrementNumOfWishlistItems();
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
      setIsAdding(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={disabled || isAdding}
      aria-label={label ? label : "Add to wishlist"}
      className={className}
      {...props}
    >
      <Heart className="size-4" />
      {label && <span>{label}</span>}
    </button>
  );
}
