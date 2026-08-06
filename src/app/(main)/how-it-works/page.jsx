import Hero from "@/components/how-it-works/Hero";
import Step1 from "@/components/how-it-works/Step1";
import Step2 from "@/components/how-it-works/Step2";
import Step3 from "@/components/how-it-works/Step3";
import Step4 from "@/components/how-it-works/Step4";
import Step5 from "@/components/how-it-works/Step5";
import OurServices from "@/components/how-it-works/OurServices";
import PerfectForEveryone from "@/components/shared/PerfectForEveryone";
import PricingCalculator from "@/components/shared/PricingCalculator";
import Testimonials from "@/components/shared/Testimonials";
import FAQ from "@/components/shared/FAQ";

export const metadata = {
  title: "How It Works | Photo Retoucher",
  description:
    "Here's how we make it easy to get fast, affordable product photo edits — all done by hand by pro designers.",
};

export default function HowItWorksPage() {
  return (
    <main className="flex-1">
      <Hero />
      <Step1 />
      <Step2 />
      <Step3 />
      <Step4 />
      <Step5 />
      <PerfectForEveryone />
      <OurServices />
      <PricingCalculator/>
      <Testimonials/>
      <FAQ/>
    </main>
  );
}
