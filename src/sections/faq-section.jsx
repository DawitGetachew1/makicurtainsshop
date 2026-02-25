import SectionTitle from '../components/section-title';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { motion } from "framer-motion";

export default function FaqSection() {
    // Initialize as null to represent no open item
    const [isOpen, setIsOpen] = useState(null);
    
    const data = [
        {
            question: 'How do I measure my windows for Maki Curtains?',
            answer: "For the best fit, measure the width and height of your window frame. We recommend adding 4-6 inches to the width for optimal coverage and stacking. Check our detailed sizing guide for specific rod pocket or grommet instructions.",
        },
        {
            question: 'Is hardware included with my curtain order?',
            answer: 'Our curtains are sold as panels only. However, we offer a curated selection of compatible rods and brackets in our Accessories section that pair perfectly with Maki designs.',
        },
        {
            question: 'Are the fabrics machine washable?',
            answer: 'Most of our cotton and linen blends are machine washable on a gentle cycle. For our velvet and blackout collections, we recommend dry cleaning to maintain texture and longevity.',
        },
        {
            question: 'Can I order custom sizes or lengths?',
            answer: 'Yes! We offer made-to-measure services for most collections. Simply select the "Custom Size" option on the product page and enter your exact dimensions.',
        },
        {
            question: 'Do you offer blackout options for bedrooms?',
            answer: 'Absolutely. Our Maki Blackout collection features a triple-weave technology that blocks 99% of light while providing excellent insulation and noise reduction.',
        },
        {
            question: 'How long does shipping and delivery take?',
            answer: 'Standard orders are processed within 2-3 business days. Delivery typically takes 5-7 business days. Custom-made curtains may require 2-3 weeks for production before shipping.',
        },
    ];

    return (
        <section className='mt-32 mb-20'>
            <SectionTitle 
                title="FAQ's" 
                description="Everything you need to know about our fabrics, sizing, and installation process." 
            />
            <div className='mx-auto mt-12 space-y-4 w-full max-w-xl'>
                {data.map((item, index) => (
                    <motion.div 
                        key={index} 
                        className='flex flex-col glass rounded-md overflow-hidden'
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                            delay: `${index * 0.15}`, 
                            type: "spring", 
                            stiffness: 320, 
                            damping: 70, 
                            mass: 1 
                        }}
                    >
                        <h3 
                            className='flex cursor-pointer hover:bg-white/10 transition items-start justify-between gap-4 p-4 font-medium' 
                            onClick={() => setIsOpen(isOpen === index ? null : index)}
                        >
                            {item.question}
                            <ChevronDownIcon 
                                className={`size-5 transition-all shrink-0 duration-400 ${isOpen === index ? 'rotate-180' : ''}`} 
                            />
                        </h3>
                        <div 
                            className={`px-4 text-sm/6 transition-all duration-400 overflow-hidden ${isOpen === index ? 'pt-2 pb-4 max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            {item.answer}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}