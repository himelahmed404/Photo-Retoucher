import Image from "next/image";
import Link from "next/link";

import { asset } from "@/Asset/asset";

export default function BenefitCard({
  title,
  description,
  iconSrc,
  staggered = false,
  link,
}) {
  return (
    <article
      className={`flex flex-col items-center gap-2.5 rounded-2xl bg-white p-6 font-roboto ${
        staggered ? "lg:mt-3" : ""
      }`}
    >
      <div className="relative size-[174px] shrink-0">
        <Image
          src={asset(iconSrc)}
          alt=""
          fill
          className="object-contain"
          sizes="174px"
        />
      </div>

      <div className="flex w-full max-w-[290px] flex-col gap-2.5">
        <div className="flex flex-col gap-[5px]">
          <h3 className="text-xl leading-[1.5] font-medium text-[#1b263b]">
            {title}
          </h3>
          {link ? (
            <p className="text-base leading-[1.5] text-[#4c515b]">
              {description}{" "}
              <Link
                href={link.href}
                className="text-[#0041ff] underline decoration-solid underline-offset-2"
              >
                {link.label}
              </Link>
            </p>
          ) : (
            <p className="text-base leading-[1.5] text-[#4c515b]">
              {description}
            </p>
          )}
        </div>

        <span
          className="h-[5px] w-[50px] rounded-full bg-[#0041ff]"
          aria-hidden
        />
      </div>
    </article>
  );
}
