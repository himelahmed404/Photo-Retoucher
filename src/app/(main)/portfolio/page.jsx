import Hero from "@/components/portfolio/Hero";
import WereVirtual from "@/components/portfolio/WereVirtual";
import FAQ from "@/components/shared/FAQ";
import PricingCalculator from "@/components/shared/PricingCalculator";

export const metadata = {
  title: "Portfolio | Photo Retoucher",
  description:
    "Explore a selection of real projects completed by our team. From clipping path to advanced retouching, every edit is crafted with precision, consistency, and attention to detail.",
};

export default function PortfolioPage() {
  return (
    <main className="flex-1">
      <Hero />
      <WereVirtual />
      <PricingCalculator/>
      <FAQ/>
    </main>
  );
}
