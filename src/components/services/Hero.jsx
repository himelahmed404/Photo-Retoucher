"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import HeroShowcaseCard from "@/components/services/HeroShowcaseCard";
import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const cards = [
  {
    title: "Product Photo",
    description: "Clean cutouts for any background",
    beforeSrc: asset("/Images/Product/services-hero-product-before.webp"),
    afterSrc: asset("/Images/Product/services-hero-product-after.webp"),
  },
  {
    title: "Background Removal",
    description: "Clean cutouts for any background",
    beforeSrc: asset("/Images/Product/services-hero-background-removal-before.webp"),
    afterSrc: asset("/Images/Product/services-hero-background-removal-after.webp"),
  },
  {
    title: "Ecommerce Photo",
    description: "Clean cutouts for any background",
    beforeSrc: asset("/Images/Product/services-hero-ecommerce-before.webp"),
    afterSrc: asset("/Images/Product/services-hero-ecommerce-after.webp"),
  },
  {
    title: "Image Masking",
    description: "Clean cutouts for any background",
    beforeSrc: asset("/Images/Product/services-hero-image-masking-before.webp"),
    afterSrc: asset("/Images/Product/services-hero-image-masking-after.webp"),
  },
];

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-[#f3f6fd]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 sm:px-6 md:gap-12 md:px-10 lg:gap-12 lg:px-20 lg:pt-16 lg:pb-16">
        <div className="flex w-full max-w-[788px] flex-col items-center gap-7 font-roboto">
          <div className="flex flex-col items-center gap-1.5 text-center">
            <span className="rounded-full px-2.5 py-2 text-xs tracking-wide text-[#0041ff]">
              OUR SERVICES
            </span>

            <h1 className="text-[32px] leading-[1.35] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
              Photo Retoucher Ltd Is Your Virtual{" "}
              <span className="text-[#0041ff]">Photo Editing</span> Studio
            </h1>

            <p className="max-w-[788px] text-base leading-[1.5] text-[#4c515b] sm:text-lg lg:text-xl">
              Upload your images and let our expert editors handle the tedious
              work. Get clean, consistent, and pixel-perfect results delivered
              in as little as 6 hours.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:gap-[15px]">
            <Button
              render={<Link href="/contact" />}
              nativeButton={false}
              className="h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
            >
              Get My Image Edit
              <ArrowRight className="size-6" />
            </Button>

            <Button
              render={<Link href="/how-it-works" />}
              nativeButton={false}
              variant="outline"
              className="h-[52px] gap-2 rounded-lg border-[#0041ff] bg-transparent px-5 text-base font-semibold text-[#0041ff] hover:bg-[#0041ff]/5 hover:text-[#0041ff]"
            >
              How it works
              <ArrowRight className="size-6" />
            </Button>
          </div>
        </div>

        <div className="grid w-full max-w-[1279px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]">
          {cards.map((card) => (
            <HeroShowcaseCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
