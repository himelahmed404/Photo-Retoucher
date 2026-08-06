"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/Asset/asset";

export default function Step4() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.25 }}
      className="bg-white"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 md:px-10 lg:px-20 lg:py-10 xl:px-[80px]">
        <div className="flex flex-col items-center gap-10 overflow-hidden rounded-2xl bg-[#f6f5fc] px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-[71px] lg:py-12">
          {/* Left — copy */}
          <div className="flex w-full max-w-[512px] flex-col gap-5 font-roboto">
            <div className="flex flex-col gap-1.5">
              <p className="text-lg font-medium text-[#0041ff]">Step 4</p>
              <h2 className="max-w-[397px] text-2xl font-medium leading-[1.5] text-[#1b263b] sm:text-[28px]">
                We edit your images, while you get back to the fun stuff.
              </h2>
            </div>

            <p className="text-base leading-[1.5] text-[#4c515b]">
              Once those tedious edits are off your plate, you can get back to
              the parts of your work you enjoy most.
              <br />
              <br />
              We&apos;ll carefully edit your images by hand. Each image will
              then be double-checked for perfection before we send you the
              finished files.
            </p>
          </div>

          {/* Right — illustration */}
          <div className="relative aspect-[575/417] w-full max-w-[575px] shrink-0">
            <Image
              src={asset("/Images/Illustration/how-it-works-step4.png")}
              alt="Professional designers editing your images by hand"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 575px"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
