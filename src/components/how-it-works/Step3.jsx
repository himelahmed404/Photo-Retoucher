"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/Asset/asset";

export default function Step3() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
      className="bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 sm:px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-[58px] lg:px-20 lg:py-16 xl:px-[135px]">
        {/* Left — illustration */}
        <div className="relative aspect-[600/340] w-full max-w-[600px] shrink-0 overflow-hidden rounded-3xl">
          <Image
            src={asset("/Images/Illustration/how-it-works-step3.png")}
            alt="Add additional comments and order details"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
        </div>

        {/* Right — copy */}
        <div className="flex w-full max-w-[512px] flex-col gap-5 font-roboto">
          <div className="flex flex-col gap-1.5">
            <p className="text-lg font-medium text-[#0041ff]">Step 3</p>
            <h2 className="max-w-[397px] text-2xl font-medium leading-[1.5] text-[#1b263b] sm:text-[28px]">
              Share any details and finish up your order.
            </h2>
          </div>

          <p className="text-base leading-[1.5] text-[#4c515b]">
            Need to share something with your designer? You can add instructions
            and attach supporting files—or skip this step if you don&apos;t have
            anything to share.
          </p>

          <p className="text-base leading-[1.5] text-[#4c515b]">
            You can also make final adjustments to timing, number of images,
            file format, and copies—and add free straightening, cropping, or
            resizing to your order. When you&apos;re all set, finish up your
            order, and we&apos;ll get to work.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
