"use client";

import { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ALL_PRODUCTS, Product } from '../data/gridData';
import { useQuickView } from '../context/QuickViewContext';
import { useCart } from '../context/CartContext';
import { Star, Eye, ShoppingBag, SlidersHorizontal, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useGetProductsQuery, IProductItem } from '@/redux/service/productApi';
import { useGetCategoriesQuery } from '@/redux/service/categoryApi';

export default function Collections() {
  const params = useParams<{ category?: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const category = params?.category;
  const queryKeyword = (searchParams.get('q') || '').trim();
  const urlSort = searchParams.get('sort');
  const [selectedSort, setSelectedSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>(
    urlSort === 'name' ? 'name' : 'featured'
  );
  const [selectedSubCatSlug, setSelectedSubCatSlug] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const { openQuickView } = useQuickView();
  const { addToCart } = useCart();

  const sortParam = useMemo(() => {
    if (selectedSort === 'price-asc') return 'price';
    if (selectedSort === 'price-desc') return '-price';
    if (selectedSort === 'name') return 'name';
    return '-isFeatured,-createdAt';
  }, [selectedSort]);

  // Live Backend Data with higher limit so all category products are returned
  const { data: backendProductsData, isLoading: isProductsLoading } = useGetProductsQuery({
    limit: 100,
    sort: sortParam,
  });
  const { data: categoriesData } = useGetCategoriesQuery();

  useEffect(() => {
    setSelectedSubCatSlug('all');
  }, [category]);

  useEffect(() => {
    if (urlSort === 'name' || urlSort === 'price-asc' || urlSort === 'price-desc' || urlSort === 'featured') {
      setSelectedSort(urlSort);
    }
  }, [urlSort]);

  const topLevelCategories = useMemo(() => {
    if (!categoriesData?.data) return [];
    return categoriesData.data.filter(
      (c) => c.isActive !== false && !c.parentCategory
    );
  }, [categoriesData]);

  // Find matching category object & its sub-categories
  const currentCategoryObj = useMemo(() => {
    if (!category || !categoriesData?.data) return null;
    const lower = category.toLowerCase();
    return categoriesData.data.find(
      (c) => c.slug.toLowerCase() === lower || c.name.toLowerCase() === lower
    ) || null;
  }, [category, categoriesData]);

  const subCategories = useMemo(() => {
    if (!currentCategoryObj || !categoriesData?.data) return [];
    return categoriesData.data.filter((c) => {
      if (!c.parentCategory) return false;
      const pId = typeof c.parentCategory === 'object' ? c.parentCategory._id : c.parentCategory;
      return pId === currentCategoryObj._id && c.isActive !== false;
    });
  }, [currentCategoryObj, categoriesData]);

  // Normalize category name
  const currentCategoryName = useMemo(() => {
    if (currentCategoryObj) return currentCategoryObj.name;
    if (!category) return queryKeyword ? `Results for "${queryKeyword}"` : 'All Products';
    const lower = category.toLowerCase();
    if (lower === 'benches-desks') return 'Benches & Desks';
    if (lower === 'cnc-racks') return 'CNC & Racks';
    if (lower === 'doors-gates') return 'Doors & Gates';
    if (lower === 'chair') return 'Chairs';
    if (lower === 'table') return 'Tables & Desks';
    if (lower === 'sofa') return 'Sofas';
    if (lower === 'storage') return 'Storage & Credenzas';
    return category.charAt(0).toUpperCase() + category.slice(1);
  }, [category, currentCategoryObj, queryKeyword]);

  // Map Backend Products to Frontend Product interface
  const liveProducts: Product[] = useMemo(() => {
    if (backendProductsData?.data) {
      return backendProductsData.data.map((p: IProductItem) => {
        const catObj = typeof p.category === 'object' ? p.category : null;
        const catId = catObj?._id || String(p.category || '');
        const catName =
          catObj?.name ||
          categoriesData?.data?.find((c) => c._id === p.category)?.name ||
          'General';
        const catSlug =
          catObj?.slug ||
          categoriesData?.data?.find((c) => c._id === p.category)?.slug ||
          '';
        const formattedPrice = `from Tk ${(p.price || 0).toLocaleString('en-BD')}.00`;
        const formattedOriginal = p.discountPrice
          ? `Tk ${p.discountPrice.toLocaleString('en-BD')}.00`
          : undefined;

        const subCatObj = p.subCategory && typeof p.subCategory === 'object' ? p.subCategory : null;
        const subCatId = subCatObj?._id || (typeof p.subCategory === 'string' ? p.subCategory : '');
        const subCatSlug =
          subCatObj?.slug ||
          categoriesData?.data?.find((c) => c._id === p.subCategory)?.slug ||
          '';

        return {
          id: p._id,
          title: p.name,
          category: catName as any,
          categoryId: catId,
          categorySlug: catSlug,
          subCategoryId: subCatId,
          subCategorySlug: subCatSlug,
          link: `/products/${p.slug || p._id}`,
          priceNumber: p.price,
          priceText: formattedPrice,
          originalPrice: formattedOriginal,
          images: p.images?.length > 0 ? p.images : ['/images/hero-banner.jpg'],
          rating: p.rating || 5,
          description: p.description,
          inStock: p.isAvailable ?? (p.stock > 0),
          stock: typeof p.stock === 'number' ? p.stock : undefined,
          tag: p.isFeatured ? 'Featured' : undefined,
          isFreeDelivery: p.isFreeDelivery,
        } as Product & { categoryId?: string; categorySlug?: string; subCategoryId?: string; subCategorySlug?: string };
      });
    }
    return isProductsLoading ? [] : ALL_PRODUCTS;
  }, [backendProductsData, categoriesData, isProductsLoading]);

  const filteredProducts = useMemo(() => {
    let prods: Product[] = liveProducts;

    if (category) {
      const catLower = category.toLowerCase();
      prods = prods.filter((p: any) => {
        if (currentCategoryObj) {
          if (p.categoryId === currentCategoryObj._id) return true;
          if (p.subCategoryId === currentCategoryObj._id) return true;
        }
        const itemCat = (p.category || '').toLowerCase();
        const itemCatSlug = (p.categorySlug || '').toLowerCase();
        const itemSub = (p.subCategorySlug || '').toLowerCase();
        const itemTitle = (p.title || '').toLowerCase();
        const combined = `${itemTitle} ${itemCat} ${itemCatSlug} ${itemSub}`;

        if (itemCatSlug && itemCatSlug === catLower) return true;
        if (itemSub && itemSub === catLower) return true;
        if (catLower === 'benches-desks') {
          return /bench|desk|table/.test(combined);
        }
        if (catLower === 'cnc-racks') {
          return /ceiling|pergola|railing|stair|shelf|shelves|rack|hanger|tray|gondola|display/.test(combined);
        }
        if (catLower === 'doors-gates' || catLower === 'door') {
          return /door|gate/.test(combined);
        }
        if (catLower === 'chair') return itemCat.includes('chair');
        if (catLower === 'table') return itemCat.includes('table') || itemCat.includes('desk');
        if (catLower === 'sofa' || catLower === 'grid-sofa-collection') return itemCat.includes('sofa');
        if (catLower === 'storage') return itemCat.includes('storage') || itemCat.includes('credenza');
        return itemCat.includes(catLower) || itemTitle.includes(catLower);
      });
    }

    if (queryKeyword) {
      const q = queryKeyword.toLowerCase();
      prods = prods.filter((p: any) => {
        const hay = `${p.title || ''} ${p.category || ''} ${p.categorySlug || ''} ${p.subCategorySlug || ''} ${p.description || ''}`.toLowerCase();
        return hay.includes(q);
      });
    }

    if (selectedSubCatSlug !== 'all') {
      prods = prods.filter((p: any) => p.subCategorySlug === selectedSubCatSlug);
    }

    if (inStockOnly) {
      prods = prods.filter((p) => p.inStock);
    }

    // Sort
    const sorted = [...prods];
    if (selectedSort === 'price-asc') {
      sorted.sort((a, b) => a.priceNumber - b.priceNumber);
    } else if (selectedSort === 'price-desc') {
      sorted.sort((a, b) => b.priceNumber - a.priceNumber);
    } else if (selectedSort === 'name') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [liveProducts, category, currentCategoryObj, selectedSubCatSlug, inStockOnly, selectedSort]);

  return (
    <div className="w-full bg-white min-h-screen py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-neutral-500 mb-6 font-sans">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/collections" className="hover:text-black transition-colors">
            Collections
          </Link>
          {category && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-neutral-900 font-semibold">{currentCategoryName}</span>
            </>
          )}
        </div>

        {/* Collection Header */}
        <div className="border-b border-neutral-100 pb-8 mb-8">
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-neutral-900 tracking-tight">
            {currentCategoryName}
          </h1>
          <p className="text-sm text-neutral-500 mt-2 font-sans max-w-2xl">
            {currentCategoryObj?.description
              ? currentCategoryObj.description
              : category?.toLowerCase() === 'chair'
              ? 'Ergonomic task and executive chairs engineered with spine support, LiveBack technology, and breathable materials.'
              : category?.toLowerCase() === 'table'
              ? 'Motorized sit-to-stand elevating desks, executive workstations, and solid wood surfaces with assembly in Dhaka.'
              : 'Explore contract-grade work furniture, doors, and precision steel setups direct from Unique Engineering & Furniture.'}
          </p>

          {/* Category Quick Pills (Dynamic from DB) */}
          <div className="flex flex-wrap items-center gap-2 mt-6">
            {queryKeyword && (
              <button
                type="button"
                onClick={() => router.push(category ? `/collections/${category}` : '/collections')}
                className="px-3.5 py-2 text-xs font-semibold rounded-full bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100 transition-all cursor-pointer"
              >
                Filter: &ldquo;{queryKeyword}&rdquo; &times;
              </button>
            )}
            <Link
              href="/collections"
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all ${
                !category
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:border-black'
              }`}
            >
              All Products ({liveProducts.length})
            </Link>
            {topLevelCategories.map((cat) => {
              const isActive =
                currentCategoryObj?._id === cat._id ||
                (!!category &&
                  (cat.slug.toLowerCase() === category.toLowerCase() ||
                    cat.name.toLowerCase() === category.toLowerCase()));
              return (
                <Link
                  key={cat._id}
                  href={`/collections/${cat.slug}`}
                  className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all ${
                    isActive
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-black'
                  }`}
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>

          {/* Subcategory Pills (under Category Pills) */}
          {subCategories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-neutral-100">
              <button
                type="button"
                onClick={() => setSelectedSubCatSlug('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition border ${
                  selectedSubCatSlug === 'all'
                    ? 'bg-neutral-900 text-white border-neutral-900'
                    : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                All {currentCategoryName}
              </button>
              {subCategories.map((sub) => (
                <button
                  key={sub._id}
                  type="button"
                  onClick={() => setSelectedSubCatSlug(sub.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition border ${
                    selectedSubCatSlug === sub.slug
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter & Sort Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-neutral-50 p-4 rounded-xl border border-neutral-100">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-4 h-4 text-neutral-600" />
            <span className="text-xs font-semibold text-neutral-800">
              Showing {filteredProducts.length} items
            </span>
            <label className="flex items-center gap-2 text-xs text-neutral-600 cursor-pointer ml-4">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-neutral-300 text-black focus:ring-black"
              />
              <span>In Stock Only</span>
            </label>
          </div>

          <div className="flex items-center gap-2 text-xs">
            {isProductsLoading && (
              <span className="flex items-center gap-1 text-neutral-400 mr-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Syncing Live...
              </span>
            )}
            <span className="text-neutral-500 font-medium">Sort by:</span>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value as any)}
              className="bg-white border border-neutral-200 rounded-lg px-3 py-1.5 text-neutral-800 text-xs focus:outline-none focus:border-black"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-neutral-500">
            <p className="text-lg font-medium">No products match your criteria.</p>
            <button
              onClick={() => setInStockOnly(false)}
              className="mt-4 px-6 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-neutral-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
            {filteredProducts.map((product) => {
              const isHovered = hoveredProductId === product.id;
              const hasAltImage = product.images.length > 1;

              return (
                <div
                  key={product.id}
                  className="group flex flex-col justify-between"
                  onMouseEnter={() => setHoveredProductId(product.id)}
                  onMouseLeave={() => setHoveredProductId(null)}
                >
                  {/* Card Image */}
                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-neutral-50 border border-neutral-100 cursor-pointer">
                    <Link href={product.link} className="block w-full h-full">
                      <img
                        src={
                          isHovered && hasAltImage
                            ? product.images[1]
                            : product.images[0]
                        }
                        alt={product.title}
                        className="w-full h-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-105"
                      />
                    </Link>

                    {product.tag && (
                      <span
                        className={`absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full z-10 ${
                          product.tag.toLowerCase().includes('sold')
                            ? 'bg-neutral-800 text-white'
                            : 'bg-[#C53030] text-white shadow-sm'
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

                    {/* View Details Overlay */}
                    <div className="absolute inset-x-3 bottom-3 hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-10">
                      <Link
                        href={product.link}
                        className="flex-1 py-2 px-3 bg-white/95 backdrop-blur-sm text-neutral-900 text-xs font-semibold rounded-full shadow-lg hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-1.5 no-underline"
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
                        className="p-2 bg-neutral-900 text-white rounded-full shadow-lg hover:bg-black transition-colors"
                        title="Add to Cart"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="mt-3.5 text-center flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-center text-amber-500 gap-0.5 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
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
                        {product.priceText.includes('from')
                          ? product.priceText
                          : `Tk ${product.priceNumber.toLocaleString()}.00`}
                      </span>
                    </div>

                    {/* Mobile Button */}
                    <div className="mt-2.5 sm:hidden">
                      <button
                        onClick={() => {
                          addToCart(product);
                          toast.success(`Added ${product.title} to cart`);
                        }}
                        className="w-full py-1.5 bg-neutral-100 hover:bg-black hover:text-white text-neutral-800 text-[11px] font-medium rounded-full transition-colors"
                      >
                        + Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
