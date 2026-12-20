"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Headset,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Package,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { getCartUser } from "@/actions/cart.action";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Badge } from "@/components/ui/badge";
import { getUserWishlist } from "@/actions/wishlist.actions";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { status } = useSession();

  const { numOfCartItems, updateNumOfCartItems, updateCartId } = useCart();
  const {
    numOfWishlistItems,
    updateNumOfWishlistItems,
  } = useWishlist();

  useEffect(() => {
    if (status === "authenticated") {
      getCartUser().then(function (data) {
        updateNumOfCartItems(data.numOfCartItems);
        updateCartId(data.cartId);
      });
    }
  }, [updateNumOfCartItems, status, updateCartId]);

  useEffect(() => {
    if (status === "authenticated") {
      getUserWishlist().then((data) => {
        if (data.status === "success" && typeof data.count === "number") {
          updateNumOfWishlistItems(data.count);
        }
      });
    } else if (status === "unauthenticated") {
      updateNumOfWishlistItems(0);
    }
  }, [status, updateNumOfWishlistItems]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 mb-2">
      <div className="w-full max-w-350 mx-auto px-4 lg:px-6 h-16 md:h-20 flex items-center justify-between gap-3 lg:gap-6">
        {/* 1. Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/favicon-1.svg"
            alt="FreshCart Logo"
            width={32}
            height={32}
            unoptimized
            className="size-10 object-contain"
          />
          <span className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            FreshCart
          </span>
        </Link>

        {/* 2. Search Bar (Tablet & Desktop) */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="hidden md:flex items-center flex-1 max-w-xl border border-gray-200 rounded-full pl-4 pr-1.5 py-1.5 focus-within:border-emerald-600 transition-colors"
        >
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="w-full text-sm text-gray-700 placeholder:text-gray-400 bg-transparent outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="size-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <Search className="size-4" />
          </button>
        </form>

        {/* 3. Navigation Links (Desktop Only) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700 shrink-0">
          <Link href="/" className="hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <Link
            href="/products"
            className="hover:text-emerald-600 transition-colors"
          >
            Shop
          </Link>
          <Link
            href="/categories"
            className="flex items-center gap-1 hover:text-emerald-600 transition-colors"
          >
            <span>Categories</span>
            <ChevronDown className="size-4 text-gray-500" />
          </Link>
          <Link
            href="/brands"
            className="hover:text-emerald-600 transition-colors"
          >
            Brands
          </Link>
        </nav>

        {/* 4. Right Section: Support + Action Icons + Mobile Hamburger */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          {/* Support 24/7 (Tablet & Desktop) */}
          <div className="hidden md:flex items-center gap-2.5">
            <div className="size-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Headset className="size-5" />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] text-gray-400">Support</p>
              <p className="text-xs font-semibold text-slate-800">24/7 Help</p>
            </div>
          </div>

          {/* Vertical Divider (Tablet & Desktop) */}
          <span className="hidden md:block h-6 w-px bg-gray-200" />

          {/* Action Icons */}
          <div className="flex items-center gap-3 md:gap-4 text-slate-600">
            {status === "unauthenticated" ? (
              <> </>
            ) : (
              <>
                <Link
                  href="/wishlist"
                  aria-label="Wishlist"
                  className="hover:text-emerald-600 transition-colors relative"
                >
                  <Badge
                    variant="destructive"
                    className="absolute -top-4 -inset-e-3 z-10"
                  >
                    {numOfWishlistItems}
                  </Badge>
                  <Heart className="size-5 md:size-6" />
                </Link>
                <Link
                  href="/cart"
                  aria-label="Cart"
                  className="hover:text-emerald-600 transition-colors relative"
                >
                  <Badge
                    variant="destructive"
                    className="absolute -top-4 -inset-e-3 z-10"
                  >
                    {numOfCartItems}
                  </Badge>
                  <ShoppingCart className="size-5 md:size-6" />
                </Link>
                {/* Profile / Account Icon (Tablet & Desktop) */}
                <Link
                  href="/allorders"
                  aria-label="orders"
                  className="hidden md:block hover:text-emerald-600 transition-colors"
                >
                  <Package className="size-5 md:size-6" />
                </Link>
              </>
            )}

            {/* Mobile Hamburger Button (Mobile Only) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden size-10 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu (Mobile Only) */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-4">
          {/* Mobile Search */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center border border-gray-200 rounded-full pl-4 pr-1.5 py-1.5 focus-within:border-emerald-600"
          >
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              className="w-full text-sm text-gray-700 placeholder:text-gray-400 bg-transparent outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="size-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0"
            >
              <Search className="size-4" />
            </button>
          </form>

          {/* Nav Links */}
          <nav className="flex flex-col space-y-2.5 text-sm font-medium text-slate-700">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-emerald-600"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-emerald-600"
            >
              Shop
            </Link>
            <Link
              href="/categories"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 flex items-center justify-between hover:text-emerald-600"
            >
              <span>Categories</span>
              <ChevronDown className="size-4 text-gray-500" />
            </Link>
            <Link
              href="/brands"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-emerald-600"
            >
              Brands
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
