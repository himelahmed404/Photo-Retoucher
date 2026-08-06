"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/Asset/asset";

const perks = [
  "Super fast deliveryy",
  "Multiple delivery options",
  "Organized & ready to use",
];

export default function Step5() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
      className="bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 sm:px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-[58px] lg:px-20 lg:py-16 xl:px-[135px]">
        {/* Left — illustration */}
        <div className="relative aspect-[600/340] w-full max-w-[600px] shrink-0">
          <Image
            src={asset("/Images/Illustration/how-it-works-step5.png")}
            alt="Download edited images via Dropbox, Google Drive, or FTP"
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
        </div>

        {/* Right — copy */}
        <div className="flex w-full max-w-[512px] flex-col gap-5 font-roboto">
          <div className="flex flex-col gap-1.5">
            <p className="text-lg font-medium text-[#0041ff]">Step 5</p>
            <h2 className="max-w-[397px] text-2xl font-medium leading-[1.5] text-[#1b263b] sm:text-[28px]">
              Download your professionally edited images.
            </h2>
          </div>

          <p className="text-base leading-[1.5] text-[#4c515b]">
            As soon as your photos are ready, we&apos;ll email you a link to
            download the files, all ready to go. It&apos;s that simple!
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
      </div>
    </motion.section>
  );
}
