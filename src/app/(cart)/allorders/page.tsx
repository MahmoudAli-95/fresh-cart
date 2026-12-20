export const instant = false;
import React from "react";
import Link from "next/link";
import { Package, ShoppingBag } from "lucide-react";
import { getUserOrders } from "@/actions/order.action";
import OrderCard from "@/components/Orders/OrderCard";
import { OrderItem } from "@/interfaces/order.interface";

export default async function MyOrders() {
  const response = await getUserOrders();

  const orders: OrderItem[] = Array.isArray(response)
    ? response
    : Array.isArray(response?.data)
      ? response.data
      : [];

  const sortedOrders = [...orders].reverse();

  return (
    <section className="min-h-screen bg-slate-50/50 py-6 sm:py-10 px-4">
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
          <Link href="/" className="hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">My Orders</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShoppingBag className="size-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                My Orders
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Track and manage your {orders.length}{" "}
                {orders.length === 1 ? "order" : "orders"}
              </p>
            </div>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors self-start sm:self-auto"
          >
            <ShoppingBag className="size-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {/* Orders List */}
        {sortedOrders.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center space-y-3">
            <div className="size-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
              <Package className="size-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              No orders yet
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Start exploring products and place your first order.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedOrders.map((order, index) => (
              <OrderCard
                key={order._id}
                order={order}
                defaultOpen={index === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
