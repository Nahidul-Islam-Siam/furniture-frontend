"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Product } from "../../data/gridData";
import { useCart } from "../../context/CartContext";
import { ShoppingBag, Eye, Star } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useGetCategoriesQuery } from "@/redux/service/categoryApi";
import { useGetProductsQuery, IProductItem } from "@/redux/service/productApi";

export const CollectionSwitcher = () => {
  const { addToCart } = useCart();
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);

  const { data: catRes } = useGetCategoriesQuery();
  const { data: prodRes, isLoading } = useGetProductsQuery({ limit: 100 });

  const dbCategories = useMemo(
    () => (catRes?.data || []).filter((c: any) => c.isActive !== false && !c.parentCategory),
    [catRes]
  );

  const dbProducts: IProductItem[] = useMemo(() => prodRes?.data || [], [prodRes]);
  const featuredProducts: IProductItem[] = useMemo(
    () => dbProducts.filter((p) => p.isFeatured === true),
    [dbProducts]
  );

  // Build dynamic tabs from categories that have at least one Featured product
  const tabs = useMemo(() => {
    if (featuredProducts.length === 0) return [];
    const withFeatured = dbCategories.filter((c) =>
      featuredProducts.some((p) => {
        const catObj = typeof p.category === "object" ? p.category : null;
        return catObj?.slug === c.slug || catObj?.name?.toLowerCase() === c.name.toLowerCase();
      })
    );
    return [
      { slug: "all", name: "All" },
      ...withFeatured.map((c) => ({
        slug: c.slug,
        name: c.name,
      })),
    ];
  }, [dbCategories, featuredProducts]);

  const [activeSlug, setActiveSlug] = useState<string>("all");

  // Default to "all" tab if current activeSlug is no longer in tabs
  useEffect(() => {
    if (tabs.length > 0 && !tabs.some((t) => t.slug === activeSlug)) {
      setActiveSlug("all");
    }
  }, [tabs, activeSlug]);

  const activeTabObj = tabs.find((t) => t.slug === activeSlug) || tabs[0];

  const mappedProducts: Product[] = useMemo(() => {
    const filtered = featuredProducts.filter((p) => {
      if (!activeTabObj || activeTabObj.slug === "all") return true;
      const catObj = typeof p.category === "object" ? p.category : null;
      if (catObj) {
        return (
          catObj.slug === activeTabObj.slug ||
          catObj.name?.toLowerCase() === activeTabObj.name.toLowerCase()
        );
      }
      return String(p.category) === activeTabObj.slug;
    });

    const listToMap = filtered.slice(0, 10);

    return listToMap.map((p) => {
      const catObj = typeof p.category === "object" ? p.category : null;
      const effectivePrice =
        p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price
          ? p.discountPrice
          : p.price;
      const hasDiscount = p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price;
      const savings = hasDiscount ? p.price - (p.discountPrice || 0) : 0;

      return {
        id: p._id,
        title: p.name,
        category: (catObj?.name as any) || "Chair",
        link: `/products/${p.slug}`,
        tag:
          p.stock === 0
            ? "Sold Out"
            : hasDiscount
            ? `Save Tk ${savings.toLocaleString()}`
            : undefined,
        originalPrice: hasDiscount ? `Tk ${p.price.toLocaleString()}.00` : undefined,
        priceText: `Tk ${effectivePrice.toLocaleString()}.00`,
        priceNumber: effectivePrice,
        images: p.images?.length ? p.images : ["/images/image.png"],
        rating: p.rating || 5,
        description: p.shortDesc || p.description || "",
        inStock: p.stock > 0,
        stock: typeof p.stock === "number" ? p.stock : undefined,
        isFreeDelivery: p.isFreeDelivery,
        deliveryInsideDhaka: p.deliveryInsideDhaka,
        deliverySuburbs: p.deliverySuburbs,
        deliveryOutsideDhaka: p.deliveryOutsideDhaka,
      };
    });
  }, [dbProducts, activeTabObj]);

  if (!isLoading && mappedProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-20 sm:py-24 bg-white border-b border-neutral-100 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Animated Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.26, 0.54, 0.32, 1] }}
          className="text-center mb-8 sm:mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">
            Featured Collections
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-4xl mx-auto">
            {tabs.map((tab) => {
              const isActive = activeTabObj?.slug === tab.slug;
              return (
                <button
                  key={tab.slug}
                  onClick={() => setActiveSlug(tab.slug)}
                  className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-tight transition-all duration-200 border cursor-pointer ${
                    isActive
                      ? "bg-neutral-900 text-white border-neutral-900 shadow-sm"
                      : "bg-neutral-50 text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-900"
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-square rounded-xl bg-neutral-100 animate-pulse" />
                <div className="h-4 w-3/4 mx-auto bg-neutral-100 rounded animate-pulse" />
                <div className="h-4 w-1/2 mx-auto bg-neutral-100 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabObj?.slug || "default"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.26, 0.54, 0.32, 1] }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12"
            >
              {mappedProducts.map((product, index) => {
                const isHovered = hoveredProductId === product.id;
                const hasAltImage = product.images.length > 1;

                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(index * 0.04, 0.4),
                      ease: [0.26, 0.54, 0.32, 1],
                    }}
                    className="group flex flex-col justify-between"
                    onMouseEnter={() => setHoveredProductId(product.id)}
                    onMouseLeave={() => setHoveredProductId(null)}
                  >
                    {/* Product Image Card */}
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-neutral-50 border border-neutral-100 cursor-pointer">
                      <Link href={product.link} className="block w-full h-full">
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                            isHovered && hasAltImage
                              ? "opacity-0 scale-105"
                              : "opacity-100 scale-100 group-hover:scale-105"
                          }`}
                        />

                        {hasAltImage && (
                          <img
                            src={product.images[1]}
                            alt={product.title}
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                              isHovered
                                ? "opacity-100 scale-105"
                                : "opacity-0 scale-100 pointer-events-none"
                            }`}
                          />
                        )}
                      </Link>

                      {product.tag && (
                        <span
                          className={`absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full z-10 transition-transform duration-300 group-hover:scale-105 ${
                            product.tag.toLowerCase().includes("sold")
                              ? "bg-neutral-800 text-white"
                              : "bg-[#C53030] text-white shadow-sm"
                          }`}
                        >
                          {product.tag}
                        </span>
                      )}

                      {product.isFreeDelivery && (
                        <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full z-10 bg-emerald-600 text-white shadow-xs">
                          Free Delivery
                        </span>
                      )}

                      <div className="absolute inset-x-3 bottom-3 hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-10">
                        <Link
                          href={product.link}
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 py-2 px-3 bg-white/95 backdrop-blur-sm text-neutral-900 text-xs font-semibold rounded-full shadow-lg hover:bg-black hover:text-white transition-all flex items-center justify-center gap-1.5 active:scale-95 no-underline"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Details
                        </Link>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                            toast.success(`Added ${product.title} to cart`);
                          }}
                          className="p-2 bg-neutral-900 text-white rounded-full shadow-lg hover:bg-black transition-all active:scale-90"
                          title="Quick Add to Cart"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Product Metadata */}
                    <div className="mt-3.5 text-center flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-center text-amber-500 gap-0.5 mb-1.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.round(product.rating || 5)
                                  ? "fill-current"
                                  : "text-neutral-200 fill-neutral-200"
                              }`}
                            />
                          ))}
                        </div>

                        <h3>
                          <Link
                            href={product.link}
                            className="font-sans font-medium text-xs sm:text-sm text-neutral-800 hover:text-black line-clamp-2 transition-colors no-underline"
                          >
                            {product.title}
                          </Link>
                        </h3>
                      </div>

                      <div className="mt-2 flex flex-col items-center">
                        {product.originalPrice && (
                          <span className="text-[11px] text-neutral-400 line-through">
                            {product.originalPrice}
                          </span>
                        )}
                        <span className="font-heading font-semibold text-xs sm:text-sm text-neutral-900">
                          {product.priceText}
                        </span>
                      </div>

                      <div className="mt-2.5 sm:hidden">
                        <button
                          onClick={() => {
                            addToCart(product);
                            toast.success(`Added ${product.title} to cart`);
                          }}
                          className="w-full py-1.5 bg-neutral-100 hover:bg-black hover:text-white text-neutral-800 text-[11px] font-medium rounded-full transition-colors active:scale-95"
                        >
                          + Add to Cart
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}

        {/* View All Products (A-Z) CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/collections?sort=name"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-neutral-900 hover:bg-black text-white text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-full shadow-md hover:shadow-lg transition-all duration-200 no-underline"
          >
            <span>View All Products (A–Z)</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
