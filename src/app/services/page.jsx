import Hero from "@/components/services/Hero";
import ServicesCatalog from "@/components/services/ServicesCatalog";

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
    </main>
  );
}
