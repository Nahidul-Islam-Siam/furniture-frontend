"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useGetCategoriesQuery } from "@/redux/service/categoryApi";

export const FeaturedCategories = () => {
  const { data: categoriesRes, isLoading } = useGetCategoriesQuery();
  const dbCategories = (categoriesRes?.data || []).filter(
    (c: any) => c.isActive !== false && !c.parentCategory
  );

  const displayCategories = dbCategories.map((c: any) => ({
    name: c.name,
    slug: c.slug,
    image: c.image || "/images/image.png",
    count: c.description || "Explore Collection",
  }));

  if (isLoading) {
    return (
      <section id="featured-collections" className="w-full bg-white overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square w-full bg-neutral-100 animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  if (displayCategories.length === 0) {
    return (
      <section id="featured-collections" className="w-full bg-white py-10 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors"
          >
            Explore All Collections
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="featured-collections" className="w-full bg-white py-10 sm:py-14 border-b border-neutral-100 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6 sm:mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
              Collections
            </p>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-neutral-900 tracking-tight mt-0.5">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-xs sm:text-sm font-semibold text-neutral-700 hover:text-black transition-colors"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {displayCategories.map((cat, index) => (
            <motion.div
              key={cat.slug || cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.05, 0.3),
                ease: [0.26, 0.54, 0.32, 1],
              }}
            >
              <Link
                href={`/collections/${cat.slug}`}
                className="group relative aspect-[4/3] w-full rounded-xl sm:rounded-2xl overflow-hidden block bg-neutral-100 border border-neutral-200/70 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Category Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/90" />

                {/* Clean Title at bottom-left */}
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-left text-white z-10">
                  <h3 className="font-heading font-bold text-sm sm:text-base tracking-tight leading-snug line-clamp-2">
                    <span className="skrim-underline pb-0.5">{cat.name}</span>
                  </h3>
                  <p className="text-[11px] text-neutral-300 opacity-0 group-hover:opacity-100 transition-all duration-300 mt-0.5 font-sans line-clamp-1">
                    {cat.count}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
