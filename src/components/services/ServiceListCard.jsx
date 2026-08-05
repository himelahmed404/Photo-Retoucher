import Link from "next/link";
import { ArrowRight } from "lucide-react";

import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";
import { Button } from "@/components/ui/button";

export default function ServiceListCard({
  title,
  description,
  price,
  beforeSrc,
  afterSrc,
  detailsHref = "#",
}) {
  return (
    <article className="flex flex-col gap-4 overflow-hidden rounded-xl border border-black/10 bg-white p-4 font-roboto sm:flex-row sm:items-center sm:gap-5">
      <div className="w-full shrink-0 sm:w-[45%] sm:max-w-[288px]">
        <BeforeAfterSlider
          compact
          beforeSrc={beforeSrc}
          afterSrc={afterSrc}
          beforeAlt={`${title} before editing`}
          afterAlt={`${title} after editing`}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <h3 className="text-lg leading-[1.5] font-medium text-[#1b263b] sm:text-[19px]">
          {title}
        </h3>

        <p className="text-sm leading-[1.5] text-[#4c515b]">{description}</p>

        <p className="text-sm font-medium text-[#0041ff]">{price}</p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            className="h-9 gap-1.5 rounded-lg bg-[#0041ff] px-3.5 text-xs font-semibold text-white hover:bg-[#0036d6] sm:text-[13px]"
          >
            Get My Image Edit
            <ArrowRight className="size-4" />
          </Button>

          <Button
            render={<Link href={detailsHref} />}
            nativeButton={false}
            variant="outline"
            className="h-9 gap-1.5 rounded-lg border-[#0041ff] bg-transparent px-3.5 text-xs font-semibold text-[#0041ff] hover:bg-[#0041ff]/5 hover:text-[#0041ff] sm:text-[13px]"
          >
            View Details
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
