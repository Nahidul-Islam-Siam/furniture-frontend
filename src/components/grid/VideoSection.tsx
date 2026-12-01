import { motion } from "framer-motion";
import { MotionHeading } from "./MotionHeading";
import { Play, ExternalLink, Facebook } from "lucide-react";

const FACTORY_REELS = [
  {
    title: "CNC Laser Cut Steel Doors & Gates",
    subtitle: "Factory Reel #1",
    url: "https://www.facebook.com/share/r/1ZeGgYwZTE/",
  },
  {
    title: "Custom Furniture & Metal Fabrication",
    subtitle: "Factory Showcase #2",
    url: "https://www.facebook.com/share/v/1AK1e6Nca6/",
  },
  {
    title: "Precision Craftsmanship & Finishing",
    subtitle: "Factory Showcase #3",
    url: "https://www.facebook.com/share/v/1FKQHrWpy8/",
  },
  {
    title: "Recent Client Delivery & Installation",
    subtitle: "Factory Reel #4",
    url: "https://www.facebook.com/share/r/1H2b9WDsbL/",
  },
];

export const VideoSection = () => {
  return (
    <section className="py-20 sm:py-24 bg-white border-b border-neutral-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          {/* Left: Factory Visual Card linking to main Facebook Video */}
          <motion.a
            href={FACTORY_REELS[0].url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.26, 0.54, 0.32, 1] }}
            className="group relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl bg-neutral-900 border border-neutral-200 block"
          >
            <img
              src="/images/image.png"
              alt="Unique Engineering & Furniture Factory Video Showcase"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/95 text-neutral-900 flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                <Play className="w-7 h-7 fill-current ml-1" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
                  Live Factory Showcase
                </span>
                <span className="text-sm font-bold">
                  Watch Unique Engineering &amp; Furniture in Action
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full">
                <Facebook className="w-3.5 h-3.5" /> Watch
              </span>
            </div>
          </motion.a>

          {/* Right: Copy & 4 Facebook Video/Reel Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.26, 0.54, 0.32, 1] }}
            className="space-y-4 text-left"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
              Factory &amp; Customer Reels
            </span>
            <MotionHeading
              tag="h2"
              className="font-heading font-bold text-3xl sm:text-4xl text-neutral-900 leading-tight"
            >
              See Our Factory Work
            </MotionHeading>
            <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed font-light">
              Watch real CNC laser-cut doors, custom steel furniture, and completed installations directly from our North Badda factory.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {FACTORY_REELS.map((reel, idx) => (
                <a
                  key={idx}
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-neutral-200 hover:border-neutral-900 bg-neutral-50/70 hover:bg-white transition flex items-center justify-between gap-2 group no-underline"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                      {reel.subtitle}
                    </div>
                    <div className="text-xs font-bold text-neutral-900 truncate">
                      {reel.title}
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
