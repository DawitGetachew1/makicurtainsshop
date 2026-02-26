import SectionTitle from "../components/section-title";
import { Wind, Square, Paperclip } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Features() {
    const refs = useRef([]);

    const productsData = [
        {
            category: "Curtains",
            icon: Wind,
            color: "from-pink-500 to-rose-500",
            items: [
                {
                    name: "Sheer Curtains",
                    description: "Light-filtering elegance for airy spaces",
                    image: "/assets/products/sheer-curtains.jpg",
                },
                {
                    name: "Blackout Curtains",
                    description: "Complete privacy & light control",
                    image: "/assets/products/blackout-curtains.jpg",
                },
                {
                    name: "Luxury Curtains",
                    description: "Premium fabrics for sophisticated interiors",
                    image: "/assets/products/luxury-curtains.jpg",
                },
            ],
        },
        {
            category: "Window Shutters",
            icon: Square,
            color: "from-blue-500 to-indigo-500",
            items: [
                {
                    name: "Wooden Shutters",
                    description: "Classic warmth with natural wood finish",
                    image: "/assets/products/wooden-shutters.jpg",
                },
                {
                    name: "Modern Blinds",
                    description: "Sleek design for contemporary homes",
                    image: "/assets/products/modern-blinds.jpg",
                },
                {
                    name: "Aluminum Shutters",
                    description: "Durable & weather-resistant solution",
                    image: "/assets/products/aluminum-shutters.jpg",
                },
            ],
        },
        {
            category: "Accessories",
            icon: Paperclip,
            color: "from-orange-500 to-amber-500",
            items: [
                {
                    name: "Curtain Rods",
                    description: "Stylish rods in multiple finishes",
                    image: "/assets/products/curtain-rods.jpg",
                },
                {
                    name: "Hooks & Rings",
                    description: "Premium hardware for smooth gliding",
                    image: "/assets/products/hooks-rings.jpg",
                },
                {
                    name: "Rails & Tracks",
                    description: "Heavy-duty tracks for effortless movement",
                    image: "/assets/products/rails-tracks.jpg",
                },
                {
                    name: "Roller Blind component",
                    description: "Heavy-duty tracks for effortless movement",
                    image: "/assets/products/component.jpg",
                },
                {
                    name: "Roll of ball chain",
                    description: "Heavy-duty tracks for effortless movement",
                    image: "/assets/products/rolle.jpg",
                },
                {
                    name: "Roller Blind",
                    description: "Heavy-duty tracks for effortless movement",
                    image: "/assets/products/shatter.jpg",
                },
            ],
        },
    ];

    return (
        <section className="py-20 px-4 md:px-8">
            <SectionTitle
    title="Our Products"
    description="Premium curtains, shutters & accessories for homes, offices, cafés, hotels, and restaurants — crafted for elegance and functionality."
/>

            <div className="max-w-7xl mx-auto mt-16 space-y-20">
                {productsData.map((category, categoryIndex) => (
                    <motion.div
                        key={categoryIndex}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Category Header */}
                        <div className="flex items-center gap-3 mb-8">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                                <category.icon className="size-6 text-white" />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-white">
                                {category.category}
                            </h2>
                            <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent ml-4" />
                        </div>

                        {/* Product Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {category.items.map((product, productIndex) => {
                                const globalIndex = categoryIndex * 3 + productIndex;
                                return (
                                    <motion.div
                                        key={productIndex}
                                        ref={(el) => (refs.current[globalIndex] = el)}
                                        className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300"
                                        initial={{ y: 100, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            delay: productIndex * 0.1,
                                            type: "spring",
                                            stiffness: 320,
                                            damping: 70,
                                            mass: 1,
                                        }}
                                    >
                                        {/* Product Image */}
                                        <div className="relative h-56 overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            {/* Image Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                                            
                                            {/* Hover Badge */}
                                            <motion.div
                                                className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                whileHover={{ scale: 1.05 }}
                                            >
                                                 Premium
                                            </motion.div>
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-5 space-y-3">
                                            <h3 className="text-lg font-semibold text-white">
                                                {product.name}
                                            </h3>
                                            <p className="text-gray-400 text-sm line-clamp-2">
                                                {product.description}
                                            </p>

                                            {/* Request Price Button */}
                                            <motion.button
                                                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.15)" }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full mt-2 py-2.5 rounded-xl border border-white/20 text-white text-sm font-medium hover:border-white/40 transition-all flex items-center justify-center gap-2"
                                            >
                                                Request Price
                                                <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </motion.button>
                                        </div>

                                        {/* Soft Glow Effect on Hover */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                            <div className={`absolute -inset-px bg-gradient-to-r ${category.color} opacity-10 blur-xl`} />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}