"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, PhoneCall, Mail, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const FEATURE_CARDS = [
  {
    title: "Architectural CNC Gates & Doors",
    image: "/images/catalog/doors/ufd26-champagne-floral-door.jpg",
    alt: "Luxury CNC Laser-Cut Security Door",
    description:
      "We fabricate heavy-gauge MS steel main gates, floral & geometric security doors, and bespoke entrance partitions finished with rust-resistant electrostatic powder coating.",
  },
  {
    title: "Precision Steel-Wood Furniture",
    image: "/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg",
    alt: "Steel-Wood Table & Bench Set",
    description:
      "Modern benches, workstations, study desks, and dining sets engineered to combine warm natural timber with industrial-grade welded steel frames.",
  },
  {
    title: "Ceilings, Railings & Displays",
    image: "/images/catalog/ceilings/ufr3-rooftop-leaf-pergola.jpg",
    alt: "CNC Rooftop Pergola & Architectural Ceilings",
    description:
      "From backlit CNC false ceilings and rooftop pergolas to staircase balustrades and retail display racks—custom built to your exact dimensions.",
  },
];

export default function About() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      toast.error("Please enter your name and message.");
      return;
    }
    const text = encodeURIComponent(
      `Hello Unique Engineering & Furniture,\nName: ${name}\nEmail: ${email || "N/A"}\nMessage: ${message}`
    );
    window.open(`https://wa.me/8801993041239?text=${text}`, "_blank");
    setSubmitted(true);
    toast.success("Opening WhatsApp with your inquiry!");
  };

  return (
    <div className="w-full bg-white font-sans text-neutral-900">
      {/* 1. Full-Bleed Product & Interior Hero Banner */}
      <section className="relative w-full h-[360px] sm:h-[460px] md:h-[520px] flex items-center justify-center overflow-hidden bg-neutral-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/904244067_1854399275688210_2979974784891532611_n.jpg"
          alt="Unique Engineering & Furniture Interior Showcase"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-3">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Unique Engineering &amp; Furniture
          </p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight">
            KNOW MORE ABOUT US
          </h1>
          <p className="text-xs sm:text-base text-white/85 max-w-2xl mx-auto font-light">
            Unique Engineering &amp; CNC Laser Cutting — Crafted in Dhaka, Delivered Across Bangladesh
          </p>
        </div>
      </section>

      {/* 2. Centered Editorial Story */}
      <section className="py-14 sm:py-20 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          At <strong>Unique Engineering &amp; Furniture</strong>, we believe spaces—whether homes, corporate offices, cafes, or commercial showrooms—deserve furniture and architectural metalwork built with millimeter precision and lasting strength.
        </p>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          From automated CNC laser-cut gates, security doors, and false ceilings to steel-wood benches, study desks, and showroom racks, every piece is designed, welded, and powder-coated in-house at our North Badda facility—giving you direct factory pricing without middlemen.
        </p>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          Our mission is simple: deliver custom-sized, durable, modern designs backed by a 5-year structural warranty and safe delivery across all 64 districts of Bangladesh.
        </p>
      </section>

      {/* 3. Two-Column Product & Interior Showcase */}
      <section className="pb-16 sm:pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs sm:text-sm font-medium text-neutral-500 mb-10">
          That is why Unique Engineering &amp; Furniture brings complete craftsmanship with the look of elegance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          <div className="space-y-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100 border border-neutral-200/80 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/catalog/doors/ufd25-royal-arch-main-gate.jpg"
                alt="CNC Architectural Gate & Corporate Environment"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-neutral-900">
              Design your space with UEF Precision
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              We craft custom CNC laser-cut doors, main gates, partitions, and commercial displays tailored to architects, builders, and homeowners. Every cut, weld, and powder-coated finish is inspected for outdoor resilience and timeless appeal.
            </p>
          </div>

          <div className="space-y-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100 border border-neutral-200/80 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/catalog/racks-and-desks/steel-wood-study-desk.jpg"
                alt="Minimal Steel-Wood Desk & Shelving Design"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-neutral-900">
              Meaningful &amp; Minimal Design for Home &amp; Office
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Our modern steel-wood desks, patio benches, and modular wall shelves blend clean minimal lines with heavy-duty load capacity—engineered to elevate daily productivity and comfort in any room.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Alternating 50/50 Product Showcase + Story */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-y border-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-neutral-200 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/catalog/railings/leaf-palm-stair-railing.jpg"
                alt="Custom CNC Laser-Cut Staircase Railing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-neutral-900 leading-snug">
              Build with Unique Engineering &amp; CNC Laser Cutting
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Every project starts with your exact measurements and vision. Whether you need a single custom study desk, a set of garden benches, or full-building CNC gates and staircase railings, our engineering team fabricates each order to specification.
            </p>
            <ul className="space-y-2 text-sm text-neutral-700 pt-1">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" />
                <span>100% In-House CNC Laser Cutting &amp; Powder Coating</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" />
                <span>Custom Dimensions, Colors &amp; Pattern Options</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" />
                <span>5-Year Structural Warranty &amp; 64-District Delivery</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-full transition-all no-underline"
              >
                <span>Explore All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Integrated Contact Us Section */}
      <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-10">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-neutral-900">
            Contact Us
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500">
            Have a custom dimension or project inquiry? Send us a message directly or visit our Display Center &amp; Factory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-xs sm:text-sm bg-neutral-50 border border-neutral-200/80 rounded-2xl p-5">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-neutral-900 shrink-0 mt-0.5" />
            <span className="text-neutral-700">
              Torasin Ali Khan Road, Opposite Ali Nagar Gate, Near As-Sunnah Skill Development Institute, North-Badda, Dhaka-1212
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <PhoneCall className="w-4 h-4 text-neutral-900 shrink-0 mt-0.5" />
            <div className="text-neutral-700 space-y-0.5">
              <div>Phone: +880 1981-810265</div>
              <div>WhatsApp: +880 1993-041239</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Mail className="w-4 h-4 text-neutral-900 shrink-0 mt-0.5" />
            <span className="text-neutral-700 break-all">
              uniqueengineeringfurniture@gmail.com
            </span>
          </div>
        </div>

        <form onSubmit={handleContactSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                Email or Phone
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com / 01XXXXXXXXX"
                className="w-full px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-600 mb-1.5">
              Message
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about the product, dimensions, or custom design you need..."
              className="w-full px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3 bg-neutral-900 hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitted ? "Sent via WhatsApp" : "Send Message"}</span>
          </button>
        </form>
      </section>

      {/* 6. Three-Column Bottom Product Showcase Cards */}
      <section className="pb-20 pt-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
          {FEATURE_CARDS.map((card) => (
            <div key={card.title} className="space-y-4">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100 border border-neutral-200/80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="font-heading font-bold text-lg text-neutral-900">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
