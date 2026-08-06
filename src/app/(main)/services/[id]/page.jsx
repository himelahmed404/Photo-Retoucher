import { notFound } from "next/navigation";

import DetailGallery from "@/components/services/DetailGallery";
import DetailHero from "@/components/services/DetailHero";
import DetailProcess from "@/components/services/DetailProcess";
import servicesData from "../../../../public/data/data.json";
import PricingCalculator from "@/components/shared/PricingCalculator";
import PerfectForEveryone from "@/components/shared/PerfectForEveryone";
import Testimonials from "@/components/shared/Testimonials";
import FAQ from "@/components/shared/FAQ";

export function generateStaticParams() {
  return servicesData.services.map((service) => ({
    id: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const service = servicesData.services.find((item) => item.slug === id);

  if (!service) {
    return { title: "Service Not Found | Photo Retoucher" };
  }

  return {
    title: `${service.title} | Photo Retoucher`,
    description: service.heroDescription || service.description,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { id } = await params;
  const service = servicesData.services.find((item) => item.slug === id);

  if (!service) notFound();

  return (
    <main className="flex-1">
      <DetailHero service={service} />
      <DetailGallery items={service.gallery} />
      <DetailProcess />
      <PricingCalculator/>
      <PerfectForEveryone/>
      <Testimonials/>
      <FAQ/>
    </main>
  );
}
