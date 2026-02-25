import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../components/section-title";
import { PlayCircle, X, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const galleryItems = [
    // Living Room Setups
    {
        id: 1,
        category: "Living Room",
        type: "image",
        src: "/assets/gallery/living-room-1.jpg",
        title: "Elegant Sheer Curtains",
        description: "Modern living room with floor-to-ceiling sheer curtains",
        span: "large",
    },
    {
        id: 2,
        category: "Living Room",
        type: "image",
        src: "/assets/gallery/living-room-2.jpg",
        title: "Luxury Velvet Drapes",
        description: "Rich burgundy velvet with gold hardware",
        span: "small",
    },
    {
        id: 3,
        category: "Living Room",
        type: "video",
        // ✅ LOCAL VIDEO PATH
        src: "/assets/videos/installation-process.mp4", 
        thumbnail: "/assets/gallery/installation-thumb.jpg",
        title: "Installation Process",
        description: "Watch our professional installation team at work",
        duration: "2:45",
        span: "medium",
    },
    
    // Bedroom Designs
    {
        id: 4,
        category: "Bedroom",
        type: "image",
        src: "/assets/gallery/bedroom-1.jpg",
        title: "Blackout Elegance",
        description: "Complete light control for perfect sleep",
        span: "medium",
    },
    {
        id: 5,
        category: "Bedroom",
        type: "image",
        src: "/assets/gallery/bedroom-2.jpg",
        title: "Romantic Layering",
        description: "Sheer + blackout combination",
        span: "small",
    },
    
    // Before & After
    {
        id: 6,
        category: "Before & After",
        type: "before-after",
        before: "/assets/gallery/before-1.jpg",
        after: "/assets/gallery/after-1.jpg",
        title: "Complete Transformation",
        description: "From bare windows to elegant sanctuary",
        span: "large",
    },
    {
        id: 7,
        category: "Before & After",
        type: "video",
        // ✅ LOCAL VIDEO PATH
        src: "/assets/videos/transformation-reveal.mp4",
        thumbnail: "/assets/gallery/transformation-thumb.jpg",
        title: "Before & After Reveal",
        description: "Watch the amazing transformation",
        duration: "1:30",
        span: "medium",
    },
    
    // Office Projects
    {
        id: 8,
        category: "Office",
        type: "image",
        src: "/assets/gallery/office-1.jpg",
        title: "Corporate Elegance",
        description: "Professional blinds for modern offices",
        span: "medium",
    },
    {
        id: 9,
        category: "Office",
        type: "image",
        src: "/assets/gallery/office-2.jpg",
        title: "Executive Suite",
        description: "Premium wood shutters for boardroom",
        span: "small",
    },
    {
        id: 10,
        category: "Office",
        type: "image",
        src: "/assets/gallery/office-3.jpg",
        title: "Conference Room",
        description: "Motorized curtains for presentations",
        span: "small",
    },
    
    // Testimonial Video
    {
        id: 11,
        category: "Testimonial",
        type: "video",
        // ✅ LOCAL VIDEO PATH
        src: "/assets/videos/customer-testimonial.mp4",
        thumbnail: "/assets/gallery/testimonial-thumb.jpg",
        title: "Customer Story",
        description: "Hear from our satisfied clients",
        duration: "3:20",
        span: "large",
    },
];

// Lightbox Component
function Lightbox({ item, onClose, onPrev, onNext }) {
    const [showBeforeAfter, setShowBeforeAfter] = useState(true);
    const [beforeAfterPosition, setBeforeAfterPosition] = useState(50);
    const videoRef = useRef(null);

    // Handle Keyboard & Body Scroll
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [onClose]);

    // Handle Video Cleanup (Pause when closing)
    useEffect(() => {
        return () => {
            if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
            }
        };
    }, []);

    if (!item) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
            onClick={onClose}
        >
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50"
            >
                <X className="size-6" />
            </button>

            {/* Navigation */}
            <button
                onClick={(e) => { e.stopPropagation(); onPrev(); }}
                className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50"
            >
                <ChevronLeft className="size-6" />
            </button>
            <button
                onClick={(e) => { e.stopPropagation(); onNext(); }}
                className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50"
            >
                <ChevronRight className="size-6" />
            </button>

            {/* Content */}
            <div
                className="relative max-w-6xl w-full mx-4 max-h-[90vh] overflow-hidden rounded-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {item.type === 'video' ? (
                    <div className="relative aspect-video bg-black rounded-2xl overflow-hidden">
                        <video
                            ref={videoRef}
                            src={item.src}
                            className="absolute inset-0 w-full h-full object-contain"
                            controls
                            autoPlay
                            playsInline
                            poster={item.thumbnail}
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>
                ) : item.type === 'before-after' ? (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                        {/* After Image (Background) */}
                        <img
                            src={item.after}
                            alt="After"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        
                        {/* Before Image (Clipped) */}
                        <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ clipPath: `inset(0 ${100 - beforeAfterPosition}% 0 0)` }}
                        >
                            <img
                                src={item.before}
                                alt="Before"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute top-4 left-4 bg-black/70 px-3 py-1 rounded-full text-white text-sm font-semibold">
                                Before
                            </div>
                        </div>
                        
                        {/* After Label */}
                        <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-black text-sm font-semibold">
                            After
                        </div>

                        {/* Slider Control */}
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={beforeAfterPosition}
                            onChange={(e) => setBeforeAfterPosition(Number(e.target.value))}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                        />
                        
                        {/* Slider Handle */}
                        <div
                            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-5 shadow-lg"
                            style={{ left: `${beforeAfterPosition}%` }}
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                </svg>
                            </div>
                        </div>
                    </div>
                ) : (
                    <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-contain max-h-[80vh]"
                    />
                )}

                {/* Info Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                    <p className="text-gray-300 mt-1">{item.description}</p>
                    {item.category && (
                        <span className="inline-block mt-3 px-3 py-1 bg-white/20 rounded-full text-sm text-white">
                            {item.category}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export default function WorkflowSteps() {
    const [lightboxItem, setLightboxItem] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [filter, setFilter] = useState("All");

    const categories = ["All", "Living Room", "Bedroom", "Office", "Before & After", "Testimonial"];

    const filteredItems = filter === "All" 
        ? galleryItems 
        : galleryItems.filter(item => item.category === filter);

    const openLightbox = (item, index) => {
        setCurrentIndex(index);
        setLightboxItem(item);
    };

    const closeLightbox = () => setLightboxItem(null);

    const nextItem = () => {
        const nextIndex = (currentIndex + 1) % filteredItems.length;
        setCurrentIndex(nextIndex);
        setLightboxItem(filteredItems[nextIndex]);
    };

    const prevItem = () => {
        const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        setCurrentIndex(prevIndex);
        setLightboxItem(filteredItems[prevIndex]);
    };

    return (
        <section className="py-20 px-4 md:px-8">
            <SectionTitle
                title="Our Portfolio"
                description="Explore our stunning transformations and see how we've elevated spaces with elegant curtains, shutters & accessories."
            />

            {/* Category Filter */}
            <motion.div 
                className="flex flex-wrap justify-center gap-3 mt-10"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
            >
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setFilter(category)}
                        className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                            filter === category
                                ? 'bg-white text-black'
                                : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </motion.div>

            {/* Masonry Grid */}
            <motion.div 
                className="mt-12 max-w-7xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {filteredItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className={`break-inside-avoid relative group cursor-pointer overflow-hidden rounded-2xl ${
                                item.span === 'large' ? 'md:col-span-2' : ''
                            }`}
                            onClick={() => openLightbox(item, index)}
                        >
                            {/* Image/Thumbnail */}
                            <div className="relative">
                                <img
                                    src={item.type === 'video' ? item.thumbnail : item.src}
                                    alt={item.title}
                                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                                    loading="lazy"
                                />
                                
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                                
                                {/* Video Play Button */}
                                {item.type === 'video' && (
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center backdrop-blur-sm"
                                        >
                                            <PlayCircle className="size-8 text-black ml-1" />
                                        </motion.div>
                                    </div>
                                )}

                                {/* Before/After Badge */}
                                {item.type === 'before-after' && (
                                    <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        Before & After
                                    </div>
                                )}

                                {/* Duration Badge (for videos) */}
                                {item.duration && (
                                    <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 rounded-md text-white text-xs font-medium">
                                        {item.duration}
                                    </div>
                                )}

                                {/* Info */}
                                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                                    <p className="text-gray-300 text-sm mt-1">{item.description}</p>
                                    <div className="flex items-center gap-2 mt-3 text-white/80 text-sm">
                                        <Maximize2 className="size-4" />
                                        <span>View Details</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {lightboxItem && (
                    <Lightbox
                        item={lightboxItem}
                        onClose={closeLightbox}
                        onNext={nextItem}
                        onPrev={prevItem}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}