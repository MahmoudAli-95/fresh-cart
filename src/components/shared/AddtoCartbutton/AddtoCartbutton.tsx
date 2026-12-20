"use client";

import { addToCart } from "@/actions/cart.action";
import { toast } from "@/components/ui/toast";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

interface AddtoCartbuttonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  productId: string;
}

export default function AddtoCartbutton({
  productId,
  className,
  ...props
}: AddtoCartbuttonProps) {
  const { updateNumOfCartItems, updateCartId } = useCart();

  async function addProductToCart(productId: string) {
    const data = await addToCart(productId);

    if (data.status === "success") {
      updateNumOfCartItems(data.numOfCartItems);
      updateCartId(data.cartId);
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
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => addProductToCart(productId)}
      aria-label="Add to cart"
      {...props}
    >
      <ShoppingCart className="size-4" />
    </button>
  );
}
