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
        <div className="flex w-full max-w-[842px] flex-col items-center gap-1.5 text-center font-roboto">
          <span className="rounded-full px-2.5 py-2 text-xs tracking-wide text-[#0041ff] uppercase">
            Portfolio
          </span>

          <h1 className="text-[32px] leading-[1.35] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
            Our Work,
            <br />
            Your <span className="text-[#0041ff]">Advantage</span>
          </h1>

          <p className="max-w-[842px] text-base leading-[1.5] text-[#1b263b] sm:text-lg lg:text-xl">
            Explore a selection of real projects completed by our team. From
            clipping path to advanced retouching, every edit is crafted with
            precision, consistency, and attention to detail.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
