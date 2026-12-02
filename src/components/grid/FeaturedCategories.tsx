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
    <section id="featured-collections" className="w-full bg-white overflow-hidden">
      <div
        className={`grid grid-cols-2 ${
          displayCategories.length === 3
            ? "md:grid-cols-3"
            : displayCategories.length >= 5
            ? "md:grid-cols-5"
            : "md:grid-cols-4"
        } gap-0`}
      >
        {displayCategories.map((cat, index) => (
          <motion.div
            key={cat.slug || cat.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.8,
              delay: index * 0.08,
              ease: [0.26, 0.54, 0.32, 1],
            }}
          >
            <Link
              href={`/collections/${cat.slug}`}
              className="group relative aspect-square w-full overflow-hidden block bg-neutral-900"
            >
              {/* Category Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90" />

              {/* Title with animated underline */}
              <div className="absolute inset-0 flex flex-col items-center justify-end p-6 sm:p-8 text-center text-white z-10">
                <h3 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl tracking-wide uppercase">
                  <span className="skrim-underline pb-1">{cat.name}</span>
                </h3>
                <p className="text-xs text-neutral-300 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 mt-1 font-sans line-clamp-1">
                  {cat.count}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
