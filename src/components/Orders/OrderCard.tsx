"use client";

import React, { useState } from "react";
import {
  Banknote,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  MapPin,
  Package,
  Phone,
  ReceiptText,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { OrderItem } from "@/interfaces/order.interface";
import Image from "next/image";

interface OrderCardProps {
  order: OrderItem;
  defaultOpen?: boolean;
}

function formatOrderDate(dateString: string) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function OrderCard({
  order,
  defaultOpen = false,
}: OrderCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const firstItem = order.cartItems?.[0];
  const extraItemsCount = Math.max((order.cartItems?.length ?? 0) - 1, 0);
  const totalUnits =
    order.cartItems?.reduce((sum, item) => sum + item.count, 0) ?? 0;

  const subtotal =
    order.cartItems?.reduce((sum, item) => sum + item.price * item.count, 0) ??
    Math.max(order.totalOrderPrice - order.shippingPrice - order.taxPrice, 0);

  const isCash = order.paymentMethodType === "cash";

  const statusConfig = order.isDelivered
    ? {
        label: "Delivered",
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
        icon: Package,
      }
    : order.isPaid || !isCash
      ? {
          label: "On the way",
          badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
          icon: Truck,
        }
      : {
          label: "Processing",
          badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
          icon: Clock,
        };

  const StatusIcon = statusConfig.icon;

  return (
    <article
      className={`rounded-2xl bg-white border transition-all ${
        isOpen
          ? "border-emerald-300 ring-2 ring-emerald-500/15 shadow-sm"
          : "border-slate-200/80 shadow-xs"
      }`}
    >
      {/* Order Summary Header */}
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          {/* Thumbnail + Extra Items Badge */}
          <div className="relative shrink-0">
            <div className="size-16 sm:size-18 rounded-xl bg-slate-50 border border-slate-200/70 p-2 flex items-center justify-center overflow-hidden">
              <Image
                src={
                  firstItem?.product?.imageCover ||
                  "https://ecommerce.routemisr.com/Route-Academy-products/1680403397402-cover.jpeg"
                }
                alt={firstItem?.product?.title || "Order item"}
                className="max-h-full w-auto object-contain"
              />
            </div>
            {extraItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 size-6 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                +{extraItemsCount}
              </span>
            )}
          </div>

          {/* Meta Info */}
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusConfig.badgeClass}`}
              >
                <StatusIcon className="size-3" />
                {statusConfig.label}
              </span>
              <span className="text-sm font-extrabold text-slate-900">
                <span className="text-slate-400 font-semibold mr-1">#</span>
                {order.id}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5 text-slate-400" />
                {formatOrderDate(order.createdAt)}
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1">
                <ShoppingBag className="size-3.5 text-slate-400" />
                {totalUnits} {totalUnits === 1 ? "item" : "items"}
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1 capitalize">
                <MapPin className="size-3.5 text-slate-400" />
                {order.shippingAddress?.city}
              </span>
            </div>

            {/* Mobile Price */}
            <div className="sm:hidden pt-0.5">
              <span className="text-lg font-extrabold text-slate-900">
                {order.totalOrderPrice.toLocaleString()}
              </span>{" "}
              <span className="text-[11px] font-semibold text-slate-400">
                EGP
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Payment Icon + Total + Toggle Button */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <div className="hidden sm:flex items-center gap-3">
            <div className="text-right">
              <span className="text-lg font-extrabold text-slate-900">
                {order.totalOrderPrice.toLocaleString()}
              </span>{" "}
              <span className="text-[11px] font-semibold text-slate-400">
                EGP
              </span>
            </div>
            <div
              title={isCash ? "Cash on Delivery" : "Paid Online"}
              className={`size-8 rounded-lg flex items-center justify-center ${
                isCash
                  ? "bg-slate-100 text-slate-700"
                  : "bg-purple-50 text-purple-600"
              }`}
            >
              {isCash ? (
                <Banknote className="size-4" />
              ) : (
                <CreditCard className="size-4" />
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <div
              title={isCash ? "Cash on Delivery" : "Paid Online"}
              className={`size-8 rounded-lg flex items-center justify-center ${
                isCash
                  ? "bg-slate-100 text-slate-700"
                  : "bg-purple-50 text-purple-600"
              }`}
            >
              {isCash ? (
                <Banknote className="size-4" />
              ) : (
                <CreditCard className="size-4" />
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              isOpen
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
            }`}
          >
            <span>{isOpen ? "Hide" : "Details"}</span>
            {isOpen ? (
              <ChevronUp className="size-3.5" />
            ) : (
              <ChevronDown className="size-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Expanded Details Section */}
      {isOpen && (
        <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
          {/* Order Items */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span className="size-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ReceiptText className="size-3.5" />
              </span>
              <span>Order Items</span>
            </div>

            <div className="space-y-2">
              {order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-200/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="size-11 rounded-lg bg-white border border-slate-200/70 p-1 flex items-center justify-center shrink-0">
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                        {item.product.title}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {item.count} &times; {item.price} EGP
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {(item.count * item.price).toLocaleString()}
                    </p>
                    <p className="text-[10px] text-slate-400">EGP</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Address + Order Summary Grid (Mobile: stacked | Tablet & Desktop: 2 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Delivery Address */}
            <div className="rounded-xl bg-white border border-slate-200/80 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <MapPin className="size-3.5 text-emerald-600" />
                <span>Delivery Address</span>
              </div>
              <p className="text-sm font-bold text-slate-900 capitalize">
                {order.shippingAddress.city}
              </p>
              <p className="text-xs text-slate-500">
                {order.shippingAddress.details}
                {order.shippingAddress.postalCode
                  ? ` • Postal: ${order.shippingAddress.postalCode}`
                  : ""}
              </p>
              <p className="text-xs text-slate-500 inline-flex items-center gap-1 pt-0.5">
                <Phone className="size-3 text-slate-400" />
                {order.shippingAddress.phone}
              </p>
            </div>

            {/* Order Summary */}
            <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-4 flex flex-col justify-between space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <Clock className="size-3.5 text-amber-600" />
                <span>Order Summary</span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800">
                    {subtotal.toLocaleString()} EGP
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-800">
                    {order.shippingPrice === 0
                      ? "Free"
                      : `${order.shippingPrice} EGP`}
                  </span>
                </div>
                {order.taxPrice > 0 && (
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Tax</span>
                    <span className="font-semibold text-slate-800">
                      {order.taxPrice} EGP
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-amber-200/80">
                <span className="text-xs font-bold text-slate-900">Total</span>
                <span className="text-base font-extrabold text-slate-900">
                  {order.totalOrderPrice.toLocaleString()} EGP
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
