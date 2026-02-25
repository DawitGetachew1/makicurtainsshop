import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000, suffix = "" }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!isInView) return;
        
        let startTime;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
}

export default function TrustedCompanies() {
    return (
        <motion.section 
            className="py-20 px-4 md:px-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    
                    {/* Left: High-Quality Showroom Image */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 200, damping: 70 }}
                        className="relative group"
                    >
                        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                            {/* Main Image */}
                            <img 
                                src="/assets/showroom-elegant.jpg" 
                                alt="Maki Curtains Showroom" 
                                className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            
                            {/* Overlay Badge */}
                            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg">
                                <p className="text-white text-sm font-medium">Visit Our Showroom</p>
                            </div>
                            
                            {/* Decorative Border Accent */}
                            <div className="absolute -inset-1 border-2 border-white/10 rounded-2xl -z-10" />
                        </div>
                        
                        {/* Floating Experience Badge */}
                        <motion.div 
                            className="absolute -top-4 -right-4 bg-white text-black px-4 py-2 rounded-full shadow-lg font-semibold"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                        >
                             Premium Quality
                        </motion.div>
                    </motion.div>

                    {/* Right: Text + Counters */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 200, damping: 70 }}
                        className="space-y-6"
                    >
                        {/* Section Title */}
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white">
                                About Maki Curtains
                            </h2>
                            <div className="w-16 h-1 bg-[#D10A8A] rounded-full mt-3" />
                        </div>

                        {/* Description Text */}
                        <p className="text-gray-300 text-lg leading-relaxed">
                            We bring elegance to every window. With meticulous craftsmanship and premium fabrics, 
                            Maki Curtains transforms spaces into sanctuaries of style and comfort. 
                            From custom installations to ready-made designs, we deliver perfection in every fold.
                        </p>

                        {/* Animated Counters Grid */}
                        <div className="grid grid-cols-3 gap-4 pt-4">
                            {/* Counter 1 */}
                            <motion.div 
                                className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                                whileHover={{ y: -5, borderColor: "rgba(209, 10, 138, 0.5)" }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <p className="text-3xl md:text-4xl font-bold text-white">
                                    <AnimatedCounter end={200} suffix="+" />
                                </p>
                                <p className="text-gray-400 text-sm mt-1">Happy Customers</p>
                            </motion.div>

                            {/* Counter 2 */}
                            <motion.div 
                                className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                                whileHover={{ y: -5, borderColor: "rgba(46, 8, 207, 0.5)" }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <p className="text-3xl md:text-4xl font-bold text-white">
                                    <AnimatedCounter end={100} suffix="+" />
                                </p>
                                <p className="text-gray-400 text-sm mt-1">Unique Designs</p>
                            </motion.div>

                            {/* Counter 3 */}
                            <motion.div 
                                className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                                whileHover={{ y: -5, borderColor: "rgba(242, 106, 6, 0.5)" }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <p className="text-3xl md:text-4xl font-bold text-white">
                                    <AnimatedCounter end={3} suffix="+" />
                                </p>
                                <p className="text-gray-400 text-sm mt-1">Years Experience</p>
                            </motion.div>
                        </div>

                        {/* CTA Button */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="mt-4 px-6 py-3 bg-white text-black font-semibold rounded-full hover:shadow-lg transition-all"
                        >
                            Explore Our Story
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}