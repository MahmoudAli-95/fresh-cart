import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "Brands", href: "/brands" },
      { label: "Electronics", href: "/categories/electronics" },
      { label: "Men's Fashion", href: "/categories/mens-fashion" },
      { label: "Women's Fashion", href: "/categories/womens-fashion" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My Account", href: "/profile" },
      { label: "Order History", href: "/orders" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help Center", href: "/help" },
      { label: "Shipping Info", href: "/shipping" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", src: "/facebook.svg" },
  { label: "Twitter", href: "https://twitter.com", src: "/twitter.svg" },
  { label: "Instagram", href: "https://instagram.com", src: "/instagram.svg" },
  { label: "YouTube", href: "https://youtube.com", src: "/youtube.svg" },
];

const PAYMENT_METHODS = ["Visa", "Mastercard", "PayPal"];

export default function Footer() {
  return (
    <footer className="bg-[#0d1726] text-slate-400">
      <div className="container mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-slate-800/80">
          {/* Brand & Contact Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-md"
            >
              <Image
                src="/favicon-1.svg"
                alt="FreshCart Logo"
                width={26}
                height={26}
                unoptimized
                className="size-6 object-contain"
              />
              <span className="text-lg font-bold text-slate-900 tracking-tight">
                FreshCart
              </span>
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-400 max-w-sm">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>

            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-1">
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 text-emerald-500 shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-emerald-500 shrink-0" />
                <span>support@freshcart.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="group size-8 rounded-full bg-slate-800/90 hover:bg-emerald-600 flex items-center justify-center transition-colors"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5 object-contain group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold text-white mb-4">
                  {column.title}
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-slate-400 hover:text-emerald-400 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Payment Methods */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            © 2026 FreshCart. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-slate-400">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400"
              >
                <Image
                  src="/card.svg"
                  alt={method}
                  width={14}
                  height={14}
                  unoptimized
                  className="size-3.5 object-contain"
                />
                <span>{method}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
