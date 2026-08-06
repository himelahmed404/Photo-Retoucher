"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import ServiceCard from "@/components/landing/ServiceCard";
import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const description =
  "Enhance property photos with sky replacement, color correction";

const services = [
  { title: "Clipping path", slug: "clipping-path" },
  { title: "Background removal", slug: "background-removal" },
  { title: "Image masking", slug: "image-masking" },
  { title: "Ghost Mannequin", slug: "ghost-mannequin" },
  { title: "Image Masking", slug: "image-masking-2" },
  { title: "Jewelry Retouching", slug: "jewelry-retouching" },
  { title: "Photo Ecommerce Photo", slug: "ecommerce-photo" },
  { title: "Product Photo", slug: "product-photo" },
];

export default function ServicesGrid() {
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
      <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={472}
        className="pointer-events-none absolute right-0 bottom-0 hidden h-[472px] w-auto -scale-x-100 lg:block"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1161px] flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-3.5 text-center font-roboto">
            <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
              WE&rsquo;RE YOUR VIRTUAL
            </p>

            <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
              Professional image editing services
              <br className="hidden sm:block" /> to grow your{" "}
              <span className="text-[#0041ff]">business</span>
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

          <div className="grid w-full grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={description}
                href={`/services/${service.slug}`}
                beforeSrc={asset(`/Images/Product/service-${service.slug}-before.webp`)}
                afterSrc={asset(`/Images/Product/service-${service.slug}-after.webp`)}
              />
            ))}
          </div>

          <Button
            render={<Link href="/services" />}
            nativeButton={false}
            className="h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
          >
            View All Services
            <ArrowRight className="size-6" />
          </Button>
        </div>
      </div>
    </motion.section>
  );
}
