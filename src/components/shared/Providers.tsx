"use client";
import CartProvider from "@/context/CartContext";
import WishlistProvider from "@/context/WishlistContext";
import { SessionProvider } from "next-auth/react";
import React, { ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}
export default function Providers({ children }: ProvidersProps) {
  return (
    <>
      <SessionProvider>
        <CartProvider>
          <WishlistProvider>{children}</WishlistProvider>
        </CartProvider>
      </SessionProvider>
    </>
  );
}
