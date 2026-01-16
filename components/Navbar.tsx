'use client';

import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/10 backdrop-blur-xl border-b border-white/20' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <svg
                        className="w-8 h-8 text-orange-500 group-hover:rotate-12 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-pink-500">
                        Nano Banana
                    </span>
                </Link>
                <button className="px-6 py-2 rounded-full bg-white text-orange-500 font-semibold shadow-lg hover:shadow-orange-500/20 hover:scale-105 transition-all duration-300">
                    Order Now
                </button>
            </div>
        </motion.nav>
    );
}
