'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/data/products';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductBottleScroll from '@/components/ProductBottleScroll';
import ProductDetails from '@/components/ProductDetails';
import BuyNow from '@/components/BuyNow';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const setProduct = (index: number) => {
    setCurrentIndex(index);
  };

  const currentProduct = products[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* <Navbar /> */}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentProduct.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Dynamic Background */}
          {/* We rely on global globals.css body bg, but we can override here for smoother transition or just let global handle it.
                 Prompt said "Set body background to a custom CSS variable".
                 Let's keep it clean.
             */}

          <ProductBottleScroll product={currentProduct} />
          <div className="relative z-10 bg-white">
            <ProductDetails product={currentProduct} />
            <BuyNow product={currentProduct} />

            {/* Next Flavor CTA */}
            <div className="bg-white py-20 pb-32 flex justify-center">
              <button
                onClick={nextProduct}
                className="group relative overflow-hidden px-12 py-6 rounded-none skew-x-[-12deg] bg-black text-white text-2xl font-bold hover:bg-gray-900 transition-all duration-300"
              >
                <div className="skew-x-[12deg]">
                  NEXT FLAVOR
                  <span className="block text-sm font-normal text-gray-400 mt-1">Start the journey again</span>
                </div>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>

            <Footer />
          </div>

        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      {/* Fixed Arrows */}
      <div className="fixed top-1/2 left-4 z-40 -translate-y-1/2 hidden md:block">
        <button onClick={prevProduct} className="p-4 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all text-gray-600 hover:text-black">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
      </div>
      <div className="fixed top-1/2 right-4 z-40 -translate-y-1/2 hidden md:block">
        <button onClick={nextProduct} className="p-4 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all text-gray-600 hover:text-black">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>

      {/* Bottom Menu */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white/90 backdrop-blur-xl shadow-2xl rounded-full p-2 flex gap-2">
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setProduct(idx)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${idx === currentIndex
                ? 'bg-black text-white shadow-lg'
                : 'text-gray-500 hover:bg-gray-100 hover:text-black'
                }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
