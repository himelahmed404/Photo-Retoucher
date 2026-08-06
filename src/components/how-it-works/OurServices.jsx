"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";
import { Button } from "@/components/ui/button";
import servicesData from "@/Asset/data/data.json";
import { asset } from "@/Asset/asset";

const services = servicesData.services;

function getImages(service) {
  const key = service.imageSlug || service.slug;
  return {
    before: asset(`/Images/Product/service-${key}-before.webp`),
    after: asset(`/Images/Product/service-${key}-after.webp`),
  };
}

export default function OurServices() {
  const [index, setIndex] = useState(1); 
  const service = services[index];
  const images = getImages(service);

  function prev() {
    setIndex((i) => (i === 0 ? services.length - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === services.length - 1 ? 0 : i + 1));
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.35 }}
      className="bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 sm:px-6 md:px-10 lg:gap-[60px] lg:px-20 lg:py-16 xl:px-[77px]">
        {/* Header */}
        <div className="flex max-w-[780px] flex-col items-center gap-3.5 text-center font-roboto">
          <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
            OUR SERVICES
          </p>
          <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
            Starting at USD .20 per image
          </h2>
          <p className="text-lg leading-[1.205] text-[#4c515b] sm:text-xl">
            From simple clipping paths to advanced photo retouching,
            <br className="hidden sm:block" />
            Outsourced image editing services are ideal if you are…
          </p>
          <span
            className="h-[5px] w-[50px] rounded-full bg-[#0041ff]"
            aria-hidden
          />
        </div>

        {/* Carousel */}
        <div className="relative flex w-full max-w-[1280px] items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous service"
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#0041ff] bg-white text-[#1b263b] hover:bg-[#0041ff]/5 sm:size-[71px]"
          >
            <ChevronLeft className="size-7 sm:size-9" />
          </button>

          <div className="flex w-full flex-col items-center gap-6 overflow-hidden rounded-2xl border border-[#0041ff] bg-white p-4 sm:p-6 lg:flex-row lg:gap-8">
            <div className="w-full max-w-[417px] shrink-0">
              <BeforeAfterSlider
                beforeSrc={images.before}
                afterSrc={images.after}
                beforeAlt={`${service.title} before`}
                afterAlt={`${service.title} after`}
                aspectClass="aspect-[417/322]"
              />
            </div>

            <div className="flex w-full max-w-[411px] flex-col gap-4 font-roboto">
              <h3 className="text-2xl font-medium text-[#1b263b] sm:text-[28px]">
                {service.title}
              </h3>
              <p className="text-sm leading-[1.5] text-[#1b263b] sm:text-base">
                {service.description}
              </p>
              <p className="text-lg font-medium text-[#0041ff] sm:text-xl">
                {service.price}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-[15px]">
                <Button
                  render={<Link href="/contact" />}
                  nativeButton={false}
                  className="h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
                >
                  Get My Image Edit
                  <ArrowRight className="size-6" />
                </Button>
                <Button
                  render={<Link href={`/services/${service.slug}`} />}
                  nativeButton={false}
                  variant="outline"
                  className="h-[52px] gap-2 rounded-lg border-[#0041ff] bg-transparent px-5 text-base font-semibold text-[#0041ff] hover:bg-[#0041ff]/5 hover:text-[#0041ff]"
                >
                  View Details
                  <ArrowRight className="size-6" />
                </Button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next service"
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#0041ff] bg-white text-[#1b263b] hover:bg-[#0041ff]/5 sm:size-[71px]"
          >
            <ChevronRight className="size-7 sm:size-9" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
