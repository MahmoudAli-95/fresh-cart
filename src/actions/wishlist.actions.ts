"use server";

import { getUserToken } from "@/lib/server-utilts";
import { updateTag } from "next/cache";

export async function getUserWishlist() {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      headers: {
        "Content-Type": "application/json",
        token,
      },
      next: {
        tags: ["wishlistDetails"],
      },
    },
  );
  if (!response.ok) {
    throw new Error(
      `${response.status} ${response.statusText}: Error occurred while add products to wishlist `,
    );
  }
  return await response.json();
}

export async function addToWishlist(productId: string) {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: {
        "Content-Type": "application/json",
        token,
      },
    },
  );
  if (!response.ok) {
    throw new Error(
      `${response.status} Error Ocurred while adding to wishlist`,
    );
  }

  const data = await response.json();
  if (data.status === "success") {
    updateTag("wishlistDetails");
  }
  return data;
}

export async function removeProductFromWishlist(productId: string) {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        token,
      },
    },
  );
  const data = await response.json();

  if (!response.ok) {
    throw new Error(`${response.status} Error Ocurred while Deleting product`);
  }

  if (data.status === "success") {
    updateTag("wishlistDetails");
  }
  return data;
}
