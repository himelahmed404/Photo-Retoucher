"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/Asset/asset";

const steps = [
  {
    number: "01",
    icon: asset("/Images/Icons/process-upload.svg"),
    title: "Order your edits",
    description:
      "Upload your images, let us know what you need, and get a clear, budget-friendly price instantly",
  },
  {
    number: "02",
    icon: asset("/Images/Icons/process-edit-icon.png"),
    title: "Our experts edit your images",
    description:
      "Our professional designers carefully edit your images by hand with maximum precision",
  },
  {
    number: "03",
    icon: asset("/Images/Icons/process-clock.svg"),
    title: "Get your images back fast",
    description:
      "Receive polished, ready-to-use images quickly — with rush delivery available when you need it",
  },
];

function FlowNote({ step, label, description }) {
  return (
    <div className="relative z-10 w-[160px] shrink-0 rounded-2xl border border-black/25 bg-[#ededff] px-4 py-3.5 sm:w-[192px]">
      <p className="font-roboto text-sm font-medium leading-[1.2] text-[#1b263b] sm:text-base">
        <span className="mr-1">{step}.</span>
        {label}
      </p>
      <p className="mt-1 font-roboto text-xs leading-[1.2] font-light text-black/70 sm:text-sm">
        {description}
      </p>
    </div>
  );
}

function UploadCard() {
  return (
    <div className="relative z-10 h-[150px] w-[222px] shrink-0 overflow-hidden rounded-lg border border-black/25 bg-white">
      <div className="flex h-[35px] items-center gap-1.5 border-b border-black/10 px-5.5">
        <span className="size-2 rounded-full bg-[#0041ff]" />
        <span className="size-2 rounded-full bg-[#7093f8]" />
        <span className="size-2 rounded-full bg-[#bac9f2]" />
      </div>
      <div className="flex flex-col items-center gap-1.5 pt-5">
        <Image
          src={asset("/Images/Icons/process-upload.svg")}
          alt=""
          width={46}
          height={46}
          className="size-11.5"
          aria-hidden
        />
        <div className="relative h-1 w-[150px] overflow-hidden rounded-full bg-[#ececec]">
          <div className="absolute inset-y-0 left-0 w-[56%] rounded-full bg-[#0041ff]" />
        </div>
      </div>
    </div>
  );
}

function EditCard() {
  return (
    <div className="relative z-10 h-[150px] w-[222px] shrink-0 overflow-hidden rounded-lg border-2 border-white shadow-sm">
      <Image
        src={asset("/Images/Product/process-edit-preview.webp")}
        alt="Before and after editing example"
        fill
        className="object-cover"
        sizes="222px"
      />
    </div>
  );
}

function CompletedCard() {
  return (
    <div className="relative z-10 flex h-[150px] w-[222px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-black/25 bg-white">
      <Image
        src={asset("/Images/Icons/process-check-filled.svg")}
        alt=""
        width={50}
        height={50}
        className="size-[50px]"
        aria-hidden
      />
      <div className="h-1 w-[150px] rounded-full bg-[#0041ff]" />
      <p className="font-roboto text-base text-[#0041ff]">Completed</p>
    </div>
  );
}

