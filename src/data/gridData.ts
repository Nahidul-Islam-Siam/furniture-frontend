export interface Product {
  id: string;
  title: string;
  category: 'Chair' | 'Table' | 'Sofa' | 'Storage' | string;
  link: string;
  tag?: string;
  originalPrice?: string;
  priceText: string;
  priceNumber: number;
  images: string[];
  rating: number;
  description: string;
  features?: string[];
  inStock: boolean;
  stock?: number;
  isFreeDelivery?: boolean;
  deliveryInsideDhaka?: number;
  deliverySuburbs?: number;
  deliveryOutsideDhaka?: number;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
}

export const CATEGORIES = [
  {
    name: 'Doors & Gates',
    slug: 'door',
    count: 'Collection',
    image: '/images/catalog/doors/ufd25-royal-arch-main-gate.jpg',
    description: 'Luxury CNC laser-cut steel main gates and security doors'
  },
  {
    name: 'Benches & Sets',
    slug: 'bench',
    count: 'Collection',
    image: '/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg',
    description: 'Custom CNC metal and seasoned wood benches for gardens and patios'
  },
  {
    name: 'CNC Ceilings & Railings',
    slug: 'cnc-ceilings-railings',
    count: 'Collection',
    image: '/images/catalog/ceilings/ufr3-rooftop-leaf-pergola.jpg',
    description: 'Architectural CNC false ceilings, rooftop pergolas, and stair railings'
  },
  {
    name: 'Wall Decor & Racks',
    slug: 'wall-decor-racks',
    count: 'Collection',
    image: '/images/cnc-wall-shelf.jpg',
    description: 'Wall shelves, coat hangers, showroom displays, and industrial racks'
  }
];

export const CHAIR_PRODUCTS: Product[] = [];

export const TABLE_PRODUCTS: Product[] = [];

export const ALL_PRODUCTS: Product[] = [];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Tariqul Islam',
    role: 'Homeowner',
    company: 'Uttara, Dhaka',
    quote: 'Ordered a CNC laser-cut steel main gate and interior partition from Unique Engineering & Furniture. Heavy gauge finishing and exact measurements.',
    rating: 5,
    avatar: '/images/reviews/reviewer-1.jpg'
  },
  {
    name: 'Mahmudul Hasan',
    role: 'Office Administrator',
    company: 'Gulshan, Dhaka',
    quote: 'Furnished our entire office with custom steel-wood workstations and ergonomic chairs. Unique Engineering delivered on time with neat installation.',
    rating: 5,
    avatar: '/images/reviews/reviewer-2.jpg'
  },
  {
    name: 'Rakibul Ahsan',
    role: 'Architect',
    company: 'Dhanmondi, Dhaka',
    quote: 'Great craftsmanship and fast delivery! Custom sizing for our studio tables came out even better than the 3D render.',
    rating: 5,
    avatar: '/images/reviews/reviewer-3.jpg'
  },
  {
    name: 'Nayeem Chowdhury',
    role: 'Business Owner',
    company: 'Banani, Dhaka',
    quote: 'Unique Engineering & Furniture will always be our first choice for custom steel furniture, heavy-duty frames, and security doors.',
    rating: 5,
    avatar: '/images/reviews/reviewer-4.jpg'
  }
];

export const COMPANY_LOGOS: { name: string; url: string }[] = [];

export const FOOTER_PROMOTIONS = [
  {
    title: 'Exceptional Furniture For Work & Home',
    text: 'Unique Engineering & Furniture: Precision metal design & CNC laser cutting. Direct factory manufacturing ensures top-tier quality at unbeatable direct pricing.',
    image: '/images/cnc-wall-hanger.jpg'
  },
  {
    title: 'Precision CNC Laser Cutting',
    text: 'Enjoy durable and custom metal furniture, steel doors, and frames for home or modern corporate office. Heavy-duty powder coated steel frames built to last with up to 5 years structural guarantee.',
    image: '/images/cnc-wall-shelf.jpg'
  },
  {
    title: 'Nationwide Delivery & Custom Sizing',
    text: '100% quality guaranteed custom manufacturing. Handcrafted in our own factory and delivered safely across all 64 districts. WhatsApp: +880 1993-041239 | Call: +880 1981-810265.',
    image: '/images/904244067_1854399275688210_2979974784891532611_n.jpg'
  }
];

export const VALUE_PROPOSITIONS = [
  {
    title: 'Nationwide Delivery',
    description: 'Safe and insured doorstep delivery across all 64 districts in Bangladesh with safe wooden packaging.'
  },
  {
    title: 'Returns & 5-Year Warranty',
    description: 'Unique Engineering & Furniture provides an easy servicing and replacement support guarantee for all structural metal frames.'
  },
  {
    title: 'EMI Policy',
    description: 'To avail EMI, Place your order through Website and share your order ID in our Inbox. We will share the EMI payment link.'
  }
];
