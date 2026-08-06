"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import TestimonialCard from "@/components/shared/TestimonialCard";
import { asset } from "@/Asset/asset";

const testimonials = [
  {
    company: "Dutch Design Studio",
    website: "www.company.com",
    quote:
      "Dutch Design Studio has been a game-changer for our business! Claiming our profile was simple, boosted our online presence significantly. The platform makes managing customer reviews, plus the subscription options provide great value.",
    reviewerName: "John Jack",
    reviewerRole: "CEO",
    companyLogo: asset("/Images/Clients/testimonial-company.png"),
    reviewerAvatar: asset("/Images/Clients/testimonial-reviewer.png"),
  },
  {
    company: "Dutch Design Studio",
    website: "www.company.com",
    quote:
      "Dutch Design Studio has been a game-changer for our business! Claiming our profile was simple, boosted our online presence significantly. The platform makes managing customer reviews, plus the subscription options provide great value.",
    reviewerName: "John Jack",
    reviewerRole: "CEO",
    companyLogo: asset("/Images/Clients/testimonial-company.png"),
    reviewerAvatar: asset("/Images/Clients/testimonial-reviewer.png"),
  },
  {
    company: "Dutch Design Studio",
    website: "www.company.com",
    quote:
      "Dutch Design Studio has been a game-changer for our business! Claiming our profile was simple, boosted our online presence significantly. The platform makes managing customer reviews, plus the subscription options provide great value.",
    reviewerName: "John Jack",
    reviewerRole: "CEO",
    companyLogo: asset("/Images/Clients/testimonial-company.png"),
    reviewerAvatar: asset("/Images/Clients/testimonial-reviewer.png"),
  },
];



export default function Testimonials({ home }) {
  const [activeSlide, setActiveSlide] = useState(0);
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
      className={`relative overflow-hidden ${isHome ? "bg-[#f3f6fd]" : "bg-white"} py-16 lg:py-[100px]`}
    >
      {
        isHome && (
          <Image
            src={asset("/Images/BG/hero-curve-left.svg")}
            alt=""
            width={218}
            height={472}
            className="pointer-events-none absolute right-0 bottom-0 hidden h-[472px] w-auto -scale-x-100 -scale-y-100 lg:block"
            aria-hidden
          />
        )
      }

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="relative mx-auto max-w-[1280px] pb-6">
          {/* Gradient header band only — cards sit below and overlap */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[220px] rounded-2xl bg-linear-[142deg,#23178b_4%,#205cd4_124%] sm:h-[260px] lg:h-[295px]"
            aria-hidden
          />

          <div className="relative px-4 pt-9 sm:px-8 lg:px-[45px]">
            <p className="font-roboto text-base font-medium tracking-[3.2px] text-white uppercase">
              Testimonial
            </p>

            <div className="mt-2.5 flex flex-col items-center gap-11">
              <div className="flex w-full flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between">
                <h2 className="font-roboto text-[40px] leading-[64px] font-bold tracking-[2px] sm:text-[48px]">
                  Business
                  <br />
                  Review
                </h2>
                <p className="max-w-[512px] font-roboto text-lg leading-8 sm:text-xl lg:text-right lg:text-[20px] lg:leading-8">
                  Explore customer reviews to understand business reputations,
                  with insights on customer satisfaction, reliability, and service
                  quality for better decision-making.
                </p>
              </div>

              <div className="flex w-full max-w-[1130px] flex-col items-center gap-6">
                <div className="grid w-full grid-cols-1 justify-items-center gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-[32px]">
                  {testimonials.map((item, index) => (
                    <div
                      key={index}
                      className={
                        index === activeSlide ? "block w-full max-w-[355px]" : "hidden w-full max-w-[355px] xl:block"
                      }
                    >
                      <TestimonialCard {...item} />
                    </div>
                  ))}
                </div>

                <div
                  className="flex items-center gap-4 xl:hidden"
                  aria-label="Testimonial slides"
                >
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Go to testimonial ${index + 1}`}
                      className={
                        index === activeSlide
                          ? "h-[19px] w-[46px] rounded-full bg-[#0041ff]"
                          : "size-[19px] rounded-full bg-[#d0d5dd]"
                      }
                    />
                  ))}
                </div>

                <Image
                  src={asset("/Images/Illustration/testimonial-dots.svg")}
                  alt=""
                  width={150}
                  height={19}
                  className="hidden h-[19px] w-[150px] xl:block"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
