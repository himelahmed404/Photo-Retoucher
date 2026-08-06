import Hero from "@/components/privacy/Hero";
import PolicyContent from "@/components/privacy/PolicyContent";

export const metadata = {
  title: "Privacy Policy | Photo Retoucher",
  description:
    "We are committed to protecting your privacy and handling your data with transparency, security, and care.",
};

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <Hero />
      <PolicyContent />
    </main>
  );
}
