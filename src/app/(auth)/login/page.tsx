"use client";

import Image from "next/image";
import Link from "next/link";
import { Truck, ShieldCheck, Clock } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Lock, Users, Star } from "lucide-react";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import {
  loginDefaultValues,
  LoginPayloadType,
  loginSchema,
} from "@/schema/login.schema";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const { handleSubmit, control } = useForm({
    defaultValues: loginDefaultValues,
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(formValues: LoginPayloadType) {
    //call api
    const response = await signIn("credentials", {
      ...formValues,
      redirect: false,
    });

    if (response?.ok) {
      toast.add({
        type: "success",
        title: "Welcome Back!",
      });
      router.push("/");
    } else {
      toast.add({
        type: "error",
        title: "Incorrect email or password",
      });
    }
  }

  return (
    <section className="min-h-screen bg-[#f8fafc] py-8 sm:py-12 px-4 flex items-center">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Shopping Cart Illustration & Value Props */}
        <div className="lg:col-span-6 flex flex-col items-center text-center space-y-6">
          <Image
            src="/fresh login.png"
            alt="FreshCart Grocery Cart"
            width={500}
            height={380}
            priority
            className="w-full h-auto object-contain rounded-xl"
          />

          <div className="space-y-2.5 max-w-md">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Join thousands of happy customers who trust FreshCart for their
              daily grocery needs
            </p>
          </div>

          {/* Inline Feature Badges */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-xs font-medium text-slate-600 pt-1">
            <div className="flex items-center gap-1.5">
              <Truck className="size-4 text-emerald-600 shrink-0" />
              <span>Free Delivery</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="size-4 text-emerald-600 shrink-0" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* Right Column: Sign In Card */}
        <div className="lg:col-span-6 w-full">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm max-w-xl mx-auto space-y-5">
            <div className="text-center space-y-3">
              <p className="text-6xl! sm:text-2xl font-extrabold tracking-tight text-slate-900">
                <span className="text-emerald-600">Fresh</span>Cart
              </p>
              <h2 className="text-2xl sm:text-[26px] font-bold text-slate-800 tracking-tight">
                Welcome Back!
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Sign in to continue your fresh shopping experience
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
            <form
              id="form-rhf-demo"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 text-left"
            >
              <FieldGroup className="space-y-4">
                {/* email */}
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      className="space-y-1.5"
                    >
                      <FieldLabel
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Email Address
                      </FieldLabel>
                      <Input
                        {...field}
                        id="email"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your email"
                        autoComplete="email"
                        type="email"
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-emerald-600 transition-colors"
                      />
                      {fieldState.invalid && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="text-xs text-rose-600"
                        />
                      )}
                    </Field>
                  )}
                />

                {/* password */}
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      className="space-y-1.5"
                    >
                      <FieldLabel
                        htmlFor="password"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Password
                      </FieldLabel>
                      <Input
                        {...field}
                        id="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        type="password"
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-emerald-600 transition-colors"
                      />
                      {fieldState.invalid && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="text-xs text-rose-600"
                        />
                      )}
                    </Field>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full h-10 mt-1 rounded-lg bg-[#169c46] hover:bg-[#13853c] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Sign In
                </Button>
              </FieldGroup>
            </form>

            {/* Create Account Link */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <p className="text-center text-xs text-slate-500">
                New to FreshCart?
                <Link
                  href="/register"
                  className="text-emerald-600 hover:underline font-semibold"
                >
                  Create an account
                </Link>
              </p>

              <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Lock className="size-3.5 shrink-0" />
                  <span>SSL Secured</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="size-3.5 shrink-0" />
                  <span>50K+ Users</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="size-3.5 fill-slate-400 shrink-0" />
                  <span>4.9 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
