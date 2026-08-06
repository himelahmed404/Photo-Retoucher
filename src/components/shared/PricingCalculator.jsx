"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const services = [
  {
    value: "clipping-path",
    label: "Clipping Path",
    description: "Precise clipping paths for perfect product isolation.",
    price: 0.25,
  },
  {
    value: "background-removal",
    label: "Background Removal",
    description: "Clean background removal for e-commerce product photos.",
    price: 0.25,
  },
  {
    value: "image-masking",
    label: "Image Masking",
    description: "Complex masking for hair, fur, and fine details.",
    price: 0.35,
  },
];

const turnaroundOptions = [
  { id: "6h", label: "6 Hours", price: 0.2 },
  { id: "12h", label: "12 Hours", price: 0.18 },
  { id: "24h", label: "24 Hours", price: 0.15 },
];

const photoMarks = [1, 100, 200, 300, 500];

function StepBadge({ children }) {
  return (
    <span className="flex size-[30px] shrink-0 items-center justify-center rounded-[7px] bg-[#0041ff] font-roboto text-base font-semibold text-white">
      {children}
    </span>
  );
}

export default function PricingCalculator({ home }) {
  const [service, setService] = useState(services[0].value);
  const [turnaround, setTurnaround] = useState(turnaroundOptions[0].id);
  const [photoCount, setPhotoCount] = useState(200);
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

  const selectedService = services.find((item) => item.value === service);
  const selectedTurnaround = turnaroundOptions.find(
    (item) => item.id === turnaround,
  );

  const { discount, total } = useMemo(() => {
    const pricePerImage = selectedTurnaround?.price ?? 0.2;
    const sub = photoCount * pricePerImage;
    const disc = photoCount >= 200 ? sub * 0.1 : 0;
    return {
      discount: disc,
      total: sub - disc,
    };
  }, [photoCount, selectedTurnaround]);

  function adjustCount(delta) {
    setPhotoCount((count) => Math.min(500, Math.max(1, count + delta)));
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`relative overflow-hidden ${isHome ? "bg-[#f3f6fd]" : " bg-white"} py-16 lg:py-[100px]`}
    >
      {isHome && (
        <Image
        src={asset("/Images/BG/hero-curve-left.svg")}
        alt=""
        width={218}
        height={473}
        style={{ width: "auto" }}
        className="pointer-events-none absolute right-0 bottom-0 hidden h-[473px] w-auto -scale-x-100 -scale-y-100 lg:block"
        aria-hidden
      />
      )}

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-3.5 text-center font-roboto">
            <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
              PRICING CALLCUALTOR
            </p>

            <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
              Calculate Your
              <span className="text-[#0041ff]"> Editing Price</span>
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

          <div className="flex w-full flex-col gap-10 rounded-3xl border border-black/25 bg-white p-6 lg:flex-row lg:items-start lg:gap-10 lg:p-8">
            <div className="flex w-full flex-col gap-4 lg:max-w-[750px]">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5">
                  <StepBadge>1</StepBadge>
                  <span className="font-roboto text-base text-[#1b263b]">
                    Select Service
                  </span>
                </div>

                <div className="relative">
                  <select
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className="h-[55px] w-full appearance-none rounded-lg border border-black/60 bg-white px-6 font-roboto text-base text-[#1b263b] outline-none"
                  >
                    {services.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-6 size-5 -translate-y-1/2 text-[#1b263b]"
                    aria-hidden
                  />
                </div>

                <p className="font-roboto text-sm text-black/50">
                  {selectedService?.description}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-1.5">
                  <StepBadge>2</StepBadge>
                  <span className="font-roboto text-base text-[#1b263b]">
                    Select Turnaround Time
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {turnaroundOptions.map((option) => {
                    const selected = turnaround === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTurnaround(option.id)}
                        className={`relative flex h-[108px] flex-col items-center justify-center gap-[3px] rounded-lg border px-4 font-roboto ${
                          selected
                            ? "border-[#0041ff] bg-white"
                            : "border-black/70 bg-white"
                        }`}
                      >
                        {selected && (
                          <span className="absolute top-2 left-2 size-4 rounded-full border-[5px] border-[#0041ff] bg-white" />
                        )}
                        <span className="flex size-[35px] items-center justify-center rounded-full bg-[#d3e1ff] p-2.5">
                          <Image
                            src={asset("/Images/Icons/clock-power.svg")}
                            alt=""
                            width={15}
                            height={15}
                            className="size-[15px]"
                            aria-hidden
                          />
                        </span>
                        <span className="text-base font-medium text-[#1b263b]">
                          {option.label}
                        </span>
                        <span className="text-base text-[#4c515b]">
                          ${option.price.toFixed(2)}/Image
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5">
                  <StepBadge>3</StepBadge>
                  <span className="font-roboto text-base text-[#1b263b]">
                    Number of Photos
                  </span>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-[18px]">
                  <div className="relative flex h-[55px] w-full max-w-[237px] items-center justify-center rounded-lg border border-black/60 font-roboto">
                    <button
                      type="button"
                      onClick={() => adjustCount(-10)}
                      className="absolute left-3 text-[#1b263b]"
                      aria-label="Decrease photo count"
                    >
                      <Minus className="size-5" />
                    </button>
                    <span className="text-xl font-medium text-[#1b263b]">
                      {photoCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustCount(10)}
                      className="absolute right-3 text-[#1b263b]"
                      aria-label="Increase photo count"
                    >
                      <Plus className="size-5" />
                    </button>
                    <span
                      className="absolute top-0 left-10 h-full w-px bg-black/25"
                      aria-hidden
                    />
                    <span
                      className="absolute top-0 right-10 h-full w-px bg-black/25"
                      aria-hidden
                    />
                  </div>

                  <div className="flex-1">
                    <input
                      type="range"
                      min={1}
                      max={500}
                      value={photoCount}
                      onChange={(event) =>
                        setPhotoCount(Number(event.target.value))
                      }
                      className="h-[11px] w-full cursor-pointer appearance-none rounded-full bg-black/70 accent-[#0041ff]"
                    />
                    <div className="mt-1.5 flex justify-between font-roboto text-base font-medium text-[#1b263b]">
                      {photoMarks.map((mark) => (
                        <span key={mark}>{mark}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {photoCount >= 200 && (
                <div className="flex flex-col gap-3 rounded-lg border border-[#0041ff] bg-[#0041ff]/25 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex shrink-0 items-center justify-center rounded-full bg-[#d3e1ff] p-2.5">
                      <Image
                        src={asset("/Images/Icons/discount.svg")}
                        alt=""
                        width={24}
                        height={24}
                        className="size-6"
                        aria-hidden
                      />
                    </span>
                    <div className="font-roboto">
                      <p className="text-base font-medium text-[#1b263b]">
                        Bulk Discount Applied
                      </p>
                      <p className="text-base text-[#4c515b]">
                        Your are saving 10% on the base price of {photoCount}{" "}
                        images.
                      </p>
                    </div>
                  </div>
                  <span className="w-fit rounded-full bg-[#0041ff] px-2.5 py-2.5 font-roboto text-base font-medium text-white">
                    10% OFF
                  </span>
                </div>
              )}
            </div>

            <div className="w-full shrink-0 rounded-xl border border-[#0041ff] p-6 lg:w-[450px]">
              <div className="flex flex-col gap-6 font-roboto">
                <div>
                  <h3 className="text-xl font-medium text-[#1b263b]">
                    Your Estimate
                  </h3>
                  <p className="mt-1 text-base text-[#1b263b]">
                    Review your selections and total amount
                  </p>
                </div>

                <dl className="flex flex-col gap-2.5 text-base">
                  {[
                    ["Service", selectedService?.label],
                    ["Turnaround Time", selectedTurnaround?.label],
                    ["Number of Photos", `${photoCount} Images`],
                    [
                      "Price per Image",
                      `$${selectedTurnaround?.price.toFixed(2)}`,
                    ],
                    ["Discount", discount > 0 ? `-$${discount.toFixed(2)}` : "$0.00"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-end justify-between gap-4"
                    >
                      <dt
                        className={
                          label === "Discount"
                            ? "text-[#008404]/80"
                            : "text-[#4c515b]"
                        }
                      >
                        {label}
                      </dt>
                      <dd
                        className={`font-medium ${
                          label === "Discount"
                            ? "text-[#008404]"
                            : "text-[#1b263b]"
                        }`}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="h-px w-full bg-black/15" />

                <div className="flex items-end justify-between">
                  <span className="text-base text-[#1b263b]">Total Amount</span>
                  <span className="text-2xl font-medium text-[#0041ff]">
                    ${total.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Image
                    src={asset("/Images/Icons/secure-badge.svg")}
                    alt=""
                    width={12}
                    height={14}
                    style={{ width: "auto" }}
                    className="size-3 shrink-0"
                    aria-hidden
                  />
                  <p className="text-xs text-[#1b263b]">
                    Secure, reliable and 100% quality gurrentted.
                  </p>
                </div>

                <div className="flex flex-col gap-[15px]">
                  <Button
                    render={<Link href="/contact" />}
                    nativeButton={false}
                    className="h-[52px] w-full gap-2 rounded-lg bg-[#0041ff] text-base font-medium text-white hover:bg-[#0036d6]"
                  >
                    Get My Image Edit
                    <ArrowRight className="size-6" />
                  </Button>
                  <Button
                    render={<Link href="/contact" />}
                    nativeButton={false}
                    variant="outline"
                    className="h-[52px] w-full gap-2 rounded-lg border-[#0041ff] bg-transparent text-base font-medium text-[#0041ff] hover:bg-[#0041ff]/5"
                  >
                    Request Custom Quote
                    <ArrowRight className="size-6" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
