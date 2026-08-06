"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/Asset/asset";

const perks = ["Bulk Upload", "Secure & Safe", "All file formats supports"];

export default function Step2() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.15 }}
      className="bg-white"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 md:px-10 lg:px-20 lg:py-10 xl:px-[80px]">
        <div className="flex flex-col items-center gap-10 overflow-hidden rounded-2xl bg-[#f9f9fd] px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-[71px] lg:py-12">
          {/* Left — copy */}
          <div className="flex w-full max-w-[512px] flex-col gap-5 font-roboto">
            <div className="flex flex-col gap-1.5">
              <p className="text-lg font-medium text-[#0041ff]">Step 2</p>
              <h2 className="max-w-[397px] text-2xl font-medium leading-[1.5] text-[#1b263b] sm:text-[28px]">
                Choose your turnaround time.
              </h2>
            </div>

            <p className="text-base leading-[1.5] text-[#4c515b]">
              Our default turnaround time for image edits is 24 hours, but you
              can opt for a faster turnaround if needed. Not in a rush? Choose a
              longer turnaround time and get a lower cost.
            </p>

            <ul className="flex flex-col gap-1.5">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5">
                  <Image
                    src={asset("/Images/Icons/check-circle-blue.svg")}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 shrink-0"
                    aria-hidden
                  />
                  <span className="text-base text-black/70">{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — illustration */}
          <div className="relative aspect-[600/436] w-full max-w-[600px] shrink-0">
            <Image
              src={asset("/Images/Illustration/how-it-works-step2.png")}
              alt="Turnaround time options: 6 hrs, 12 hrs, and 24 hrs"
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
