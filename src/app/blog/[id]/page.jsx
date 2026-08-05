import { notFound } from "next/navigation";

import DetailContent from "@/components/blog/DetailContent";
import DetailHero from "@/components/blog/DetailHero";
import RelatedPosts from "@/components/blog/RelatedPosts";
import blogsData from "../../../../public/data/blogs.json";

export function generateStaticParams() {
  return blogsData.posts.map((post) => ({
    id: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = blogsData.posts.find((item) => item.slug === id);

  if (!post) {
    return { title: "Blog Not Found | Photo Retoucher" };
  }

  return {
    title: `${blogsData.details.title} | Photo Retoucher`,
    description: blogsData.details.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { id } = await params;
  const post = blogsData.posts.find((item) => item.slug === id);

  if (!post) notFound();

  const relatedPosts = blogsData.posts
    .filter((item) => item.slug !== id)
    .slice(0, 3);

  return (
    <main className="flex-1">
      <DetailHero details={blogsData.details} />
      <DetailContent details={blogsData.details} />
      <RelatedPosts posts={relatedPosts} />
    </main>
  );
}
