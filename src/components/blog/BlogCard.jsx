import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User } from "lucide-react";

import { asset } from "@/Asset/asset";

export default function BlogCard({
  title,
  author,
  date,
  categoryLabel,
  readTime,
  image,
  href = "#",
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-[#f3f4f6] font-roboto">
      <Link href={href} className="relative block aspect-405/228 w-full shrink-0 overflow-hidden rounded-t-lg">
        <Image
          src={asset(image)}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 405px"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase text-[#1b263b]">
          <span>by {author}</span>
          <span className="h-3 w-px bg-[#1b263b]/40" aria-hidden />
          <span>{date}</span>
        </div>

        <h3 className="text-base leading-[1.285] font-medium text-[#1b263b]">
          <Link href={href} className="transition-colors hover:text-[#0041ff]">
            {title}
          </Link>
        </h3>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase">
            <span className="text-[#0041ff]">{categoryLabel}</span>
            <span className="h-3 w-px bg-[#1b263b]/40" aria-hidden />
            <span className="flex items-center gap-1.5 text-[#1b263b]">
              <User className="size-3.5 shrink-0" aria-hidden />
              {readTime} read
            </span>
          </div>

          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0041ff] transition-colors hover:text-[#0036d6]"
          >
            Learn more
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
