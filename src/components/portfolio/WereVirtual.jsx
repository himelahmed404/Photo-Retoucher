"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";
import portfolioData from "../../../public/data/portfolio.json";

const { categories, items } = portfolioData;

export default function WereVirtual() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-16 sm:px-6 md:px-10 lg:gap-10 lg:px-20 lg:py-20 xl:px-[77px]">
        <div className="flex w-full max-w-[1286px] flex-col items-center gap-3.5 text-center font-roboto">
          <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
            WE&rsquo;RE YOUR VIRTUAL
          </p>

          <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
            All our{" "}
            <span className="text-[#0041ff]">photo-editing</span> services
          </h2>

          <p className="max-w-[1286px] text-lg leading-[1.205] text-[#1b263b] sm:text-xl">
            From simple clipping paths to advanced photo retouching,
            <br className="hidden sm:block" />
            we provide all the image solution you need.
          </p>

          <span
            className="h-[5px] w-[50px] rounded-full bg-[#0041ff]"
            aria-hidden
          />
        </div>

        <div className="flex w-full max-w-[1286px] flex-wrap items-center justify-center gap-1.5">
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium capitalize transition-colors sm:px-5 sm:text-lg sm:leading-7 ${
                  isActive
                    ? "bg-[#0041ff] text-white"
                    : "border border-[#0041ff] bg-white text-[#0041ff] hover:bg-[#0041ff]/5"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredItems.length === 0 ? (
          <p className="py-10 text-center font-roboto text-[#4c515b]">
            No projects in this category yet.
          </p>
        ) : (
          <div className="grid w-full max-w-[1286px] grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4 lg:gap-x-9 lg:gap-y-10">
            {filteredItems.map((item) => (
              <BeforeAfterSlider
                key={item.id}
                beforeSrc={item.beforeSrc}
                afterSrc={item.afterSrc}
                beforeAlt={`${item.alt} — before`}
                afterAlt={`${item.alt} — after`}
                compact
                aspectClass="aspect-[294/227]"
              />
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
