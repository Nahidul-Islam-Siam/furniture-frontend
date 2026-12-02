"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Facebook, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const FACTORY_REELS = [
  {
    title: "CNC Laser Steel Doors",
    tag: "Reel 01",
    duration: "0:45",
    image: "/images/904244067_1854399275688210_2979974784891532611_n.jpg",
    url: "https://www.facebook.com/share/r/1ZeGgYwZTE/",
  },
  {
    title: "Custom Metal Fabrication",
    tag: "Reel 02",
    duration: "1:12",
    image: "/images/image.png",
    url: "https://www.facebook.com/share/v/1AK1e6Nca6/",
  },
  {
    title: "Precision Finishing",
    tag: "Reel 03",
    duration: "0:58",
    image: "/images/catalog/doors/ufd25-royal-arch-main-gate.jpg",
    url: "https://www.facebook.com/share/v/1FKQHrWpy8/",
  },
  {
    title: "Client Delivery & Setup",
    tag: "Reel 04",
    duration: "0:39",
    image: "/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg",
    url: "https://www.facebook.com/share/r/1H2b9WDsbL/",
  },
];

export const VideoSection = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollByCard = (direction: "prev" | "next") => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 20
      : 300;
    const nextIndex =
      direction === "next"
        ? Math.min(FACTORY_REELS.length - 1, activeSlide + 1)
        : Math.max(0, activeSlide - 1);
    setActiveSlide(nextIndex);
    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container || !container.firstElementChild) return;
    const cardWidth = (container.firstElementChild as HTMLElement).offsetWidth + 20;
    const idx = Math.round(container.scrollLeft / Math.max(1, cardWidth));
    setActiveSlide(Math.max(0, Math.min(FACTORY_REELS.length - 1, idx)));
  };

  return (
    <section className="py-16 sm:py-24 bg-neutral-50/60 border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Slider Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="space-y-2 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-neutral-500">
              <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
              Factory &amp; Customer Reels
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-4xl text-neutral-900 tracking-tight leading-tight m-0">
              Watch Our Craftsmanship
            </h2>
            <p className="font-sans text-sm text-neutral-600 max-w-xl m-0">
              Real CNC laser-cut doors, custom steel furniture, and completed deliveries from our North Badda factory.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous reel"
              className="w-9 h-9 rounded-full bg-white border border-neutral-200 hover:border-neutral-900 text-neutral-800 flex items-center justify-center transition shadow-2xs active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next reel"
              className="w-9 h-9 rounded-full bg-white border border-neutral-200 hover:border-neutral-900 text-neutral-800 flex items-center justify-center transition shadow-2xs active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <a
              href="https://www.facebook.com/uniqueengineeringfurniture"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-neutral-200 hover:border-neutral-900 text-xs font-semibold text-neutral-900 transition shadow-2xs shrink-0 no-underline"
            >
              <span>Follow</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Horizontal Snap Slider for 9:16 Vertical Reels */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FACTORY_REELS.map((reel, idx) => (
            <motion.a
              key={idx}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group relative flex-none w-[68%] sm:w-[44%] md:w-[31%] lg:w-[23.8%] snap-start aspect-[9/15] sm:aspect-[9/16] rounded-2xl overflow-hidden bg-neutral-900 shadow-md hover:shadow-2xl border border-neutral-200/80 block transition-all duration-300 no-underline"
            >
              {/* Background Visual */}
              <img
                src={reel.image}
                alt={reel.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />

              {/* Top & Bottom Gradients */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/85" />

              {/* Top Reel Pill */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  {reel.tag}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-md text-[10px] font-mono text-white/90">
                  {reel.duration}
                </span>
              </div>

              {/* Center Glassmorphic Play Button */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/25 backdrop-blur-md border border-white/50 text-white flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-neutral-900">
                  <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                </div>
              </div>

              {/* Bottom Title & CTA */}
              <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4 z-10 text-white">
                <h3 className="font-heading font-bold text-sm sm:text-base leading-snug text-white m-0">
                  {reel.title}
                </h3>
                <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-white/80 group-hover:text-white transition-colors">
                  <span>Watch Reel</span>
                  <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Mobile / Tablet Dot Indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-4 lg:hidden">
          {FACTORY_REELS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to reel ${idx + 1}`}
              onClick={() => {
                const container = sliderRef.current;
                if (!container || !container.firstElementChild) return;
                const cardWidth = (container.firstElementChild as HTMLElement).offsetWidth + 16;
                container.scrollTo({ left: idx * cardWidth, behavior: "smooth" });
                setActiveSlide(idx);
              }}
              className={`h-1.5 rounded-full transition-all border-0 cursor-pointer ${
                activeSlide === idx ? "w-6 bg-neutral-900" : "w-1.5 bg-neutral-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
