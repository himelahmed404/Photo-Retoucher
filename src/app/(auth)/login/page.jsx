"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { asset } from "@/Asset/asset";

const socialProviders = [
  { name: "Google", src: asset("/Images/Social/google.png"), href: "#" },
  { name: "Facebook", src: asset("/Images/Social/facebook-auth.png"), href: "#" },
  { name: "Apple", src: asset("/Images/Social/apple.png"), href: "#" },
];

const fieldClassName =
  "h-[52px] w-full rounded-md border border-[#0041ff] bg-white px-3 font-roboto text-sm text-[#1b263b] outline-none transition-colors placeholder:text-[#4c515b] focus:ring-2 focus:ring-[#0041ff]/20 sm:h-[60px] sm:text-base";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberPassword, setRememberPassword] = useState(true);

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const formDataObject = Object.fromEntries(formData);

    const { data, error } = await authClient.signIn.email({
      email: formDataObject.email,
      password: formDataObject.password,
      rememberMe: rememberPassword,
      callbackURL: "/",
    });

    if (error) {
      console.log(error);
    } else {
      console.log(data);
    }
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative flex flex-1 overflow-hidden bg-white"
    >
      <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={472}
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[280px] w-auto lg:block xl:h-[400px]"
        aria-hidden
      />
      <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={472}
        className="pointer-events-none absolute top-0 right-0 hidden h-[280px] w-auto rotate-180 lg:block xl:h-[400px]"
        aria-hidden
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-4 py-10 sm:px-6 md:px-10 lg:px-12 lg:py-14 xl:px-20">
        <div className="flex w-full max-w-[1282px] flex-col items-stretch gap-8 lg:flex-row lg:items-center lg:gap-12">
          {/* Form card */}
          <div className="w-full shrink-0 rounded-2xl border border-[#0041ff] bg-white p-6 sm:p-8 lg:max-w-[570px] lg:p-10">
            <div className="mx-auto flex w-full max-w-[490px] flex-col items-center gap-8 lg:gap-10">
              <Image
                src={asset("/Images/logo.svg")}
                alt="Photo Retoucher"
                width={145}
                height={63}
                className="h-[52px] w-auto sm:h-[63px]"
                priority
              />

              <div className="flex w-full flex-col gap-5">
                <div className="flex flex-col gap-1.5 border-b border-[#0041ff]/40 pb-4">
                  <h1 className="font-roboto text-lg font-medium text-[#0041ff] sm:text-xl">
                    Welcome Back
                  </h1>
                  <p className="font-roboto text-sm leading-[1.4] text-[#4c515b] sm:text-base">
                    Welcome back to us-Let&apos;s get back to your account.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex w-full flex-col gap-4 sm:gap-[17px]"
                >
                  <div className="flex flex-col gap-3.5 sm:gap-3.5">
                    <div className="flex flex-col gap-1.5 sm:gap-2.5">
                      <label
                        htmlFor="email"
                        className="font-roboto text-sm font-medium text-[#1b263b]"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="email@gmail.com"
                        className={fieldClassName}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 sm:gap-2.5">
                      <label
                        htmlFor="password"
                        className="font-roboto text-sm font-medium text-[#1b263b]"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="********"
                          className={`${fieldClassName} pr-11`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute top-1/2 right-3 -translate-y-1/2 text-[#4c515b] transition-colors hover:text-[#1b263b]"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          {showPassword ? (
                            <EyeOff className="size-5" />
                          ) : (
                            <Eye className="size-5" />
                          )}
                        </button>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={rememberPassword}
                          onClick={() => setRememberPassword((prev) => !prev)}
                          className="flex cursor-pointer items-center gap-2"
                        >
                          <span
                            className={`flex size-4 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                              rememberPassword
                                ? "border-[#0041ff] bg-[#0041ff] text-white"
                                : "border-[#4c515b] bg-white"
                            }`}
                          >
                            {rememberPassword ? (
                              <Check className="size-3 stroke-[3]" />
                            ) : null}
                          </span>
                          <span className="font-roboto text-[13px] leading-[1.4] text-[#4c515b] sm:text-sm">
                            Remember Password!
                          </span>
                        </button>

                        <Link
                          href="#"
                          className="font-roboto text-[13px] leading-[1.4] text-[#0041ff] transition-opacity hover:opacity-80 sm:text-sm"
                        >
                          Forgot Password?
                        </Link>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="mt-1 h-[52px] w-full rounded-md bg-[#0041ff] text-sm font-bold text-white hover:bg-[#0036d6]"
                  >
                    Login
                  </Button>
                </form>

                <div className="relative flex w-full items-center justify-center py-1">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#0041ff]/25" />
                  <span className="relative bg-white px-2.5 font-roboto text-sm text-[#4c515b]">
                    Or
                  </span>
                </div>

                <div className="flex flex-col items-center gap-5">
                  <div className="flex items-center gap-[50px]">
                    {socialProviders.map((provider) => (
                      <a
                        key={provider.name}
                        href={provider.href}
                        aria-label={`Sign in with ${provider.name}`}
                        className="relative size-5 transition-opacity hover:opacity-80"
                      >
                        <Image
                          src={provider.src}
                          alt=""
                          fill
                          className="object-contain"
                          sizes="21px"
                        />
                      </a>
                    ))}
                  </div>

                  <p className="font-roboto text-sm leading-[1.4] text-[#4c515b]">
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/registration"
                      className="text-[#0041ff] transition-opacity hover:opacity-80"
                    >
                      Register now!
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Illustration panel */}
          <div className="relative hidden min-h-[480px] flex-1 overflow-hidden rounded-2xl border border-[#0041ff] lg:block lg:min-h-[600px] xl:min-h-[691px]">
            <Image
              src={asset("/Images/Illustration/login-panel.png")}
              alt="Photo Retoucher workflow — secure, fast, and premium quality editing"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1280px) 50vw, 663px"
              priority
            />
          </div>
        </div>
      </div>
    </motion.main>
  );
}
