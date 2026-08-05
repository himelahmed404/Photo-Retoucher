"use client";

import { motion } from "framer-motion";

import BlogCard from "@/components/blog/BlogCard";

export default function RelatedPosts({ posts }) {
  if (!posts?.length) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white pb-16 lg:pb-20"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-20">
        <h2 className="font-roboto text-2xl font-medium capitalize text-[#1b263b] sm:text-[28px]">
          You Might Also Like
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {posts.map((post) => (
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
      </div>
    </motion.section>
  );
}
