"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";
import { asset } from "@/Asset/asset";

const DEFAULT_GALLERY = [
  {
    title: "Fine Feather Masking",
    description:
      "Fine From simple clipping paths to advanced photo retouching,",
    beforeSrc: asset("/Images/Product/gallery-handbag-before.webp"),
    afterSrc: asset("/Images/Product/gallery-handbag-after.webp"),
  },
  {
    title: "Complex Object Masking",
    description:
      "Clean cutouts for intricate products with multiple overlapping edges.",
    beforeSrc: asset("/Images/Product/gallery-bottles-before.webp"),
    afterSrc: asset("/Images/Product/gallery-bottles-after.webp"),
  },
  {
    title: "Apparel Masking",
    description:
      "Precise masking for clothing, fabrics, and soft product edges.",
    beforeSrc: asset("/Images/Product/gallery-onesie-before.webp"),
    afterSrc: asset("/Images/Product/gallery-onesie-after.webp"),
  },
  {
    title: "Hair & Detail Masking",
    description: "Remove backgrounds from hair, fur, and difficult borders.",
    beforeSrc: asset("/Images/Product/gallery-girl-before.webp"),
    afterSrc: asset("/Images/Product/gallery-girl-after.webp"),
  },
];

export default function DetailGallery({ items }) {
  const gallery = items?.length ? items : DEFAULT_GALLERY;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = gallery[activeIndex] ?? gallery[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white py-14 lg:py-20"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 sm:px-6 md:px-10 lg:gap-12 lg:px-20">
        <div className="flex w-full max-w-[1286px] flex-col items-center gap-3.5 text-center font-roboto">
          <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
            WE&rsquo;RE YOUR VIRTUAL
          </p>

          <h2 className="text-[32px] leading-[1.2] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
            All our <span className="text-[#0041ff]">photo-editing</span>{" "}
            services
          </h2>

          <p className="max-w-[900px] text-lg leading-[1.2] text-[#4c515b] sm:text-xl">
            From simple clipping paths to advanced photo retouching, we provide
            all the image solution you need.
          </p>

          <span
            className="mt-1 h-[5px] w-[50px] rounded-full bg-[#0041ff]"
            aria-hidden
          />
        </div>

        <div className="flex w-full max-w-275 flex-col items-center gap-[30px]">
          <div className="flex w-full flex-col gap-5">
            <BeforeAfterSlider
              key={active.title}
              beforeSrc={active.beforeSrc}
              afterSrc={active.afterSrc}
              beforeAlt={`${active.title} before`}
              afterAlt={`${active.title} after`}
              aspectClass="aspect-[862/474]"
              className="rounded-3xl shadow-[1px_1px_10px_rgba(0,0,0,0.15)]"
              priority
            />

            <div className="max-w-[446px] font-roboto">
              <h3 className="text-lg font-medium leading-[1.2] text-[#1b263b] sm:text-xl">
                {active.title}
              </h3>
              <p className="mt-1.5 text-base leading-[1.2] text-black/60">
                {active.description}
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-[30px]">
            {gallery.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  aria-label={`Show ${item.title}`}
                  className={`overflow-hidden rounded-[9px] transition-shadow ${
                    isActive
                      ? "ring-2 ring-[#0041ff] ring-offset-2"
                      : "hover:ring-1 hover:ring-[#0041ff]/50"
                  }`}
                >
                  <BeforeAfterSlider
                    compact
                    interactive={false}
                    beforeSrc={item.beforeSrc}
                    afterSrc={item.afterSrc}
                    beforeAlt=""
                    afterAlt=""
                    aspectClass="aspect-[241/186]"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
