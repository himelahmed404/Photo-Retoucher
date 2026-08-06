"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const audiences = [
  {
    image: asset("/Images/Illustration/audience-ecommerce.webp"),
    title: "An ecommerce pro",
    description:
      "who wants to use your time to move the needle instead of fiddling around in Photoshop",
    large: true,
  },
  {
    image: asset("/Images/Illustration/audience-sports.webp"),
    title: "A busy sports photographer",
    description: "with batches of edits due from a recent event",
  },
  {
    image: asset("/Images/Illustration/audience-headshot.webp"),
    title: "A headshot photographer",
    description:
      "with tight client deadlines and tons of other deliverable to wrangle",
  },
];

export default function PerfectForEveryone({ home }) {
  const [isHome, setIsHome] = useState(false);

  useEffect(() => {
    const resolveHome = async () => {
      try {
        const resolvedIsHome = await home;
        setIsHome(resolvedIsHome);
      } catch (error) {
        console.error("Failed to resolve home prop:", error);
      }
    };

    resolveHome();
  }, [home]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`relative overflow-hidden ${!isHome ? "bg-white" : "bg-[#f3f6fd]"} py-16 lg:py-[100px]`}
    >
      {isHome && (
        <Image
          src={asset("/Images/BG/hero-curve-left.svg")}
          alt=""
          width={218}
          height={472}
          className="pointer-events-none absolute bottom-0 left-0 hidden h-118 w-auto lg:block"
          aria-hidden
        />
      )}

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1286px] flex-col items-center gap-[60px]">
          <div className="flex flex-col items-center gap-3.5 text-center font-roboto">
            <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
              PERFECT FOR EVERYONE
            </p>

            <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
              You don&rsquo;t have to do everything{" "}
              <span className="text-[#0041ff]">yourself</span>
            </h2>

            <p className="max-w-[515px] text-lg leading-[1.205] text-[#4c515b] sm:text-xl">
              From simple clipping paths to advanced photo retouching, Outsourced
              image editing services are ideal if you are&hellip;
            </p>

            <span
              className="mt-2 h-[5px] w-[50px] rounded-full bg-[#0041ff]"
              aria-hidden
            />
          </div>

          <div className="flex w-full max-w-[864px] flex-col gap-6 lg:flex-row lg:gap-[23px]">
            <div className="flex h-[456px] w-full items-center justify-center rounded-2xl border border-[#0041ff] bg-white p-9 lg:w-[411px]">
              <div className="flex max-w-[307px] flex-col items-center gap-8 text-center font-roboto">
                <div className="relative size-[256px]">
                  <Image
                    src={audiences[0].image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="256px"
                  />
                </div>
                <p className="text-xl leading-[1.205] text-[#1b263b]">
                  <span className="font-medium">{audiences[0].title}</span>{" "}
                  {audiences[0].description}
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-6 lg:w-[430px]">
              {audiences.slice(1).map((item) => (
                <div
                  key={item.title}
                  className="flex h-[216px] items-center justify-center rounded-2xl border border-[#0041ff] bg-white px-2 py-8"
                >
                  <div className="flex items-center gap-3.5 font-roboto">
                    <div className="relative h-[150px] w-[118px] shrink-0 overflow-hidden">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="118px"
                      />
                    </div>
                    <p className="max-w-[250px] text-xl leading-[1.42] text-[#1b263b]">
                      <span className="font-semibold">{item.title}</span>{" "}
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            render={<Link href="/get-started" />}
            nativeButton={false}
            className="h-[52px] gap-2 rounded-lg bg-[#0041ff] px-5 text-base font-semibold text-white hover:bg-[#0036d6]"
          >
            Get Started Free
            <ArrowRight className="size-6" />
          </Button>
        </div>
      </div>
    </motion.section>
  );
}
