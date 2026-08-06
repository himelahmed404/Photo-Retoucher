"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";
import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const avatars = [
  asset("/Images/Clients/avatar-1.png"),
  asset("/Images/Clients/avatar-2.png"),
  asset("/Images/Clients/avatar-3.png"),
  asset("/Images/Clients/avatar-4.png"),
  asset("/Images/Clients/avatar-5.png"),
];

const stats = [
  {
    value: "50,000+",
    label: "Image Edited Daily",
    icon: asset("/Images/Illustration/stat-images.svg"),
  },
  {
    value: "42,000+",
    label: "Happy Clients",
    icon: asset("/Images/Illustration/stat-clients.svg"),
  },
  {
    value: "98%",
    label: "Client Satisfaction",
    icon: asset("/Images/Illustration/stat-satisfaction.svg"),
  },
  {
    value: "6-24h",
    label: "Average Turnarounds",
    icon: asset("/Images/Illustration/stat-turnaround.svg"),
  },
];

function HeroStats() {
  return (
    <div className="w-full rounded-2xl bg-[#011045] px-4 py-8 sm:px-8 lg:px-10 lg:py-[66px]">
      <div className="mx-auto flex max-w-[1226px] flex-col gap-8 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        {stats.map((stat, index) => (
          <div key={stat.label} className="flex items-center gap-4 lg:gap-8">
            {index > 0 && (
              <div
                className="hidden h-[86px] w-px shrink-0 bg-[#0041ff]/40 lg:block"
                aria-hidden
              />
            )}
            <div className="flex items-center gap-[15px]">
              <div className="relative size-[65px] shrink-0 sm:size-[70px]">
                <Image
                  src={stat.icon}
                  alt=""
                  fill
                  className="object-contain"
                  aria-hidden
                />
              </div>
              <div className="font-roboto font-semibold leading-[1.5]">
                <p className="text-2xl text-white sm:text-[28px]">
                  {stat.value}
                </p>
                <p
                  className={`text-white/80 ${
                    stat.label === "Client Satisfaction"
                      ? "text-lg sm:text-xl"
                      : "text-base"
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden bg-white"
    >
      {/* Decorative curve */}
      <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={472}
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[280px] w-auto lg:block xl:h-[472px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-4 pt-10 pb-8 sm:px-6 md:px-10 lg:px-20 lg:pt-20 lg:pb-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          {/* Left copy */}
          <div className="flex w-full max-w-[552px] flex-col gap-5 font-roboto">
            <div className="flex flex-col gap-1">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0041ff]/10 px-2.5 py-2">
                <Image
                  src={asset("/Images/Illustration/hero-ai-badge.svg")}
                  alt=""
                  width={24}
                  height={24}
                  className="size-6"
                  aria-hidden
                />
                <span className="text-xs tracking-wide text-[#0041ff]">
                  PROFESSIONAL IMAGE EDITING SERVICE
                </span>
              </div>

              <h1 className="text-[36px] font-semibold leading-[1.03] text-[#1b263b] sm:text-[44px] lg:text-[57px]">
                Get perfectly edited images in as little as{" "}
                <span className="text-[#0041ff]">6 hours</span>
              </h1>

              <Image
                src={asset("/Images/Illustration/hero-underline.svg")}
                alt=""
                width={198}
                height={10}
                className="mt-1 w-[140px] sm:w-[198px]"
                aria-hidden
              />
            </div>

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
                render={<Link href="/get-started" />}
                nativeButton={false}
                variant="outline"
                className="h-[52px] gap-2 rounded-lg border-[#0041ff] bg-transparent px-5 text-base font-semibold text-[#0041ff] hover:bg-[#0041ff]/5 hover:text-[#0041ff]"
              >
                Get Started Free
                <ArrowRight className="size-6" />
              </Button>
            </div>

            <p className="max-w-[552px] text-lg leading-[1.5] text-[#4c515b] sm:text-xl">
              From simple backgrounds to complex editing, we deliver
              pixel-perfect results for e-commerce, photography and brands.
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-1.5">
              <div className="flex items-center">
                {avatars.map((src, index) => (
                  <div
                    key={src.src}
                    className="relative size-10 overflow-hidden rounded-full border-2 border-white"
                    style={{ marginLeft: index === 0 ? 0 : -20 }}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                ))}
              </div>
              <p className="text-lg text-[#1b263b] sm:text-xl">
                Trusted by 4,200+ businesses
              </p>
            </div>
          </div>

          {/* Right visual */}
          <div className="flex w-full max-w-[640px] flex-col items-center gap-4">
            <BeforeAfterSlider
              beforeSrc={asset("/Images/Product/hero-before.jpg")}
              afterSrc={asset("/Images/Product/hero-after.png")}
              priority
            />
            <div className="flex items-center gap-1" aria-hidden>
              <span className="h-[9px] w-[26px] rounded-full bg-[#1447e6]" />
              <span className="size-[9px] rounded-full bg-[#667085]" />
              <span className="h-[9px] w-[26px] rounded-full bg-[#667085]" />
              <span className="h-[9px] w-[26px] rounded-full bg-[#667085]" />
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-16">
          <HeroStats />
        </div>
      </div>
    </motion.section>
  );
}
