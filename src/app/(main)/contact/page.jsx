import Hero from "@/components/contact/Hero";
import ContactInformation from "@/components/contact/ContactInformation";
import PricingCalculator from "@/components/shared/PricingCalculator";
import FAQ from "@/components/shared/FAQ";

export const metadata = {
  title: "Contact Us | Photo Retoucher",
  description:
    "Need a quote, have a question, or want to discuss a project? Get professionally edited images in as little as 6 hours.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <Hero />
      <ContactInformation />
      <PricingCalculator />
      <FAQ />
    </main>
  );
}
