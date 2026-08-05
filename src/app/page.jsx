import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import ServicesGrid from "@/components/landing/ServicesGrid";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <ServicesGrid />
    </main>
  );
}
