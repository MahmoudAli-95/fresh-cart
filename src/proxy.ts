import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedRouts = ["/cart", "/profile", "/checkout", "/allorders"];
const authRouts = ["/login", "/register"];

export default async function proxy(request: NextRequest) {
  console.log(request);
  const { pathname } = request.nextUrl;
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });

  if (!token && protectedRouts.some((path) => path.startsWith(pathname))) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token && authRouts.some((path) => path.startsWith(pathname))) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/profile/:path*",
    "/checkout/:path*",
    "/allorders/:path*",
    "/login:path*",
    "/register:path*",
  ],
};
