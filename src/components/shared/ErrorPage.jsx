"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Home, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

export default function ErrorPage({ onRetry }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative flex flex-1 overflow-hidden bg-[#f3f6fd]"
    >
      <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={473}
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[280px] w-auto lg:block xl:h-[400px]"
        aria-hidden
      />

      <div className="relative mx-auto flex h-[calc(100vh-90px)] w-full max-w-[1440px] flex-col items-center justify-center px-4 py-20 sm:px-6 md:px-10 lg:px-20 lg:py-28">
        <div className="flex w-full max-w-[640px] flex-col items-center gap-6 text-center font-roboto">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0041ff]/10 px-2.5 py-2 text-xs tracking-wide text-[#0041ff] uppercase">
            Something went wrong
          </span>

          <p
            className="text-[96px] leading-none font-semibold text-[#0041ff] sm:text-[120px] lg:text-[140px]"
            aria-hidden
          >
            500
          </p>

          <div className="flex flex-col items-center gap-3">
            <h1 className="text-[32px] leading-[1.2] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
              Looks like this edit{" "}
              <span className="text-[#0041ff]">didn&apos;t save</span>
            </h1>

            <Image
              src={asset("/Images/Illustration/hero-underline.svg")}
              alt=""
              width={200}
              height={10}
              className="w-[140px] sm:w-[198px]"
              aria-hidden
            />

            <p className="max-w-[480px] text-base leading-[1.5] text-[#4c515b] sm:text-lg lg:text-xl">
              An unexpected error occurred while loading this page. Please try
              again, or head home and we&apos;ll get you back to pixel-perfect
              edits.
            </p>
          </div>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-[15px]">
            {onRetry && (
              <Button
                onClick={onRetry}
                className="h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
              >
                <RotateCcw className="size-5" />
                Try Again
              </Button>
            )}

            <Button
              render={<Link href="/" />}
              nativeButton={false}
              variant={onRetry ? "outline" : "default"}
              className={
                onRetry
                  ? "h-[52px] gap-2 rounded-lg border-[#0041ff] bg-transparent px-5 text-base font-semibold text-[#0041ff] hover:bg-[#0041ff]/5 hover:text-[#0041ff]"
                  : "h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
              }
            >
              <Home className="size-5" />
              Back to Home
            </Button>
          </div>

          <div className="mt-6 flex w-full flex-col items-center gap-4">
            <span
              className="h-[5px] w-[50px] rounded-full bg-[#0041ff]"
              aria-hidden
            />

            <p className="text-sm font-medium tracking-[2px] text-[#0041ff] uppercase">
              Need help?
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-base text-[#4c515b] transition-colors hover:text-[#0041ff]"
            >
              Contact us
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
