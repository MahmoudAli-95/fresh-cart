"use client";

import { Star, Truck, ShieldCheck } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  defaultValues,
  RegisterPayloadType,
  registerSchema,
} from "@/schema/register.schema";
import { registerHandler } from "@/actions/auth.action";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const { handleSubmit, control } = useForm({
    defaultValues,
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(formValues: RegisterPayloadType) {
    //call api
    const { message } = await registerHandler(formValues);
    if (message === "success") {
      // Login
      toast.add({
        type: "success",
        title: "Account Created successfuly",
      });
      router.push("/login");
    } else {
      // error
      toast.add({
        type: "error",
        title: message,
      });
    }
  }

  return (
    <section className="min-h-screen bg-[#f8fafc] py-8 sm:py-12 px-4 flex items-center">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Brand Intro, Features & Testimonial */}
        <div className="lg:col-span-6 space-y-7 pt-2 lg:pt-6">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight leading-tight">
              Welcome to <span className="text-emerald-600">FreshCart</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              Join thousands of happy customers who enjoy fresh groceries
              delivered right to their doorstep.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-5">
            <div className="flex items-start gap-3.5">
              <span className="size-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <Star className="size-4 fill-emerald-600 text-emerald-600" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Premium Quality
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Premium quality products sourced from trusted suppliers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="size-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <Truck className="size-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Fast Delivery
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Same-day delivery available in most areas
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="size-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="size-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  Secure Shopping
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Your data and payments are completely secure
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-2xs max-w-xl space-y-3">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-rose-100 text-rose-700 font-bold text-sm flex items-center justify-center shrink-0">
                SJ
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Sarah Johnson
                </p>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm italic text-slate-500 leading-relaxed">
              &ldquo;FreshCart has transformed my shopping experience. The
              quality of the products is outstanding, and the delivery is always
              on time. Highly recommend!&rdquo;
            </p>
          </div>
        </div>

        {/* Right Column: Create Your Account Card */}
        <div className="lg:col-span-6 w-full">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm max-w-xl mx-auto space-y-5">
            <div className="text-center space-y-1">
              <h2 className="text-2xl sm:text-[26px] font-bold text-slate-800 tracking-tight">
                Create Your Account
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Start your fresh journey with us today
              </p>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                className="h-10 px-4 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="font-extrabold text-[#EA4335]">G</span>
                <span>Google</span>
              </button>

              <button
                type="button"
                className="h-10 px-4 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="size-4 rounded-full bg-[#1877F2] text-white text-[11px] font-bold inline-flex items-center justify-center leading-none">
                  f
                </span>
                <span>Facebook</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center py-0.5">
              <div className="w-full border-t border-slate-100" />
              <span className="px-3 text-xs text-slate-400 bg-white">or</span>
              <div className="w-full border-t border-slate-100" />
            </div>

            {/* Form */}

            <form id="form-rhf-demo" onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                {/* name */}
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="name">Name</FieldLabel>
                      <Input
                        {...field}
                        id="name"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your name"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                {/* email */}
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        {...field}
                        id="email"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your email"
                        autoComplete="off"
                        type="email"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                {/* password */}
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="password">password</FieldLabel>
                      <Input
                        {...field}
                        id="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        autoComplete="off"
                        type="password"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                {/* Repassword */}
                <Controller
                  name="rePassword"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="rePassword">rePassword</FieldLabel>
                      <Input
                        {...field}
                        id="rePassword"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your rePassword"
                        autoComplete="off"
                        type="password"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                {/* phone */}
                <Controller
                  name="phone"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="phone">phone</FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-title"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your phone"
                        autoComplete="off"
                        type="tel"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Button type="submit">Create my account</Button>
              </FieldGroup>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
