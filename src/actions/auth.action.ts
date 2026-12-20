"use server";
import { RegisterPayloadType } from "@/schema/register.schema";
import { LoginPayloadType } from "@/schema/login.schema";
import { cookies } from "next/headers";

export async function registerHandler(formValues: RegisterPayloadType) {
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/auth/signup",
    {
      method: "POST",
      body: JSON.stringify(formValues),
      headers: {
        "Content-type": "application/json",
      },
    },
  );
  const data = await response.json();
  return data;
}

export async function loginHandler(formValues: LoginPayloadType) {
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/auth/signin",
    {
      method: "POST",
      body: JSON.stringify(formValues),
      headers: {
        "Content-type": "application/json",
      },
    },
  );
  const data = await response.json();
  const cookie = await cookies();
  cookie.set("usertoken", data.token, {
    maxAge: 60 * 60 * 24 * 7,
    httpOnly: true,
    secure: true,
  });
  return data;
}
