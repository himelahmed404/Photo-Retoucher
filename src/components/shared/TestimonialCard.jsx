import Image from "next/image";
import { asset } from "@/Asset/asset";

export default function TestimonialCard({
  company,
  website,
  quote,
  reviewerName,
  reviewerRole,
  companyLogo,
  reviewerAvatar,
}) {
  return (
    <article
      className="relative h-[363px] w-full max-w-[355px] overflow-hidden rounded-[19px] bg-white shadow-[3px_3px_6px_rgba(174,174,174,0.25)]"
    >
      <div className="absolute top-0 left-0 h-[104px] w-full bg-[#205cd4]/10">
        <div className="flex items-center gap-[13px] px-4 pt-[22px]">
          <div className="relative size-[65px] shrink-0">
            <Image
              src={companyLogo}
              alt=""
              fill
              className="object-cover"
              sizes="65px"
            />
          </div>
          <div className="min-w-0 font-roboto">
            <p className="text-lg leading-[1.1] font-medium text-[#1b263b]">
              {company}
            </p>
            <div className="mt-2.5 flex items-end gap-1">
              <Image
                src={asset("/Images/Icons/web.svg")}
                alt=""
                width={15}
                height={15}
                className="size-[15px] shrink-0"
                aria-hidden
              />
              <span className="font-sans text-[13px] leading-normal text-[#1b263b]">
                {website}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-[120px] left-4 flex w-[calc(100%-32px)] max-w-[323px] flex-col gap-6">
        <p className="font-roboto text-sm leading-[1.8] text-[#1b263b]">
          {quote}
        </p>

        <div className="flex items-center gap-[5px]">
          <div className="relative size-[71px] shrink-0 overflow-hidden rounded-full">
            <Image
              src={reviewerAvatar}
              alt=""
              fill
              className="object-cover"
              sizes="71px"
            />
          </div>
          <div className="font-roboto">
            <p className="text-xl font-medium leading-normal text-[#1b263b]">
              {reviewerName}
            </p>
            <p className="text-base leading-normal text-black/70">
              {reviewerRole}
            </p>
            <Image
              src={asset("/Images/Illustration/stars-5.svg")}
              alt="5 out of 5 stars"
              width={97}
              height={19}
              className="mt-1 h-[19px] w-[97px]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
