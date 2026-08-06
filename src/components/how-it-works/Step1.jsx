"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/Asset/asset";

const fileTypes = ["JPG (Preferred)", "PNG", "PSD", "DNG", "PDF", "RAW"];

const thumbs = [
  asset("/Images/Product/how-it-works/step1-thumb-1.png"),
  asset("/Images/Product/how-it-works/step1-thumb-2.png"),
  asset("/Images/Product/how-it-works/step1-thumb-3.png"),
  asset("/Images/Product/how-it-works/step1-thumb-4.png"),
  asset("/Images/Product/how-it-works/step1-thumb-5.png"),
];

const perks = ["Bulk Upload", "Secure & Safe", "All file formats supports"];

export default function Step1() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
      className="bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 sm:px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-20 lg:py-16 xl:px-[87px]">
        {/* Left — upload mockup */}
        <div className="flex w-full max-w-[714px] flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
          {/* File type pills */}
          <div className="flex w-full flex-row flex-wrap justify-center gap-2 sm:w-[121px] sm:flex-col sm:gap-[21px]">
            {fileTypes.map((type) => (
              <span
                key={type}
                className="rounded-xl border border-[#0041ff] bg-white px-2.5 py-3 text-center font-roboto text-sm text-[#1b263b] sm:text-base"
              >
                {type}
              </span>
            ))}
          </div>

          {/* Upload card */}
          <div className="w-full max-w-[569px] rounded-2xl border border-[#0041ff] bg-white p-4 shadow-[3px_3px_6px_0_rgba(0,65,255,0.25)]">
            {/* Drop zone — click opens file picker */}
            <label className="flex cursor-pointer flex-col items-center gap-5 rounded-xl border border-dashed border-[#0041ff] px-4 py-10 sm:py-14">
              <input
                type="file"
                accept=".jpeg,.jpg,.png,.psd,.raw,.dng,.pdf"
                multiple
                className="sr-only"
              />

              <div className="flex size-[72px] items-center justify-center rounded-full bg-white sm:size-[88px]">
                <Image
                  src={asset("/Images/Icons/upload-cloud.svg")}
                  alt=""
                  width={40}
                  height={36}
                  className="h-9 w-10"
                  aria-hidden
                />
              </div>

              <div className="flex flex-col items-center gap-1 text-center font-roboto">
                <p className="text-lg font-medium text-[#1b263b] sm:text-2xl">
                  Drag &amp; drop your images here
                </p>
                <p className="text-lg font-medium sm:text-2xl">
                  <span className="text-[#1b263b]">or </span>
                  <span className="text-[#0041ff]">Browse file</span>
                </p>
                <p className="text-sm text-black/70 sm:text-base">
                  Support .jpeg, .png, .PSD, .RAW
                </p>
              </div>
            </label>

            {/* Progress */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-roboto text-sm text-[#1b263b] sm:text-base">
              <span>254 images</span>
              <div className="flex items-center gap-3 sm:gap-5">
                <span>254MB</span>
                <div className="relative h-[17px] w-[160px] overflow-hidden rounded-full bg-[#0041ff]/10 sm:w-[242px]">
                  <div className="absolute inset-y-0 left-0 w-[48%] rounded-full bg-[#0041ff]" />
                  <span className="absolute top-1/2 left-2.5 -translate-y-1/2 text-[10px] text-white">
                    Uploading....
                  </span>
                  <span className="absolute top-1/2 right-2 -translate-y-1/2 text-xs text-[#0041ff]">
                    57%
                  </span>
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="mt-2.5 flex gap-2 overflow-x-auto">
              {thumbs.map((src) => (
                <div
                  key={src}
                  className="relative size-[72px] shrink-0 overflow-hidden rounded-lg sm:size-[97px]"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="97px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — copy */}
        <div className="flex w-full max-w-[512px] flex-col gap-5 font-roboto">
          <div className="flex flex-col gap-1.5">
            <p className="text-lg font-medium text-[#0041ff]">Step 1</p>
            <h2 className="max-w-[397px] text-2xl font-medium leading-[1.5] text-[#1b263b] sm:text-[28px]">
              Select a service and upload your images.
            </h2>
          </div>

          <p className="text-base leading-[1.5] text-[#4c515b]">
            When you start a new order, we&apos;ll use your service selections
            and images to give you an accurate price for your order—without
            having to wait for a quote.
            <br />
            <br />
            Everything is secure and encrypted. You can upload any of these file
            types:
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
