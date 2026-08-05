"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-[#f3f6fd]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-4 py-16 sm:px-6 md:px-10 lg:px-20 lg:py-20 xl:px-[117px]">
        <div className="flex w-full max-w-[788px] flex-col items-center gap-1.5 text-center font-roboto">
          <span className="rounded-full px-2.5 py-2 text-xs tracking-wide text-[#0041ff]">
            OUR BLOGS
          </span>

          <h1 className="text-[32px] leading-[1.35] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
            Insights, Tips & Resources For Better Product{" "}
            <span className="text-[#0041ff]">Photography</span>
          </h1>

          <p className="max-w-[788px] text-base leading-[1.5] text-[#1b263b] sm:text-lg lg:text-xl">
            Expert guides, editing techniques, ecommerce tips, and industry
            insights to help you create images that sell.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
