import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import ServicesGrid from "@/components/landing/ServicesGrid";
import WhyChooseUs from "@/components/landing/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <ServicesGrid />
      <WhyChooseUs />
    </main>
  );
}
