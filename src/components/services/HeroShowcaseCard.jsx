import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";

export default function HeroShowcaseCard({
  title,
  description,
  beforeSrc,
  afterSrc,
}) {
  return (
    <article className="flex w-full flex-col items-center gap-2.5 overflow-hidden rounded-xl border border-[#0041ff] bg-white p-4 font-roboto">
      <BeforeAfterSlider
        compact
        beforeSrc={beforeSrc}
        afterSrc={afterSrc}
        beforeAlt={`${title} before editing`}
        afterAlt={`${title} after editing`}
      />

      <div className="flex w-full max-w-[210px] flex-col items-center text-center leading-7">
        <h3 className="text-lg font-medium text-[#1b263b]">{title}</h3>
        <p className="text-sm text-black/70">{description}</p>
      </div>
    </article>
  );
}
