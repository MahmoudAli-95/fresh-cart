"use server";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getUserJWT() {
  const storedCookies = await cookies();
  const decodedToken =
    storedCookies.get("next-auth.session-token")?.value ||
    storedCookies.get("__Secure-next-auth.session-token")?.value;

  const token = await decode({
    token: decodedToken,
    secret: process.env.NEXTAUTH_SECRET!,
  });

  return token;
}

export async function getUserToken() {
  return (await getUserJWT())?.accessToken;
}

export async function getUserId() {
  return (await getUserJWT())?.sub;
}
