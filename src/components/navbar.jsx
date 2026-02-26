import { MenuIcon, XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const links = [
        { name: 'Home', href: '/' },
        { name: 'Product', href: '#about' },
        { name: 'Portfolio', href: '#gallery' },
        { name: 'About', href: '#collections' },
        { name: 'Contact', href: '#contact' },
        { name: 'Design Consultation', href: '#trade' },
        { name: 'FAQ', href: '#faq' }
        
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <motion.nav className={`sticky top-0 z-50 flex w-full items-center justify-between px-4 py-3.5 md:px-16 lg:px-24 transition-colors ${isScrolled ? 'bg-white/15 backdrop-blur-lg' : ''}`}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
                <a href='/' className='flex items-center'>
                    <img 
                        src='/assets/logo.png' 
                        alt='Maki Curtains' 
                        className='h-20 w-auto object-contain' 
                        width={600} 
                        height={200} 
                    />
                </a>

                <div className='hidden items-center space-x-10 md:flex'>
                    {links.map((link) => (
                        <a key={link.name} href={link.href} className='transition hover:text-gray-300'>
                            {link.name}
                        </a>
                    ))}
                    <a href='#shop' className='btn glass'>
                        Shop Now
                    </a>
                </div>

                <button onClick={() => setIsOpen(true)} className='transition active:scale-90 md:hidden'>
                    <MenuIcon className='size-6.5' />
                </button>
            </motion.nav>

            <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black/20 text-lg font-medium backdrop-blur-2xl transition duration-300 md:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {links.map((link) => (
                    <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
                        {link.name}
                    </a>
                ))}

                <a href='#shop' className='btn glass' onClick={() => setIsOpen(false)}>
                    Shop Now
                </a>

                <button onClick={() => setIsOpen(false)} className='rounded-md p-2 glass'>
                    <XIcon />
                </button>
            </div >
        </>
    );
}