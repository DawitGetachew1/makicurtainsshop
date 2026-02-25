import { PlayCircleIcon, ShoppingBag, ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <>
            {/* 1. Background Video */}
            <div className="fixed inset-0 w-full h-full -z-30">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover scale-105"
                    poster="/assets/hero-poster.jpg"
                >
                    {/* 🔁 Replace with your actual curtain video */}
                    <source src="/assets/videos/curtain-hero-loop.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>

            {/* 2. Dark Overlay for Readability */}
            <div className="fixed inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 -z-20" />

            {/* 3. Decorative Blobs (Optional - kept from original, dimmed) */}
            <motion.div 
                className="fixed inset-0 overflow-hidden -z-10 pointer-events-none"
                initial={{ opacity: 0.3 }}
                whileInView={{ opacity: 0.5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="absolute rounded-full top-80 left-2/5 -translate-x-1/2 size-130 bg-[#D10A8A] blur-[100px] opacity-30" />
                <div className="absolute rounded-full top-80 right-0 -translate-x-1/2 size-130 bg-[#2E08CF] blur-[100px] opacity-30" />
                <div className="absolute rounded-full top-0 left-1/2 -translate-x-1/2 size-130 bg-[#F26A06] blur-[100px] opacity-30" />
            </motion.div>

            {/* 4. Hero Content */}
            <motion.section className="relative flex flex-col items-center justify-center min-h-screen px-4 pt-16">
                
                {/* Brand Title */}
                <motion.h1 
                    className="text-center text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight drop-shadow-lg"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    Maki Curtains
                </motion.h1>

                {/* Subtitle */}
                <motion.p 
                    className="text-center text-gray-200 text-lg md:text-2xl font-light tracking-wide max-w-2xl mt-4 drop-shadow-md"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    Elegant Curtains, Shutters & Accessories
                </motion.p>

                {/* Decorative Divider */}
                <motion.div 
                    className="w-24 h-1 bg-white/30 rounded-full my-8 backdrop-blur-sm"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                />

                {/* Action Buttons */}
                <motion.div 
                    className="flex flex-col sm:flex-row items-center gap-4 mt-2"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    {/* Primary: View Collection */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] flex items-center gap-2"
                    >
                        <ShoppingBag className="size-4.5" />
                        View Collection
                    </motion.button>

                    {/* Secondary: Get Quote */}
                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 border border-white/30 text-white font-medium rounded-full backdrop-blur-md hover:border-white transition-all flex items-center gap-2"
                    >
                        Get Quote <ArrowRight className="size-4.5" />
                    </motion.button>

                    {/* Tertiary: Visit Store */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 text-gray-300 font-medium rounded-full hover:text-white transition-all flex items-center gap-2"
                    >
                        <MapPin className="size-4.5" /> Visit Store
                    </motion.button>
                </motion.div>

                {/* Optional: Scroll Indicator */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
                >
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                        <motion.div 
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="w-1 h-2 bg-white rounded-full" 
                        />
                    </div>
                </motion.div>
            </motion.section>
        </>
    );
}