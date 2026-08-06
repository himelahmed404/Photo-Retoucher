import Hero from "@/components/services/Hero";
import ServicesCatalog from "@/components/services/ServicesCatalog";
import FAQ from "@/components/shared/FAQ";
import PricingCalculator from "@/components/shared/PricingCalculator";
import Testimonials from "@/components/shared/Testimonials";

export const metadata = {
  title: "Our Services | Photo Retoucher",
  description:
    "Professional photo editing services — product photos, background removal, ecommerce editing, and image masking.",
};

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <Hero />
      <ServicesCatalog />
      <PricingCalculator/>
      <Testimonials/>
      <FAQ/>
    </main>
  );
}
