"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Home } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const helpfulLinks = [
  { label: "Our Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Contact us", href: "/contact" },
];

export default function NotFound() {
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

      <div className="relative h-[calc(100vh-90px)] mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-4 py-20 sm:px-6 md:px-10 lg:px-20 lg:py-28">
        <div className="flex w-full max-w-[640px] flex-col items-center gap-6 text-center font-roboto">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0041ff]/10 px-2.5 py-2 text-xs tracking-wide text-[#0041ff] uppercase">
            Page not found
          </span>

          <p
            className="text-[96px] leading-none font-semibold text-[#0041ff] sm:text-[120px] lg:text-[140px]"
            aria-hidden
          >
            404
          </p>

          <div className="flex flex-col items-center gap-3">
            <h1 className="text-[32px] leading-[1.2] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
              Looks like this page got{" "}
              <span className="text-[#0041ff]">cropped out</span>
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
              The page you&apos;re looking for doesn&apos;t exist or may have
              been moved. Let&apos;s get you back to pixel-perfect edits.
            </p>
          </div>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-[15px]">
            <Button
              render={<Link href="/" />}
              nativeButton={false}
              className="h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
            >
              <Home className="size-5" />
              Back to Home
            </Button>

            <Button
              render={<Link href="/contact" />}
              nativeButton={false}
              variant="outline"
              className="h-[52px] gap-2 rounded-lg border-[#0041ff] bg-transparent px-5 text-base font-semibold text-[#0041ff] hover:bg-[#0041ff]/5 hover:text-[#0041ff]"
            >
              Contact Us
              <ArrowRight className="size-6" />
            </Button>
          </div>

          <div className="mt-6 flex w-full flex-col items-center gap-4">
            <span
              className="h-[5px] w-[50px] rounded-full bg-[#0041ff]"
              aria-hidden
            />

            <p className="text-sm font-medium tracking-[2px] text-[#0041ff] uppercase">
              Or try these pages
            </p>

            <nav
              aria-label="Helpful links"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
            >
              {helpfulLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-base text-[#4c515b] transition-colors hover:text-[#0041ff]"
                >
                  {link.label}
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
