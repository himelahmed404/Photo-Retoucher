import Hero from "@/components/blog/Hero";
import BlogList from "@/components/blog/BlogList";

export const metadata = {
  title: "Blog | Photo Retoucher",
  description:
    "Expert guides, editing techniques, ecommerce tips, and industry insights to help you create images that sell.",
};

export default function BlogPage() {
  return (
    <main className="flex-1">
      <Hero />
      <BlogList />
    </main>
  );
}
