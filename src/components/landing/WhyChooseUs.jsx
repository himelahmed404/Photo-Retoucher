"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import BenefitCard from "@/components/landing/BenefitCard";
import { asset } from "@/Asset/asset";

const benefits = [
  {
    title: "Edited by hand",
    description:
      "Every edit is done by a professional retouches, not a machine, for a complete control and the cleanest edges.",
    icon: asset("/Images/Illustration/benefit-edited-by-hand.webp"),
  },
  {
    title: "Pixel perfect results",
    description:
      "Our designers can handle even the most complex cutouts — no straight polygonal lasso lines where they shouldn\u2019t be.",
    icon: asset("/Images/Illustration/benefit-pixel-perfect.webp"),
  },
  {
    title: "24/7 support",
    description:
      "Your dedicated customer support team is ready to help, whenever you need us.",
    icon: asset("/Images/Illustration/benefit-support-24-7.webp"),
    staggered: true,
  },
  {
    title: "6-hour turnaround",
    description:
      "Get your images back in as little as six hours, even if you have thousands of shots to get through.",
    icon: asset("/Images/Illustration/benefit-turnaround-6h.webp"),
  },
  {
    title: "Under budget",
    description:
      "Edits start at just $0.25 per image, way less than it would cost to do it in-house.",
    icon: asset("/Images/Illustration/benefit-under-budget.webp"),
    link: { href: "/pricing", label: "view our pricing options" },
  },
  {
    title: "Every format",
    description:
      "Get consistent, quality images in every format you need.",
    icon: asset("/Images/Illustration/benefit-every-format.webp"),
    staggered: true,
  },
];

export default function WhyChooseUs() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden bg-[#f3f6fd] py-16 lg:py-[100px]"
    >
      <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={472}
        className="pointer-events-none absolute top-0 left-0 hidden h-[472px] w-auto -scale-y-100 lg:block"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1286px] flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-3.5 text-center font-roboto">
            <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
              WE&rsquo;RE YOUR VIRTUAL
            </p>

            <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
              Professional{" "}
              <span className="text-[#0041ff]">image editing</span> services
              <br className="hidden sm:block" />
              to grow your business
            </h2>

            <p className="max-w-[620px] text-lg leading-[1.205] text-[#4c515b] sm:text-xl">
              From simple clipping paths to advanced photo retouching, we
              provide all the image solution you need.
            </p>

            <span
              className="mt-2 h-[5px] w-[50px] rounded-full bg-[#0041ff]"
              aria-hidden
            />
          </div>

          <div className="grid w-full max-w-[1152px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <BenefitCard
                key={benefit.title}
                title={benefit.title}
                description={benefit.description}
                iconSrc={benefit.icon}
                staggered={benefit.staggered}
                link={benefit.link}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
