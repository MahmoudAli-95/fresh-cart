"use server";
import { getUserToken } from "@/lib/server-utilts";
import { updateTag } from "next/cache";

export async function getCartUser() {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }
  const response = await fetch("https://ecommerce.routemisr.com/api/v2/cart", {
    headers: {
      "Content-Type": "application/json",
      token,
    },
    next: {
      tags: ["cartDetails"],
    },
  });
  if (!response.ok) {
    throw new Error(
      `${response.status} ${response.statusText}: Error occurred while add products to cart `,
    );
  }
  return await response.json();
}

export async function addToCart(productId: string) {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }

  const response = await fetch("https://ecommerce.routemisr.com/api/v2/cart", {
    method: "POST",
    body: JSON.stringify({ productId }),
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });
  if (!response.ok) {
    throw new Error(`${response.status} Error Ocurred while fetching products`);
  }

  const data = await response.json();
  if (data.status === "success") {
    updateTag("cartDetails");
  }
  return data;
}

export async function updateProductQty(productId: string, count: number) {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
    {
      method: "PUT",
      body: JSON.stringify({ count }),
      headers: {
        "Content-Type": "application/json",
        token,
      },
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
        `${response.status} Error Ocurred while update product Qty`,
    );
  }
  if (data.status === "success") {
    updateTag("cartDetails");
  }
  return data;
}

export async function removeProductFromCart(productId: string) {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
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
    updateTag("cartDetails");
  }
  return data;
}

export async function clearProductFromCart() {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }

  const response = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(`${response.status} Error Ocurred while Deleting product`);
  }

  if (data.status === "success") {
    updateTag("cartDetails");
  }
  return data;
}
