"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import FaqItem from "@/components/shared/FaqItem";
import { asset } from "@/Asset/asset";

const faqs = [
  {
    question: "How can I claim my business?",
    answer:
      "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
    defaultOpen: true,
  },
  {
    question: "Can I customize my subscription package?",
    answer:
      "Absolutely. We offer flexible plans that can be tailored to your volume, turnaround needs, and editing complexity.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "Our support team is available 24/7 via email, phone, and live chat. Visit the contact page to reach us directly.",
  },
  {
    question: "What file formats do you accept?",
    answer:
      "We accept JPG, PNG, TIFF, PSD, and RAW files. Deliverables can be returned in the format you need for web, print, or marketplace listings.",
  },
  {
    question: "How fast is your turnaround time?",
    answer:
      "Standard turnaround is 6–24 hours depending on complexity. Rush delivery is available for urgent projects.",
  },
];

export default function FAQ({ home }) {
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
      className={`relative overflow-hidden ${!isHome ? "bg-white" : "bg-[#f3f6fd]"} py-16 lg:py-24`}
    >
      {isHome && (
        <Image
          src={asset("/Images/BG/hero-curve-left.svg")}
          alt=""
          width={218}
          height={472}
          className="pointer-events-none absolute bottom-0 left-0 hidden h-[472px] w-auto lg:block"
          aria-hidden
        />
      )}

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1278px] flex-col gap-10 lg:flex-row lg:items-start lg:gap-[39px]">
          <div className="flex w-full max-w-[541px] flex-col gap-[38px] font-roboto">
            <div className="flex flex-col gap-3.5">
              <p className="text-base font-medium tracking-[3.2px] text-[#0041ff] uppercase">
                Frequently Asked Question
              </p>

              <Image
                src={asset("/Images/Illustration/faq-deco.svg")}
                alt=""
                width={89}
                height={84}
                className="h-[84px] w-[89px]"
                aria-hidden
              />

              <h2 className="text-[32px] leading-[1.205] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
                Read our FAQ&rsquo;s for
                <br />
                <span className="text-[#0041ff]">Clarification</span>
              </h2>

              <p className="max-w-[464px] text-lg leading-[1.205] text-[#4c515b] sm:text-xl">
                Professional photo editing services for e-commerce, product,
                apparel, headshot, and portrait photography.
              </p>

              <span
                className="h-[5px] w-[50px] rounded-full bg-[#0041ff]"
                aria-hidden
              />
            </div>

            <div className="flex max-w-[343px] items-start gap-5 rounded-lg border border-[#0041ff] bg-[#0041ff]/25 p-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-white">
                <Image
                  src={asset("/Images/Icons/faq-security.svg")}
                  alt=""
                  width={46}
                  height={46}
                  className="size-[45px]"
                  aria-hidden
                />
              </div>
              <div className="font-roboto">
                <p className="text-lg font-semibold text-[#1b263b]">
                  Still have question?
                </p>
                <p className="mt-1 text-sm text-black/70">
                  Our support team is here to help you.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-0.5 text-base text-[#0041ff] hover:underline"
                >
                  Contact us
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-4 lg:max-w-[698px]">
            {faqs.map((item) => (
              <FaqItem key={item.question} {...item} />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
