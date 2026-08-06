"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";
import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

function getDetailsImages(service) {
  const key = service.detailsImageSlug || service.imageSlug || service.slug;

  if (key.startsWith("service-details-") || key.startsWith("services-hero-")) {
    return {
      beforeSrc: asset(`/Images/Product/${key}-before.webp`),
      afterSrc: asset(`/Images/Product/${key}-after.webp`),
    };
  }

  return {
    beforeSrc: asset(`/Images/Product/service-${key}-before.webp`),
    afterSrc: asset(`/Images/Product/service-${key}-after.webp`),
  };
}

function PriceLine({ price }) {
  const match = price?.match(/^(Starting at)\s+(\$?[\d.]+)\s+(per image)$/i);

  if (!match) {
    return (
      <p className="text-lg leading-[1.5] text-[#1b263b] sm:text-xl">{price}</p>
    );
  }

  return (
    <p className="leading-[1.5] text-[#1b263b]">
      <span className="text-lg sm:text-xl">{match[1]} </span>
      <span className="text-[22px] font-medium text-[#0041ff] sm:text-2xl">
        {match[2]}
      </span>
      <span className="text-lg sm:text-xl"> {match[3]}</span>
    </p>
  );
}

export default function DetailHero({ service }) {
  const { beforeSrc, afterSrc } = getDetailsImages(service);
  const description = service.heroDescription || service.description;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-[#f3f6fd]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 sm:px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-[95px] lg:px-[73px] lg:py-16 xl:px-20">
        <div className="flex w-full max-w-[552px] flex-col gap-5 font-roboto">
          <div className="flex flex-col gap-1.5">
            <span className="w-fit rounded-full px-2.5 py-2 text-xs tracking-wide text-[#0041ff]">
              PROFESSIONAL IMAGE EDITING SERVICE
            </span>

            <h1 className="text-[36px] leading-[1.03] font-semibold text-[#1b263b] sm:text-[44px] lg:text-[57px]">
              {service.title}{" "}
              <span className="text-[#0041ff]">services</span>
            </h1>

            {service.tagline ? (
              <p className="text-lg leading-[1.5] font-medium text-[#1b263b] sm:text-[22px]">
                {service.tagline}
              </p>
            ) : null}
          </div>

          <p className="text-base leading-[1.5] text-[#4c515b] sm:text-lg">
            {description}
          </p>

          {service.price ? <PriceLine price={service.price} /> : null}

          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-[15px]">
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

        <div className="w-full max-w-[640px] shrink-0">
          <BeforeAfterSlider
            beforeSrc={beforeSrc}
            afterSrc={afterSrc}
            beforeAlt={`${service.title} before editing`}
            afterAlt={`${service.title} after editing`}
            priority
          />
        </div>
      </div>
    </motion.section>
  );
}
