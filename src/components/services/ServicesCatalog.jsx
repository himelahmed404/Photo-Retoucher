"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import ServiceListCard from "@/components/services/ServiceListCard";

/** Resolve before/after image paths from service slug / imageSlug. */
function getServiceImages(service) {
  const key = service.imageSlug || service.slug;

  if (key.startsWith("services-hero-")) {
    return {
      beforeSrc: `/Images/Product/${key}-before.webp`,
      afterSrc: `/Images/Product/${key}-after.webp`,
    };
  }

  return {
    beforeSrc: `/Images/Product/service-${key}-before.webp`,
    afterSrc: `/Images/Product/service-${key}-after.webp`,
  };
}

export default function ServicesCatalog() {
  const [data, setData] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      try {
        const res = await fetch("/data/data.json");
        if (!res.ok) throw new Error("Failed to load services data");
        const json = await res.json();
        if (!cancelled) {
          setData(json);
          setActiveCategory(json.categories?.[0] ?? "All");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong");
        }
      }
    }

    loadData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <section className="bg-white py-16">
        <p className="text-center text-[#4c515b]">{error}</p>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="bg-white py-16 lg:py-20">
        <p className="text-center text-[#4c515b]">Loading services…</p>
      </section>
    );
  }

  const { categories, services } = data;

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white py-14 lg:py-20"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 sm:px-6 md:px-10 lg:gap-12 lg:px-20">
        <div className="flex w-full max-w-[1286px] flex-col items-center gap-2.5 text-center font-roboto">
          <p className="text-base font-medium tracking-[3.2px] text-[#0041ff]">
            WE&rsquo;RE YOUR VIRTUAL
          </p>

          <h2 className="text-[32px] leading-[1.2] font-semibold text-[#1b263b] sm:text-[40px] lg:text-[48px]">
            All our <span className="text-[#0041ff]">photo-editing</span>{" "}
            services
          </h2>

          <p className="max-w-[900px] text-lg leading-[1.5] text-[#4c515b] sm:text-xl">
            From simple clipping paths to advanced photo retouching, we provide
            all the image solution you need.
          </p>

          <span
            className="mt-2 h-[5px] w-[50px] rounded-full bg-[#0041ff]"
            aria-hidden
          />
        </div>

        <div className="flex w-full max-w-[1273px] flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors sm:text-base ${
                  isActive
                    ? "bg-[#0041ff] text-white"
                    : "border border-[#0041ff] bg-white text-[#0041ff] hover:bg-[#0041ff]/5"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredServices.length === 0 ? (
          <p className="py-10 text-center text-[#4c515b]">
            No services in this category yet.
          </p>
        ) : (
          <div className="grid w-full max-w-[1280px] grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-6">
            {filteredServices.map((service) => {
              const images = getServiceImages(service);
              return (
                <ServiceListCard
                  key={service.slug}
                  title={service.title}
                  description={service.description}
                  price={service.price}
                  beforeSrc={images.beforeSrc}
                  afterSrc={images.afterSrc}
                  detailsHref={`/services/${service.slug}`}
                />
              );
            })}
          </div>
        )}
      </div>
    </motion.section>
  );
}
