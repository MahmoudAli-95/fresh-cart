"use client";
import Link from "next/link";
import {
  Truck,
  Gift,
  Phone,
  Mail,
  User,
  LogOut,
  HouseArrowLeft,
  LogIn,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export default function TopBar() {
  const { data: userData, status } = useSession();
  function logoutHandler() {
    signOut({ callbackUrl: "/" });
  }
  return (
    <div className=" md:block bg-white border-b border-gray-200 text-[10.5px] lg:text-xs text-gray-600">
      <div className="w-full max-w-350 mx-auto px-3 lg:px-6 py-2 flex items-center justify-between gap-2 lg:gap-4">
        {/* Left Side: Shipping & Daily Deals */}
        <div className="hidden md:flex items-center gap-2.5 lg:gap-6">
          <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
            <Truck className="size-3.5 lg:size-4 text-emerald-600 shrink-0" />
            <span className="whitespace-nowrap">
              Free Shipping on Orders 500 EGP
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
            <Gift className="size-3.5 lg:size-4 text-emerald-600 shrink-0" />
            <span className="whitespace-nowrap">New Arrivals Daily</span>
          </div>
        </div>

        {/* Right Side: Contact Info & User Actions */}
        <div className="flex items-center gap-2.5 lg:gap-4">
          {/* Contact Info */}
          <div className=" md:flex md:flex-col lg:flex-row items-center gap-2.5 lg:gap-4">
            <a
              href="tel:+18001234567"
              className="flex items-center gap-1 lg:gap-1.5 hover:text-emerald-600 transition-colors whitespace-nowrap"
            >
              <Phone className="size-3 lg:size-3.5 text-gray-500 shrink-0" />
              <span>+1 (800) 123-4567</span>
            </a>

            <a
              href="mailto:support@freshcart.com"
              className="flex items-center gap-1 lg:gap-1.5 hover:text-emerald-600 transition-colors whitespace-nowrap"
            >
              <Mail className="size-3 lg:size-3.5 text-gray-500 shrink-0" />
              <span>support@freshcart.com</span>
            </a>
          </div>

          {/* Vertical Divider */}
          <span className="h-3.5 lg:h-4 w-px bg-gray-200 shrink-0" />

          {/* User Info & Sign Out */}
          <div className="flex items-center gap-2.5 lg:gap-4 text-gray-700 font-medium">
            {status === "unauthenticated" ? (
              <>
                <button>
                  <Link
                    href="/register"
                    className="flex items-center gap-1 lg:gap-1.5 hover:text-emerald-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <HouseArrowLeft className="size-3 lg:size-3.5 text-gray-500 shrink-0" />
                    <span>Sign Up</span>
                  </Link>
                </button>
                <button>
                  <Link
                    href="/login"
                    className="flex items-center gap-1 lg:gap-1.5 hover:text-emerald-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <LogIn className="size-3 lg:size-3.5 text-gray-500 shrink-0" />
                    <span>LogIn</span>
                  </Link>
                </button>
              </>
            ) : (
              <>
                <button>
                  <Link
                    href=""
                    className="flex items-center gap-1 lg:gap-1.5 hover:text-emerald-600 transition-colors whitespace-nowrap"
                  >
                    <User className="size-3 lg:size-3.5 text-gray-500 shrink-0" />
                    <span>{userData?.user.name}</span>
                  </Link>
                </button>
                <button onClick={() => logoutHandler()}>
                  <Link
                    href="/login"
                    className="flex items-center gap-1 lg:gap-1.5 hover:text-red-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <LogOut className="size-3 lg:size-3.5 text-gray-500 shrink-0" />
                    <span>Sign Out</span>
                  </Link>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
