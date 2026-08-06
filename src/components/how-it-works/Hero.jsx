"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-[#f3f6fd]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 sm:px-6 md:px-10 lg:flex-row lg:items-center lg:justify-center lg:gap-[10px] lg:px-20 lg:py-16 xl:px-[117px]">
        <div className="flex w-full max-w-[528px] flex-col gap-5 font-roboto">
          <div className="flex flex-col gap-1.5">
            <span className="w-fit rounded-full px-2.5 py-2 text-xs tracking-wide text-[#0041ff]">
              HOW IT WORKS
            </span>

            <h1 className="text-[36px] leading-[1.03] font-semibold text-[#1b263b] sm:text-[44px] lg:text-[57px]">
              The simple way to get{" "}
              <span className="text-[#0041ff]">pixel perfect</span> photo edits
            </h1>
          </div>

          <p className="text-base leading-[1.5] text-[#4c515b] sm:text-lg lg:text-xl">
            Here&apos;s how we make it easy to get fast, affordable product
            photo edits — all done by hand by pro designers.
          </p>

          <div>
            <Button
              render={<Link href="/contact" />}
              nativeButton={false}
              className="h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
            >
              Get My Image Edit
              <ArrowRight className="size-6" />
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-[668/490] w-full max-w-[668px] shrink-0">
          <Image
            src={asset("/Images/Illustration/how-it-works-hero-visual.png")}
            alt="Five-step editing process: Upload, Set Timeline, Share Details, Edit, Delivery"
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 668px"
            priority
          />
        </div>
      </div>
    </motion.section>
  );
}
