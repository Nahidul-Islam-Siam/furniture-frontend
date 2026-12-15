export interface HeroSlideItem {
  id: string;
  image: string;
  alt: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  ctaHref: string;
  ctaLabel: string;
}

export const DEFAULT_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "slide-showroom",
    image: "/images/904244067_1854399275688210_2979974784891532611_n.jpg",
    alt: "Unique Engineering & Furniture Showroom",
    titleLead: "Engineering",
    titleAccent: "Excellence",
    subtitle: "Crafted with Precision — Modern Metal & Wood Furniture",
    ctaHref: "/collections",
    ctaLabel: "Shop Now",
  },
  {
    id: "slide-doors",
    image: "/images/catalog/doors/ufd25-royal-arch-main-gate.jpg",
    alt: "Royal CNC Laser-Cut Main Gate",
    titleLead: "Royal CNC",
    titleAccent: "Gates & Doors",
    subtitle: "Style, Strength & Architectural Security",
    ctaHref: "/collections/door",
    ctaLabel: "Explore Doors",
  },
  {
    id: "slide-benches",
    image: "/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg",
    alt: "Steel-Wood Outdoor Table & Bench Set",
    titleLead: "Modern Steel",
    titleAccent: "& Wood Craft",
    subtitle: "Built for Homes, Cafes & Corporate Spaces",
    ctaHref: "/collections/benches-desks",
    ctaLabel: "Shop Benches",
  },
  {
    id: "slide-ceilings",
    image: "/images/catalog/ceilings/ufr3-rooftop-leaf-pergola.jpg",
    alt: "Architectural CNC Rooftop Pergola & Ceilings",
    titleLead: "Architectural",
    titleAccent: "CNC Ceilings",
    subtitle: "Custom Laser-Cut Steel & Interior Fabrication",
    ctaHref: "/collections/cnc-racks",
    ctaLabel: "View Designs",
  },
  {
    id: "slide-desks",
    image: "/images/catalog/racks-and-desks/steel-wood-study-desk.jpg",
    alt: "Minimal Steel-Wood Study & Computer Desk",
    titleLead: "Workspace",
    titleAccent: "Redefined",
    subtitle: "Heavy-Duty Desks, Shelving & Custom Sizing",
    ctaHref: "/collections/benches-desks?q=desk",
    ctaLabel: "Explore Desks",
  },
];

export function parseHeroSlides(raw?: string | null): HeroSlideItem[] {
  if (!raw || typeof raw !== "string") return DEFAULT_HERO_SLIDES;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const valid = parsed.filter(
        (s) => s && typeof s.image === "string" && s.image.trim().length > 0
      );
      if (valid.length > 0) return valid;
    }
  } catch {
    // fallback to defaults
  }
  return DEFAULT_HERO_SLIDES;
}
