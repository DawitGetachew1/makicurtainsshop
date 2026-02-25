import SectionTitle from "../components/section-title";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Navigation, ChevronRight } from "lucide-react";

export default function Testimonials() {
    // 📍 Replace with your actual business details
    const storeInfo = {
        name: "Maki Curtains Showroom",
        address: "Bole Warka Tower 2nd Floor",
        phone: "+251 928 1111 55",
        email: "makicutrains@gmail.com",
        googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Warka+Tower+Addis+Ababa",
        
        hours: [
            { day: "Monday - Friday", time: "9:00 AM - 7:00 PM" },
            { day: "Saturday", time: "10:00 AM - 6:00 PM" },
            
        ],
    };

    return (
        <section className="py-20 px-4 md:px-8">
            <SectionTitle
                title="Visit Our Showroom"
                description="Experience our premium curtains, shutters & accessories in person. Our design experts are ready to help you transform your space."
            />

            <motion.div 
                className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-8 lg:gap-12 items-start"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                {/* Left: Store Information */}
                <motion.div 
                    className="space-y-8"
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 70 }}
                >
                    {/* Store Name & Badge */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white">
                            {storeInfo.name}
                        </h2>
                        <div className="flex items-center gap-2 mt-3">
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full border border-green-500/30">
                                ● Open Now
                            </span>
                            <span className="text-gray-400 text-sm">Free Consultation Available</span>
                        </div>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-4">
                        {/* Address */}
                        <motion.div 
                            className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                            whileHover={{ borderColor: "rgba(209, 10, 138, 0.5)" }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="p-2 bg-[#D10A8A]/20 rounded-lg">
                                <MapPin className="size-5 text-[#D10A8A]" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Our Location</p>
                                <p className="text-white font-medium mt-1">{storeInfo.address}</p>
                            </div>
                        </motion.div>

                        {/* Phone */}
                        <motion.a 
                            href={`tel:${storeInfo.phone.replace(/\s/g, '')}`}
                            className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 transition-all group"
                            whileHover={{ x: 5 }}
                        >
                            <div className="p-2 bg-[#2E08CF]/20 rounded-lg">
                                <Phone className="size-5 text-[#2E08CF]" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Call Us</p>
                                <p className="text-white font-medium mt-1 group-hover:text-[#2E08CF] transition-colors">
                                    {storeInfo.phone}
                                </p>
                            </div>
                        </motion.a>

                        {/* Email */}
                        <motion.a 
                            href={`mailto:${storeInfo.email}`}
                            className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 transition-all group"
                            whileHover={{ x: 5 }}
                        >
                            <div className="p-2 bg-[#F26A06]/20 rounded-lg">
                                <Mail className="size-5 text-[#F26A06]" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Email Us</p>
                                <p className="text-white font-medium mt-1 group-hover:text-[#F26A06] transition-colors">
                                    {storeInfo.email}
                                </p>
                            </div>
                        </motion.a>
                    </div>

                    {/* Opening Hours */}
                    <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                        <div className="flex items-center gap-2 mb-4">
                            <Clock className="size-5 text-white" />
                            <h3 className="text-lg font-semibold text-white">Opening Hours</h3>
                        </div>
                        <div className="space-y-3">
                            {storeInfo.hours.map((slot, index) => (
                                <motion.div 
                                    key={index}
                                    className="flex justify-between items-center py-2 border-b border-white/5 last:border-0"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <span className="text-gray-300">{slot.day}</span>
                                    <span className="text-white font-medium">{slot.time}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    
                </motion.div>

                {/* Right: Google Map + Button */}
                <motion.div 
                    className="space-y-6"
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 70 }}
                >
                    {/* Google Maps Embed */}
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                        {/* Map Container */}
                        <div className="relative aspect-[4/3] md:aspect-square bg-gray-900">
                            <iframe
                                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1970.3508644466265!2d38.78298868310614!3d8.999569196533676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85b8b08cb489%3A0x9a7deda9fc2b0943!2sWarka%20Tower!5e0!3m2!1sen!2set!4v1771946282206!5m2!1sen!2set" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade`}
                                className="absolute inset-0 w-full h-full border-0 filter grayscale group-hover:grayscale-0 transition-all duration-500"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Maki Curtains Location"
                            />
                            
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                            
                            {/* Map Pin Badge */}
                            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-2 bg-black/70 backdrop-blur-md rounded-lg">
                                <MapPin className="size-4 text-[#D10A8A]" />
                                <span className="text-white text-sm font-medium">Our Showroom</span>
                            </div>
                        </div>

                        {/* Decorative Border Glow */}
                        <div className="absolute -inset-px bg-gradient-to-r from-[#D10A8A] via-[#2E08CF] to-[#F26A06] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 pointer-events-none rounded-2xl" />
                    </div>

                    {/* Open in Google Maps Button */}
                    <motion.a
                        href={storeInfo.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.15)" }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-xl hover:border-white/40 hover:bg-white/20 transition-all group"
                    >
                        <Navigation className="size-5 group-hover:translate-x-1 transition-transform" />
                        Open in Google Maps
                        <ChevronRight className="size-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </motion.a>

                    {/* Helper Text */}
                    <p className="text-center text-gray-400 text-sm">
                        Get directions, view street view, or save our location for your visit.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}