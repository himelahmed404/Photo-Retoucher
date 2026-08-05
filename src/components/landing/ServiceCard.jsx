import Link from "next/link";
import { ArrowRight } from "lucide-react";

import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";

export default function ServiceCard({
  title,
  description,
  href,
  beforeSrc,
  afterSrc,
}) {
  return (
    <article className="flex flex-col gap-3 overflow-hidden rounded-[14px] border border-black/25 bg-white p-3.5 font-roboto">
      <BeforeAfterSlider
        compact
        beforeSrc={beforeSrc}
        afterSrc={afterSrc}
        beforeAlt={`${title} before editing`}
        afterAlt={`${title} after editing`}
      />

      <div className="flex flex-col gap-1.5">
        <h3 className="text-xl leading-[1.5] font-medium text-[#1b263b]">
          {title}
        </h3>
        <p className="text-base leading-[1.5] text-[#4c515b]">{description}</p>
      </div>

      <Link
        href={href}
        className="mt-auto inline-flex w-fit items-center gap-0.5 text-base text-[#0041ff] hover:underline"
      >
        Learn More
        <ArrowRight className="size-[18px]" />
      </Link>
    </article>
  );
}
