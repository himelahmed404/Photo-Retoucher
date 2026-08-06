import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import ServicesGrid from "@/components/landing/ServicesGrid";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Testimonials from "@/components/shared/Testimonials";
import PerfectForEveryone from "@/components/shared/PerfectForEveryone";
import FAQ from "@/components/shared/FAQ";
import PricingCalculator from "@/components/shared/PricingCalculator";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <ServicesGrid />
      <WhyChooseUs />
      <Testimonials home={true} />
      <PerfectForEveryone home={true} />
      <PricingCalculator home={true} />
      <FAQ home={true} />
    </main>
  );
}
