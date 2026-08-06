"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const contactItems = [
  {
    icon: Mail,
    label: "hello@pathedits.com",
    href: "mailto:hello@pathedits.com",
  },
  {
    icon: Phone,
    label: "US toll-free: (855) 737-0370",
    href: "tel:+18557370370",
  },
  {
    icon: Phone,
    label: "UK toll-free: +44 8081 960370",
    href: "tel:+448081960370",
  },
  {
    icon: MapPin,
    label: "heeeeeello@gamil.com",
    href: "mailto:heeeeeello@gamil.com",
  },
];

const fieldClassName =
  "w-full rounded border border-black/25 bg-[#f3f4f6] px-4 py-3 font-roboto text-sm text-[#1b263b] outline-none transition-colors placeholder:text-black/70 focus:border-[#0041ff] focus:bg-white";

function FieldLabel({ children, required = false }) {
  return (
    <label className="mb-2 block font-roboto text-base font-medium text-[#1b263b]">
      {children}
      {required ? <span className="text-[#cc2229]">*</span> : null}
    </label>
  );
}

export default function ContactInformation() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20 xl:px-[90px]">
        <div className="mx-auto flex max-w-[1259px] flex-col items-center gap-10 lg:flex-row lg:items-stretch lg:gap-12 xl:gap-[95px]">
          <div className="flex w-full max-w-[482px] flex-col">
            <div className="relative mx-auto aspect-[474/419] w-full max-w-[474px]">
              <Image
                src={asset("/Images/Illustration/contact-us-pana.png")}
                alt="Customer support agent ready to help with your project"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 474px"
                priority
              />
            </div>

            <div className="mt-auto rounded-xl bg-[#bac9f2] px-6 py-6 sm:px-6 sm:py-7">
              <ul className="flex flex-col gap-2.5 font-roboto">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="flex items-center gap-1.5 text-base leading-[1.205] text-black/70 transition-colors hover:text-[#1b263b]"
                      >
                        <Icon className="size-6 shrink-0 text-[#1b263b]" />
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="w-full flex-1 rounded bg-white lg:max-w-[704px]">
            <h2 className="font-roboto text-2xl font-medium text-[#1b263b]">
              Contact Information
            </h2>
            <div className="mt-5 h-px w-full bg-black/10" />

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-5 sm:gap-6"
            >
              <div>
                <FieldLabel required>Full Name</FieldLabel>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Enter your name"
                  className={fieldClassName}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <FieldLabel required>Phone Number</FieldLabel>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Enter your number"
                    className={fieldClassName}
                  />
                </div>
                <div>
                  <FieldLabel required>E-Mail</FieldLabel>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your e-mail"
                    className={fieldClassName}
                  />
                </div>
              </div>

              <div>
                <FieldLabel>Message</FieldLabel>
                <textarea
                  name="message"
                  rows={7}
                  placeholder="Your Message...."
                  className={`${fieldClassName} min-h-[180px] resize-y`}
                />
              </div>

              <Button
                type="submit"
                className="h-[51px] w-full gap-1.5 rounded bg-[#0041ff] text-base font-medium text-white hover:bg-[#0036d6]"
              >
                Send Message
                <ArrowRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
