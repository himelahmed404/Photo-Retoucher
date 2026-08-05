"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import BlogCard from "@/components/blog/BlogCard";
import blogsData from "../../../public/data/blogs.json";

const { categories, posts, postsPerPage } = blogsData;

export default function BlogList() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  const currentPage = Math.min(page, totalPages);

  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  );

  function handleCategoryChange(category) {
    setActiveCategory(category);
    setPage(1);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white py-12 lg:py-16"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-[81px]">
        <div className="flex w-full max-w-[1278px] flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium capitalize transition-colors sm:px-5 sm:text-lg sm:leading-7 ${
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

        {paginatedPosts.length === 0 ? (
          <p className="py-10 text-center font-roboto text-[#4c515b]">
            No posts in this category yet.
          </p>
        ) : (
          <div className="grid w-full max-w-[1278px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {paginatedPosts.map((post) => (
              <BlogCard
                key={post.slug}
                title={post.title}
                author={post.author}
                date={post.date}
                categoryLabel={post.categoryLabel}
                readTime={post.readTime}
                image={post.image}
                href={`/blog/${post.slug}`}
              />
            ))}
          </div>
        )}

        {filteredPosts.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-[45px] items-center justify-center gap-2 rounded border border-black/50 px-4 text-base font-medium text-[#1b263b] transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="size-4" />
              Preview
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => {
                const isActive = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`inline-flex h-[45px] min-w-[45px] items-center justify-center rounded border px-6 text-base font-medium transition-colors ${
                      isActive
                        ? "border-[#0041ff] bg-[#0041ff] text-white"
                        : "border-black/50 bg-white text-[#1b263b] hover:bg-black/5"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              },
            )}

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex h-[45px] items-center justify-center gap-1.5 rounded border border-black/50 bg-[#0041ff] px-4 text-base font-medium text-[#f0f0f0] transition-colors hover:bg-[#0036d6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        )}
      </div>
    </motion.section>
  );
}
