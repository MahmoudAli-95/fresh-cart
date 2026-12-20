"use server";
import { getUserId, getUserToken } from "@/lib/server-utilts";
import { AddressPayloadType } from "@/schema/address.schema";

export async function createOrder(
  cartId: string,
  formValues: AddressPayloadType,
) {
  const token = await getUserToken();
  if (!token) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }

  const { paymentMethod, ...shippingAddress } = formValues;
  const endpoint =
    paymentMethod === "cash"
      ? `api/v2/orders/${cartId}`
      : `api/v1/orders/checkout-session/${cartId}?${process.env.NEXTAUTH_URL}`;

  const response = await fetch(`https://ecommerce.routemisr.com/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token,
    },
    body: JSON.stringify({ shippingAddress }),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(`${data.message} Error Ocurred while creating order`);
  }

  return data;
}

export async function getUserOrders() {
  const userId = await getUserId();
  if (!userId) {
    return {
      status: "failed",
      message: "Please Login First",
    };
  }

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
  );
  const data = await response.json();

  if (!response.ok) {
    throw new Error(`${data.message} Error Ocurred while fetching user orders`);
  }

  return data;
}
