export interface NavbarLinkItem {
  label: string;
  href: string;
  emphasize?: boolean;
}

export interface NavbarColumnConfig {
  heading: string;
  links: NavbarLinkItem[];
}

export interface NavbarCardConfig {
  title: string;
  href: string;
  image: string;
}

export interface NavbarMegaMenuConfig {
  key: string;
  label: string;
  href: string;
  columns: NavbarColumnConfig[];
  cards: NavbarCardConfig[];
}

export interface NavbarExtraLink {
  label: string;
  href: string;
  highlight?: boolean;
}

export interface NavbarConfigData {
  megaMenus: NavbarMegaMenuConfig[];
  extraLinks: NavbarExtraLink[];
}

export const DEFAULT_NAVBAR_CONFIG: NavbarConfigData = {
  megaMenus: [
    {
      key: "collections",
      label: "Collections",
      href: "/collections",
      columns: [
        {
          heading: "Categories",
          links: [
            { label: "Luxury CNC Gates & Doors", href: "/collections/door" },
            { label: "Chairs", href: "/collections/chair" },
            { label: "CNC Metal Benches", href: "/collections/benches-desks" },
            { label: "Ceilings & Pergolas", href: "/collections/cnc-racks?q=ceiling" },
            { label: "Staircase Railings", href: "/collections/cnc-racks?q=railing" },
            { label: "Showroom & Wall Racks", href: "/collections/cnc-racks" },
            { label: "Shop All", href: "/collections", emphasize: true },
          ],
        },
        {
          heading: "Services",
          links: [
            { label: "Custom CNC Fabrication", href: "/contact" },
            { label: "About Our Workshop", href: "/about" },
            { label: "Design Journal", href: "/blog" },
            { label: "5-Year Warranty", href: "/warranty" },
          ],
        },
      ],
      cards: [
        {
          title: "Royal CNC Gates",
          href: "/collections/door",
          image: "/images/catalog/doors/ufd25-royal-arch-main-gate.jpg",
        },
        {
          title: "Steel-Wood Benches",
          href: "/collections/benches-desks",
          image: "/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg",
        },
        {
          title: "CNC False Ceilings",
          href: "/collections/cnc-racks?q=ceiling",
          image: "/images/catalog/ceilings/ufr1-geometric-false-ceiling.jpg",
        },
        {
          title: "Wall Shelves & Hooks",
          href: "/collections/cnc-racks?q=shelf",
          image: "/images/cnc-wall-shelf.jpg",
        },
      ],
    },
    {
      key: "doors-gates",
      label: "Doors & Gates",
      href: "/collections/door",
      columns: [
        {
          heading: "CNC Doors & Gates",
          links: [
            { label: "Royal Arch Main Gates", href: "/collections/door?q=royal" },
            { label: "Gold & Black Security Doors", href: "/collections/door?q=gold" },
            { label: "Floral Laser-Cut Doors", href: "/collections/door?q=floral" },
            { label: "Geometric Partition Doors", href: "/collections/door?q=door" },
            { label: "Shop All Doors", href: "/collections/door", emphasize: true },
          ],
        },
        {
          heading: "Specifications",
          links: [
            { label: "Heavy-Gauge MS Steel", href: "/about" },
            { label: "Powder Coated Finish", href: "/about" },
            { label: "Custom Size Quote", href: "/contact" },
            { label: "5-Year Warranty", href: "/warranty" },
          ],
        },
      ],
      cards: [
        {
          title: "Royal Arch Main Gate",
          href: "/collections/door?q=royal",
          image: "/images/catalog/doors/ufd25-royal-arch-main-gate.jpg",
        },
        {
          title: "Champagne Floral Door",
          href: "/collections/door?q=floral",
          image: "/images/catalog/doors/ufd26-champagne-floral-door.jpg",
        },
        {
          title: "Arched Double Gate",
          href: "/collections/door?q=arched",
          image: "/images/catalog/doors/ufd22-arched-black-door.jpg",
        },
        {
          title: "Gold & Black Interior Door",
          href: "/collections/door?q=gold",
          image: "/images/catalog/doors/ufd23-gold-black-interior-door.jpg",
        },
      ],
    },
    {
      key: "benches-desks",
      label: "Benches & Desks",
      href: "/collections/benches-desks",
      columns: [
        {
          heading: "Benches & Seating",
          links: [
            { label: "Steel-Wood Table Sets", href: "/collections/benches-desks?q=table" },
            { label: "Floral Patio Benches", href: "/collections/benches-desks?q=floral" },
            { label: "Geometric Lattice Benches", href: "/collections/benches-desks?q=lattice" },
            { label: "Custom Engraved Benches", href: "/collections/benches-desks?q=bench" },
            { label: "Study & Computer Desks", href: "/collections/benches-desks?q=desk" },
            { label: "Shop All Benches & Desks", href: "/collections/benches-desks", emphasize: true },
          ],
        },
        {
          heading: "Custom Orders",
          links: [
            { label: "Home, Cafe & Garden", href: "/collections/benches-desks" },
            { label: "Custom Dimension Quote", href: "/contact" },
            { label: "Nationwide Delivery", href: "/warranty" },
          ],
        },
      ],
      cards: [
        {
          title: "Table & 2-Bench Set",
          href: "/collections/benches-desks?q=table",
          image: "/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg",
        },
        {
          title: "Floral Patio Bench",
          href: "/collections/benches-desks?q=floral",
          image: "/images/catalog/benches/ufb31-floral-patio-bench.jpg",
        },
        {
          title: "Lattice Porch Bench",
          href: "/collections/benches-desks?q=lattice",
          image: "/images/catalog/benches/ufb33-lattice-porch-bench.jpg",
        },
        {
          title: "Steel-Wood Study Desk",
          href: "/collections/benches-desks?q=desk",
          image: "/images/catalog/racks-and-desks/steel-wood-study-desk.jpg",
        },
      ],
    },
    {
      key: "cnc-racks",
      label: "CNC & Racks",
      href: "/collections/cnc-racks",
      columns: [
        {
          heading: "Architectural & Decor",
          links: [
            { label: "CNC Ceilings & Pergolas", href: "/collections/cnc-racks?q=ceiling" },
            { label: "Staircase Railings", href: "/collections/cnc-racks?q=railing" },
            { label: "Wall Shelves & Hangers", href: "/collections/cnc-racks?q=shelf" },
            { label: "Shop All CNC & Racks", href: "/collections/cnc-racks", emphasize: true },
          ],
        },
        {
          heading: "Showroom & Industrial",
          links: [
            { label: "Shoe Display Racks", href: "/collections/cnc-racks?q=shoe" },
            { label: "Superstore Gondola Racks", href: "/collections/cnc-racks?q=gondola" },
            { label: "Industrial Cable Trays", href: "/collections/cnc-racks?q=cable" },
            { label: "Request Quote", href: "/contact", emphasize: true },
          ],
        },
      ],
      cards: [
        {
          title: "Rooftop Leaf Pergola",
          href: "/collections/cnc-racks?q=pergola",
          image: "/images/catalog/ceilings/ufr3-rooftop-leaf-pergola.jpg",
        },
        {
          title: "CNC Staircase Railing",
          href: "/collections/cnc-racks?q=railing",
          image: "/images/catalog/railings/leaf-palm-stair-railing.jpg",
        },
        {
          title: "Showroom Shoe Displays",
          href: "/collections/cnc-racks?q=shoe",
          image: "/images/catalog/racks-and-desks/shoe-display-racks.jpg",
        },
        {
          title: "CNC Wall Hangers",
          href: "/collections/cnc-racks?q=hanger",
          image: "/images/cnc-wall-hanger.jpg",
        },
      ],
    },
  ],
  extraLinks: [
    { label: "About UEF", href: "/about", highlight: false },
    { label: "Custom Order", href: "/contact", highlight: true },
    { label: "Completed Projects", href: "/projects", highlight: false },
  ],
};

export function parseNavbarConfig(raw?: string | null): NavbarConfigData {
  if (!raw || typeof raw !== "string") return DEFAULT_NAVBAR_CONFIG;
  try {
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Array.isArray(parsed.megaMenus) &&
      parsed.megaMenus.length > 0
    ) {
      const baseExtra = Array.isArray(parsed.extraLinks)
        ? [...parsed.extraLinks]
        : [...DEFAULT_NAVBAR_CONFIG.extraLinks];
      const hasProjects = baseExtra.some((l: any) => l?.href === "/projects");
      if (!hasProjects) {
        baseExtra.push({
          label: "Completed Projects",
          href: "/projects",
          highlight: false,
        });
      }
      return {
        megaMenus: parsed.megaMenus,
        extraLinks: baseExtra,
      };
    }
  } catch {
    // fallback to defaults
  }
  return DEFAULT_NAVBAR_CONFIG;
}
