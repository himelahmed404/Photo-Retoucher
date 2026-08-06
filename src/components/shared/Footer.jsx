"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone, Shield } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asset } from "@/Asset/asset";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Blog", href: "/blog" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Clipping Path", href: "/services/clipping-path" },
  { label: "Images Masking", href: "/services/image-masking" },
  { label: "Photo Retouching", href: "/services/photo-retouching" },
  { label: "Ghost Mannequin", href: "/services/ghost-mannequin" },
  { label: "Color Correction", href: "/services/color-correction" },
  { label: "Drop Shadow", href: "/services/drop-shadow" },
  { label: "Image editing", href: "/services/image-editing" },
];

const resourceLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Credits", href: "/credits" },
  { label: "Help Center", href: "/help" },
  { label: "Affiliate Program", href: "/affiliate" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Help & Support", href: "/help" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    src: asset("/Images/Social/facebook.svg"),
  },
  {
    label: "Instagram",
    href: "#",
    src: asset("/Images/Social/instagram.svg"),
  },
  {
    label: "Pinterest",
    href: "#",
    src: asset("/Images/Social/pinterest.svg"),
  },
  {
    label: "LinkedIn",
    href: "#",
    src: asset("/Images/Social/linkedin.svg"),
  },
];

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

function FooterLink({ href, children, className = "" }) {
  return (
    <Link
      href={href}
      className={`text-base leading-[1.205] text-[#4c515b] transition-colors hover:text-[#1b263b] ${className}`}
    >
      {children}
    </Link>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div className="flex flex-col gap-4 font-roboto">
      <p className="text-xl font-medium leading-[1.205] text-[#1b263b]">
        {title}
      </p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterCta() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#23178b]">
      {/* Decorative blur graphics */}
      <Image
        src={asset("/Images/BG/cta-deco-left.png")}
        alt=""
        width={598}
        height={626}
        className="pointer-events-none absolute -top-28 -left-16 w-[280px] max-w-none opacity-90 sm:w-[340px] lg:-top-40 lg:-left-20 lg:w-[430px]"
        aria-hidden
      />
      <Image
        src={asset("/Images/BG/cta-deco-right.png")}
        alt=""
        width={509}
        height={484}
        className="pointer-events-none absolute -right-16 -bottom-24 w-[240px] max-w-none opacity-90 sm:w-[300px] lg:-right-20 lg:-bottom-32 lg:w-[430px]"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-center lg:gap-[74px] lg:px-12 lg:py-14 xl:px-[198px]">
        {/* Left copy */}
        <div className="flex w-full max-w-[451px] flex-col gap-3.5">
          <div className="relative mb-1 w-[111px]">
            <p className="origin-left -rotate-[7.25deg] font-risque text-base leading-[1.205] text-[#f7aa30]">
              Your best work.
              <br />
              Our Editing.
            </p>
            <Image
              src={asset("/Images/Illustration/cta-script-underline.svg")}
              alt=""
              width={101}
              height={15}
              className="mt-1 ml-2 w-[98px]"
              aria-hidden
            />
          </div>

          <h2 className="font-roboto text-[28px] font-semibold leading-[1.205] text-white sm:text-[32px] lg:text-[40px]">
            Ready to save time and scale your business?
          </h2>

          <p className="font-roboto text-base leading-[1.205] text-white">
            Join thousands of businesses that trust Path for high-quality image
            editing, every time.
          </p>
        </div>

        {/* Divider */}
        <div
          className="hidden h-[265px] w-px shrink-0 bg-white/40 lg:block"
          aria-hidden
        />
        <div className="h-px w-full bg-white/40 lg:hidden" aria-hidden />

        {/* Right CTA */}
        <div className="flex w-full max-w-[289px] flex-col gap-[15px]">
          <h3 className="font-roboto text-[28px] font-semibold leading-[1.205] text-white sm:text-[32px] lg:text-[40px]">
            Let&apos;s get started
          </h3>

          <p className="font-roboto text-base leading-[1.205] text-white">
            Upload your images and receive your first edit within 6 hours.
          </p>

          <Button
            render={<Link href="/get-started" />}
            nativeButton={false}
            className="mt-1 h-[52px] w-fit gap-2 rounded-lg bg-white px-5 text-base font-semibold text-[#0041ff] hover:bg-white/90"
          >
            Get Started Free
            <ArrowRight className="size-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative mt-auto w-full overflow-hidden bg-[#f3f6fd]"
    >
      {/* Decorative side curves */}
      <Image
        src={asset("/Images/BG/footer-curve-left.svg")}
        alt=""
        width={218}
        height={473}
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[280px] w-auto lg:block xl:h-[472px]"
        aria-hidden
      />
      <Image
        src={asset("/Images/BG/footer-curve-right.svg")}
        alt=""
        width={218}
        height={473}
        className="pointer-events-none absolute right-0 bottom-0 hidden h-[280px] w-auto -scale-x-100 lg:block xl:h-[472px]"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-12 px-4 py-12 sm:px-6 md:px-10 lg:gap-20 lg:px-20 lg:pt-[100px] lg:pb-10">
        <FooterCta />

        {/* Main columns */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14.5">
          {/* Brand */}
          <div className="flex max-w-[278px] flex-col gap-5">
            <Link
              href="/"
              className="relative h-[64px] w-[148px] shrink-0 sm:h-[80px] sm:w-[184px] lg:h-[94px] lg:w-[217px]"
            >
              <Image
                src={asset("/Images/logo.svg")}
                alt="Photo Retoucher"
                fill
                className="object-contain object-left"
              />
            </Link>

            <p className="font-roboto text-base leading-normal text-[#1b263b] sm:text-lg">
              Your virtual photo editing and design studio. Fast, reliable, and
              built for your success.
            </p>

            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="relative size-[38px] shrink-0 transition-opacity hover:opacity-70"
                >
                  <Image
                    src={social.src}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Vertical divider — desktop */}
          <div
            className="hidden h-[285px] w-px shrink-0 bg-[#1b263b]/15 lg:block"
            aria-hidden
          />

          {/* Link columns */}
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3 lg:flex lg:gap-16 xl:gap-20">
            <FooterColumn title="COMPANY">
              {companyLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="SERVICES">
              {serviceLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
              <Link
                href="/services"
                className="inline-flex items-center gap-0.5 text-base leading-[1.205] text-[#0041ff] transition-opacity hover:opacity-70"
              >
                View all services
                <ArrowRight className="size-3.5" />
              </Link>
            </FooterColumn>

            <FooterColumn title="RESOURCES">
              {resourceLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>
          </div>

          {/* Vertical divider — desktop */}
          <div
            className="hidden h-[285px] w-px shrink-0 bg-[#1b263b]/15 lg:block"
            aria-hidden
          />

          {/* Contact */}
          <div className="flex w-full max-w-[269px] flex-col gap-5 font-roboto">
            <FooterColumn title="CONTACT">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1.5 text-base leading-[1.205] text-[#4c515b] transition-colors hover:text-[#1b263b]"
                >
                  <item.icon
                    className="size-6 shrink-0 text-[#1b263b]"
                    strokeWidth={1.5}
                  />
                  <span className="break-all">{item.label}</span>
                </a>
              ))}
            </FooterColumn>

            <div className="flex items-center gap-2.5 rounded-lg border border-[#0041ff] bg-[#dcdcff] px-3.5 py-5">
              <div className="flex size-[45px] shrink-0 items-center justify-center rounded-full bg-white">
                <Shield className="size-8 text-[#0041ff]" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-base text-[#0041ff]">
                  100% Security Guaranteed
                </p>
                <p className="text-sm text-[#1b263b]">
                  Your images are safe with us.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4">
          <div className="h-px w-full bg-black/15" />

          <div className="flex flex-col gap-4 font-roboto text-base leading-[1.205] text-black/70 lg:flex-row lg:items-center lg:justify-between">
            <p>
              Path is a brand of Outsource Experts Ltd. © 2025 All rights
              reserved.
            </p>

            <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link, index) => (
                <span key={link.label} className="contents">
                  {index > 0 && (
                    <span
                      className="hidden h-5 w-px bg-black/20 sm:block"
                      aria-hidden
                    />
                  )}
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#1b263b]"
                  >
                    {link.label}
                  </Link>
                </span>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
