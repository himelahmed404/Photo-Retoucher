"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Share2 } from "lucide-react";

import { asset } from "@/Asset/asset";

export default function DetailContent({ details }) {
  const {
    heroImage,
    infographic,
    infographicAlt,
    toc,
    intro,
    sections,
    tags,
  } = details;

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title: details.title, url });
        return;
      } catch {
        /* user cancelled or share failed — fall through to clipboard */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white py-12 lg:py-16"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 sm:px-6 md:px-10 lg:flex-row lg:items-start lg:gap-[38px] lg:px-20 xl:px-[127px]">
        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:sticky lg:top-28 lg:w-[251px]">
          <div className="overflow-hidden rounded-lg border border-[#e9e6ef] bg-white shadow-[10px_22px_30px_rgba(43,27,154,0.06)]">
            <div className="border-b border-[#e9e6ef] px-4 py-4">
              <p className="font-roboto text-sm font-bold tracking-[0.64px] text-[#0041ff] uppercase">
                In this article
              </p>
            </div>

            <nav
              aria-label="Article sections"
              className="max-h-[348px] overflow-y-auto"
            >
              <ul>
                {toc.map((item) => (
                  <li
                    key={item.id}
                    className="border-b border-[#e9e6ef] last:border-b-0"
                  >
                    <a
                      href={`#${item.id}`}
                      className="block px-2 py-2 pr-4 font-roboto text-sm leading-6 text-[#1b263b] transition-colors hover:text-[#0041ff]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="mt-4 inline-flex items-center gap-2.5 font-roboto text-[13px] font-bold tracking-[1.26px] text-[#0041ff] uppercase transition-opacity hover:opacity-80"
          >
            <Share2 className="size-4 shrink-0" />
            <span className="relative pb-1.5 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[3px] after:bg-linear-to-r after:from-[#a0d8f7] after:to-[#e2deff] after:opacity-50">
              Share this article
            </span>
          </button>
        </aside>

        {/* Main article */}
        <article className="min-w-0 flex-1 font-roboto">
          <div className="relative aspect-1256/600 w-full overflow-hidden">
            <Image
              src={asset(heroImage)}
              alt={details.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
            />
          </div>

          <div className="mt-10 flex flex-col">
            <p className="pt-6 pb-5 text-lg leading-8 text-[#4c515b] sm:text-xl sm:leading-10">
              {intro}
            </p>

            {sections.map((section) => (
              <div key={section.id} id={section.id} className="scroll-mt-28">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${section.id}-${index}`}
                    className="pt-6 text-lg leading-8 text-[#4c515b] sm:text-xl sm:leading-10"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.showInfographic && (
                  <div className="mt-6 flex justify-center">
                    <div className="relative aspect-837/598 w-full max-w-[837px] overflow-hidden rounded-[19px]">
                      <Image
                        src={asset(infographic)}
                        alt={infographicAlt}
                        fill
                        className="object-contain"
                        sizes="(max-width: 1024px) 100vw, 837px"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="mt-10 flex flex-wrap gap-2.5 pb-2.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex h-[39px] items-center justify-center rounded-lg border border-[#0041ff] px-3 text-sm text-[#0041ff] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </motion.section>
  );
}
