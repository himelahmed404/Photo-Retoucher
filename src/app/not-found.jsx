import NotFound from "@/components/shared/NotFound";

export const metadata = {
  title: "Page Not Found | Photo Retoucher",
  description:
    "The page you're looking for doesn't exist. Head back home or contact us for pixel-perfect photo edits.",
};

export default function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col">
      <NotFound />
    </main>
  );
}
