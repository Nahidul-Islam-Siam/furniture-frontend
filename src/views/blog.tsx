import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Seo from '../components/Seo';
import Text from "@/components/custom-ui/text";
import { 
    Calendar, 
    User, 
    Tag,
    ArrowRight,
    Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

const categories = [
    "All",
    "CNC Gates & Doors",
    "Ceilings & Pergolas",
    "Benches & Outdoor",
    "Showroom & Racks"
];

const articles = [
    {
        title: "Luxury CNC Laser-Cut Gates & Security Doors",
        excerpt: "Discover how heavy-gauge steel and intricate floral or Islamic geometric CNC cutting elevate modern home entrances.",
        author: "Unique Engineering & Furniture",
        date: "Nov 2026",
        category: "CNC Gates & Doors",
        readTime: "4 min read",
        image: "/images/catalog/doors/ufd25-royal-arch-main-gate.jpg"
    },
    {
        title: "Architectural CNC Ceilings & Rooftop Pergolas",
        excerpt: "Transform rooftops, patios, and interior false ceilings with weather-resistant powder-coated laser-cut steel panels.",
        author: "Unique Engineering & Furniture",
        date: "Nov 2026",
        category: "Ceilings & Pergolas",
        readTime: "5 min read",
        image: "/images/catalog/ceilings/ufr1-geometric-false-ceiling.jpg"
    },
    {
        title: "Custom Steel-Wood Benches for Homes & Gardens",
        excerpt: "Explore seasoned timber and powder-coated metal benches engineered for lasting comfort in gardens, rooftops, and cafes.",
        author: "Unique Engineering & Furniture",
        date: "Nov 2026",
        category: "Benches & Outdoor",
        readTime: "4 min read",
        image: "/images/catalog/benches/ufb29-steel-wood-table-bench-set.jpg"
    },
    {
        title: "Modern Showroom Displays & Industrial Steel Racks",
        excerpt: "From custom sneaker wall displays and superstore gondola racks to heavy-duty industrial cable trays built in North Badda.",
        author: "Unique Engineering & Furniture",
        date: "Nov 2026",
        category: "Showroom & Racks",
        readTime: "5 min read",
        image: "/images/catalog/racks-and-desks/shoe-display-racks.jpg"
    }
];

export default function Blog() {
    return (
        <>
            <Seo 
                title="Design Journal | Unique Engineering & Furniture" 
                description="Explore CNC laser-cut doors, custom steel-wood furniture, ceilings, and showroom installations from Unique Engineering & Furniture." 
            />
            
            <div className="min-h-screen bg-background">
                {/* Header */}
                <section className="pt-20 pb-12">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <Text 
                                    label="Design Journal" 
                                    className="text-4xl md:text-5xl font-bold text-primary mb-6" 
                                />
                                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                                    Craftsmanship &amp; Project Highlights
                                </h1>
                                <p className="text-xl text-muted-foreground">
                                    Explore custom CNC metal cutting, architectural gates, ceilings, and steel-wood furniture crafted at our Dhaka workshop.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Search and Categories */}
                <section className="py-8">
                    <div className="container mx-auto px-4">
                        <div className="max-w-7xl mx-auto">
                            <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
                                <div className="flex gap-2 flex-wrap">
                                    {categories.map((category, index) => (
                                        <Button
                                            key={index}
                                            variant={index === 0 ? "default" : "outline"}
                                            className="rounded-full"
                                        >
                                            {category}
                                        </Button>
                                    ))}
                                </div>
                                <div className="relative w-full md:w-64">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Search articles..."
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Articles Grid */}
                <section className="py-12">
                    <div className="container mx-auto px-4">
                        <div className="max-w-7xl mx-auto">
                            <div className="grid md:grid-cols-2 gap-8">
                                {articles.map((article, index) => (
                                    <motion.article
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="bg-card rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                                    >
                                        <div className="aspect-video relative">
                                            <img
                                                src={article.image}
                                                alt={article.title}
                                                className="object-cover w-full h-full"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-sm">
                                                    {article.category}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                                                <div className="flex items-center gap-1">
                                                    <User className="h-4 w-4" />
                                                    {article.author}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    {article.date}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Tag className="h-4 w-4" />
                                                    {article.readTime}
                                                </div>
                                            </div>
                                            <h2 className="text-xl font-semibold text-foreground mb-2">
                                                {article.title}
                                            </h2>
                                            <p className="text-muted-foreground mb-4">
                                                {article.excerpt}
                                            </p>
                                            <Button variant="link" className="p-0 h-auto">
                                                Read More
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Button>
                                        </div>
                                    </motion.article>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="py-12 bg-muted/50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl font-bold text-foreground mb-4">
                                Subscribe to Our Newsletter
                            </h2>
                            <p className="text-xl text-muted-foreground mb-8">
                                Get the latest articles and updates delivered straight to your inbox.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="max-w-md"
                                />
                                <Button className="bg-primary hover:bg-primary/90">
                                    Subscribe
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
} 