function ProcessVisual() {
  return (
    <div className="relative flex w-full max-w-[447px] flex-col gap-16">
      {/*
        Dashed connectors from bordered rounded divs.
        Shape: left/right stem → bottom run → down into next row.
        Height = mid-card (75) + gap-16 (64) + lead-in (6) = 145.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[75px] -left-9 z-0 h-[145px] w-[min(268px,64%)]"
      >
        {/* Top-left entry — right edge sits on the upload card's left side */}
        <div className="absolute top-0 left-0 size-9 rounded-tl-[36px] border-t-2 border-l-2 border-dashed border-[#0041ff]" />
        {/* Left stem + bottom run */}
        <div className="absolute top-9 right-9 bottom-11 left-0 rounded-bl-[36px] border-b-2 border-l-2 border-dashed border-[#0041ff]" />
        {/* Bottom-right turn, then down into edit row */}
        <div className="absolute right-0 bottom-0 h-11 w-9 rounded-tr-[36px] border-t-2 border-r-2 border-dashed border-[#0041ff]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute top-[289px] -right-9 z-0 h-[145px] w-[min(288px,68%)]"
      >
        {/* Top-right entry — left edge sits on the edit card's right side */}
        <div className="absolute top-0 right-0 size-9 rounded-tr-[36px] border-t-2 border-r-2 border-dashed border-[#0041ff]" />
        {/* Right stem + bottom run */}
        <div className="absolute top-9 right-0 bottom-11 left-9 rounded-br-[36px] border-b-2 border-r-2 border-dashed border-[#0041ff]" />
        {/* Bottom-left turn, then down into completed row */}
        <div className="absolute bottom-0 left-0 h-11 w-9 rounded-tl-[36px] border-t-2 border-l-2 border-dashed border-[#0041ff]" />
      </div>

      <div className="relative z-10 flex items-center gap-3">
        <UploadCard />
        <FlowNote
          step={1}
          label="You Upload"
          description="Share your images and requirements."
        />
      </div>

      <div className="relative z-10 flex items-center justify-end gap-3">
        <FlowNote
          step={2}
          label="We Edit"
          description="Our experts refine every detail by hand."
        />
        <EditCard />
      </div>

      <div className="relative z-10 flex items-center gap-3">
        <CompletedCard />
        <FlowNote
          step={3}
          label="You receive"
          description="Download your finished images fast."
        />
      </div>
    </div>
  );
}

export default function DetailProcess() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white py-14 lg:py-20"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-4 sm:px-6 md:px-10 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:px-16 xl:gap-16 xl:px-[120px]">
        <div className="flex w-full max-w-[596px] flex-col gap-10">
          <div className="flex max-w-[340px] flex-col gap-5 font-roboto">
            <div className="flex flex-col gap-1.5">
              <span className="w-fit rounded-full px-2.5 py-2 text-xs tracking-wide text-[#0041ff]">
                OUR PROCESS
              </span>
              <h2 className="text-[36px] leading-[1.03] font-semibold text-[#1b263b] sm:text-[44px] lg:text-[57px]">
                How it <span className="text-[#0041ff]">Works</span>
              </h2>
            </div>
            <p className="text-lg leading-[1.5] text-[#1b263b] sm:text-xl">
              A simple, smooth process to get your images edited perfectly
            </p>
          </div>

          <div className="flex gap-6 sm:gap-10 lg:gap-[63px]">
            <div className="relative hidden flex-col items-center justify-between sm:flex">
              <div
                className="absolute  top-[30px] bottom-[30px] left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[#0041ff]"
                aria-hidden
              />
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="relative z-10 flex size-[60px] shrink-0 items-center justify-center rounded-full border border-black/25 bg-white"
                >
                  <span className="font-roboto text-[28px] font-medium text-[#0041ff]">
                    {step.number}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-1 flex-col gap-8 sm:gap-10">
              {steps.map((step, index) => (
                <div key={step.title} className="flex flex-col gap-5">
                  <div className="flex gap-4 sm:gap-5">
                    <div className="flex size-[52px] shrink-0 items-center justify-center rounded-full border border-black/25 bg-white sm:hidden">
                      <span className="font-roboto text-lg font-medium text-[#0041ff]">
                        {step.number}
                      </span>
                    </div>
                    <div className="flex size-[72px] shrink-0 items-center justify-center rounded-lg border border-black/25 bg-white sm:size-[87px]">
                      <Image
                        src={step.icon}
                        alt=""
                        width={46}
                        height={46}
                        className="size-9 object-contain sm:size-[46px]"
                        aria-hidden
                      />
                    </div>
                    <div className="min-w-0 flex-1 font-roboto">
                      <h3 className="text-base font-medium leading-[1.5] text-[#1b263b] sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.5] text-[#4c515b] sm:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 ? (
                    <div
                      className="hidden h-px w-full max-w-[469px] border-t border-dashed border-black/20 sm:block"
                      aria-hidden
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto hidden w-full max-w-[447px] shrink-0 lg:mx-0 lg:block">
          <ProcessVisual />
        </div>
      </div>
    </motion.section>
  );
}
