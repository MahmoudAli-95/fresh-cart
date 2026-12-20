"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  ArrowLeft,
  Banknote,
  Building2,
  CreditCard,
  Home,
  Info,
  Mail,
  MapPin,
  Phone,
  ReceiptText,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldContent,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  defaultValues,
  AddressPayloadType,
  addressSchema,
} from "@/schema/address.schema";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { createOrder } from "@/actions/order.action";
import { useCart } from "@/context/CartContext";

const plans = [
  {
    id: "cash",
    title: "Cash on Delivery",
    description: "Pay when your order arrives at your doorstep",
    icon: Banknote,
  },
  {
    id: "card",
    title: "Pay Online",
    description: "Secure payment with Credit/Debit Card via Stripe",
    icon: CreditCard,
  },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const { cartId, updateNumOfCartItems } = useCart();
  const {
    handleSubmit,
    control,
    getValues,
    formState: { isSubmitting },
  } = useForm({
    defaultValues,
    resolver: zodResolver(addressSchema),
  });

  async function onSubmit(formValues: AddressPayloadType) {
    const res = await createOrder(cartId, formValues);

    if (res.status === "success") {
      if (getValues("paymentMethod") === "cash") {
        toast.add({
          type: "success",
          description: res.message,
        });
        updateNumOfCartItems(0);
        router.push("/allorders");
      } else {
        open(res.session.url, "_self");
      }
    } else {
      toast.add({
        type: "error",
        description: res.message,
      });
    }
  }

  return (
    <section className="min-h-screen bg-slate-50/50 py-6 sm:py-10 px-4">
      <div className="w-full max-w-6xl mx-auto space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
          <Link href="/" className="hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/cart"
            className="hover:text-emerald-600 transition-colors"
          >
            Cart
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Checkout</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <ReceiptText className="size-5" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Complete Your Order
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Review your details and complete your purchase
            </p>
          </div>

          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors self-start sm:self-auto"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Cart</span>
          </Link>
        </div>

        <form id="checkout-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mx-auto">
            <div className="md:col-span-7 lg:col-span-8 space-y-6">
              {/* Shipping Address Card */}
              <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-emerald-600 px-5 py-4 text-white">
                  <div className="flex items-center gap-2 font-bold text-base">
                    <Home className="size-4.5" />
                    <span>Shipping Address</span>
                  </div>
                  <p className="text-xs text-emerald-50 mt-0.5">
                    Where should we deliver your order?
                  </p>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  {/* Delivery Info Notice */}
                  <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-3.5 flex items-start gap-3">
                    <div className="size-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Info className="size-3.5" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-blue-900">
                        Delivery Information
                      </p>
                      <p className="text-xs text-blue-600">
                        Please ensure your address is accurate for smooth
                        delivery
                      </p>
                    </div>
                  </div>

                  <FieldGroup className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* City */}
                      <Controller
                        name="city"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor="city"
                              className="text-xs font-bold text-slate-700"
                            >
                              City <span className="text-red-500">*</span>
                            </FieldLabel>
                            <div className="relative">
                              <Building2 className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <Input
                                {...field}
                                id="city"
                                aria-invalid={fieldState.invalid}
                                placeholder="e.g. Cairo, Alexandria, Giza"
                                autoComplete="off"
                                className="h-11 pl-10 rounded-xl border-slate-200 focus-visible:ring-emerald-500 focus-visible:border-emerald-500"
                              />
                            </div>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      {/* Postal Code */}
                      <Controller
                        name="postalCode"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor="postalCode"
                              className="text-xs font-bold text-slate-700"
                            >
                              Postal Code{" "}
                              <span className="text-red-500">*</span>
                            </FieldLabel>
                            <div className="relative">
                              <Mail className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <Input
                                {...field}
                                id="postalCode"
                                aria-invalid={fieldState.invalid}
                                placeholder="e.g. 11511"
                                autoComplete="off"
                                className="h-11 pl-10 rounded-xl border-slate-200 focus-visible:ring-emerald-500 focus-visible:border-emerald-500"
                              />
                            </div>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>

                    {/* Address details */}
                    <Controller
                      name="details"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel
                            htmlFor="details"
                            className="text-xs font-bold text-slate-700"
                          >
                            Address Details{" "}
                            <span className="text-red-500">*</span>
                          </FieldLabel>
                          <div className="relative">
                            <MapPin className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <Input
                              {...field}
                              id="details"
                              aria-invalid={fieldState.invalid}
                              placeholder="Street name, building number, floor, apartment..."
                              autoComplete="off"
                              className="h-11 pl-10 rounded-xl border-slate-200 focus-visible:ring-emerald-500 focus-visible:border-emerald-500"
                            />
                          </div>
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    {/* Phone */}
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel
                            htmlFor="phone"
                            className="text-xs font-bold text-slate-700"
                          >
                            Phone Number <span className="text-red-500">*</span>
                          </FieldLabel>
                          <div className="relative">
                            <Phone className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <Input
                              {...field}
                              id="phone"
                              aria-invalid={fieldState.invalid}
                              placeholder="01xxxxxxxxx"
                              autoComplete="off"
                              type="tel"
                              className="h-11 pl-10 pr-36 rounded-xl border-slate-200 focus-visible:ring-emerald-500 focus-visible:border-emerald-500"
                            />
                            <span className="hidden sm:inline text-[11px] text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              Egyptian numbers only
                            </span>
                          </div>
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                  </FieldGroup>
                </div>
              </div>

              {/* Payment Method Card */}
              <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-emerald-600 px-5 py-4 text-white">
                  <div className="flex items-center gap-2 font-bold text-base">
                    <CreditCard className="size-4.5" />
                    <span>Payment Method</span>
                  </div>
                  <p className="text-xs text-emerald-50 mt-0.5">
                    Choose how you&apos;d like to pay
                  </p>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <Controller
                    name="paymentMethod"
                    control={control}
                    render={({ field, fieldState }) => (
                      <FieldSet className="space-y-3">
                        <FieldLegend className="sr-only">
                          Payment Method
                        </FieldLegend>

                        <RadioGroup
                          name={field.name}
                          value={field.value}
                          onValueChange={field.onChange}
                          className="space-y-3"
                        >
                          {plans.map((plan) => {
                            const Icon = plan.icon;
                            const isSelected = field.value === plan.id;

                            return (
                              <FieldLabel
                                key={plan.id}
                                htmlFor={`payment-method-${plan.id}`}
                                className={`block cursor-pointer rounded-xl border p-4 transition-all ${
                                  isSelected
                                    ? "border-emerald-500 bg-emerald-50/40 ring-1 ring-emerald-500"
                                    : "border-slate-200 bg-white hover:border-slate-300"
                                }`}
                              >
                                <Field
                                  orientation="horizontal"
                                  data-invalid={fieldState.invalid}
                                  className="items-center justify-between gap-3"
                                >
                                  <div className="flex items-center gap-3.5">
                                    <div
                                      className={`size-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                        isSelected
                                          ? "bg-emerald-500 text-white"
                                          : "bg-slate-100 text-slate-500"
                                      }`}
                                    >
                                      <Icon className="size-5" />
                                    </div>
                                    <FieldContent className="space-y-0.5">
                                      <FieldTitle
                                        className={`text-sm font-bold ${
                                          isSelected
                                            ? "text-emerald-800"
                                            : "text-slate-800"
                                        }`}
                                      >
                                        {plan.title}
                                      </FieldTitle>
                                      <p className="text-xs text-slate-500 font-normal">
                                        {plan.description}
                                      </p>
                                      {plan.id === "card" && (
                                        <div className="flex items-center gap-1.5 pt-1.5">
                                          <span className="px-1.5 py-0.5 rounded bg-blue-700 text-white text-[9px] font-bold">
                                            VISA
                                          </span>
                                          <span className="px-1.5 py-0.5 rounded bg-orange-500 text-white text-[9px] font-bold">
                                            MC
                                          </span>
                                          <span className="px-1.5 py-0.5 rounded bg-sky-600 text-white text-[9px] font-bold">
                                            AMEX
                                          </span>
                                        </div>
                                      )}
                                    </FieldContent>
                                  </div>

                                  <RadioGroupItem
                                    value={plan.id}
                                    id={`payment-method-${plan.id}`}
                                    aria-invalid={fieldState.invalid}
                                    className="data-[state=checked]:border-emerald-600 data-[state=checked]:text-emerald-600"
                                  />
                                </Field>
                              </FieldLabel>
                            );
                          })}
                        </RadioGroup>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </FieldSet>
                    )}
                  />

                  {/* Secure & Encrypted Notice */}
                  <div className="rounded-xl bg-emerald-50/60 border border-emerald-100 p-3.5 flex items-center gap-3">
                    <div className="size-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="size-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-800">
                        Secure &amp; Encrypted
                      </p>
                      <p className="text-[11px] text-emerald-600">
                        Your payment info is protected with 256-bit SSL
                        encryption
                      </p>
                    </div>
                  </div>
                  {/* checkout  */}
                  <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                    <div className="p-5 space-y-5">
                      {/* Submit Button */}
                      <Button
                        type="submit"
                        disabled={isSubmitting || !cartId}
                        className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60"
                      >
                        <ShoppingBag className="size-4" />
                        <span>
                          {isSubmitting ? "Placing Order..." : "Place Order"}
                        </span>
                      </Button>

                      {/* Trust Badges */}
                      <div className="flex items-center justify-between pt-1 text-[11px] font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="size-3.5 text-emerald-600" />
                          Secure
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Truck className="size-3.5 text-blue-600" />
                          Fast Delivery
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <RotateCcw className="size-3.5 text-orange-500" />
                          Easy Returns
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
