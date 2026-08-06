"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/Asset/asset";

const features = [
  {
    title: "Fast Turnaround",
    icon: asset("/Images/Icons/rocket.svg"),
    lines: ["Get your edited image within 6-24 hours.", "Rush Delivery available."],
  },
  {
    title: "Pixel-Perfect Quality",
    icon: asset("/Images/Icons/checkmark-badge.svg"),
    lines: ["Get your edited image within 6-24 hours.", "Rush Delivery available."],
  },
  {
    title: "24/7 Support",
    icon: asset("/Images/Icons/support-headset.svg"),
    lines: ["Get your edited image within 6-24 hours.", "Rush Delivery available."],
  },
];

const pricePerks = ["No Setup Fee", "Bulk Discounts", "Satisfaction Guaranteed"];

function ServicesVisual() {
  return (
    <div className="relative w-full pl-6 sm:pl-10 lg:h-[705px] lg:w-[697px] lg:shrink-0 lg:pl-[71px]">
      <Image
        src={asset("/Images/Illustration/services-dashed-arrow.svg")}
        alt=""
        width={58}
        height={300}
        style={{ width: "auto" }}
        className="pointer-events-none absolute top-[194px] left-[26px] hidden lg:block"
        aria-hidden
      />

      <div className="relative aspect-[626/705] w-full overflow-hidden rounded-2xl">
        <Image
          src={asset("/Images/Product/services-photographer.png")}
          alt="Photographer shooting white sneakers in a studio"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 626px"
        />
      </div>

      <div className="absolute top-[-14px] left-0 flex size-[80px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-linear-[139deg,#0e2fd7_3%,#627af6_97%] font-roboto text-white lg:top-[-28px] lg:left-[-16px] lg:size-[103px] lg:rounded-[17px]">
        <p className="text-xl font-semibold lg:text-[28px]">24/7</p>
        <p className="text-sm lg:text-xl">Support</p>
      </div>

      <div className="absolute bottom-4 left-0 w-[180px] rounded-2xl border-4 border-black/60 bg-white p-3 lg:bottom-[34px] lg:left-[-24px] lg:w-[240px]">
        <div className="relative h-[117px] overflow-hidden lg:h-[156px]">
          <Image
            src={asset("/Images/Product/services-bg-removed.png")}
            alt="Sneaker with its background removed"
            fill
            className="object-cover"
            sizes="216px"
          />
        </div>
        <div className="mt-2.5 flex items-center gap-[5px]">
          <p className="font-roboto text-base font-medium text-[#1b263b] lg:text-xl">
            Background Remove
          </p>
          <Image
            src={asset("/Images/Icons/check-circle-green.svg")}
            alt=""
            width={24}
            height={24}
            className="size-5 shrink-0 lg:size-6"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

function PriceCard() {
  return (
    <div className="flex w-full flex-col items-center gap-6 rounded-lg border border-[#0041ff] bg-[#ededff] px-[30px] py-6 sm:flex-row sm:justify-between lg:h-[129px] lg:py-0">
      <div className="flex items-center gap-5">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#0041ff]">
          <Image
            src={asset("/Images/Icons/price-badge.svg")}
            alt=""
            width={46}
            height={46}
            className="size-[45px]"
            aria-hidden
          />
        </div>
        <div className="font-roboto leading-[1.205]">
          <p className="text-sm text-black/70">STARTING AT</p>
          <p className="mt-[5px] text-[28px] font-semibold text-[#0041ff]">
            $0.25
          </p>
        </div>
      </div>

      <div className="hidden h-[82px] w-px bg-black/25 sm:block" aria-hidden />

      <ul className="flex flex-col gap-1.5">
        {pricePerks.map((perk) => (
          <li key={perk} className="flex items-center gap-2.5">
            <Image
              src={asset("/Images/Icons/check-circle-blue.svg")}
              alt=""
              width={16}
              height={16}
              className="size-4 shrink-0"
              aria-hidden
            />
            <span className="font-roboto text-sm leading-[1.205] text-[#1b263b]">
              {perk}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden bg-[#f3f6fd] py-16 lg:py-[100px]"
    >
      <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={473}
        style={{ width: "auto" }}
        className="pointer-events-none absolute top-0 right-0 hidden h-[280px] w-auto rotate-180 lg:block xl:h-[472px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-[43px]">
          <ServicesVisual />

          <div className="flex w-full flex-col gap-6 font-roboto lg:w-[540px]">
            <div className="flex flex-col gap-3.5">
              <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
                WE&rsquo;RE YOUR VIRTUAL
              </p>

              <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
                Photo Editing and
                <br />
                <span className="text-[#0041ff]">Design Studio</span>
              </h2>

              <p className="max-w-[523px] text-lg leading-[1.205] text-[#4c515b] sm:text-xl">
                Professional photo editing services for e-commerce, product,
                apparel, headshot, and portrait photography. We&rsquo;re
                available 24/7, with turnarounds in as little as six hours.
              </p>

              <span
                className="h-[5px] w-[50px] rounded-full bg-[#0041ff]"
                aria-hidden
              />
            </div>

            <ul className="flex flex-col gap-5">
              {features.map((feature) => (
                <li key={feature.title} className="flex items-center gap-[15px]">
                  <div className="flex size-[78px] shrink-0 items-center justify-center rounded-full border-2 border-[#0041ff] bg-[#e6eefd]">
                    <Image
                      src={feature.icon}
                      alt=""
                      width={48}
                      height={48}
                      className="size-12 object-contain"
                      aria-hidden
                    />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <p className="text-xl leading-[1.5] font-semibold text-[#1b263b]">
                      {feature.title}
                    </p>
                    <p className="text-base leading-[1.205] text-[#4c515b]">
                      {feature.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <PriceCard />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
