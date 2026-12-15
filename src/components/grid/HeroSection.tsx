"use client";

import { useState, useEffect, useMemo } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useGetSettingPageQuery } from "@/redux/service/settingsApi";
import { DEFAULT_HERO_SLIDES, parseHeroSlides } from "@/lib/heroSlides";

// Rotates through different directional sliding styles on every transition/loop
const SLIDE_EFFECTS = [
  // 1. Slide down from top
  {
    initial: { y: "-100%", opacity: 0.4 },
    animate: { y: "0%", opacity: 1 },
    exit: { y: "25%", opacity: 0 },
  },
  // 2. Slide up from bottom
  {
    initial: { y: "100%", opacity: 0.4 },
    animate: { y: "0%", opacity: 1 },
    exit: { y: "-25%", opacity: 0 },
  },
  // 3. Slide in from right
  {
    initial: { x: "100%", opacity: 0.4 },
    animate: { x: "0%", opacity: 1 },
    exit: { x: "-25%", opacity: 0 },
  },
  // 4. Slide in from left
  {
    initial: { x: "-100%", opacity: 0.4 },
    animate: { x: "0%", opacity: 1 },
    exit: { x: "25%", opacity: 0 },
  },
  // 5. Smooth zoom & crossfade
  {
    initial: { scale: 1.12, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.96, opacity: 0 },
  },
];

export const HeroSection = () => {
  const { data: heroSettingRes } = useGetSettingPageQuery("hero-slides");
  const slides = useMemo(() => {
    const parsed = parseHeroSlides(heroSettingRes?.data?.htmlContent);
    return parsed.length > 0 ? parsed : DEFAULT_HERO_SLIDES;
  }, [heroSettingRes]);

  const [slideIndex, setSlideIndex] = useState(0);
  const [effectIndex, setEffectIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = slideIndex % slides.length;

  const goToSlide = (nextIdx: number) => {
    setSlideIndex((nextIdx + slides.length) % slides.length);
    setEffectIndex((prev) => (prev + 1) % SLIDE_EFFECTS.length);
  };

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
      setEffectIndex((prev) => (prev + 1) % SLIDE_EFFECTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const currentSlide = slides[safeIndex];
  const currentEffect = SLIDE_EFFECTS[effectIndex];

  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[580px] md:min-h-[680px] lg:min-h-[750px] flex items-center justify-center overflow-hidden bg-neutral-950 group">
      {/* Animated Multi-Style Background Slides */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={`${slideIndex}-${effectIndex}`}
          initial={currentEffect.initial}
          animate={currentEffect.animate}
          exit={currentEffect.exit}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.alt}
            className="w-full h-full object-cover object-[center_35%] sm:object-center"
          />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/65" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Text Wrap */}
      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-4 text-center text-white space-y-3 sm:space-y-4 pt-24 sm:pt-36 pb-14 sm:pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 sm:space-y-4"
          >
            {/* Title */}
            <div className="py-1.5">
              <h1 className="font-heading font-extrabold text-[26px] sm:text-5xl md:text-6xl lg:text-[76px] tracking-tight leading-[1.2] text-white drop-shadow-md whitespace-nowrap">
                {currentSlide.titleLead}{" "}
                <span className="text-[#0088ff] drop-shadow-[0_2px_12px_rgba(0,136,255,0.4)]">
                  {currentSlide.titleAccent}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="overflow-hidden pt-1">
              <div className="flex items-center justify-center gap-3 sm:gap-4">
                <span className="h-[1.5px] w-8 sm:w-16 bg-white/70 rounded-full" />
                <p className="font-heading text-base sm:text-xl md:text-2xl font-semibold text-white tracking-wide drop-shadow m-0">
                  {currentSlide.subtitle}
                </p>
                <span className="h-[1.5px] w-8 sm:w-16 bg-white/70 rounded-full" />
              </div>
            </div>

            {/* Solid Blue Pill CTA Button */}
            <div className="pt-5 flex items-center justify-center">
              <Link
                href={currentSlide.ctaHref}
                className="group/btn inline-flex items-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#0055b3] hover:bg-[#004499] text-white border-2 border-white/80 font-heading text-sm sm:text-base font-bold tracking-wide shadow-[0_8px_30px_rgba(0,85,179,0.55)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.99] no-underline hover:no-underline"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={() => goToSlide(slideIndex - 1)}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/25 flex items-center justify-center cursor-pointer transition-all opacity-75 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => goToSlide(slideIndex + 1)}
        aria-label="Next slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/25 flex items-center justify-center cursor-pointer transition-all opacity-75 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicator Dots + Pause/Play Button */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-black/35 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/15">
        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id || `${s.image}-${idx}`}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === safeIndex
                  ? "w-7 bg-white shadow"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
        <span className="h-3.5 w-[1px] bg-white/25" />
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Play hero slider" : "Pause hero slider"}
          title={isPaused ? "Play" : "Pause"}
          className="text-white/90 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Bottom fade into white background */}
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-t from-white/70 to-transparent pointer-events-none z-10" />
    </section>
  );
};

export default HeroSection;
