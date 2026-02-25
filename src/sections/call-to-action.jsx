import { ArrowRight, Phone, MessageCircle, Store } from "lucide-react";
import { motion } from "framer-motion";

export default function CallToAction() {
    return (
        <motion.section 
            className="relative mt-32 px-4 py-20 md:py-28"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
        >
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Soft gradient glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#D10A8A]/10 via-[#2E08CF]/10 to-[#F26A06]/10 blur-[100px] rounded-full" />
                
                {/* Subtle curtain pattern */}
                <div className="absolute inset-0 opacity-5">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <defs>
                            <pattern id="curtain-pattern" x="0" y="0" width="20" height="100" patternUnits="userSpaceOnUse">
                                <path d="M10 0 Q15 25, 10 50 T10 100" stroke="white" strokeWidth="0.5" fill="none" />
                                <path d="M30 0 Q35 25, 30 50 T30 100" stroke="white" strokeWidth="0.5" fill="none" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#curtain-pattern)" />
                    </svg>
                </div>
            </div>

            {/* CTA Content */}
            <motion.div 
                className="relative max-w-4xl mx-auto text-center"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 70 }}
            >
                {/* Badge */}
                <motion.span 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm text-white/90 border border-white/20"
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                     Free Design Consultation
                </motion.span>

                {/* Main Headline */}
                <motion.h2 
                    className="text-4xl md:text-6xl font-bold text-white mt-6 leading-tight"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 240, damping: 70 }}
                >
                    Transform Your Space <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D10A8A] via-[#2E08CF] to-[#F26A06]">
                        With Elegant Curtains
                    </span>
                </motion.h2>

                {/* Description */}
                <motion.p 
                    className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    Let our design experts help you find the perfect curtains, shutters & accessories. 
                    Get a personalized quote, schedule a showroom visit, or browse our collection — all with zero obligation.
                </motion.p>

                {/* Action Buttons */}
                <motion.div 
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    {/* Primary: Get Free Quote */}
                    <motion.a
                        href="#quote"
                        whileHover={{ scale: 1.03, boxShadow: "0 0 40px -10px rgba(209, 10, 138, 0.4)" }}
                        whileTap={{ scale: 0.97 }}
                        className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D10A8A] to-[#2E08CF] text-white font-semibold rounded-full flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                    >
                        Get Free Quote
                        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                    </motion.a>

                    {/* Secondary: Visit Showroom */}
                    <motion.a
                        href="#location"
                        whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.15)" }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full sm:w-auto px-8 py-4 border border-white/30 text-white font-medium rounded-full backdrop-blur-md hover:border-white/50 transition-all flex items-center justify-center gap-2"
                    >
                        <Store className="size-4" />
                        Visit Showroom
                    </motion.a>

                    {/* Tertiary: WhatsApp Chat */}
                    <motion.a
                        href="https://wa.me/251928111155"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03, backgroundColor: "rgba(37,211,102,0.2)" }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full sm:w-auto px-8 py-4 border border-green-500/30 text-green-400 font-medium rounded-full backdrop-blur-md hover:border-green-500/60 transition-all flex items-center justify-center gap-2"
                    >
                        <MessageCircle className="size-4" />
                        Chat on WhatsApp
                    </motion.a>
                </motion.div>

                {/* Trust Badges */}
                <motion.div 
                    className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-8 border-t border-white/10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        Free In-Home Measurement
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        3-Year Warranty
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        Professional Installation
                    </div>
                </motion.div>

                {/* Contact Hint */}
                <motion.p 
                    className="mt-6 text-gray-500 text-sm"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                >
                    Or call us directly: <a href="tel:+251928111155" className="text-white hover:text-[#D10A8A] transition-colors font-medium">+251 928 1111 55</a>
                </motion.p>
            </motion.div>
        </motion.section>
    );
}