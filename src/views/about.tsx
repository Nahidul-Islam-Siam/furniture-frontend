import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
  ArrowRight,
  Factory,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Mail,
  Target,
  Eye,
  Layers,
} from 'lucide-react';

const CAPABILITIES = [
  {
    title: 'CNC Gates & Security Doors',
    subtitle: 'Architectural Metalwork',
    description:
      'Heavy-gauge MS steel main gates, floral & Islamic geometric security doors, and custom entrance partitions.',
  },
  {
    title: 'Steel-Wood Furniture',
    subtitle: 'Home, Office & Patio',
    description:
      'Custom-sized desks, outdoor garden benches, dining sets, wall shelves, and modular storage racks.',
  },
  {
    title: 'Ceilings & Railings',
    subtitle: 'Interior & Rooftop',
    description:
      'Backlit CNC false ceilings, rooftop leaf pergolas, and custom laser-cut staircase balustrades.',
  },
  {
    title: 'Showroom & Industrial Steel',
    subtitle: 'Commercial Fabrication',
    description:
      'Retail gondola racks, sneaker display walls, heavy-duty perforated cable trays, and electrical enclosures.',
  },
];

export default function About() {
  return (
    <div className="w-full bg-white font-sans text-neutral-900">
      {/* 1. Corporate Hero Banner */}
      <section className="py-16 sm:py-24 bg-neutral-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-sky-400">
            About Unique Engineering &amp; Furniture
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
            Unique Engineering &amp; CNC Laser Cutting
          </h1>
          <p className="text-neutral-300 text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            An integrated metal fabrication and modern furniture workshop in Dhaka—combining precision CNC laser cutting, heavy-duty welding, and electrostatic powder coating under one roof.
          </p>
        </div>
      </section>

      {/* 2. Key Highlights Bar */}
      <section className="border-b border-neutral-100 bg-neutral-50/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="font-heading font-black text-2xl sm:text-3xl text-neutral-900">100%</div>
            <div className="text-xs text-neutral-500 mt-1">In-House CNC Manufacturing</div>
          </div>
          <div>
            <div className="font-heading font-black text-2xl sm:text-3xl text-neutral-900">64 Districts</div>
            <div className="text-xs text-neutral-500 mt-1">Nationwide Delivery Coverage</div>
          </div>
          <div>
            <div className="font-heading font-black text-2xl sm:text-3xl text-neutral-900">5 Years</div>
            <div className="text-xs text-neutral-500 mt-1">Structural Frame Warranty</div>
          </div>
          <div>
            <div className="font-heading font-black text-2xl sm:text-3xl text-neutral-900">Custom</div>
            <div className="text-xs text-neutral-500 mt-1">Made-to-Measure Sizing</div>
          </div>
        </div>
      </section>

      {/* 3. Company Overview & Team Photo */}
      <section className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Who We Are
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-neutral-900 leading-snug">
              End-to-End Fabrication &amp; Direct Factory Quality
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              At <strong>Unique Engineering &amp; Furniture</strong>, every stage of production—from CAD design and millimeter-accurate CNC laser cutting to structural welding, timber finishing, and electrostatic powder coating—is executed in-house at our North Badda workshop.
            </p>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Because we manufacture directly without middlemen, homeowners, architects, offices, and commercial showrooms receive custom-engineered products built to exact measurements at honest factory pricing.
            </p>
            <ul className="pt-2 space-y-2 text-sm text-neutral-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" />
                <span>Multi-stage quality inspection before dispatch</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" />
                <span>Rust-resistant electrostatic powder coating finish</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" />
                <span>Custom CAD patterns, dimensions, and color options</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-neutral-200 aspect-[4/3] bg-neutral-100">
              <img
                src="/images/catalog/team/uef-family-banner.jpg"
                alt="Unique Engineering & Furniture Team"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-neutral-200 aspect-[16/9] bg-neutral-100">
              <img
                src="/images/image.png"
                alt="Unique Engineering & Furniture Factory - North Badda"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4. Core Solutions / Capabilities */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
              Our Capabilities
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-neutral-900">
              Integrated Engineering &amp; Furniture Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/70 space-y-2.5 hover:border-neutral-400 transition-colors"
              >
                <Layers className="w-5 h-5 text-neutral-900" />
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  {item.subtitle}
                </div>
                <h3 className="font-heading font-bold text-base text-neutral-900">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Mission, Vision & Quality Commitment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-neutral-200 bg-white space-y-3">
            <Target className="w-6 h-6 text-neutral-900" />
            <h3 className="font-heading font-bold text-lg text-neutral-900">Our Mission</h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              To deliver architectural-grade CNC metalwork and durable steel-wood furniture with transparent pricing, reliable timelines, and dedicated after-sales service.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-neutral-200 bg-white space-y-3">
            <Eye className="w-6 h-6 text-neutral-900" />
            <h3 className="font-heading font-bold text-lg text-neutral-900">Our Vision</h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              To be Bangladesh&apos;s most trusted custom engineering and modern furniture workshop—bridging precision laser technology with everyday craft.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-neutral-200 bg-white space-y-3">
            <Factory className="w-6 h-6 text-neutral-900" />
            <h3 className="font-heading font-bold text-lg text-neutral-900">Quality &amp; Ethics</h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Every frame is weld-tested, rust-treated, and inspected prior to packaging—ensuring safe delivery across Dhaka and all 64 districts.
            </p>
          </div>
        </div>

        {/* 6. 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-2">
            <Sparkles className="w-5 h-5 text-neutral-900" />
            <h3 className="font-heading font-bold text-sm text-neutral-900">CNC Precision</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Millimeter-level laser cutting for intricate patterns, gates, and custom brackets.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-2">
            <Truck className="w-5 h-5 text-neutral-900" />
            <h3 className="font-heading font-bold text-sm text-neutral-900">Nationwide Delivery</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Safely packed and delivered to your doorstep across all 64 districts in Bangladesh.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-2">
            <ShieldCheck className="w-5 h-5 text-neutral-900" />
            <h3 className="font-heading font-bold text-sm text-neutral-900">5-Year Warranty</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Solid steel construction backed by our structural integrity and servicing guarantee.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-2">
            <Award className="w-5 h-5 text-neutral-900" />
            <h3 className="font-heading font-bold text-sm text-neutral-900">100% Custom Sizing</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Share your dimensions or CAD drawings on WhatsApp for custom fabrication.
            </p>
          </div>
        </div>

        {/* 7. Workshop Contact Card & CTA */}
        <div className="rounded-3xl bg-neutral-900 text-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl">
              Visit Our Factory &amp; Display Center
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Torasin Ali Khan Road, Opposite Ali Nagar Gate, Near As-Sunnah Skill Development Institute, Satarkul Bridge, North-Badda, Dhaka-1212
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Call: +880 1981-810265 | WhatsApp: +880 1993-041239</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>uniqueengineeringfurniture@gmail.com</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-neutral-900 hover:bg-neutral-100 text-xs sm:text-sm font-semibold rounded-full transition-all"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent border border-white/30 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold rounded-full transition-all"
            >
              <span>Custom Quote</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
