"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Our Services", href: "/services", hasDropdown: true },
  { label: "About us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact us", href: "/contact" },
];

function Logo() {
  return (
    <Link href="/" className="relative h-12 w-27.5 shrink-0 lg:h-15.75 lg:w-[145px]">
      <Image
        src={asset("/Images/logo.svg")}
        alt="Photo Retoucher"
        fill
        className="object-contain object-left"
        priority
      />
    </Link>
  );
}

function GetStartedButton({ className = "" }) {
  return (
    <Button
      render={<Link href="/get-started" />}
      nativeButton={false}
      className={`h-[44px] gap-2 rounded-lg bg-[#0041ff] px-4 text-[15px] font-semibold text-white hover:bg-[#0036d6] lg:h-[52px] lg:px-5 lg:text-base ${className}`}
    >
      Get Started Free
      <ArrowRight className="size-5" />
    </Button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-transparent bg-white"
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-10 lg:h-[87px] lg:px-20">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-[30px] font-[family-name:var(--font-roboto)] xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1 text-base leading-7 transition-colors hover:text-[#1b263b] ${
                link.hasDropdown
                  ? "font-medium text-[#1b263b]"
                  : "font-normal text-[#4c515b]"
              }`}
            >
              {link.label}
              {link.hasDropdown && <ChevronDown className="size-4" />}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 xl:flex">
          <button
            type="button"
            aria-label="Search"
            className="text-[#1b263b] transition-opacity hover:opacity-70"
          >
            <Search className="size-6" strokeWidth={1.75} />
          </button>

          <Link
            href="/login"
            className="text-base font-medium leading-7 text-[#1b263b] transition-opacity hover:opacity-70"
          >
            Login
          </Link>

          <GetStartedButton />
        </div>

        {/* Mobile / tablet */}
        <div className="flex items-center gap-2 xl:hidden">
          <GetStartedButton className="hidden sm:inline-flex" />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="size-10"
                />
              }
            >
              <Menu className="size-6" />
            </SheetTrigger>

            <SheetContent side="right" className="w-full max-w-sm p-0">
              <SheetHeader className="border-b px-5 py-4">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <Logo />
              </SheetHeader>

              <nav className="flex flex-col gap-1 px-3 py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base text-[#4c515b] transition-colors hover:bg-muted hover:text-[#1b263b]"
                  >
                    {link.label}
                    {link.hasDropdown && <ChevronDown className="size-4" />}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 border-t px-5 py-5">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    aria-label="Search"
                    className="text-[#1b263b]"
                  >
                    <Search className="size-6" strokeWidth={1.75} />
                  </button>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="text-base font-medium text-[#1b263b]"
                  >
                    Login
                  </Link>
                </div>
                <GetStartedButton className="w-full sm:hidden" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
